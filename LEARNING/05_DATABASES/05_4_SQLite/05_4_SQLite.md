# 05_4_SQLite - Master Book Index & Roadmap

---

## Part I: SQLite Fundamentals & Architecture (Basics)

### 1. Introduction to SQLite & Embedded Databases
- What makes SQLite Unique: Serverless, Single-File, Zero-Configuration, Embedded
- SQLite Architecture (VFS - Virtual File System, B-Tree Engine, Pager, Parser, Code Generator)
- Dynamic Type System (Type Affinity: INTEGER, REAL, TEXT, BLOB, NULL vs Rigid Typing)
- SQLite File Structure & Memory Footprint

### 2. Basic Querying & Schema Operations
- SQLite DDL & DML Commands
- In-Memory Databases (`:memory:`) & Temporary Tables
- Pragmas Overview (`PRAGMA table_info`, `PRAGMA foreign_keys`, `PRAGMA user_version`)
- SQLite Limitations (No Native RIGHT JOIN, Limited ALTER TABLE, Concurrency Restrictions)

---

## Part II: Write-Ahead Logging & Concurrency Management (WAL_Mode)

### 3. Locking, Journaling & WAL Mode
- Traditional Rollback Journal Modes (DELETE, TRUNCATE, PERSIST, MEMORY, OFF)
- Write-Ahead Logging (WAL) Mode (`PRAGMA journal_mode=WAL`)
  - How WAL Mode Works (Shared Memory File `.shm`, WAL File `.wal`)
  - Readers Do Not Block Writers & Writers Do Not Block Readers
  - WAL Checkpointing (`PASSIVE`, `FULL`, `RESTART`, `TRUNCATE`)
- Shared Cache Mode & Multi-Thread Safety Modes (Single-thread, Multi-thread, Serialized)
- Optimizing SQLite Performance (`PRAGMA synchronous`, `PRAGMA cache_size`, `PRAGMA temp_store`, `PRAGMA mmap_size`)

---

## Part III: Mobile & Flutter Integration (Flutter_Integration)

### 4. SQLite in Flutter Applications
- Mobile Local Storage Architectural Patterns
- Working with `sqflite` Package in Flutter
  - Opening Databases & Version Migration Callbacks (`onCreate`, `onUpgrade`, `onDowngrade`)
  - CRUD Operations & Batch Execution (`batch.insert()`, `batch.commit()`)
- Type Safe Reactive Persistence with `drift` (Moor) ORM in Flutter
  - Schema Definition in Dart & Code Generation
  - Streams & Reactive UI Binding (`watch()`)
  - Complex Queries, Joins & Migrations in Drift

---

## Part IV: Offline Synchronization & Distributed Embedded Data (Offline_Sync)

### 5. Offline Sync Strategies & Distributed SQLite
- Offline-First Architecture for Mobile/Web Client Applications
- Conflict Resolution Strategies (Last-Write-Wins - LWW, Version Vectors, CRDTs)
- SQLite Multi-Master Replication (CR-SQLite - Conflict-free Replicated Data Types for SQLite)
- Edge Database Replication (ElectricSQL, Turso / `libsql` Distributed SQLite)
- Encryption at Rest (SQLCipher Integration for Mobile & Desktop)
