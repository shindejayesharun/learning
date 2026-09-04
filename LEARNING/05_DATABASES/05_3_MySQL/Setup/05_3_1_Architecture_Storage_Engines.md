# MySQL: Architecture & Storage Engine Ecosystem

Pluggable storage engine architecture, Server layer vs Storage layer, InnoDB vs MyISAM comparison, and MySQL server tuning.

---

## 1. Pluggable Storage Engine Architecture

```
                  ┌─────────────────────────────────────────┐
                  │              Client Layer               │
                  └────────────────────┬────────────────────┘
                                       │ Connections
                                       ▼
                  ┌─────────────────────────────────────────┐
                  │              Server Layer               │
                  │  (Connection Pool, SQL Parser, Optimizer│
                  │   Caches, Triggers, Views, Functions)   │
                  └────────────────────┬────────────────────┘
                                       │ API Interface
             ┌─────────────────────────┼─────────────────────────┐
             ▼                         ▼                         ▼
  ┌────────────────────┐    ┌────────────────────┐    ┌────────────────────┐
  │   InnoDB Engine    │    │   MyISAM Engine    │    │   Memory Engine    │
  │ (ACID, Row-locks)  │    │  (Table-locks)     │    │   (In-RAM Hash)    │
  └────────────────────┘    └────────────────────┘    └────────────────────┘
```

---

## 2. Storage Engines Comparison

| Feature | InnoDB | MyISAM | Memory |
| :--- | :--- | :--- | :--- |
| **Transactions (ACID)** | ✅ Yes | ❌ No | ❌ No |
| **Locking Granularity** | Row-level Locking | Table-level Locking | Table-level Locking |
| **Foreign Keys** | ✅ Yes | ❌ No | ❌ No |
| **Crash Recovery** | ✅ Redo/Undo Logs | ❌ Manual Repair | ❌ Lost on Restart |
| **Primary Use Cases** | OLTP Web Apps, E-Commerce | Legacy Read-only Data | Temporary Tables, Caching |

---

## 3. Server Configuration (`my.cnf`)

```ini
[mysqld]
# InnoDB Memory Settings
innodb_buffer_pool_size = 8G          # Recommended 70-80% RAM for dedicated DB
innodb_buffer_pool_instances = 8
innodb_log_file_size = 1G
innodb_flush_log_at_trx_commit = 1    # Full ACID compliance

# Connections & Threads
max_connections = 1000
thread_cache_size = 64
table_open_cache = 4000
```
