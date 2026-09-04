# Apache Kafka: Producer Engineering & Reliability

RecordAccumulator internal mechanics, acknowledgment levels (`acks=0, 1, all`), idempotent producers, and transactional delivery.

---

## 1. Producer Internal Workflow

```
Producer Record ──► Serializer ──► Partitioner ──► RecordAccumulator (Buffer Pool) ──► Sender Thread ──► Broker
```

- `batch.size`: Max memory size (in bytes) allocated per partition batch.
- `linger.ms`: Max time (in ms) to wait before sending a batch even if not full.
- `compression.type`: Compression algorithm (`lz4`, `zstd`, `snappy`, `gzip`).

---

## 2. Acknowledgment Levels (`acks`) & Min ISR

| `acks` Level | Behavior | Trade-off |
| :--- | :--- | :--- |
| `acks=0` | Producer does not wait for response. | Lowest latency, high risk of data loss. |
| `acks=1` | Waits for Leader partition acknowledgment only. | Medium latency, potential loss if leader fails before sync. |
| `acks=all` (`-1`) | Waits for Leader + ALL In-Sync Replicas (ISR). | **Highest Durability**, zero data loss guarantee. |

---

## 3. Idempotent & Transactional Producers

```python
from confluent_kafka import Producer

# Enable Idempotence to prevent duplicate messages during network retries
producer_config = {
    'bootstrap.servers': 'localhost:9092',
    'enable.idempotence': True,
    'acks': 'all',
    'retries': 5,
    'max.in.flight.requests.per.connection': 5
}

producer = Producer(producer_config)
```
