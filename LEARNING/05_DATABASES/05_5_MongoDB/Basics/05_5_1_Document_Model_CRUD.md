# MongoDB: Document Model & Core CRUD Operations

NoSQL document model, BSON data types, WiredTiger storage engine, dynamic schema design, and `mongosh` CRUD operations.

---

## 1. Document Model: Embedding vs Referencing

- **Embedding (Denormalization)**: Store related data in single document. Best for 1-to-1 or 1-to-Few relationships with high read speeds.
- **Referencing (Normalization)**: Store `ObjectId` references to external documents. Best for 1-to-Many or Many-to-Many relationships to avoid huge documents (16MB BSON limit).

---

## 2. MongoDB Shell (`mongosh`) CRUD Operations

```javascript
// 1. Insert Operations
db.users.insertOne({
  name: "John Doe",
  email: "john@example.com",
  roles: ["admin", "user"],
  created_at: new Date()
});

// 2. Query Operations
db.users.find(
  { roles: "admin" },             // Query Filter
  { name: 1, email: 1, _id: 0 }     // Projection
);

// 3. Update Operations
db.users.updateOne(
  { email: "john@example.com" },
  { 
    $set: { status: "active" },
    $push: { roles: "editor" },
    $inc: { login_count: 1 }
  }
);

// 4. Delete Operations
db.users.deleteOne({ email: "john@example.com" });
```
