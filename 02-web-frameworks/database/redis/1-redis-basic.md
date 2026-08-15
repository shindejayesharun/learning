**Redis with Python – Foundation Section (Detailed Start)**

This is the complete first section. Follow it step-by-step. Do everything hands-on.

---

### 1. What is Redis? (5-minute overview)

Redis is an **in-memory data structure store**. It keeps data in RAM (very fast) and can optionally save it to disk.

Common uses:
- Cache (most popular)
- Session store
- Real-time leaderboards
- Rate limiting
- Message queues / Streams
- Distributed locks
- Pub/Sub messaging

It is **not** a full replacement for PostgreSQL/MySQL. It is excellent as a high-speed companion.

---

### 2. Install Redis (Recommended way for learning)

**Best option for beginners: Docker + Redis Stack** (includes Redis + Redis Insight GUI)

```bash
docker run -d --name redis-stack -p 6379:6379 -p 8001:8001 redis/redis-stack:latest
```

- Port `6379` → Redis server
- Port `8001` → Redis Insight (GUI) → open in browser: [http://localhost:8001](http://localhost:8001)

Check if it’s running:
```bash
docker ps
```

Alternative (plain Redis):
```bash
docker run -d --name redis -p 6379:6379 redis:latest
```

---

### 3. Install the Python client (`redis-py`)

This is the official and recommended client.

```bash
pip install redis
```

For better performance (recommended):
```bash
pip install "redis[hiredis]"
```

Create a virtual environment (good practice):
```bash
python -m venv redis-env
source redis-env/bin/activate   # Windows: redis-env\Scripts\activate
pip install "redis[hiredis]"
```

---

### 4. First Connection & Basic Test

Create a file `test_redis.py`:

```python
import redis

# Connect to local Redis
r = redis.Redis(
    host='localhost',
    port=6379,
    db=0,
    decode_responses=True   # Important: returns strings instead of bytes
)

# Test connection
print(r.ping())          # Should print: True

# Simple set / get
r.set('name', 'Grok')
print(r.get('name'))     # Grok

# Set with expiration (5 seconds)
r.set('temp', 'hello', ex=5)
print(r.get('temp'))     # hello
# Wait 6 seconds and try again → None
```

Run it:
```bash
python test_redis.py
```

**Key points**:
- Always use `decode_responses=True` for most applications (otherwise you get `b'value'`).
- `db=0` is the default database (Redis has 16 by default: 0–15).

---

### 5. Core Data Structures (Must Master)

Practice each one thoroughly.

#### A. Strings (most basic)

```python
r.set('counter', 10)
r.incr('counter')           # 11
r.incrby('counter', 5)      # 16
r.decr('counter')           # 15

r.set('user:1:name', 'Alice')
r.get('user:1:name')

# Set only if not exists
r.setnx('lock', '1')        # True first time, False after
```

#### B. Hashes (best for objects)

```python
# Store a user
r.hset('user:1001', mapping={
    'name': 'Alice',
    'email': 'alice@example.com',
    'age': 28,
    'city': 'Delhi'
})

print(r.hgetall('user:1001'))
print(r.hget('user:1001', 'name'))
print(r.hkeys('user:1001'))
print(r.hvals('user:1001'))

r.hincrby('user:1001', 'age', 1)   # age becomes 29
```

#### C. Lists (queues, stacks, recent items)

```python
r.lpush('tasks', 'task1', 'task2', 'task3')   # left push
r.rpush('tasks', 'task4')                    # right push

print(r.lrange('tasks', 0, -1))              # all items
print(r.llen('tasks'))                       # length

print(r.lpop('tasks'))                       # remove from left
print(r.rpop('tasks'))                       # remove from right
```

#### D. Sets (unique values)

```python
r.sadd('tags:python', 'redis', 'django', 'fastapi', 'redis')
print(r.smembers('tags:python'))
print(r.sismember('tags:python', 'django'))  # True
print(r.scard('tags:python'))                # count

r.srem('tags:python', 'django')
```

#### E. Sorted Sets (leaderboards, rankings)

```python
r.zadd('leaderboard', {
    'Alice': 1500,
    'Bob': 1800,
    'Charlie': 1200,
    'Diana': 2000
})

# Top 3
print(r.zrevrange('leaderboard', 0, 2, withscores=True))

# Rank of a player (0-based)
print(r.zrevrank('leaderboard', 'Bob'))

# Score of a player
print(r.zscore('leaderboard', 'Alice'))
```

---

### 6. Useful Commands You Should Practice

```python
r.exists('key')
r.delete('key')
r.expire('key', 60)          # expire in 60 seconds
r.ttl('key')                 # time to live
r.keys('*')                  # NEVER use in production (use SCAN instead)
r.flushdb()                  # delete all keys in current db (careful!)
r.type('key')                # returns the type
```

---

### 7. Practice Exercises (Do these now)

1. Create a user profile using **Hash**.
2. Make a simple **counter** that increases every time a page is viewed.
3. Build a **recently viewed products** list (max 10 items) using **List**.
4. Create a **set of unique visitors** for a page.
5. Make a **leaderboard** of top 5 players using **Sorted Set**.

---

### 8. Recommended Next Actions (This Week)

1. Open Redis Insight (`http://localhost:8001`) and explore the data you created.
2. Spend 1–2 days only practicing the 5 data structures above.
3. Go to Redis University → create free account → take the **Get Started with Redis** course (or any Python-related path available).

---

Would you like me to continue with:

**A.** More advanced examples of these data structures (with real use-cases)  
**B.** Transactions, Pipelines, and Expiration strategies  
**C.** A small complete project (e.g. simple caching system or rate limiter)  

Just reply with **A**, **B**, or **C** (or tell me what you want next).