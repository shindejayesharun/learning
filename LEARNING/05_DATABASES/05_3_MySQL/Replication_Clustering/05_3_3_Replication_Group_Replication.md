# MySQL: Replication Topologies & InnoDB Cluster

Binary logging, GTID replication, Source-Replica topology, MySQL Group Replication (MGR), and InnoDB Cluster architecture.

---

## 1. Binary Logging & GTID Based Replication

- **Binary Log (Binlog)**: Records database modification events for replication and point-in-time recovery.
  - `STATEMENT`: Logs raw SQL statements.
  - `ROW` (Recommended): Logs exact row modifications.
  - `MIXED`: Combines Statement and Row logging.
- **GTID (Global Transaction Identifier)**: Uniquely identifies transactions across a replication cluster (`UUID:Transaction_ID`).

```sql
-- Check Replication Status on Replica
SHOW REPLICA STATUS\G
```

---

## 2. MySQL Group Replication (MGR) & InnoDB Cluster

```
                     ┌──────────────────────────┐
                     │       ProxySQL /         │
                     │      MySQL Router        │
                     └─────────────┬────────────┘
                                   │ Routing Traffic
          ┌────────────────────────┼────────────────────────┐
          ▼                        ▼                        ▼
┌──────────────────┐     ┌──────────────────┐     ┌──────────────────┐
│ MySQL Node 1     │     │ MySQL Node 2     │     │ MySQL Node 3     │
│ (Primary Writer) │     │ (Secondary Read) │     │ (Secondary Read) │
└─────────┬────────┘     └─────────┬────────┘     └─────────┬────────┘
          │                        │                        │
          └────────────────────────┼────────────────────────┘
                                   ▼
                      Group Communication System 
                      (Paxos Consensus Protocol)
```

- **Single-Primary Mode**: One node accepts writes; remaining nodes serve read-only queries with automatic failover.
- **Multi-Primary Mode**: All nodes accept write queries simultaneously.
