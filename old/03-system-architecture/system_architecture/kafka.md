 I'll search for the latest and most comprehensive information about Apache Kafka to give you a detailed yet easy-to-understand explanation.  
 # Apache Kafka: Complete Guide (Easy to Understand)

---

## 🎯 What is Apache Kafka? (In Simple Words)

Imagine you run a **post office** for digital data. Different people (applications) keep sending letters (messages/data), and other people need to receive and read them. Kafka is that super-efficient post office — but instead of physical letters, it handles **millions of digital messages per second** between different computer systems.

> **One-liner:** Apache Kafka is a **distributed event streaming platform** that moves data between systems in real-time, reliably, and at massive scale. 

It was originally built by **LinkedIn** in 2011 and later donated to the **Apache Software Foundation**. Today, companies like Netflix, Uber, Walmart, and Goldman Sachs rely on it.

---

## 🏗️ Why Was Kafka Created? (The Problem It Solves)

Before Kafka, when systems needed to talk to each other, they did it like this:

```
App A ──direct connection──> App B
App A ──direct connection──> App C
App B ──direct connection──> App C
```

This creates a **mess of connections** — every app needs to know about every other app. If one app goes down, the whole chain breaks.

**Kafka solves this by putting a "middleman" in between:**

```
App A ──┐
App B ──┼──> [ KAFKA ] ──> App C, App D, App E...
App C ──┘
```

Now apps just talk to Kafka. They don't need to know about each other. This is called **decoupling** — one of Kafka's biggest strengths. 

---

## 🧩 Core Concepts (The Building Blocks)

Think of Kafka like a **library system**:

| Kafka Term | Real-World Analogy | What It Actually Does |
|---|---|---|
| **Topic** | A bookshelf category (e.g., "Science Fiction") | A named stream of related messages (e.g., "user-signups", "order-events") |
| **Partition** | Individual shelves within that category | Splits a topic into chunks for parallel processing and scalability |
| **Broker** | A librarian | A server that stores data and handles read/write requests |
| **Producer** | An author dropping off a book | An app that sends/writes messages to a topic |
| **Consumer** | A reader borrowing a book | An app that reads/subscribes to messages from a topic |
| **Consumer Group** | A book club | A team of consumers that share the workload of reading partitions |
| **Offset** | A bookmark page number | A unique ID for each message in a partition (tracks reading position) |
| **Replication** | Photocopying important books | Making copies of data across multiple servers for safety |

### How Data Flows (Step-by-Step):

1. **Producer** sends a message (e.g., "User Jayesh just signed up") to a **Topic** called `user-events`
2. Kafka stores this message in a **Partition** (say, Partition 0) with **Offset** 105
3. The message is **replicated** across multiple **Brokers** for safety
4. **Consumer** (e.g., an email service) reads the message from Partition 0, Offset 105
5. Consumer processes it (sends welcome email) and moves to Offset 106 

---

## 🏛️ Kafka Architecture (Visual Overview)

```
┌─────────────────────────────────────────────────────────────────┐
│                        KAFKA CLUSTER                            │
│  ┌─────────┐  ┌─────────┐  ┌─────────┐                        │
│  │ Broker 1│  │ Broker 2│  │ Broker 3│   (Servers storing data)│
│  │  [Leader│  │[Replica]│  │[Replica]│                        │
│  │  P0,P1] │  │  [P0]   │  │  [P1]   │                        │
│  └─────────┘  └─────────┘  └─────────┘                        │
│        ▲            ▲            ▲                              │
└────────┼────────────┼────────────┼──────────────────────────────┘
         │            │            │
    ┌────┴────┐  ┌───┴────┐  ┌───┴────┐
    │Producer │  │Producer│  │Producer│   (Apps sending data)
    │  App A  │  │ App B  │  │ App C  │
    └─────────┘  └────────┘  └────────┘
         │            │            │
         └────────────┴────────────┘
                    │
              ┌─────┴─────┐
              │   TOPIC   │  "user-events"
              │ ┌───────┐ │
              │ │Part. 0│ │  (Offsets: 0,1,2,3,4...)
              │ │Part. 1│ │  (Offsets: 0,1,2,3,4...)
              │ │Part. 2│ │  (Offsets: 0,1,2,3,4...)
              │ └───────┘ │
              └───────────┘
                    │
         ┌──────────┼──────────┐
         ▼          ▼          ▼
    ┌─────────┐ ┌─────────┐ ┌─────────┐
    │Consumer │ │Consumer │ │Consumer │   (Apps reading data)
    │Group A  │ │Group B  │ │Group C  │
    │(Email)  │ │(Analytics│ │(Alerts) │
    └─────────┘ └─────────┘ └─────────┘
```

---

## 🔑 Key Features That Make Kafka Powerful

| Feature | Why It Matters |
|---|---|
| **High Throughput** | Handles **millions of messages per second** with low latency  |
| **Scalability** | Add more brokers as your data grows — scales horizontally |
| **Fault Tolerance** | Data is replicated; if one server dies, another has a copy  |
| **Durability** | Messages are persisted to disk, not just kept in memory |
| **Replayability** | Consumers can re-read old messages from any point in time |
| **Decoupling** | Producers and consumers don't need to know about each other |
| **Ordering Guarantees** | Messages within a single partition are strictly ordered |

---

## 🛠️ Kafka APIs (The Four Tools)

Kafka provides four main APIs for developers: 

1. **Producer API** — Send messages to topics
2. **Consumer API** — Read messages from topics
3. **Streams API** — Process and transform data *inside* Kafka (e.g., filter, aggregate, join streams)
4. **Connect API** — Easily integrate Kafka with external systems (databases, Elasticsearch, S3, etc.) using pre-built connectors

---

## 🌍 Real-World Use Cases (Who Uses Kafka & Why)

### 1. **Website Activity Tracking** 🖱️
- **Example:** Netflix uses Kafka to track millions of user clicks, views, and searches in real-time to power their recommendation engine. 

### 2. **Log Aggregation** 📊
- Collect logs from hundreds of servers into one central place for monitoring and debugging.

### 3. **Real-Time Messaging** 💬
- Power chat systems, notifications, and alerts between microservices.

### 4. **Stream Processing** ⚡
- **Example:** Pinterest uses Kafka Streams to update user recommendations in real-time based on their latest interactions. 

### 5. **Financial Services** 💰
- **Example:** Goldman Sachs uses Kafka for real-time fraud detection and security event monitoring. 

### 6. **E-Commerce** 🛒
- **Example:** Walmart uses Kafka to process customer transactions, update inventory, and adjust pricing dynamically. 

### 7. **IoT (Internet of Things)** 🌡️
- Ingest sensor data from thousands of devices (wind turbines, smart homes, wearables) in real-time. 

### 8. **Event Sourcing** 📝
- Store every state change as an immutable event log. You can replay history to rebuild system state or audit what happened. 

---

## ⚖️ Kafka vs Traditional Message Queues

| Aspect | Traditional MQ (e.g., RabbitMQ) | Apache Kafka |
|---|---|---|
| **Primary Use** | Task queues, job distribution | Event streaming, data pipelines |
| **Message Retention** | Deleted after consumption | Kept for days/weeks/months (configurable) |
| **Replay** | ❌ No | ✅ Yes — re-read from any offset |
| **Throughput** | Thousands/sec | **Millions/sec** |
| **Ordering** | Within a queue | Within a partition |
| **Scaling** | Vertical (bigger servers) | Horizontal (add more brokers) |

> **Rule of thumb:** Use RabbitMQ for simple task queues. Use Kafka when you need to **stream, store, and replay** massive amounts of event data. 

---

## 🚀 Quick Start: How to Think About Kafka

### The "Restaurant Kitchen" Analogy:

- **Producers** = Waiters taking orders from customers
- **Topics** = Order tickets organized by type (Appetizers, Mains, Desserts)
- **Partitions** = Multiple chefs working on different tickets simultaneously
- **Brokers** = Kitchen stations with prep areas
- **Consumers** = Cooks picking up tickets and preparing food
- **Consumer Groups** = A team of cooks sharing the workload
- **Offsets** = The ticket number system tracking which orders are done
- **Replication** = Having backup copies of recipes in case a station burns down

---

## ✅ When to Use Kafka

✅ You have **high-volume data streams** (thousands to millions of events/sec)  
✅ You need **real-time processing** with low latency  
✅ You want to **decouple** your microservices  
✅ You need to **replay** historical data  
✅ You're building **event-driven architectures**  
✅ You need **fault-tolerant, durable** message storage  

## ❌ When NOT to Use Kafka

❌ Simple point-to-point messaging with low volume  
❌ You need a primary database (Kafka is not a DB)  
❌ Your team lacks operational expertise to manage clusters  
❌ You only have a few messages per minute  

---

## 📚 Summary

| Concept | Remember This |
|---|---|
| **Kafka is...** | A distributed event streaming platform |
| **It moves...** | Data between systems in real-time |
| **It's like...** | A super post office for digital messages |
| **Key superpowers** | Speed, scale, durability, replayability |
| **Best for** | Real-time data pipelines, microservices, analytics |

---
 Here's your simplified Kafka guide with clean Python code! The widget above has everything organized into 6 tabs:

- **🧠 Concept** — Core ideas explained with a WhatsApp group analogy
- **🔄 Flow** — How a message travels through Kafka in 6 simple steps
- **✍️ Producer** — Complete Python producer code with comments
- **👁️ Consumer** — Complete Python consumer code with comments
- **⚙️ Admin** — How to create and list topics in Python
- **🔧 Configs** — The most important settings you need to know

---

## 🚀 Quick Start — Run Kafka Locally (Docker)

```bash
# 1. Start Kafka + ZooKeeper with Docker
docker run -d --name kafka -p 9092:9092 \
  -e KAFKA_ADVERTISED_LISTENERS=PLAINTEXT://localhost:9092 \
  confluentinc/cp-kafka:latest

# 2. Install Python client
pip install confluent-kafka
```

---

## 📦 Full Working Example: Producer + Consumer

Here's a complete end-to-end example you can copy and run:

```python
# ============ producer.py ============
from confluent_kafka import Producer
import json

conf = {'bootstrap.servers': 'localhost:9092'}
producer = Producer(conf)

for i in range(5):
    producer.produce(
        topic='orders',
        key=str(i),
        value=json.dumps({"order_id": i, "item": "laptop"})
    )
producer.flush()
print("✅ 5 messages sent!")

# ============ consumer.py ============
from confluent_kafka import Consumer
import json

conf = {
    'bootstrap.servers': 'localhost:9092',
    'group.id': 'my-group',
    'auto.offset.reset': 'earliest'
}
consumer = Consumer(conf)
consumer.subscribe(['orders'])

msg = consumer.poll(timeout=5.0)
if msg:
    print(f"Key: {msg.key().decode()}")
    print(f"Value: {json.loads(msg.value().decode())}")
consumer.close()
```

---

## 🧠 Remember These 5 Things

| # | Concept | Remember |
|---|---|---|
| 1 | **Topic** | A named channel (like a WhatsApp group) |
| 2 | **Partition** | Splits a topic for parallel speed |
| 3 | **Producer** | Sends messages to a topic |
| 4 | **Consumer** | Reads messages from a topic |
| 5 | **Offset** | Kafka's bookmark — remembers where you stopped reading |

That's it. Everything else is just details on top of these 5 ideas.

 Here's your interactive Kafka deep-dive! The widget above covers:

- **🔥 Live Simulation** — Click "Produce Message" to see how the Partitioner routes messages, how Brokers store them, and how Consumers fetch & commit offsets in real-time
- **📋 Internal Flow** — The 6-step deep dive into Kafka's internals (Partitioner → Leader Append → ISR Replication → Fetch → Offset Commit → Log Retention)
- **📂 Categories** — All Kafka components organized by type (Core, Producer, Consumer, APIs, Reliability, Monitoring)
- **💻 Sample Code** — Production-ready Python code for Producer, Consumer, Admin Client, plus Java Streams DSL

Below is additional detail to complement the widget:

---

## 🔬 Kafka Internal Working — Deep Dive

### 1. How the Partitioner Works

When a Producer sends a message, the **Partitioner** decides which partition it goes to:

```
if key is present:
    partition = murmur2(key) % num_partitions
else:
    partition = round_robin(sticky_partition)  // batches messages for efficiency
```

This is why **using a key guarantees ordering** for that key — all messages with the same key always land in the same partition.

### 2. ISR (In-Sync Replicas) — The Safety Net

| Config | Meaning |
|---|---|
| `replication.factor=3` | Each partition has 3 copies across brokers |
| `min.insync.replicas=2` | Producer ACK only succeeds if ≥2 replicas have the data |
| `acks=all` | Wait for all ISRs to confirm before considering the write successful |

If a follower replica falls too far behind, it's **kicked out of the ISR**. The leader continues with the remaining ISRs.

### 3. Consumer Group Rebalance

When a consumer joins or leaves a group, Kafka triggers a **rebalance**:

```
1. Group coordinator (one broker) detects membership change
2. All consumers STOP polling
3. Partitions are reassigned using strategy:
   - RangeAssignor: contiguous partition ranges per consumer
   - RoundRobinAssignor: distributes evenly
   - StickyAssignor: minimizes movement (default in modern clients)
4. Consumers resume with new assignments
```

This is why **consumer lag** spikes during rebalances.

### 4. Log Storage on Disk

Kafka doesn't use a traditional database. It stores messages as **append-only log segments**:

```
/kafka-logs/user-events-0/
├── 00000000000000000000.log      ← messages (binary format)
├── 00000000000000000000.index    ← offset → physical position mapping
├── 00000000000000000000.timeindex ← timestamp → offset mapping
└── 00000000000000001024.log      ← next segment (after 1GB default)
```

- **.log** — actual message data (compressed batches)
- **.index** — sparse index for O(1) offset lookups
- **.timeindex** — for time-based seeks

### 5. Exactly-Once Semantics (EOS)

Kafka supports true exactly-once delivery with these 3 features combined:

| Feature | How It Works |
|---|---|
| **Idempotent Producer** | Each message gets a PID + sequence number. Broker deduplicates. |
| **Transactions** | Producer sends messages + offset commits in a single atomic transaction. |
| **Transactional Consumer** | Consumer reads only **committed** messages (isolation.level=read_committed). |

```python
# Python idempotent producer config
conf = {
    'enable.idempotence': True,   # Must be True for EOS
    'acks': 'all',
    'retries': 5,
    'max.in.flight.requests.per.connection': 5  # Must be ≤5 for idempotence
}
```

---

## 📊 Key Kafka Configurations (Production-Ready)

| Config | Recommended Value | Why |
|---|---|---|
| `num.partitions` | 6-12 per topic | Enough parallelism without overhead |
| `replication.factor` | 3 | Survive 2 broker failures |
| `min.insync.replicas` | 2 | Durability without blocking on 1 slow replica |
| `acks` | `all` | Don't lose data on leader failure |
| `retention.ms` | `604800000` (7 days) | Keep enough history for replays |
| `compression.type` | `snappy` or `zstd` | 2-5x throughput improvement |
| `linger.ms` | 5-20 | Batch small messages for efficiency |
| `batch.size` | 32768 | Default is fine; increase for high throughput |

---

## 🔄 Kafka vs KRaft (No ZooKeeper)

Modern Kafka (3.0+) supports **KRaft mode** — Kafka runs without ZooKeeper:

| Aspect | ZooKeeper Mode | KRaft Mode |
|---|---|---|
| Metadata storage | External ZK ensemble | Internal Kafka `__cluster_metadata` topic |
| Scalability | ~100K partitions limit | Millions of partitions |
| Deployment | Two systems to manage | Single system, simpler ops |
| Recovery time | Seconds | Milliseconds (Raft consensus) |

> **Recommendation:** Use KRaft for new deployments. It's the future of Kafka.

---

## 🎯 Common Interview Questions

Below is a curated list of Kafka interview questions, ranging from core concepts to advanced production troubleshooting.

### 🏃‍♂️ Quick-Fire Questions (Cheat Sheet)

| Question | Short Answer |
|---|---|
| **Why is Kafka fast?** | Sequential disk I/O, OS page cache, Zero-Copy networking (`sendfile`), batching & compression. |
| **What is Consumer Lag?** | The gap between the latest offset produced and the committed offset by the consumer. |
| **How does Kafka handle backpressure?** | It uses a **pull-based model**—consumers fetch data only when ready, avoiding overflow. |
| **Can multiple consumers read from the same partition?** | Only if they are in **different consumer groups**. Within the same group, only one consumer can bind to a partition. |
| **What happens during a rebalance?** | Consumer group coordinator reassigns partitions when consumers join/leave or timeout. |

---

### 🧠 Deep-Dive Interview Questions (Categorized)

<details>
<summary><b>1. Architecture: What is the role of ZooKeeper in Kafka, and how does KRaft replace it?</b></summary>

Historically, ZooKeeper was used to manage cluster state, broker registration, topic configurations, and partition leader election. 

**KRaft (Kafka Raft Metadata Mode)** replaces ZooKeeper by running consensus internally:
* **Metadata log:** A specialized Raft-based metadata topic (`__cluster_metadata`) is used to store cluster metadata.
* **Controllers:** A subset of brokers act as controller nodes, keeping metadata in memory and replicating it.
* **Benefits:**
  * **Scale:** Supports millions of partitions (ZooKeeper limits clusters to ~100k partitions).
  * **Speed:** Near-instant partition leader election and faster broker restarts.
  * **Simplicity:** Simpler deployment and operation (no need to manage a separate ZooKeeper ensemble).
</details>

<details>
<summary><b>2. Internals: Explain Zero-Copy networking and why it makes Kafka performant.</b></summary>

In traditional file transfer over a network:
1. OS reads data from disk to kernel page cache.
2. App reads data from page cache to user-space buffer (context switch + copy).
3. App writes data from user space back to kernel socket buffer (context switch + copy).
4. OS copies data from socket buffer to network card (NIC) buffer.
*Total: 4 copies, 4 context switches.*

**Zero-Copy (via OS `sendfile` system call):**
1. OS reads data from disk to kernel page cache.
2. OS transfers data directly from page cache to NIC buffer.
*Total: 2 copies (handled by hardware/OS), 2 context switches. Zero user-space copies.*
This makes Kafka highly CPU-efficient, memory-friendly, and capable of saturating network cards.
</details>

<details>
<summary><b>3. Partitioning: How does Kafka partitioner decide which partition to write to?</b></summary>

When a producer sends a record:
1. **If key is provided:** Kafka hashes the key (using the Murmur2 algorithm) and maps it to a partition:
   $$\text{partition} = \text{hash}(\text{key}) \pmod{\text{number of partitions}}$$
   This guarantees that **all messages with the same key always go to the same partition**, maintaining chronological order for that key.
2. **If no key is provided:** 
   * In older versions, a round-robin strategy was used.
   * In modern versions (3.x+), the **Sticky Partitioner** is used. It batches messages together and sends them to a single partition until it fills or `linger.ms` is reached, then switches to another partition. This reduces network overhead and improves throughput.
</details>

<details>
<summary><b>4. Ordering: How do you guarantee strict ordering of messages?</b></summary>

Kafka only guarantees message ordering **within a single partition**, not across a topic. To guarantee strict ordering:
1. **Use a Message Key:** Ensure all messages that must be ordered (e.g., updates for a specific user ID) use the same key so they land in the same partition.
2. **Configure Producer Idempotence:** Set `enable.idempotence = true`. This prevents duplicates and ordering issues caused by retries.
3. **Control In-Flight Requests:** Set `max.in.flight.requests.per.connection <= 5` (if idempotence is enabled) or `= 1` (if disabled). If a batch fails, Kafka will retry it, and limiting in-flight requests ensures a subsequent batch doesn't get written ahead of the retried batch.
</details>

<details>
<summary><b>5. Delivery Semantics: How does Kafka support Exactly-Once Semantics (EOS)?</b></summary>

Exactly-Once Semantics is achieved by combining three elements:
1. **Idempotent Producer:** Every batch of messages gets a unique Producer ID (PID) and Sequence Number. The broker rejects duplicate writes if a producer retries a successful send due to network issues.
2. **Transactional Writes:** Producers can group multiple messages across different topics/partitions in a single atomic transaction. The transaction coordinator ensures either all messages are committed or none.
3. **Read Committed Consumers:** Consumers configure `isolation.level = read_committed`. They will skip messages from aborted/open transactions, only reading committed ones.
</details>

<details>
<summary><b>6. Reliability: Explain the relationship between acks, ISR, and replication factor.</b></summary>

* **Replication Factor:** Total number of copies of a partition across brokers (recommended: `3`).
* **ISR (In-Sync Replicas):** Follower brokers that are caught up with the leader's log within `replica.lag.time.max.ms` (default 30s).
* **acks (Producer Acknowledgment Setting):**
  * `acks=0`: Producer doesn't wait for acknowledgment. (Fastest, highest risk).
  * `acks=1`: Producer waits only for the leader to write to disk. (Risk of loss if leader dies before replicating).
  * `acks=all` (or `-1`): Producer waits for the leader AND all current ISRs to write the data.
* **`min.insync.replicas`:** Minimum number of replicas that must acknowledge a write when `acks=all`. If the ISR count falls below this limit, the broker rejects writes with `NotEnoughReplicasException`. Recommended production setup: `replication.factor=3`, `min.insync.replicas=2`, `acks=all`.
</details>

<details>
<summary><b>7. Consumer Group: What happens when a consumer dies or joins a group?</b></summary>

This triggers a **Rebalance**, reassigning partitions among the active group members.
1. **Consumer Dies:** If a consumer fails to send heartbeats within `session.timeout.ms` (default 45s) or doesn't call `.poll()` within `max.poll.interval.ms` (default 5 minutes), the Group Coordinator marks it dead.
2. **Rebalance Protocol:**
   * **Eager Rebalance (traditional):** All consumers stop processing, revoke their partition assignments, and wait for the coordinator to assign new partitions. Causes a stop-the-world pause.
   * **Cooperative Sticky Rebalance (modern):** Only partitions that need to migrate from one consumer to another are revoked. Other consumers continue processing unaffected partitions.
</details>

<details>
<summary><b>8. Troubleshooting: What is a Commit Failed Exception and how do you fix it?</b></summary>

**Error:** `org.apache.kafka.clients.consumer.CommitFailedException: Commit cannot be completed since the group has already rebalanced...`

* **Why it happens:** The consumer thread took longer than `max.poll.interval.ms` to process a batch of messages. The coordinator assumed the consumer died, kicked it out, and rebalanced. When the slow consumer finally tries to commit its offsets, it is rejected.
* **How to fix:**
  1. **Optimize processing logic:** Speed up the message processing (e.g., use multithreading or asynchronous processing).
  2. **Reduce batch size:** Set `max.poll.records` to a lower value so each poll fetches fewer messages.
  3. **Increase timeout:** Set a higher `max.poll.interval.ms` if processing naturally takes longer.
</details>

<details>
<summary><b>9. Strategy: How do you handle "Poison Pill" messages?</b></summary>

A **poison pill** is a corrupted or malformed message that cannot be parsed/processed, causing the consumer to throw an exception, retry indefinitely, and block the partition.

**Solutions:**
1. **Try-Catch & Log:** Catch parsing/decoding errors, log the bad payload, and commit the offset to move forward.
2. **Dead Letter Queue (DLQ):** Catch errors, write the corrupt message to a separate topic (e.g., `my-topic-dlq`) with metadata about the error, and commit the original offset. Operational teams can inspect the DLQ later.
3. **Circuit Breaker:** If consecutive messages fail, temporarily pause the consumer and trigger alerts to prevent flooding the DLQ.
</details>

<details>
<summary><b>10. Tuning: How do you configure Kafka for High Throughput vs. Low Latency?</b></summary>

* **For High Throughput (Batching):**
  * **Producer:** Increase `linger.ms` (e.g., 20-100ms) to allow more batching. Increase `batch.size` (e.g., 64KB-128KB). Set `compression.type=snappy` or `zstd`.
  * **Consumer:** Increase `fetch.min.bytes` (e.g., 100KB) and `fetch.max.wait.ms` (e.g., 500ms).
* **For Low Latency (Real-Time):**
  * **Producer:** Set `linger.ms=0` to send messages immediately. Disable compression if CPU/network allows.
  * **Consumer:** Set `fetch.min.bytes=1` and `fetch.max.wait.ms=0`.
</details>

<details>
<summary><b>11. Management: What is Log Compaction and when should it be used?</b></summary>

Log Compaction is a retention policy where Kafka guarantees to retain at least the **latest value for each key** in a partition log. Older records with the same key are cleaned up.

* **How it works:** It divides the log into a "clean" head (deduplicated) and "dirty" tail (appended messages). A background broker cleaner thread deduplicates the tail.
* **When to use:** Great for restoring state in stateful systems. For example, rebuilding a database cache or key-value store state by replaying an event stream (e.g., CDC - Change Data Capture logs).
</details>

<details>
<summary><b>12. Scale: Can you decrease the number of partitions of a Kafka topic?</b></summary>

**No.** Kafka does not support decreasing partitions once a topic is created.
* **Why:** Reducing partitions is complex because Kafka logs are append-only. Moving, merging, or discarding messages from a removed partition would violate ordering and transactional guarantees.
* **Workaround:** Create a new topic with fewer partitions, write a simple producer-consumer app (mirror maker or custom stream) to copy all data from the old topic to the new topic, and redirect applications.
</details>

---

Want to explore more advanced scenarios like **Kafka Streams windowing**, **Confluent Schema Registry**, or **Prometheus/Grafana JMX monitoring setup**?