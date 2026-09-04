# Microservices: Asynchronous Event-Driven Communication

Event-Driven Architecture (EDA), event types (Domain Events, Event-Carried State Transfer), message brokers, and idempotent consumers.

---

## 1. Synchronous vs Asynchronous Communication Coupling

```
Synchronous Coupling:
[Order Service] ──HTTP Sync Call──► [Inventory Service] ──HTTP Sync Call──► [Payment Service]
(If Payment Service fails or slows down, the entire cascade fails!)

Asynchronous Decoupling (Event-Driven):
[Order Service] ──Publish "OrderCreated" Event──► [Kafka / RabbitMQ]
                                                          │
                                ┌─────────────────────────┴─────────────────────────┐
                                ▼                                                   ▼
                    [Inventory Service]                                 [Payment Service]
                    (Consumes Event)                                    (Consumes Event)
```

---

## 2. Event Types & Taxonomies

1. **Domain Events**: Signal an event that occurred in business domain (`OrderCompleted`, `UserRegistered`).
2. **Event Notification**: Lightweight event notifying other services that state changed; consumer fetches full payload via REST if needed.
3. **Event-Carried State Transfer (ECST)**: Event contains full state payload so consumers don't need back-queries to the publisher.

---

## 3. Idempotent Consumer Pattern

Since distributed messaging guarantees **At-Least-Once** delivery, consumers must handle duplicate events safely using an **Idempotency Key / Deduplication Table**.

```python
async def process_event(event_id: str, payload: dict, db_session):
    # Check deduplication table
    if await db_session.exists("processed_events", event_id):
        return  # Skip duplicate execution

    # Execute business operation inside transaction
    async with db_session.begin():
        await perform_business_action(payload)
        await db_session.insert("processed_events", {"event_id": event_id})
```
