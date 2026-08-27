from typing import Optional

from pydantic import BaseModel


class RateLimitResult(BaseModel):
    """
    Rate limit result model.
    """

    is_rate_limited: bool
    retry_after: Optional[int] = None

class RateLimiter():
    """
    Rate limiter class.
    """

    def __init__(self, limit: int, window: int):
        self.limit = limit
        self.window = window
        self.requests = {}

    def is_rate_limited(self, user_id: str) -> RateLimitResult:
        """
        Check if the user is rate limited.

        :param user_id: User ID
        :return: RateLimitResult
        """
        from time import time

        current_time = int(time())
        if user_id not in self.requests:
            self.requests[user_id] = []

        # Remove requests that are outside the window
        self.requests[user_id] = [
            timestamp for timestamp in self.requests[user_id]
            if current_time - timestamp < self.window
        ]

        if len(self.requests[user_id]) >= self.limit:
            retry_after = self.window - (current_time - self.requests[user_id][0])
            return RateLimitResult(is_rate_limited=True, retry_after=retry_after)

        # Add the current request timestamp
        self.requests[user_id].append(current_time)
        return RateLimitResult(is_rate_limited=False)



