# PostgreSQL: Architecture, Configuration & Administration

Process architecture, memory allocation (`shared_buffers`, `work_mem`), configuration files (`postgresql.conf`, `pg_hba.conf`), and psql administration.

---

## 1. Process & Memory Architecture

```
                               ┌───────────────────────────┐
                               │  Client Applications     │
                               └─────────────┬─────────────┘
                                             │ Connections
                                             ▼
                               ┌───────────────────────────┐
                               │ Postmaster Main Process   │
                               └─────────────┬─────────────┘
                                             │ Forks
                         ┌───────────────────┼───────────────────┐
                         ▼                   ▼                   ▼
                 ┌───────────────┐   ┌───────────────┐   ┌───────────────┐
                 │ Backend Proc 1│   │ Backend Proc 2│   │ Background    │
                 │ (work_mem)    │   │ (work_mem)    │   │ Workers       │
                 └───────┬───────┘   └───────┬───────┘   └───────┬───────┘
                         │                   │                   │
                         └───────────────────┼───────────────────┘
                                             ▼
                               ┌───────────────────────────┐
                               │     Shared Memory         │
                               │  - shared_buffers         │
                               │  - wal_buffers            │
                               └───────────────────────────┘
```

---

## 2. Key Tuning Parameters (`postgresql.conf`)

```ini
# Memory Configuration
shared_buffers = 4GB                  # Recommended 25% of Total RAM
work_mem = 64MB                       # Memory per sort/hash operation per query
maintenance_work_mem = 512MB          # Used for VACUUM, CREATE INDEX
effective_cache_size = 12GB           # Estimate of OS disk cache (50-75% RAM)

# Write-Ahead Log (WAL)
wal_level = replica                   # Minimal, replica, or logical
max_wal_size = 16GB
min_wal_size = 2GB
checkpoint_completion_target = 0.9    # Smooth out I/O spikes
```

---

## 3. Client Authentication Security (`pg_hba.conf`)

```
# TYPE  DATABASE        USER            ADDRESS                 METHOD
# Local socket connections
local   all             all                                     trust
# IPv4 local connections (SCRAM-SHA-256)
host    all             all             127.0.0.1/32            scram-sha-256
# Docker / Internal Network with SSL
hostssl all             app_user        10.0.0.0/16             scram-sha-256
```

---

## 4. Useful `psql` Administration Commands

```bash
# Connect to database
psql -U postgres -d myapp_db

# List databases & tables
\l                  # List databases
\dt                 # List tables
\d+ users           # Show table schema & details
\x                  # Toggle expanded auto-formatting

# View current connections & locks
SELECT pid, usename, client_addr, state, query 
FROM pg_stat_activity 
WHERE state != 'idle';
```
