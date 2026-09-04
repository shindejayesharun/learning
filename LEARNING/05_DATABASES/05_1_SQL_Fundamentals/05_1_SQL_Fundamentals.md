# 05_1_SQL_Fundamentals - Master Book Index & Roadmap

---

## Part I: Relational Theory & SQL Foundations (SQL_Basics)

### 1. Introduction to Relational Model & SQL Language
- Relational Database Management Systems (RDBMS) Concepts
- Edgar F. Codd’s 12 Rules & Relational Algebra (Selection, Projection, Join, Union)
- SQL Sublanguages Overview
  - Data Definition Language (DDL): `CREATE`, `ALTER`, `DROP`, `TRUNCATE`, `RENAME`
  - Data Manipulation Language (DML): `SELECT`, `INSERT`, `UPDATE`, `DELETE`, `MERGE`
  - Data Control Language (DCL): `GRANT`, `REVOKE`
  - Transaction Control Language (TCL): `COMMIT`, `ROLLBACK`, `SAVEPOINT`
- Database Normalization Theory (1NF, 2NF, 3NF, BCNF, 4NF, 5NF) vs Denormalization Trade-offs

### 2. Basic Querying & Filtering Techniques
- The `SELECT` Statement & Column Aliasing
- Filtering Rows with `WHERE` Clause
- Logical Operators (`AND`, `OR`, `NOT`) & Operator Precedence
- Range & Set Operators (`BETWEEN ... AND ...`, `IN (...)`)
- Pattern Matching (`LIKE`, `ILIKE`, Wildcards `%` and `_`, Regex matchers)
- Handling NULL Values (`IS NULL`, `IS NOT NULL`, `COALESCE()`, `NULLIF()`)
- Sorting Result Sets (`ORDER BY`, `ASC`, `DESC`, Multi-column sort, Handling NULLs in sort)
- Limiting & Paging (`LIMIT`, `OFFSET`, `FETCH FIRST ... ROWS ONLY`)

### 3. Data Integrity & Constraints
- Primary Key Constraints (`PRIMARY KEY`, Composite Primary Keys)
- Foreign Key Constraints (`FOREIGN KEY`, Referential Integrity, Cascading Actions: `ON DELETE CASCADE`, `ON UPDATE SET NULL`)
- Unique Constraints (`UNIQUE`)
- Check Constraints (`CHECK`) & Default Values (`DEFAULT`)
- Domain Constraints & Not Null Rules (`NOT NULL`)

---

## Part II: Multi-Table Operations & Relationships (Joins)

### 4. SQL Joins Deep Dive
- Conceptual Mechanics of Set Intersections in Relational Databases
- `INNER JOIN` - Syntax, On Conditions, Implicit vs Explicit Join Syntax
- `LEFT OUTER JOIN` - Preserving Left Table Rows & Identifying Unmatched Records
- `RIGHT OUTER JOIN` - Preserving Right Table Rows & Conversion to Left Joins
- `FULL OUTER JOIN` - Complete Union of Two Tables
- `CROSS JOIN` - Cartesian Products & Generating Combinatorial Sets
- `SELF JOIN` - Querying Hierarchical & Recursive Datasets within the Same Table
- Multi-Table Joins & Join Order Optimizer Mechanics

### 5. Set Operations & Subqueries
- Set Operations
  - `UNION` vs `UNION ALL` (Deduplication Overhead vs Raw Concatenation)
  - `INTERSECT` & `EXCEPT` / `MINUS`
  - Requirements for Set Operations (Column Count & Type Compatibility)
- Subqueries & Nested Queries
  - Scalar Subqueries (Single Value Returns)
  - Column / Row Subqueries
  - Table Subqueries & Derived Tables (`FROM (SELECT ...) AS temp`)
  - Correlated Subqueries & Performance Implications
  - `EXISTS` vs `IN` Subquery Mechanics

---

## Part III: Data Summarization & Grouping (Aggregations)

### 6. Aggregate Functions & Grouping
- Standard Aggregate Functions (`COUNT()`, `SUM()`, `AVG()`, `MIN()`, `MAX()`)
- `COUNT(*)` vs `COUNT(column)` vs `COUNT(DISTINCT column)`
- Grouping Data with `GROUP BY` Clause
- Filtering Aggregates with `HAVING` Clause (`WHERE` vs `HAVING` Order of Execution)
- Multi-level Aggregation & Subtotals
  - `GROUP BY ROLLUP`
  - `GROUP BY CUBE`
  - `GROUPING SETS`

### 7. Logical Expressions & Conditional Aggregation
- Conditional Logic with `CASE` Statement
  - Simple `CASE` vs Searched `CASE`
  - Inline Conditional Transformation in `SELECT`
- Conditional Aggregation (`SUM(CASE WHEN ... THEN 1 ELSE 0 END)`, `FILTER (WHERE ...)`)
- Pivoting Data (Converting Rows to Columns using `CASE` / `FILTER`)
- Unpivoting Datasets

---

## Part IV: Advanced SQL Techniques & Analytics (Advanced_SQL)

### 8. Window Functions & Analytic Queries
- Window Functions vs Aggregate Functions
- The `OVER()` Clause Mechanics
- Partitioning & Ordering (`PARTITION BY`, `ORDER BY` inside OVER)
- Framing Clauses (`ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`, `RANGE BETWEEN ...`)
- Ranking Window Functions (`ROW_NUMBER()`, `RANK()`, `DENSE_RANK()`, `NTILE()`)
- Value / Navigation Functions (`LAG()`, `LEAD()`, `FIRST_VALUE()`, `LAST_VALUE()`, `NTH_VALUE()`)
- Cumulative Aggregates (Running Totals, Moving Averages)

### 9. Common Table Expressions (CTEs) & Recursive SQL
- Non-Recursive CTEs (`WITH cte_name AS (...)`)
- Improving Readability & Modular Query Design with CTEs vs Subqueries
- Multiple CTEs & Chained CTE Pipelines
- Recursive CTEs (`WITH RECURSIVE`)
  - Anchor Member & Recursive Member Syntax
  - Processing Hierarchical Data (Organizational Charts, Category Trees, Graph Traversal)
  - Termination Conditions & Max Recursion Depth Safeguards

### 10. Advanced Schema Objects & Programmability
- Views (`CREATE VIEW`) - Abstracting Complex Queries & Security Layering
- Materialized Views (`CREATE MATERIALIZED VIEW`, `REFRESH MATERIALIZED VIEW`)
- Database Transactions & ACID Properties
  - Atomicity, Consistency, Isolation, Durability
  - Isolation Levels (Read Uncommitted, Read Committed, Repeatable Read, Serializable)
  - Concurrency Phenomena (Dirty Reads, Non-repeatable Reads, Phantom Reads, Serialization Anomalies)

---

## Part V: Query Performance & Optimization (Query_Optimization)

### 11. Database Indexing Fundamentals
- Index Data Structures (B-Trees, B+ Trees, Hash Indexes)
- Single-Column vs Composite / Multi-Column Indexes
- Leftmost Prefix Rule in Composite Indexes
- Clustered vs Non-Clustered Indexes
- Covering Indexes & Index-Only Scans

### 12. Query Execution & Performance Tuning
- Understanding SQL Logical Processing Order (`FROM` -> `WHERE` -> `GROUP BY` -> `HAVING` -> `SELECT` -> `ORDER BY`)
- Analyzing Execution Plans (`EXPLAIN`, `EXPLAIN ANALYZE`)
- Cost-Based Optimizer (CBO) Mechanics (Statistics, Table Scans vs Index Scans, Join Algorithms: Nested Loop, Hash Join, Merge Join)
- Anti-patterns to Avoid
  - Functions on Indexed Columns (`WHERE YEAR(created_at) = 2026`)
  - Implicit Type Conversions
  - Selective `LIKE '%term'` Prefix Searches
  - Excessive Joins & Unnecessary Subqueries
