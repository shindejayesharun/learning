# Microservices: CAP Theorem & Eventual Consistency

CAP Theorem trade-offs, PACELC Extensions, BASE vs ACID, and handling eventual consistency in distributed systems.

---

## 1. CAP & PACELC Theorems

```
                      Consistency (C)
                         /       \
                        /   CP    \
                       / (HBase)   \
                      /             \
       Partition  ───/───────────────\─── Availability (A)
      Tolerance (P)       AP (Cassandra)
```

- **CAP Theorem**: In a network partition ($P$), a distributed system must choose between **Consistency** ($C$) or **Availability** ($A$).
- **PACELC Theorem**: If Partition ($P$), choose Availability ($A$) or Consistency ($C$); Else ($E$), choose Latency ($L$) or Consistency ($C$).

---

## 2. BASE vs ACID Model

- **ACID (Monolithic Databases)**: **A**tomicity, **C**onsistency, **I**solation, **D**urability.
- **BASE (Distributed Microservices)**:
  - **B**asically **A**vailable: System guarantees availability even under partial node failures.
  - **S**oft State: State may change over time without explicit user interaction (due to background syncs).
  - **E**ventual Consistency: Data will become consistent across all nodes given sufficient time.
