# Google Cloud Pub/Sub: Publishing Engineering & Ordering Keys

Publisher batching configuration, flow control, message ordering keys, and failure recovery.

---

## 1. Publisher Batching Configuration

The GCP Pub/Sub publisher client automatically batches messages to maximize throughput:

- `element_count`: Max number of messages per batch (e.g., 100).
- `request_bytes`: Max batch size in bytes (e.g., 1MB).
- `delay_threshold`: Max time to wait before sending incomplete batch (e.g., 10ms).

---

## 2. Message Ordering Keys (`ordering_key`)

By default, GCP Pub/Sub does NOT guarantee message ordering. When ordering is required:

1. Publisher assigns an `ordering_key` to messages (e.g., `user_id_100`).
2. Subscription enables `enable_message_ordering = true`.
3. GCP Pub/Sub delivers messages sharing the same `ordering_key` in strict chronological order.

```python
from google.cloud import pubsub_v1

publisher = pubsub_v1.PublisherClient(
    publisher_options=pubsub_v1.types.PublisherOptions(enable_message_ordering=True)
)
topic_path = publisher.topic_path("my-gcp-project", "user-updates")

# Publish with Ordering Key
future = publisher.publish(
    topic_path,
    data=b'{"action": "update_address"}',
    ordering_key="user_1001"
)
print(f"Published message ID: {future.result()}")
```
