# 06_2_RabbitMQ - Master Book Index & Roadmap

---

## Part I: Broker Architecture & AMQP 0-9-1 Protocol

### 1. Introduction to RabbitMQ & AMQP Standard
- Message Broker Concepts vs Event Streaming (Smart Broker, Dumb Consumer vs Dumb Broker, Smart Consumer)
- Advanced Message Queuing Protocol (AMQP 0-9-1) Specifications
- Core Architecture: Connections, Channels, Exchanges, Queues, Bindings
- Erlang OTP Platform & Beam Virtual Machine Mechanics
- Web Management Console & `rabbitmqctl` Command Line Tool

### 2. Connection & Channel Management
- Multiplexing Channels over Single TCP Connections
- Channel Lifecycle, Thread Safety & Best Practices
- Connection Heartbeats & Network Partition Handling

---

## Part II: Exchanges, Bindings & Routing Models

### 3. Exchange Types & Message Routing Mechanics
- **Direct Exchange**: Exact Routing Key Matching (`routing_key == binding_key`)
- **Fanout Exchange**: Broadcast Routing to All Bound Queues
- **Topic Exchange**: Pattern Matching with Wildcards (`*` single word, `#` zero or more words)
- **Headers Exchange**: Multi-attribute Routing based on AMQP Message Headers
- **Default Exchange**: Implicit Direct Routing via Queue Name

### 4. Custom Exchanges & Extensions
- Alternate Exchanges (Handling Unroutable Messages)
- Consistent Hash Exchange (Load Balancing Messages across Queues)
- Dead Letter Exchanges (DLX) & Delayed Message Exchange Plugins

---

## Part III: Queues, Message Lifecycle & Reliability

### 5. Queue Types & Storage Mechanics
- Classic Queues (v1 & v2 Storage Engine)
- Quorum Queues (Raft-based Distributed Replicated Queues for High Availability)
- Stream Queues (Log-based Append-Only Queues for High Throughput)
- Temporary, Auto-Delete & Exclusive Queues
- Queue Properties: Durable (`durable=true`), Exclusive, Auto-delete, Arguments

### 6. Reliability & Delivery Guarantees
- Producer Publisher Confirms (`confirmSelect`, Acks/Nacks)
- Consumer Acknowledgments (Manual ACK `basicAck`, NACK `basicNack`, Reject `basicReject`, Requeue behavior)
- Message Prefetch Limit (`basicQos` / `prefetch_count` tuning)
- Message Persistence (`delivery_mode=2`) & Disk Syncing
- Transactional Channels (`txSelect`, `txCommit`, `txRollback` - Performance Trade-offs)

---

## Part IV: Advanced Routing Patterns & Dead Lettering

### 7. Message Lifecycle & Expiration
- Time-To-Live (TTL) Configurations (Per-Queue TTL vs Per-Message TTL)
- Dead Letter Exchanges (DLX) Setup
  - Triggers: Message Rejected/Nacked with `requeue=false`, Message Expired (TTL), Queue Exceeded Max Length
- Building Retry Queues & Exponential Backoff Architectures
- Priority Queues (`x-max-priority`) & Message Ordering Constraints

---

## Part V: Python Integration & Task Queues

### 8. Python RabbitMQ Clients
- `pika` (Standard Synchronous & Asynchronous AMQP Client)
- `aio-pika` (Asyncio Native Client for FastAPI & Async Services)
- Connection Pooling & Channel Pooling Design Patterns

### 9. Celery Integration with RabbitMQ
- Configuring RabbitMQ as Celery Broker (`amqp://`)
- Celery Task Queues, Worker Processes & Prefetch Settings
- Routing Celery Tasks to Dedicated RabbitMQ Queues
- Event Monitoring with Celery Events (`celery events`, Flower)

---

## Part VI: Clustering, High Availability & Federation

### 10. Clustering & High Availability
- RabbitMQ Cluster Architecture (Shared Schema, Erlang Cookie Authentication)
- Mirroring Queues (Legacy HA Mirrored Queues - Deprecated) vs Modern Quorum Queues
- Network Partitions & Pause-Minority / Autoheal Policies
- Load Balancing RabbitMQ Connections (HAProxy, NLB)

### 11. Federation & Shovel Plugins
- Federation Plugin (Connecting Geographically Distributed Brokers over WAN)
- Shovel Plugin (Moving Messages Continuously from Source to Destination Brokers)
- Blue-Green Cluster Migrations with Shovel

---

## Part VII: Monitoring, Security & Production Engineering

### 12. Security & Access Control
- Virtual Hosts (vhosts) Isolation & Multi-tenancy
- User Authentication & Role-Based Permissions (Configure, Write, Read permissions)
- TLS/SSL Encryption for AMQP & Management Interface
- OAuth2 Integration for Centralized Authentication

### 13. Production Performance Tuning & Operations
- Memory Alarms (`vm_memory_high_watermark`) & Disk Free Alarms
- Backpressure Mechanics & Flow Control
- Prometheus & Grafana Monitoring (`rabbitmq_prometheus` plugin)
- Benchmarking & Performance Diagnostics (`rabbitmq-perf-test`)
