# Microservices: Database-per-Service & Polyglot Persistence

Service data isolation rules, avoiding shared database anti-patterns, polyglot persistence, and handling cross-service data dependencies.

---

## 1. The Database-Per-Service Rule

```
   ❌ Shared Database Anti-Pattern (Coupled Dependencies):
   [Order Service] ───┐
                      ├──► [ Centralized Shared PostgreSQL DB ]
   [User Service]  ───┘

   ✅ Database-Per-Service Pattern (Isolated & Autonomously Scalable):
   [Order Service] ──► [ Order PostgreSQL DB ]
   [User Service]  ──► [ User MongoDB DB ]
   [Catalog Service]► [ Catalog Redis Cache ]
```

---

## 2. Shared Database Anti-Pattern Risks

- **Schema Coupling**: Modifying a table column in User database breaks Order service queries unexpectedly.
- **Resource Contention**: High CPU or lock contention caused by Billing service degrades Order processing speed.
- **Bypassed Domain Logic**: Direct SQL updates bypass business validations built inside service application code.

---

## 3. Polyglot Persistence Matrix

| Service Domain | Persistence Engine | Selection Rationale |
| :--- | :--- | :--- |
| **Order / Billing** | PostgreSQL | ACID Transactions, Strict Relational Schema |
| **User Profile / Product Catalog** | MongoDB | Dynamic Schema, Flexible Nested JSON Documents |
| **Session / Rate Limiter** | Redis | In-Memory Sub-millisecond Latency, Key Expiration |
| **Search & Discovery** | Elasticsearch | Inverted Index Full-Text Search & Faceted Filtering |
