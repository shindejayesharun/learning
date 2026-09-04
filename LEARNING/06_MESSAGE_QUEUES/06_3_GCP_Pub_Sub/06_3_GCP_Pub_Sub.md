# 06_3_GCP_Pub_Sub - Master Book Index & Roadmap

---

## Part I: Serverless Architecture & Resource Model

### 1. Introduction to Google Cloud Pub/Sub
- Serverless, Globally Distributed Messaging Overview
- At-Least-Once Delivery & Global Scalability Architecture
- Resource Hierarchy: GCP Projects, Topics, Subscriptions, Messages, Schema
- Standard Pub/Sub vs Pub/Sub Lite (Cost-Optimized Partitioned Messaging)

### 2. Core Resource Definitions
- **Topics**: Publisher Ingestion Endpoints
- **Subscriptions**: Consumer Message Views (1-to-1 and 1-to-Many Fanout Patterns)
- **Messages**: Payload (Byte Array), Attributes (Key-Value Pairs), Message ID, Publish Time
- Schema Validation: Avro & Protocol Buffers (Protobuf) Integration with Pub/Sub Schemas

---

## Part II: Message Publishing & Ordering

### 3. Publishing Engineering
- Publisher Client Architecture & Batching Settings (`element_count`, `request_bytes`, `delay_threshold`)
- Flow Control (Throttling Publishers when Queues Limit)
- Concurrent Publishing & Performance Optimization
- Message Attributes & Metadata Tagging

### 4. Message Ordering & Partitioning Keys
- Default Unordered Delivery Mechanics
- Ordering Keys (`ordering_key` Property)
- Enabling Message Ordering on Subscriptions
- Resume Publishing on Ordering Key Exceptions

---

## Part III: Subscriptions & Delivery Mechanics

### 5. Pull Subscriptions (gRPC / Streaming Pull)
- Synchronous Pull (`pull()`) vs Streaming Pull (`subscribe()` Callback)
- Acknowledgment Deadlines (`ack_deadline`) & Automatic Extension (`max_lease_duration`)
- Flow Control Settings (`max_outstanding_messages`, `max_outstanding_bytes`)
- Concurrency & Thread Pool Management in Python Pull Consumers

### 6. Push Subscriptions (Serverless Push Delivery)
- Webhook Delivery Architecture
- Authentication & JWT Token Verification (OIDC Tokens, Service Accounts)
- Push Endpoint Security & HTTPS Enforcement
- Retries & Backoff Policies (`min_backoff`, `max_backoff`)

---

## Part IV: Advanced Features & Error Handling

### 7. Dead-Letter Topics & Retry Strategies
- Dead-Letter Topics (DLT) Setup (`max_delivery_attempts`)
- Forwarding Undeliverable Messages to DLT
- Exponential Backoff & Retry Policies
- Seeking to Timestamp or Snapshot (Message Replay & Rewind)

### 8. Message Retention & BigQuery / GCS Direct Export
- Topic Retention & Unacknowledged Message Retention (Up to 7 Days)
- BigQuery Direct Subscriptions (Zero-code Streaming Ingestion into BigQuery)
- Cloud Storage (GCS) Direct Subscriptions (Zero-code File Export)

---

## Part V: Python SDK & GCP Event Integrations

### 9. Python Cloud Pub/Sub Client
- `google-cloud-pubsub` Python SDK Deep Dive
- Publisher Client (`PublisherClient`) Usage Patterns
- Subscriber Client (`SubscriberClient`) & Streaming Pull Callbacks
- Exception Trapping & Asynchronous Futures Handling

### 10. Serverless Event-Driven Architectures
- Triggering Cloud Functions & Cloud Run Services via Pub/Sub
- EventArc Integration (Unified Eventing on GCP)
- Apache Beam / Google Cloud Dataflow Streaming Ingestion Pipelines

---

## Part VI: Security, Monitoring & Production Best Practices

### 11. IAM Security & Encryption
- Identity and Access Management (IAM) Roles (`roles/pubsub.publisher`, `roles/pubsub.subscriber`, `roles/pubsub.admin`)
- Service Account Credentials & Principal Authentication
- Customer-Managed Encryption Keys (CMEK) via Cloud KMS

### 12. Monitoring & Cost Optimization
- Cloud Monitoring Metrics (`num_undelivered_messages`, `oldest_unacked_message_age`, `ack_latencies`)
- Setting Alerting Policies for Stale Messages & Consumer Lag
- Cost Optimization: Batching, Payload Compression, Pub/Sub vs Pub/Sub Lite Selection Guide
