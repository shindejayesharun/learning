import time
import redis
from typing import Optional

class RateLimiterInterface:
    """Interface to define rate limiting behavior."""
    def is_allowed(self, client_id: str) -> bool:
        raise NotImplementedError


class MemorySlidingWindowLimiter(RateLimiterInterface):
    """
    In-Memory Rate Limiter using a Sliding Window Log.
    Good for single-instance applications or local testing.
    """
    def __init__(self, requests_limit: int, window_seconds: int):
        self.limit = requests_limit
        self.window = window_seconds
        # Stores client_id -> list of timestamps
        self.history = {}

    def is_allowed(self, client_id: str) -> bool:
        current_time = time.time()
        expiry_time = current_time - self.window

        if client_id not in self.history:
            self.history[client_id] = []

        # Remove timestamps outside the current window
        self.history[client_id] = [t for t in self.history[client_id] if t > expiry_time]

        # Check if the client has exceeded the limit
        if len(self.history[client_id]) < self.limit:
            self.history[client_id].append(current_time)
            return True
        
        return False


class RedisSlidingWindowLimiter(RateLimiterInterface):
    """
    Distributed Redis-backed Rate Limiter using a Sliding Window.
    Essential for production deployment (e.g., behind multiple Lambdas/Servers).
    """
    def __init__(self, redis_client: redis.Redis, requests_limit: int, window_seconds: int):
        self.redis = redis_client
        self.limit = requests_limit
        self.window = window_seconds

    def is_allowed(self, client_id: str) -> bool:
        current_time = time.time()
        clear_before = current_time - self.window
        
        key = f"rate_limit:{client_id}"
        
        # Use Redis transaction (Pipeline) to guarantee atomicity
        pipeline = self.redis.pipeline()
        
        # Remove old elements outside the 30s window
        pipeline.zremrangebyscore(key, 0, clear_before)
        # Get count of requests remaining in this window
        pipeline.zcard(key)
        # Add current request timestamp
        pipeline.zadd(key, {str(current_time): current_time})
        # Set a rolling TTL on the key so it cleans itself up if the client stops requesting
        pipeline.expire(key, self.window)
        
        # Execute pipeline
        _, request_count, _, _ = pipeline.execute()
        
        # If requests within window exceed limit, drop the last added element and block
        if request_count > self.limit:
            # Optional: remove the timestamp we just added so it doesn't artificially bloat the window
            self.redis.zrem(key, str(current_time))
            return False
            
        return True


class APIRequestProtector:
    """Wrapper class/Decorator style to handle API endpoint protection logic."""
    def __init__(self, limiter: RateLimiterInterface):
        self.limiter = limiter

    def process_request(self, client_ip: str, endpoint_action) -> dict:
        """Processes the request, returning a 429 if rate limited."""
        if not self.limiter.is_allowed(client_ip):
            return {
                "statusCode": 429,
                "body": "Too Many Requests. Limit is 100 requests per 30 seconds."
            }
        
        # Execute actual API business logic
        result = endpoint_action()
        return {
            "statusCode": 200,
            "body": result
        }


# --- Demonstration of Usage ---
if __name__ == "__main__":
    # Define limits: 100 requests per 30 seconds
    LIMIT = 100
    WINDOW = 30
    MOCK_CLIENT_IP = "192.168.1.50"

    # Simulated API business logic
    def fetch_data():
        return "Success: Here is your data!"

    # ----------------------------------------------------
    # Scenario A: Local Testing (In-Memory)
    # ----------------------------------------------------
    print("--- Testing In-Memory Limiter ---")
    local_limiter = MemorySlidingWindowLimiter(requests_limit=LIMIT, window_seconds=WINDOW)
    api_protector = APIRequestProtector(local_limiter)

    # Simulate hitting the API 102 times rapidly
    for i in range(1, 103):
        response = api_protector.process_request(MOCK_CLIENT_IP, fetch_data)
        if response["statusCode"] == 429:
            print(f"Request {i}: Throttled! 🛑")
        else:
            if i in [1, 50, 100]: # Sneak peek prints
                print(f"Request {i}: Passed ✅")

    # ----------------------------------------------------
    # Scenario B: Production (Redis Distributed)
    # ----------------------------------------------------
    # To use this in production, uncomment below and ensure a redis server is running.
    # r_client = redis.Redis(host='localhost', port=6379, db=0)
    # redis_limiter = RedisSlidingWindowLimiter(r_client, requests_limit=LIMIT, window_seconds=WINDOW)
    # prod_protector = APIRequestProtector(redis_limiter)
    # response = prod_protector.process_request(MOCK_CLIENT_IP, fetch_data)