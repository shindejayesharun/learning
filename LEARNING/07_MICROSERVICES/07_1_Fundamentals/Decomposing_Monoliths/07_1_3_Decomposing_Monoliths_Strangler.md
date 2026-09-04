# Microservices: Decomposing Monoliths & Strangler Fig Pattern

Strategies for breaking down monoliths, the Strangler Fig migration pattern, Branch by Abstraction, and data migration tactics.

---

## 1. The Strangler Fig Pattern Architecture

The **Strangler Fig Pattern** incrementally replaces monolithic functionality by routing new/extracted endpoints through an API Gateway to microservices while keeping the legacy monolith running.

```
                           Incoming API Traffic
                                    │
                                    ▼
                         ┌────────────────────┐
                         │   API Gateway /    │
                         │   Routing Proxy    │
                         └──────────┬─────────┘
                                    │
             ┌──────────────────────┴──────────────────────┐
             │ (Legacy Traffic)                            │ (New / Extracted Traffic)
             ▼                                             ▼
   ┌───────────────────┐                         ┌───────────────────┐
   │ Monolith (Legacy) │                         │ New Microservice  │
   │ (Shrinking Over   │                         │ (Payment Service) │
   │  Time)            │                         └───────────────────┘
   └───────────────────┘
```

---

## 2. Migration Steps (Step-by-Step)

1. **Identify Bounded Context**: Select a small, non-critical candidate service (e.g., Notification Service).
2. **Implement Microservice**: Build the new microservice with its own database.
3. **Route Traffic**: Update API Gateway / Proxy rules to route `/api/notifications` to the new service.
4. **Data Sync & Migration**: Backfill legacy data and enforce database-per-service isolation.
5. **Decommission Monolithic Code**: Remove extracted legacy modules from monolith repository.
