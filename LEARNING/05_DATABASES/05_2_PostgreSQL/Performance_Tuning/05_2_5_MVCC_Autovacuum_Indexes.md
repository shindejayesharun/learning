# PostgreSQL: MVCC, Autovacuum & Indexing Optimization

Understanding Multi-Version Concurrency Control (MVCC), dead tuple accumulation, Autovacuum tuning, and PostgreSQL index types (B-Tree, GIN, BRIN, Partial).

---

## 1. MVCC & Tuple Versioning Mechanics

PostgreSQL handles concurrency by creating new versions of updated/deleted tuples rather than overwriting in place.

- `xmin`: Transaction ID of the inserting transaction.
- `xmax`: Transaction ID of the deleting/updating transaction.

When a row is updated, PostgreSQL marks `xmax` on the old row and inserts a new row with its `xmin`. The old row becomes a **dead tuple**.

---

## 2. Autovacuum Tuning & Bloat Mitigation

```ini
# postgresql.conf Autovacuum Settings
autovacuum = on
autovacuum_max_workers = 4
autovacuum_naptime = 1min
autovacuum_vacuum_threshold = 50
autovacuum_vacuum_scale_factor = 0.05   # Trigger vacuum when 5% rows are dead
autovacuum_cost_limit = 1000
```

```sql
-- Query Table Bloat & Dead Tuples
SELECT relname, n_dead_tup, n_live_tup,
       round(n_dead_tup * 100.0 / NULLIF(n_live_tup + n_dead_tup, 0), 2) AS dead_tuple_pct
FROM pg_stat_user_tables
ORDER BY n_dead_tup DESC;
```

---

## 3. PostgreSQL Specialized Index Types

1. **B-Tree**: Default general-purpose index for comparisons (`=`, `<`, `>`, `BETWEEN`).
2. **GIN (Generalized Inverted Index)**: High performance for composite values (JSONB, Arrays, Full-Text Search).
3. **BRIN (Block Range Index)**: Ultra-compact index for large append-only series (Timestamps, Serial IDs).
4. **Partial Index**: Indexes a subset of rows (`CREATE INDEX ... WHERE is_active = TRUE`).
5. **Covering Index**: Includes non-search columns (`CREATE INDEX ... INCLUDE (email)`).
