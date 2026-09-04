# MySQL: Indexing Strategies, Optimizer Hints & Slow Log Analysis

Clustered vs Secondary indexes in InnoDB, Index Condition Pushdown (ICP), `EXPLAIN FORMAT=TREE`, and slow query log analysis with Percona Toolkit.

---

## 1. InnoDB Clustered Index vs Secondary Index Lookups

```
  Secondary Index Lookup (e.g., idx_email)
  ┌───────────────────────────┐
  │ email: john@example.com   │
  │ primary_key: 42           │ ───►  Clustered Index Lookup (Primary Key)
  └───────────────────────────┘       ┌───────────────────────────┐
                                      │ primary_key: 42           │
                                      │ Row Data: [John, 28, ...] │
                                      └───────────────────────────┘
```

- **Clustered Index**: Stores physical table data organized by Primary Key.
- **Secondary Index**: Stores indexed column value + Primary Key reference. Searching via secondary index requires a **Double Lookup** unless covered.

---

## 2. Query Optimization & Index Condition Pushdown (ICP)

Index Condition Pushdown allows MySQL to evaluate `WHERE` clause conditions directly inside the storage engine layer before returning rows to the server layer.

```sql
-- EXPLAIN FORMAT=TREE Diagnosis
EXPLAIN FORMAT=TREE
SELECT * FROM orders
WHERE customer_id = 500 AND status LIKE 'PENDING%';
```

---

## 3. Slow Query Log Analysis with Percona Toolkit

```bash
# Enable Slow Query Log
SET GLOBAL slow_query_log = 'ON';
SET GLOBAL long_query_time = 1.0; # Log queries > 1 second

# Analyze Log File with Percona Toolkit
pt-query-digest /var/log/mysql/mysql-slow.log
```
