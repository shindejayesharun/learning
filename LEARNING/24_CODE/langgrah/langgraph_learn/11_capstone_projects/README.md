# Phase 11: Real-World Capstone Projects

## 🎯 Learning Objectives
Synthesize all concepts learned across Phases 0 through 10 into enterprise-grade, end-to-end applications with real database connections, asynchronous APIs, persistence, and human verification.

---

### 🏆 Capstone 1: Enterprise Multi-Agent Research & Dossier Generator
- **Directory:** `capstone_01_research_dossier/`
- **Pattern:** Supervisor-Worker with dynamic `Send` parallel fan-out.
- **Features:**
  - Parallel web scraping and document chunking across concurrent research workers.
  - Cross-source entity deduplication and contradiction detection.
  - Automated citation verification and Markdown/PDF synthesis.
  - Human review before final dossier export.

---

### 🏆 Capstone 2: Self-Healing Autonomous SQL Business Intelligence Agent
- **Directory:** `capstone_02_self_healing_sql/`
- **Pattern:** Reflexion / Actor-Critic loop with PostgreSQL checkpointer.
- **Features:**
  - Dynamic database schema introspection.
  - Safe SQL query generation with AST parsing to block destructive operations (`DROP`, `DELETE`, `UPDATE`).
  - Automated query execution against read-replica.
  - Self-healing retry loop: catches syntax and logic errors, feeding the database error back to the model for iterative correction (up to 3 retries).
  - Visual data summary and chart generation.

---

### 🏆 Capstone 3: Autonomous SRE Incident Triage & Automated Remediation
- **Directory:** `capstone_03_autonomous_sre/`
- **Pattern:** Plan-and-Execute with strict Human-in-the-Loop breakpoints.
- **Features:**
  - Diagnoses server incidents using live system metrics and log analysis.
  - Decomposes remediation into discrete operational steps.
  - Halts execution with `interrupt()` before any mutating action (pod restart, config flush, cache purge).
  - Resumes execution upon DevOps engineer approval or parameter adjustment.

---

### 🏆 Capstone 4: Omnichannel Customer Success Suite with Cross-Thread Memory
- **Directory:** `capstone_04_customer_support_store/`
- **Pattern:** Router + Subgraphs + `langgraph.store` long-term episodic memory.
- **Features:**
  - Identifies users across separate channels (Web, Slack, Email).
  - Retrieves cross-thread customer history, preferences, and open tickets from `langgraph.store`.
  - Enforces automated business policies (refund limits, warranties).
  - Smooth hand-off to human support representatives when escalation thresholds are reached.

