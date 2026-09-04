# 07_2_Service_Communication - Master Book Index & Roadmap

---

## Part I: Synchronous Inter-Service Communication (Synchronous_REST_gRPC)

### 1. HTTP / REST Inter-Service Calls
- RESTful HTTP APIs for Microservices Communication
- JSON Payload Overhead & HTTP/1.1 Connection Pooling
- Open API / Swagger Contract Management & Client Generation
- Idempotency in Synchronous Requests (Idempotency Keys)

### 2. High-Performance gRPC Communication
- gRPC & Protocol Buffers (Protobuf) Architecture
- HTTP/2 Multiplexing, Streaming & Binary Serialization Benefits
- Defining `.proto` Files, Services, and Messages
- Unary RPC, Server Streaming, Client Streaming, and Bi-directional Streaming
- gRPC Interceptors (Authentication, Logging, Tracing)

---

## Part II: Asynchronous Event-Driven Communication (Asynchronous_Events)

### 3. Asynchronous Messaging & Event-Driven Architecture (EDA)
- Synchronous vs Asynchronous Communication Coupling
- Event-Driven Architecture Principles: Events, Producers, Consumers, Event Brokers
- Event Types: Domain Events, Event Notification, Event-Carried State Transfer (ECST)
- Asynchronous Patterns using Kafka, RabbitMQ, and Cloud Pub/Sub
- Handling Out-of-Order Events & Idempotent Event Processing

---

## Part III: Entry Point Patterns (API_Gateway_Pattern & BFF_Pattern)

### 4. API Gateway Pattern
- Why Microservices Need an API Gateway
- Core Gateway Responsibilities: Request Routing, SSL Termination, Authentication, Rate Limiting, Response Aggregation
- Open-Source API Gateways: Kong, Envoy, Traefik, KrakenD, Nginx
- Cloud-Native Gateways: AWS API Gateway, GCP API Gateway

### 5. Backend-For-Frontend (BFF) Pattern
- The BFF Pattern Rationale: Tailoring APIs for Web, Mobile, IoT, and Third-Party Clients
- Single API Gateway vs Multiple BFF Services
- Preventing Bloated Monolithic Gateways via BFF Separation
- GraphQL as a BFF Layer (Query Flexibility vs Complexity)

---

## Part IV: Resilient Communication & Mesh Infrastructure (Circuit_Breaker_Pattern & Service_Mesh)

### 6. Circuit Breaker Pattern for Communication Safety
- Cascading Failures in Distributed Systems
- Circuit Breaker States: Closed, Open, Half-Open
- Failure Thresholds, Reset Timeouts & Fallback Responses
- Implementing Circuit Breakers (Resilience4j, pybreaker, Hystrix legacy)

### 7. Service Mesh Architecture
- What is a Service Mesh & Why Sidecar Proxies are Used
- Control Plane vs Data Plane Architecture
- Data Plane Proxies: Envoy Proxy Architecture
- Popular Service Meshes: Istio, Linkerd, Consul Service Mesh
- Service Mesh Capabilities: Automatic mTLS Encryption, Traffic Shifting (Canary/Header routing), Distributed Tracing Ingestion, Observability
