# Complete List of Interview Questions

This document contains a comprehensive compilation of all technical, architectural, behavioral, and coding questions asked by interviewers across all interview transcript files in the `interview/` directory.

---

## Table of Contents
1. [Categorized Questions by Topic](#1-categorized-questions-by-topic)
   - [Core Python](#core-python)
   - [FastAPI & Django Backend Frameworks](#fastapi--django-backend-frameworks)
   - [Generative AI, RAG & LLMs](#generative-ai-rag--llms)
   - [Database, Storage & Data Processing](#database-storage--data-processing)
   - [DevOps, Cloud, Docker & Kubernetes](#devops-cloud-docker--kubernetes)
   - [System Design, Microservices & Performance Architecture](#system-design-microservices--performance-architecture)
   - [Algorithms, Data Structures & Coding Challenges](#algorithms-data-structures--coding-challenges)
   - [Engineering Management, Agile & Leadership](#engineering-management-agile--leadership)
2. [Questions Grouped by Company & Interview Session](#2-questions-grouped-by-company--interview-session)
   - [Persistent Systems (Python FastAPI)](#1-persistent-systems---python-fastapi-2026-08-01_l1_persistent_fastapimd)
   - [Expleo Group (L1 Full Stack & Cloud)](#2-expleo-group---l1-full-stack--cloud-2026-09-03_l1_expleomd)
   - [HSBC (L3 Technical & Microservices)](#3-hsbc---l3-technical--microservices-2026-09-04_l3_hsbcmd)
   - [InfoBeans (L1 Core Python)](#4-infobeans---l1-core-python-2026-09-09_l1_infobeansmd)
   - [Programming.com (GenAI Lead)](#5-programmingcom---genai-lead-2026-08-10_l1_programming-com_genaimd)
   - [HSBC (Python Full Stack)](#6-hsbc---python-full-stack-2026-08-12_l1_hsbc_python-full-stackmd)
   - [Accion Labs (L1 Full Stack)](#7-accion-labs---l1-full-stack-2026-08-14_l1_accion-labsmd)
   - [Altimetrik (L1 Python & DSA)](#8-altimetrik---l1-python--dsa-2026-08-14_l1_altimetrikmd)
   - [Accion Labs (L2 Backend & Cloud)](#9-accion-labs---l2-backend--cloud-2026-08-19_l2_accion-labsmd)
   - [Infocusp / InfoBeans (L1 Senior Backend)](#10-infocusp--infobeans---l1-senior-backend-2026-08-19_l1_infocuspmd)
   - [UXL / Aswini Bajaj (Engineering Manager)](#11-uxl--aswini-bajaj---engineering-manager-2026-08-19_l1_uxl_aswini-bajajmd)
   - [Infocusp (L2 Kubernetes & Core Python)](#12-infocusp---l2-kubernetes--core-python-2026-08-20_l2_infocuspmd)
   - [Morningstar (Senior Backend & AI)](#13-morningstar---senior-backend--ai-2026-08-26_l1_morningstarmd)
   - [HSBC (AI Engineer L3)](#14-hsbc---ai-engineer-l3-2026-08-05_l3_hsbc_aimd)
   - [Infosys HSBC (DevOps & Python Infra L3)](#15-infosys-hsbc---devops--python-infra-l3-2026-08-04_l3_infosys-hsbc_devopsmd)

---

# 1. Categorized Questions by Topic

### Core Python
1. What is the difference between a `list` and a `tuple` in Python? Why is a tuple faster in performance?
2. What are list comprehensions and what are their performance benefits over regular `for` loops?
3. What is the difference between deep copy and shallow copy in Python?
4. What are Lambda functions and why are they used?
5. What is MRO (Method Resolution Order) in Python and how does inheritance resolution work from left to right?
6. What are decorators in Python and how do they work using wrapper functions?
7. How do you implement a parameterized decorator using `*args` and `**kwargs`?
8. What are `*args` and `**kwargs` in Python and why do we use them? Give concrete use cases.
9. What are generators and iterators in Python?
10. How do you create a custom generator using `yield` and `next`, and why is it memory efficient?
11. What is a closure in Python? Can you write code demonstrating a closure?
12. Does Python support multithreading? Can multiple threads run at the same time in Python?
13. Why is GIL (Global Interpreter Lock) implemented in Python? How does reference counting work in memory?
14. What is the difference between asynchronous programming, multithreading, and multiprocessing in Python?
15. What are Python type hints (e.g., `def add(a: int, b: int)`)? Why do we use them if Python doesn't enforce type checking at runtime?
16. What is the role of a Context Manager in Python? How do you implement one using `@contextmanager` or `__enter__` / `__exit__`?
17. What is the difference between NumPy arrays and standard Python lists? Why is NumPy faster?
18. In Pandas, how do you handle missing or null values in a dataset (`isna()`, `fillna()`, `dropna()`)?
19. What is the difference between `.loc` and `.iloc` in Pandas?
20. How do you find and drop duplicate records in a Pandas DataFrame (`duplicated()`, `drop_duplicates()`)?

### FastAPI & Django Backend Frameworks
1. What are the key differences between Flask, Django, and FastAPI?
2. Why choose FastAPI over Django or Flask for REST API microservices?
3. How do you use `async` and `await` in FastAPI to improve the performance of I/O bound web services?
4. Which async database drivers (e.g., `asyncpg`, `motor`) and HTTP clients (`httpx`) have you used with FastAPI?
5. How do you handle transactions and session management in an async FastAPI application?
6. How do you do Dependency Injection in FastAPI? Give a real-world example using `Depends`.
7. What are custom middlewares in Django / FastAPI and how do you write a timing middleware?
8. How does Django ORM work internally? How do you handle migrations and model definitions?
9. How do you identify and solve the $N+1$ query problem in Django / SQLAlchemy ORM?
10. How would you write an ORM query to retrieve the 2nd highest salary of an employee?
11. How do you handle CORS in FastAPI to allow secure access for a React frontend?
12. How do you design FastAPI endpoints to meet frontend data requirements efficiently without sending extraneous payload?
13. How do you secure REST APIs using JWT (Access & Refresh tokens) and OAuth Role-Based Access Control (RBAC)?
14. How do you handle session timeouts and token expiration in JWT authentication?
15. If an access token gets leaked or copied to another device, how do you prevent token theft / impersonation?

### Generative AI, RAG & LLMs
1. What is the difference between Artificial Intelligence (AI), Machine Learning (ML), and Deep Learning (DL)?
2. What are the main categories of Machine Learning (Supervised, Unsupervised, Reinforcement Learning)?
3. What is overfitting in ML models and how do you mitigate it (bias vs. variance trade-off)?
4. What is the difference between precision and recall?
5. What is the difference between classification and regression?
6. What is vectorization and what are text embeddings in AI?
7. What is a Transformer model in AI/LLMs?
8. What is Retrieval-Augmented Generation (RAG) and why is it used?
9. Why choose RAG over fine-tuning a Small Language Model (SLM/LLM) on custom domain documents?
10. Can you explain the end-to-end RAG pipeline architecture flow (Ingestion, Extraction, Chunking, Vectorization, Indexing, Retrieval, Re-ranking, LLM Generation)?
11. How does semantic chunking work and how does it prevent context loss compared to fixed-size chunking?
12. How do you determine the optimal chunk size and overlap for document chunking?
13. What vector indexing techniques exist (e.g., HNSW, Flat, IVF)? How does HNSW work internally?
14. Which vector indexing technique would you choose for semantic search over 100 million embeddings?
15. What is Hybrid Search (combining BM25 keyword search with HNSW vector search)?
16. What is Re-Ranking in RAG and which methods can be used (e.g., Cross-Encoders, LLM as a re-ranker)?
17. What evaluation metrics and tools do you use to check RAG pipeline performance (LangSmith, similarity scores, HITL)?
18. What is LLM hallucination and what specific techniques mitigate hallucination in RAG systems?
19. What is the temperature parameter in LLMs and how does it affect response creativity vs. determinism?
20. What is the difference between LangChain and LangGraph (Chains vs. Directed Stateful Graphs with Nodes, Edges, and Agents)?
21. What is context management / conversation memory in multi-turn chatbot systems?
22. How do you extract structured content from handwritten or scanned PDFs in non-English languages (Telugu, Tamil) using OCR + LLMs?

### Database, Storage & Data Processing
1. How do you design an efficient MongoDB schema? What factors determine whether to embed or reference documents?
2. What MongoDB indexing strategies do you use and how do you analyze query performance using `explain()` and MongoDB Profiler?
3. How do you handle database connection pooling in high-concurrency applications?
4. **Database Performance Scenario:** A PostgreSQL database response time degraded from 100ms to 2-3 seconds as data grew to 500GB. How do you investigate and fix this?
5. **Disaster Recovery (DR) Scenario:** A production database instance in US Central fails. RTO = 15 mins, RPO = 15 mins. How do you architect a multi-region high-availability setup?
6. What is Regional High Availability in cloud databases (e.g., GCP Cloud SQL)?
7. How do you process a 50GB to 100GB CSV / log file efficiently in Python without exceeding system memory?
8. How do you build a fault-tolerant batch processing pipeline in GCP using Airflow, Pub/Sub, Cloud Run, and Redis?
9. Where are sensitive database credentials and API keys stored securely in GCP / AWS (Secret Manager, KMS)?

### DevOps, Cloud, Docker & Kubernetes
1. What is the difference between Docker containers and virtual machines? What problem does containerization solve?
2. What problem does Kubernetes solve in microservices architecture?
3. What is the difference between a Pod and a Deployment in Kubernetes? Is having a Pod alone sufficient?
4. What is a ClusterIP in Kubernetes, and where should a LoadBalancer point (NodePort, ClusterIP, Service)?
5. What is the difference between a Liveness Probe and a Readiness Probe in Kubernetes?
6. What is the difference between a ConfigMap and a Secret in Kubernetes?
7. How do you include sidecar containers (e.g., for logging/monitoring) in a Kubernetes deployment manifest?
8. What guidelines do you follow when writing a production-ready `Dockerfile` (slim base images, `.dockerignore`, non-root users, layer caching, multi-stage builds)?
9. **Build Troubleshooting:** During `docker build`, `pip install` fails because it cannot reach external repositories / Nexus. How do you troubleshoot and resolve this?
10. Where is `pip.conf` located and how do you configure custom private repository URLs and credentials?
11. How do you configure CI/CD pipeline service accounts to authenticate with internal artifact registries (Nexus, Artifactory, GCP Artifact Registry, AWS ECR)?
12. What is the difference between Continuous Integration (CI) and Continuous Deployment (CD)? What steps belong to each?
13. How do you set up an automated CI/CD pipeline using GitHub Actions, Jenkins, or Bitbucket Pipelines?
14. At what stage (PR creation, merge, post-merge) do you enforce linting, unit testing, and security vulnerability scanning (SonarQube, Trivy)?
15. How do you set up Git pre-commit hooks to enforce code quality before developers push code?
16. What is the difference between Prometheus and Grafana? How do they work together to collect metrics, build dashboards, and configure alerts?

### System Design, Microservices & Performance Architecture
1. What are microservices and how do they differ from a monolithic architecture? What are the trade-offs?
2. **System Design Scenario:** Design a web application backend for 50,000 users. Would you choose microservices or a monolith? Which framework, database, and messaging queue would you choose?
3. How do microservices communicate asynchronously (e.g., via Kafka, RabbitMQ, GCP Pub/Sub, AWS SQS)?
4. Why choose Apache Kafka over GCP Pub/Sub or vice versa?
5. How do you handle third-party API failures using the Circuit Breaker pattern?
6. **Real-Time Streaming Scenario:** How do you architect a real-time event streaming pipeline (under 2 seconds latency) using WebSockets, Kafka, and computer vision models?
7. **Troubleshooting Scenario:** A Python microservice throws `MemoryError` or encounters memory leaks in production. How do you debug and resolve it?
8. **Frontend Optimization:** How do you optimize a dashboard that makes multiple API calls and renders large datasets (`Promise.all()`, batching, pagination)?
9. **API Pagination:** How do you design a paginated GET REST API (`page_no`, `page_size`) and how do you write the SQL query (`LIMIT` / `OFFSET`) and calculate offset?

### Algorithms, Data Structures & Coding Challenges
1. **Dependency Resolution (Topological Sort):** Implement Kahn's Algorithm to resolve task dependencies in a DAG. Explain in-degree calculation and cycle detection.
2. **Retry Decorator with Backoff:** Write a Python decorator that retries a function $X$ times with exponential backoff and exception handling.
3. **Dictionary Flattening:** Write a recursive function to flatten a nested dictionary (e.g., `{'a': {'b': 1}}` $\rightarrow$ `{'a_b': 1}`).
4. **Target Sum Pairs:** Find all pairs in an integer array that sum up to a target value in $O(N)$ time using a hash set.
5. **3Sum Problem:** Find all unique triplets in an array that sum to zero. Discuss brute-force $O(N^3)$ vs. two-pointer $O(N^2)$ approach.
6. **Group Anagrams:** Group an array of strings into anagram sets using a hash map key of sorted strings / character counts.
7. **Reverse String Recursively:** Write a recursive function to reverse a string in Python and state its time complexity ($O(N)$).

### Engineering Management, Agile & Leadership
1. What is your leadership philosophy in managing a team of 10–12 software engineers?
2. How do you nurture junior developers, delegate tasks, and build ownership within the team?
3. How do you handle product managers or clients changing requirements midway through a sprint?
4. How do you handle client demands for an immediate hotfix when the engineering team needs time for investigation?
5. How do you prioritize urgent production bugs (P1/P2) versus planned sprint feature development?
6. How do you optimize cloud infrastructure costs without compromising application quality or performance?
7. How do you manage cross-functional communication and SLAs with non-engineering stakeholders (HR, Support, Marketing)?
8. How do you make team velocity, output, and delivery visible to executive management (CEO / VPs)?
9. Describe a situation where you proposed a better technical architecture than what was originally requested by stakeholders.

---

# 2. Questions Grouped by Company & Interview Session

### 1. Persistent Systems - Python FastAPI (`2026-08-01_l1_persistent_fastapi.md`)
**Interviewer:** Avya | **Role:** Python FastAPI Web Framework Developer

1. Please introduce yourself and your background.
2. Could you explain how you use `async` and `await` in FastAPI to improve the performance of a web service?
3. Can you provide a brief example of a FastAPI endpoint using `async def` and explain why it's better than a synchronous approach in that case?
4. Can you specify which async database drivers (`asyncpg`, `motor`) or HTTP clients (`httpx`) you have used with FastAPI and how they integrate with async endpoints?
5. How do you handle transactions or session management in an async FastAPI application using these async drivers?
6. Can you explain your approach to designing an efficient MongoDB schema for a web application? What factors do you consider to optimize performance?
7. Can you describe specific indexing strategies in MongoDB you have implemented to speed up queries, and how do you decide which indexes to create?
8. Could you also explain how you monitor and analyze query performance in MongoDB to identify when and where to optimize?
9. How do you design your FastAPI endpoints to meet the data needs of a React JS frontend, ensuring smooth and efficient data flow?
10. How do you handle CORS in FastAPI to ensure your React frontend can securely access these APIs?
11. Can you describe your experience with containerizing FastAPI applications using Docker? How do you ensure the images are optimized for production?
12. Can you explain how you handle multi-stage builds or layer caching in Docker to further optimize FastAPI application images?
13. Can you describe how you set up a CI/CD pipeline, for example using GitHub Actions or Azure DevOps, to automate your FastAPI application deployments?
14. How do you approach writing automated tests for your FastAPI applications using Pytest, and what strategies do you use for monitoring and logging in production?
15. How do you integrate these logs with monitoring tools like Grafana to visualize and alert on application health metrics?
16. **Coding Task:** Task Scheduling System — Implement a function `resolve_dependencies` for task dependencies represented as a Directed Acyclic Graph (DAG) using Topological Sort (Kahn's Algorithm).
17. In Kahn's algorithm, what happens if the in-degree array/dictionary is initialized but never updated during graph construction, and how does it affect dependency resolution?

---

### 2. Expleo Group - L1 Full Stack & Cloud (`2026-09-03_l1_expleo.md`)
**Interviewer:** Sashir | **Role:** Senior Python Backend & Cloud Lead

1. Can you please start by introducing yourself?
2. Which cloud services have you worked on (AWS, GCP) and what is your exposure to cloud infrastructure?
3. Can you explain what Docker containers are and what problem they solve, and what Kubernetes is and what problem it solves?
4. What specific problems does Kubernetes solve in container orchestration?
5. Did you create GKE clusters from scratch or maintain existing clusters?
6. What are Prometheus and Grafana, and how have you used them for monitoring?
7. What is the distinct role of Prometheus vs. Grafana, and how do they work together?
8. How does Prometheus fetch/collect metrics from individual microservices, and how is it configured?
9. What are microservices and how do they differ from a monolithic architecture?
10. **System Design Scenario:** You are leading a team building a new web application from scratch with 50,000 pre-registered users. You must use Python for AI integration. Would you choose microservices or a monolith? What trade-offs would you make regarding framework (FastAPI vs. Django), cloud deployment (Cloud Run / Lambda vs. GKE), and messaging queues (Pub/Sub / SQS)?
11. Wouldn't setting up a full Kubernetes cluster for 50,000 initial users be an architecture overkill?
12. In distributed computing, are you aware of the CAP theorem?
13. In ORM database usage, are you aware of the $N+1$ query problem?
14. Have you worked with traditional Machine Learning or only LLM-based AI?
15. What is asynchronous programming, and how does it differ from multithreading and multiprocessing in Python?
16. What is a decorator in Python? Can you explain and write decorator code?
17. What is a closure in Python? Can you explain and write a code example demonstrating closures?

---

### 3. HSBC - L3 Technical & Microservices (`2026-09-04_l3_hsbc.md`)
**Interviewer:** Vinayaka | **Role:** Senior Python Microservices Lead

1. Can you give a quick background on your project experience and technology stack?
2. What was the recent project you worked on? (AP Government GenAI RAG Platform).
3. What is the functional and business objective of the citizen and officer chatbot platform?
4. What was your specific engineering role in this project?
5. You mentioned designing a FastAPI + Celery microservice platform. Where and why did you use Celery?
6. Why did you need Celery if you could kick off a Cloud Run job and wait for completion? What does Celery provide beyond standard execution?
7. Where and why did you use synchronous vs. asynchronous logic in your microservices?
8. Give one concrete example from your application where async was used for database connections and explain its exact benefit.
9. Explain the real-time event processing architecture using WebSockets + Kafka for the Wildlife Eye surveillance platform. Why was sub-2-second latency required?
10. How do you ensure latency remains under 2 seconds, and what contingency plan is in place if a server fails?
11. How is a Cloud Run model processing job automatically triggered upon a Kafka event?
12. Why did you deploy Apache Kafka on a VM instead of using managed GCP Pub/Sub?
13. Provide one real technical problem from your project, explain your root-cause analysis, and how you fixed it (OCR extraction of handwritten Telugu/Tamil PDFs).
14. How did you handle handwritten PDFs in local languages and ensure high translation accuracy to English before vector database ingestion?
15. What is Object-Relational Mapping (ORM)? What are the benefits of using an ORM versus writing raw SQL queries?
16. What is Object-Oriented Programming (OOP), specifically polymorphism? Explain with real-world code examples.
17. What type of inheritance/polymorphism is illustrated when a child `Dog` class overrides an `Animal` parent class `speak()` method?
18. What is function overloading versus function overriding?
9. What is CI/CD? What is the difference between Continuous Integration and Continuous Deployment?
20. Are code-level unit testing, linting, and regression testing part of CI or CD?

---

### 4. InfoBeans - L1 Core Python (`2026-09-09_l1_infobeans.md`)
**Interviewer:** Shubham | **Role:** Senior Django / Python Developer

1. Could you please provide a brief introduction about yourself?
2. How many years of experience do you have in Python and Django specifically?
3. What is the difference between deep copy and shallow copy in Python?
4. What are Lambda functions and why are they used?
5. What is MRO (Method Resolution Order) in Python?
6. What are decorators in Python and how do they work?
7. Have you built any custom decorators?
8. What are generators and iterators in Python?
9. How do you create a custom generator using `yield` and `next`, and why is it memory efficient?
10. **Coding Challenge:** Implement a function to flatten a nested dictionary (e.g., convert `{'a': 1, 'b': {'c': 2, 'd': 3}}` into `{'a': 1, 'b_c': 2, 'b_d': 3}`).

---

### 5. Programming.com - GenAI Lead (`2026-08-10_l1_programming-com_genai.md`)
**Interviewer:** GenAI Technical Panelist | **Role:** Generative AI Lead Engineer

1. Please tell me about yourself and your experience in Generative AI.
2. What sort of GenAI-related projects have you worked on?
3. How do you process documents to build a RAG system?
4. How does semantic chunking work and how does it prevent context loss?
5. What embedding model did you use for document chunking?
6. What is Hybrid Search and what searching techniques were used within it (BM25 + HNSW)?
7. What is Re-ranking in a RAG pipeline?
8. Which re-ranking method did you use in your project (e.g., LLM as a re-ranker)?
9. What evaluation metrics have you considered to check model performance (similarity scores, LangSmith, HITL)?
10. Using an LLM for re-ranking adds latency. How did you measure and optimize API latency for each stage?
11. What is hallucination in LLMs?
12. What specific techniques can be used to mitigate hallucination in RAG systems?
13. What is temperature in LLMs and how does it affect output?
14. Have you worked with LangGraph and what was your use case?
15. What is context management in conversational systems / LangGraph?
16. How does your chatbot handle multi-turn follow-up questions from users?

---

### 6. HSBC - Python Full Stack (`2026-08-12_l1_hsbc_python-full-stack.md`)
**Interviewers:** Niraj & Bhairav | **Role:** Python Full Stack Developer

1. Please give a quick intro about yourself and your previous/current experience.
2. What is a Python `list`?
3. What are list comprehensions and what are their performance benefits over regular `for` loops?
4. What is the difference between a `list` and a `tuple`? Why is a tuple faster?
5. What are decorators in Python and can you explain how to create a custom decorator?
6. How do you implement a parameterized decorator?
7. What are `*args` and `**kwargs` in Python and why do we use them? Give concrete use cases.
8. Why did you choose FastAPI over Django and Flask for REST API development?
9. What are OpenAPI specifications (OAS) and how do they integrate with FastAPI?
10. What REST API naming standards and URL structures do you follow?
11. What are the different ways to pass parameters in REST APIs (Query, Path, Body, Headers)?
12. How do you handle authentication and authorization in REST APIs (JWT, Bearer tokens, Refresh tokens)?
13. Why did you choose Bearer token authentication over other methods?
14. What are custom middlewares in Django / FastAPI and how do you write a custom timing middleware?
15. How does Django ORM work and how would you write an ORM query to get the 2nd highest salary of an employee?

---

### 7. Accion Labs - L1 Full Stack (`2026-08-14_l1_accion-labs.md`)
**Interviewer:** Technical Panelist | **Role:** Senior Full Stack Python Developer

1. Briefly introduce yourself, your current project, and tech stack.
2. **File Processing Scenario:** How do you efficiently process, validate, and load a large 50GB CSV file into a target database table using Python?
3. What Python features (multiprocessing, thread pools, generators) would you use to process file chunks faster?
4. **Troubleshooting Scenario:** In a Django application with complex relationships and high traffic, some endpoints take several seconds. How do you troubleshoot and optimize?
5. How do you identify and solve the $N+1$ query problem?
6. **Frontend Scenario:** How do you redesign a web application layout that has inconsistent rendering across browsers and screen sizes using HTML/CSS?
7. **Frontend Performance:** How do you optimize a JavaScript frontend dashboard making multiple API calls displaying large datasets (`Promise.all`, batching, lazy loading)?
8. **API Design Scenario:** How would you design a scalable REST API for an enterprise order management system supporting thousands of concurrent users?
9. How do you establish a testing strategy using `pytest` for a critical Django REST app with low test coverage and frequent regression?
10. How do you test external API failures and asynchronous code (Circuit Breaker pattern)?
11. **Agile/Process Scenario:** How do you handle product teams changing requirements midway during development?
12. How do you implement responsive design for desktop, tablet, and mobile using CSS Grid, Flexbox, and Media Queries?
13. How do you handle client demands for immediate fixes when the development team needs more time to investigate?
14. **System Architecture Assessment:** How would you assess and improve a Django + JS app with 50,000 users suffering from slow API responses, mobile UI glitches, and bi-weekly release demands?
15. **Live Coding Task:** Implement a retry decorator with configurable retry count, exponential backoff, and exception handling.

---

### 8. Altimetrik - L1 Python & DSA (`2026-08-14_l1_altimetrik.md`)
**Interviewer:** Senior Tech Lead | **Role:** Senior Python & AI Engineer

1. Quickly introduce yourself, focusing on your background with AI.
2. Have you worked with RAG pipelines, LangChain, LangGraph, or MCP servers? Explain your RAG architecture.
3. **Coding Problem 1 (DSA):** 3Sum Problem — Given an integer array `nums`, return all unique triplets `[nums[i], nums[j], nums[k]]` such that `i != j != k` and `nums[i] + nums[j] + nums[k] == 0`. What is the time complexity? Can you optimize it beyond $O(N^3)$?
4. **Coding Problem 2 (DSA):** Group Anagrams — Given an array of strings, group the anagrams together. What is the time complexity and how can you use a hash map / dictionary?
5. Does Python support multithreading? Can multiple threads run at the same time in Python?
6. Why is GIL (Global Interpreter Lock) implemented in Python? How does reference counting work in memory?
7. What are decorators in Python and why are they used?
8. **Live Coding:** Write a custom decorator function that retries a function $X$ number of times.
9. What are generators in Python and how do they work with memory?
10. Why do we choose RAG over fine-tuning a small language model (SLM/LLM) on custom domain documents?

---

### 9. Accion Labs - L2 Backend & Cloud (`2026-08-19_l2_accion-labs.md`)
**Interviewer:** Senior Architect | **Role:** Python Lead & GCP Cloud Architect

1. What is your overall experience with Python, GCP, and domains?
2. What are the key differences between Flask and FastAPI?
3. **Database Performance Scenario:** Cloud SQL PostgreSQL response time degraded from 100ms to 2-3s as data grew to 500GB. How do you investigate and fix this?
4. **Disaster Recovery / DR Scenario:** Production Cloud SQL in US Central fails. RTO = 15 mins, RPO = 15 mins. How would you architect this multi-region high-availability setup?
5. What role is played by Regional High Availability in GCP Cloud SQL?
6. **Debugging Scenario:** A Python microservice is throwing `MemoryError`. How do you debug and fix memory leaks/spikes?
7. **Large File Streaming:** How do you process a 100GB log file in Cloud Storage when the script cannot load the entire file into memory?
8. How would you build a fault-tolerant batch job in GCP (Airflow, Pub/Sub, Cloud Run, Redis)?
9. Explain how SQLAlchemy ORM works internally.
10. How do you do Dependency Injection in FastAPI? Give a real-world example (`Depends`).
11. What is the role of a Context Manager in Python? How do you create a custom context manager using `@contextmanager` or `__enter__` / `__exit__`?

---

### 10. Infocusp / InfoBeans - L1 Senior Backend (`2026-08-19_l1_infocusp.md`)
**Interviewer:** Savan Patel | **Role:** Senior Backend Engineer

1. Can you give a quick introduction about your background and technical stack?
2. Tell me about any high-impact projects at Valiance Solutions (GenAI AP Govt & Wildlife AI Surveillance).
3. How does the camera feed processing and ML inference pipeline work for Tadoba Forest AI surveillance?
4. Can you talk about the security backend project (Malaysia Sovereign Post-Quantum Cryptography SDK for VMs and buckets)?
5. Where are encryption and decryption keys stored by default in GCP (KMS, Secret Manager)?
6. What is the difference between CI and CD in a deployment pipeline?
7. What categories of testing exist for Python services (Unit, Integration, Pytest)?
8. What is mocking in testing?
9. **Coding Task 1:** Dictionary Flattening — Write a recursive function to flatten nested dictionary keys into `a_b_c` format. What is the time complexity?
10. **Coding Task 2:** Target Sum Pairs — Find all pairs in a list that sum up to a target number. What is the time complexity ($O(N^2)$ vs $O(N)$ using hash set)?
11. **API & Database Design (Pagination):** Design a paginated GET endpoint for Books table (`page_no`, `page_size`). Write the SQL query using `LIMIT` and `OFFSET`, and how is the exact offset calculated (`offset = (page - 1) * limit`)?

---

### 11. UXL / Aswini Bajaj - Engineering Manager (`2026-08-19_l1_uxl_aswini-bajaj.md`)
**Interviewer:** Founder / Executive | **Role:** Full Stack Engineering Manager

1. Can you give a brief introduction about your experience, role as a Python Lead, and team size managed?
2. What is your team reporting structure and team composition (backend, DevOps, QA)?
3. Describe the architecture, stack, and scale of your recent GenAI product.
4. What backend framework and ORM do you currently use, and how closely does it map to NestJS/Prisma?
5. How do you approach database schema design, indexing, and scaling strategy (sharding, caching, microservice DBs)?
6. How do you maintain API docs (Swagger/OpenAPI) and enforce coding standards (Ruff, Flake8, CI/CD checks)?
7. How do you structure services, APIs, and databases for flexibility and scalability?
8. Can you describe your CI/CD pipeline setup (GitHub Actions, ArgoCD, Jenkins, Docker, Artifact Registry)?
9. What is your experience with Docker, AWS, GCP, and Azure? Which cloud are you most/least comfortable with?
10. What is your leadership philosophy in managing a team of 10-12 engineers?
11. How do you nurture junior engineers into ownership and delegate tasks?
12. How do you prioritize urgent tasks (P1/P2 production bugs) vs long-term features?
13. Have you handled budget creation or cost optimization for cloud infrastructure?
14. How do you manage cross-functional communication and SLAs with non-engineering teams (HR, Support, Marketing)?
15. How do you make team output and delivery visible to senior management (CEO)?
16. Give an example of how you proposed a better technical approach than what was originally requested by stakeholders.

---

### 12. Infocusp - L2 Kubernetes & Core Python (`2026-08-20_l2_infocusp.md`)
**Interviewer:** Technical Panelist | **Role:** Senior Python & Cloud / DevOps Engineer

1. Give a summary of your recent GenAI project architecture for AP Govt.
2. In Kubernetes, did you set up clusters from scratch or maintain existing pods/services?
3. What is the difference between a Pod and a Deployment in Kubernetes?
4. Do we always need a Deployment in Kubernetes, or is having a Pod sufficient?
5. What is a ClusterIP in Kubernetes?
6. When we add a LoadBalancer, where should it point (NodePort, ClusterIP, Service)?
7. What is the difference between Liveness Probe and Readiness Probe in Kubernetes?
8. **Python Type Hints:** What happens if a Python function has integer type hints `def add(a: int, b: int)` but string arguments are passed at runtime? Why do we use type hints if Python doesn't enforce type checking at runtime?
9. What is the difference between ConfigMap and Secret in Kubernetes?
10. **Live Coding:** Write a recursive function to reverse a string in Python. What is the time complexity ($O(N)$)?

---

### 13. Morningstar - Senior Backend & AI (`2026-08-26_l1_morningstar.md`)
**Interviewers:** Preetam & Siddhesh | **Role:** Senior Backend & AI Engineer

1. Quick introduction focusing on project work.
2. Can you explain vector indexing techniques in RAG (HNSW, Semantic, Hybrid)?
3. How does HNSW (Hierarchical Navigable Small World) indexing work internally?
4. Which vector indexing technique would you choose for semantic search over 100 million embeddings?
5. What is hallucination in LLMs and how do you resolve it?
6. **Security Scenario (Impersonation):** If a user logs into a Django REST endpoint, receives a JWT access token, and passes that token to another user/device, how do you prevent token theft/impersonation? (Token expiration, IP/Fingerprint binding, CSRF, rate limiting).

---

### 14. HSBC - AI Engineer L3 (`2026-08-05_l3_hsbc_ai.md`)
**Interviewer:** Tech Lead | **Role:** AI Engineer L3

1. Quick introduction of your background, education, and skill set.
2. What is the difference between AI, Machine Learning, and Deep Learning?
3. What are the different categories/types of machine learning methods (Supervised, Unsupervised, Reinforcement Learning)?
4. What is overfitting in machine learning models and how do you fix it (bias vs variance, noise reduction)?
5. What are precision and recall?
6. What is the difference between classification and regression?
7. In Pandas, how do you handle missing/null values in a large dataset (`isna()`, `fillna()`, `dropna()`)?
8. What is the difference between `.loc` and `.iloc` in Pandas?
9. How do you find and handle duplicate records in a Pandas DataFrame (`duplicated()`, `drop_duplicates()`)?
10. Why do we use NumPy arrays instead of standard Python lists (C implementation, memory efficiency, vectorization)?
11. What is vectorization in data processing / AI?
12. What is a Transformer model in AI/LLMs?
13. What is an embedding and how is it generated and stored in vector DBs?
14. Can you explain the end-to-end RAG architecture flow?
15. What causes hallucination in LLMs and how do you mitigate it?
16. How do you determine the optimal chunk size for document chunking?
17. What is the difference between LangChain and LangGraph (Chains vs. Directed Graphs with Nodes/Edges/Agents)?
18. How do you secure FastAPI microservices using JWT and OAuth role-based access control (RBAC)?
19. How do you manage access tokens vs. refresh tokens and session timeouts in JWT?
20. How do microservices communicate with each other (REST APIs, gRPC, Message Queues - Pub/Sub, SQS, Kafka)?
21. How do you securely manage secrets and database credentials in GCP (GCP Secret Manager)?
22. Walk through your CI/CD process for building and deploying Docker containers to GCP Cloud Run / GKE.

---

### 15. Infosys HSBC - DevOps & Python Infra L3 (`2026-08-04_l3_infosys-hsbc_devops.md`)
**Interviewers:** Guru & Pawan | **Role:** DevOps Infra & Python Engineer L3

1. Introduction and current split between Python development vs DevOps infrastructure work.
2. How do you manage Kubernetes-based infrastructure and provisioning using Terraform?
3. **Deployment Scenario:** Walk through end-to-end steps to build, containerize, and deploy a new FastAPI microservice to a Kubernetes cluster.
4. What guidelines and best practices do you follow when writing a Dockerfile (slim base image, `.dockerignore`, non-root user, multi-stage)?
5. **Build Troubleshooting:** During `docker build`, `pip install -r requirements.txt` fails because it cannot reach external repositories/Nexus. How do you troubleshoot and fix this?
6. Where is the `pip.conf` file located and how do you configure custom internal repository URLs and credentials?
7. How do you configure service account credentials inside a CI/CD build pipeline to authenticate with internal artifact registries (Nexus/Artifactory)?
8. How do you configure a CI pipeline trigger so it runs automatically whenever a merge or PR occurs on the main branch?
9. How do you enforce code quality standards (formatting, linting, test coverage) automatically so developers cannot commit bad code? (Git pre-commit hooks, SonarQube).
10. What steps are performed in the CI pipeline vs the CD pipeline?
11. At what stage (PR creation, merge, post-merge) do you enforce vulnerability scanning (SonarQube, Trivy)?
12. How do you include sidecar containers (for logging, monitoring, proxying) in a Kubernetes deployment manifest?
13. Does running sidecars in separate pods consume more resources vs running them in the same pod? (Same pod shares network/storage namespace).
14. What key components do you consider when designing a CI/CD pipeline from scratch?
15. How do you handle secrets and environment variables securely in pipeline builds?
