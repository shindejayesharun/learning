# SQLite: Mobile & Flutter Integration (`sqflite` & `drift`)

Integrating SQLite into mobile applications using Flutter `sqflite` and reactive code-generated `drift` (Moor) ORM.

---

## 1. Using `sqflite` Package in Flutter

```dart
import 'package:sqflite/sqflite.dart';
import 'package:path/path.dart';

class DatabaseHelper {
  static Database? _database;

  Future<Database> get database async {
    if (_database != null) return _database!;
    _database = await _initDatabase();
    return _database!;
  }

  Future<Database> _initDatabase() async {
    String path = join(await getDatabasesPath(), 'app_database.db');
    return await openDatabase(
      path,
      version: 1,
      onCreate: (db, version) async {
        await db.execute('''
          CREATE TABLE todos (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            is_completed INTEGER NOT NULL DEFAULT 0
          )
        ''');
      },
    );
  }

  Future<int> insertTodo(Map<String, dynamic> row) async {
    Database db = await database;
    return await db.insert('todos', row);
  }
}
```

---

## 2. Type-Safe Reactive Persistence with `drift` ORM

```dart
import 'package:drift/drift.dart';
import 'package:drift/native.dart';

part 'database.g.dart';

class Tasks extends Table {
  IntColumn get id => integer().autoIncrement()();
  TextColumn get title => text().withLength(min: 1, max: 100)();
  BoolColumn get completed => boolean().withDefault(const Constant(false))();
}

@DriftDatabase(tables: [Tasks])
class AppDatabase extends _$AppDatabase {
  AppDatabase() : super(NativeDatabase.memory());

  @override
  int get schemaVersion => 1;

  // Reactive Stream for Flutter UI Binding
  Stream<List<Task>> watchAllTasks() => select(tasks).watch();
}
```
