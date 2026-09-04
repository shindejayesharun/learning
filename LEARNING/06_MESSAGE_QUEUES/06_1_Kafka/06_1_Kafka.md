# 06_1_Kafka - Master Book Index & Roadmap

---

## Part I: Distributed Event Streaming & Kafka Architecture

### 1. Introduction to Event Streaming & Apache Kafka
- Traditional Message Queues vs Distributed Event Streaming Platforms
- Kafka Core Concepts: Events, Topics, Partitions, Replicas, Segments
- The Commit Log Model: Sequential Append-Only Disk Architecture
- Kafka Ecosystem Overview (Kafka Brokers, Zookeeper vs KRaft, Connect, Streams, Schema Registry)

### 2. Kafka Topic & Partition Topology
- Topics & Partitions Design for Scalability
- Partition Keys, Hashing Algorithms & Message Distribution
- Message Ordering Guarantees (Strict In-Order Partition Guarantee)
- Partition Replication Factor (Leader Partition vs In-Sync Replicas - ISR)
- High Watermark (HW) & Log End Offset (LEO) Mechanics

---

## Part II: Producer Engineering & Reliability

### 3. Kafka Producer Architecture & Internal Mechanics
- Producer Workflow (RecordAccumulator, Serializers, Partitioner, Sender Thread)
- Key Partitioners vs Custom Partitioners (`DefaultPartitioner`, Round-Robin, Sticky Partitioner)
- Batching & Compression Tuning (`batch.size`, `linger.ms`, `compression.type`: gzip, snappy, lz4, zstd)

### 4. Producer Delivery Guarantees & Fault Tolerance
- Acknowledgment Levels (`acks=0`, `acks=1`, `acks=all` / `acks=-1`)
- Min In-Sync Replicas (`min.insync.replicas`) & Data Durability Guarantees
- Retries & Exponential Backoff (`retries`, `retry.backoff.ms`)
- Idempotent Producers (`enable.idempotence=true`, Sequence Numbers & Producer IDs)
- Transactional Producers & Exactly-Once Semantics (`transactional.id`, `beginTransaction`, `commitTransaction`)

---

## Part III: Consumer Groups & Scalable Processing

### 5. Consumer Architecture & Consumer Groups
- Consumer Group Paradigm: Horizontal Read Scaling & Load Balancing
- Offsets & Commit Strategies
  - Automatic Offset Commit (`enable.auto.commit=true`)
  - Manual Synchronous Commit (`commitSync()`)
  - Manual Asynchronous Commit (`commitAsync()`)
  - Committing Specific Offsets
- Consumer Rebalance Protocol
  - Rebalance Triggers (Consumer Joining/Leaving, Partition Changes)
  - Eager Rebalance vs Cooperative Sticky Rebalance (`CooperativeStickyAssignor`)
  - Heartbeats & Timeout Configurations (`max.poll.interval.ms`, `session.timeout.ms`)

### 6. Message Processing Patterns & Error Handling
- At-Least-Once, At-Most-Once, and Exactly-Once Delivery Processing
- Handling Poison Pill Messages & Deserialization Errors
- Dead Letter Topics (DLT) & Retry Topic Architecture (Delay Queues)
- Parallel Consumer Processing Models

---

## Part IV: Kafka Storage Engine, KRaft & Cluster Management

### 7. Kafka Storage Mechanics & Segment Files
- Log Directory Layout & Segment File Structure (`.log`, `.index`, `.timeindex`)
- Log Retention Policies (Time-based: `log.retention.hours`, Size-based: `log.retention.bytes`)
- Log Compaction Engine (`cleanup.policy=compact`, Key-based Tombstones)
- Zero-Copy Technology (`sendfile` System Call, Kernel Space Page Cache Bypass)

### 8. Cluster Coordination: ZooKeeper vs KRaft
- Legacy Apache ZooKeeper Metadata Management (Controller Election, Broker Registration)
- KRaft (Kafka Raft Metadata Mode - KIP-500) Architecture
  - Quorum Controllers & Metadata Log
  - Eliminating ZooKeeper Dependency & Instant Controller Failover
- Managing Kafka Clusters (Adding Brokers, Rebalancing Partitions: `kafka-reassign-partitions.sh`)

---

## Part V: Data Pipelines & Schema Management

### 9. Schema Registry & Event Serialization
- The Need for Schema Governance in Event-Driven Systems
- Confluent Schema Registry Architecture
- Serialization Formats: Apache Avro, Protocol Buffers (Protobuf), JSON Schema
- Schema Evolution & Compatibility Rules (BACKWARD, FORWARD, FULL, NONE)

### 10. Kafka Connect Framework
- Kafka Connect Architecture (Source Connectors vs Sink Connectors)
- Connect Workers: Standalone Mode vs Distributed Mode
- Single Message Transformations (SMTs)
- Integrating DB Change Data Capture (CDC) with Debezium + Kafka Connect

---

## Part VI: Stream Processing Architecture (Kafka Streams)

### 11. Kafka Streams API Foundations
- Event-at-a-Time Stream Processing Model
- Dual Architecture: KStream (Record Stream) & KTable (Changelog Stream)
- Stream-Table Duality & GlobalKTable
- Stateless Transformations (`map`, `filter`, `flatMap`, `selectKey`)

### 12. Stateful Stream Processing & Windowing
- Stateful Transformations (`aggregate`, `reduce`, `count`)
- State Stores & RocksDB Integration
- Windowing Concepts: Tumbling Windows, Hopping Windows, Sliding Windows, Session Windows
- Handling Out-of-Order Events & Grace Periods (`suppress()`)
- Stream Joins (KStream-KStream, KStream-KTable, KTable-KTable Joins)

---

## Part VII: Python & Microservices Integration

### 13. Python Kafka Clients
- `confluent-kafka-python` (High-performance `librdkafka` C-wrapper)
- `kafka-python` (Pure Python implementation)
- `aiokafka` (Asyncio-native Client for FastAPI / Async Services)
- FastStream / Faust (Python Event Streaming Frameworks)

### 14. Event-Driven Microservice Patterns
- Event Sourcing Pattern with Kafka Log
- Command Query Responsibility Segregation (CQRS) Architecture
- Transactional Outbox Pattern with Kafka CDC

---

## Part VIII: Security, Monitoring & Production Operations

### 15. Security & Access Control
- Authentication Mechanisms (SASL/PLAIN, SASL/SCRAM, SASL/GSSAPI Kerberos, mTLS)
- Transport Layer Security (TLS/SSL Encryption in Transit)
- Authorization & Access Control Lists (ACLs: Read, Write, Describe, Alter Permissions)

### 16. Monitoring, Observability & Tuning
- Core JMX Metrics (UnderReplicatedPartitions, ActiveControllerCount, OfflinePartitionsCount, IsrShrinks/IsrExpands)
- Consumer Group Lag Monitoring (`kafka-consumer-groups.sh`, Burrow, Prometheus + Grafana)
- Tuning OS & JVM Parameters for Kafka (Page Cache Allocation, Garbage Collection Tuning)
