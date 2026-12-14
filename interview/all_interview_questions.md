# Complete Master List of Interview Questions

This document is the unified, comprehensive compilation of all technical, architectural, system design, behavioral, and live coding questions asked across all 50 interview sessions (55 transcript, evaluation, and coding files) in the `interview/` directory.

---

## Table of Contents
1. [Categorized Questions by Topic](#1-categorized-questions-by-topic)
   - [Core Python & Language Internals](#core-python--language-internals)
   - [FastAPI, Django, Flask & Backend Frameworks](#fastapi-django-flask--backend-frameworks)
   - [Generative AI, RAG, Agentic AI & LLMs](#generative-ai-rag-agentic-ai--llms)
   - [Database, Storage, Data Engineering & SQL](#database-storage-data-engineering--sql)
   - [DevOps, Cloud (GCP/AWS/Azure), Docker & Kubernetes](#devops-cloud-gcpawsazure-docker--kubernetes)
   - [System Design, Microservices, Concurrency & Performance Architecture](#system-design-microservices-concurrency--performance-architecture)
   - [Algorithms, Data Structures & Coding Challenges](#algorithms-data-structures--coding-challenges)
   - [Engineering Management, Agile & Behavioral Leadership](#engineering-management-agile--behavioral-leadership)

2. [Questions Grouped by Company & Interview Session](#2-questions-grouped-by-company--interview-session)
   - [1. Persistent Systems - Python FastAPI (`2026-08-01_l1_persistent_fastapi.md`)](#1-persistent-systems---python-fastapi-2026-08-01_l1_persistent_fastapimd)
   - [2. Expleo Group - L1 Full Stack & Cloud (`2026-09-03_l1_expleo.md`)](#2-expleo-group---l1-full-stack--cloud-2026-09-03_l1_expleomd)
   - [3. HSBC - L3 Technical & Microservices (`2026-09-04_l3_hsbc.md`)](#3-hsbc---l3-technical--microservices-2026-09-04_l3_hsbcmd)
   - [4. InfoBeans - L1 Core Python (`2026-09-09_l1_infobeans.md`)](#4-infobeans---l1-core-python-2026-09-09_l1_infobeansmd)
   - [5. Programming.com - GenAI Lead (`2026-08-10_l1_programming-com_genai.md`)](#5-programmingcom---genai-lead-2026-08-10_l1_programming-com_genaimd)
   - [6. HSBC - Python Full Stack (`2026-08-12_l1_hsbc_python-full-stack.md`)](#6-hsbc---python-full-stack-2026-08-12_l1_hsbc_python-full-stackmd)
   - [7. Accion Labs - L1 Full Stack (`2026-08-14_l1_accion-labs.md`)](#7-accion-labs---l1-full-stack-2026-08-14_l1_accion-labsmd)
   - [8. Altimetrik - L1 Python & DSA (`2026-08-14_l1_altimetrik.md`)](#8-altimetrik---l1-python--dsa-2026-08-14_l1_altimetrikmd)
   - [9. Accion Labs - L2 Backend & Cloud (`2026-08-19_l2_accion-labs.md`)](#9-accion-labs---l2-backend--cloud-2026-08-19_l2_accion-labsmd)
   - [10. Infocusp / InfoBeans - L1 Senior Backend (`2026-08-19_l1_infocusp.md`)](#10-infocusp--infobeans---l1-senior-backend-2026-08-19_l1_infocuspmd)
   - [11. UXL / Aswini Bajaj - Engineering Manager (`2026-08-19_l1_uxl_aswini-bajaj.md`)](#11-uxl--aswini-bajaj---engineering-manager-2026-08-19_l1_uxl_aswini-bajajmd)
   - [12. Infocusp - L2 Kubernetes & Core Python (`2026-08-20_l2_infocusp.md`)](#12-infocusp---l2-kubernetes--core-python-2026-08-20_l2_infocuspmd)
   - [13. Morningstar - Senior Backend & AI (`2026-08-26_l1_morningstar.md`)](#13-morningstar---senior-backend--ai-2026-08-26_l1_morningstarmd)
   - [14. HSBC - AI Engineer L3 (`2026-08-05_l3_hsbc_ai.md`)](#14-hsbc---ai-engineer-l3-2026-08-05_l3_hsbc_aimd)
   - [15. Infosys HSBC - DevOps & Python Infra L3 (`2026-08-04_l3_infosys-hsbc_devops.md`)](#15-infosys-hsbc---devops--python-infra-l3-2026-08-04_l3_infosys-hsbc_devopsmd)
   - [16. Infosys HSBC - Coding Assessment: Toll Booth Log Analysis (`01_08_26_infosys_hsbc/infosys_hsbc.py`)](#16-infosys-hsbc---coding-assessment-toll-booth-log-analysis-01_08_26_infosys_hsbcinfosys_hsbcpy)
   - [17. TCS - L1 Technical & Managerial Round (`2026-09-11_l1_tcs.md`)](#17-tcs---l1-technical--managerial-round-2026-09-11_l1_tcsmd)
   - [18. Acronotics - L1 Generative AI & Multi-Agent Systems (`2026-09-16_l1_acronotics.md`)](#18-acronotics---l1-generative-ai--multi-agent-systems-2026-09-16_l1_acronoticsmd)
   - [19. Consulting / Client Screening - L1 Python & GenAI (`2026-09-18_l1_consulting.md`)](#19-consulting--client-screening---l1-python--genai-2026-09-18_l1_consultingmd)
   - [20. Straive - L1 Scenario Round: K8s, Microservices & GenAI (`2026-09-21_l1_straive.md`)](#20-straive---l1-scenario-round-k8s-microservices--genai-2026-09-21_l1_straivemd)
   - [21. AdvaRisk - L1 Python Coding Round (`2026-09-25_l1_advarisk.md`)](#21-advarisk---l1-python-coding-round-2026-09-25_l1_advariskmd)
   - [22. Vserv - L1 Python Lead, Multiprocessing, SQL & Coding (`2026-09-25_l1_vserv.md`)](#22-vserv---l1-python-lead-multiprocessing-sql--coding-2026-09-25_l1_vservmd)
   - [23. Luxoft - L1 Full Stack & Array Manipulation (`2026-09-28_l1_luxoft_java.md`)](#23-luxoft---l1-full-stack--array-manipulation-2026-09-28_l1_luxoft_javamd)
   - [24. Straive - L1 Technical: Big Data, AsyncIO & Live Coding (`2026-09-28_l1_straive.md`)](#24-straive---l1-technical-big-data-asyncio--live-coding-2026-09-28_l1_straivemd)
   - [25. Infosys - L1 Core Python Deep Dive & OOP (`2026-09-30_l1_infosys.md`)](#25-infosys---l1-core-python-deep-dive--oop-2026-09-30_l1_infosysmd)
   - [26. Straive - L1 Round 2: GenAI Architect, High Concurrency & LangGraph (`2026-10-01_l1_straive2.md`)](#26-straive---l1-round-2-genai-architect-high-concurrency--langgraph-2026-10-01_l1_straive2md)
   - [27. Ernst & Young (EY) - L1 GenAI, RAG Evaluation & LLMs (`2026-10-05_l1_ey.md`)](#27-ernst--young-ey---l1-genai-rag-evaluation--llms-2026-10-05_l1_eymd)
   - [28. Vertical Relevance - L1 Python, SQL Window Functions & AWS Glue (`2026-10-05_l1_vertical_relevance.md`)](#28-vertical-relevance---l1-python-sql-window-functions--aws-glue-2026-10-05_l1_vertical_relevancemd)
   - [29. Infosys (Bank of America) - L1 Python Internals, Async Architecture & Coding (`2026-10-06_l1_infosys_bofa.md`)](#29-infosys-bank-of-america---l1-python-internals-async-architecture--coding-2026-10-06_l1_infosys_bofamd)
   - [30. IT Open Doors - L1 Screening & Project Discussion (`2026-10-08_l1_itopendoors.md`)](#30-it-open-doors---l1-screening--project-discussion-2026-10-08_l1_itopendoorsmd)
   - [31. Siprahub - L1 Machine Learning, Pandas & Vector Pipelines (`2026-10-08_l1_siprahub.md`)](#31-siprahub---l1-machine-learning-pandas--vector-pipelines-2026-10-08_l1_siprahubmd)
   - [32. NielsenIQ - L1 LRU Cache Coding, Multi-Agent Systems & Python (`2026-10-09_l1_nilseonIQ.md`)](#32-nielseniq---l1-lru-cache-coding-multi-agent-systems--python-2026-10-09_l1_nilseoniqmd)
   - [33. Skillmine / ICICI - L1 Django REST Architecture & DB Transactions (`2026-10-09_l1_skill_mine_icici.md`)](#33-skillmine--icici---l1-django-rest-architecture--db-transactions-2026-10-09_l1_skill_mine_icicimd)
   - [34. Siprahub - L2 System Architecture, Agentic AI & Resilience (`2026-10-12_l2_siprahub.md`)](#34-siprahub---l2-system-architecture-agentic-ai--resilience-2026-10-12_l2_siprahubmd)
   - [35. Infosys - L1 Python OOP Deep Dive, DSA & Coding (`2026-10-14-l1_infosys.md`)](#35-infosys---l1-python-oop-deep-dive-dsa--coding-2026-10-14-l1_infosysmd)
   - [36. Deloitte - L1 Cloud Run, GCP DevOps, Stream Processing & REST APIs (`2026-10-16_l1_deloitte.md`)](#36-deloitte---l1-cloud-run-gcp-devops-stream-processing--rest-apis-2026-10-16_l1_deloittemd)
   - [37. CGI - L1 Merge Intervals DSA, FastAPI Geospatial Route API & Testing (`2026-10-17_l1_cgi.md`)](#37-cgi---l1-merge-intervals-dsa-fastapi-geospatial-route-api--testing-2026-10-17_l1_cgimd)
   - [38. LatentBridge - L1 Cloud Migration, Large File Uploads & FastAPI Pagination (`2026-10-18_l1_latent_bridge.md`)](#38-latentbridge---l1-cloud-migration-large-file-uploads--fastapi-pagination-2026-10-18_l1_latent_bridgemd)
   - [39. Siprahub - HR Discussion Round (`2026-10-12_hr_siprahub.md`)](#39-siprahub---hr-discussion-round-2026-10-12_hr_siprahubmd)
   - [40. Siprahub - HR Onboarding & Induction (`2026-10-14_siprahub_hr_induction.md`)](#40-siprahub---hr-onboarding--induction-2026-10-14_siprahub_hr_inductionmd)
   - [41. Infosys - L2 Client Call Status (`2026-10-16_l2_infosys_client_not _joined.md`)](#41-infosys---l2-client-call-status-2026-10-16_l2_infosys_client_not-_joinedmd)
   - [42. Kale Logistics - L1 System Design, Concurrency & Engineering Management (`2026-10-19-l1_kale_logistics.md`)](#42-kale-logistics---l1-system-design-concurrency--engineering-management-2026-10-19-l1_kale_logisticsmd)
   - [43. NielsenIQ - L2 Multi-Agent Architecture, RAGAS, MCP Protocol & FastAPI (`2026-10-20_l2_nelsonIQ.md`)](#43-nielseniq---l2-multi-agent-architecture-ragas-mcp-protocol--fastapi-2026-10-20_l2_nelsoniqmd)
   - [44. Infosys - L2 Python Memory Internals, Production Incident & Regression (`2026-10-21-l2_infosys.md`)](#44-infosys---l2-python-memory-internals-production-incident--regression-2026-10-21-l2_infosysmd)
   - [45. Atos (Actus) - L1 GenAI, LangGraph Checkpoints & PII Guardrails (`2026-10-26_l1_atos.md`)](#45-atos-actus---l1-genai-langgraph-checkpoints--pii-guardrails-2026-10-26_l1_atosmd)
   - [46. Atos (Actus) - L2 Digital Transformation, GenAI Architecture & Security (`2026-10-29_l2_atos.md`)](#46-atos-actus---l2-digital-transformation-genai-architecture--security-2026-10-29_l2_atosmd)
   - [47. Infosys (BP) - L2 Flight Route Coding, Airline Chatbot System Design & Terraform (`2026-11-19_l2_infosys_bp.md`)](#47-infosys-bp---l2-flight-route-coding-airline-chatbot-system-design--terraform-2026-11-19_l2_infosys_bpmd)
   - [48. CMS - L1 Core Python, Memory Internals, SOLID, Design Patterns & SQL (`2026-12-11_l1_cms.md`)](#48-cms---l1-core-python-memory-internals-solid-design-patterns--sql-2026-12-11_l1_cmsmd)
   - [49. Roboyo - L1 High-Scale Python, GCP Compute, RBAC Isolation & Outage Triage (`2026-12-11_l1_roboyo.md`)](#49-roboyo---l1-high-scale-python-gcp-compute-rbac-isolation--outage-triage-2026-12-11_l1_roboyomd)
   - [50. Calsoft - L1 RAG Evaluation, Elasticsearch Phonetic Search, Lambda Concurrency & DSA (`2026-12-14_l1_calsoft.md`)](#50-calsoft---l1-rag-evaluation-elasticsearch-phonetic-search-lambda-concurrency--dsa-2026-12-14_l1_calsoftmd)

---

# 1. Categorized Questions by Topic

### Core Python & Language Internals
1. What is the difference between a `list` and a `tuple` in Python? Why is a tuple faster in memory allocation and execution speed (fixed buffer vs. over-allocated dynamic array)?
2. What are list comprehensions and what are their performance benefits over standard `for` loops with `.append()`?
3. What is the difference between shallow copy (`copy.copy()`) and deep copy (`copy.deepcopy()`) in Python? How do they behave when mutating outer objects versus nested mutable structures (e.g., nested lists/dictionaries)?
4. What are Lambda functions and in what scenarios should they be used or avoided?
5. What is Method Resolution Order (MRO) in Python, and how does the C3 Linearization algorithm resolve multiple inheritance from left to right?
6. What are decorators in Python and how do wrapper functions (`functools.wraps`) preserve function metadata?
7. How do you implement a parameterized decorator that accepts arguments using `*args` and `**kwargs`?
8. How do you implement a class-based decorator using `__init__` and `__call__`? In what scenarios is a class-based decorator preferred?
9. What are `*args` and `**kwargs` in Python? Explain their internal data structures (tuple and dictionary) and practical use cases.
10. What is the difference between an iterable, an iterator, and a generator in Python?
11. How do you create a custom generator using `yield` and `next()`? Why is it memory efficient for streaming large datasets?
12. Why doesn't a generator function using `yield` require `time.sleep()` when yielding items one by one?
13. What is the return type of a generator function when called?
14. What is a closure in Python? Can you demonstrate a closure with inner scope variable retention?
15. What is the role of `self` in Python class methods? Why must `self` be explicitly passed as the first parameter to instance methods? What does it represent at runtime?
16. Why do we define object-oriented classes instead of writing standalone functions? Explain encapsulation and state management.
17. What is the difference between class methods (`@classmethod`), static methods (`@staticmethod`), and instance methods? How are they invoked and can static methods access instance state?
18. What is the difference between Abstraction and Encapsulation in Python OOP? How do you create an abstract base class using `abc.ABC` and `@abstractmethod`?
19. What are dunder (magic) methods in Python? Explain common examples like `__init__`, `__str__`, `__repr__`, `__call__`, `__enter__`, `__exit__`, and `__len__`.
20. What is the purpose of `__slots__` in a Python class? How does it optimize memory by bypassing the default instance `__dict__`?
21. What is the Global Interpreter Lock (GIL) in CPython? Why was it implemented (reference counting), and what are its implications for CPU-bound vs. I/O-bound tasks?
22. What is the difference between Asynchronous programming (`asyncio`), Multithreading (`threading`), and Multiprocessing (`multiprocessing`) in Python? When should each be chosen?
23. How do you design a program to run across multiple CPU cores utilizing multiprocessing with one worker thread per process? How do you get the number of available CPU cores (`os.cpu_count()`)?
24. What are Python type hints (e.g., `def add(a: int, b: int) -> int:`)? Why use them if Python doesn't enforce static typing at runtime?
25. What is the role of a Context Manager in Python? How do you create custom context managers using `@contextmanager` or class-based `__enter__` and `__exit__`?
26. What is the difference between NumPy arrays and standard Python lists? Why is NumPy significantly faster (contiguous memory, C implementation, SIMD vectorization)?
27. How does Python handle exceptions? Explain the complete execution flow of `try`, `except`, `else`, and `finally`.
28. What is the difference between `BaseException` and `Exception` in Python? Why should user-defined exceptions inherit from `Exception` rather than `BaseException`?
29. How do you create and raise custom application exceptions (e.g., `InsufficientBalanceError(Exception)`)?
30. What is `collections.OrderedDict`? How does `popitem(last=False)` and `move_to_end()` enable the implementation of an LRU Cache?
31. How do you troubleshoot and identify memory leaks or high memory usage in a production Python service (using tools like `tracemalloc`, `objgraph`, or `memory_profiler`)?
32. How does Python allocate memory between the Stack and the Heap? What gets stored in the stack (variable names, frame references) versus the heap (object payloads, dynamic data)? What happens to memory pointers upon variable reassignment (`b = a`)?
33. How does Python's Generational Cyclic Garbage Collector work? Explain the role of reference counting and the three generation tiers (Generation 0, 1, 2) based on object survival thresholds.
34. Why does Python's Global Interpreter Lock (GIL) prevent true CPU parallelism in multithreading? What are the shared-memory risks (race conditions, deadlocks), and when should you choose multiprocessing or `asyncio` instead?
35. What are Lambda functions in Python and what are their syntax and scope limitations compared to standard `def` functions? Why should complex or multi-statement operations avoid lambdas?
36. How does a Python Dictionary work internally? How does hash table indexing, the `hash()` function, and open addressing collision resolution ensure average $O(1)$ lookup, insertion, and deletion complexity?
37. How do you implement Internationalization (i18n) and Localization in a Python web service for static error messages (using `gettext`/locale) and dynamic content translation based on user locale or IP headers?
38. What is a cyclic reference in Python? Explain how two objects can cross-reference each other, why reference counting alone cannot reclaim them, and how Python's cyclic garbage collector resolves them.
39. What are metaclasses in Python (`type`, `__new__`, `__init__`), and in what scenarios should they be used to customize class creation?
40. What is the exact difference between `__str__` and `__repr__` (and related dunder methods like `__len__` and `__contains__`)?
41. Explain all five SOLID design principles (Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, Dependency Inversion) with concrete Python backend examples.
42. Explain the Singleton, Factory, and Repository design patterns. How does the Repository pattern decouple business logic from database access?
43. How do you extend an existing function's behavior without modifying its source code (decorators), and how do you isolate file or database resource cleanup from the rest of a function (`with` context manager)?

### FastAPI, Django, Flask & Backend Frameworks
1. What are the key architectural differences between Flask, Django, and FastAPI?
2. Why choose FastAPI over Django or Flask for high-performance REST API microservices?
3. What architectural and structural steps are required when migrating a legacy Flask application to FastAPI (e.g., converting Blueprints to `APIRouter`, replacing manual validation with Pydantic, moving from WSGI to ASGI with Uvicorn)?
4. How do you use `async` and `await` in FastAPI to optimize I/O-bound operations like database queries and third-party API calls?
5. Which async database drivers (e.g., `asyncpg`, `motor`) and HTTP clients (`httpx.AsyncClient`) integrate with FastAPI, and how do they prevent event loop blocking?
6. How do you manage database sessions and transactions in an async FastAPI service using Dependency Injection (`Depends`)?
7. How does FastAPI Dependency Injection work? Provide a real-world example injecting database connections or authenticated user tokens.
8. What is the complete request-response lifecycle in Django REST Framework (DRF) from incoming HTTP request, middleware, URL routing, viewsets/views, permissions, serializers, ORM models, to JSON rendering?
9. In Django REST Framework, where should audit fields like `created_by` or `updated_by` be set? Compare implementing this in ViewSet (`perform_create`), Serializer (`create`), or Model (`save`) with pros and cons.
10. How does Django ORM manage database transactions? What does `transaction.on_commit()` do, and why is it critical when dispatching Celery tasks or external webhooks?
11. How do you handle transaction rollbacks and nested transactions using Django's `transaction.atomic()` and savepoints?
12. How do you identify, profile, and fix the $N+1$ query problem in Django ORM / SQLAlchemy using `select_related()` and `prefetch_related()`?
13. How would you write an ORM query to retrieve the $N$-th highest employee salary in Django ORM and SQLAlchemy?
14. How do you implement custom middleware in Django and FastAPI (e.g., request latency timing, rate-limiting, audit logging)?
15. What are the differences between HTTP methods: GET, POST, PUT, PATCH, DELETE, OPTIONS, and the newly proposed QUERY method (RFC 9110 / draft safe method with body)?
16. What is the difference between Path parameters, Query parameters, Request Body payloads, and HTTP Headers in REST APIs?
17. How do you design and structure a paginated REST API endpoint (`page`, `page_size`), calculate offset (`offset = (page - 1) * page_size`), and return pagination metadata (`total_pages`, `current_page`, `items`)?
18. How do you securely handle large file uploads (e.g., 50MB–1GB) to cloud storage (S3/GCS/Azure Blob) in Django/FastAPI without hitting web server memory or gateway timeout limits (Pre-signed URLs vs. multipart chunk streaming)?
19. How do you handle long-running, streaming LLM responses in FastAPI endpoints using Server-Sent Events (SSE) or `StreamingResponse` with `httpx.AsyncClient`?
20. How do you configure Cross-Origin Resource Sharing (CORS) in FastAPI to securely communicate with a React or mobile frontend?
21. How do you secure REST APIs using JWT (Access & Refresh tokens) and OAuth Role-Based Access Control (RBAC)?
22. How do you handle JWT session expiration, token rotation, and refresh token revocation?
23. If an access token is compromised or copied to an unauthorized device, what security measures mitigate impersonation (device fingerprinting, IP binding, short TTLs, token blacklisting)?
24. How do you write automated tests for FastAPI endpoints using `pytest` and `httpx.AsyncClient` / `TestClient`?
25. How do you implement robust request payload validation and response filtering in FastAPI using Pydantic schemas, field constraints (e.g., `Field(gt=..., le=...)`), and custom validators?
26. When streaming responses (such as real-time LLM token output), why is Server-Sent Events (SSE) or HTTP chunked streaming preferred over WebSockets? What are the architectural differences between full-duplex bidirectional WebSockets and simplex unidirectional SSE?
27. How does Django's async support (Django 3+ ASGI/Uvicorn configuration) compare to FastAPI's native async architecture, and when should you choose each?
28. What criteria do you inspect during Python backend code reviews (PEP 8 readability, test coverage, performance, security), and how do you enforce linting (`ruff`) and dependency safety via Git hooks and CI/CD?
29. **API Latency Triage Scenario:** An API endpoint that previously returned in under 1 second now takes 30–40 seconds. How do you systematically diagnose and optimize it across logs, SQL queries/N+1/pooling, async external calls, and Redis caching?

### Generative AI, RAG, Agentic AI & LLMs
1. What is the foundational difference between Artificial Intelligence (AI), Machine Learning (ML), and Deep Learning (DL)?
2. What are the primary branches of Machine Learning: Supervised, Unsupervised, and Reinforcement Learning?
3. What is overfitting and underfitting in ML models, and how do you achieve optimal bias-variance trade-off?
4. What is the difference between precision and recall? What are context precision and context recall in RAG systems?
5. What is the difference between classification and regression algorithms?
6. What are text embeddings and vector representations in Natural Language Processing (NLP)?
7. What is the Transformer architecture, and how does the self-attention mechanism process token relationships?
8. What is Retrieval-Augmented Generation (RAG) and why is it preferred over fine-tuning Small/Large Language Models for dynamic domain knowledge?
9. Walk through the complete end-to-end RAG architecture flow: Document Ingestion → Parsing/OCR → Chunking → Embedding → Vector Indexing → Retrieval → Re-ranking → Prompt Augmentation → LLM Generation → Guardrails.
10. What is semantic chunking, and how does it prevent loss of context compared to fixed-size sliding-window chunking?
11. How do you determine the optimal chunk size and chunk overlap for a heterogeneous document corpus (PDFs, tables, FAQs)?
12. What vector indexing strategies exist (e.g., Flat, IVF, HNSW)? How does Hierarchical Navigable Small World (HNSW) work internally?
13. Which vector indexing strategy would you choose for low-latency semantic search over 50–100 million embeddings?
14. What is Hybrid Search? How does it mathematically and conceptually combine BM25 keyword search with HNSW dense vector search?
15. What is the purpose of Re-Ranking in RAG? Compare Cross-Encoder models with using an LLM as a zero-shot re-ranker in terms of accuracy and latency trade-offs.
16. How do you implement multi-tenant data isolation in a shared vector database with 50 million users (metadata filtering vs. partitioned namespaces vs. separate collections)?
17. How do you evaluate RAG pipeline performance using frameworks like RAGAS and LangSmith? What are Groundedness, Faithfulness, Context Relevance, and Answer Relevance?
18. What causes hallucination in LLMs, and what specific engineering techniques mitigate hallucination in production RAG systems (grounded prompting, temperature tuning, citation enforcement, guardrail validation)?
19. What is the role of the temperature parameter in LLMs? How does it adjust the softmax probability distribution?
20. Why did LangChain alone become difficult in production agent workflows, and what architectural capabilities does LangGraph introduce (cycles, state persistence, checkpointing, human-in-the-loop)?
21. What is conversation memory and context window management in multi-turn chatbot systems?
22. How do you build an OCR and extraction pipeline for scanned, handwritten documents in regional languages (e.g., Telugu, Tamil) before translation and vector indexing?
23. What is tool calling (function calling) in LLMs, and what is the Model Context Protocol (MCP)?
24. How do you design autonomous multi-agent architectures (Supervisor-Worker patterns, specialized sub-agents)?
25. How do you evaluate and select between foundational LLMs (e.g., Gemini 1.5/2.5 Flash, GPT-4o, Claude 3.5 Sonnet) based on latency, token pricing, reasoning quality, and context window size?
26. What is the Model Context Protocol (MCP)? Explain the roles of the MCP Host, MCP Client, and MCP Server. Why does MCP communicate via JSON-RPC rather than traditional REST APIs?
27. Compare LangChain, LangGraph, and LangSmith: When should each framework be adopted? What capabilities does LangGraph provide for cyclic agent loops, state persistence via checkpoints, and human-in-the-loop approvals that LangChain lacks?
28. What are the key evaluation metrics in RAGAS (Retrieval Augmented Generation Assessment)? Explain Faithfulness, Answer Relevancy, Context Precision, and Context Recall, and how LLM-as-a-judge computes these scores.
29. What is Parent-Child Chunking in RAG pipelines? How does it resolve the trade-off between small embedding chunks (high-precision vector retrieval) and large context windows (comprehensive context passed to the LLM)?
30. In a multi-agent RAG system, what are the architectural trade-offs between deploying separate specialized agents (one for dense semantic vector search and one for sparse BM25 keyword search) versus a unified hybrid search agent?
31. How do you handle OCR extraction and translation for complex regional, handwritten documents (e.g., Telugu, Tamil) to prevent semantic context drift and terminology loss before vector indexing?
32. How do you resolve knowledge conflicts in RAG systems when multiple retrieved documents or government orders contain contradictory policies (metadata timestamp filtering, latest publication precedence)?
33. What distinguishes standard GenAI/RAG from Agentic AI, and how do you structure Supervisor, Sub-graph, and Deep Agent architectures in LangGraph?
34. What is a checkpoint in LangGraph? Why persist conversation state in PostgreSQL instead of Redis for dropped or long-running sessions?
35. How do you optimize LLM token and inference costs (concise prompts, model routing to smaller models, Redis/semantic caching) and prevent hallucination caused by context window overflow (conversation summarization/compression)?
36. **PII Masking Verification:** If system instructions still transmit the user's input to the LLM, how do you mask and verify that sensitive PII (names, mobile numbers, bank details) never reaches the LLM?
37. How do you combine offline dataset evaluation (LangSmith), online quality evaluation (RAGAS, LLM-as-a-Judge), and bounded retry loops (`recursion_limit`) in production agent workflows?
38. When would you choose a managed/native agent SDK or platform (e.g., Google ADK, Gemini Enterprise, AWS Bedrock) over custom LangChain/LangGraph orchestration?
39. **Airline Chatbot System Design Scenario:** What non-functional requirements (latency, peak disruption scalability, accuracy, availability, PII security, persistent sessions) apply to a customer-facing airline chatbot backed by SQL, APIs, and policy PDFs, and how do you diagnose slow chatbot responses end-to-end?

### Database, Storage, Data Engineering & SQL
1. How do you design an optimal MongoDB schema? What rules determine whether to embed related data or create referenced collections?
2. What MongoDB indexing techniques optimize queries, and how do you analyze execution plans using `.explain("executionStats")`?
3. How do you manage database connection pooling in high-concurrency microservices?
4. **Database Performance Scenario:** PostgreSQL response time degraded from 100ms to 2–3 seconds on a 500GB database under high traffic. How do you investigate (`EXPLAIN ANALYZE`, index bloat, vacuuming, connection pool exhaustion) and optimize it?
5. **Disaster Recovery (DR) Scenario:** A primary production database in US Central suffers a catastrophic failure. RTO = 15 minutes, RPO = 15 minutes. How do you architect a multi-region active-passive or active-active cloud database setup?
6. How does Regional High Availability with automated failover work in cloud databases (e.g., GCP Cloud SQL, AWS RDS Multi-AZ)?
7. How do you process a 10GB to 100GB CSV or log file in Python line-by-line without exceeding system memory limits using generators and chunking?
8. In Pandas, how do you handle missing values (`isna()`, `fillna()`, `dropna()`), duplicate records (`drop_duplicates()`), and distinguish `.loc` from `.iloc`?
9. **Pandas Data Analysis Scenario:** Given a transaction dataset, how do you convert date strings to datetime objects, extract months, group by `['customer_id', 'name', 'month']`, sum spending, and sort by top spenders?
10. What are SQL Window Functions? Explain `ROW_NUMBER()`, `RANK()`, and `DENSE_RANK()`.
11. What is the difference between `RANK()` and `DENSE_RANK()`? How do they handle ties in ranking?
12. **SQL Query Task:** Write an ANSI SQL query to retrieve the 3rd highest employee salary using `DENSE_RANK()`:
    ```sql
    WITH RankedSalaries AS (
        SELECT id, name, salary, DENSE_RANK() OVER (ORDER BY salary DESC) as rnk
        FROM employees
    )
    SELECT id, name, salary FROM RankedSalaries WHERE rnk = 3;
    ```
13. **SQL Query Task:** Given a table with only one column `id`, write a SQL query to return only the duplicate IDs:
    ```sql
    SELECT id FROM records GROUP BY id HAVING COUNT(*) > 1;
    ```
14. How does Elasticsearch provide full-text search? Explain inverted indexes, tokenization, fuzzy matching, and BM25 scoring.
15. Explain the ACID properties (Atomicity, Consistency, Isolation, Durability) of relational databases and how NoSQL databases (MongoDB, Firestore) trade off consistency.
16. What types of SQL indexes exist (primary/clustered, unique, B-tree, hash), and what steps do you follow to optimize slow SQL queries (`EXPLAIN`, joins, avoiding `SELECT *`, pagination)?
17. What is an Outer Join (Left, Right, Full), and how does a Temporary Table differ from a Common Table Expression (CTE)?
18. What is the difference between a Stored Procedure and a SQL Function, how do SQL transactions (`BEGIN`, `COMMIT`, `ROLLBACK`) work, and what is the difference between a Primary Key and a Unique Key (including `NULL` handling)?
19. In Elasticsearch, how do character/n-gram tokenization and **phonetic tokens** enable fuzzy matching for misspelled names (e.g., `"Sumit"` vs. `"Sumet"`)?
20. **Large Policy Document Retrieval:** How do you structure vector collections, metadata filtering, and top-K re-ranking so queries over 100+ page policy documents do not lose essential context?

### DevOps, Cloud (GCP/AWS/Azure), Docker & Kubernetes
1. What is the architectural difference between Docker containers and Virtual Machines?
2. What specific problems does Kubernetes solve in containerized microservices orchestration?
3. What is the difference between a Pod, a ReplicaSet, and a Deployment in Kubernetes? Is deploying a standalone Pod sufficient for production?
4. Explain Kubernetes Service networking: ClusterIP vs. NodePort vs. LoadBalancer. Where should an external ingress or load balancer route traffic?
5. What is the exact difference between a Liveness Probe and a Readiness Probe in Kubernetes? What action does kubelet take when each probe fails?
6. What is the difference between a ConfigMap and a Secret in Kubernetes? How are they mounted into pods?
7. How do you configure sidecar containers in a Kubernetes pod manifest for logging or proxying? Why do containers in the same pod share network and volume namespaces?
8. **Container Security Scenario:** A FastAPI Docker container runs as `root` locally, but fails to start in OpenShift or hardened Kubernetes clusters because root execution is forbidden. How do you troubleshoot and fix the `Dockerfile` (non-root UID, `USER 1001`, custom writable directories)?
9. What production guidelines do you follow when writing Dockerfiles (slim/distroless base images, `.dockerignore`, non-root users, multi-stage builds, layer caching)?
10. **Build Troubleshooting:** During `docker build`, `pip install` fails due to corporate firewall/SSL restrictions or private repository authentication. How do you troubleshoot and configure `pip.conf` with internal Nexus/Artifactory index URLs and credentials?
11. How do you securely authenticate CI/CD pipeline service accounts with container registries (GCP Artifact Registry, AWS ECR, Sonatype Nexus)?
12. What is the difference between Continuous Integration (CI) and Continuous Deployment (CD)? What tasks belong strictly to CI versus CD?
13. At what stages (PR creation, merge, post-merge deployment) do you enforce code linting (Ruff/Flake8), unit testing (Pytest), and vulnerability scanning (SonarQube, Trivy)?
14. How do you configure Git pre-commit hooks to prevent developers from committing unformatted code or hardcoded credentials?
15. What is the functional difference between Prometheus and Grafana? How do they work together to collect metrics, build dashboards, and trigger alerts?
16. How do you manage cloud infrastructure provisioning using Terraform (IaC) across multiple environments (Dev, QA, Prod)?
17. What are the key differences between AWS Lambda and AWS Glue for ETL data pipelines? Which AWS services run Docker container workloads (ECS, EKS, App Runner, Lambda)?
18. Where are sensitive database credentials and API keys stored in GCP (Secret Manager, KMS) and AWS (Secrets Manager, SSM Parameter Store)?
19. **Zero-Downtime Migration:** How do you execute a cloud migration of an application and database from on-premise or AWS to Azure/GCP with near-zero downtime (read-replicas, live sync, DNS switch)?
20. In enterprise production deployments, how is change management governed (Change Requests (CR), rollback plans, senior manager human sign-offs)?
21. **Production Incident & Data Loss Scenario:** Critical production database records were accidentally deleted, and developers do not have direct production write access. How do you coordinate with production support, verify database backup snapshots, and perform Point-in-Time Recovery (PITR)?
22. **Zero-Downtime Blue/Green Deployments:** How do Blue/Green deployments and canary release flags enable instant, zero-downtime rollbacks when a critical bug or regression occurs in production? Why are uncontrolled production rollbacks restricted in enterprise change governance?
23. **Production Alerting & Incident Triage:** How do you set up Prometheus and Grafana alerting for pod restart crashes, high CPU/memory consumption, and latency spikes? How do you distinguish between application query bottlenecks and upstream rate limits (e.g., HTTP 429 Too Many Requests)?
24. **Regression Testing & Patch Governance:** What documentation and testing artifacts (root cause analysis, line-level code diffs, positive/negative Pytest test suites, input-output specifications) are required before deploying a bug patch from Dev/UAT to Production?
25. Compare GCP Compute Engine VMs, App Engine, Cloud Run, and GKE for deploying Python FastAPI applications—what operational and scaling trade-offs determine which to use?
26. **Confidential Document Isolation (RBAC on GCP):** In an organization with Associate and Manager user groups, how do you isolate Manager-only confidential documents using GCP IAM roles/groups, GCS bucket permissions, and FastAPI middleware checks?
27. When should you use cloud-native secret managers (GCP Secret Manager) versus Kubernetes `Secret` and `ConfigMap` objects?
28. How do you organize a Terraform codebase across reusable modules (`/modules/network`, `/modules/compute`) and multiple environments (`/environments/dev`, `stage`, `prod` with `tfvars`), and protect against concurrent edits with remote state locking?
29. **Production Outage Triage:** When a sudden production outage occurs, how do you prioritize immediate rollback before investigating logs, pod health, and Prometheus/Grafana dashboards?

### System Design, Microservices, Concurrency & Performance Architecture
1. What are microservices and how do they differ from monolithic architectures? What are the latency, network, and operational trade-offs?
2. **System Design Scenario (50K Users):** Design a scalable web application backend for 50,000 users with AI capabilities. Would you choose microservices or a modular monolith? What framework, database, and messaging queue would you choose?
3. How do microservices communicate asynchronously? Compare Apache Kafka, RabbitMQ, GCP Pub/Sub, and AWS SQS.
4. Why choose Apache Kafka over managed cloud queues (Pub/Sub or SQS)? Explain Kafka's zero-copy architecture, disk persistence, and partition scalability.
5. **Distributed Bottleneck Scenario:** In a distributed Python queue worker architecture, 30% of system overhead is consumed by data serialization/deserialization. How do you optimize payload transfer (passing storage URIs instead of heavy objects, binary formats like Protobuf/Avro, compression)?
6. **Concurrent Microservices Aggregation:** A dashboard needs to fetch data from 3 separate internal microservices (embedding, database, external API) in a single request. How do you execute them concurrently in Python using `asyncio.gather()`? What if one service fails (`return_exceptions=True`, fallbacks)?
7. How does the Circuit Breaker pattern protect microservices from cascading failures when a downstream dependency is slow or unavailable?
8. **Real-Time Streaming Scenario:** How do you architect an end-to-end event streaming pipeline (sub-2-second latency) using camera edge feeds, WebSockets, Kafka, and deep learning computer vision inference models?
9. **High Concurrency Scenario:** An API service receives 1,000 requests per second. How do you architect FastAPI, connection pools, ASGI workers (Uvicorn/Gunicorn), and Horizontal Pod Autoscaling (HPA) to prevent request drops?
10. **Concurrency Throttling:** How do you limit outbound third-party API calls to exactly 100 concurrent requests in Python using `asyncio.Semaphore`?
11. **Asynchronous Background Processing:** Design an asynchronous job processing system: client submits a job → receives a `job_id` → queries job status. Architect this using FastAPI, Redis for status tracking, and Celery / AWS SQS for worker execution.
12. **Audit Logging & Regulatory Compliance:** In a microservices architecture, how do you handle auditing and regulatory compliance (e.g., GDPR PII masking) centrally without modifying every individual microservice (decoupled Kafka event logging, shared middleware)?
13. When should you choose SQLAlchemy ORM versus raw SQL queries in an enterprise application?
14. **High-Concurrency Slot Booking Scenario (Preventing Overbooking):** Design a backend system where 10,000 concurrent users attempt to book 1 of 100 available cargo slots (e.g., airport or port entry gate). How do you architect Redis atomic locks (`SETNX`), SQS/PubSub queues, and database transactions to prevent race conditions and overbooking?
15. **Temporary Slot Locking & Expiry (TTL Reservation):** When a user or truck driver reserves a slot, how do you manage temporary reservation state (holding the slot for 2 minutes to complete payment/check-in) and ensure the slot is automatically released if the transaction times out or fails?
16. **Edge & Offline Gate Resiliency:** How do you design a physical gate entry system that continues functioning or gracefully handles offline scenarios when edge network connectivity to the central cloud is temporarily severed?
17. **10x Load Scaling Scenario (100K → 1M Users):** How do you scale a Python backend service from 100,000 to 1,000,000 concurrent users (Kubernetes HPA on CPU/memory/RPS, async non-blocking APIs, DB connection pooling, Redis read caching, JMeter load testing)?
18. **API Gateway, Rate Limiting & DDoS Protection:** What is the role of an API Gateway in microservices, how is rate limiting implemented, and how does it mitigate flooding and DDoS attacks?
19. **AWS Lambda 5-Second Timeout Scenario:** An API on AWS Lambda has a 5-second timeout and sequentially calls 5 third-party APIs taking 2 seconds each (10s total). How do you reduce end-to-end latency below 5 seconds using `asyncio` + `httpx.AsyncClient`, DB pooling, and Redis caching?
20. **Parallel CPU-Bound Image Processing:** Five images take 5 seconds each sequentially (25s total). Why use `multiprocessing` instead of `threading` to parallelize them across CPU cores?
21. **End-to-End Chatbot Authentication:** How do you design authentication (OAuth2/OIDC SSO, Phone OTP, AWS Cognito/IdP, short-lived JWT access + long-lived refresh tokens) for personalized chatbot queries like *"find my boarding pass"*?
22. **Redis Production Use Cases:** In which backend scenarios should Redis be implemented (read caching, session state, rate limiting, lightweight Pub/Sub)?

### Algorithms, Data Structures & Coding Challenges
1. **Merge Intervals (LeetCode 56):** Given an array of intervals `[[1, 3], [2, 6], [8, 10], [15, 18]]`, merge overlapping intervals to produce `[[1, 6], [8, 10], [15, 18]]`. Explain sorting by start time, $O(N \log N)$ complexity, and streaming variations.
2. **LRU Cache Implementation (LeetCode 146):** Implement a Least Recently Used (LRU) Cache with $O(1)$ `get(key)` and `put(key, value)` operations using `collections.OrderedDict` (`move_to_end` and `popitem(last=False)`).
3. **Kahn's Algorithm for Topological Sort:** Given a Directed Acyclic Graph (DAG) representing task dependencies, implement dependency resolution using in-degree calculation and detect cycles.
4. **Highway Toll Booth Complete Journeys Log Analysis:** Parse highway toll booth log entries (`timestamp, license_plate, location, booth_type`), track vehicles moving through `ENTRY` → optional `MAINROAD` → `EXIT`, and count total completed journeys.
5. **3Sum Problem (LeetCode 15):** Given an integer array `nums`, find all unique triplets `[nums[i], nums[j], nums[k]]` that sum to 0. Discuss brute-force $O(N^3)$ vs. sorted two-pointer $O(N^2)$ solution.
6. **Group Anagrams (LeetCode 49):** Given an array of strings, group anagrams together using character frequency counts or sorted string keys in a hash map ($O(N \cdot K \log K)$).
7. **Dictionary Flattening:** Write a recursive function to flatten a deeply nested dictionary into dot/underscore notation (e.g., `{'a': {'b': {'c': 1}}}` → `{'a_b_c': 1}`).
8. **Target Sum Pairs:** Find all pairs in an integer array that sum to a target value in $O(N)$ time using a hash set.
9. **Reverse String Recursively:** Write a recursive function to reverse a string in Python without slicing and analyze its $O(N)$ time and space complexity.
10. **Palindrome Check without Slicing:** Determine if a string is a palindrome using a two-pointer approach ($O(N)$ time, $O(1)$ space) without using `[::-1]`.
11. **Fibonacci Sequence:** Generate the Fibonacci series up to $N = 100$ using iteration or memoization.
12. **Array Manipulation & Frequency Counting:** Given a list with duplicates and nested elements, extract unique elements in order and return occurrence counts using a dictionary.
13. **List Intersection & Union:** Efficiently find common and unique elements between two lists using Python sets ($O(N + M)$).
14. **Custom Generator:** Implement a Python generator function yielding numbers from 1 to 50 using `yield`.
15. **Custom Greeting Modifier Decorator:** Write a decorator that wraps a greeting function returning `"Hello Jayesh"` and modifies the return value to `"Bye Jayesh"`.
16. **Execution Timing Decorator:** Implement a decorator measuring and printing function execution time in seconds using `time.perf_counter()`.
17. **Retry Decorator with Exponential Backoff:** Implement a configurable decorator that retries a function up to $X$ times with exponential backoff delay upon encountering specified exceptions.
18. **Async Worker with Queue & DLQ:** Implement an asynchronous worker consuming tasks from a queue, retrying failures up to 3 times with a 1-second delay, and moving permanently failed tasks to a Dead-Letter Queue (DLQ).
19. **Async Concurrency Limiter with Semaphore:** Write an asynchronous function utilizing `asyncio.Semaphore(100)` to throttle outgoing HTTP requests to a maximum of 100 concurrent requests.
20. **FastAPI Paginated Orders Endpoint:** Build a complete FastAPI route with Pydantic schemas (`OrderOut`, `PaginatedOrders`), accepting `page` and `page_size`, calculating SQL offset, and querying the database.
21. **FastAPI Geospatial Distance API:** Implement a FastAPI endpoint accepting geographic coordinates (`start`, `end`), calculating route distance, with automated `pytest` test cases.
22. **Pandas Monthly Spending Aggregation:** Given a transaction CSV, parse dates, group by `['customer_id', 'name', 'month']`, sum monthly expenditures, and sort by top spenders.
23. **Flight Route Optimization (Direct & Indirect Graph Traversal):** Implement a `FlightData` class (`__str__`, `show_routes(origin, destination)`) that returns direct and multi-leg indirect routes (layovers via BFS/DFS with visited tracking) sorted in ascending order of total price, printing `"No routes found"` when empty.
24. **Binary Search & Logarithmic Complexity Analysis:** Analyze time and space complexity of multiplicative loops (`i *= 2` → $O(\log n)$, `i *= 5` → $O(\log_5 n)$, space $O(1)$) and implement binary search on a sorted array returning the target index.
25. **Move Zeros In-Place (LeetCode 283):** Given a list of integers, move all zeros to the end **in-place** using only scalar variables (no new list, tuple, or dictionary) in $O(N)$ time and $O(1)$ space.

### Engineering Management, Agile & Behavioral Leadership
1. What is your leadership philosophy when leading a team of 10–12 software engineers?
2. How do you nurture junior developers into technical ownership, delegate responsibilities, and conduct constructive code reviews?
3. How do you handle product managers or clients changing requirements midway through an active sprint?
4. How do you handle client demands for an immediate hotfix when the engineering team requires time for root-cause analysis (RCA)?
5. How do you prioritize urgent production bugs (P1/P2 incidents) against planned sprint deliverables?
6. How do you approach cloud infrastructure cost optimization and budget management without degrading performance?
7. How do you manage cross-functional communication and Service Level Agreements (SLAs) with non-technical stakeholders (HR, Operations, Marketing)?
8. How do you report team velocity, delivery milestones, and engineering KPIs to executive leadership (CEOs, VPs)?
9. Describe an instance where you challenged an initial stakeholder requirement and proposed a superior technical architecture.
10. Career Motivation & Transition: With 8.5 years of experience across 4 companies, what factors drive your job transitions, and how do you define career growth?
11. What specific expectations and environment do you look for when evaluating a new organization?
12. **Sprint Timeline Negotiation:** The product team or client demands delivery within 1 week, but the engineering team estimates 3 weeks. How do you negotiate a realistic 2-week delivery timeline through feature descope, daily milestone tracking, and risk mitigation?
13. **Technical Disagreement & Architectural Consensus:** How do you handle situations where team members or stakeholders advocate for a technical approach you disagree with? Provide an example of how you evaluate and present comparative trade-offs to reach technical alignment.
14. **Career Transitions & Role Motivation:** Why transition to a logistics and supply-chain tech company (Kale / CARRI Logistics)? How do you assess learning curve, system complexity, and business impact when evaluating career opportunities?
15. **Hybrid IC + Team Lead Role:** How do you balance hands-on Individual Contributor development (80% IC) with leading a 7–8 engineer team (20% lead) without dedicated non-coding management hours?
16. **Enforcing Team-Wide Engineering Standards:** How do you maintain consistent code quality, naming/folder conventions, and dependency hygiene across a 7–10 person engineering team (standards docs, Git hooks, CI/CD gates, code reviews)?
17. **AI Coding Assistants in Engineering Workflows:** How and when do you use AI coding assistants (GitHub Copilot, Cursor) for scratch scaffolding, POCs, and debugging versus core system design?

---

# 2. Questions Grouped by Company & Interview Session

### 1. Persistent Systems - Python FastAPI ([2026-08-01_l1_persistent_fastapi.md](file:///c:/Users/Dell/Documents/Jayesh/learning/interview/2026-08-01_l1_persistent_fastapi.md))
**Interviewer:** Avya | **Role:** Python FastAPI Web Framework Developer

1. Please introduce yourself and your technical background.
2. Could you explain how you use `async` and `await` in FastAPI to improve the performance of a web service?
3. Can you provide a brief example of a FastAPI endpoint using `async def` and explain why it is superior to a synchronous approach for I/O operations?
4. Can you specify which async database drivers (`asyncpg`, `motor`) or HTTP clients (`httpx`) you have used with FastAPI and how they integrate with async endpoints?
5. How do you handle database transactions and session management in an async FastAPI application using these async drivers?
6. Can you explain your approach to designing an efficient MongoDB schema for a web application? What factors do you consider to optimize performance (embedding vs. referencing)?
7. Can you describe specific indexing strategies in MongoDB you have implemented to speed up queries, and how do you decide which indexes to create?
8. Could you explain how you monitor and analyze query performance in MongoDB using `.explain()` and the MongoDB Profiler?
9. How do you design your FastAPI endpoints to meet the data needs of a React JS frontend, ensuring smooth and efficient data flow without extraneous payload?
10. How do you configure CORS in FastAPI to ensure your React frontend can securely access these APIs?
11. Can you describe your experience with containerizing FastAPI applications using Docker? How do you ensure the images are optimized for production?
12. Can you explain how you handle multi-stage builds or layer caching in Docker to further optimize FastAPI application images?
13. Can you describe how you set up a CI/CD pipeline (using GitHub Actions or Azure DevOps) to automate your FastAPI application deployments?
14. How do you approach writing automated tests for your FastAPI applications using Pytest, and what strategies do you use for logging and monitoring in production?
15. How do you integrate application logs with monitoring tools like Grafana to visualize and alert on application health metrics?
16. **Live Coding Task:** Task Scheduling System — Implement a function `resolve_dependencies` for task dependencies represented as a Directed Acyclic Graph (DAG) using Topological Sort (Kahn's Algorithm).
17. In Kahn's algorithm, what happens if the in-degree array/dictionary is initialized but never updated during graph construction, and how does it affect dependency resolution?

---

### 2. Expleo Group - L1 Full Stack & Cloud ([2026-09-03_l1_expleo.md](file:///c:/Users/Dell/Documents/Jayesh/learning/interview/2026-09-03_l1_expleo.md))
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

### 3. HSBC - L3 Technical & Microservices ([2026-09-04_l3_hsbc.md](file:///c:/Users/Dell/Documents/Jayesh/learning/interview/2026-09-04_l3_hsbc.md))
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
19. What is CI/CD? What is the difference between Continuous Integration and Continuous Deployment?
20. Are code-level unit testing, linting, and regression testing part of CI or CD?

---

### 4. InfoBeans - L1 Core Python ([2026-09-09_l1_infobeans.md](file:///c:/Users/Dell/Documents/Jayesh/learning/interview/2026-09-09_l1_infobeans.md))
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

### 5. Programming.com - GenAI Lead ([2026-08-10_l1_programming-com_genai.md](file:///c:/Users/Dell/Documents/Jayesh/learning/interview/2026-08-10_l1_programming-com_genai.md))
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

### 6. HSBC - Python Full Stack ([2026-08-12_l1_hsbc_python-full-stack.md](file:///c:/Users/Dell/Documents/Jayesh/learning/interview/2026-08-12_l1_hsbc_python-full-stack.md))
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

### 7. Accion Labs - L1 Full Stack ([2026-08-14_l1_accion-labs.md](file:///c:/Users/Dell/Documents/Jayesh/learning/interview/2026-08-14_l1_accion-labs.md))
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

### 8. Altimetrik - L1 Python & DSA ([2026-08-14_l1_altimetrik.md](file:///c:/Users/Dell/Documents/Jayesh/learning/interview/2026-08-14_l1_altimetrik.md))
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

### 9. Accion Labs - L2 Backend & Cloud ([2026-08-19_l2_accion-labs.md](file:///c:/Users/Dell/Documents/Jayesh/learning/interview/2026-08-19_l2_accion-labs.md))
**Interviewer:** Senior Architect | **Role:** Python Lead & GCP Cloud Architect | **Analysis:** [2026-08-19_l2_accion-labs_analysis.md](file:///c:/Users/Dell/Documents/Jayesh/learning/interview/2026-08-19_l2_accion-labs_analysis.md)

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

### 10. Infocusp / InfoBeans - L1 Senior Backend ([2026-08-19_l1_infocusp.md](file:///c:/Users/Dell/Documents/Jayesh/learning/interview/2026-08-19_l1_infocusp.md))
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

### 11. UXL / Aswini Bajaj - Engineering Manager ([2026-08-19_l1_uxl_aswini-bajaj.md](file:///c:/Users/Dell/Documents/Jayesh/learning/interview/2026-08-19_l1_uxl_aswini-bajaj.md))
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

### 12. Infocusp - L2 Kubernetes & Core Python ([2026-08-20_l2_infocusp.md](file:///c:/Users/Dell/Documents/Jayesh/learning/interview/2026-08-20_l2_infocusp.md))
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

### 13. Morningstar - Senior Backend & AI ([2026-08-26_l1_morningstar.md](file:///c:/Users/Dell/Documents/Jayesh/learning/interview/2026-08-26_l1_morningstar.md))
**Interviewers:** Preetam & Siddhesh | **Role:** Senior Backend & AI Engineer

1. Quick introduction focusing on project work.
2. Can you explain vector indexing techniques in RAG (HNSW, Semantic, Hybrid)?
3. How does HNSW (Hierarchical Navigable Small World) indexing work internally?
4. Which vector indexing technique would you choose for semantic search over 100 million embeddings?
5. What is hallucination in LLMs and how do you resolve it?
6. **Security Scenario (Impersonation):** If a user logs into a Django REST endpoint, receives a JWT access token, and passes that token to another user/device, how do you prevent token theft/impersonation? (Token expiration, IP/Fingerprint binding, CSRF, rate limiting).

---

### 14. HSBC - AI Engineer L3 ([2026-08-05_l3_hsbc_ai.md](file:///c:/Users/Dell/Documents/Jayesh/learning/interview/2026-08-05_l3_hsbc_ai.md))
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

### 15. Infosys HSBC - DevOps & Python Infra L3 ([2026-08-04_l3_infosys-hsbc_devops.md](file:///c:/Users/Dell/Documents/Jayesh/learning/interview/2026-08-04_l3_infosys-hsbc_devops.md))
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

---

### 16. Infosys HSBC - Coding Assessment: Toll Booth Log Analysis ([01_08_26_infosys_hsbc/infosys_hsbc.py](file:///c:/Users/Dell/Documents/Jayesh/learning/interview/01_08_26_infosys_hsbc/infosys_hsbc.py))
**Role:** Senior Python Engineer Assessment

1. **Bug Fixing in LogEntry:** In a software system tracking highway toll booths, log lines are formatted as `timestamp license_plate location direction booth_type` (e.g., `34400.409 SXY288 210E ENTRY`). Tokenize and parse incoming log strings into `LogEntry` attributes (`timestamp: float`, `license_plate: str`, `location: int`, `direction: str`, `booth_type: str`). Fix parsing bugs handling variable consecutive spaces.
2. **Journey Counting Algorithm:** A complete vehicle highway journey begins with an `ENTRY` booth, followed by zero or more `MAINROAD` sensor booths, and ends at an `EXIT` booth. Write a method `count_journeys()` in `LogFile` that tracks active vehicles and counts all complete journeys in the log stream:
   - What data structure tracks in-flight vehicle trips?
   - How do you handle multiple trips by the same vehicle over time?

---

### 17. TCS - L1 Technical & Managerial Round ([2026-09-11_l1_tcs.md](file:///c:/Users/Dell/Documents/Jayesh/learning/interview/2026-09-11_l1_tcs.md))
**Interviewers:** Ashutosh (Technical Panelist) & Soumen (Managerial Panelist) | **Role:** Senior AI & Python Specialist | **Timestamped Transcript:** [2026-09-11_l1_tcs_timestamps.md](file:///c:/Users/Dell/Documents/Jayesh/learning/interview/2026-09-11_l1_tcs_timestamps.md)

**Technical Section (Ashutosh):**
1. Please introduce yourself and your technical background.
2. In your recent GenAI project, which LLM model did you use and why? (Google Gemini Enterprise).
3. Which embedding model did you use (`text-embedding-004` / `text-embedding-003`) and why did you choose it over alternatives?
4. What scalability challenges did you face when deploying your RAG pipeline?
5. How was the RAG application deployed to production? (GKE Kubernetes cluster with Milvus Vector DB).
6. How many daily concurrent users did the application support (5,000–10,000 daily active users), and what scaling policies (Horizontal Pod Autoscaler - HPA) did you configure?
7. Beyond standard RAG, have you built Agentic AI workflows with tool calling?
8. If you were tasked with building an autonomous agent from scratch, how would you design the architecture and tool integration?
9. Where was your code hosted, and what version control branching strategy did you use (Bitbucket with `dev` and `prod` branches)?
10. What build artifact is produced when deploying your service to production (Docker container image / Helm chart / Artifact Registry package)?
11. **Production Deployment & Governance:** Walk through the human and organizational process for deploying code to production. What change request (CR) steps and senior manager approvals are required before production release?

**Managerial Section (Soumen):**
12. Walk me through your 8.5-year career journey and the organizations you have worked with.
13. With 8 years of experience you have worked across 4 companies; why are you considering a career transition now after 4.5 years at Valiance Solutions?
14. How do you personally define career growth?
15. What are your expectations from a new organization and engineering role?
16. Office location and remote/hybrid work expectations (Noida vs. Pune).

---

### 18. Acronotics - L1 Generative AI & Multi-Agent Systems ([2026-09-16_l1_acronotics.md](file:///c:/Users/Dell/Documents/Jayesh/learning/interview/2026-09-16_l1_acronotics.md))
**Interviewer:** Deepak | **Role:** AI Developer (Honeywell) evaluating Senior GenAI Engineer

1. Introduce yourself highlighting your educational background, total IT experience, AI/data science exposure, and the project you are most proud of.
2. Have you built any multi-agent AI architecture or GenAI products from scratch end-to-end?
3. What was the problem statement, business impact, and top-level architecture of your AP Government citizen portal?
4. Which retrieval strategy did you use in your RAG implementation?
5. Why did you choose Hybrid Search over standard dense semantic search? What specific advantage does combining BM25 keyword matching with vector search provide?
6. What `top_k` value did you select for document chunk retrieval? Why specifically `top_k = 5`?
7. What RAG evaluation frameworks and techniques have you implemented (e.g., RAGAS, LangSmith, HitL)?
8. What is the difference between Context Precision and Context Recall in RAG evaluation?
9. How do you detect and handle LLM hallucination? What is the metric of Groundedness?
10. Which foundational LLM was selected, and why did you choose Gemini 1.5/2.5 Flash over other models (latency, cost, token window)?
11. Do you have experience working with Databricks?
12. Have you implemented tool calling (function calling) or the Model Context Protocol (MCP) in your agents?
13. Can you explain which specific tools were exposed to the LLM and how schema definitions were structured?
14. Have you worked with autonomous agents vs. state-driven directed graphs (LangGraph)?
15. Which multi-agent framework have you evaluated or used (CrewAI, LangGraph, AutoGen)?

---

### 19. Consulting / Client Screening - L1 Python & GenAI ([2026-09-18_l1_consulting.md](file:///c:/Users/Dell/Documents/Jayesh/learning/interview/2026-09-18_l1_consulting.md))
**Interviewer:** Technical Consultant | **Role:** Python & Backend Client Screening

1. Can you please introduce yourself and explain the recent projects you have worked on?
2. What are text embeddings in AI and Natural Language Processing?
3. What is FastAPI and what are its primary benefits for backend development?
4. What is Apache Kafka and why is it used in distributed architectures?
5. How do you handle multiple parameters (query parameters, path parameters, request bodies) in FastAPI endpoint definitions?

---

### 20. Straive - L1 Scenario Round: K8s, Microservices & GenAI ([2026-09-21_l1_straive.md](file:///c:/Users/Dell/Documents/Jayesh/learning/interview/2026-09-21_l1_straive.md))
**Interviewer:** Sanjay | **Role:** Engineering Manager & Technical Lead

1. Introduce yourself and your technical leadership background in two minutes.
2. **Kubernetes Deployment Scenario:** You have a FastAPI application that must be deployed to a Kubernetes cluster from scratch. Walk through setting up VPCs, networking, cluster configurations, and CI/CD pipelines (GitHub Actions, ArgoCD, Jenkins).
3. In Kubernetes, what is the precise operational difference between a Readiness Probe and a Liveness Probe?
4. **Container Security / OpenShift Scenario:** Your FastAPI container runs locally as `root` in Docker. However, when deployed to an OpenShift cluster, the pod fails to start because OpenShift forbids running or writing to directories as root. How do you troubleshoot and fix this in the `Dockerfile` and deployment manifest (non-root UID, `USER 1001`, custom scratch directories)?
5. **Vector DB Multi-Tenancy:** You need to architect a vector search platform supporting 50 million users across multiple enterprise tenants. How do you isolate tenant data (metadata filtering vs. partitioned namespaces)?
6. **Vector Search & Re-ranking:** A vector search retrieves 20 candidate documents, but only 3 are relevant to the user query. How do you re-rank candidate documents, and what scoring factors do you consider?
7. **Microservices Concurrency:** In an architecture with 3 independent microservices (embedding service, Milvus vector search, LangChain generator), how do you invoke them concurrently within a single request using Python `asyncio` (`asyncio.gather()`)?
8. What happens if one of the concurrent microservices fails? How do you handle exceptions without failing the entire user request (`return_exceptions=True`, circuit breaker, graceful fallback)?
9. How does Python's `asyncio` package interact with the Global Interpreter Lock (GIL)? When does AsyncIO improve performance and when does it not?
10. **LLM Latency & Timeouts:** LLM calls occasionally experience high latency spikes. How do you configure timeouts, retries, and token streaming in FastAPI to maintain responsive user experience?
11. **Database Query Optimization:** A transaction database has 20 million customer records. An API returning customer transactions for a date range is running extremely slow. How do you troubleshoot and optimize this query (indexes on customer ID and date range, partitioning, query execution plan)?
12. When should an enterprise application choose SQLAlchemy ORM versus raw SQL?
13. **Agentic System Design:** You are designing an AI agent for an enterprise customer support platform. Why would you use LangGraph instead of simply providing all tools to a single LLM agent? (Cycles, state persistence, deterministic guardrails, avoiding tool confusion).
14. How do you explain LLMs, hallucination risks, and guardrail mechanisms to non-technical stakeholders or product managers?
15. Which foundational LLM do you prefer (Claude, GPT-4o, Gemini) and what criteria drive that preference?

---

### 21. AdvaRisk - L1 Python Coding Round ([2026-09-25_l1_advarisk.md](file:///c:/Users/Dell/Documents/Jayesh/learning/interview/2026-09-25_l1_advarisk.md))
**Interviewer:** Technical Panelist | **Role:** Python Developer & Problem Solving

1. Introduce yourself, your technical background, and the technologies you are comfortable with.
2. **Live Coding Task:** List Manipulation & Deduplication:
   - Given a list of numbers containing potential duplicates and nested list variations, write a Python program that flattens nested elements, removes duplicates while maintaining relative order, and produces a single clean list of unique integers.
   - **Edge Case 1:** Modifying the input to append elements (e.g., adding `10` at the end).
   - **Edge Case 2:** Handling deeply nested inputs (e.g., `[1, [2, [3, 4]]]` → `[1, 2, 3, 4]`).
   - Code must pass both scenarios simultaneously without breaking previous test cases or regressing output format.

---

### 22. Vserv - L1 Python Lead, Multiprocessing, SQL & Coding ([2026-09-25_l1_vserv.md](file:///c:/Users/Dell/Documents/Jayesh/learning/interview/2026-09-25_l1_vserv.md))
**Interviewer:** Senior Engineering Panelist | **Role:** Python Lead & Architect

1. Candidate introduction: Education, location, total Python experience (6.5 years).
2. Deep dive into recent project: Business problem solved, architecture flow, and data pipelines.
3. How does the data pipeline receive and ingest incoming data? Do you have direct DBMS access or credentials to pull data?
4. What is the difference between semantic search and vertex/bounded search?
5. Which vector database did you use (Milvus)?
6. Team leadership: How many engineers are you managing (5–6 members), and who reviews and approves your architectural designs?
7. What was the biggest architectural hurdle faced in production?
8. **DDoS Protection & Infrastructure:** Where is DDoS protection configured (Cloud Load Balancer / WAF vs. application code level)? If an application is deployed on a raw VM without a load balancer, is DDoS protection active?
9. **Core Python:** What is `__slots__` in Python and why is it used? (Memory optimization, preventing dynamic `__dict__` creation).
10. **Multiprocessing:** How can you create a Python program that runs across a multi-core system using only one thread per process? How do you get the number of available CPU cores (`os.cpu_count()`)?
11. **Design Patterns:** Explain the Factory Design Pattern and describe real-world use cases.
12. **Live Coding Task 1:** Print the Fibonacci series up to a target number ($N = 100$).
13. **Live Coding Task 2 (SQL):** You have a table with only one column `id`. Write an ANSI SQL query to retrieve only the duplicate records:
    ```sql
    SELECT id FROM table_name GROUP BY id HAVING COUNT(*) > 1;
    ```
14. What is `pytest` and what is its role in automated testing?
15. What is the Global Interpreter Lock (GIL) in Python?
16. What is a decorator and how does it function?
17. **Debugging Memory Leaks:** If a Python application experiences memory leakage in production, how do you debug and resolve it?
18. **Data Processing:** Suppose you have a 10GB CSV file. How do you efficiently read, parse, and insert it into a database without running out of memory?

---

### 23. Luxoft - L1 Full Stack & Array Manipulation ([2026-09-28_l1_luxoft_java.md](file:///c:/Users/Dell/Documents/Jayesh/learning/interview/2026-09-28_l1_luxoft_java.md))
**Interviewers:** Sachin & Rashmi | **Role:** Full Stack Python / Polyglot Developer

1. Introduction and current career status (discussing transition and entrepreneurial startup venture).
2. Alignment on technology stack: Evaluating candidate's background across Python backend, Android Java, and enterprise full-stack development.
3. **Live Coding Task:** Array Frequency & Cumulative Sums:
   - Given two integer arrays, identify repeating and non-repeating numbers using dictionary frequency counting (`dict.get(key, 0) + 1` / `setdefault`).
   - Calculate conditional sums based on frequency thresholds (sum of unique elements vs. sum of duplicate occurrences).
   - Ensure accurate calculations matching specific expected totals (e.g., handling inputs like `[1, 5, 3, 8, 1]` and `[5, 4, 6, 7]`).

---

### 24. Straive - L1 Technical: Big Data, AsyncIO & Live Coding ([2026-09-28_l1_straive.md](file:///c:/Users/Dell/Documents/Jayesh/learning/interview/2026-09-28_l1_straive.md))
**Interviewer:** Jay Kumar | **Role:** Big Data & Data Analytics Technical Lead (15+ years experience)

1. Introduction focusing on Python, data processing, backend microservices, and recent project accomplishments.
2. **Distributed Bottleneck Scenario:** In a distributed Python architecture, 30% of system overhead is consumed by data serialization and deserialization across queues and workers. How do you identify bottlenecks and optimize this data transfer? (Payload compression, object storage reference passing instead of heavy payloads, batching, format optimization).
3. **Concurrent API Aggregation:** A Python backend needs to fetch data from multiple external APIs concurrently to display on a real-time dashboard. How do you design this using `asyncio` (`asyncio.gather()`) and handle partial failures gracefully?
4. **Library & Model Versioning:** How do you manage shared Pydantic models and internal libraries across multiple microservice codebases?
5. **High-Scale Messaging Architecture:** Processing 1 million pricing tasks per day. Compare Kafka vs. AWS SQS / GCP Pub/Sub for scalability, persistence, deduplication, and dead-letter queue (DLQ) handling. Explain Kafka's zero-copy architecture.
6. **Live Coding Task 1:** Python Worker with Queue & Retry: Implement an asynchronous Python queue worker that consumes pricing tasks from a queue, processes each task, retries transient failures up to 3 times with a 1-second delay, and forwards permanently failed tasks to a Dead-Letter Queue (DLQ).
7. **Live Coding Task 2:** Async Concurrency Throttling with Semaphore: Write an asynchronous function using `asyncio.Semaphore` to limit concurrent outgoing HTTP client requests to a maximum of 100 concurrent requests, handling timeouts and error statuses.

---

### 25. Infosys - L1 Core Python Deep Dive & OOP ([2026-09-30_l1_infosys.md](file:///c:/Users/Dell/Documents/Jayesh/learning/interview/2026-09-30_l1_infosys.md))
**Interviewers:** Nitin & Sai | **Role:** Senior Python Technical Evaluators

1. Candidate introduction: Overview of Python projects, architecture responsibilities, and team leadership vs. hands-on development.
2. In multithreading, what is a Deadlock? How do deadlocks occur and how are they prevented?
3. What is CI/CD and what are its core stages?
4. **Generator Internals & Live Coding:**
   - What is a generator?
   - Write a generator function that yields numbers from 1 to 50.
   - Why doesn't a generator require `time.sleep()` to yield values one by one?
   - What is the return type of a generator function?
   - What is an iterator? Explain `__iter__()` and `__next__()`.
5. **Decorator Internals & Live Coding:**
   - What is a decorator?
   - Write a decorator that intercepts a greeting function returning `"Hello Jayesh"` and changes the output to `"Bye Jayesh"`.
6. **Object-Oriented Programming (OOP) Deep Dive:**
   - What is the difference between Abstraction and Encapsulation?
   - Write a class demonstrating abstraction using `abc.ABC` and `@abstractmethod`.
   - What is the difference between instance methods, class methods (`@classmethod`), and static methods (`@staticmethod`)?
   - How are static methods accessed, and can they access instance or class state?
   - What are dunder / magic methods?
7. **Exception Handling:**
   - What is exception handling? What types of errors exist (Syntax, Runtime, Logical)?
   - Write a program demonstrating `try-except-else-finally` for a `ZeroDivisionError`.
   - What is the difference between `Exception` and `BaseException`?
   - How do you create and raise custom user-defined exceptions?
8. What sorting algorithms are implemented in Python (`sort()` vs. `sorted()`, Timsort)?
9. What are list comprehensions and dictionary comprehensions?
10. Where do you use the Factory Design Pattern? Provide a real-world software example.
11. **Shallow Copy vs. Deep Copy Deep Dive:**
    - What is the difference between shallow copy (`copy.copy()`) and deep copy (`copy.deepcopy()`)?
    - If `A = [1, 2, [3, 4]]`, `B = copy.copy(A)`, and `C = copy.deepcopy(A)`, what happens when you modify `A[0]` vs. `A[2][0]`?
    - Predict the exact terminal outputs for shallow copied and deep copied nested arrays.

---

### 26. Straive - L1 Round 2: GenAI Architect, High Concurrency & LangGraph ([2026-10-01_l1_straive2.md](file:///c:/Users/Dell/Documents/Jayesh/learning/interview/2026-10-01_l1_straive2.md))
**Interviewer:** Raj | **Role:** GenAI Architect (20+ years IT experience)

1. Introduction, architectural experience, and self-rating on OpenShift (1 to 5 scale).
2. **Document Chunking Strategy:** How do you select chunk size and chunk overlap for enterprise knowledge bases? How does document type influence these parameters?
3. **Vector Database Latency Troubleshooting:** If query latency spikes on a Milvus vector database under load, how do you investigate and optimize it in a single line? (Indexing choices: HNSW vs. IVF-FLAT, vector cache allocation, index build parameters).
4. **High Concurrency Python Architecture:** Your backend application receives 1,000 requests per second. How do you redesign your FastAPI service and asynchronous workers to handle this load without dropped requests or memory bloat?
5. **LangChain vs. LangGraph in Production:** In real-world enterprise agent scenarios, why does using LangChain alone become difficult? What specific architectural gaps (recursion, cycles, checkpointing, state management) does LangGraph resolve?
6. How do you structure an end-to-end agentic workflow where agents interact with APIs, generate code/fixes, run automated test suites, and deploy across Dev → QA → Prod?
7. **Database Scaling:** How do you handle scalability and connection limits when balancing both relational databases (PostgreSQL) and vector databases (Milvus)?
8. What were the most severe technical challenges faced in your AI engineering journey, and how did you resolve them?

---

### 27. Ernst & Young (EY) - L1 GenAI, RAG Evaluation & LLMs ([2026-10-05_l1_ey.md](file:///c:/Users/Dell/Documents/Jayesh/learning/interview/2026-10-05_l1_ey.md) / [2026-10-09_l1_ey.md](file:///c:/Users/Dell/Documents/Jayesh/learning/interview/2026-10-09_l1_ey.md))
**Interviewer:** Senior AI Architect | **Role:** GenAI & RAG Solutions Lead

1. Introduce yourself and your experience in GenAI and backend engineering.
2. What was the exact user use case and business goal of your AP Government chatbot platform?
3. What was your specific architectural role in building the multi-tenant RAG system?
4. **Prompt Guardrails:** How did you implement guardrails to prevent jailbreaking, prompt injection, and toxic/inappropriate citizen inputs?
5. **RAG Evaluation Pipeline:** Where in the architecture flow was the RAGAS evaluation framework integrated?
6. What specific validation metrics (faithfulness, answer relevance, context recall) did you measure to validate model responses?
7. What re-ranking model or algorithm did you use to refine retrieved contexts?
8. How was Hybrid Search configured? Which keyword search algorithm was used (BM25)?
9. Which dense vector indexing algorithm was used (HNSW)? Why does HNSW provide superior search performance and latency?
10. Which text embedding model was chosen?
11. Which LLMs were selected on the generation side? When using multiple models, how did you dynamically route queries to specific models (cost/complexity routing)?
12. **Conversation Memory Management:** How did you manage multi-turn conversation memory and chat history without blowing past context windows?
13. Where was previous session chat history persisted?
14. How did you configure autoscaling on Kubernetes to handle 10,000 concurrent citizen users?
15. How was user authentication and token verification handled at the API gateway layer?
16. Overview of the Tadoba Wildlife AI animal re-identification computer vision project.

---

### 28. Vertical Relevance - L1 Python, SQL Window Functions & AWS Glue ([2026-10-05_l1_vertical_relevance.md](file:///c:/Users/Dell/Documents/Jayesh/learning/interview/2026-10-05_l1_vertical_relevance.md))
**Interviewer:** Cloud Data & Backend Panelist | **Role:** Senior Python & Data Engineer

1. Introduce yourself, work experience with AWS, and total Python experience (8 years).
2. What is a decorator in Python?
3. What is a generator in Python?
4. **Live Coding Task:** Write a custom Python decorator that measures and prints the execution time of a function in seconds using `time.perf_counter()`.
5. What are SQL Window Functions?
6. What is the difference between `RANK()` and `DENSE_RANK()`?
7. Why would you choose `DENSE_RANK()` over `RANK()`? What advantage does it provide?
8. **Live Coding (SQL):** Write a SQL query to find the 3rd highest salary among employees:
   ```sql
   SELECT id, name, salary FROM (
       SELECT id, name, salary, DENSE_RANK() OVER (ORDER BY salary DESC) as rnk
       FROM employees
   ) WHERE rnk = 3;
   ```
9. If there are duplicate salaries in the table, how do `RANK()` and `DENSE_RANK()` behave differently?
10. If there are no duplicate salaries, does `DENSE_RANK()` provide any difference over `RANK()`?
11. What is an AWS Lambda function versus an AWS Glue job? What is the core architectural difference?
12. Can you explain an end-to-end cloud ETL (Extract, Transform, Load) data pipeline in AWS?
13. What is a `Dockerfile`? Which AWS services run Docker container images (Amazon ECS, EKS, AWS App Runner, AWS Lambda)?

---

### 29. Infosys (Bank of America) - L1 Python Internals, Async Architecture & Coding ([2026-10-06_l1_infosys_bofa.md](file:///c:/Users/Dell/Documents/Jayesh/learning/interview/2026-10-06_l1_infosys_bofa.md))
**Interviewer:** Sandhya | **Role:** Senior Technical Lead (Bank of America Account)

1. Introduce yourself and your enterprise experience.
2. On a scale of 1 to 10, how do you rate yourself in Python?
3. Have you worked on banking client projects or enterprise transaction systems?
4. **Python Data Structures Internals:** Compare Lists, Tuples, and Dictionaries:
   - Mutability vs. immutability.
   - Why are tuples faster than lists in memory allocation (fixed buffer vs. dynamic over-allocated capacity)?
   - Key hashing in dictionaries.
5. **Exception Handling:** Explain `try-except-else-finally` blocks. How do you define and raise a custom banking exception (e.g., `InsufficientBalanceError(Exception)`)?
6. **Decorators:** Explain function-based decorators (with wrapper functions) versus class-based decorators (`__init__` and `__call__`). What are their real-world uses in FastAPI/Django (authentication, logging)?
7. **System Design Scenario (Async Background Job Processing):** Design a background job processing system. A client submits a long-running job, receives an immediate `job_id`, and later polls or receives a notification for the job status. Architect this using FastAPI, Redis for status storage, and Celery / SQS for worker execution.
8. **Live Coding Task:** Given a text word or list of numbers, identify all duplicate elements and return their exact frequency counts using a dictionary.

---

### 30. IT Open Doors - L1 Screening & Project Discussion ([2026-10-08_l1_itopendoors.md](file:///c:/Users/Dell/Documents/Jayesh/learning/interview/2026-10-08_l1_itopendoors.md))
**Interviewer:** Naveen | **Role:** Technical Recruiter & Screener

1. Candidate introduction and location verification (Pune).
2. Overview of recent high-impact project: Andhra Pradesh Government GenAI portal.
3. What were the core citizen services and functional modules provided by the platform?
4. What are iterators in Python, and how do they function?

---

### 31. Siprahub - L1 Machine Learning, Pandas & Vector Pipelines ([2026-10-08_l1_siprahub.md](file:///c:/Users/Dell/Documents/Jayesh/learning/interview/2026-10-08_l1_siprahub.md))
**Interviewer:** Bhavani Prasad | **Role:** Machine Learning & Python Lead

1. Project overview: Government of AP GenAI platform and Tadoba Wildlife AI tiger surveillance.
2. Web scraping and automated data extraction tools used (Selenium, ChromeDriver).
3. Chunking techniques: Compare semantic chunking with fixed-size chunking.
4. Model deployment: Deploying Gemini Enterprise on GCP Vertex AI.
5. CI/CD & Testing: Building automated GitHub Actions pipelines, writing unit tests with Pytest, and performing Docker container image vulnerability scanning.
6. Machine Learning vs. GenAI: Exposure to traditional deep learning libraries (TensorFlow, PyTorch, Keras) and neural network layers.
7. **Live Coding Task (Data Analysis with Pandas):**
   - Given a transaction CSV file, write a Python program using Pandas to:
     - Convert date strings to datetime objects.
     - Extract the transaction month.
     - Group data by `['customer_id', 'name', 'month']`.
     - Calculate the total monthly spending sum per customer.
     - Sort results to identify top-spending customers.

---

### 32. NielsenIQ - L1 LRU Cache Coding, Multi-Agent Systems & Python ([2026-10-09_l1_nilseonIQ.md](file:///c:/Users/Dell/Documents/Jayesh/learning/interview/2026-10-09_l1_nilseonIQ.md))
**Interviewer:** Technical Panelist | **Role:** Senior Backend & Algorithms Engineer

1. Introduce yourself highlighting backend, cloud, and GenAI experience.
2. **Live Coding Task: LRU Cache Implementation (LeetCode 146):**
   - Implement an `LRUCache` class with a fixed capacity supporting `get(key)` and `put(key, value)` in $O(1)$ time complexity.
   - Use `collections.OrderedDict`:
     - How do you update access order when a key is retrieved (`move_to_end(key)`)?
     - How do you evict the least recently used item when capacity is exceeded (`popitem(last=False)`)?
3. How do you architect and coordinate multi-agent systems?
4. What is an Abstract Class in Python? How does it differ from a standard class?
5. What are dunder / magic methods in Python?
6. What is `async` and `await` in Python? How does the event loop execute asynchronous coroutines?

---

### 33. Skillmine / ICICI - L1 Django REST Architecture & DB Transactions ([2026-10-09_l1_skill_mine_icici.md](file:///c:/Users/Dell/Documents/Jayesh/learning/interview/2026-10-09_l1_skill_mine_icici.md))
**Interviewer:** Kunal Bhushan | **Role:** Technical Lead (ICICI Bank Account)

1. Introduce yourself and describe your total IT experience (8.4 years).
2. What is your comfort level and experience depth in Django (5–6 years)?
3. **Django Application Architecture:** Describe the architectural layers of an enterprise Django application (MVT pattern, repository pattern, apps organization, business logic vs. presentation logic vs. background Celery workers).
4. **Django REST Framework Request Lifecycle:** Walk through the end-to-end request lifecycle from incoming HTTP request, middleware, URL routers, ViewSets/views, serializers, model validation, to response serialization.
5. **Architecture Decision:** When creating a record in Django REST Framework, where should the `created_by` audit field be populated? Compare implementing this in the ViewSet (`perform_create`), Serializer (`create`), or Model (`save`), discussing pros and cons.
6. Team leadership: Are you managing a team in your current role (managing 7–8 backend engineers)?
7. **Database Transactions in Django:**
   - What does `transaction.on_commit()` do in Django?
   - Why should external notifications, Celery tasks, or cache updates always be wrapped in `transaction.on_commit()`?
   - How do you handle transaction rollbacks and nested atomic blocks using `transaction.atomic()`?

---

### 34. Siprahub - L2 System Architecture, Agentic AI & Resilience ([2026-10-12_l2_siprahub.md](file:///c:/Users/Dell/Documents/Jayesh/learning/interview/2026-10-12_l2_siprahub.md))
**Interviewer:** Ayushi | **Role:** Senior Technical Architect

1. You mentioned building a RAG platform for the AP government scraping and ingesting 450+ websites. Explain the complete end-to-end architecture.
2. Architecture Diagramming: Walk through the system components on a shared screen.
3. What was the single hardest technical challenge you encountered in this project, and how did you resolve it?
4. **Agentic Loops & State Management:** Why did you set a 5-iteration limit on agent execution? How do supervisor agents prevent infinite loops?
5. How was agent state represented and tracked across nodes (TypedDict state in LangGraph)?
6. **Resilience & Microservices:** How do you handle service degradation when a downstream microservice or PostgreSQL database fails behind a load balancer?
7. How do you implement retry policies, circuit breakers, and health probes?
8. **Malicious Prompts vs. Legitimate Requests:** How do your prompt guardrails differentiate between legitimate complex citizen queries and malicious prompt injection attacks?

---

### 35. Infosys - L1 Python OOP Deep Dive, DSA & Coding ([2026-10-14-l1_infosys.md](file:///c:/Users/Dell/Documents/Jayesh/learning/interview/2026-10-14-l1_infosys.md))
**Interviewer:** Senior Technical Specialist | **Role:** Core Python & OOP Evaluator

1. Walk me through your current project architecture and the specific modules you built.
2. What was the functional purpose of the citizen scheme eligibility portal?
3. **Coding Task 1: List Operations & Complexity:**
   - Given two lists `L1` and `L2`, find the common elements.
   - What is the time complexity of a nested loop ($O(N × M)$) versus using Python sets ($O(N + M)$)?
4. **OOP Coding Task 2: E-Commerce Product Catalog / Shopping Cart:**
   - Implement an object-oriented class for a product catalog and shopping cart (`add_product`, `buy_product`, manage inventory).
5. **Deep OOP Concepts:**
   - What is the exact meaning and purpose of `self` in Python? Why must `self` be explicitly declared as the first parameter of instance methods?
   - What does `self` represent at memory runtime (reference to the specific object instance)?
   - Why do we define classes instead of writing standalone functions? Explain encapsulation and internal state preservation.
6. **Coding Task 3: Palindrome Check:**
   - Check if a string is a palindrome without using string slicing (`[::-1]`).
   - Implement a two-pointer approach ($O(N)$ time, $O(1)$ space) comparing characters from both ends moving towards the center ($N/2$).

---

### 36. Deloitte - L1 Cloud Run, GCP DevOps, Stream Processing & REST APIs ([2026-10-16_l1_deloitte.md](file:///c:/Users/Dell/Documents/Jayesh/learning/interview/2026-10-16_l1_deloitte.md))
**Interviewer:** Vishal | **Role:** Backend & Cloud Consultant (6+ years experience)

1. Introduce yourself highlighting cloud, backend, and GenAI experience.
2. **Stream Processing / Large Dataset Scenario:** You have a massive stream of incoming records. You need to count how many records belong to each category without loading the full dataset into memory. How do you design this (generators, `with` context manager, frequency dictionary)?
3. What data structure is most optimal for maintaining category counts ($O(1)$ hash map / dictionary)?
4. **GCP Cloud Deployment Architecture:**
   - Walk through deploying microservices on GCP Cloud Run and GKE.
   - Docker best practices: Multi-stage builds, non-root user, setting `WORKDIR`, vulnerability scanning with SonarQube/Trivy.
   - Setting up automated CI/CD using Bitbucket, Cloud Build, and GCP Artifact Registry.
   - Where are sensitive database credentials and API keys stored in GCP (GCP Secret Manager)?
   - Monitoring & Alerting: Configuring custom GCP Cloud Logging dashboards, Slack alerts for high CPU/RAM, and Prometheus/Grafana on Kubernetes.
5. **FastAPI & REST API Standards:**
   - What libraries comprise FastAPI (Starlette for routing, Pydantic for validation, Uvicorn for ASGI server)?
   - Explain HTTP methods: GET, POST, PUT, PATCH, DELETE, OPTIONS, and the newly proposed QUERY method (RFC 9110).
   - What is the difference between Path parameters, Query parameters, Request Body, and Headers?
6. **Streaming Responses:** How do you handle slow LLM token streaming in FastAPI using `httpx.AsyncClient`, Server-Sent Events (SSE), and rate-limiting middleware?
7. **Elasticsearch:** Inverted indexing, fuzzy matching, and BM25 search for course discovery platforms.

---

### 37. CGI - L1 Merge Intervals DSA, FastAPI Geospatial Route API & Testing ([2026-10-17_l1_cgi.md](file:///c:/Users/Dell/Documents/Jayesh/learning/interview/2026-10-17_l1_cgi.md))
**Interviewer:** Technical Panelist | **Role:** Senior Full Stack Python Engineer

1. Introduce yourself and your database experience (PostgreSQL vs. MySQL).
2. **Live Coding Task 1: Merge Intervals (LeetCode 56):**
   - Given a collection of intervals `[[1, 3], [2, 6], [8, 10], [15, 18]]`, merge all overlapping intervals to produce `[[1, 6], [8, 10], [15, 18]]`.
   - Perform a dry run step-by-step with `[1, 3]` and `[2, 6]`.
   - What is the time complexity ($O(N \log N)$ due to sorting by interval start time)?
   - Follow-up: What if intervals arrive in a stream? Can a generator be used?
3. **Live Coding Task 2: FastAPI Geospatial Route Distance API:**
   - Design a FastAPI REST endpoint that accepts two geographic coordinates (latitude, longitude) and calculates the route distance in meters.
   - Define Pydantic request models:
     - `Coordinate(BaseModel)` with `lat: float`, `lon: float`.
     - `RouteRequest(BaseModel)` reusing `Coordinate` (`start: Coordinate`, `end: Coordinate`).
   - What is the benefit of inheriting from Pydantic `BaseModel` versus using standard Python classes (automatic validation, schema generation)?
4. **Testing Strategy:** How do you write automated unit tests for this FastAPI route using `pytest` and `TestClient` (`httpx`)?
5. What did you use Celery and Redis for in your asynchronous architecture?
6. Code quality: Have you used Ruff / Flake8 / Black for linting and formatting?
7. Engineering leadership: Code review workflows, sprint task delegation, and delivery management.

---

### 38. LatentBridge - L1 Cloud Migration, Large File Uploads & FastAPI Pagination ([2026-10-18_l1_latent_bridge.md](file:///c:/Users/Dell/Documents/Jayesh/learning/interview/2026-10-18_l1_latent_bridge.md))
**Interviewer:** Nishigandha | **Role:** Full-Stack & Enterprise Architect (15+ years experience)

1. Introduce yourself highlighting full-stack backend development, cloud, and team leadership.
2. **Zero-Downtime Cloud Migration Scenario:** An enterprise has a legacy solution and database running on a deprecated service/cloud. How do you migrate this backend and database to Azure with low latency and near-zero downtime (Azure App Service, database migration services, Terraform + Kubernetes multi-cloud manifests)?
3. **Large File Upload Architecture:** A Django/FastAPI web application needs to upload large files (50MB–1GB) to cloud storage. How do you architect this without exhausting backend server memory or exceeding Cloud Run / API gateway payload limits (e.g., 32MB limit)? (Pre-signed URLs for direct browser-to-cloud upload, chunked multipart uploads, JWT validation).
4. **Migrating from Flask to FastAPI:** What code and architectural changes are required when migrating an existing Flask application to FastAPI (converting blueprints to `APIRouter`, replacing manual request parsing with Pydantic schemas, migrating from WSGI to ASGI with Uvicorn, automated OpenAPI/Swagger generation, updating Pytest suites)?
5. **Microservices Audit Logging & Regulatory Compliance:** In a microservices architecture, how do you handle auditing and regulatory compliance (e.g., GDPR data privacy preventing retention of PII)? (Decoupled Kafka audit streams, shared middleware to sanitize logs across all microservices centrally).
6. **Hands-on Coding Task: FastAPI Paginated Orders Endpoint:**
   - Design a paginated REST API endpoint using FastAPI and Pydantic:
     - `OrderOut(BaseModel)`: `id: int`, `status: str`.
     - `PaginatedOrders(BaseModel)`: `items: List[OrderOut]`, `total_pages: int`, `current_page: int`.
     - Endpoint `@app.get("/orders", response_model=PaginatedOrders)` accepting query parameters `page: int = 1`, `page_size: int = 10`.
     - Calculate SQL offset (`offset = (page - 1) * page_size`), query database with `limit` and `offset`, and return paginated results with error handling.

---

### 39. Siprahub - HR Discussion Round ([2026-10-12_hr_siprahub.md](file:///c:/Users/Dell/Documents/Jayesh/learning/interview/2026-10-12_hr_siprahub.md))
**Participants:** Nilesh & HRBP | **Role:** HR Operations & People Business Partner

1. Verification of candidate profile, work experience, and current employment status.
2. Clarification of notice period, availability, and official joining date.
3. Discussion of compensation structure, fixed vs. variable components, and benefits.
4. Leave policy, working hours, and operational expectations.
5. Q&A regarding company culture, growth roadmap, and human resources policies.

---

### 40. Siprahub - HR Onboarding & Induction ([2026-10-14_siprahub_hr_induction.md](file:///c:/Users/Dell/Documents/Jayesh/learning/interview/2026-10-14_siprahub_hr_induction.md))
**Participant:** Gautami | **Role:** HR Operations & Onboarding Lead

1. Formal welcome to Siprahub OPC Private Limited.
2. Background verification (BGV) documentation, educational certificates, and identity verification.
3. IT hardware allocation, developer laptop provisioning, and VPN access configuration.
4. Review of company policies: Code of Conduct, NDA, intellectual property agreements, and timesheet logging.
5. Introduction to team structure, direct reporting manager, and initial sprint onboarding schedule.

---

### 41. Infosys - L2 Client Call Status ([2026-10-16_l2_infosys_client_not _joined.md](file:///c:/Users/Dell/Documents/Jayesh/learning/interview/2026-10-16_l2_infosys_client_not%20_joined.md))
**Participants:** Sumitha (Infosys Coordinator) & Akshay (Talent Acquisition) | **Role:** Client Interview Coordination

- **Session Summary:** Scheduled L2 technical interview bridge with Infosys client evaluator (Jhansi).
- **Incident:** The client interviewer was unable to join the bridge due to an administrative scheduling conflict. The talent acquisition team contacted the coordinator to reschedule the L2 client discussion. No technical questions were administered during this call.

---

### 42. Kale Logistics - L1 System Design, Concurrency & Engineering Management ([2026-10-19-l1_kale_logistics.md](file:///c:/Users/Dell/Documents/Jayesh/learning/interview/2026-10-19-l1_kale_logistics.md))
**Interviewers:** Sahaana (Senior Product Manager, CARRI Logistics) & Saket (Talent Partner) | **Role:** Senior Python Backend & System Design Lead / Engineering Manager

1. Candidate introduction covering 8 years in Python backend (FastAPI, Flask, Django), cloud infrastructure (GCP/AWS, Kubernetes, Cloud Run), message queuing (Kafka, RabbitMQ, SQS, Pub/Sub), databases (MySQL, PostgreSQL, Milvus), and team leadership (7–10 backend engineers).
2. **AP Government RAG Platform Project Deep Dive:**
   - Ingestion pipeline covering 450+ public/internal websites and on-premise government data centers via VPN tunnel into GCP Cloud Storage buckets.
   - Event-driven pipeline triggering Kubernetes cluster document parsing and extraction workflows.
   - **Semantic Chunking vs. Fixed-Size Chunking:** Why did fixed-size sliding-window chunking cause context loss across sentence boundaries, and how was semantic chunking implemented?
   - **Parent-Child Chunking Strategy:** How did you implement parent-child chunking to store granular child chunks for vector similarity retrieval while returning the entire parent document section/PDF context to the LLM?
   - **Multilingual OCR & Embedding Drift:** How did you overcome OCR text extraction errors on handwritten Telugu government documents, and why was Google's `text-embedding-004` adopted?
   - **Hybrid Search & Cohere Reranking:** Why combine dense vector similarity with sparse BM25 keyword matching for scheme/policy names? How does the Cohere reranker refine the retrieved candidate chunks?
   - **Hallucination Mitigation & Quality Guardrails:** How do you validate answers using RAGAS metrics, strict system prompts, temperature reduction, LangSmith execution tracing, and human-in-the-loop validation?
3. **Decision Optimization with Geode:**
   - How does incorporating Geode optimize agent decision-making latency, reducing LLM token consumption and cutting inference cost for routing workflows?
4. **Knowledge Conflict Resolution:**
   - When multiple authorized government orders (GOs) or policy memos present conflicting or overlapping rules, how does the system resolve them? (Sorting by latest publication date, verified issuer authority, and precedence rules).
5. **Production Issue Debugging & Root Cause Analysis (RCA):**
   - Provide a concrete example of an actual production incident (e.g., API latency degradation or LLM timeouts).
   - How do you trace issues using Prometheus/Grafana alerts, GCP logging, database query profiling, and LangSmith node tracing?
6. **Engineering Management & Timeline Negotiation:**
   - **Scenario:** The client demands a complex feature delivered within 1 week, but the development team estimates 3 weeks.
   - How do you resolve this impasse as an engineering lead? (Negotiate to a 2-week delivery timeline by breaking down requirements into core vs. secondary features, establishing daily task milestones, and managing stakeholder expectations without compromising code quality or introducing bugs).
7. **System Design Scenario: High-Concurrency Port Cargo Slot Reservation:**
   - **Problem Statement:** 10,000 concurrent users/truck drivers attempting to book 1 of 100 available cargo entry slots at a port or airport terminal.
   - **Backend Architecture:** FastAPI microservices, PostgreSQL database, Redis in-memory cache, and SQS/PubSub queues.
   - **Preventing Overbooking:** How do you enforce strict capacity limits using Redis atomic operations (`SETNX` or Lua scripts) and database transactions (`SELECT ... FOR UPDATE` / atomic blocks) to ensure only 100 slots can ever be reserved?
   - **Concurrency Race Condition:** Two trucks attempt to book the single last available slot at the exact same millisecond. How is it handled? (Atomic lock acquisition with request ID, user ID, and truck ID; the winning request temporarily blocks the slot in Redis; the losing request receives an immediate out-of-capacity notification).
   - **Temporary Hold & Expiry (TTL Reservation):** Holding the reserved slot for a 1–2 minute window to allow payment or document upload. If the window expires without completion, the hold is automatically released back to the available pool.
   - **Gate Disconnect & Network Resiliency:** Handling vehicle arrivals when the physical gate loses internet connectivity or validation fails (time window verification, automated invalidation, offline fail-safe logging).
8. **Behavioral & Career Transition:**
   - How do you handle situations where colleagues or stakeholders disagree with your proposed technical approach? (Comparative trade-off matrix analyzing pros, cons, and feasibility of both solutions).
   - Why transition to CARRI Logistics / Kale Logistics? (Seeking larger engineering scale, domain complexity in supply chain logistics, and impactful technical challenges).

---

### 43. NielsenIQ - L2 Multi-Agent Architecture, RAGAS, MCP Protocol & FastAPI ([2026-10-20_l2_nelsonIQ.md](file:///c:/Users/Dell/Documents/Jayesh/learning/interview/2026-10-20_l2_nelsonIQ.md))
**Interviewer:** Principal Engineer (Leading Analytics & GenAI Platform Initiative) & Priya (HR Coordinator) | **Role:** Principal / Senior Generative AI & Backend Engineer

1. Candidate introduction covering 8 years in Python backend, cloud (GCP/AWS, GKE, CI/CD), RAG, LangChain, LangGraph, Milvus vector DB, and leading a 7–8 developer backend team.
2. **Multi-Agent System Architecture in Production:**
   - Walk through the AP Government dual-portal architecture for citizens and government officers.
   - Agent orchestration: Why use separate agents for semantic vector search vs. BM25 keyword search?
   - **Architectural Trade-off:** Why not use a single unified hybrid search agent instead of two separate search agents? (Specialized agent separation vs. unified retrieval overhead).
   - **Parent / Supervisor Agent Pattern:** Supervisor agent coordinating specialized worker agents (semantic retriever, keyword searcher, external API tool caller, and response validator).
3. **RAG Evaluation Metrics (RAGAS Framework):**
   - What specific metrics are measured in RAGAS? (Faithfulness, Answer Relevancy, Context Precision, and Context Recall).
   - What is the difference between Context Precision (proportion of relevant chunks among all retrieved chunks, prioritized at the top) and Context Recall (extent to which all ground-truth facts needed to answer the question are retrieved)?
   - Evaluation mechanics: Using LLM-as-a-judge to grade contextual metrics; concept of the F1 score in evaluation.
4. **Agent Framework Evolution: LangChain vs. LangGraph vs. LangSmith:**
   - What is the foundational difference between LangChain, LangGraph, and LangSmith?
   - Why did linear LangChain pipelines struggle with complex, iterative reasoning or follow-up multi-hop queries?
   - **LangGraph Capabilities:** Cyclic execution loops, state graphs with nodes and edges, state persistence via checkpoints, and native Human-in-the-Loop (HITL) intervention.
   - **LangSmith:** End-to-end tracing, monitoring token consumption, latency breakdown per node, and debugging agent tool invocations.
   - **Tool Calling / Function Calling:** How tools are defined (decorators, schemas, docstrings), how prompts inform LLMs of available tools, and how LLMs decide parameter values and tool selection.
   - **Scalability of Agent Graphs:** How to prevent combinatorial graph explosion as workflows grow (hierarchical supervisors, sub-supervisors, deterministic state machines, retry thresholds, and callback handlers).
5. **Model Context Protocol (MCP):**
   - What is MCP and how is it structured (MCP Host, MCP Client, MCP Server)?
   - What core pillars make up an MCP server (Tools, Resources, Prompts)?
   - Which underlying protocol does MCP operate on? (JSON-RPC protocol for Remote Procedure Calls, rather than traditional REST APIs).
   - Why is JSON-RPC preferred over REST for AI tool calling? (Direct procedural execution of functions without standard web routing/controller boilerplate).
   - Security & Authentication in MCP: Validating user permissions before executing tools or accessing host file systems/databases.
6. **Real-Time Streaming Architectures:**
   - **Server-Sent Events (SSE) vs. WebSockets:** When streaming LLM token responses to a user interface, do you need WebSockets?
   - Comparison: WebSockets is a bidirectional full-duplex protocol where both client and server exchange messages; LLM token streaming is strictly unidirectional (server pushing chunks to client), making Server-Sent Events (SSE) or HTTP chunked streaming more lightweight, stateless, and firewall-friendly.
7. **Open Source LLM & Ecosystem Landscape:**
   - Foundational LLM providers: OpenAI (GPT models), Anthropic (Claude), Google (Gemini).
   - Open source model ecosystem: Hugging Face hub, local LLM serving (Ollama, vLLM, TGI).
   - Geode system model for fast, low-latency, token-efficient probabilistic decision-making.
8. **FastAPI Request Validation & Pydantic:**
   - How does FastAPI use Pydantic for request and response validation?
   - Implementing schema constraints (numeric bounds, string lengths, custom field validators).
9. **Internationalization (i18n) & Localization Architecture:**
   - How do you implement multi-language support in a Python backend service?
   - Static error/system messages: Using standard localization libraries (`gettext`/i18n dictionary catalogs).
   - Dynamic user content: Runtime translation via Cloud Translation APIs, user language/locale header inspection, and IP-based geolocation.
10. **Core Python Data Structures: Dictionary Internals:**
    - How does a Python `dict` achieve $O(1)$ time complexity for key lookups?
    - Hash tables, hash functions (`hash()`), hash buckets, and open addressing collision resolution.

---

### 44. Infosys - L2 Python Memory Internals, Production Incident & Regression ([2026-10-21-l2_infosys.md](file:///c:/Users/Dell/Documents/Jayesh/learning/interview/2026-10-21-l2_infosys.md))
**Interviewer:** Mega / Client Technical Evaluator | **Role:** Senior Python Specialist & Production Reliability Engineer

1. Candidate introduction and technical background (8 years total IT experience: 1.5 years Android development, 6.5+ years Python backend and Cloud/GenAI; 80% coding / 20% team leadership ratio managing 7–8 engineers).
2. **Python Memory Management & Object Internals:**
   - **Stack vs. Heap Memory:** What is the distinction between stack and heap memory in CPython? Variable identifiers and frame pointers are maintained on the stack; actual data objects and dynamic values are allocated on the heap.
   - **Variable Reassignment & Memory Pointers:** What happens when a variable is reassigned (`b = a`)? The stack variable stores a reference pointer pointing to the existing memory address on the heap.
   - **Generational Cyclic Garbage Collection:** How does Python clean up unused or cyclic memory references?
     - Reference counting handles immediate deallocation when reference count reaches zero.
     - Cyclic garbage collector detects reference cycles across three generations: Generation 0 (newly allocated objects, collected frequently), Generation 1 (objects surviving Gen 0), and Generation 2 (long-lived objects, collected least frequently).
3. **Python Multithreading vs. Multiprocessing vs. AsyncIO:**
   - What is the Global Interpreter Lock (GIL) and how does it restrict bytecode execution to a single thread at any given instant?
   - Why is multithreading ineffective for CPU-bound tasks in Python?
   - What are the risks of shared-memory threading (race conditions, deadlocks, resource contention)?
   - When should you use `multiprocessing` (separate processes, dedicated memory, multiple CPU cores) versus `asyncio` (single-threaded cooperative event loop for non-blocking I/O)?
4. **Python Lambda Functions:**
   - What is a lambda function and how does it compare to a standard named `def` function?
   - What are the syntax and scope constraints of lambda functions (single expression, no statements/assignments, non-reusable inline scope)?
   - When should lambda functions be used (callbacks, `sorted(..., key=lambda ...)`, `map`/`filter`) vs. avoided?
5. **NumPy Arrays vs. Python Lists:**
   - What is the architectural difference between a NumPy `ndarray` and a standard Python `list`?
   - Why is NumPy significantly faster? (Contiguous, fixed-size C-level memory blocks with homogeneous types, enabling SIMD vectorization and cache locality; Python lists store pointers to scattered heterogeneous objects).
   - Matrix and multidimensional mathematical operations in data engineering.
6. **Production Incident Triage & Monitoring:**
   - When an application service suffers high CPU utilization or API latency spikes in production, how do you investigate?
   - Monitoring with Prometheus & Grafana: Tracking container/pod CPU, RAM, and restart rate metrics; setting up custom alerting dashboards for pod crashes and SLA breaches.
   - Profiling database bottlenecks: Analyzing slow queries using `EXPLAIN ANALYZE`, verifying index coverage, and checking database connection pool exhaustion.
7. **Production HTTP Status Codes & Rate Limits:**
   - How do you handle HTTP 429 (Too Many Requests) errors when invoking downstream LLMs or third-party APIs under high throughput?
8. **Production Deployment, Governance & Zero-Downtime Rollbacks:**
   - How are updates safely promoted from development to production?
   - Blue/Green Deployment strategy: Running two identical production environments; traffic is switched instantaneously via router/load balancer flags. If an issue occurs, traffic is instantly reverted to the Blue environment with zero downtime.
   - Why can developers NOT arbitrarily execute rollbacks directly in production? (Enterprise change governance, compliance auditing, data schema synchronization, and change control approvals).
9. **Disaster Recovery Scenario: Accidental Production Data Deletion:**
   - **Scenario:** Critical production database data is accidentally deleted. The developer does not have direct production database write permissions, but production support requests immediate assistance.
   - **Action Plan:**
     1. Verify the scope, tables, and timestamp of the deleted data.
     2. Ascertain database backup configurations (point-in-time recovery / PITR, automated snapshots).
     3. Coordinate with production DBAs to restore the snapshot to an isolated staging instance to verify integrity before replaying transaction logs.
     4. Concept of enterprise backup strategies (daily/weekly snapshots, cold backups, tape backups for regulatory long-term retention).
10. **Regression Testing & Patch Release Governance:**
    - What is regression testing and how do you prevent new code changes from breaking existing production functionality?
    - Patch Release Documentation: What documentation accompanies a release? (Release summary, business requirement, root-cause analysis, line-by-line file changes, input/output schemas, test execution reports).
    - Comprehensive Pytest Suite Construction:
      - Positive test cases (expected inputs producing valid outputs and schemas).
      - Negative test cases (invalid types, boundary values, empty payloads, unauthorized requests, verifying appropriate exception handling and error codes).

---

### 45. Atos (Actus) - L1 GenAI, LangGraph Checkpoints & PII Guardrails ([2026-10-26_l1_atos.md](file:///c:/Users/Dell/Documents/Jayesh/learning/interview/2026-10-26_l1_atos.md))
**Interviewers:** Umma & Technical Panelist | **Role:** GenAI / Agentic AI Lead & Individual Contributor

1. Introduce yourself, your current project activities, and your experience leading 7–8 Python backend and AI developers.
2. As a team lead, were you also involved in the architectural design of the GenAI project?
3. Explain the functional use cases (citizen scheme eligibility vs. government officer GO/memo workflows) and full tech stack (FastAPI, React, Kubernetes, Gemini, LangGraph, Milvus) of the chatbot.
4. **GenAI vs. Agentic AI:** What is the difference between standard GenAI/RAG and Agentic AI? How do parent-child agents, tool selection, ranking, evaluation, and guardrails fit into the workflow?
5. **LangGraph Architecture:** How were tools, nodes, edges, and shared `state` structured in LangGraph?
6. **Checkpointing & Conversation Memory:** What is a checkpoint in LangGraph? Why persist checkpoints in PostgreSQL instead of Redis for dropped or long-running sessions, and how does short-term conversation memory work?
7. What is your cloud experience across GCP and AWS (Cloud Run, App Engine, VMs, Load Balancers, Cloud Armor, GKE, Lambda, API Gateway, SQS, Pub/Sub)?
8. How do you connect and invoke an LLM provider (Vertex AI / Gemini) in LangChain/LangGraph, pass prompt templates, and stream responses?
9. **Guardrails & Testing:** What are guardrails, how do you block prompt injection and system-prompt leakage, and how do you test LLM outputs (manual checks vs. automated RAGAS evaluation)?
10. **PII Masking Verification:** Since system instructions still pass user input to the LLM, how do you mask and *verify* that sensitive PII (names, mobile numbers, bank details) never reaches the LLM (custom pre-LLM regex/pattern masking)?
11. Rate yourself out of 10 in Python/GenAI, and explain how you use AI coding assistants (GitHub Copilot, Cursor) for scratch development, POCs, or debugging.
12. What is your reason for seeking a new organization?
13. **Deep Agents & Sub-Agents:** Have you heard of deep agents, and how did you design and implement sub-agents in LangGraph for sub-tasking?
14. Have you worked on application modernization and latest technology upgrades (e.g., adopting lightweight decision models like Geode to reduce token consumption and latency)?
15. **Hybrid IC + Lead Expectations:** Are you comfortable working as a hands-on Individual Contributor while simultaneously managing the team without separate non-coding management hours?

---

### 46. Atos (Actus) - L2 Digital Transformation, GenAI Architecture & Security ([2026-10-29_l2_atos.md](file:///c:/Users/Dell/Documents/Jayesh/learning/interview/2026-10-29_l2_atos.md))
**Interviewer:** Nishant (Digital Transformation Engineer Lead, Actus) | **Role:** Python & Agentic AI Lead

1. Introduce yourself and your 8 years of experience across Python backend (FastAPI, Flask, Django), messaging (Pub/Sub, SQS, RabbitMQ, Celery), databases (MySQL, PostgreSQL, Milvus), GenAI, and team leadership.
2. **End-to-End Project Architecture:** Walk through the AP Government dual-portal platform (450 websites scraped with Semantic + Parent-Child chunking, `text-embedding-004`, Milvus metadata filtering; VPN tunnel + API-to-MCP Server/Client conversion for officers; Supervisor-Subgraph LangGraph orchestration with evaluator and guardrails).
3. Why did you migrate from LangChain to LangGraph (inherited multi-task recursive queries) and from a single ReAct loop to hierarchical Supervisor + Sub-graphs?
4. **Evaluation Strategy (Offline vs. Online):** How did you evaluate and test the GenAI system—manually or automated? Explain offline dataset evaluation in LangSmith versus online evaluation with RAGAS, LLM-as-a-Judge, and Human-in-the-Loop.
5. **Security, Guardrails & Access Control:** Which security features did you implement (FastAPI authentication, RBAC/TBAC role-based content isolation between Citizens and Collectors, system-prompt injection defense, regex PII masking)?
6. Discussion of current interview pipeline, offers in hand, previous organization (Valiant Solutions), and reason for leaving.

---

### 47. Infosys (BP) - L2 Flight Route Coding, Airline Chatbot System Design & Terraform ([2026-11-19_l2_infosys_bp.md](file:///c:/Users/Dell/Documents/Jayesh/learning/interview/2026-11-19_l2_infosys_bp.md))
**Interviewer:** Rajesh / Infosys-BP Evaluator | **Role:** Python Backend / GenAI Lead | **Cleaned Copy:** [2026-11-19_l2_infosys_bp copy.md](file:///c:/Users/Dell/Documents/Jayesh/learning/interview/2026-11-19_l2_infosys_bp%20copy.md)

1. Brief introduction (2–3 minutes) covering Python (FastAPI, Django, Flask), microservices (RabbitMQ, Kubernetes, AWS Lambda, API Gateway, GKE, Cloud Run), databases (MySQL, PostgreSQL, Milvus), GenAI (LangChain/LangGraph), and team leadership.
2. **Live Coding (CoderPad): Flight Route Optimization:**
   - Implement a `FlightData` class initialized with a list of flight dictionaries (`origin`, `destination`, `price`).
   - Implement `__str__` (and explain `__repr__` vs. `__str__` and other dunder methods like `__len__`, `__contains__`) so `print(ds)` displays the loaded flight count.
   - Implement `show_routes(origin, destination)` to return direct routes sorted in ascending order by price, and handle empty results (`"No routes found"`).
   - Extend `show_routes` to compute **indirect routes with layovers** (e.g., `LHR → DXB → SYD` summing leg prices via BFS/DFS graph traversal with visited tracking), sorted alongside direct routes.
3. **System Design: Customer-Facing Airline Chatbot:**
   - Data sources: SQL database (airports, flights, weather, ops), Flight Disruption APIs, and Passenger Policy PDFs.
   - **Non-Functional Requirements (NFRs):** What NFRs govern this chatbot (low latency/performance, peak disruption scalability, accuracy, 24/7 availability, PII security/read-only DB access, connection pooling, timeouts, persistent session state)?
   - **Latency Diagnostics:** If chatbot responses become slow, walk through your end-to-end diagnostic path across logs (Cloud Logging, Prometheus, Grafana), microservice tracing, SQL queries/indexes/connection pools, LLM prompt size/throttling, and Kubernetes pod CPU/memory autoscaling.
4. **Cloud Infrastructure & Architecture Stack:**
   - Cloud exposure across GCP, AWS, and Azure; internal Kubernetes DNS communication and EKS/GKE scaling.
   - **Tooling Choices:** Which tools would you choose to host and orchestrate this airline chatbot (managed Vertex AI / AWS Bedrock vs. custom FastAPI + Milvus + LangGraph / Google ADK, React, K8s Ingress)? Compare LangChain/LangGraph vs. Google ADK (built-in evaluation, metrics, agent communication).
   - Trace the end-to-end request data flow: User UI → API Gateway/Load Balancer → K8s Ingress → FastAPI Pod → Auth/Session Store → Vector/SQL RAG → LLM → Streamed response.
5. **Authentication & Security Flow:** Design end-to-end authentication for personalized queries like *"find my boarding pass"* (OAuth2/OIDC SSO, Phone OTP registration, AWS Cognito/IdP, short-lived JWT access tokens + long-lived refresh tokens).
6. **CI/CD & Terraform Infrastructure as Code:**
   - Describe your CI/CD workflow (GitHub Actions, Bitbucket Pipelines, GCP Cloud Build `cloudbuild.yaml`, Artifact Registry, K8s manifests).
   - **Terraform Project Structure:** How do you structure Terraform across reusable modules (`/modules/network`, `/modules/compute`, VPC, GKE) and environments (`/environments/dev`, `stage`, `prod` with `variables.tf` and `terraform.tfvars`) plus remote state locking?

---

### 48. CMS - L1 Core Python, Memory Internals, SOLID, Design Patterns & SQL ([2026-12-11_l1_cms.md](file:///c:/Users/Dell/Documents/Jayesh/learning/interview/2026-12-11_l1_cms.md))
**Interviewer:** Ganesh (with Ashok) | **Role:** Senior Python Backend Engineer

1. Brief introduction and database experience (MySQL, PostgreSQL, MongoDB).
2. What is a decorator in Python? Explain function-based (`@wraps`) vs. class-based (`__init__`, `__call__`) decorators and their backend use cases.
3. What is the difference between a `list` and a `tuple` (mutability, memory pre-allocation vs. fixed size, performance, use cases)?
4. **Python Memory Management & Cyclic References:** Explain stack vs. heap memory, reference counting, generational garbage collection, and what a **cyclic reference** is and why reference counting alone cannot reclaim it.
5. What is the Global Interpreter Lock (GIL)?
6. **Multithreading vs. Multiprocessing:** Compare memory sharing, race conditions/deadlocks, and how to choose between multithreading (I/O-bound) and multiprocessing (CPU-bound).
7. **MRO Live Output Snippet:** Explain Method Resolution Order (MRO) and trace the resolution order (`D → B → C → A`) for a diamond inheritance snippet (`class A`, `class B(A)`, `class C(A)`, `class D(B, C)`).
8. Explain Abstraction vs. Encapsulation in Python (including `_protected` and `__private` attributes).
9. What is the difference between shallow copy and deep copy?
10. What are the architectural differences between Flask and Django?
11. **Metaclasses:** What are metaclasses in Python (`type`, `__new__`, `__init__`), and when are they used?
12. **Code Review Checklist:** What criteria do you check during code reviews (PEP 8 readability, logic accuracy, unit/integration tests, performance bottlenecks, security vulnerabilities)?
13. **API Latency Triage Scenario:** An API that used to respond within 1 second now takes 30–40 seconds. How do you investigate and optimize it (logs/Prometheus/Grafana, SQL queries/joins/indexes/pagination/N+1, connection pooling, async external calls with timeouts, Redis caching)?
14. In which scenarios should Redis be implemented (caching, session management, rate limiting, lightweight Pub/Sub)?
15. **SOLID Principles:** Explain all five SOLID principles (Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, Dependency Inversion).
16. **Design Patterns:** Explain Singleton, Factory, and **Repository** design patterns with backend examples.
17. **Microservices & API Gateway:** Compare monolithic vs. microservice architectures and communication methods; explain the role of an API Gateway (single entry point, auth, rate limiting, logging, routing).
18. **Rate Limiting & DDoS Protection:** What is rate limiting, how is it implemented (API Gateway / middleware), and which attacks (flooding, DDoS) does it prevent?
19. **SQL Indexes & Query Optimization:** Explain SQL index types (primary/clustered, unique, B-tree/hash) and optimization steps (`EXPLAIN`, joins, avoiding `SELECT *`, pagination, N+1 elimination).
20. **SQL Joins, CTEs, Functions & Keys:**
    - What is an Outer Join (Left, Right, Full)?
    - What is the difference between a Temporary Table and a Common Table Expression (CTE)?
    - What is the difference between a Stored Procedure and a SQL Function?
    - What is a Database Transaction (`BEGIN`, `COMMIT`, `ROLLBACK`)?
    - What is the difference between a Primary Key and a Unique Key (including `NULL` handling)?

---

### 49. Roboyo - L1 High-Scale Python, GCP Compute, RBAC Isolation & Outage Triage ([2026-12-11_l1_roboyo.md](file:///c:/Users/Dell/Documents/Jayesh/learning/interview/2026-12-11_l1_roboyo.md))
**Interviewer:** Harshit Srivastava | **Role:** Senior Python, GenAI & Cloud Engineer

1. Quick introduction and walkthrough of your recent GenAI project (AP Government citizen portal, 1 lakh daily GOs/memos via VPN + Pub/Sub + Milvus + LangGraph ReAct/Supervisor, e-Office draft validation).
2. **10x Load Scaling Scenario (100K → 1M Users):** Your Python application currently handles 1 lakh (100K) concurrent users and must scale to 10 lakh (1M). How do you scale it (Kubernetes HPA on CPU/memory/RPS, async non-blocking APIs, DB query optimization & connection pooling, Redis caching, JMeter load testing)?
3. What is the difference between an `async` function and a typical synchronous function (`asyncio`, `await`, `gather`)?
4. What steps do you take to optimize a slow SQL query?
5. **FastAPI vs. Django:** Compare Django and FastAPI in detail; when do you choose each, and how does Django's async support (Django 3+ ASGI/Uvicorn configuration) differ from FastAPI's native async?
6. **Modifying Function Behavior:** How do you add functionality to an existing calculation function without altering its source code (function/class decorators with `@wraps`)?
7. **Resource Isolation:** How do you isolate file or database connection handling from the rest of a function and guarantee cleanup on exceptions (`with` context manager)?
8. What is the core difference between LangChain (static linear chains) and LangGraph (runtime branching, recursive loops, memory/state)?
9. **Mitigating Hallucinations, Cost & Over-Context:**
   - How do you control hallucinations in LangChain/LangGraph (`temperature`/`top_p`, semantic/parent-child chunking, metadata filtering, reranking, evaluation agents, RAGAS)?
   - What is RAGAS and what metrics does it evaluate (faithfulness, answer relevancy, context recall)?
   - What is RAG and what problem does it solve for LLMs (parametric vs. external/real-time knowledge)?
   - How does a Vector DB differ from SQL/NoSQL databases?
   - **100-Page Policy Document Retrieval:** How do you avoid losing context when answering specific questions across 100+ pages of terms and conditions (metadata filtering, separate collections, top-K + reranking)?
   - **LLM Cost Optimization:** How do you optimize LLM inference and token costs (prompt trimming, model routing to smaller models, Redis/vector caching for static responses)?
   - **Context Window Overflow:** How do you handle an agent hallucinating due to over-context (conversation summarization and context compression)?
10. **GCP Compute Deployment Options:** Where can a FastAPI app be deployed in GCP (Compute Engine VM, Cloud Run, App Engine, GKE), and what are the differences between VM, Cloud Run, App Engine, and GKE?
11. Have you used GCP's native AI solutions (Gemini Enterprise, Layout Parser, department connectors, Gemini Enterprise SDK)?
12. **Confidential Document Isolation (RBAC on GCP):** In an organization with Associate and Manager levels, how do you ensure Associates cannot access Manager-level confidential documents in GCP (IAM roles/user groups, GCS bucket permissions, and FastAPI user-group checks)?
13. **Enforcing Code Standards & Dependency Hygiene:** When managing 7–10 engineers, how do you enforce linting (`ruff`), naming/folder conventions, and safe dependencies across the team (standards docs, Git pre-commit hooks, CI/CD gates)?
14. **Production Outage Triage & Monitoring:** How do you debug a sudden production outage (immediate rollback to previous stable deployment, root-cause inspection of services/DB/pods/memory, Prometheus & Grafana dashboards)?
15. **Secrets Management:** How do you manage secrets across GCP Secret Manager versus Kubernetes Secrets / ConfigMaps (and third-party secret managers)?
16. Have you worked with UiPath or any RPA platform?

---

### 50. Calsoft - L1 RAG Evaluation, Elasticsearch Phonetic Search, Lambda Concurrency & DSA ([2026-12-14_l1_calsoft.md](file:///c:/Users/Dell/Documents/Jayesh/learning/interview/2026-12-14_l1_calsoft.md))
**Interviewer:** AI/ML Lead Architect (with Shashikanth & Raj) | **Role:** Senior Python & GenAI Engineer

1. Introduce yourself, your 8 years of experience, and give a high-level architecture walkthrough of your AP Government GenAI project (citizen schemes vs. officer e-Office green notes / GOs v1–v2 via VPN + MCP + Milvus + LangGraph).
2. What vector database and chunking strategy did you apply (Milvus; recursive chunking for notifications vs. semantic chunking for GOs)?
3. **Agent & RAG Performance Evaluation:** How do you evaluate your LangGraph/MCP application (API latency, tool selection & parameter validation, RAGAS metrics, metadata filtering, BM25 + cosine hybrid search + reranking, bounded recursion limit = 4 evaluation loop)?
4. **Groundedness:** What is *groundedness* when evaluating an LLM/agent response (verifying the answer is strictly backed by retrieved context chunks with no synthetic claims)?
5. **Elasticsearch Fuzzy & Phonetic Search:** Have you used Elasticsearch for fuzzy keyword search? How do you match misspelled names like `"Sumit"` vs. `"Sumet"` (character/n-gram tokenization vs. **phonetic tokens/encoding**)?
6. What cloud services have you explored on GCP and AWS, and have you used AWS Bedrock?
7. **AWS Lambda 5-Second Timeout Scenario:** An API on AWS Lambda has a 5-second timeout and sequentially calls 5 third-party APIs taking 2 seconds each (10s total). How do you reduce latency under 5 seconds (`asyncio` + `httpx.AsyncClient` concurrent calls, DB pooling/query optimization, Redis caching)?
8. **CPU-Bound Image Processing Scenario:** Five images take 5 seconds each sequentially (25s total). How do you speed this up (`multiprocessing` / parallel worker processes across CPU cores instead of threading)?
9. When do you use multithreading vs. multiprocessing?
10. What NoSQL databases have you used (MongoDB, Firestore), and what are the **ACID properties** of a database (Atomicity, Consistency, Isolation, Durability—SQL vs. NoSQL consistency trade-offs)?
11. **Live Coding & Complexity Analysis:**
    - **Complexity Analysis 1:** Time and space complexity of `i = 1; while i <= n: i = i * 2` → $O(\log n)$ time, $O(1)$ space.
    - **Complexity Analysis 2:** If changed to `i = i * 5`, what changes? → $O(\log_5 n)$ time, $O(1)$ space.
    - **Binary Search:** Explain binary search and its $O(\log n)$ complexity; implement binary search in Python returning the target index (verifying sorted array precondition).
    - **Move Zeros In-Place (LeetCode 283):** Given a list of numbers, move all zeros to the end **in-place** without creating any new list, tuple, or dictionary ($O(N)$ time, $O(1)$ space).
