# 05_6_Redis - Master Book Index & Roadmap

---

## Part I: Redis Architecture & Data Structures (Fundamentals)

### 1. Introduction to Redis & In-Memory Data Store
- In-Memory Data Store Concepts, Performance & Low-Latency Architecture
- Single-Threaded Event Loop Engine (epoll/kqueue) vs I/O Threading (Redis 6+)
- Key-Value Store Model & Key Eviction Policies
  - `noeviction`
  - `allkeys-lru`, `volatile-lru` (Least Recently Used)
  - `allkeys-lfu`, `volatile-lfu` (Least Frequently Used)
  - `volatile-ttl`, `allkeys-random`, `volatile-random`
- Key Expiration Mechanics (Passive vs Active Expiration, `EXPIRE`, `TTL`)

### 2. Core Data Structures & Commands
- **Strings**: Commands (`SET`, `GET`, `INCR`, `DECR`, `MSET`, `MGET`, `SETNX`, Bitmaps: `SETBIT`, `GETBIT`, `BITCOUNT`)
- **Hashes**: Field-Value Maps (`HSET`, `HGET`, `HGETALL`, `HMSET`, `HINCRBY`)
- **Lists**: Linked Lists / Quicklists (`LPUSH`, `RPUSH`, `LPOP`, `RPOP`, `LRANGE`, `BLPOP`, `BRPOP`)
- **Sets**: Unordered Unique Collections (`SADD`, `SREM`, `SMEMBERS`, `SISMEMBER`, `SUNION`, `SINTER`, `SDIFF`)
- **Sorted Sets (ZSets)**: SkipList + Hash Table Architecture (`ZADD`, `ZRANGE`, `ZRANK`, `ZSCORE`, `ZRANGEBYSCORE`)
- **HyperLogLog**: Probabilistic Cardinality Estimation (`PFADD`, `PFCOUNT`)
- **Geospatial Indexes**: Location Radius Queries (`GEOADD`, `GEODIST`, `GEORADIUS`, `GEOSEARCH`)

---

## Part II: Advanced Redis Mechanics & Persistence (Advanced)

### 3. Redis Persistence Mechanics
- RDB (Redis Database Backup) Snapshots
  - `SAVE` vs `BGSAVE` (Forking Child Process)
  - Snapshot Frequency Settings & Trade-offs
- AOF (Append-Only File) Logging
  - Fsync Policies (`appendfsync`: `always`, `everysec`, `no`)
  - AOF Rewriting Engine (`BGREWRITEAOF`)
- Hybrid Persistence (RDB-AOF Coexistence in Redis 4+)

### 4. Transactions, Scripting & Messaging
- Redis Transactions (`MULTI`, `EXEC`, `DISCARD`, `WATCH` for Optimistic Locking)
- Lua Scripting Engine (`EVAL`, `EVALSHA`, Script Caching, Atomic Script Execution)
- Functions Framework (Redis 7+ Lua Function Libraries)
- Pub/Sub Messaging Pattern (`PUBLISH`, `SUBSCRIBE`, `UNSUBSCRIBE`, `PSUBSCRIBE`, Limitations vs Message Queues)
- Redis Streams (Kafka-like Event Log Data Structure: `XADD`, `XREAD`, Consumer Groups: `XGROUP`, `XREADGROUP`, `XACK`)

---

## Part III: Redis Caching Patterns & Design (Patterns)

### 5. Architectural Caching Patterns
- Cache-Aside (Lazy Loading) Pattern
- Write-Through & Write-Behind (Write-Back) Caching Patterns
- Read-Through Caching Pattern
- Cache Stampede / Thundering Herd Problem Mitigation (Mutex Locking, Probabilistic Early Expiration)
- Cache Penetration & Cache Breakdown Strategies (Bloom Filters, Null Caching)

### 6. Distributed Locks & System Design Patterns
- Distributed Locking with Redis (`SET key value NX PX timeout`)
- Redlock Algorithm for Distributed Fault-Tolerant Locking across Multiple Master Nodes
- Distributed Rate Limiting Patterns (Fixed Window, Sliding Window Log, Token Bucket via Redis Lua)
- Distributed Leaderboard & Counting Systems using Sorted Sets

---

## Part IV: Python Integration & Async Redis (Python_Integration)

### 7. Python Clients & Framework Integration
- `redis-py` Synchronous & Asynchronous Client (`redis.asyncio`)
- Connection Pooling (`ConnectionPool`) & Connection Lifecycle
- Executing Pipelines (`pipe = r.pipeline()`) for Batch Command Performance
- FastAPI Caching Integration (`fastapi-cache2`)
- Django Redis Cache Backend (`django-redis`)
- Celery Task Broker & Result Backend Integration

---

## Part V: Redis Stack, Cluster & Production Operations (Redis_Stack)

### 8. Redis Stack Extensions
- **RediSearch**: Full-Text Search, Secondary Indexing & Vector Similarity Search (`FT.CREATE`, `FT.SEARCH`)
- **RedisJSON**: High-Performance Native JSON Document Store (`JSON.SET`, `JSON.GET`)
- **RedisBloom**: Probabilistic Data Structures (Bloom Filter, Cuckoo Filter, Count-Min Sketch, Top-K)
- **RedisTimeSeries**: Time-Series Engine (Downsampling, Aggregation, Retention Policies)

### 9. High Availability, Clustering & Operations
- Redis Sentinel Architecture (Master-Replica Monitoring, Automatic Failover, Configuration Provider)
- Redis Cluster Architecture
  - Hash Slots (16384 Hash Slots, CRC16 Key Hashing)
  - Sharding & Cluster Resharding
  - Multi-Key Command Hash Tags (`{user100}:profile`)
- Security (ACL - Access Control Lists, TLS Encryption, Rename Commands)
- Monitoring & Diagnostics (`INFO` command, `MONITOR`, `SLOWLOG`, Redis Insight)
