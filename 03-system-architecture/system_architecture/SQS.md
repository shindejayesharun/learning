# Amazon SQS — Complete Deep Dive

Amazon Simple Queue Service (SQS) is a fully managed message queuing service that decouples and scales microservices, distributed systems, and serverless applications. It was one of AWS's first infrastructure services, launched in beta in November 2004 and officially in July 2006. 

---

## 1. What Is SQS?

SQS is a **pull-based, fully managed message queue** that enables asynchronous communication between components. It acts as a buffer between producers (services that send messages) and consumers (services that process messages), allowing them to operate independently.

**Key characteristics:**
- **Fully managed**: No servers, brokers, or infrastructure to provision or maintain
- **Highly available**: Automatically replicated across multiple Availability Zones
- **Scalable**: Standard queues handle virtually unlimited throughput
- **Durable**: Messages are persisted until processed or until the retention period expires

---

## 2. Queue Types

SQS offers three queue types, each designed for different use cases:

### 2.1 Standard Queues

| Feature | Value |
|---|---|
| **Ordering** | Best-effort (messages may arrive out of order) |
| **Delivery** | At-least-once (duplicate messages possible) |
| **Throughput** | Nearly unlimited |
| **Price** | $0.40 per million requests |
| **Use case** | High-throughput, fault-tolerant workloads where duplicates/ordering don't matter |

Standard queues are the default and most cost-effective option. They're ideal for background job processing, image resizing, email notifications, and any workload where occasional duplicates are acceptable.

### 2.2 FIFO (First-In-First-Out) Queues

| Feature | Value |
|---|---|
| **Ordering** | Strict FIFO within a message group |
| **Delivery** | Exactly-once processing |
| **Throughput** | Up to 300 msg/s (3,000 with batching + high-throughput mode) |
| **Price** | $0.50 per million requests |
| **Use case** | Financial transactions, order processing, inventory updates |

FIFO queues guarantee that messages are processed in the exact order they were sent and exactly once. They require a `.fifo` suffix in the queue name and use `MessageGroupId` to group related messages. A 5-minute deduplication window prevents duplicate processing.

### 2.3 Fair Queues (New — July 2025)

| Feature | Value |
|---|---|
| **Ordering** | Best-effort (reordered for fairness across tenants) |
| **Delivery** | At-least-once |
| **Throughput** | Nearly unlimited |
| **Price** | Standard rate + $0.10/M surcharge |
| **Use case** | Multi-tenant systems with noisy-neighbor concerns |

Fair Queues automatically reorder message processing to maintain consistent dwell time across tenants. You activate them by including a `MessageGroupId` on messages sent to a **standard** queue. No consumer code changes are required. 

---

## 3. Core Concepts

### 3.1 Messages

| Attribute | Limit |
|---|---|
| **Maximum body size** | 256 KB |
| **Message attributes** | Up to 10 per message |
| **Total payload (body + attributes)** | 256 KB |
| **Retention period** | 1 minute to 14 days (default: 4 days) |

**Message attributes** are metadata key-value pairs that can be used for filtering or routing. They count toward the total message size.

### 3.2 Visibility Timeout

When a consumer receives a message, it becomes **invisible** to other consumers for a configurable period (default: 30 seconds, max: 12 hours). This prevents multiple consumers from processing the same message simultaneously.

- If the consumer finishes processing within the timeout, it deletes the message.
- If the consumer fails or times out, the message becomes visible again and can be picked up by another consumer.
- Consumers can call `ChangeMessageVisibility` to extend the timeout.

**Best practice**: Set visibility timeout to **at least 6x your Lambda timeout** or average processing time.

### 3.3 Dead-Letter Queues (DLQ)

A DLQ is a standard SQS queue that receives messages that have failed processing after a specified number of attempts (`maxReceiveCount`).

| Setting | Recommendation |
|---|---|
| `maxReceiveCount` | 3–5 (avoid premature failures) |
| DLQ retention | Longer than source queue (up to 14 days) |
| DLQ type | Standard (even for FIFO source queues) |

Messages in a DLQ can be analyzed for debugging and redriven back to the source queue for reprocessing. 

### 3.4 Long Polling vs Short Polling

| | Short Polling | Long Polling |
|---|---|---|
| **Behavior** | Returns immediately, even if empty | Waits up to 20 seconds for messages |
| **Empty receives** | Billable, frequent | Minimized |
| **Latency** | Higher (multiple empty polls) | Lower (message arrives as soon as available) |
| **Cost** | Higher (more requests) | Lower |
| **Setting** | Default | `ReceiveMessageWaitTimeSeconds = 1–20` |

**Always use long polling** (`ReceiveMessageWaitTimeSeconds = 20`) to reduce costs and improve efficiency.

### 3.5 Delay Queues

Messages can be delayed so they aren't visible to consumers for a specified time (up to 15 minutes per message, or default delay on the queue). Useful for scheduling tasks or implementing retry backoff.

---

## 4. API Operations

### Core Operations

| Operation | Description | Billed? |
|---|---|---|
| `SendMessage` / `SendMessageBatch` | Send a message to the queue | Yes |
| `ReceiveMessage` | Retrieve messages from the queue | Yes |
| `DeleteMessage` / `DeleteMessageBatch` | Remove a processed message | Yes |
| `ChangeMessageVisibility` | Extend visibility timeout | Yes |
| `GetQueueAttributes` | Retrieve queue configuration | No |
| `CreateQueue` / `DeleteQueue` | Manage queue lifecycle | No |

**Batch operations** (`SendMessageBatch`, `DeleteMessageBatch`, `ChangeMessageVisibilityBatch`) process up to 10 messages in a single API call, counting as **one request** for billing. This is the single most impactful cost optimization. 

---

## 5. Pricing (2026)

### 5.1 Request Pricing

| Queue Type | First 1M | 1M–100B | 100B–200B | 200B+ |
|---|---|---|---|---|
| **Standard** | Free | $0.40/M | $0.30/M | $0.24/M |
| **FIFO** | Free | $0.50/M | $0.40/M | $0.35/M |
| **Fair Queue** | Free | $0.50/M* | $0.40/M* | $0.34/M* |

*\*Standard rate + $0.10/M surcharge*

The free tier of **1 million requests per month is permanent** — not limited to the first 12 months. 

### 5.2 The 64 KB Chunking Rule

Every 64 KB chunk of payload is billed as a separate request:

| Message Size | Requests Billed |
|---|---|
| 1–64 KB | 1 |
| 65–128 KB | 2 |
| 129–192 KB | 3 |
| 193–256 KB | 4 |

**Message attributes count toward total size.** A 60 KB body + 5 KB attributes = 65 KB = 2 requests.

For batch operations, chunking applies to the **total batch payload** (max 1 MiB), not individual messages.

### 5.3 Data Transfer Costs

| Transfer Type | Cost |
|---|---|
| Into SQS (same region) | Free |
| SQS → EC2/Lambda (same region) | Free |
| Cross-region | Standard AWS data transfer rates |
| To internet | $0.09/GB (first 10 TB) |

### 5.4 Encryption Costs

| Encryption Type | Cost |
|---|---|
| **SSE-SQS** (server-side, AWS-managed) | **Free** |
| **SSE-KMS** (customer-managed keys) | KMS API charges apply |

Use SSE-SQS for most workloads. If compliance requires KMS, increase the data key reuse period from 5 minutes to 24 hours to reduce KMS API calls by 288x. 

---

## 6. Cost Optimization Strategies

1. **Use batch operations** — Up to 10x cost reduction. A 10M message workload drops from $11.60 to $0.80/month.
2. **Enable long polling** — Eliminates empty receive charges.
3. **Keep messages under 64 KB** — Avoids the chunking multiplier.
4. **Use SSE-SQS instead of SSE-KMS** — Zero encryption cost.
5. **Right-size `maxReceiveCount`** — Set to 3–5 to avoid premature DLQ failures.
6. **Monitor idle queues** — Empty queues with Lambda triggers can burn ~1.7M requests/month.
7. **Compress payloads** — Reduce message size before sending.
8. **Use the Extended Client Library wisely** — For >256 KB messages, it stores bodies in S3, but adds S3 costs.

### Cost Example: Small SaaS (10M messages/month, batched)

| Line Item | Calculation | Cost |
|---|---|---|
| Send (batched, 10/msg) | 1M requests | — |
| Receive (batched, 10/msg) | 1M requests | — |
| Delete (batched, 10/msg) | 1M requests | — |
| Total | 3M requests | |
| Free tier | -1M | |
| Billable | 2M × $0.40/M | **$0.80/month** |

Without batching: **$11.60/month**. Batching saves 93%. 

---

## 7. Security

### 7.1 Encryption

- **At-rest**: SSE-SQS (default, free) or SSE-KMS (customer-managed keys)
- **In-transit**: TLS/HTTPS enforced for all API calls

### 7.2 Access Control

- **IAM Policies**: Fine-grained control over who can send, receive, or manage queues
- **Queue Policies**: Resource-based policies attached directly to the queue
- **VPC Endpoints**: Private connectivity without traversing the public internet

### 7.3 Compliance

SQS is compliant with PCI DSS, HIPAA, FedRAMP, ISO 27001, and SOC 1/2/3.

---

## 8. Integration with Other AWS Services

| Service | Integration Pattern |
|---|---|
| **Lambda** | Event source mapping — Lambda polls SQS and invokes your function |
| **SNS** | Fan-out: One SNS topic → multiple SQS queues |
| **EventBridge** | Route events to SQS with filtering and transformation |
| **S3** | S3 events → SQS notifications |
| **EC2/ECS/EKS** | Long-polling consumers running on compute |
| **Step Functions** | SQS as a task state for external worker patterns |
| **CloudWatch** | Built-in metrics: `ApproximateNumberOfMessagesVisible`, `NumberOfMessagesSent`, `NumberOfEmptyReceives` |

### Lambda + SQS Best Practices

```python
# Event source mapping parameters
{
    "BatchSize": 10,                          # Max 10 for FIFO
    "MaximumBatchingWindowInSeconds": 5,      # Wait to accumulate batch
    "FunctionResponseTypes": ["ReportBatchItemFailures"]  # Partial batch failure handling
}
```

**`ReportBatchItemFailures`** is critical — without it, one failed message causes the entire batch to retry, generating duplicate processing costs.

---

## 9. Limits & Quotas

| Limit | Value |
|---|---|
| **Message size** | 256 KB (1 MiB with Extended Client Library + S3) |
| **Retention period** | 1 min – 14 days |
| **Visibility timeout** | 0 sec – 12 hours |
| **Delay per message** | 0 – 15 minutes |
| **Message attributes** | 10 per message |
| **Batch size** | 10 messages per API call |
| **Queues per account** | 10,000 (soft limit, can be increased) |
| **FIFO throughput** | 300 msg/s (3,000 with batching + high-throughput mode) |
| **In-flight messages** | 120,000 (Standard), 20,000 (FIFO) |

---

## 10. Common Use Cases

| Use Case | Queue Type | Why |
|---|---|---|
| **Background job processing** | Standard | High throughput, fault-tolerant |
| **Order processing** | FIFO | Strict ordering, exactly-once |
| **Financial transactions** | FIFO | Duplicate prevention critical |
| **Multi-tenant SaaS** | Fair Queue | Noisy-neighbor protection |
| **Image/video processing** | Standard | High volume, idempotent |
| **Email/SMS notifications** | Standard | Best-effort delivery acceptable |
| **Decoupling microservices** | Standard | Loose coupling, resilience |

---

## 11. SQS vs Alternatives

| Dimension | SQS | SNS | EventBridge | Kafka | RabbitMQ |
|---|---|---|---|---|---|
| **Model** | Pull (queue) | Push (pub/sub) | Push (event bus) | Pull (stream) | Push/Pull |
| **Ordering** | Best-effort / FIFO | Best-effort | Best-effort | Partition-level | Configurable |
| **Replay** | No | No | No | Yes | Limited |
| **Throughput** | Unlimited (Standard) | High | Moderate | Very high | High |
| **Ops overhead** | Zero | Zero | Zero | Medium-High | Medium |
| **Cost at scale** | Per-request (can be high) | Per-publish | Per-event | Fixed infrastructure | Fixed infrastructure |
| **Protocol** | HTTP API only | HTTP API | HTTP API | Kafka protocol | AMQP/MQTT/STOMP |

**When to choose SQS:**
- You're all-in on AWS
- You want zero operational overhead
- You need simple point-to-point queuing
- You use Lambda extensively

**When NOT to choose SQS:**
- You need message replay (choose Kafka)
- You need sub-millisecond latency (choose RabbitMQ)
- You need AMQP/MQTT protocol support (choose RabbitMQ)
- You're worried about vendor lock-in (choose RabbitMQ/Kafka)
- You're processing >10K msg/s cost-sensitively (per-request pricing becomes prohibitive) 

---

## 12. Anti-Patterns to Avoid

1. **Sending messages >64 KB without batching** — Inflates request count and cost.
2. **Using short polling** — Generates empty receives and unnecessary charges.
3. **Not handling duplicates** — Standard queues deliver at-least-once; consumers must be idempotent.
4. **Setting `maxReceiveCount` too low** — Causes premature DLQ entries.
5. **Using FIFO for high-throughput, non-ordered workloads** — 25% price premium for unnecessary guarantees.
6. **Not enabling `ReportBatchItemFailures`** — Entire batch retries on single failure.
7. **Leaving idle queues with Lambda triggers** — Burns free tier on empty receives.

---

## 13. Terraform Example (Production-Ready)

```hcl
# Dead-letter queue
resource "aws_sqs_queue" "dlq" {
  name                      = "my-dlq"
  message_retention_seconds = 1209600  # 14 days
  sqs_managed_sse_enabled   = true
}

# Main queue
resource "aws_sqs_queue" "main" {
  name                       = "my-queue"
  receive_wait_time_seconds  = 20      # Long polling
  sqs_managed_sse_enabled    = true    # Free encryption
  message_retention_seconds  = 345600  # 4 days
  visibility_timeout_seconds = 180     # 6x Lambda timeout

  redrive_policy = jsonencode({
    deadLetterTargetArn = aws_sqs_queue.dlq.arn
    maxReceiveCount     = 5
  })
}

# Lambda trigger
resource "aws_lambda_event_source_mapping" "sqs_trigger" {
  event_source_arn                   = aws_sqs_queue.main.arn
  function_name                      = aws_lambda_function.processor.arn
  batch_size                         = 10
  maximum_batching_window_in_seconds = 5
  function_response_types            = ["ReportBatchItemFailures"]
}
```

---

## 14. Summary

| Aspect | Recommendation |
|---|---|
| **Default choice** | Standard queue with long polling + batching |
| **When to use FIFO** | Ordering and exactly-once are business-critical |
| **When to use Fair Queue** | Multi-tenant systems with fairness requirements |
| **Encryption** | SSE-SQS (free) unless compliance requires KMS |
| **Cost killer** | Batch operations + long polling + keep <64 KB |
| **Monitoring** | CloudWatch `ApproximateNumberOfMessagesVisible`, `NumberOfEmptyReceives` |

SQS is a battle-tested, fully managed queuing service that excels at decoupling AWS-native architectures. Its pay-per-request model makes it extremely cost-effective at low-to-moderate volumes, but costs can escalate at very high throughput. Understanding the 64 KB chunking rule, batching, and long polling are the keys to keeping your SQS bill under control. 