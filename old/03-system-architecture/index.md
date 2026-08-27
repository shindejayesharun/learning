# 🏗️ System Architecture & Microservices

> **Status:** 🔴 Not Started | 🟡 In Progress | 🟢 Mastered  
> **Last Reviewed:** YYYY-MM-DD  
> **Readiness Score:** 0%

---

## 📌 Overview
Design and evaluation of highly scalable, available, and resilient systems. A Lead Developer must design services that fail gracefully, handle eventual consistency, decouple processing via event-driven messaging, and balance latency against cost.

---

## 🎯 Lead-Level Core Focus Areas
- [ ] **Microservices Design Patterns:** API Gateways, Service Discovery, Saga Pattern (orchestration vs. choreography), CQRS, Outbox Pattern for reliable messaging.
- [ ] **Distributed Systems Resilience:** Circuit breakers, rate limiting, retry backoff with jitter, bulkhead patterns, and health checking.
- [ ] **Message Brokers & Streaming:** Kafka (partitions, consumer groups, offset management) vs. RabbitMQ (exchanges, routing keys, acknowledgment models).
- [ ] **Caching & Consistency:** Cache-aside, write-through, cache eviction policies, Cache stampede mitigation, and handling eventual consistency models.

---

## 🛠️ Subtopic Deep-Dives
*Create subfolders and add links here as you expand your preparation. For example:*
- [ ] [Distributed Transactions](./distributed-transactions/index.md) — *Implementing Saga and Outbox patterns in Python microservices.*
- [ ] [Kafka Integration Patterns](./kafka-patterns/index.md) — *Handling out-of-order execution, backpressure, and idempotent consumers.*

---

## 📝 Key Concepts & Architectural Notes
*Use this space for core snippets or deep-dive summaries.*

### Example: Circuit Breaker State Machine
```python
# Conceptual representation of a Circuit Breaker pattern
import time
import requests

class CircuitBreakerOpenException(Exception): pass

class CircuitBreaker:
    def __init__(self, failure_threshold=5, recovery_timeout=60):
        self.failure_threshold = failure_threshold
        self.recovery_timeout = recovery_timeout
        self.state = "CLOSED"  # CLOSED, OPEN, HALF-OPEN
        self.failure_count = 0
        self.last_state_change = time.time()

    def __call__(self, func, *args, **kwargs):
        if self.state == "OPEN":
            if time.time() - self.last_state_change > self.recovery_timeout:
                self.state = "HALF-OPEN"
                self.last_state_change = time.time()
            else:
                raise CircuitBreakerOpenException("Circuit is open. Request blocked.")

        try:
            result = func(*args, **kwargs)
            if self.state == "HALF-OPEN":
                self.state = "CLOSED"
                self.failure_count = 0
                self.last_state_change = time.time()
            return result
        except Exception as e:
            self.failure_count += 1
            if self.failure_count >= self.failure_threshold:
                self.state = "OPEN"
                self.last_state_change = time.time()
            raise e
```

---

## ❓ Lead-Level Interview Scenarios & Questions
- **Scenario:** A microservice downstream is responding slowly, causing thread pool exhaustion in your upstream gateway service.
  - **Diagnosis & Approach:** Implement a Circuit Breaker and set tight HTTP connection/read timeouts. Introduce bulkhead patterns to isolate thread pools of different downstream systems.
- **Scenario:** Two microservices need to modify shared data, but executing standard two-phase commits (2PC) blocks databases and reduces throughput.
  - **Diagnosis & Approach:** Shift to eventual consistency using the Saga Pattern. Implement rollback operations (compensating transactions) and use an idempotent event handler (like the Outbox Pattern) to process events.

---

## 🔗 Resources & References
- 📖 [Microsoft Architecture Center: Cloud Design Patterns](https://learn.microsoft.com/en-us/azure/architecture/patterns/)
- 📖 [Designing Data-Intensive Applications (Kleppmann)](https://dataintensive.net/)
- 💡 [Martin Fowler on Microservices](https://martinfowler.com/articles/microservices.html)
