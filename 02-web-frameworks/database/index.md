Here is your **comprehensive, modernized Database Learning Roadmap for 2026**, built with the same granular depth as your Python, Django, FastAPI, and Flask roadmaps. It covers relational databases (PostgreSQL 18), NoSQL (Redis, MongoDB), vector databases (pgvector), and production practices.

---

# 🗄️ The Ultimate Database Roadmap 2026
*From SQL Fundamentals to Distributed Vector Databases*

---

## Tier 0: Database Fundamentals & Concepts
*Goal: Understand core database theory before touching any engine.*

### 0.1 Database Types & Use Cases
*   **0.1.1 Relational Databases (RDBMS):** PostgreSQL, MySQL, SQLite — structured data, ACID transactions, complex joins.
*   **0.1.2 Document Stores:** MongoDB — flexible schemas, nested documents, horizontal scaling.
*   **0.1.3 Key-Value Stores:** Redis — caching, sessions, real-time data, pub/sub.
*   **0.1.4 Wide-Column Stores:** Cassandra, ScyllaDB — time-series, high-write throughput.
*   **0.1.5 Search Engines:** Elasticsearch, OpenSearch — full-text search, analytics, hybrid search.
*   **0.1.6 Vector Databases:** pgvector, Pinecone, Weaviate, Qdrant, Milvus — semantic search, RAG, AI embeddings.
*   **0.1.7 Graph Databases:** Neo4j — relationship-heavy data, recommendation engines.

### 0.2 Core Database Concepts
*   **0.2.1 ACID Properties:** Atomicity, Consistency, Isolation, Durability.
*   **0.2.2 CAP Theorem:** Consistency vs Availability vs Partition Tolerance — trade-offs in distributed systems.
*   **0.2.3 BASE Properties:** Basically Available, Soft state, Eventually consistent (NoSQL).
*   **0.2.4 Schema Design:** Normalization (1NF, 2NF, 3NF, BCNF) vs Denormalization.
*   **0.2.5 Data Types & Constraints:** Primary keys, foreign keys, unique constraints, check constraints, NOT NULL.
*   **0.2.6 Transactions:** BEGIN, COMMIT, ROLLBACK, SAVEPOINT.

---

## Tier 1: SQL Mastery
*Goal: Write efficient, correct SQL across any relational database.*

### 1.1 SQL Fundamentals
*   **1.1.1 SELECT Statements:** `SELECT`, `FROM`, `WHERE`, `ORDER BY`, `LIMIT`, `OFFSET`, `DISTINCT`.
*   **1.1.2 Filtering:** `=`, `!=`, `<`, `>`, `BETWEEN`, `IN`, `LIKE`, `IS NULL`, `IS NOT NULL`.
*   **1.1.3 Aggregation:** `COUNT()`, `SUM()`, `AVG()`, `MIN()`, `MAX()`, `GROUP BY`, `HAVING`.
*   **1.1.4 Joins:** `INNER JOIN`, `LEFT JOIN`, `RIGHT JOIN`, `FULL OUTER JOIN`, `CROSS JOIN`, `SELF JOIN`.
*   **1.1.5 Subqueries:** Correlated vs non-correlated, `EXISTS`, `IN`, `ANY`, `ALL`.
*   **1.1.6 Set Operations:** `UNION`, `UNION ALL`, `INTERSECT`, `EXCEPT`.

### 1.2 Advanced SQL
*   **1.2.1 Window Functions:** `ROW_NUMBER()`, `RANK()`, `DENSE_RANK()`, `NTILE()`, `LEAD()`, `LAG()`, `FIRST_VALUE()`, `LAST_VALUE()`.
    *   **Optimization tip:** `ROW_NUMBER()` can be faster than `DISTINCT` for deduplication in large datasets 
*   **1.2.2 Common Table Expressions (CTEs):** `WITH` clauses, recursive CTEs.
*   **1.2.3 Pivoting & Unpivoting:** `CASE` expressions, `crosstab`.
*   **1.2.4 Advanced Filtering:** `FILTER` clause for conditional aggregations (PostgreSQL).
    ```sql
    SELECT COUNT(*) FILTER (WHERE status = 'NEW') AS new_orders,
           COUNT(*) FILTER (WHERE status = 'CLOSED') AS closed_orders
    FROM orders;
    ```
    
*   **1.2.5 Query Optimization Basics:** `EXPLAIN`, `EXPLAIN ANALYZE`, reading query plans.

### 1.3 Data Manipulation & Definition
*   **1.3.1 DML:** `INSERT`, `UPDATE`, `DELETE`, `MERGE` (UPSERT), `RETURNING`.
*   **1.3.2 DDL:** `CREATE TABLE`, `ALTER TABLE`, `DROP TABLE`, `TRUNCATE`, `CREATE INDEX`, `DROP INDEX`.
*   **1.3.3 Views:** Simple views, materialized views, `REFRESH MATERIALIZED VIEW`.
*   **1.3.4 Stored Procedures & Functions:** PL/pgSQL, SQL functions, triggers.
*   **1.3.5 Sequences & Auto-increment:** `SERIAL`, `BIGSERIAL`, `IDENTITY` columns.

---

## Tier 2: PostgreSQL Deep Dive
*Goal: Master the world's most advanced open-source relational database.*

### 2.1 PostgreSQL Installation & Setup
*   **2.1.1 Version Strategy (2026):**
    *   **PostgreSQL 18.4** (Current, May 2026) — skip scan, UUIDv7, AIO, OAuth 2.0 auth 
    *   **PostgreSQL 17.10** — supported, stable for production.
    *   **PostgreSQL 14 EOL:** November 12, 2026 — **migrate immediately** 
*   **2.1.2 Installation:** Official packages, Docker, cloud-managed (RDS, Cloud SQL, Supabase, Neon).
*   **2.1.3 Configuration:** `postgresql.conf`, `pg_hba.conf`, `pg_ident.conf`.
*   **2.1.4 Connection:** `psql`, pgAdmin, DBeaver, DataGrip.

### 2.2 PostgreSQL 18 New Features
*   **2.2.1 B-tree Skip Scan:** Use multicolumn indexes even without leading columns — reduces index count, storage, write overhead 
    ```sql
    -- Index: CREATE INDEX idx_sales ON sales(region, category, date);
    -- Query without leading column now uses index efficiently:
    SELECT * FROM sales WHERE category = 'Electronics' AND date > '2024-01-01';
    ```
*   **2.2.2 UUIDv7 Native Support:** Time-ordered UUIDs for better B-tree performance, reduced page splits 
    ```sql
    CREATE TABLE orders (
        id UUID PRIMARY KEY DEFAULT uuidv7(),
        customer_id INT,
        total DECIMAL(10,2)
    );
    SELECT uuid_extract_timestamp(uuidv7());
    ```
*   **2.2.3 NOT NULL WITHOUT Validation Lock:** Two-phase constraint addition for zero-downtime schema changes 
    ```sql
    ALTER TABLE large_table ADD CONSTRAINT chk_email_not_null CHECK (email IS NOT NULL) NOT VALID;
    ALTER TABLE large_table VALIDATE CONSTRAINT chk_email_not_null; -- No blocking!
    ```
*   **2.2.4 Asynchronous I/O (AIO):** `io_method = 'worker'` or `'io_uring'` (Linux) for I/O-bound workloads 
*   **2.2.5 OAuth 2.0 Authentication:** Native identity provider integration 
*   **2.2.6 Enhanced EXPLAIN:** Buffer usage included by default, CPU time tracking, WAL writes 

### 2.3 PostgreSQL Advanced Features
*   **2.3.1 JSONB:** Native JSON support, GIN indexes, JSON operators (`->`, `->>`, `#>`, `@>`, `?`, `?|`).
*   **2.3.2 Full-Text Search:** `tsvector`, `tsquery`, `to_tsvector()`, `to_tsquery()`, GIN indexes.
*   **2.3.3 Partitioning:** Range, list, hash partitioning — declarative partitioning (PostgreSQL 10+).
*   **2.3.4 Inheritance:** Table inheritance for specialized schemas.
*   **2.3.5 Extensions:** `postgis` (GIS), `pg_trgm` (trigram search), `pg_stat_statements`, `pgcrypto`.
*   **2.3.6 Row-Level Security (RLS):** `CREATE POLICY`, `ENABLE ROW LEVEL SECURITY`.

### 2.4 PostgreSQL Administration
*   **2.4.1 Backup & Recovery:** `pg_dump`, `pg_dumpall`, `pg_basebackup`, PITR (Point-in-Time Recovery), WAL archiving.
*   **2.4.2 Vacuum & Autovacuum:** `VACUUM`, `VACUUM ANALYZE`, `VACUUM FULL`, tuning autovacuum.
*   **2.4.3 Monitoring:** `pg_stat_activity`, `pg_stat_user_tables`, `pg_stat_statements`, `pg_stat_io` (new in PG 18) 
*   **2.4.4 Connection Pooling:** PgBouncer, PgPool-II.
*   **2.4.5 High Availability:** Streaming replication, logical replication, Patroni, repmgr.
*   **2.4.6 Upgrade Strategies:** `pg_upgrade`, logical replication for zero-downtime upgrades.

---

## Tier 3: Indexing & Query Optimization
*Goal: Make databases fast at any scale.*

### 3.1 Index Types & Strategies
*   **3.1.1 B-tree Indexes:** Default, equality and range queries, composite indexes.
*   **3.1.2 Hash Indexes:** Equality-only queries, smaller than B-tree for large keys.
*   **3.1.3 GIN Indexes:** Full-text search, JSONB, arrays, trigram.
*   **3.1.4 GiST Indexes:** Geospatial, nearest-neighbor, range types.
*   **3.1.5 BRIN Indexes:** Block Range INdexes — large, naturally ordered tables.
*   **3.1.6 SP-GiST Indexes:** Space-partitioned GiST — IP addresses, phone numbers.
*   **3.1.7 Partial Indexes:** `CREATE INDEX ... WHERE condition` — smaller, faster for filtered queries.
*   **3.1.8 Expression Indexes:** `CREATE INDEX ON table (lower(email))` — index on computed values.
*   **3.1.9 Covering Indexes:** `INCLUDE` clause — index-only scans.

### 3.2 Query Optimization Techniques
*   **3.2.1 EXPLAIN ANALYZE:** Reading execution plans, cost estimation, actual vs planned rows.
*   **3.2.2 Index-Only Scans:** `SELECT` columns covered by index — avoid heap fetches.
*   **3.2.3 Avoid Functions on Indexed Columns:** `WHERE EXTRACT(YEAR FROM date_col) = 2026` prevents index use; use `BETWEEN` instead 
    ```sql
    -- BAD:
    WHERE EXTRACT(YEAR FROM order_date) = 2026
    -- GOOD:
    WHERE order_date BETWEEN '2026-01-01' AND '2026-12-31'
    ```
*   **3.2.4 Use EXISTS over IN for Subqueries:** More efficient for large datasets.
*   **3.2.5 LIMIT Without ORDER BY:** Undefined results — always pair with `ORDER BY`.
*   **3.2.6 SELECT Only Needed Columns:** Avoid `SELECT *` — reduces I/O, memory, network transfer 
*   **3.2.7 Connection Pooling:** Reuse connections instead of creating new ones per request 

### 3.3 Performance Monitoring
*   **3.3.1 Slow Query Log:** `log_min_duration_statement`, `pgBadger`.
*   **3.3.2 Real-Time Monitoring:** `pg_stat_activity`, `pg_stat_statements`.
*   **3.3.3 Buffer Cache Hit Ratio:** `shared_buffers` tuning.
*   **3.3.4 Lock Contention:** `pg_locks`, deadlock detection.
*   **3.3.5 I/O Patterns:** `pg_stat_io` (PostgreSQL 18), `pg_stat_user_tables` 

---

## Tier 4: Transactions & Concurrency
*Goal: Build reliable, concurrent database applications.*

### 4.1 Transaction Isolation Levels
*   **4.1.1 READ UNCOMMITTED:** Dirty reads allowed (PostgreSQL treats as READ COMMITTED).
*   **4.1.2 READ COMMITTED:** Default in PostgreSQL — no dirty reads, non-repeatable reads possible.
*   **4.1.3 REPEATABLE READ:** Snapshot isolation — consistent reads within transaction.
*   **4.1.4 SERIALIZABLE:** Strictest — prevents all anomalies, may require retries.
*   **4.1.5 MVCC (Multi-Version Concurrency Control):** How PostgreSQL implements isolation — readers don't block writers.

### 4.2 Locking
*   **4.2.1 Row-Level Locks:** `FOR UPDATE`, `FOR NO KEY UPDATE`, `FOR SHARE`, `FOR KEY SHARE`.
*   **4.2.2 Table-Level Locks:** `ACCESS SHARE`, `ROW SHARE`, `SHARE UPDATE EXCLUSIVE`, `ACCESS EXCLUSIVE`.
*   **4.2.3 Advisory Locks:** Application-level locks via `pg_advisory_lock()`.
*   **4.2.4 Deadlock Detection:** Automatic detection and resolution, `deadlock_timeout`.

### 4.3 Concurrency Patterns
*   **4.3.1 Optimistic Locking:** Version columns, `UPDATE ... WHERE version = current_version`.
*   **4.3.2 Pessimistic Locking:** `SELECT FOR UPDATE`.
*   **4.3.3 Queue-Based Processing:** Skip-locked pattern for job queues.
    ```sql
    SELECT * FROM jobs WHERE status = 'pending'
    ORDER BY created_at
    FOR UPDATE SKIP LOCKED
    LIMIT 1;
    ```

---

## Tier 5: NoSQL Databases
*Goal: Handle unstructured, high-velocity, and horizontally-scaled data.*

### 5.1 MongoDB
*   **5.1.1 Document Model:** BSON, collections, documents, `_id` field.
*   **5.1.2 CRUD Operations:** `insertOne`, `find`, `updateOne`, `deleteOne`, `aggregate`.
*   **5.1.3 Aggregation Pipeline:** `$match`, `$group`, `$sort`, `$lookup` (joins), `$project`.
*   **5.1.4 Indexing:** Single field, compound, multikey (arrays), text, geospatial, wildcard.
*   **5.1.5 Replication:** Replica sets, primary/secondary, automatic failover.
*   **5.1.6 Sharding:** Shard keys, chunks, config servers, mongos routers.
*   **5.1.7 Change Streams:** Real-time change notifications.
*   **5.1.8 MongoDB Atlas:** Managed cloud service, serverless option.
*   **5.1.9 Vector Search:** Atlas Vector Search for RAG applications 

### 5.2 Redis
*   **5.2.1 Data Structures:** Strings, Lists, Sets, Sorted Sets, Hashes, Streams, Bitmaps, HyperLogLogs.
*   **5.2.2 Persistence:** RDB (snapshots), AOF (append-only file), hybrid.
*   **5.2.3 Pub/Sub:** `PUBLISH`, `SUBSCRIBE`, `PSUBSCRIBE` — real-time messaging.
*   **5.2.4 Caching Patterns:** Cache-aside, write-through, write-behind, TTL management.
*   **5.2.5 Redis Sentinel:** High availability, automatic failover.
*   **5.2.6 Redis Cluster:** Horizontal partitioning, hash slots.
*   **5.2.7 Redis Streams:** Event sourcing, consumer groups, `XREAD`, `XADD`.
*   **5.2.8 RedisJSON / RediSearch:** JSON documents, full-text search, vector search.
*   **5.2.9 Rate Limiting:** Sliding window, token bucket implementations.
*   **5.2.10 Session Store:** `EXPIRE`, `SETEX` for session management.

### 5.3 Elasticsearch / OpenSearch
*   **5.3.1 Index & Mapping:** Indices, types (deprecated), dynamic mapping, explicit mapping.
*   **5.3.2 Full-Text Search:** Analyzers, tokenizers, filters, relevance scoring (BM25).
*   **5.3.3 Query DSL:** `match`, `term`, `range`, `bool`, `nested`, `geo_distance`.
*   **5.3.4 Aggregations:** Metrics, buckets, pipeline aggregations.
*   **5.3.5 Cluster Architecture:** Nodes, shards, replicas, cluster state.
*   **5.3.6 Vector Search:** Dense vector fields, approximate nearest neighbor (ANN), HNSW.
*   **5.3.7 Hybrid Search:** Combine BM25 text search + vector similarity 

---

## Tier 6: Database Scaling & Distribution
*Goal: Handle millions of users and petabytes of data.*

### 6.1 Read Replicas
*   **6.1.1 Streaming Replication:** PostgreSQL physical replication, async vs sync.
*   **6.1.2 Read/Write Splitting:** Application-level routing, pgpool-II, AWS RDS Proxy.
*   **6.1.3 Lag Monitoring:** `pg_stat_replication`, replication lag alerts.

### 6.2 Sharding
*   **6.2.1 Sharding Strategies:**
    *   **Key-Based (Hash):** Hash function on shard key — even distribution, hard to resize 
    *   **Range-Based:** Date ranges, alphabetical — simple, risk of hotspots 
    *   **Directory-Based:** Lookup table — flexible, adds complexity.
    *   **Vertical Sharding:** Split by table/column — for wide tables.
*   **6.2.2 Sharding at Application Level:** Custom middleware, ORM plugins.
*   **6.2.3 Auto-Sharding:** Citus (PostgreSQL extension), MongoDB sharding, TiDB.
*   **6.2.4 Consistent Hashing:** Minimize reshuffling when adding/removing nodes 

### 6.3 High Availability & Disaster Recovery
*   **6.3.1 Failover Automation:** Patroni, repmgr, Orchestrator — automated promotion, heartbeat monitoring 
*   **6.3.2 Backup Strategies:** Full backups, incremental backups, WAL archiving, offsite storage.
*   **6.3.3 Point-in-Time Recovery (PITR):** Continuous archiving, base backups + WAL.
*   **6.3.4 Multi-Region Replication:** Cross-region read replicas, global databases (Aurora Global, CockroachDB).
*   **6.3.5 Regular Failover Drills:** Test your HA setup before you need it 

---

## Tier 7: Vector Databases & AI Integration
*Goal: Power semantic search, recommendations, and RAG systems.*

### 7.1 pgvector (PostgreSQL Extension)
*   **7.1.1 Setup:** `CREATE EXTENSION vector;` — one-line install 
*   **7.1.2 Vector Storage:** `vector(1536)` column type for OpenAI embeddings.
    ```sql
    CREATE TABLE documents (
        id SERIAL PRIMARY KEY,
        content TEXT,
        embedding vector(1536)
    );
    CREATE INDEX ON documents USING hnsw (embedding vector_cosine_ops);
    ```
*   **7.1.3 Similarity Search:** L2 distance `<->`, inner product `<#>`, cosine distance `<=>`.
*   **7.1.4 HNSW Index:** Hierarchical Navigable Small World — sub-millisecond ANN search.
*   **7.1.5 pgvectorscale (Timescale):** 471 QPS at 99% recall on 50M vectors — 11.4x better than Qdrant 
*   **7.1.6 Iterative Scan (pgvector 0.8.0):** Fixes overfiltering, 5.7x query performance improvement 
*   **7.1.7 When to Use:** Up to 50M vectors, mixed transactional + vector workloads, ACID compliance, existing Postgres infrastructure 

### 7.2 Purpose-Built Vector Databases
*   **7.2.1 Pinecone:** Fully managed, serverless, 70% market share — best for zero-ops, 10M+ vectors 
*   **7.2.2 Weaviate:** Open-source, hybrid search (BM25 + vector), best for RAG <50M vectors 
*   **7.2.3 Qdrant:** Rust-based, best filtering performance, strong free tier (1GB forever) 
*   **7.2.4 Milvus:** Billion-scale vectors, distributed architecture — Zilliz Cloud managed option 
*   **7.2.5 Chroma:** Prototype-first, excellent DX, `pip install chromadb` to working store in 90 seconds 
*   **7.2.6 LanceDB:** Multi-modal (text, images, audio, video), Apache Arrow-based 

### 7.3 Vector Database Decision Framework
*   **7.3.1 Prototype/MVP (<100K vectors):** Chroma or pgvector 
*   **7.3.2 Production RAG, 100K–50M vectors:** pgvector (if on Postgres) 
*   **7.3.3 Fully Managed, No Infra Team:** Pinecone or Supabase Vector 
*   **7.3.4 Hybrid Search Required:** Weaviate or Elasticsearch 
*   **7.3.5 Heavy Filtering at High QPS:** Qdrant 
*   **7.3.6 Billion-Scale, Distributed:** Milvus or Zilliz Cloud 
*   **7.3.7 Regulated/Self-Hosted Required:** pgvector, Qdrant, Milvus, Weaviate 

---

## Tier 8: ORMs & Database Abstraction
*Goal: Interact with databases through Python efficiently.*

### 8.1 SQLAlchemy 2.0
*   **8.1.1 Core vs ORM:** `select()`, `insert()`, `update()`, `delete()` vs `declarative_base()`.
*   **8.1.2 Mapped Classes (2.0 Style):** `Mapped[int]`, `mapped_column()`, `relationship()`.
*   **8.1.3 Async Support:** `create_async_engine()`, `AsyncSession`, `async_sessionmaker()`.
*   **8.1.4 Connection Pooling:** `QueuePool`, `NullPool`, `AsyncAdaptedQueuePool`.
*   **8.1.5 N+1 Prevention:** `selectinload()`, `joinedload()`, `lazy="selectin"`.

### 8.2 Django ORM
*   **8.2.1 Models & Migrations:** `models.Model`, `makemigrations`, `migrate`.
*   **8.2.2 QuerySet API:** `filter()`, `exclude()`, `annotate()`, `aggregate()`, `prefetch_related()`.
*   **8.2.3 Raw SQL:** `raw()`, `cursor.execute()`.
*   **8.2.4 Database Routing:** Read replicas, multi-database setups.

### 8.3 FastAPI + Async ORMs
*   **8.3.1 SQLAlchemy Async:** `AsyncSession` dependency injection.
*   **8.3.2 SQLModel:** Pydantic + SQLAlchemy unified models.
*   **8.3.3 Tortoise-ORM:** Native async ORM for FastAPI.
*   **8.3.4 Prisma Client Python:** Type-safe, schema-first ORM.

### 8.4 Database Migrations
*   **8.4.1 Alembic (SQLAlchemy):** `alembic init`, `revision --autogenerate`, `upgrade head`.
*   **8.4.2 Django Migrations:** `makemigrations`, `migrate`, `squashmigrations`.
*   **8.4.3 Flyway / Liquibase:** Language-agnostic migration tools.

---

## Tier 9: Testing & Quality Assurance
*Goal: Ensure database correctness and performance.*

### 9.1 Database Testing
*   **9.1.1 Unit Testing:** Mock database layer, test business logic in isolation.
*   **9.1.2 Integration Testing:** Test against real database (Dockerized PostgreSQL).
*   **9.1.3 Test Fixtures:** Factory Boy for generating test data, `pytest-postgresql`.
*   **9.1.4 Transaction Rollback:** Each test in a transaction, rolled back after.
*   **9.1.5 Snapshot Testing:** `snapshottest` for query result verification.

### 9.2 Performance Testing
*   **9.2.1 Load Testing:** `pgbench`, `locust`, `k6` for database load simulation.
*   **9.2.2 Benchmarking:** Establish baseline metrics, regression detection.
*   **9.2.3 Query Plan Analysis:** `EXPLAIN ANALYZE` before and after optimization.

### 9.3 Data Quality
*   **9.3.1 Constraints:** NOT NULL, UNIQUE, CHECK, FOREIGN KEY.
*   **9.3.2 Data Validation:** Pydantic models, Marshmallow schemas at application layer.
*   **9.3.3 Monitoring:** Data freshness, anomaly detection, schema drift.

---

## Tier 10: Security & Compliance
*Goal: Protect data at rest, in transit, and in use.*

### 10.1 Authentication & Authorization
*   **10.1.1 Database Users:** Role-based access control (RBAC), least privilege.
*   **10.1.2 SCRAM-SHA-256:** Default in PostgreSQL (MD5 deprecated in PG 18) 
*   **10.1.3 SSL/TLS:** `sslmode=require`, certificate verification.
*   **10.1.4 OAuth 2.0:** PostgreSQL 18 native OAuth support 

### 10.2 Data Protection
*   **10.2.1 Encryption at Rest:** TDE (Transparent Data Encryption), filesystem encryption.
*   **10.2.2 Encryption in Transit:** TLS 1.3, cipher suite configuration 
*   **10.2.3 Column-Level Encryption:** `pgcrypto` extension, application-level encryption.
*   **10.2.4 Data Masking:** Dynamic data masking for sensitive columns.
*   **10.2.5 Audit Logging:** `pgaudit`, query logging, access logs.

### 10.3 Compliance
*   **10.3.1 GDPR:** Right to erasure, data portability, consent management.
*   **10.3.2 HIPAA:** PHI protection, access controls, audit trails.
*   **10.3.3 SOC 2:** Security, availability, processing integrity controls.
*   **10.3.4 PCI DSS:** Cardholder data protection, encryption requirements.

---

## Tier 11: Cloud Database Services
*Goal: Leverage managed services for operational efficiency.*

### 11.1 AWS
*   **11.1.1 Amazon RDS:** Managed PostgreSQL, MySQL, MariaDB, SQL Server, Oracle.
*   **11.1.2 Amazon Aurora:** PostgreSQL/MySQL-compatible, 5x throughput, global databases.
*   **11.1.3 Amazon DynamoDB:** Serverless NoSQL, single-digit millisecond latency.
*   **11.1.4 Amazon ElastiCache:** Managed Redis/Memcached.
*   **11.1.5 Amazon DocumentDB:** MongoDB-compatible document database.
*   **11.1.6 Amazon Keyspaces:** Managed Cassandra-compatible database.
*   **11.1.7 Amazon OpenSearch:** Managed Elasticsearch fork.

### 11.2 Google Cloud
*   **11.2.1 Cloud SQL:** Managed PostgreSQL, MySQL, SQL Server.
*   **11.2.2 Cloud Spanner:** Globally distributed, strongly consistent SQL database.
*   **11.2.3 Cloud Bigtable:** Wide-column store for large analytical/data processing workloads.
*   **11.2.4 Firestore:** Serverless document database, real-time sync.
*   **11.2.5 Memorystore:** Managed Redis/Memcached.
*   **11.2.6 Cloud BigQuery:** Serverless data warehouse, analytical SQL.

### 11.3 Azure
*   **11.3.1 Azure Database for PostgreSQL:** Flexible Server, Hyperscale (Citus).
*   **11.3.2 Azure SQL Database:** Managed SQL Server.
*   **11.3.3 Azure Cosmos DB:** Multi-model (document, key-value, graph, column-family).
*   **11.3.4 Azure Cache for Redis:** Managed Redis.
*   **11.3.5 Azure Database for MySQL:** Managed MySQL.

### 11.4 Specialized Services
*   **11.4.1 Supabase:** Open-source Firebase alternative, Postgres + pgvector + auth + storage.
*   **11.4.2 Neon:** Serverless PostgreSQL, branching, scale-to-zero.
*   **11.4.3 PlanetScale:** Serverless MySQL, Vitess-based, deploy requests.
*   **11.4.4 CockroachDB:** Distributed SQL, PostgreSQL-compatible, global consistency.
*   **11.4.5 TiDB:** Distributed SQL, HTAP (Hybrid Transactional/Analytical Processing), vector search.
*   **11.4.6 TimescaleDB:** Time-series data on PostgreSQL.

---

## Tier 12: Monitoring, Observability & Operations
*Goal: Keep databases healthy, fast, and available.*

### 12.1 Monitoring
*   **12.1.1 Metrics:** Query latency, throughput (QPS/TPS), connection count, replication lag, cache hit ratio.
*   **12.1.2 Alerting:** PagerDuty, Opsgenie, Slack integrations — lag thresholds, connection limits, disk space.
*   **12.1.3 Dashboards:** Grafana + Prometheus, Datadog, New Relic, pgwatch2.
*   **12.1.4 Log Aggregation:** ELK stack (Elasticsearch, Logstash, Kibana), Splunk, Fluentd.

### 12.2 Observability
*   **12.2.1 Distributed Tracing:** OpenTelemetry, Jaeger — trace queries across services.
*   **12.2.2 Query Performance Insights:** AWS RDS Performance Insights, Google Cloud Query Insights.
*   **12.2.3 Anomaly Detection:** AI-powered anomaly detection for query patterns, resource usage.

### 12.3 Maintenance
*   **12.3.1 Vacuum & Analyze:** Schedule regular `VACUUM ANALYZE`, monitor bloat.
*   **12.3.2 Index Maintenance:** Rebuild bloated indexes, remove unused indexes.
*   **12.3.3 Statistics Update:** `ANALYZE` after significant data changes.
*   **12.3.4 Capacity Planning:** Monitor growth trends, plan scaling before hitting limits.

---

## 🚀 Quick-Start: Your First Modern Database Project

```bash
# 1. Install uv
curl -LsSf https://astral.sh/uv/install.sh | sh

# 2. Create project
mkdir mydb && cd mydb
uv init --python 3.14
uv add psycopg[binary] sqlalchemy pydantic pydantic-settings
uv add --dev pytest pytest-postgresql ruff mypy

# 3. Create PostgreSQL connection
cat > database.py << 'EOF'
from sqlalchemy import create_engine, text
from sqlalchemy.orm import sessionmaker, declarative_base

DATABASE_URL = "postgresql://user:pass@localhost/dbname"
engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
EOF

# 4. Create pgvector-enabled table
cat > models.py << 'EOF'
from sqlalchemy import Column, Integer, String, Text
from database import Base

class Document(Base):
    __tablename__ = "documents"
    id = Column(Integer, primary_key=True)
    title = Column(String(255))
    content = Column(Text)
    # embedding = Column(Vector(1536))  # Requires pgvector extension
EOF

# 5. Run with Docker
docker run -d --name postgres \
  -e POSTGRES_PASSWORD=pass \
  -e POSTGRES_DB=dbname \
  -p 5432:5432 \
  pgvector/pgvector:pg18
```

---

## Key Database Trends in 2026

| Area | Traditional Approach | Modern 2026 Approach |
|------|-------------------|-------------------|
| **PostgreSQL Version** | 14, 15, 16 | **18.4** — skip scan, UUIDv7, AIO, OAuth 2.0  |
| **Vector Search** | Separate Pinecone/Weaviate | **pgvector** — unified with Postgres for <50M vectors  |
| **Query Optimization** | `EXPLAIN` only | **EXPLAIN with buffer I/O** (PG 18), CPU tracking  |
| **Schema Changes** | Locking `ALTER TABLE` | **NOT VALID + VALIDATE** — zero-downtime constraints  |
| **Primary Keys** | `SERIAL` or UUIDv4 | **UUIDv7** — time-ordered, better index locality  |
| **Authentication** | MD5 / password | **SCRAM-SHA-256** (default), **OAuth 2.0** (PG 18)  |
| **Vector DB Choice** | Pinecone for everything | **Decision framework** — pgvector, Qdrant, Weaviate, Milvus by use case  |
| **Hybrid Search** | Vector-only | **Vector + BM25 + metadata filtering** — table stakes  |
| **Failover** | Manual promotion | **Automated** — Patroni, heartbeat monitoring, regular drills  |
| **Monitoring** | Basic metrics | **pg_stat_io, CPU time, WAL writes** — deep observability  |

This roadmap positions you to design, optimize, and operate **modern database systems** — from traditional relational to AI-powered vector search — using the 2026 ecosystem's best practices. Let me know if you want me to expand any tier into a full tutorial or project-based learning path!