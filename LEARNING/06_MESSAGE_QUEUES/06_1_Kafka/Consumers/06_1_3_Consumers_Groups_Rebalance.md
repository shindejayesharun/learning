# Apache Kafka: Consumer Groups & Rebalance Protocols

Consumer Group load balancing, manual vs automatic offset commits, cooperative sticky rebalancing, and dead-letter topics.

---

## 1. Consumer Group Architecture

```
                                  Topic: orders (4 Partitions)
                   ┌──────────────┬──────────────┬──────────────┬──────────────┐
                   │ Partition 0  │ Partition 1  │ Partition 2  │ Partition 3  │
                   └──────┬───────┴──────┬───────┴──────┬───────┴──────┬───────┘
                          │              │              │              │
                          ▼              ▼              ▼              ▼
                   ┌──────────────┬──────────────┬──────────────┐
                   │ Consumer A   │ Consumer B   │ Consumer C   │
                   │ (Part 0, 1)  │ (Part 2)     │ (Part 3)     │
                   └──────────────┴──────────────┴──────────────┘
                                    Consumer Group: "order-processors"
```

---

## 2. Offset Commit Strategies

- **Automatic Commit (`enable.auto.commit=true`)**: Periodically commits offsets. Risk of duplicate processing or message loss during crashes.
- **Manual Commit (`commitSync` / `commitAsync`)**: App explicitly commits offset after successfully processing business logic.

```python
from confluent_kafka import Consumer, KafkaError

consumer = Consumer({
    'bootstrap.servers': 'localhost:9092',
    'group.id': 'order-processors',
    'auto.offset.reset': 'earliest',
    'enable.auto.commit': False
})

consumer.subscribe(['orders'])

try:
    while True:
        msg = consumer.poll(1.0)
        if msg is None: continue
        if msg.error(): continue

        # Process Message...
        print(f"Processed: {msg.value().decode('utf-8')}")

        # Manual Synchronous Commit
        consumer.commit(msg, asynchronous=False)
finally:
    consumer.close()
```
