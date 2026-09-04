# Elasticsearch: Query DSL & Aggregations Framework

Building Query DSL (`match`, `term`, `bool` MUST/FILTER/SHOULD), bucket aggregations, and metric aggregations.

---

## 1. Query DSL Syntax (`bool` Query)

```json
GET /products/_search
{
  "query": {
    "bool": {
      "must": [
        { "match": { "title": "phone" } }
      ],
      "filter": [
        { "term": { "status": "available" } },
        { "range": { "price": { "gte": 100, "lte": 1000 } } }
      ],
      "should": [
        { "match": { "description": "wireless" } }
      ],
      "minimum_should_match": 0
    }
  },
  "sort": [
    { "price": { "order": "asc" } }
  ],
  "from": 0,
  "size": 10
}
```

---

## 2. Aggregations Engine (Metric & Bucket)

```json
GET /products/_search
{
  "size": 0,
  "aggs": {
    "by_category": {
      "terms": { "field": "category.keyword", "size": 10 },
      "aggs": {
        "avg_price": { "avg": { "field": "price" } },
        "max_price": { "max": { "field": "price" } }
      }
    }
  }
}
```
