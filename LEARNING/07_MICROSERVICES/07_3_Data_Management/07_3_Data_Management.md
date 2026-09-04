# 07_3_Data_Management - Master Book Index & Roadmap

---

## Part I: Database Isolation & Eventual Consistency (Database_Per_Service & Eventual_Consistency)

### 1. Database-Per-Service Pattern
- The Core Rule: Services Must Own Their Private Data (No Shared Databases)
- Isolation Strategies: Separate Database Server, Separate Database Instance, Separate Schema / Tables
- Trade-offs & Challenges: Cross-Service Joins, Distributed Transactions, Data Integrity
- Polyglot Persistence: Matching Storage Engines (Relational, NoSQL, Cache, Graph) to Microservice Requirements

### 2. Eventual Consistency & CAP Theorem
- CAP Theorem (Consistency, Availability, Partition Tolerance) in Distributed Systems
- PACELC Theorem Extensions
- Strong Consistency vs Eventual Consistency
- BASE Properties (Basically Available, Soft State, Eventual Consistency) vs ACID
- Designing Systems that Tolerate Stale Data & Read Delays

---

## Part II: Distributed Transactions & Event Driven Patterns (Saga_Pattern & Outbox_Pattern)

### 3. Saga Pattern for Distributed Transactions
- Why Two-Phase Commit (2PC) Doesn't Scale in Microservices
- The Saga Pattern: A Sequence of Local Transactions & Compensating Transactions
- **Choreography-Based Sagas**
  - Event-driven decentralized execution
  - Pros & Cons (No single point of failure vs Complex event flow tracing)
- **Orchestration-Based Sagas**
  - Centralized Coordinator (Saga Orchestrator) managing state machine
  - Pros & Cons (Easy lifecycle visibility vs Central coordinator coupling)
  - Orchestration Engines (Temporal.io, AWS Step Functions, Camunda)
- Designing Compensating Actions (Rollback logic in distributed systems)

### 4. Transactional Outbox Pattern
- The Dual-Write Problem: Updating Database AND Publishing Event Atomically
- Transactional Outbox Architecture
  - Writing Business Data + Outbox Message in Single Local Database Transaction
- Outbox Processing Mechanics
  - Polling Publisher / Transaction Log Miner (CDC via Debezium)
  - Publishing Outbox Records to Event Broker (Kafka / RabbitMQ)
- Guaranteeing At-Least-Once Event Delivery

---

## Part III: Read/Write Separation & Event Sourcing (CQRS_Pattern)

### 5. Command Query Responsibility Segregation (CQRS)
- Motivation: Read & Write Workloads Have Differing Data Models & Scale Needs
- Separating Command Model (Writes/Validations) from Query Model (Optimized Reads)
- Asynchronous Synchronization between Write DB and Read DB (Elasticsearch/Redis/Read Replicas)
- CQRS Integration with Event Sourcing (Rebuilding State from Immutable Event Logs)
- Handling Read Lag & UI Consistency Strategies
