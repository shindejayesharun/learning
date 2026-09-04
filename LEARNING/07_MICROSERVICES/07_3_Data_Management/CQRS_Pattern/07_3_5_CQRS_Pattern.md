# Microservices: Command Query Responsibility Segregation (CQRS)

Separating read and write models, command handlers, read projections, event sourcing, and read lag management.

---

## 1. CQRS Pattern Architecture

```
                                 Client Requests
                                        │
           ┌────────────────────────────┴────────────────────────────┐
           │ (Commands: POST/PUT/DELETE)                             │ (Queries: GET)
           ▼                                                         ▼
┌──────────────────────┐                                  ┌──────────────────────┐
│   Command Service    │                                  │    Query Service     │
│ (Write Validations)  │                                  │  (High Speed Reads)  │
└──────────┬───────────┘                                  └──────────▲───────────┘
           │                                                         │
           ▼                                                         │
┌──────────────────────┐                                  ┌──────────┴───────────┐
│ Write DB (PostgreSQL)│                                  │ Read DB (Elastic/    │
└──────────┬───────────┘                                  │          Redis)      │
           │                                              └──────────▲───────────┘
           │ Async CDC / Events                                      │
           └─────────────────────────────────────────────────────────┘
```

---

## 2. When to Use CQRS

- **High Read-to-Write Ratio**: Systems with 100x more reads than writes.
- **Complex Query Requirements**: Queries requiring complex JOINs, full-text search, or aggregations that slow down normal write tables.
- **Independent Scaling**: Scale read nodes horizontally (Elasticsearch / Redis) without scaling write database instances.
