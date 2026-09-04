# Google Cloud Pub/Sub: Python SDK & GCP Cloud Integrations

`google-cloud-pubsub` Python SDK, BigQuery Direct Subscriptions, GCS Direct Subscriptions, and Apache Beam / Cloud Dataflow pipelines.

---

## 1. Python Subscriber Client (`SubscriberClient`)

```python
from google.cloud import pubsub_v1
import time

project_id = "my-gcp-project"
subscription_id = "order-processor-sub"

subscriber = pubsub_v1.SubscriberClient()
subscription_path = subscriber.subscription_path(project_id, subscription_id)

def callback(message: pubsub_v1.subscriber.message.Message) -> None:
    print(f"Received message ID: {message.message_id}")
    print(f"Data: {message.data.decode('utf-8')}")
    # Process business logic...
    message.ack()  # Acknowledge completion

flow_control = pubsub_v1.types.LimitExceededBehavior.Block
streaming_pull_future = subscriber.subscribe(
    subscription_path,
    callback=callback,
    awaiting_callbacks=True
)

print(f"Listening for messages on {subscription_path}...")
try:
    streaming_pull_future.result()
except Exception as e:
    streaming_pull_future.cancel()
    subscriber.close()
```

---

## 2. BigQuery Direct Subscriptions (Zero-Code Streaming Ingestion)

GCP Pub/Sub allows streaming topic messages directly into a Google BigQuery table without deploying intermediate consumer worker code.

```bash
# Create BigQuery Direct Subscription
gcloud pubsub subscriptions create bigquery-orders-sub \
    --topic=orders-topic \
    --bigquery-table=my-gcp-project:analytics_dataset.orders_table \
    --use-topic-schema \
    --write-metadata
```
