# 05_3_MySQL - Master Book Index & Roadmap

---

## Part I: MySQL Architecture & Installation (Setup)

### 1. MySQL Architecture & Storage Engines
- MySQL Architecture Overview (Client Layer, Server Layer, Pluggable Storage Engine Architecture)
- Storage Engine Comparison
  - InnoDB (Default ACID-compliant, Row-level locking, Foreign Keys, MVCC)
  - MyISAM (Legacy, Table-level locking, No Transactions)
  - Memory / Heap Storage Engine
  - CSV & Archive Engines
- MySQL Server Configuration (`my.cnf` / `my.ini` tuning parameters)
- Admin Tools (`mysql` CLI, MySQL Workbench, Percona Toolkit)

---

## Part II: Specific Features & InnoDB Internals (Specific_Features)

### 2. InnoDB Storage Engine Architecture
- InnoDB Memory Structures (Buffer Pool, Change Buffer, Adaptive Hash Index, Log Buffer)
- InnoDB Disk Structures (Tablespaces, System Tablespace, Redo Log, Undo Logs, Doublewrite Buffer)
- InnoDB Row Format (COMPACT, DYNAMIC, REDUNDANT, COMPRESSED)
- InnoDB Locking Mechanics (Shared/Exclusive Locks, Intention Locks, Record Locks, Gap Locks, Next-Key Locks)
- Deadlock Detection Engine & `innodb_lock_wait_timeout`

### 3. MySQL Specific Functions & Data Features
- Generated Columns (Stored vs Virtual Columns)
- MySQL JSON Data Type & JSON Functions (`JSON_EXTRACT`, `->`, `->>`, `JSON_ARRAY`, `JSON_OBJECT`, `JSON_SEARCH`)
- Functional Indexes on JSON & Expressions
- MySQL Spatial Data Support & GIS Functions
- MySQL User Defined Functions (UDFs) & Stored Procedures / Functions

---

## Part III: Replication, High Availability & Clustering (Replication_Clustering)

### 4. MySQL Replication Topology
- Binary Logging (Binlog Formats: Statement-Based, Row-Based, Mixed)
- Asynchronous vs Semi-Synchronous Replication
- Master-Slave (Source-Replica) Topology Setup
- GTID (Global Transaction Identifier) Based Replication
- Multi-Source Replication & Circular Replication Topologies

### 5. High Availability & Clustering Solutions
- MySQL Group Replication (MGR) (Single-Primary vs Multi-Primary Modes)
- MySQL InnoDB Cluster (MySQL Shell, MySQL Router, Group Replication Integration)
- Percona XtraDB Cluster (PXC) & Galera Cluster Architecture
- Load Balancing with ProxySQL / HAProxy

---

## Part IV: Performance Tuning & Operations (Performance_Tuning)

### 6. Indexing & Query Optimization in MySQL
- InnoDB B+ Tree Index Architecture (Clustered Index vs Secondary Index Lookups)
- Index Optimization Techniques (Composite Indexes, Leftmost Prefix, Index Condition Pushdown - ICP)
- Query Optimizer Mechanics (Optimizer Hints, Straight Join, Index Hints)
- Analyzing Queries (`EXPLAIN`, `EXPLAIN FORMAT=TREE`, `EXPLAIN ANALYZE`)

### 7. Performance Tuning, Monitoring & Backup
- Buffer Pool Optimization (`innodb_buffer_pool_size`, `innodb_buffer_pool_instances`)
- Slow Query Log Analysis (`pt-query-digest`, `mysqldumpslow`)
- MySQL Performance Schema (`performance_schema`) & `sys` Schema
- Backup Strategies (Physical Backups with Percona XtraBackup vs Logical Backups with `mysqldump` / `mydumper`)
