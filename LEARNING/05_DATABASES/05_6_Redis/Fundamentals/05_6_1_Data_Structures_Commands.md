# Redis: Core Data Structures & Key Eviction Policies

Single-threaded event loop architecture, 7 core data structures, key expiration, and memory eviction policies (LRU / LFU).

---

## 1. Single-Threaded Event Loop & Memory Architecture

```
                       ┌───────────────────────────┐
                       │    Multiplexed Sockets    │
                       └─────────────┬─────────────┘
                                     │ epoll / kqueue
                                     ▼
                       ┌───────────────────────────┐
                       │ Single Thread Event Loop  │
                       │ (Executes Commands 1-by-1)│
                       └─────────────┬─────────────┘
                                     │
                       ┌─────────────┴─────────────┐
                       ▼                           ▼
            ┌─────────────────────┐     ┌─────────────────────┐
            │ In-Memory Key-Value │     │   Background I/O    │
            │   Dictionary        │     │ (AOF/RDB Fsync, Bio)│
            └─────────────────────┘     └─────────────────────┘
```

---

## 2. Core Data Structures & Commands

```bash
# 1. STRINGS (Key-Value, Atomic Counters, Bitmaps)
SET user:100 "John" EX 3600    # Set with 1 hr expiration
INCR page:views:count          # Atomic Increment

# 2. HASHES (Field-Value Object Maps)
HSET user:1000 name "Alice" email "alice@example.com" age 30
HGETALL user:1000

# 3. LISTS (Linked Lists / Quicklists for Message Queues)
LPUSH tasks "job_1" "job_2"
RPOP tasks

# 4. SETS (Unordered Unique Collections)
SADD tags "python" "fastapi" "redis"
SINTER tags:user1 tags:user2   # Intersection

# 5. SORTED SETS (ZSets - SkipList + Hash Table for Leaderboards)
ZADD leaderboard 1500 "player1" 2300 "player2"
ZRANGE leaderboard 0 -1 WITHSCORES REV

# 6. HYPERLOGLOG (Probabilistic Unique Cardinality Counting)
PFADD unique_visitors "192.168.1.1" "10.0.0.1"
PFCOUNT unique_visitors

# 7. GEOSPATIAL (Radius Proximity Queries)
GEOADD drivers -122.4194 37.7749 "driver_1"
GEORADIUS drivers -122.4194 37.7749 5 km
```

---

## 3. Memory Eviction Policies (`redis.conf`)

When memory reaches `maxmemory`, Redis evicts keys according to policy:
- `allkeys-lru`: Evict least recently used key among all keys.
- `volatile-lru`: Evict least recently used key among keys with TTL.
- `allkeys-lfu`: Evict least frequently used key.
- `noeviction` (Default): Returns error on writes when full.
