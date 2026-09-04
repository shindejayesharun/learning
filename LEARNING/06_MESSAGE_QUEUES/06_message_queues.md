# 06_MESSAGE_QUEUES - Master Index & Overview Roadmap

---

## Overview

The `06_MESSAGE_QUEUES` module covers distributed messaging systems, event streaming platforms, and asynchronous communication patterns essential for microservice decoupled architectures, high-throughput event processing, and cloud-native systems:

1. **[06_1_Kafka](file:///c:/Users/hp/Documents/jayesh/learning/LEARNING/06_MESSAGE_QUEUES/06_1_Kafka/06_1_Kafka.md)** - High-throughput distributed event streaming platform, log-based persistence, Kafka Connect, Streams, & KRaft metadata consensus.
2. **[06_2_RabbitMQ](file:///c:/Users/hp/Documents/jayesh/learning/LEARNING/06_MESSAGE_QUEUES/06_2_RabbitMQ/06_2_RabbitMQ.md)** - Traditional AMQP message broker, complex routing (Direct, Topic, Fanout, Headers), Queue Federation, & Quorum Queues.
3. **[06_3_GCP_Pub_Sub](file:///c:/Users/hp/Documents/jayesh/learning/LEARNING/06_MESSAGE_QUEUES/06_3_GCP_Pub_Sub/06_3_GCP_Pub_Sub.md)** - Fully-managed Google Cloud messaging service, global event ingestion, Push/Pull delivery, Dead-Letter Topics, & Dataflow integration.

---

## Messaging Ecosystem Comparison Matrix

| System / Feature | Apache Kafka | RabbitMQ | Google Cloud Pub/Sub |
| :--- | :--- | :--- | :--- |
| **Messaging Paradigm** | Distributed Event Streaming (Log-based) | AMQP Message Broker (Queue-based) | Serverless Global Pub/Sub Messaging |
| **Message Persistence** | Long-term Persistent Disk Log (Replayable) | Transient Queues (Deleted upon ACK) | 7-day Retainable Storage |
| **Ordering Guarantee** | Guaranteed per Partition | Guaranteed per Queue | Optional Ordering Keys |
| **Delivery Model** | Consumer Pull Model | Broker Push / Consumer Pull | Push (HTTP webhook) & Pull (gRPC/HTTP) |
| **Throughput & Latency** | Ultra High Throughput (Millions msg/sec) | Low Latency, Flexible Routing | High Scalability, Serverless Scaling |
| **Primary Use Cases** | Event Sourcing, Real-time Analytics, Log Streams | Work Queues, Task Distribution, AMQP Routing | Serverless Cloud Events, GCP Integration |

---

## Navigation & Module Links

- 🟧 **[Apache Kafka Master Roadmap](file:///c:/Users/hp/Documents/jayesh/learning/LEARNING/06_MESSAGE_QUEUES/06_1_Kafka/06_1_Kafka.md)**
- 🐇 **[RabbitMQ Master Roadmap](file:///c:/Users/hp/Documents/jayesh/learning/LEARNING/06_MESSAGE_QUEUES/06_2_RabbitMQ/06_2_RabbitMQ.md)**
- ☁️ **[GCP Pub/Sub Master Roadmap](file:///c:/Users/hp/Documents/jayesh/learning/LEARNING/06_MESSAGE_QUEUES/06_3_GCP_Pub_Sub/06_3_GCP_Pub_Sub.md)**
