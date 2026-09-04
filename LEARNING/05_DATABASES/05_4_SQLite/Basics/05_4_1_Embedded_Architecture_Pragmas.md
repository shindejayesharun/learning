# SQLite: Embedded Architecture, Dynamic Types & Pragmas

SQLite zero-configuration embedded engine architecture, dynamic type affinity, in-memory databases, and essential PRAGMA controls.

---

## 1. Embedded Architecture & VFS Layer

```
 ┌──────────────────────────────────────────────────────────┐
 │                     Application Process                  │
 │                                                          │
 │   ┌─────────────────┐       ┌────────────────────────┐   │
 │   │   SQL Parser    │ ────► │  Code Generator / VDBE │   │
 │   └─────────────────┘       └───────────┬────────────┘   │
 │                                         │                │
 │   ┌─────────────────┐       ┌───────────▼────────────┐   │
 │   │ B-Tree Engine   │ ◄───► │ Pager & Cache Manager  │   │
 │   └────────┬────────┘       └────────────────────────┘   │
 │            │                                             │
 │   ┌────────▼─────────────────────────────────────────┐   │
 │   │ Virtual File System (VFS) Layer                  │   │
 │   └────────────────────────┬─────────────────────────┘   │
 └────────────────────────────┼─────────────────────────────┘
                              ▼
                     OS Disk Storage (.db file)
```

---

## 2. Dynamic Type Affinity

SQLite uses type affinity rather than strict static typing. Columns can hold any data type regardless of declared affinity (INTEGER, REAL, TEXT, BLOB, NUMERIC).

```sql
CREATE TABLE items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    val TEXT
);

-- SQLite accepts different types into TEXT column
INSERT INTO items (val) VALUES (100), (3.14), ('hello'), (X'0102');
```

---

## 3. Essential PRAGMA Controls

```sql
-- Check Table Metadata
PRAGMA table_info(items);

-- Enable Foreign Key Constraints (Disabled by default in SQLite)
PRAGMA foreign_keys = ON;

-- Database Auto-vacuum Setting
PRAGMA auto_vacuum = INCREMENTAL;

-- Check Schema Version
PRAGMA user_version;
PRAGMA user_version = 2;  -- Set user version for manual migrations
```
