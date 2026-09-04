# Microservices: Transactional Outbox Pattern & CDC

Solving the dual-write problem, Outbox table schema, transaction log mining via Debezium CDC, and publisher execution.

---

## 1. The Dual-Write Problem

When a service tries to update a database AND publish an event to Kafka in separate operations:
- If database update succeeds but event publish fails -> Inconsistent Event State!
- If event publish succeeds but database commit rolls back -> Ghost Event Sent!

---

## 2. Transactional Outbox Architecture

```
                 Application Service
                          │
                          ▼ Single Database Local Transaction
             ┌─────────────────────────┐
             │ 1. UPDATE orders table  │
             │ 2. INSERT outbox table  │
             └────────────┬────────────┘
                          │
                          ▼
            ┌───────────────────────────┐
            │  Outbox Message Publisher │
            │  (Debezium CDC / Poller)  │
            └─────────────┬─────────────┘
                          │
                          ▼
             Message Broker (Kafka/RabbitMQ)
```

---

## 3. SQL Outbox Schema Blueprint

```sql
CREATE TABLE orders (
    order_id UUID PRIMARY KEY,
    customer_id INT NOT NULL,
    total_amount DECIMAL(10, 2) NOT NULL,
    status VARCHAR(50) NOT NULL
);

CREATE TABLE outbox (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    aggregate_type VARCHAR(255) NOT NULL,    -- e.g. "Order"
    aggregate_id VARCHAR(255) NOT NULL,      -- e.g. order_id
    type VARCHAR(255) NOT NULL,              -- e.g. "OrderCreated"
    payload JSONB NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Atomic SQL Execution inside single transaction
BEGIN;
INSERT INTO orders (order_id, customer_id, total_amount, status) 
VALUES ('c39e...', 101, 250.00, 'CREATED');

INSERT INTO outbox (aggregate_type, aggregate_id, type, payload) 
VALUES ('Order', 'c39e...', 'OrderCreated', '{"order_id": "c39e...", "amount": 250.00}');
COMMIT;
```
