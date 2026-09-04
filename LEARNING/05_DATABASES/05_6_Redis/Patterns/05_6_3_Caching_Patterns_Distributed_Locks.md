# Redis: Architectural Caching Patterns & Distributed Locks

Cache-aside, Write-through, Write-behind patterns, Thundering Herd mitigation, and Redlock distributed locking.

---

## 1. Architectural Caching Patterns

### Cache-Aside (Lazy Loading) Pattern
```
  App  ─── 1. Check Cache ───►  Redis
   │                              │ (Miss)
   ├─── 2. Query Database ───► Database
   └─── 3. Write Cache ──────► Redis
```

---

## 2. Thundering Herd & Cache Breakdown Mitigation

- **Cache Breakdown**: High-concurrency key expires, causing thousands of concurrent database hits.
- **Solution: Mutex Locking (Single-Flight)**: First process acquires lock to compute value; remaining requests wait for cached result.

---

## 3. Distributed Locking (`Redlock` Algorithm)

To safely acquire a lock across distributed nodes:

```bash
# Acquire Lock with TTL & Unique Random Token
SET lock:resource_name "unique_token_12345" NX PX 30000
```

### Safe Release Lua Script (Only releases if token matches)
```lua
if redis.call("get", KEYS[1]) == ARGV[1] then
    return redis.call("del", KEYS[1])
else
    return 0
end
```
