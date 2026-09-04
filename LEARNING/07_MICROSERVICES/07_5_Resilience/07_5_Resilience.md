# 07_5_Resilience - Master Book Index & Roadmap

---

## Part I: Isolation & Resource Protection (Bulkhead_Pattern & Rate_Limiting)

### 1. Bulkhead Pattern
- Analogy to Ship Bulkheads: Preventing Single Service Failures from Sinking the Entire Platform
- Isolation Mechanics: ThreadPool Isolation vs Semaphore / Connection Pool Isolation
- Isolating Microservice Dependencies (Database Connection Pools, HTTP Client Pools)
- Implementing Bulkheads in Python Microservices (`asyncio.Semaphore`, `ThreadPoolExecutor`)

### 2. Rate Limiting & Throttling
- Protecting Services from Overload & Denial of Service (DoS)
- Rate Limiting Algorithms
  - Fixed Window Counter
  - Sliding Window Log / Sliding Window Counter
  - Token Bucket Algorithm
  - Leaky Bucket Algorithm
- Distributed Rate Limiting using Redis & API Gateways
- Returning HTTP 429 Too Many Requests & `Retry-After` Headers

---

## Part II: Retry, Timeouts & Fallback Strategies (Retry_Patterns, Timeout_Patterns & Fallback_Pattern)

### 3. Timeouts & Deadline Propagation
- The Danger of Infinite Timeouts in Distributed Systems
- Configuring Client & Server Network Timeouts (Connect Timeout, Read Timeout)
- gRPC & HTTP Deadline Propagation across Service Chains
- Setting Appropriate Timeout Budget Windows

### 4. Retry Patterns with Exponential Backoff & Jitter
- When to Retry (Transient Errors) vs When NOT to Retry (4xx Client Errors, Non-idempotent operations)
- Fixed Interval Retries vs Exponential Backoff
- Adding Random Jitter (Full Jitter, Equal Jitter) to Prevent Thundering Herd Problem
- Implementing Retries in Python (`tenacity`, `backoff` libraries)

### 5. Fallback Pattern & Graceful Degradation
- Designing Fallback Mechanisms for Failed Remote Calls
- Types of Fallbacks: Static Cache Return, Degraded Functionality, Default Values, Queuing for Later Processing
- Combining Circuit Breakers, Bulkheads, Retries, Timeouts, and Fallbacks into a Resilient Resilience Stack
