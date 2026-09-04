# MongoDB: Advanced Query Operators & Expression Filtering

Comparison, logical, element, array, geospatial, and regex query operators in MongoDB.

---

## 1. Query Operator Reference

| Category | Operators | Purpose |
| :--- | :--- | :--- |
| **Comparison** | `$eq`, `$gt`, `$gte`, `$lt`, `$lte`, `$in`, `$nin` | Match field values against conditions |
| **Logical** | `$and`, `$or`, `$not`, `$nor` | Combine multiple query conditions |
| **Element** | `$exists`, `$type` | Filter by field presence or BSON type |
| **Array** | `$all`, `$elemMatch`, `$size` | Filter embedded arrays |
| **Evaluation** | `$regex`, `$text`, `$expr` | Regex, full-text, and aggregation expressions |

---

## 2. Advanced Query Examples

```javascript
// Array Matching with $elemMatch (Matches document with specific embedded array object)
db.orders.find({
  items: { 
    $elemMatch: { product_id: "P101", quantity: { $gt: 2 } } 
  }
});

// Logical $or combined with Range Check
db.products.find({
  $or: [
    { category: "Electronics", price: { $lt: 500 } },
    { is_clearance: true }
  ]
});

// Element Existence & Type Check
db.users.find({
  phone_number: { $exists: true, $type: "string" }
});

// Expression Filter ($expr comparing two fields in same document)
db.products.find({
  $expr: { $gt: ["$discount_price", "$cost_price"] }
});
```
