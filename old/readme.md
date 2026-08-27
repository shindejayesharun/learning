# 🎓 Senior Python Lead Developer (8+ YOE) Interview Prep Dashboard

A structured, git-controlled knowledge base designed for interview preparation, optimized for a Senior Python Lead Developer. This structure is built to mirror real-world project architecture and progression—moving from core language fundamentals to frameworks, system design, specialized machine learning orchestration, infrastructure management, and leadership scenarios.

---

## 🗺️ Study Path & Topic Checklist

| # | Topic | Key Focus Areas | Status | Quick Link |
| :--- | :--- | :--- | :---: | :---: |
| **01** | **Python Foundation** | CPython internals, GC, async loop mechanics, GIL, profiling | 🔴 | [Open Index](./01-python/index.md) |
| **02** | **Web Frameworks** | FastAPI async, Pydantic v2 validation, Django ORM tuning, ASGI/WSGI | 🔴 | [Open Index](./02-web-frameworks/index.md) |
| **03** | **System Architecture** | Microservices, Saga/CQRS, event brokers, caching, resiliency | 🔴 | [Open Index](./03-system-architecture/index.md) |
| **04** | **AI/ML & MLOps** | Inference serving (Triton/vLLM), DAG runtimes, data drift, feature stores | 🔴 | [Open Index](./04-ai-ml-pipelines/index.md) |
| **05** | **Infrastructure & DevOps** | SQL/NoSQL indexing, multi-stage Docker, Kubernetes, AWS, O11y | 🔴 | [Open Index](./05-infrastructure-cloud/index.md) |
| **06** | **Behavioral & Soft Skills** | STAR stories, tech debt trade-offs, mentorship, post-mortems | 🔴 | [Open Index](./06-behavioral-soft-skills/index.md) |
| **07** | **Flutter & Mobile Dev** | Dart, Flutter architecture, state management, platform integration, Firebase | 🟡 | [Open Index](./07-flutter/index.md) |

> **Status Key:** 🔴 Not Started | 🟡 In Progress | 🟢 Mastered

---

## 📅 Daily Study Log

Use this log to keep track of your daily study sessions, topics covered, and current readiness.

| Date | Topic | Focus Area / Key Concept | Resources Used | Status | Key Takeaways & Action Items |
| :--- | :--- | :--- | :--- | :---: | :--- |
| *2026-06-19* | *Python Foundation* | *CPython Generational Garbage Collection* | *Official Dev Guide, gc docs* | *🟢 Mastered* | *Learned how cyclical references bypass reference counting and trigger GC collections.* |
| | | | | | |
| | | | | | |
| | | | | | |

---

## 📂 Nesting Rules & Naming Conventions

To keep this preparation vault clean, organized, and optimized for Git version control and markdown rendering engines, adhere strictly to these conventions:

### 1. Naming Standards
- **Folders & Markdown Files:** Always use lowercase and **kebab-case** (e.g., `asyncio-internals`, `django-orm-tuning`). Avoid spaces, capital letters, or special characters.
- **Support Files:** For sample code, test scripts, or config files, use standard naming for that language (e.g., `bench_test.py` using snake_case, `docker-compose.yml` using kebab-case).

### 2. Nesting Logic (Folder-Based Nesting)
- **Principle:** Every subtopic must be created as a **folder containing an `index.md`** rather than a single markdown file.
  - **Correct:** `01-python/asyncio-starvation/index.md`
  - **Incorrect:** `01-python/asyncio-starvation.md`
- **Why?** This ensures that any related attachments—such as profiling logs, sample code scripts, mermaid diagrams, or screenshots—can reside in the same directory as the subtopic document without cluttering the main directory.

### 3. Deep-Dive Hierarchy limit
- Keep the nesting depth to a maximum of **3 levels** (Topic ➔ Subtopic ➔ Sub-subtopic) to prevent overly long file paths and complex navigation.
  - *Level 1:* `01-python/index.md` (Main topic landing page)
  - *Level 2:* `01-python/asyncio-starvation/index.md` (Subtopic page)
  - *Level 3:* `01-python/asyncio-starvation/event-loop-profiling/index.md` (Highly specific edge-case research, if necessary)

### 4. Link Integrity (Relative Links Only)
- Always use relative links to connect documents. Never use absolute filesystem paths.
  - Link to a subtopic: `[Asyncio Internals](./asyncio-internals/index.md)`
  - Link to root index: `[Home](../README.md)`
  - Link to sister folder: `[Databases](../../05-infrastructure-cloud/index.md)`

---

## 📋 How to Expand the Vault
1. Copy the clean template from [templates/index-template.md](./templates/index-template.md).
2. Create a new subfolder in the target main topic (e.g., `01-python/asyncio-internals`).
3. Paste the template as `index.md` inside that subfolder.
4. Add any accompanying Python scripts, diagrams, or profiling data directly inside that same subfolder.
5. Add a reference link to the new subfolder's `index.md` under the **Subtopic Deep-Dives** list of the parent `index.md`.
