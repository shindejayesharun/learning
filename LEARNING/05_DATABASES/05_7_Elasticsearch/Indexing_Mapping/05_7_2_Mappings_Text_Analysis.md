# Elasticsearch: Mappings & Text Analysis Pipeline

Explicit vs Dynamic mappings, data types (`text` vs `keyword`), character filters, tokenizers, and token filters.

---

## 1. Explicit Index Mapping & Multi-Fields

```json
PUT /products
{
  "mappings": {
    "properties": {
      "product_id": { "type": "keyword" },
      "title": {
        "type": "text",
        "analyzer": "standard",
        "fields": {
          "raw": { "type": "keyword" }  // Multi-field for sorting / exact match
        }
      },
      "description": { "type": "text", "analyzer": "english" },
      "price": { "type": "double" },
      "tags": { "type": "keyword" },
      "created_at": { "type": "date" }
    }
  }
}
```

---

## 2. Text Analysis Pipeline

```
  Raw String  ──►  Character Filter  ──►  Tokenizer  ──►  Token Filters  ──►  Inverted Index Terms
```

```json
POST /_analyze
{
  "tokenizer": "standard",
  "filter": ["lowercase", "stop"],
  "text": "The Quick Brown Fox Jumps!"
}
// Output Terms: ["quick", "brown", "fox", "jumps"]
```
