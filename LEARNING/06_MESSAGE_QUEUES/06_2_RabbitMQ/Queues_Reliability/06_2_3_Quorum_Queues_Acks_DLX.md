# RabbitMQ: Quorum Queues, Acknowledgments & Dead Letter Exchanges

Classic vs Quorum vs Stream queues, Publisher Confirms, Consumer `basicAck`/`basicNack`, Prefetch limits, and Dead Letter Exchanges (DLX).

---

## 1. Queue Types Comparison

1. **Classic Queues**: Traditional single-node or mirrored queues.
2. **Quorum Queues**: Replicated durable queues based on **Raft Consensus Protocol**. Recommended for high availability and data safety.
3. **Stream Queues**: High-throughput append-only non-destructive log queues.

---

## 2. Message Reliability & Acknowledgments

```
               Publisher                                Broker                                Consumer
         ┌───────────────────┐                  ┌───────────────────┐                  ┌───────────────────┐
         │ 1. publish()      │ ───────────────► │ 2. Enqueue Msg    │ ───────────────► │ 3. Process Msg    │
         │ 4. Ack Received   │ ◄─ confirmAck ── │                   │ ◄── basicAck ─── │ 4. Send Ack       │
         └───────────────────┘                  └───────────────────┘                  └───────────────────┘
```

- **Consumer Prefetch Limit (`basicQos(prefetch_count)`)**: Limits how many unacknowledged messages the broker sends to a worker to prevent memory overload.

---

## 3. Dead Letter Exchanges (DLX) & Retry Setup

Messages are routed to a DLX when:
1. Message is rejected (`basicNack` / `basicReject`) with `requeue=false`.
2. Message TTL expires.
3. Queue max length is exceeded.

```python
# Declaring Queue with Dead Letter Exchange Arguments in Python pika
channel.queue_declare(
    queue='orders_queue',
    durable=True,
    arguments={
        'x-dead-letter-exchange': 'dlx_exchange',
        'x-dead-letter-routing-key': 'dead_orders',
        'x-message-ttl': 60000  # 60 seconds TTL
    }
)
```
