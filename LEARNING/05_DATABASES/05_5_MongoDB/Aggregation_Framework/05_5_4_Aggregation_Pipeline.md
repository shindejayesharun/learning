# MongoDB: Aggregation Pipeline Engine

Building complex data transformations using aggregation stages (`$match`, `$group`, `$lookup`, `$unwind`, `$facet`).

---

## 1. Aggregation Pipeline Concept

```
  Documents  ──►  $match  ──►  $lookup  ──►  $unwind  ──►  $group  ──►  $project  ──►  Results
```

---

## 2. Multi-Stage Aggregation Example

```javascript
db.orders.aggregate([
  // Stage 1: Filter active completed orders
  { 
    $match: { status: "completed", order_date: { $gte: ISODate("2026-01-01") } } 
  },
  
  // Stage 2: Join with Users collection (Left Outer Join)
  {
    $lookup: {
      from: "users",
      localField: "user_id",
      foreignField: "_id",
      as: "customer"
    }
  },

  // Stage 3: Unpack customer array
  { $unwind: "$customer" },

  // Stage 4: Group by Customer Country & Calculate Totals
  {
    $group: {
      _id: "$customer.country",
      total_orders: { $sum: 1 },
      total_spent: { $sum: "$total_amount" },
      avg_order_value: { $avg: "$total_amount" }
    }
  },

  // Stage 5: Sort by Total Spent Descending
  { $sort: { total_spent: -1 } },

  // Stage 6: Project final output structure
  {
    $project: {
      _id: 0,
      country: "$_id",
      total_orders: 1,
      total_spent: { $round: ["$total_spent", 2] },
      avg_order_value: { $round: ["$avg_order_value", 2] }
    }
  }
]);
```
