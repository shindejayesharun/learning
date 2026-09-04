# 05_DATABASES - Master Index & Overview Roadmap

---

## Overview

The `05_DATABASES` module covers foundational, relational, NoSQL, in-memory, search engine, and ORM database technologies required for high-scale backend engineering and modern full-stack development:

1. **[05_1_SQL_Fundamentals](file:///c:/Users/hp/Documents/jayesh/learning/MASTER_LEARNING_ROADMAP/05_DATABASES/05_1_SQL_Fundamentals/05_1_SQL_Fundamentals.md)** - Relational theory, DDL/DML/DCL/TCL, Joins, Aggregations, Window Functions, and Query Optimization.
2. **[05_2_PostgreSQL](file:///c:/Users/hp/Documents/jayesh/learning/MASTER_LEARNING_ROADMAP/05_DATABASES/05_2_PostgreSQL/05_2_PostgreSQL.md)** - Advanced RDBMS: JSONB, PostGIS, pgvector, Partitioning, MVCC, Replication, and Performance Tuning.
3. **[05_3_MySQL](file:///c:/Users/hp/Documents/jayesh/learning/MASTER_LEARNING_ROADMAP/05_DATABASES/05_3_MySQL/05_3_MySQL.md)** - InnoDB Engine, Indexes, Master-Slave & Group Replication, Clustering, and Performance Optimization.
4. **[05_4_SQLite](file:///c:/Users/hp/Documents/jayesh/learning/MASTER_LEARNING_ROADMAP/05_DATABASES/05_4_SQLite/05_4_SQLite.md)** - Embedded DB, WAL Mode, Concurrency, Mobile/Flutter Integration (sqflite/drift), and Offline Sync.
5. **[05_5_MongoDB](file:///c:/Users/hp/Documents/jayesh/learning/MASTER_LEARNING_ROADMAP/05_DATABASES/05_5_MongoDB/05_5_MongoDB.md)** - Document-based NoSQL: Aggregation Pipeline, Indexing, Sharding, Replica Sets, PyMongo, and Beanie.
6. **[05_6_Redis](file:///c:/Users/hp/Documents/jayesh/learning/MASTER_LEARNING_ROADMAP/05_DATABASES/05_6_Redis/05_6_Redis.md)** - In-Memory Data Store: Data Structures, Persistence (RDB/AOF), Redis Stack (Search, JSON, Bloom), Pub/Sub, and Caching Patterns.
7. **[05_7_Elasticsearch](file:///c:/Users/hp/Documents/jayesh/learning/MASTER_LEARNING_ROADMAP/05_DATABASES/05_7_Elasticsearch/05_7_Elasticsearch.md)** - Distributed Search Engine: Lucene Architecture, Inverted Index, DSL Queries, Aggregations, and ELK Stack.
8. **[05_8_ORMs](file:///c:/Users/hp/Documents/jayesh/learning/MASTER_LEARNING_ROADMAP/05_DATABASES/05_8_ORMs/05_8_ORMs.md)** - Object-Relational Mapping: SQLAlchemy 2.0 (Sync/Async), Django ORM, and Tortoise ORM.

---

## Database Ecosystem Matrix

| Database System | Type | Primary Paradigm | Storage Model | Best Use Cases |
| :--- | :--- | :--- | :--- | :--- |
| **PostgreSQL** | Relational / ORDBMS | SQL + JSONB + Vector | Row / Page (MVCC) | Core OLTP, Complex Queries, Vector Search, Geospatial |
| **MySQL** | Relational DBMS | SQL | InnoDB B+ Tree | High-read Web Apps, E-commerce, LAMP/LEMP stacks |
| **SQLite** | Embedded Relational | SQL | Single File (B-Tree / WAL) | Mobile Apps (Flutter), Local Storage, Embedded Devices, Edge |
| **MongoDB** | Document NoSQL | JSON/BSON | Dynamic Schemas (WiredTiger) | Flexible Datasets, Content Management, Event Logs |
| **Redis** | In-Memory Key-Value | Key-Value / Structures | RAM + RDB/AOF Persistence | Session Cache, Leaderboards, Rate Limiting, Pub/Sub |
| **Elasticsearch** | Search & Analytics | Inverted Index / JSON | Apache Lucene | Full-Text Search, Log Aggregation (ELK), Metric Analytics |

---

## Navigation & Module Links

- 📘 **[SQL Fundamentals Master Roadmap](file:///c:/Users/hp/Documents/jayesh/learning/MASTER_LEARNING_ROADMAP/05_DATABASES/05_1_SQL_Fundamentals/05_1_SQL_Fundamentals.md)**
- 🐘 **[PostgreSQL Master Roadmap](file:///c:/Users/hp/Documents/jayesh/learning/MASTER_LEARNING_ROADMAP/05_DATABASES/05_2_PostgreSQL/05_2_PostgreSQL.md)**
- 🐬 **[MySQL Master Roadmap](file:///c:/Users/hp/Documents/jayesh/learning/MASTER_LEARNING_ROADMAP/05_DATABASES/05_3_MySQL/05_3_MySQL.md)**
- 🗃️ **[SQLite Master Roadmap](file:///c:/Users/hp/Documents/jayesh/learning/MASTER_LEARNING_ROADMAP/05_DATABASES/05_4_SQLite/05_4_SQLite.md)**
- 🍃 **[MongoDB Master Roadmap](file:///c:/Users/hp/Documents/jayesh/learning/MASTER_LEARNING_ROADMAP/05_DATABASES/05_5_MongoDB/05_5_MongoDB.md)**
- 🔴 **[Redis Master Roadmap](file:///c:/Users/hp/Documents/jayesh/learning/MASTER_LEARNING_ROADMAP/05_DATABASES/05_6_Redis/05_6_Redis.md)**
- 🔍 **[Elasticsearch Master Roadmap](file:///c:/Users/hp/Documents/jayesh/learning/MASTER_LEARNING_ROADMAP/05_DATABASES/05_7_Elasticsearch/05_7_Elasticsearch.md)**
- ⚙️ **[Python ORMs Master Roadmap](file:///c:/Users/hp/Documents/jayesh/learning/MASTER_LEARNING_ROADMAP/05_DATABASES/05_8_ORMs/05_8_ORMs.md)**
