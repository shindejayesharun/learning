# 07_1_Fundamentals - Master Book Index & Roadmap

---

## Part I: Monolith vs Microservices Architecture

### 1. Architectural Paradigms & Evolution
- The Monolithic Architecture: Single Artifact, Shared In-Memory State, Shared Database
- Benefits & Trade-offs of Monoliths (Simple Deployment, Easy Refactoring vs Scaling Bottlenecks, Coupling)
- The Modular Monolith (Modulith) - Clean Boundaries within Single Deployment Units
- What is a Microservice Architecture? Autonomous, Loosely Coupled, Independently Deployable Services
- Microservices Trade-offs (Conway’s Law, Network Latency, Distributed Complexity, Observability Needs)

### 2. Domain-Driven Design (DDD) for Microservices
- Core DDD Concepts: Ubiquitous Language, Bounded Contexts, Domain Models
- Strategic Design vs Tactical Design
- Identifying Microservice Boundaries using Bounded Contexts
- Subdomains Classification: Core Domain, Supporting Domain, Generic Domain
- Context Mapping Patterns (Shared Kernel, Customer-Supplier, Conformist, Anti-Corruption Layer - ACL)

### 3. Decomposing Monolithic Systems
- Deconstructing Strategies
  - Decompose by Business Capability
  - Decompose by Subdomain (DDD Bounded Context)
- The Strangler Fig Pattern (Incremental Migration from Monolith to Microservices)
- Branch by Abstraction Technique
- Managing Shared Code, Shared Data & Refactoring DB Dependencies

---

## Part II: Microservice Characteristics & Design Principles

### 4. Core Microservice Design Principles
- Single Responsibility Principle (SRP) at Service Level
- Loose Coupling & High Cohesion
- Hide Implementation Details & Expose Explicit Contracts
- Decentralized Data Management & Governance
- Designing for Failure & Autonomous Operation
- Statelesness vs Stateful Services Design Guidelines
