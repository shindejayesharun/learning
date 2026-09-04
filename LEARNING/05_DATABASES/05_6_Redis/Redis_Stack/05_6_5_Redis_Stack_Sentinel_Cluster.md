# Redis: Redis Stack, Sentinel & Cluster Topology

Redis Stack extensions (RediSearch, RedisJSON, Vector Search), Redis Sentinel failover, and Redis Cluster 16384 Hash Slot architecture.

---

## 1. Redis Stack: RediSearch & Vector Similarity Search

```bash
# RediSearch & Vector Index Creation
FT.CREATE idx:vss ON HASH PREFIX 1 doc: SCHEMA \
    title TEXT \
    v VECTOR HNSW 6 TYPE FLOAT32 DIM 1536 DISTANCE_METRIC COSINE

# Vector Similarity Search Query
FT.SEARCH idx:vss "*=>[KNN 5 @v $vec AS score]" PARAMS 2 vec "\x00\x00..." SORTBY score ASC
```

---

## 2. High Availability with Redis Sentinel

```
                     ┌───────────────────────────┐
                     │     Sentinel Nodes        │
                     │ (Monitors Master & Fails) │
                     └─────────────┬─────────────┘
                                   │ Failover Control
          ┌────────────────────────┴────────────────────────┐
          ▼                                                 ▼
┌───────────────────┐                             ┌───────────────────┐
│   Redis Master    │ ──── Sync Replication ────► │   Redis Replica   │
│ (Accepts Writes)  │                             │   (Read-Only)     │
└───────────────────┘                             └───────────────────┘
```

---

## 3. Distributed Sharding with Redis Cluster

- **16,384 Hash Slots**: Keys are mapped to slots via `CRC16(key) % 16384`.
- **Hash Tags**: Force multiple related keys into the exact same hash slot (`SET user:{100}:profile "..."` and `SET user:{100}:orders "..."`).
