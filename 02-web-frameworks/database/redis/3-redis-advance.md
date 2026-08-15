**3. Advanced / Production Level (Redis with Python)**

This section covers what you need to run Redis safely in real production environments.

---

### 1. Persistence (How Redis saves data to disk)

Redis is primarily in-memory, but it can persist data.

#### Two main methods:

| Method | Full Name              | How it works                          | Pros                     | Cons                        | When to use                  |
|--------|------------------------|---------------------------------------|--------------------------|-----------------------------|------------------------------|
| **RDB**    | Redis Database         | Periodic snapshots                    | Fast, small files        | Can lose data between saves | Backups                      |
| **AOF**    | Append Only File       | Logs every write operation            | More durable             | Larger files, slower        | Maximum durability           |
| **Hybrid** | RDB + AOF              | Best of both                          | Recommended              | Slightly more complex       | Most production cases        |

**Recommended production setting** (in `redis.conf`):

```conf
appendonly yes
appendfsync everysec
save 900 1
save 300 10
save 60 10000
```

In Docker you can pass:

```bash
docker run -d --name redis-prod \
  -p 6379:6379 \
  -v redis-data:/data \
  redis:latest \
  redis-server --appendonly yes --appendfsync everysec
```

---

### 2. Replication (Master → Replica)

One **Master** handles writes, one or more **Replicas** handle reads and act as backups.

**Simple setup with Docker Compose**:

```yaml
version: '3.8'
services:
  redis-master:
    image: redis:latest
    ports:
      - "6379:6379"
    command: redis-server --appendonly yes

  redis-replica:
    image: redis:latest
    ports:
      - "6380:6379"
    command: redis-server --replicaof redis-master 6379
    depends_on:
      - redis-master
```

**In Python** (reading from replica):

```python
master = redis.Redis(host='localhost', port=6379, decode_responses=True)
replica = redis.Redis(host='localhost', port=6380, decode_responses=True)

master.set("key", "value")
print(replica.get("key"))   # Can read from replica
```

---

### 3. High Availability → Redis Sentinel

Sentinel automatically detects if the Master is down and promotes a Replica to Master.

**Basic idea**:
- You run 3 Sentinel processes (odd number recommended)
- They monitor the Master
- If Master dies → they elect a new Master
- Your application connects through Sentinel (not directly to Master)

**Python connection with Sentinel**:

```python
from redis.sentinel import Sentinel

sentinel = Sentinel([
    ('localhost', 26379),
    ('localhost', 26380),
    ('localhost', 26381)
], socket_timeout=0.1)

# Get current master
master = sentinel.master_for('mymaster', decode_responses=True)
replica = sentinel.slave_for('mymaster', decode_responses=True)

master.set("hello", "world")
print(replica.get("hello"))
```

---

### 4. Horizontal Scaling → Redis Cluster

When one machine is not enough, use **Redis Cluster**.

- Data is automatically sharded across multiple nodes
- 16384 hash slots
- Minimum recommended: 3 Masters + 3 Replicas

**Python connection**:

```python
from redis.cluster import RedisCluster

rc = RedisCluster(
    host='localhost',
    port=7000,
    decode_responses=True
)

rc.set("key", "value")
print(rc.get("key"))
```

**Important**: Not all commands work the same way in Cluster (especially multi-key commands).

---

### 5. Memory Management & Eviction Policies

When Redis reaches `maxmemory`, it needs a strategy.

Common policies:

| Policy                  | Behavior                                      | Best for                  |
|-------------------------|-----------------------------------------------|---------------------------|
| `noeviction`            | Returns error when full                       | Critical data             |
| `allkeys-lru`           | Removes least recently used keys              | **Most common (cache)**   |
| `volatile-lru`          | LRU only on keys with expire                  | Mixed workloads           |
| `allkeys-lfu`           | Removes least frequently used                 | Hot data                  |
| `volatile-ttl`          | Removes keys with shortest TTL                | Time-based data           |

Set in config:

```conf
maxmemory 2gb
maxmemory-policy allkeys-lru
```

---

### 6. Security (Very Important)

```python
# With password
r = redis.Redis(
    host='localhost',
    port=6379,
    password='your-strong-password',
    decode_responses=True
)

# With ACL (Redis 6+)
r = redis.Redis(
    host='localhost',
    port=6379,
    username='appuser',
    password='userpassword',
    decode_responses=True
)
```

**Production checklist**:
- Always set a strong password
- Use ACLs (least privilege)
- Bind to private network only (`bind 127.0.0.1` or private IP)
- Enable TLS in real production
- Disable dangerous commands (`FLUSHALL`, `CONFIG`, etc.)

---

### 7. Common Production Problems & Solutions

| Problem                  | Description                              | Solution                                      |
|--------------------------|------------------------------------------|-----------------------------------------------|
| **Cache Penetration**    | Request for non-existent data hits DB    | Cache null values / Bloom Filter              |
| **Cache Breakdown**      | Hot key expires → many requests hit DB   | Mutex lock / logical expire                   |
| **Cache Avalanche**      | Many keys expire at same time            | Random TTL + circuit breaker                  |
| **Hot Key**              | One key gets massive traffic             | Local cache + sharding                        |
| **Big Key**              | Very large value                         | Split data / monitor with `MEMORY USAGE`      |

**Simple Cache Penetration protection**:

```python
def get_data(key):
    value = r.get(key)
    if value is not None:
        return value if value != "NULL" else None
    
    # Query database
    data = query_database(key)
    
    if data is None:
        r.setex(key, 60, "NULL")     # Cache the null
        return None
    
    r.setex(key, 300, data)
    return data
```

---

### 8. Monitoring & Observability

Useful commands:

```python
print(r.info())                 # Full server info
print(r.info("memory"))
print(r.info("stats"))
print(r.dbsize())
print(r.slowlog_get(10))        # Slow queries
```

**Recommended tools**:
- **Redis Insight** (GUI)
- Prometheus + Grafana (with redis_exporter)
- `redis-cli --latency` and `redis-cli --bigkeys`

---

### Production Ready Checklist

- [ ] Persistence enabled (AOF or Hybrid)
- [ ] Replication set up
- [ ] Sentinel or managed Redis (AWS ElastiCache / Redis Cloud)
- [ ] `maxmemory` + eviction policy set
- [ ] Strong password / ACL
- [ ] Monitoring in place
- [ ] Connection pooling used in Python
- [ ] Timeouts configured
- [ ] Avoid `KEYS *` (use `SCAN`)

---

**What do you want next?**

1. **Deep dive** into any of the above topics (Sentinel, Cluster, Cache problems, etc.)
2. **Python connection pooling + best practices**
3. **Small production-style project** (e.g. rate-limited API + caching + sessions)
4. **Redis Stack** (JSON, Search, Vector, TimeSeries)

Just tell me the number or the topic.