# MongoDB: Indexing Strategies & ESR Rule Tuning

Single-field, compound, multikey, TTL, partial, and text indexes, ESR rule, and query profiling with `explain()`.

---

## 1. The ESR Rule for Compound Indexes

When creating compound indexes, follow the **ESR Rule**:
1. **E**quality: Place fields queried with exact equality first.
2. **S**ort: Place fields used for sorting second.
3. **R**ange: Place fields queried with range conditions (`$gt`, `$lt`, `$in`) last.

```javascript
// Optimized Index according to ESR Rule
// Query: db.orders.find({ status: "active", price: { $gt: 100 } }).sort({ created_at: -1 })
db.orders.createIndex({ status: 1, created_at: -1, price: 1 });
```

---

## 2. Specialized MongoDB Indexes

```javascript
// 1. Multikey Index (Indexing Array Fields)
db.users.createIndex({ tags: 1 });

// 2. TTL (Time-To-Live) Index (Automatically deletes documents after seconds)
db.sessions.createIndex({ last_accessed: 1 }, { expireAfterSeconds: 3600 });

// 3. Partial Index (Indexes only documents matching filter)
db.users.createIndex(
  { email: 1 },
  { unique: true, partialFilterExpression: { email: { $exists: true } } }
);

// 4. Text Index (Full-Text Search)
db.articles.createIndex({ title: "text", content: "text" });
```

---

## 3. Query Profiling with `explain("executionStats")`

```javascript
db.orders.find({ status: "active" }).explain("executionStats");
```

Watch out for `stage: "COLLSCAN"` (Collection Scan - Slow). Target `stage: "IXSCAN"` (Index Scan - Fast).
