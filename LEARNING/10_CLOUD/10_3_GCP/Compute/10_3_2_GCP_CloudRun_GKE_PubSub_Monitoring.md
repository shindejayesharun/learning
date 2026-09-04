# GCP Cloud Run, GKE Autopilot, Cloud Pub/Sub & Operations Suite

---

## 1. Google Cloud Run (Serverless Container Platform)

Cloud Run is a managed Knative-based compute platform that executes stateless OCI containers, automatically scaling instances from **0 to 1000+** based on incoming HTTP requests.

```
                  +-----------------------------------+
                  |   Google Global Load Balancer     |
                  +-----------------+-----------------+
                                    |
                                    v
                  +-----------------------------------+
                  |        Google Cloud Run           |
                  |  - Scale to Zero (0 Instances)    |
                  |  - Automatic HTTP Auto-scaling    |
                  |  - Concurrency: 80 req / instance |
                  +--------+-----------------+--------+
                           |                 |
            +--------------+                 +--------------+
            |                                               |
            v                                               v
  +-------------------+                           +-------------------+
  | Container Inst 1  |                           | Container Inst 2  |
  | [FastAPI / Go]    |                           | [FastAPI / Go]    |
  +-------------------+                           +-------------------+
```

---

## 2. Deploying Microservice to Cloud Run via gcloud CLI

```bash
# 1. Build and Submit Container Image to GCP Artifact Registry
gcloud builds submit --tag us-central1-docker.pkg.dev/my-gcp-project/containers/payment-api:v1.0.0 .

# 2. Deploy to Cloud Run with scale-to-zero and IAM authentication
gcloud run deploy payment-api \
  --image us-central1-docker.pkg.dev/my-gcp-project/containers/payment-api:v1.0.0 \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated \
  --min-instances 0 \
  --max-instances 100 \
  --concurrency 80 \
  --cpu 2 \
  --memory 2Gi \
  --set-env-vars "ENVIRONMENT=production,DB_NAME=prod_db"
```

---

## 3. GKE Autopilot vs GKE Standard

```
+-----------------------------------------------------------------------------------+
|                        GKE Standard vs GKE Autopilot                              |
+-----------------------------------------------------------------------------------+
| Metric                 | GKE Standard                    | GKE Autopilot          |
+------------------------+---------------------------------+------------------------+
| Node Management        | Customer manages Node Pools     | Fully Managed by Google|
| Billing Model          | Per Compute Node (VM size)      | Per Pod (CPU/Mem/Disk) |
| SLA                    | 99.5% Control Plane             | 99.95% Pod SLA         |
| Security Hardening     | Manual OS updates & SSH         | Auto-patched & No SSH  |
| Best For               | Custom kernel modules & GPUs    | Standard Microservices |
+-----------------------------------------------------------------------------------+
```

---

## 4. Cloud Pub/Sub Python Producer & Consumer Implementation

```python
import json
import time
from google.cloud import pubsub_v1

PROJECT_ID = "my-gcp-project"
TOPIC_ID = "order-events"
SUBSCRIPTION_ID = "order-events-sub"

def publish_order_event(order_data: dict):
    """Publish message to Cloud Pub/Sub Topic."""
    publisher = pubsub_v1.PublisherClient()
    topic_path = publisher.topic_path(PROJECT_ID, TOPIC_ID)

    message_bytes = json.dumps(order_data).encode("utf-8")
    future = publisher.publish(topic_path, data=message_bytes, event_type="ORDER_CREATED")
    
    message_id = future.result()
    print(f"Published message ID: {message_id} to Topic: {TOPIC_ID}")

def consume_order_events():
    """Streaming pull subscriber for Cloud Pub/Sub Subscription."""
    subscriber = pubsub_v1.SubscriberClient()
    subscription_path = subscriber.subscription_path(PROJECT_ID, SUBSCRIPTION_ID)

    def callback(message: pubsub_v1.subscriber.message.Message):
        payload = json.loads(message.data.decode("utf-8"))
        print(f"Received Order Event: {payload}")
        # Acknowledge successful processing
        message.ack()

    streaming_pull_future = subscriber.subscribe(subscription_path, callback=callback)
    print(f"Listening for messages on {subscription_path}...")

    try:
        streaming_pull_future.result(timeout=10)
    except KeyboardInterrupt:
        streaming_pull_future.cancel()

if __name__ == "__main__":
    sample_order = {"order_id": "ORD-9921", "amount": 149.99, "currency": "USD"}
    publish_order_event(sample_order)
```
