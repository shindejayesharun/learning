# Elasticsearch: Distributed Lucene Architecture & Sharding

Apache Lucene inverted index architecture, Elasticsearch cluster nodes, Primary vs Replica Shards, and document routing mechanics.

---

## 1. Apache Lucene Inverted Index

```
   Document 1: "FastAPI is modern Python"
   Document 2: "Python is fast and modern"

   Inverted Index (Term Dictionary -> Postings List):
   ┌────────────┬───────────────────┐
   │ Term       │ Doc IDs (Postings)│
   ├────────────┼───────────────────┤
   │ fastapi    │ [ Doc 1 ]         │
   │ fast       │ [ Doc 2 ]         │
   │ modern     │ [ Doc 1, Doc 2 ]  │
   │ python     │ [ Doc 1, Doc 2 ]  │
   └────────────┴───────────────────┘
```

---

## 2. Distributed Cluster & Shard Routing Mechanics

```
                       ┌───────────────────────────┐
                       │     Elasticsearch Cluster │
                       └─────────────┬─────────────┘
                                     │
           ┌─────────────────────────┴─────────────────────────┐
           ▼                                                   ▼
┌──────────────────────┐                            ┌──────────────────────┐
│       Node 1         │                            │       Node 2         │
│ ┌──────────────────┐ │                            │ ┌──────────────────┐ │
│ │ Primary Shard 0  │ │ <─── Sync Replication ───> │ │ Replica Shard 0  │ │
│ └──────────────────┘ │                            │ └──────────────────┘ │
│ ┌──────────────────┐ │                            │ ┌──────────────────┐ │
│ │ Replica Shard 1  │ │ <─── Sync Replication ───> │ │ Primary Shard 1  │ │
│ └──────────────────┘ │                            │ └──────────────────┘ │
└──────────────────────┘                            └──────────────────────┘
```

### Document Shard Routing Formula
```
shard_num = hash(routing_value) % number_of_primary_shards
```
