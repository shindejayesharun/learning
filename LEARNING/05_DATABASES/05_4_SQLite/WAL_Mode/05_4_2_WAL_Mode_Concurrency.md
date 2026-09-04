# SQLite: Write-Ahead Logging (WAL Mode) & Concurrency

Rollback Journaling vs WAL Mode, readers-writer concurrency, WAL checkpointing, and memory mapping tuning.

---

## 1. Rollback Journal vs WAL Mode

- **Rollback Journal (Default)**: Writes original unchanged pages to `.journal` file before modifying main database file. Writers lock readers.
- **WAL Mode**: Appends new changes to `.wal` file. Original database file remains untouched during writes. **Readers never block writers and writers never block readers**.

```sql
-- Enable WAL Journal Mode
PRAGMA journal_mode = WAL;

-- Returns 'wal'
```

---

## 2. WAL File Mechanics & Checkpointing

WAL mode creates two auxiliary files alongside `mydb.db`:
- `mydb.db-wal`: Write-ahead log containing uncommitted & committed transactions.
- `mydb.db-shm`: Shared memory index file for fast page lookups in WAL.

```sql
-- Manual WAL Checkpoint (Flushes .wal content into .db file)
PRAGMA wal_checkpoint(FULL);

-- Synchronous Tuning for High Performance
PRAGMA synchronous = NORMAL;  -- Safe in WAL mode, faster than FULL
```

---

## 3. High Performance Pragmas for App Developers

```sql
PRAGMA journal_mode = WAL;
PRAGMA synchronous = NORMAL;
PRAGMA cache_size = -64000;    -- 64MB Cache size
PRAGMA temp_store = MEMORY;    -- Keep temp tables in RAM
PRAGMA mmap_size = 268435456;  -- 256MB Memory-mapped I/O
```
