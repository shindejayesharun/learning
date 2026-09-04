# Microservices: Monolith vs Microservices vs Modular Monolith

Architectural comparison, trade-offs, Conway's Law, and the Modular Monolith paradigm.

---

## 1. Monolithic Architecture vs Microservices

```
       Monolithic Architecture                      Microservices Architecture
   ┌───────────────────────────────┐           ┌──────────────┐   ┌──────────────┐
   │          UI Layer             │           │  Order Service│   │ User Service │
   ├───────────────────────────────┤           │  (Docker/K8s)│   │ (Docker/K8s) │
   │    Business Logic Layer       │           └──────┬───────┘   └──────┬───────┘
   ├───────────────────────────────┤                  │                  │
   │      Data Access Layer        │           ┌──────▼───────┐   ┌──────▼───────┐
   └───────────────┬───────────────┘           │ Order DB     │   │ User DB      │
                   │                           │ (PostgreSQL) │   │ (MongoDB)    │
                   ▼                           └──────────────┘   └──────────────┘
           ┌───────────────┐
           │ Single Monolith│
           │  Database     │
           └───────────────┘
```

---

## 2. Comparison Matrix

| Aspect | Monolith | Modular Monolith | Microservices |
| :--- | :--- | :--- | :--- |
| **Deployment Unit** | Single Binary / Artifact | Single Binary with Clean Interfaces | Multiple Independent Services |
| **Data Storage** | Single Central Database | Single Database (Isolated Schemas) | Database-per-Service (Isolated DBs) |
| **Communication** | In-Memory Function Calls | In-Memory Module Contracts | Network RPC (gRPC/REST/Events) |
| **Team Structure** | Single Shared Team | Multiple Feature Teams on One Codebase | Autonomous Cross-Functional Teams |
| **Conway's Law Impact** | Mirrors centralized org structure | Mirrors modular org structure | Mirrors decoupled autonomous squads |

---

## 3. Core Microservice Design Principles

1. **Single Responsibility Principle (SRP)**: Each microservice owns a single business capability.
2. **Loose Coupling & High Cohesion**: Services change independently without requiring synchronized cascading releases.
3. **Decentralized Data Management**: Direct database access across service boundaries is strictly prohibited.
4. **Design for Failure**: Assume remote network calls WILL fail and implement circuit breakers & retries.
