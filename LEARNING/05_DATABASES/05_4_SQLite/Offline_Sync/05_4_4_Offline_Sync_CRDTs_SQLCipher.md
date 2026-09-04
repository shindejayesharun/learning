# SQLite: Offline Sync, CRDTs & Encryption (SQLCipher)

Offline-first synchronization architecture, conflict-free replicated data types (CR-SQLite), Turso / `libsql`, and SQLCipher database encryption.

---

## 1. Offline-First Architecture & Sync Conflict Resolution

```
   Mobile Client A (SQLite)                       Mobile Client B (SQLite)
   ┌───────────────────────┐                      ┌───────────────────────┐
   │ Offline Local Changes │                      │ Offline Local Changes │
   └───────────┬───────────┘                      └───────────┬───────────┘
               │ Sync                                         │ Sync
               ▼                                              ▼
   ┌──────────────────────────────────────────────────────────────────────┐
   │                         Central Sync Server                          │
   │      (Conflict Resolution via CRDTs / Version Vectors / LWW)         │
   └──────────────────────────────────────────────────────────────────────┘
```

---

## 2. Distributed SQLite (Turso / `libsql` & `cr-sqlite`)

- **`cr-sqlite`**: Extension converting SQLite tables into Conflict-Free Replicated Data Types (CRDTs). Allows multi-master peer-to-peer sync without central server locks.
- **Turso (`libsql`)**: Open-source embedded graph/relational database built on SQLite for edge deployment.

---

## 3. Database Encryption at Rest (SQLCipher)

SQLCipher provides transparent 256-bit AES encryption for SQLite database files.

```c
// C / Native API Example for SQLCipher initialization
sqlite3 *db;
sqlite3_open("encrypted_app.db", &db);
// Provide key BEFORE any database operations
sqlite3_key(db, "secret_passphrase", 17);
```

```dart
// Flutter sqflite_sqlcipher integration
import 'package:sqflite_sqlcipher/sqflite.dart';

Future<Database> openEncryptedDatabase(String path, String password) async {
  return await openDatabase(
    path,
    password: password,
    version: 1,
  );
}
```
