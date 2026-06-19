# 🐍 Python Foundation & Deep Dive

> **Status:** 🔴 Not Started | 🟡 In Progress | 🟢 Mastered  
> **Last Reviewed:** YYYY-MM-DD  
> **Readiness Score:** 0%

---

## 📌 Overview
Focus on Python internals, advanced memory management, async mechanics, concurrency paradigms, and performance optimization tools. A Lead Developer must know not just *how* to write Python, but how the CPython interpreter executes it under the hood.

---

## 🎯 Lead-Level Core Focus Areas
- [ ] **CPython Internals & Memory Management:** Reference counting, garbage collection (generational GC, cycle detection), object allocation (small object allocator / PyMalloc), and optimization using `__slots__`.
- [ ] **Concurrency & Parallelism:** The GIL (Global Interpreter Lock), threading vs. multiprocessing, asyncio event loops, coroutines, and task scheduling bottlenecks.
- [ ] **Metaprogramming & Advanced Patterns:** Decorators, metaclasses, descriptors, dynamic attribute access (`__getattr__` vs. `__getattribute__`), and context managers.
- [ ] **Performance Profiling & Optimization:** Using `cProfile`, `memory_profiler`, memory leak detection, writing C/Rust extensions (PyO3), and bytecode analysis (`dis` module).

---

## 🛠️ Subtopic Deep-Dives
*Create subfolders and add links here as you expand your preparation. For example:*
- [ ] [Python Developer Roadmap](./python-developer-roadmap/index.md) — *A complete, phase-by-phase roadmap covering fundamentals, intermediate, advanced, tools, specialization, and system design.*
- [ ] [Asyncio Internals & Performance](./asyncio/index.md) — *Event loops, task starvation, and async database drivers.*
- [ ] [Memory Leak Troubleshooting](./memory-profiling/index.md) — *Tracking reference leaks and tracking down growth in long-running processes.*

---

## 📝 Key Concepts & Architectural Notes
*Use this space for core snippets or deep-dive summaries.*

### Example: Generational GC & Reference Cycles
```python
import gc
import sys

# Demonstrating reference cycles that require generational GC
class Node:
    def __init__(self, name):
        self.name = name
        self.ref = None

# Create cycle
a = Node("A")
b = Node("B")
a.ref = b
b.ref = a

# Delete local namespace references; cycles remain in memory
del a
del b

# Explicitly trigger GC to reclaim cyclical garbage
gc.collect()
```

---

## ❓ Lead-Level Interview Scenarios & Questions
- **Scenario:** A long-running Celery worker process is continuously consuming more memory over time until it gets killed by the OOM (Out Of Memory) killer.
  - **Diagnosis & Approach:** Use `tracemalloc` to take memory snapshots over time, or `objgraph` to inspect which object types are growing in number and check for cyclic references or unclosed file descriptors.
- **Scenario:** An I/O-heavy FastAPI application experiences high latency under load. You discover thread synchronization blocking or synchronous database queries blocking the async event loop.
  - **Diagnosis & Approach:** Profile with `yappi` or check event loop lag. Move synchronous calls to an executor (`loop.run_in_executor`).

---

## 🔗 Resources & References
- 📖 [Python Developer's Guide (CPython Internals)](https://devguide.python.org/)
- 🛠️ [tracemalloc — Trace Memory Allocations](https://docs.python.org/3/library/tracemalloc.html)
- 💡 [Real Python: Python Memory Management](https://realpython.com/python-memory-management/)
