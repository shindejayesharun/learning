# PostgreSQL: Replication, Connection Pooling (PgBouncer) & Diagnostics

Physical streaming replication, logical replication, PgBouncer connection pooling, and diagnosing query performance with `pg_stat_statements`.

---

## 1. Physical Streaming vs Logical Replication

- **Physical Streaming Replication**: Byte-level replication of WAL logs from primary to standby instances. Standard for High Availability & Disaster Recovery.
- **Logical Replication**: Row-level event streaming based on Publish/Subscribe model. Allows selective table replication across different PostgreSQL versions.

```sql
-- Create Publication on Primary
CREATE PUBLICATION app_publication FOR TABLE users, orders;

-- Create Subscription on Replica
CREATE SUBSCRIPTION app_subscription
CONNECTION 'host=primary-db.internal port=5432 dbname=myapp user=rep_user password=secret'
PUBLICATION app_publication;
```

---

## 2. PgBouncer Connection Pooling

PgBouncer manages client connections to prevent memory exhaustion from excessive PostgreSQL backend processes.

```ini
; pgbouncer.ini
[databases]
myapp = host=127.0.0.1 port=5432 dbname=myapp

[pgbouncer]
listen_addr = *
listen_port = 6432
auth_type = scram-sha-256
auth_file = /etc/pgbouncer/userlist.txt
pool_mode = transaction    ; Recommended: Releases connection after transaction
max_client_conn = 5000
default_pool_size = 50
```

---

## 3. Identifying Slow Queries with `pg_stat_statements`

```sql
-- Enable Extension
CREATE EXTENSION IF NOT EXISTS pg_stat_statements;

-- Top 5 Most Time-Consuming Queries
SELECT 
    query,
    calls,
    round(total_exec_time::numeric, 2) AS total_ms,
    round(mean_exec_time::numeric, 2) AS avg_ms,
    rows
FROM pg_stat_statements
ORDER BY total_exec_time DESC
LIMIT 5;
```
