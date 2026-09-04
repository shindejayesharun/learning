# Google Cloud Pub/Sub: Push vs Pull Subscriptions & Dead-Letter Topics

Streaming Pull vs Webhook Push subscriptions, Ack Deadlines, flow control, Dead-Letter Topics (DLT), and message replay.

---

## 1. Pull vs Push Subscriptions

| Feature | Pull (Streaming Pull) | Push (Webhook) |
| :--- | :--- | :--- |
| **Delivery Model** | Subscriber opens gRPC stream & pulls. | Pub/Sub pushes HTTP POST request to endpoint. |
| **Best Use Case** | High-throughput, worker pool (GKE/Compute). | Serverless (Cloud Run, Cloud Functions). |
| **Authentication** | GCP Service Account Key / Workload Identity. | OIDC Bearer Token in HTTP Header. |
| **Control** | Dynamic Flow Control & Manual Leases. | Fixed HTTP Concurrency & Retries. |

---

## 2. Dead-Letter Topics (DLT) & Retries

When a message fails processing multiple times (`max_delivery_attempts`), Pub/Sub automatically forwards it to a Dead-Letter Topic for debugging.

```bash
# Create Subscription with Dead-Letter Topic Policy
gcloud pubsub subscriptions create orders-sub \
    --topic=orders-topic \
    --dead-letter-topic=orders-dlx-topic \
    --max-delivery-attempts=5 \
    --ack-deadline=30
```
