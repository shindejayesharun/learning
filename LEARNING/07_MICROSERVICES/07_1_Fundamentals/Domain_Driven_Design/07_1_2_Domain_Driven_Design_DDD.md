# Microservices: Domain-Driven Design (DDD) & Bounded Contexts

Strategic DDD, Bounded Contexts, Ubiquitous Language, Subdomain classification, and Context Mapping patterns.

---

## 1. Core DDD Concepts

- **Ubiquitous Language**: A shared, rigorous language spoken by software developers AND domain experts within a Bounded Context.
- **Bounded Context**: Explicit boundary within which a domain model applies and terms have specific meanings.

```
                              ┌───────────────────────────────────┐
                              │     E-Commerce Enterprise         │
                              └─────────────────┬─────────────────┘
                                                │
                 ┌──────────────────────────────┼──────────────────────────────┐
                 ▼                              ▼                              ▼
    ┌─────────────────────────┐    ┌─────────────────────────┐    ┌─────────────────────────┐
    │  Order Bounded Context  │    │ Shipping Bounded Context│    │ Customer Bounded Context│
    │  - Order                │    │  - Shipment             │    │  - Account              │
    │  - OrderLine            │    │  - Consignment          │    │  - Profile              │
    └─────────────────────────┘    └─────────────────────────┘    └─────────────────────────┘
```

---

## 2. Subdomains Classification

1. **Core Domain**: Primary competitive advantage of the business (Custom algorithm, proprietary pricing engine).
2. **Supporting Domain**: Custom logic necessary for business but not competitive differentiator (Inventory tracking).
3. **Generic Domain**: Standard industry problem with existing off-the-shelf software (Identity management, Billing/Stripe).

---

## 3. Context Mapping Patterns

- **Shared Kernel**: Two contexts share a subset of domain models.
- **Customer-Supplier**: Upstream context (Supplier) delivers features required by Downstream context (Customer).
- **Anti-Corruption Layer (ACL)**: Translates data models from external/legacy systems to prevent polluting downstream domain logic.
