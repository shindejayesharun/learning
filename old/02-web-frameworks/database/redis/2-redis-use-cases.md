**Next Step: Practical Use-Cases + Important Basics (Expiration, Keys, Pipelines)**

We’ll stay practical and Python-focused.

---

### 1. Real-World Use-Cases of Core Data Structures

#### A. Caching with Strings + Expiration

```python
import redis
import time
import json

r = redis.Redis(host='localhost', port=6379, decode_responses=True)

def get_user_profile(user_id: int):
    cache_key = f"user:{user_id}:profile"
    
    # 1. Try cache first
    cached = r.get(cache_key)
    if cached:
        print("→ Cache HIT")
        return json.loads(cached)
    
    print("→ Cache MISS – fetching from DB (simulated)")
    # Simulate database call
    time.sleep(1)
    profile = {
        "id": user_id,
        "name": "Alice",
        "email": "alice@example.com",
        "age": 28
    }
    
    # 2. Store in cache for 60 seconds
    r.setex(cache_key, 60, json.dumps(profile))
    return profile

print(get_user_profile(1001))
print(get_user_profile(1001))   # Second call should be fast (HIT)
```

#### B. Session Store (Hash)

```python
def create_session(user_id: int, session_data: dict, expire_seconds=3600):
    session_id = f"session:{user_id}"
    r.hset(session_id, mapping=session_data)
    r.expire(session_id, expire_seconds)
    return session_id

create_session(1001, {
    "username": "alice",
    "role": "admin",
    "login_time": str(time.time())
})

print(r.hgetall("session:1001"))
```

#### C. Recent Items / Activity Feed (List)

```python
def add_recent_view(user_id: int, product_id: str, max_items=10):
    key = f"user:{user_id}:recent"
    r.lpush(key, product_id)
    r.ltrim(key, 0, max_items - 1)   # Keep only latest 10
    r.expire(key, 86400)             # Expire after 1 day

add_recent_view(1001, "prod-99")
add_recent_view(1001, "prod-42")
print(r.lrange("user:1001:recent", 0, -1))
```

#### D. Unique Visitors / Tags (Set)

```python
def track_visitor(page: str, user_id: str):
    key = f"page:{page}:visitors"
    r.sadd(key, user_id)
    r.expire(key, 86400)

track_visitor("home", "user-1")
track_visitor("home", "user-2")
track_visitor("home", "user-1")   # Duplicate – ignored

print("Unique visitors:", r.scard("page:home:visitors"))
print(r.smembers("page:home:visitors"))
```

#### E. Leaderboard (Sorted Set)

```python
def update_score(player: str, points: int):
    r.zincrby("game:leaderboard", points, player)

update_score("Alice", 50)
update_score("Bob", 80)
update_score("Charlie", 30)
update_score("Alice", 20)

# Top 3
print(r.zrevrange("game:leaderboard", 0, 2, withscores=True))

# Player rank (1-based)
rank = r.zrevrank("game:leaderboard", "Alice")
print(f"Alice rank: {rank + 1 if rank is not None else 'Not found'}")
```

---

### 2. Important Concepts You Must Know Now

#### Expiration Strategies

```python
r.set("temp_key", "value", ex=30)          # expire in 30 seconds
r.setex("temp_key2", 60, "value")          # same thing
r.expire("existing_key", 120)              # set expire on existing key
r.persist("key")                           # remove expiration
print(r.ttl("temp_key"))                   # remaining seconds (-1 = no expire, -2 = key gone)
```

**Common patterns**:
- Short TTL for cache (30s – 5min)
- Longer TTL for sessions (1 hour – 1 day)
- Never-expiring for permanent data (or use very long TTL)

#### Key Naming Best Practice

Always use a clear pattern:

```
user:{id}:profile
user:{id}:session
page:{slug}:visitors
game:leaderboard
cache:product:{id}
```

This makes it easy to delete groups later with patterns (using `SCAN`).

#### Pipeline (Big Performance Boost)

Instead of sending one command at a time:

```python
pipe = r.pipeline()

pipe.set("key1", "value1")
pipe.set("key2", "value2")
pipe.incr("counter")
pipe.hset("user:1", mapping={"name": "Bob"})

results = pipe.execute()
print(results)
```

Pipelines reduce network round-trips → much faster when doing many operations.

---

### 3. Quick Practice Tasks

1. Create a **cache** for product details that expires after 2 minutes.
2. Implement a **simple rate limiter**: allow maximum 5 requests per user per minute (hint: use `INCR` + `EXPIRE`).
3. Build a **top 5 products** leaderboard using Sorted Set.
4. Use a **pipeline** to create 10 users at once.

---

### What’s Next?

Choose one:

**A.** Rate Limiter + Distributed Lock (very common interview + real project topic)  
**B.** Transactions (`MULTI/EXEC`) + more advanced Pipelines  
**C.** Small complete project (e.g. simple URL shortener or session-based shopping cart)  
**D.** Redis Streams (modern queues) + Pub/Sub  

Just reply with **A / B / C / D** (or tell me what you want).

**Next: Rate Limiter + Distributed Lock (Very Important)**

These two patterns appear in almost every real Redis project and many interviews.

---

### 1. Simple Rate Limiter (Fixed Window)

**Goal**: Allow a user maximum **5 requests per minute**.

```python
import redis
import time

r = redis.Redis(host='localhost', port=6379, decode_responses=True)

def is_allowed(user_id: str, limit: int = 5, window: int = 60) -> bool:
    key = f"rate_limit:{user_id}"
    
    # Increment the counter
    current = r.incr(key)
    
    # Set expiration only on the first request
    if current == 1:
        r.expire(key, window)
    
    return current <= limit

# Test
user = "user:1001"

for i in range(7):
    allowed = is_allowed(user)
    print(f"Request {i+1}: {'Allowed' if allowed else 'Blocked'}")
    time.sleep(0.3)
```

**How it works**:
- First request → creates key + sets 60s expiry
- Next requests → just increment
- After 60 seconds the key disappears → counter resets

---

### 2. Better Rate Limiter (Sliding Window – Recommended)

Fixed window has a problem (burst at the edge of the window). Here’s a simple sliding version using Sorted Set:

```python
def is_allowed_sliding(user_id: str, limit: int = 5, window: int = 60) -> bool:
    key = f"rate_limit_sliding:{user_id}"
    now = time.time()
    
    pipe = r.pipeline()
    
    # Remove old requests outside the window
    pipe.zremrangebyscore(key, 0, now - window)
    
    # Count current requests in the window
    pipe.zcard(key)
    
    # Add current request
    pipe.zadd(key, {str(now): now})
    
    # Set expiry
    pipe.expire(key, window)
    
    results = pipe.execute()
    current_count = results[1]
    
    return current_count < limit
```

---

### 3. Distributed Lock (Critical Pattern)

**Problem**: Multiple processes/servers trying to do the same thing at the same time (e.g. process a payment, update inventory).

**Solution**: Redis Distributed Lock

```python
import uuid
import time

def acquire_lock(lock_name: str, acquire_timeout: float = 10, lock_timeout: int = 30):
    """
    Try to acquire a lock.
    Returns lock identifier if successful, otherwise None
    """
    identifier = str(uuid.uuid4())
    end = time.time() + acquire_timeout
    
    while time.time() < end:
        # SET key value NX EX seconds
        if r.set(lock_name, identifier, nx=True, ex=lock_timeout):
            return identifier
        time.sleep(0.01)   # small sleep to avoid busy waiting
    
    return None

def release_lock(lock_name: str, identifier: str) -> bool:
    """
    Release the lock only if we still own it
    """
    pipe = r.pipeline(True)
    while True:
        try:
            pipe.watch(lock_name)
            current_value = pipe.get(lock_name)
            
            if current_value == identifier:
                pipe.multi()
                pipe.delete(lock_name)
                pipe.execute()
                return True
            
            pipe.unwatch()
            break
        except redis.WatchError:
            continue
    
    return False
```

#### How to use the lock:

```python
lock_name = "lock:process_order:12345"

identifier = acquire_lock(lock_name)

if identifier:
    try:
        print("Lock acquired! Doing critical work...")
        time.sleep(2)   # simulate work
        print("Work finished")
    finally:
        released = release_lock(lock_name, identifier)
        print("Lock released:", released)
else:
    print("Could not acquire lock")
```

**Important points**:
- Always use `nx=True` (set only if not exists)
- Always set an expiration (`ex=...`) so the lock can’t stay forever if the process crashes
- Always check the identifier before deleting (so you don’t delete someone else’s lock)

---

### 4. Practice Tasks

1. Create a rate limiter that allows **10 requests per 30 seconds**.
2. Simulate two users and show that one gets blocked after the limit.
3. Create a distributed lock and try acquiring it from two different “processes” (just run the code twice quickly).

---

### What’s Next?

Reply with one of these:

**A.** Transactions (`MULTI` / `EXEC`) + WATCH  
**B.** Pub/Sub messaging  
**C.** Redis Streams (modern queues)  
**D.** Small complete project (URL Shortener or Shopping Cart with sessions)  

Just type **A**, **B**, **C** or **D**.

**Pub/Sub + Redis Streams (Python)**

These two are used for messaging and real-time communication.

---

### 1. Pub/Sub (Publish / Subscribe)

**Simple real-time messaging**.  
One process **publishes** a message → all subscribers receive it instantly.

#### Publisher

```python
import redis
import time

r = redis.Redis(host='localhost', port=6379, decode_responses=True)

def publish_messages():
    channel = "notifications"
    
    for i in range(5):
        message = f"Hello from publisher - message {i+1}"
        r.publish(channel, message)
        print(f"Published: {message}")
        time.sleep(1)

if __name__ == "__main__":
    publish_messages()
```

#### Subscriber

```python
import redis

r = redis.Redis(host='localhost', port=6379, decode_responses=True)

def listen_messages():
    pubsub = r.pubsub()
    pubsub.subscribe("notifications")
    
    print("Listening for messages... (Press Ctrl+C to stop)")
    
    for message in pubsub.listen():
        if message["type"] == "message":
            print(f"Received: {message['data']}")

if __name__ == "__main__":
    listen_messages()
```

**How to test**:
1. Open two terminals.
2. Run the **Subscriber** first.
3. Then run the **Publisher**.

You will see messages appearing in the subscriber instantly.

#### Useful Pub/Sub Commands

```python
# Subscribe to multiple channels
pubsub.subscribe("notifications", "orders", "alerts")

# Pattern subscribe (all channels starting with "user:")
pubsub.psubscribe("user:*")

# Unsubscribe
pubsub.unsubscribe("notifications")
```

**Limitations of Pub/Sub**:
- Messages are **fire-and-forget** (if no one is listening, the message is lost).
- No persistence.
- No acknowledgment.

---

### 2. Redis Streams (Modern & More Powerful)

Streams are like a **persistent log + message queue**.  
Much better than Pub/Sub for most real applications.

#### Basic Stream Operations

```python
import redis
import time

r = redis.Redis(host='localhost', port=6379, decode_responses=True)

# 1. Add messages to a stream
def add_to_stream():
    for i in range(5):
        message_id = r.xadd("orders", {
            "user_id": f"user_{i}",
            "product": f"product_{i}",
            "amount": 100 + i * 10
        })
        print(f"Added message: {message_id}")
        time.sleep(0.3)

# 2. Read all messages from the stream
def read_all():
    messages = r.xrange("orders", min="-", max="+")
    for msg_id, data in messages:
        print(f"ID: {msg_id} → {data}")

# 3. Read only new messages (blocking)
def read_new_messages():
    last_id = "$"          # only new messages
    while True:
        messages = r.xread({"orders": last_id}, count=5, block=5000)
        if messages:
            for stream, msgs in messages:
                for msg_id, data in msgs:
                    print(f"New message: {msg_id} → {data}")
                    last_id = msg_id
```

---

### 3. Consumer Groups (Most Important Feature)

This is how you build reliable queues (like Kafka-lite).

```python
# Create a consumer group (run once)
try:
    r.xgroup_create("orders", "order_processors", id="0", mkstream=True)
    print("Consumer group created")
except redis.ResponseError as e:
    if "BUSYGROUP" in str(e):
        print("Group already exists")
    else:
        raise

# Consumer reading from the group
def consume_messages(consumer_name: str):
    while True:
        # Read new messages for this consumer group
        messages = r.xreadgroup(
            groupname="order_processors",
            consumername=consumer_name,
            streams={"orders": ">"},
            count=1,
            block=5000
        )
        
        if not messages:
            print(f"[{consumer_name}] Waiting for messages...")
            continue
        
        for stream, msgs in messages:
            for msg_id, data in msgs:
                print(f"[{consumer_name}] Processing: {msg_id} → {data}")
                
                # Simulate work
                time.sleep(1)
                
                # Acknowledge that the message is processed
                r.xack("orders", "order_processors", msg_id)
                print(f"[{consumer_name}] Acknowledged {msg_id}")
```

**How to test Consumer Groups**:
1. First run `add_to_stream()` a few times.
2. Create the consumer group.
3. Run two different consumers with different names:
   ```python
   consume_messages("worker-1")
   consume_messages("worker-2")
   ```

Messages will be distributed between the two workers.

---

### Quick Comparison

| Feature              | Pub/Sub          | Streams                  |
|----------------------|------------------|--------------------------|
| Persistence          | No               | Yes                      |
| Message History      | No               | Yes                      |
| Multiple Consumers   | All get message  | Can load-balance         |
| Acknowledgment       | No               | Yes (`XACK`)             |
| Consumer Groups      | No               | Yes                      |
| Best for             | Live notifications | Job queues, event logs  |

---

### Practice Tasks

1. Create a Pub/Sub system where one process sends “order placed” notifications and another listens.
2. Create a Stream called `notifications` and add 10 messages.
3. Create a consumer group and make two consumers process the messages.

---

**What do you want next?**

Reply with one:

- **A** → Transactions + WATCH  
- **D** → Small complete project (URL Shortener or Shopping Cart)  
- **More Streams** (pending messages, claiming, etc.)  
- **Something else**