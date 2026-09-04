# SQL Fundamentals: Indexing Strategies & Execution Plan Tuning

Understanding B-Tree indexing, execution plan mechanics (`EXPLAIN`), cost-based optimizers, and avoiding common performance anti-patterns.

---

## 1. Index Structures & Composite Leftmost Prefix Rule

```
                               ┌─────────────┐
                               │ Root Node   │
                               │  [ 50, 100 ]│
                               └──────┬──────┘
                   ┌──────────────────┴──────────────────┐
                   ▼                                     ▼
           ┌──────────────┐                      ┌──────────────┐
           │ Internal Node│                      │ Internal Node│
           │  [ 20, 35 ]  │                      │  [ 120, 150 ]│
           └──────┬───────┘                      └──────┬───────┘
       ┌──────────┴──────────┐                      ┌───┴──────────────┐
       ▼                     ▼                      ▼                  ▼
┌──────────────┐      ┌──────────────┐      ┌──────────────┐    ┌──────────────┐
│ Leaf [1..19] │ <--> │Leaf [20..34] │ <--> │Leaf [100..119│<-->│Leaf [150..]  │
└──────────────┘      └──────────────┘      └──────────────┘    └──────────────┘
```

### Leftmost Prefix Rule for Composite Indexes
For index `CREATE INDEX idx_user_status_date ON users (country, status, created_at)`:
- `WHERE country = 'US'` -> ✅ Uses Index
- `WHERE country = 'US' AND status = 'active'` -> ✅ Uses Index
- `WHERE status = 'active'` -> ❌ Skips Index (violates leftmost prefix)

---

## 2. Analyzing Query Execution Plans (`EXPLAIN ANALYZE`)

```sql
EXPLAIN ANALYZE
SELECT u.username, COUNT(o.order_id)
FROM users u
JOIN orders o ON u.user_id = o.user_id
WHERE u.created_at >= '2026-01-01'
GROUP BY u.username;
```

### Key Metrics to Watch
- **Scan Types**: `Seq Scan` / `Table Scan` (Slow for large tables) vs `Index Scan` / `Index Only Scan` (Fast).
- **Join Algorithms**:
  - `Nested Loop`: Efficient for small datasets.
  - `Hash Join`: High speed for large unsorted datasets.
  - `Merge Join`: High speed for pre-sorted datasets.

---

## 3. Query Anti-Patterns to Avoid

```sql
-- ❌ BAD: Function on indexed column disables index scan
SELECT * FROM orders WHERE YEAR(created_at) = 2026;

-- ✅ GOOD: Range query allows index seek
SELECT * FROM orders WHERE created_at >= '2026-01-01' AND created_at < '2027-01-01';


-- ❌ BAD: Leading wildcard disables B-Tree index
SELECT * FROM users WHERE email LIKE '%@gmail.com';

-- ✅ GOOD: Reverse index or trigram / full-text index for wildcard searches
```
