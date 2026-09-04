# Google Cloud Pub/Sub: Architecture & Resource Model

Serverless global messaging overview, topics, subscriptions (1-to-1, fanout), message payload structures, and schema validation.

---

## 1. Global Serverless Messaging Model

Google Cloud Pub/Sub is a serverless, horizontally auto-scaling global messaging service providing at-least-once message delivery with low latency.

```
                  Publishers (Cloud Run, Microservices)
                                  │
                                  ▼
                         Topic: "order-events"
                                  │
          ┌───────────────────────┴───────────────────────┐
          ▼                                               ▼
Subscription A: "order-processor"               Subscription B: "analytics-sub"
(Pull Subscription -> GKE Pods)                 (Push Subscription -> Cloud Function)
```

---

## 2. Resource Components

- **Topics**: Named resources to which publishers send messages.
- **Subscriptions**: Named resources representing stream of messages from a single specific topic to be consumed.
- **Messages**:
  - `data`: Byte array containing message payload (JSON, Avro, Protobuf).
  - `attributes`: Key-value map of string metadata (e.g., `event_type`, `region`).
  - `message_id`: Unique ID assigned by server.
  - `publish_time`: Server timestamp.
