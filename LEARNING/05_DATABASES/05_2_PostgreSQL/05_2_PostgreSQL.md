# 05_2_PostgreSQL - Master Book Index & Roadmap

---

## Part I: Architecture, Installation & Administration (Setup)

### 1. PostgreSQL Architecture & Fundamentals
- History, Philosophy & PostgreSQL Object-Relational Architecture
- PostgreSQL Process Architecture (Postmaster / Main Server Process, Backend Processes, Background Workers)
- Memory Architecture (Shared Memory: `shared_buffers`, `wal_buffers`; Local Memory: `work_mem`, `maintenance_work_mem`)
- Physical Storage Layout (`$PGDATA`, Tablespaces, Base Directories, Write-Ahead Logs)

### 2. Setup, Configuration & Administration
- Installation Options (Native Packages, Docker Containers, Cloud Managed Services)
- Core Configuration Files (`postgresql.conf`, `pg_hba.conf`, `pg_ident.conf`)
- Authentication & Connection Security (Trust, MD5, SCRAM-SHA-256, Client SSL Certificates)
- Database Administration Tools (`psql` CLI commands, `pgAdmin`, `DBeaver`, `Bytebase`)

---

## Part II: Advanced Data Types & Semi-Structured Data (Advanced_Data_Types)

### 3. Advanced Native Data Types
- Array Data Types (`text[]`, `integer[]`, Multidimensional Arrays, Array Operators & Functions: `ANY`, `ALL`, `array_append`, `unnest`)
- Range Data Types (`int4range`, `numrange`, `tsrange`, `tstzrange`, Bound Specifiers, Range Operators `@>`, `<@`, `&&`)
- Enumerated Types (`CREATE TYPE enum_name AS ENUM (...)`)
- Network Address Types (`INET`, `CIDR`, `MACADDR`)
- UUID Data Type (`uuid-ossp`, `pg_crypto`, `gen_random_uuid()`)

### 4. JSON & Semi-Structured Data Handling
- `JSON` vs `JSONB` (Text Storage vs Binary Storage & Indexability)
- Inserting, Querying & Extracting JSONB (`->`, `->>`, `#>`, `#>>`)
- JSONB Path Queries (`jsonb_path_query()`, `jsonb_path_match()`, JSONPath expression syntax)
- Modifying JSONB (`jsonb_set()`, `jsonb_insert()`, `-` operator)
- Indexing JSONB Documents (GIN Indexes, Expression Indexes, JSONB Path Ops)

---

## Part III: Advanced PostgreSQL Features & Programmability (Advanced_Features)

### 5. Table Partitioning & Storage Management
- Declarative Table Partitioning Architecture
  - Range Partitioning
  - List Partitioning
  - Hash Partitioning
- Partition Pruning & Query Optimizer Mechanics
- Managing Partitions (`pg_partman` Extension, Automated Partition Maintenance)
- Foreign Data Wrappers (FDW) (`postgres_fdw`, `file_fdw`) & Federated Queries

### 6. Programmability: PL/pgSQL, Triggers & Rules
- Procedural Language (PL/pgSQL) Development
  - Control Structures (`IF`, `CASE`, `LOOP`, `WHILE`, `FOR`)
  - Error Handling & Exception Trapping (`BEGIN ... EXCEPTION WHEN ... END`)
- Stored Functions vs Stored Procedures (`CREATE FUNCTION` vs `CREATE PROCEDURE`, Transaction Support inside Procedures)
- Triggers Architecture (`BEFORE`, `AFTER`, `INSTEAD OF` Triggers, `NEW`/`OLD` Pseudo-records)
- Event Triggers (DDL Audit & Execution Monitoring)

---

## Part IV: AI, Machine Learning & Vector Search (Vector_Extensions)

### 7. Vector Extensions & AI Search (`pgvector`)
- Introduction to `pgvector` for High-Performance Vector Embeddings
- Installing & Enabling `pgvector` (`CREATE EXTENSION vector;`)
- Storing Vector Embeddings (`vector(dim)` column type)
- Distance Metrics in Vector Space
  - L2 Distance / Euclidean Distance (`<->`)
  - Inner Product / Dot Product (`<#>`)
  - Cosine Distance (`<=>`)
- Indexing High-Dimensional Vectors
  - IVFFlat (Inverted File Flat) Indexes (Lists parameter, build trade-offs)
  - HNSW (Hierarchical Navigable Small World) Indexes (M, ef_construction parameters)
- Building RAG (Retrieval-Augmented Generation) & Hybrid Search Pipelines inside PostgreSQL

### 8. Full-Text Search (FTS) & PostGIS
- Full-Text Search Architecture (`tsvector`, `tsquery`, Lexemes, Stemming, Stopwords)
- Full-Text Search Indexing (GIN & GiST Indexes on `tsvector`)
- Geospatial Database Management with PostGIS (`GEOMETRY`, `GEOGRAPHY`, Spatial Indexes, Spatial Queries: `ST_Distance`, `ST_Contains`)

---

## Part V: Concurrency, Indexing & Performance Tuning (Performance_Tuning)

### 9. Multi-Version Concurrency Control (MVCC) & Vacuuming
- MVCC Architecture (Hidden Columns: `xmin`, `xmax`, `cmin`, `cmax`, Tuple Versioning)
- Dead Tuples & Database Bloat
- Vacuuming Engine
  - `VACUUM` vs `VACUUM FULL`
  - Autovacuum Daemon Tuning (`autovacuum_vacuum_scale_factor`, `autovacuum_vacuum_cost_limit`)
  - Transaction ID Wraparound & Emergency Vacuuming

### 10. PostgreSQL Indexing Strategies & Query Optimization
- PostgreSQL Index Types (B-Tree, Hash, GiST, SP-GiST, GIN, BRIN)
- Partial Indexes (`CREATE INDEX ... WHERE ...`)
- Expression / Functional Indexes (`CREATE INDEX ... ON table (LOWER(email))`)
- Covering Indexes & `INCLUDE` Clause (`CREATE INDEX ... INCLUDE (col2, col3)`)
- Execution Plan Deep Dive (`EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)`)
- Tuning `work_mem`, `random_page_cost`, `effective_cache_size`, and Parallel Queries

---

## Part VI: High Availability, Monitoring & Operations (Monitoring)

### 11. Replication, High Availability & Connection Pooling
- Write-Ahead Logging (WAL) & WAL Archiving
- Physical Streaming Replication (Primary-Standby Topology, Synchronous vs Asynchronous)
- Logical Replication (Publish/Subscribe Model, Selective Table Replication)
- High Availability Orchestration (Patroni, repmgr, Pgpool-II)
- Connection Pooling with PgBouncer (Session, Transaction, Statement Pooling Modes)

### 12. Monitoring, Observability & Maintenance
- `pg_stat_statements` Extension for Query Bottleneck Identification
- Core Statistics Views (`pg_stat_activity`, `pg_stat_user_tables`, `pg_stat_user_indexes`, `pg_stat_bgwriter`)
- Lock Monitoring & Deadlock Detection (`pg_locks`, `pg_blocking_pids()`)
- Backup & Disaster Recovery (`pg_dump`, `pg_restore`, `pg_basebackup`, WAL-G, pgBackRest)
