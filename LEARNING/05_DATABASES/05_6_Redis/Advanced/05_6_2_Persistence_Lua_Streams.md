# Redis: Persistence (RDB/AOF), Lua Scripting & Redis Streams

RDB snapshots vs AOF logging, atomic execution via Lua scripts, and consumer groups with Redis Streams.

---

## 1. Persistence Mechanics: RDB vs AOF

- **RDB (Redis Database Snapshots)**: Point-in-time binary snapshot of memory (`dump.rdb`). Fast startup, low disk space, potential data loss between snapshots.
- **AOF (Append-Only File)**: Logs every write command (`appendonly.aof`). High durability (`appendfsync everysec`), larger file size, background rewrite engine (`BGREWRITEAOF`).

```ini
# Recommended Hybrid Persistence Configuration
save 900 1
save 300 10
appendonly yes
appendfsync everysec
aof-use-rdb-preamble yes   # Hybrid RDB+AOF format
```

---

## 2. Atomic Execution with Lua Scripting

Lua scripts execute atomically inside Redis's single thread, preventing race conditions without multi-command network latency.

```lua
-- Rate Limiting Lua Script (Atomic Check-and-Increment)
local key = KEYS[1]
local limit = tonumber(ARGV[1])
local current = tonumber(redis.call('get', key) or "0")

if current + 1 > limit then
    return 0  -- Rate limit exceeded
else
    redis.call("INCRBY", key, 1)
    if current == 0 then
        redis.call("EXPIRE", key, 60)
    end
    return 1  -- Success
end
```

---

## 3. Redis Streams (Message Logging Data Structure)

```bash
# Append event to Stream
XADD mystream * sensor_id 123 temperature 24.5

# Create Consumer Group
XGROUP CREATE mystream mygroup $ MKSTREAM

# Read from Consumer Group
XREADGROUP GROUP mygroup consumer_1 COUNT 10 BLOCK 2000 STREAMS mystream >

# Acknowledge Processed Message
XACK mystream mygroup 1672531200000-0
```
