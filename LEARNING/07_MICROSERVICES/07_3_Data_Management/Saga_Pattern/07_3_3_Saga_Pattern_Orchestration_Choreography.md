# Microservices: Saga Pattern (Orchestration vs Choreography)

Managing distributed transactions without 2PC, compensating transactions, choreography-based Sagas, and orchestration-based Sagas (Temporal.io).

---

## 1. Why Two-Phase Commit (2PC) Fails in Microservices

Two-Phase Commit (2PC) requires synchronous locking across multiple remote databases during prepare and commit phases. In microservices, 2PC creates **blocking latencies**, SPOF vulnerability, and availability bottlenecks.

---

## 2. Choreography vs Orchestration Sagas

### Choreography-Based Saga (Decentralized Events)
Services listen to events published by previous steps and execute local transactions.

```
[Order Service] ──(OrderCreated)──► [Payment Service] ──(PaymentFailed)──► [Order Service]
                                                                            (Executes Compensating
                                                                             CancelOrder)
```

### Orchestration-Based Saga (Centralized State Machine)
A centralized **Saga Orchestrator** commands each service to execute local transactions or compensating actions.

```
                            ┌────────────────────────┐
                            │    Saga Orchestrator   │
                            │ (Temporal / State Machine)
                            └────┬──────────────┬────┘
      1. CreatePendingOrder      │              │ 2. ChargeCreditCard
                                 ▼              ▼
                       ┌────────────────┐    ┌──────────────────┐
                       │ Order Service  │    │ Payment Service  │
                       └────────────────┘    └──────────────────┘
```

---

## 3. Compensating Transaction Rules

Every forward transaction $T_i$ in a Saga must have a corresponding **Compensating Transaction** $C_i$ that undoes its side effects if a downstream step fails:
$$T_1 \rightarrow T_2 \rightarrow T_3 \text{ (Fails!)} \rightarrow C_2 \rightarrow C_1$$
