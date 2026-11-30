window.AsyncVisual = window.AsyncVisual || {};
window.AsyncVisual.LEVELS_PART2 = [
  {
    id: 6,
    title: "Level 6 — Advanced Async Python",
    badge: "Internals",
    description: "Master async generators, async context managers, Thread/Process pools, contextvars, event loop scheduling internals, and backpressure.",
    topics: [
      {
        id: "l6_async_gen_iter",
        title: "Async generators and iterators",
        summary: "`async def` + `yield` creates an async generator consumed via `async for`. Pull-based lazy streaming processes paginated APIs or LLM tokens with O(1) memory.",
        sim: {
          engine: "timeline",
          defaultScenario: "stream_pull",
          scenarios: {
            stream_pull: {
              label: "Lazy Pull-Based async for Stream",
              badge: "ok",
              maxTick: 28,
              cores: 1,
              code: `import asyncio
import contextlib
from collections.abc import AsyncIterator


async def paginate_users(total_pages: int) -> AsyncIterator[list[str]]:
    for page in range(1, total_pages + 1):
        await asyncio.sleep(0.6)  # Fetch page lazily
        yield [f"user_{page}_a", f"user_{page}_b"]


async def main() -> None:
    async with contextlib.aclosing(paginate_users(3)) as pages:
        async for batch in pages:
            print("Saved batch:", batch)
            await asyncio.sleep(0.2)


if __name__ == "__main__":
    asyncio.run(main())`,
              tasks: [
                { id: "gen", name: "paginate_users()", segments: [{ start: 0, end: 5, kind: "io", label: "PAGE 1" }, { start: 5, end: 9, kind: "idle", label: "YIELDED" }, { start: 9, end: 15, kind: "io", label: "PAGE 2" }, { start: 15, end: 19, kind: "idle", label: "YIELDED" }, { start: 19, end: 25, kind: "io", label: "PAGE 3" }] },
                { id: "cons", name: "async for body", segments: [{ start: 5, end: 9, kind: "cpu", label: "SAVE P1" }, { start: 15, end: 19, kind: "cpu", label: "SAVE P2" }, { start: 25, end: 28, kind: "cpu", label: "SAVE P3" }] }
              ],
              events: [
                { tick: 0, line: 8, phase: "__anext__() fetches Page 1 in Background I/O", running: ["paginate_users"], ready: [], timers: ["Page 1 (0.6s)"], waiting: ["main"], done: [], log: { text: "Fetching page 1...", type: "info" } },
                { tick: 5, line: 15, phase: "yield batch -> consumer processes Page 1 (O(1) RAM!)", running: ["main"], ready: [], timers: [], waiting: ["generator paused"], done: [], log: { text: "Saved batch: ['user_1_a', 'user_1_b']", type: "ok" } },
                { tick: 9, line: 8, phase: "Consumer asks for next -> pulls Page 2", running: ["paginate_users"], ready: [], timers: ["Page 2 (0.6s)"], waiting: [], done: [], log: { text: "Pulling page 2...", type: "info" } },
                { tick: 25, line: 15, phase: "All 3 pages streamed; aclosing() cleans up", running: ["main"], ready: [], timers: [], waiting: [], done: ["paginate_users", "main"], log: { text: "Saved batch: ['user_3_a', 'user_3_b'] -> Done", type: "ok" } }
              ]
            }
          }
        },
        mentalModel: "A sushi conveyor that makes the next roll ONLY when the diner asks (<code>__anext__()</code>), instead of loading 100,000 items into RAM upfront.",
        internals: "Wrap async generators with <code>contextlib.aclosing(agen)</code> so an early <code>break</code> closes internal resources immediately rather than waiting for GC.",
        gotcha: {
          badTitle: "Leak: Breaking early without aclosing()",
          badCode: `async for row in stream_db_rows():
    if row.done:
        break  # Generator's finally block delayed until GC!`,
          badWhy: "DB cursors stay open until garbage collection runs.",
          goodTitle: "Use contextlib.aclosing()",
          goodCode: `async with contextlib.aclosing(stream_db_rows()) as rows:
    async for row in rows:
        if row.done:
            break`,
          goodWhy: "Deterministic immediate async cleanup."
        },
        quiz: {
          question: "Which special methods must a custom class implement for `async for x in obj:`?",
          options: ["__iter__ and __next__", "__aiter__ and async def __anext__", "__aenter__ and __aexit__", "__await__"],
          correctIndex: 1,
          explanation: "Async iterators implement __aiter__ and async __anext__."
        }
      },
      {
        id: "l6_async_cm",
        title: "Async context managers",
        summary: "`async with` invokes `__aenter__` on entry and guarantees `__aexit__` runs on normal exit, exception, or cancellation.",
        sim: {
          engine: "timeline",
          defaultScenario: "cm_flow",
          scenarios: {
            cm_flow: {
              label: "__aenter__ → Body → Guaranteed __aexit__",
              badge: "ok",
              maxTick: 24,
              cores: 1,
              code: `import asyncio
import contextlib
from collections.abc import AsyncIterator


@contextlib.asynccontextmanager
async def db_transaction(name: str) -> AsyncIterator[str]:
    print(f"[{name}] __aenter__: acquire conn & BEGIN")
    await asyncio.sleep(0.4)
    try:
        yield f"conn:{name}"
        print(f"[{name}] __aexit__: COMMIT")
    except BaseException:
        print(f"[{name}] __aexit__: ROLLBACK")
        raise
    finally:
        await asyncio.sleep(0.3)
        print(f"[{name}] released conn to pool")


async def main() -> None:
    async with db_transaction("orders") as conn:
        print("Running INSERT on", conn)
        await asyncio.sleep(0.8)


if __name__ == "__main__":
    asyncio.run(main())`,
              tasks: [
                { id: "cm", name: "db_transaction()", segments: [{ start: 0, end: 5, kind: "io", label: "__aenter__" }, { start: 5, end: 17, kind: "cpu", label: "TX BODY" }, { start: 17, end: 23, kind: "io", label: "__aexit__" }] }
              ],
              events: [
                { tick: 0, line: 9, phase: "__aenter__: acquires connection asynchronously", running: ["db_transaction"], ready: [], timers: ["acquire (0.4s)"], waiting: [], done: [], log: { text: "[orders] __aenter__: acquire conn & BEGIN", type: "info" } },
                { tick: 5, line: 23, phase: "Yields conn into async with body", running: ["main"], ready: [], timers: ["query (0.8s)"], waiting: [], done: [], log: { text: "Running INSERT on conn:orders", type: "info" } },
                { tick: 17, line: 18, phase: "__aexit__: commits & releases connection to pool", running: ["db_transaction"], ready: [], timers: ["release (0.3s)"], waiting: [], done: ["db_transaction"], log: { text: "[orders] __aexit__: COMMIT -> released conn to pool", type: "ok" } }
              ]
            }
          }
        },
        mentalModel: "A self-closing door: whether you exit normally, raise, or get cancelled, <code>__aexit__</code> runs async teardown automatically.",
        internals: "Use <code>contextlib.AsyncExitStack</code> when managing a dynamic number of async context managers.",
        gotcha: {
          badTitle: "Bug: Catching only Exception skips rollback on cancel",
          badCode: `except Exception:
    await conn.rollback()  # Skipped on CancelledError!`,
          badWhy: "<code>CancelledError</code> is a <code>BaseException</code>.",
          goodTitle: "Catch BaseException and re-raise",
          goodCode: `except BaseException:
    await conn.rollback()
    raise`,
          goodWhy: "Rolls back safely even when cancelled."
        },
        quiz: {
          question: "Which standard library helper manages a dynamic list of N async context managers?",
          options: ["contextlib.AsyncExitStack", "asyncio.Lock", "asyncio.gather", "functools.partial"],
          correctIndex: 0,
          explanation: "AsyncExitStack unwinds dynamically entered async context managers in LIFO order."
        }
      },
      {
        id: "l6_to_thread",
        title: "asyncio.to_thread()",
        summary: "Offloads a synchronous blocking function to the default ThreadPoolExecutor, propagating `contextvars` and keeping the Event Loop 100% responsive.",
        sim: {
          engine: "timeline",
          defaultScenario: "offload",
          scenarios: {
            offload: {
              label: "Offload Sync I/O to Background ThreadPool",
              badge: "ok",
              maxTick: 28,
              cores: 1,
              code: `import asyncio
import time


def legacy_sync_pdf_read(path: str) -> str:
    time.sleep(2.0)  # Blocking sync C/file SDK!
    return f"parsed:{path}"


async def heartbeat() -> None:
    for i in range(1, 4):
        await asyncio.sleep(0.5)
        print(f"Loop responsive: heartbeat #{i}")


async def main() -> None:
    t_hb = asyncio.create_task(heartbeat())
    text = await asyncio.to_thread(legacy_sync_pdf_read, "report.pdf")
    print("PDF result:", text)
    await t_hb


if __name__ == "__main__":
    asyncio.run(main())`,
              tasks: [
                { id: "loop", name: "Event Loop (T0)", segments: [{ start: 0, end: 3, kind: "cpu", label: "DISPATCH" }, { start: 3, end: 23, kind: "io", label: "FREE!" }, { start: 23, end: 26, kind: "cpu", label: "RESUME" }] },
                { id: "thr", name: "ThreadPool Worker", segments: [{ start: 3, end: 23, kind: "thread", label: "SYNC BLOCK 2s" }] },
                { id: "ping", name: "heartbeat()", segments: [{ start: 5, end: 8, kind: "cpu", label: "HB #1" }, { start: 11, end: 14, kind: "cpu", label: "HB #2" }, { start: 17, end: 20, kind: "cpu", label: "HB #3" }] }
              ],
              events: [
                { tick: 0, line: 18, phase: "to_thread() dispatches sync function + ContextVar to ThreadPool", running: ["main"], ready: ["heartbeat"], timers: [], waiting: [], offload: ["ThreadPool: legacy_sync_pdf_read"], done: [], log: { text: "Offloaded legacy_sync_pdf_read to worker thread", type: "info" } },
                { tick: 6, line: 13, phase: "Event Loop runs heartbeat #1 & #2 smoothly!", running: ["heartbeat"], ready: [], timers: ["heartbeat (0.5s)"], waiting: ["main (awaiting thread)"], offload: ["ThreadPool: PDF read"], done: [], log: { text: "Loop responsive: heartbeat #1, #2", type: "ok" } },
                { tick: 23, line: 19, phase: "Worker thread finishes -> call_soon_threadsafe wakes main()!", running: ["main"], ready: [], timers: [], waiting: [], offload: [], done: ["ThreadPool", "main", "heartbeat"], log: { text: "PDF result: parsed:report.pdf", type: "ok" } }
              ]
            }
          }
        },
        mentalModel: "The restaurant host never leaves the front desk; <code>to_thread()</code> hands blocking chores to a back-of-house helper thread.",
        internals: "Python 3.9+ copies current <code>contextvars</code> automatically into the worker thread. Note: cancelling the awaiting Task does NOT kill the underlying OS thread!",
        gotcha: {
          badTitle: "Trap: Cancelling to_thread doesn't abort the thread",
          badCode: `await asyncio.wait_for(asyncio.to_thread(requests.get, url), timeout=1.0)
# Thread stays stuck if requests.get has no internal timeout!`,
          badWhy: "Python threads cannot be forcefully killed.",
          goodTitle: "Pass native timeout inside the sync call too",
          goodCode: `await asyncio.to_thread(requests.get, url, timeout=2.0)`,
          goodWhy: "Ensures the worker thread returns cleanly to the pool."
        },
        quiz: {
          question: "If you cancel `asyncio.create_task(asyncio.to_thread(time.sleep, 60))` at 1s, what happens to the worker thread?",
          options: [
            "Killed immediately",
            "Coroutine cancels, while the worker thread finishes sleeping 60s before returning to the pool",
            "Process crashes",
            "Event loop freezes"
          ],
          correctIndex: 1,
          explanation: "OS threads in Python cannot be interrupted externally on task cancellation."
        }
      },
      {
        id: "l6_thread_pool",
        title: "ThreadPoolExecutor",
        summary: "Dedicated `ThreadPoolExecutor` via `loop.run_in_executor(pool, fn)` isolates thread capacity per subsystem (bulkheading).",
        sim: {
          engine: "timeline",
          defaultScenario: "custom_pool",
          scenarios: {
            custom_pool: {
              label: "Isolated Custom ThreadPool (max_workers=4)",
              badge: "info",
              maxTick: 26,
              cores: 1,
              code: `import asyncio
import time
from concurrent.futures import ThreadPoolExecutor


def sync_disk_read(file_id: int) -> str:
    time.sleep(1.5)
    return f"blob_{file_id}"


async def main() -> None:
    loop = asyncio.get_running_loop()
    with ThreadPoolExecutor(max_workers=4, thread_name_prefix="disk") as disk_pool:
        blobs = await asyncio.gather(
            loop.run_in_executor(disk_pool, sync_disk_read, 1),
            loop.run_in_executor(disk_pool, sync_disk_read, 2),
        )
    print("Read blobs:", blobs)


if __name__ == "__main__":
    asyncio.run(main())`,
              tasks: [
                { id: "loop", name: "Event Loop", segments: [{ start: 0, end: 3, kind: "cpu", label: "SUBMIT" }, { start: 3, end: 20, kind: "io", label: "RESPONSIVE" }] },
                { id: "p1", name: "disk-0", segments: [{ start: 2, end: 18, kind: "thread", label: "BLOB 1" }] },
                { id: "p2", name: "disk-1", segments: [{ start: 3, end: 19, kind: "thread", label: "BLOB 2" }] }
              ],
              events: [
                { tick: 0, line: 15, phase: "Submitted 2 jobs to dedicated 'disk' ThreadPoolExecutor", running: ["main"], ready: [], timers: [], waiting: ["main (awaiting futures)"], offload: ["disk-0", "disk-1"], done: [], log: { text: "Isolated disk pool protects default pool", type: "info" } },
                { tick: 20, line: 18, phase: "Futures resolved safely on event loop", running: ["main"], ready: [], timers: [], waiting: [], offload: [], done: ["disk-0", "disk-1"], log: { text: "Read blobs: ['blob_1', 'blob_2']", type: "ok" } }
              ]
            }
          }
        },
        mentalModel: "Bulkhead compartments: if slow disk reads saturate 4 threads, your default pool remains untouched.",
        internals: "Create executors once at startup/lifespan and reuse them—never instantiate a new pool inside every request.",
        gotcha: {
          badTitle: "Leak: Creating ThreadPoolExecutor per request",
          badCode: `async def handler():
    with ThreadPoolExecutor() as pool: ...`,
          badWhy: "Spawning/destroying OS threads per request destroys performance.",
          goodTitle: "Reuse pool in app lifespan",
          goodCode: `# Create once at startup; shutdown(wait=True) at exit`,
          goodWhy: "Zero thread creation overhead per request."
        },
        quiz: {
          question: "Why use a custom `ThreadPoolExecutor` with `loop.run_in_executor`?",
          options: [
            "Bypass GIL for pure Python",
            "Bulkhead/isolate thread pool quotas per subsystem",
            "to_thread takes no args",
            "Run async def in threads"
          ],
          correctIndex: 1,
          explanation: "Dedicated executors isolate slow blocking dependencies."
        }
      },
      {
        id: "l6_process_pool",
        title: "ProcessPoolExecutor",
        summary: "Offloads heavy CPU-bound Python computation across multiple OS processes and CPU cores—bypassing the GIL while keeping the Event Loop responsive.",
        sim: {
          engine: "timeline",
          defaultScenario: "cpu_cores",
          scenarios: {
            cpu_cores: {
              label: "Bypass GIL Across 4 CPU Cores",
              badge: "ok",
              maxTick: 28,
              cores: 4,
              code: `import asyncio
from concurrent.futures import ProcessPoolExecutor


def heavy_cpu(n: int) -> int:  # Top-level picklable function!
    return sum(i * i for i in range(n))


async def main() -> None:
    loop = asyncio.get_running_loop()
    with ProcessPoolExecutor(max_workers=4) as pool:
        futures = [
            loop.run_in_executor(pool, heavy_cpu, 5_000_000)
            for _ in range(4)
        ]
        results = await asyncio.gather(*futures)
    print("4-core CPU sums computed:", len(results))


if __name__ == "__main__":
    asyncio.run(main())`,
              tasks: [
                { id: "loop", name: "Async Loop", segments: [{ start: 0, end: 4, kind: "cpu", label: "PICKLE" }, { start: 4, end: 22, kind: "io", label: "FREE!" }, { start: 22, end: 26, kind: "cpu", label: "UNPICKLE" }] },
                { id: "c0", name: "Proc 0 (Core 0)", segments: [{ start: 4, end: 22, kind: "thread", label: "100% CORE 0" }] },
                { id: "c1", name: "Proc 1 (Core 1)", segments: [{ start: 4, end: 22, kind: "thread", label: "100% CORE 1" }] },
                { id: "c2", name: "Proc 2 (Core 2)", segments: [{ start: 4, end: 22, kind: "thread", label: "100% CORE 2" }] },
                { id: "c3", name: "Proc 3 (Core 3)", segments: [{ start: 4, end: 22, kind: "thread", label: "100% CORE 3" }] }
              ],
              events: [
                { tick: 0, line: 13, phase: "Pickles args & sends to 4 OS processes", running: ["main"], ready: [], timers: [], waiting: [], offload: ["P0..P3"], done: [], log: { text: "Dispatched 4 CPU tasks to ProcessPool", type: "info" } },
                { tick: 12, line: 16, phase: "All 4 CPU cores compute in parallel; Event Loop stays 0ms lag!", running: [], ready: [], timers: [], waiting: ["main awaiting IPC"], offload: ["P0 (C0)", "P1 (C1)", "P2 (C2)", "P3 (C3)"], done: [], log: { text: "4 cores running in parallel!", type: "ok" } },
                { tick: 24, line: 17, phase: "Results unpickled back into Event Loop", running: ["main"], ready: [], timers: [], waiting: [], offload: [], done: ["P0..P3"], log: { text: "4-core CPU sums computed: 4", type: "ok" } }
              ]
            }
          }
        },
        mentalModel: "Processes give each worker its own Python interpreter and CPU core, bypassing the GIL completely.",
        internals: "Args and return values are serialized with <code>pickle</code>; keep payloads compact and guard entrypoints with <code>if __name__ == '__main__':</code>.",
        gotcha: {
          badTitle: "Crash: Submitting lambda or missing __main__ guard",
          badCode: `pool.submit(lambda x: x * 2, 5)  # PicklingError!`,
          badWhy: "Lambdas and local closures cannot be pickled across processes.",
          goodTitle: "Top-level function + __main__ guard",
          goodCode: `def compute(x): return x * 2
if __name__ == "__main__":
    asyncio.run(main())`,
          goodWhy: "Clean spawning on Windows, macOS, and Linux."
        },
        quiz: {
          question: "Why must functions passed to `ProcessPoolExecutor` be defined at module top level?",
          options: [
            "Syntax forbids nested defs",
            "Callables and arguments must be pickled across processes",
            "To avoid warnings",
            "To save 2KB RAM"
          ],
          correctIndex: 1,
          explanation: "ProcessPoolExecutor serializes callables using pickle."
        }
      },
      {
        id: "l6_contextvars",
        title: "Context variables",
        summary: "`contextvars.ContextVar` gives every concurrent Task its own isolated request context (`request_id`, `trace_id`) across `await` boundaries.",
        sim: {
          engine: "timeline",
          defaultScenario: "isolated_ctx",
          scenarios: {
            isolated_ctx: {
              label: "Isolated Per-Task Request IDs",
              badge: "ok",
              maxTick: 24,
              cores: 1,
              code: `import asyncio
from contextvars import ContextVar

request_id: ContextVar[str] = ContextVar("request_id", default="-")


async def db_step() -> None:
    await asyncio.sleep(0.5)
    print("db_step sees request_id =", request_id.get())


async def handle_request(rid: str) -> None:
    tok = request_id.set(rid)
    try:
        await db_step()
    finally:
        request_id.reset(tok)


async def main() -> None:
    await asyncio.gather(handle_request("REQ-A1"), handle_request("REQ-B2"))


if __name__ == "__main__":
    asyncio.run(main())`,
              tasks: [
                { id: "r1", name: "Req A ('REQ-A1')", segments: [{ start: 0, end: 4, kind: "cpu", label: "SET A1" }, { start: 4, end: 18, kind: "io", label: "CTX=A1" }, { start: 18, end: 22, kind: "cpu", label: "GET A1" }] },
                { id: "r2", name: "Req B ('REQ-B2')", segments: [{ start: 4, end: 8, kind: "cpu", label: "SET B2" }, { start: 8, end: 20, kind: "io", label: "CTX=B2" }, { start: 20, end: 24, kind: "cpu", label: "GET B2" }] }
              ],
              events: [
                { tick: 0, line: 13, phase: "Req A sets request_id='REQ-A1' in its Task Context", running: ["Req A"], ready: ["Req B"], timers: [], waiting: [], done: [], log: { text: "Task A Context -> REQ-A1", type: "info" } },
                { tick: 4, line: 13, phase: "Req B sets 'REQ-B2' — zero overwrite of Req A!", running: ["Req B"], ready: [], timers: ["Req A (0.5s)", "Req B (0.5s)"], waiting: [], done: [], log: { text: "Task B Context -> REQ-B2", type: "info" } },
                { tick: 19, line: 9, phase: "Req A resumes -> prints exact 'REQ-A1'", running: ["Req A"], ready: [], timers: [], waiting: [], done: ["Req A"], log: { text: "db_step sees request_id = REQ-A1", type: "ok" } },
                { tick: 22, line: 9, phase: "Req B resumes -> prints exact 'REQ-B2'", running: ["Req B"], ready: [], timers: [], waiting: [], done: ["Req A", "Req B"], log: { text: "db_step sees request_id = REQ-B2", type: "ok" } }
              ]
            }
          }
        },
        mentalModel: "<code>threading.local()</code> fails when 500 requests share 1 thread. <code>ContextVar</code> gives each Task its own isolated backpack across every <code>await</code>.",
        internals: "<code>create_task()</code> copies the parent's HAMT-backed <code>Context</code> in O(1) structural sharing.",
        gotcha: {
          badTitle: "Security Bug: threading.local() in async middleware",
          badCode: `tls = threading.local()
tls.user_id = req.user_id  # Overwritten by concurrent requests!`,
          badWhy: "Cross-request user/tenant data leakage!",
          goodTitle: "Use ContextVar + reset(token)",
          goodCode: `tok = user_ctx.set(req.user_id)
try: await next()
finally: user_ctx.reset(tok)`,
          goodWhy: "Task-isolated and cleanly restored."
        },
        quiz: {
          question: "Why does `threading.local()` break in asyncio web servers?",
          options: [
            "SyntaxError",
            "Concurrent tasks share the same OS thread, overwriting each other's thread-local state",
            "10x slower",
            "Linux only"
          ],
          correctIndex: 1,
          explanation: "All coroutines on an event loop execute on one thread."
        }
      },
      {
        id: "l6_loop_internals",
        title: "Event loop internals and scheduling",
        summary: "Explore `_ready` deque (`call_soon`), `_scheduled` min-heap (`call_later`), and cross-thread wakeups via `call_soon_threadsafe()` + self-pipe socket.",
        sim: {
          engine: "timeline",
          defaultScenario: "callbacks",
          scenarios: {
            callbacks: {
              label: "call_soon + call_later + call_soon_threadsafe",
              badge: "info",
              maxTick: 28,
              cores: 1,
              code: `import asyncio
import threading


async def main() -> None:
    loop = asyncio.get_running_loop()
    done = asyncio.Event()

    loop.call_soon(print, "1. _ready deque callback")
    loop.call_later(0.8, print, "2. _scheduled timer heap callback")

    def external_thread() -> None:
        loop.call_soon_threadsafe(done.set)  # Wakes selector via self-pipe!

    threading.Thread(target=external_thread, daemon=True).start()
    await done.wait()
    print("3. Woken safely from external thread!")


if __name__ == "__main__":
    asyncio.run(main())`,
              tasks: [
                { id: "q", name: "_ready (deque)", segments: [{ start: 0, end: 4, kind: "cpu", label: "POPLEFT()" }, { start: 10, end: 13, kind: "cpu", label: "TIMER->READY" }] },
                { id: "h", name: "_scheduled (heap)", segments: [{ start: 0, end: 10, kind: "io", label: "MIN-HEAP 0.8s" }] },
                { id: "ts", name: "External Thread", segments: [{ start: 14, end: 18, kind: "thread", label: "SELF-PIPE" }, { start: 18, end: 24, kind: "cpu", label: "DONE.SET()" }] }
              ],
              events: [
                { tick: 0, line: 9, phase: "call_soon pushes onto _ready deque -> runs next tick", running: ["call_soon"], ready: [], timers: ["call_later (0.8s)"], waiting: [], done: [], log: { text: "1. _ready deque callback", type: "ok" } },
                { tick: 10, line: 10, phase: "Min-heap timer expires -> moved to _ready", running: ["call_later"], ready: [], timers: [], waiting: ["main (done.wait)"], done: ["call_soon"], log: { text: "2. _scheduled timer heap callback", type: "ok" } },
                { tick: 16, line: 13, phase: "External thread writes byte to self-pipe -> wakes selector!", running: ["done.set"], ready: ["main"], timers: [], waiting: [], offload: ["external_thread"], done: ["call_soon", "call_later"], log: { text: "3. Woken safely from external thread!", type: "ok" } }
              ]
            }
          }
        },
        mentalModel: "A fast conveyor (<code>_ready</code>), an alarm-clock min-heap (<code>_scheduled</code>), and a doorbell wire (<code>_ssock</code> self-pipe) so external threads can wake a sleeping selector.",
        internals: "<code>uvloop</code> replaces CPython's Python loop with Cython + <code>libuv</code> for 2–4x lower callback overhead.",
        gotcha: {
          badTitle: "Thread-Safety Crash: Calling queue.put_nowait() from a thread",
          badCode: `def bg_thread():
    q.put_nowait(item)  # NOT thread-safe!`,
          badWhy: "Corrupts internal loop structures and doesn't wake the selector.",
          goodTitle: "Cross-thread bridge",
          goodCode: `loop.call_soon_threadsafe(q.put_nowait, item)`,
          goodWhy: "Thread-safe queue insertion + immediate self-pipe wakeup."
        },
        quiz: {
          question: "Which function safely schedules work onto an event loop from another OS thread?",
          options: ["create_task()", "loop.call_soon()", "loop.call_soon_threadsafe()", "queue.put_nowait()"],
          correctIndex: 2,
          explanation: "call_soon_threadsafe safely enqueues and wakes the selector."
        }
      },
      {
        id: "l6_backpressure",
        title: "Backpressure and flow control",
        summary: "When producers write faster than slow TCP clients read, `await writer.drain()` pauses the producer whenever the write buffer hits its high-watermark.",
        sim: {
          engine: "sync_primitive",
          primitive: "queue_belt",
          defaultScenario: "drain_flow",
          scenarios: {
            drain_flow: {
              label: "StreamWriter.drain() High-Watermark Pause",
              badge: "ok",
              maxTick: 28,
              cores: 1,
              code: `import asyncio


async def handle_client(reader: asyncio.StreamReader, writer: asyncio.StreamWriter) -> None:
    try:
        for i in range(5):
            chunk = b"X" * 32_768
            writer.write(chunk)   # Synchronous buffer append!
            await writer.drain()  # Pauses ONLY if buffer > high-watermark
            print(f"Sent chunk {i}")
    finally:
        writer.close()
        await writer.wait_closed()


async def main() -> None:
    srv = await asyncio.start_server(handle_client, "127.0.0.1", 0)
    port = srv.sockets[0].getsockname()[1]
    r, w = await asyncio.open_connection("127.0.0.1", port)
    while await r.read(16_384):
        await asyncio.sleep(0.2)
    w.close(); srv.close()


if __name__ == "__main__":
    asyncio.run(main())`,
              tasks: [
                { id: "wr", name: "writer.write()", segments: [{ start: 0, end: 8, kind: "cpu", label: "BUF OK" }, { start: 8, end: 18, kind: "waiting", label: "drain() PAUSE" }, { start: 18, end: 26, kind: "cpu", label: "RESUME" }] },
                { id: "net", name: "Slow TCP Client", segments: [{ start: 0, end: 18, kind: "io", label: "FLUSHING TCP" }, { start: 18, end: 26, kind: "io", label: "LOW MARK" }] }
              ],
              events: [
                { tick: 0, line: 8, phase: "Buffer under 64KB high-watermark -> drain() returns fast", running: ["writer"], ready: [], timers: [], waiting: ["TCP socket flushing"], done: [], log: { text: "Sent chunk 0, 1", type: "info" } },
                { tick: 8, line: 9, phase: "Buffer exceeded high-watermark -> await writer.drain() PAUSES!", running: [], ready: [], timers: [], waiting: ["writer (backpressure pause)", "TCP slow client"], done: [], log: { text: "HIGH WATERMARK: Pausing writer until client reads!", type: "warn" } },
                { tick: 18, line: 10, phase: "Socket drained below low-watermark -> writer resumes!", running: ["writer"], ready: [], timers: [], waiting: [], done: ["writer"], log: { text: "LOW WATERMARK: Sent chunks 2..4 safely", type: "ok" } }
              ]
            }
          }
        },
        mentalModel: "Pouring into a funnel: pause when it reaches the rim (high-watermark) and resume when it drops (low-watermark).",
        internals: "<code>writer.write()</code> is synchronous and never yields; without <code>await writer.drain()</code>, slow clients buffer gigabytes in RAM.",
        gotcha: {
          badTitle: "OOM Bug: Calling writer.write() without drain()",
          badCode: `for chunk in huge_stream:
    writer.write(chunk)  # Buffers entire file in RAM!`,
          badWhy: "No flow control against slow consumers.",
          goodTitle: "Pair write() with await drain()",
          goodCode: `writer.write(chunk)
await writer.drain()`,
          goodWhy: "Caps per-connection buffer memory."
        },
        quiz: {
          question: "Why is `await writer.drain()` needed after `writer.write(chunk)`?",
          options: [
            "write() doesn't queue data",
            "write() buffers synchronously; drain() applies backpressure when the write buffer hits its high-watermark",
            "drain() closes the socket",
            "drain() compresses bytes"
          ],
          correctIndex: 1,
          explanation: "drain() suspends the writer until the OS socket drains below the low-watermark."
        }
      }
    ]
  },
  {
    id: 7,
    title: "Level 7 — Real-world Backend Development",
    badge: "Backend",
    description: "Build high-throughput backends: FastAPI async vs def, HTTPX AsyncClient, Async SQLAlchemy + Postgres, Redis pipelines, pooling, WebSockets/SSE, and workers.",
    topics: [
      {
        id: "l7_fastapi",
        title: "FastAPI async endpoints",
        summary: "`async def` endpoints execute on the Uvicorn event loop (fast for `await` I/O, deadly if blocking!). Plain `def` endpoints are auto-offloaded to AnyIO's 40-thread pool.",
        sim: {
          engine: "architecture",
          arch: "fastapi",
          defaultScenario: "async_good",
          scenarios: {
            async_good: {
              label: "async def + await (Event Loop)",
              badge: "ok",
              maxTick: 26,
              cores: 1,
              code: `import asyncio
from fastapi import FastAPI

app = FastAPI()


async def fake_async_db(user_id: int) -> dict:
    await asyncio.sleep(1.5)
    return {"id": user_id, "tier": "pro"}


@app.get("/users/{user_id}")
async def get_user(user_id: int) -> dict:
    user = await fake_async_db(user_id)
    return user`,
              tasks: [
                { id: "r1", name: "Req 1 (async)", segments: [{ start: 0, end: 3, kind: "cpu" }, { start: 3, end: 18, kind: "io", label: "BG DB I/O" }, { start: 18, end: 20, kind: "cpu", label: "200" }] },
                { id: "r2", name: "Req 2 (async)", segments: [{ start: 3, end: 6, kind: "cpu" }, { start: 6, end: 20, kind: "io", label: "BG DB I/O" }, { start: 20, end: 22, kind: "cpu", label: "200" }] },
                { id: "r3", name: "Req 3 (async)", segments: [{ start: 6, end: 9, kind: "cpu" }, { start: 9, end: 22, kind: "io", label: "BG DB I/O" }, { start: 22, end: 24, kind: "cpu", label: "200" }] }
              ],
              events: [
                { tick: 0, line: 13, phase: "Uvicorn loop multiplexes Req 1..3 cleanly", running: ["Req 1"], ready: ["Req 2", "Req 3"], timers: [], waiting: [], done: [], log: { text: "Direct event loop — zero thread overhead!", type: "ok" } },
                { tick: 18, line: 15, phase: "All 3 served concurrently in ~2.0s!", running: [], ready: [], timers: [], waiting: [], done: ["Req 1", "Req 2", "Req 3"], log: { text: "3x HTTP 200 OK", type: "ok" } }
              ]
            },
            sync_offload: {
              label: "def route (AnyIO 40-Thread Pool)",
              badge: "info",
              maxTick: 26,
              cores: 1,
              code: `import time
from fastapi import FastAPI

app = FastAPI()


def sync_db_query(user_id: int) -> dict:
    time.sleep(1.5)  # Blocking sync driver (psycopg2/requests)
    return {"id": user_id}


@app.get("/legacy/{user_id}")
def get_user_sync(user_id: int) -> dict:
    # FastAPI auto-runs plain 'def' in AnyIO threadpool!
    return sync_db_query(user_id)`,
              tasks: [
                { id: "loop", name: "Uvicorn Loop", segments: [{ start: 0, end: 3, kind: "cpu", label: "OFFLOAD" }, { start: 3, end: 22, kind: "io", label: "FREE!" }] },
                { id: "t1", name: "AnyIO Thread 1", segments: [{ start: 2, end: 20, kind: "thread", label: "SYNC DB" }] },
                { id: "t2", name: "AnyIO Thread 2", segments: [{ start: 3, end: 21, kind: "thread", label: "SYNC DB" }] }
              ],
              events: [
                { tick: 2, line: 13, phase: "FastAPI offloads 'def' route to AnyIO threadpool", running: ["Uvicorn Loop"], ready: [], timers: [], waiting: [], offload: ["AnyIO T1", "AnyIO T2"], done: [], log: { text: "Event loop stays free while threads block!", type: "info" } }
              ]
            },
            blocking_trap: {
              label: "TRAP: async def + requests.get()",
              badge: "danger",
              maxTick: 28,
              cores: 1,
              code: `import requests
from fastapi import FastAPI

app = FastAPI()


@app.get("/trap")
async def broken_route() -> dict:
    # FATAL: No thread offload! Freezes Uvicorn's event loop!
    return requests.get("https://slow-api.example.com").json()`,
              tasks: [
                { id: "bad", name: "Req 1 (requests)", segments: [{ start: 0, end: 24, kind: "blocked", label: "FREEZES LOOP!" }] },
                { id: "other", name: "Req 2..100", segments: [{ start: 0, end: 24, kind: "blocked", label: "ALL FROZEN!" }] }
              ],
              events: [
                { tick: 2, line: 10, phase: "requests.get() halts Uvicorn's single event-loop thread!", running: ["Req 1"], ready: ["Req 2..100"], timers: [], waiting: [], done: [], loopBlocked: true, log: { text: "CRITICAL: Entire FastAPI worker frozen!", type: "err" } }
              ]
            }
          }
        },
        mentalModel: "Use <code>async def</code> when calling <code>await</code> libraries; use plain <code>def</code> (or <code>to_thread</code>) when calling blocking sync SDKs.",
        internals: "AnyIO's default thread limiter is 40 threads per worker process.",
        gotcha: {
          badTitle: "Outage: Sync boto3/requests inside async def",
          badCode: `async def upload():
    s3_boto3.upload_file(...)  # Freezes /health & all routes!`,
          badWhy: "Stalls the entire event loop.",
          goodTitle: "Offload with to_thread or use async SDK",
          goodCode: `await asyncio.to_thread(s3_boto3.upload_file, ...)`,
          goodWhy: "Keeps the event loop completely unblocked."
        },
        quiz: {
          question: "Which FastAPI signature keeps the event loop unblocked when calling synchronous `requests.get()`?",
          options: [
            "async def route(): return requests.get(url).json()",
            "def route(): return requests.get(url).json()",
            "async def route(): await requests.get(url)",
            "Both freeze equally"
          ],
          correctIndex: 1,
          explanation: "FastAPI automatically runs synchronous `def` routes in the AnyIO threadpool."
        }
      },
      {
        id: "l7_httpx",
        title: "HTTPX AsyncClient",
        summary: "Share one long-lived `httpx.AsyncClient` across requests (via `lifespan`) to reuse warm TCP/TLS connections and bound open sockets.",
        sim: {
          engine: "architecture",
          arch: "httpx_pool",
          defaultScenario: "shared_client",
          scenarios: {
            shared_client: {
              label: "Shared AsyncClient (Warm Keep-Alive Pool)",
              badge: "ok",
              maxTick: 24,
              cores: 1,
              code: `import asyncio
import httpx


async def main() -> None:
    limits = httpx.Limits(max_connections=100, max_keepalive_connections=20)
    timeout = httpx.Timeout(5.0, connect=2.0)
    async with httpx.AsyncClient(limits=limits, timeout=timeout) as client:
        # Warm connection pool reused across all concurrent calls!
        resps = await asyncio.gather(
            client.get("https://httpbin.org/uuid"),
            client.get("https://httpbin.org/uuid"),
            client.get("https://httpbin.org/uuid"),
        )
        print("Status codes:", [r.status_code for r in resps])


if __name__ == "__main__":
    asyncio.run(main())`,
              tasks: [
                { id: "c1", name: "Req 1 (Warm)", segments: [{ start: 0, end: 8, kind: "io", label: "KEEP-ALIVE" }] },
                { id: "c2", name: "Req 2 (Warm)", segments: [{ start: 2, end: 10, kind: "io", label: "KEEP-ALIVE" }] },
                { id: "c3", name: "Req 3 (Warm)", segments: [{ start: 4, end: 12, kind: "io", label: "KEEP-ALIVE" }] }
              ],
              events: [
                { tick: 0, line: 10, phase: "Shared AsyncClient reuses warm TCP+TLS sockets", running: ["main"], ready: [], timers: [], waiting: ["HTTPX Pool (3 streams)"], done: [], log: { text: "0ms TLS handshake — warm sockets reused!", type: "ok" } },
                { tick: 13, line: 15, phase: "All 3 HTTP 200s complete cleanly", running: ["main"], ready: [], timers: [], waiting: [], done: ["Req 1", "Req 2", "Req 3"], log: { text: "Status codes: [200, 200, 200]", type: "ok" } }
              ]
            },
            per_req: {
              label: "Trap: New AsyncClient() Per Request",
              badge: "danger",
              maxTick: 32,
              cores: 1,
              code: `import asyncio
import httpx


async def fetch_bad(url: str) -> int:
    # TERRIBLE: New TCP + TLS handshake + TIME_WAIT port on every call!
    async with httpx.AsyncClient() as client:
        resp = await client.get(url)
        return resp.status_code


async def main() -> None:
    print(await asyncio.gather(*(fetch_bad("https://httpbin.org/uuid") for _ in range(3))))


if __name__ == "__main__":
    asyncio.run(main())`,
              tasks: [
                { id: "c1", name: "Req 1 (Cold)", segments: [{ start: 0, end: 10, kind: "blocked", label: "TCP+TLS" }, { start: 10, end: 18, kind: "io", label: "HTTP" }] },
                { id: "c2", name: "Req 2 (Cold)", segments: [{ start: 2, end: 12, kind: "blocked", label: "TCP+TLS" }, { start: 12, end: 20, kind: "io", label: "HTTP" }] }
              ],
              events: [
                { tick: 0, line: 7, phase: "Every request repeats expensive TCP + TLS handshake!", running: ["Req 1", "Req 2"], ready: [], timers: [], waiting: ["TLS Handshakes"], done: [], log: { text: "Wasting ~200ms CPU & leaking TIME_WAIT sockets!", type: "err" } }
              ]
            }
          }
        },
        mentalModel: "Don't buy and scrap a new car for every 1-mile trip—keep a shared fleet of warm keep-alive connections.",
        internals: "Always configure explicit <code>httpx.Timeout</code> and <code>httpx.Limits</code>, and call <code>await client.aclose()</code> on shutdown.",
        gotcha: {
          badTitle: "FD Leak: Never closing module-level AsyncClient",
          badCode: `client = httpx.AsyncClient()  # Never closed!`,
          badWhy: "Leaks sockets across reloads and tests.",
          goodTitle: "Manage inside FastAPI lifespan",
          goodCode: `@asynccontextmanager
async def lifespan(app):
    app.state.http = httpx.AsyncClient(timeout=5.0)
    yield
    await app.state.http.aclose()`,
          goodWhy: "Clean connection reuse and deterministic teardown."
        },
        quiz: {
          question: "Why share `httpx.AsyncClient` across requests instead of creating one per request?",
          options: [
            "AsyncClient only makes 1 call",
            "Reuses TCP/TLS keep-alive connections and avoids port exhaustion",
            "httpx is synchronous",
            "Bypasses DNS"
          ],
          correctIndex: 1,
          explanation: "Pooling eliminates repeated TLS handshakes."
        }
      },
      {
        id: "l7_sqlalchemy",
        title: "Async SQLAlchemy and PostgreSQL",
        summary: "Use `create_async_engine` + `asyncpg` + `async_sessionmaker(expire_on_commit=False)`. NEVER share a single `AsyncSession` across concurrent tasks.",
        sim: {
          engine: "architecture",
          arch: "sqlalchemy",
          defaultScenario: "session_per_task",
          scenarios: {
            session_per_task: {
              label: "One AsyncSession Per Concurrent Task",
              badge: "ok",
              maxTick: 26,
              cores: 1,
              code: `import asyncio
from sqlalchemy import text
from sqlalchemy.ext.asyncio import async_sessionmaker, create_async_engine

engine = create_async_engine("postgresql+asyncpg://user:pass@localhost/app", pool_size=10)
SessionLocal = async_sessionmaker(engine, expire_on_commit=False)


async def fetch_item(item_id: int) -> int:
    async with SessionLocal() as session:  # Dedicated session per task!
        res = await session.execute(text("SELECT :id"), {"id": item_id})
        return res.scalar_one()


async def main() -> None:
    print(await asyncio.gather(fetch_item(1), fetch_item(2)))
    await engine.dispose()


if __name__ == "__main__":
    asyncio.run(main())`,
              tasks: [
                { id: "t1", name: "Task 1 (Sess A)", segments: [{ start: 0, end: 4, kind: "cpu", label: "CHECKOUT" }, { start: 4, end: 16, kind: "io", label: "ASYNCPG" }, { start: 16, end: 20, kind: "cpu", label: "CHECKIN" }] },
                { id: "t2", name: "Task 2 (Sess B)", segments: [{ start: 2, end: 6, kind: "cpu", label: "CHECKOUT" }, { start: 6, end: 18, kind: "io", label: "ASYNCPG" }, { start: 18, end: 22, kind: "cpu", label: "CHECKIN" }] }
              ],
              events: [
                { tick: 0, line: 10, phase: "Each task checks out its own AsyncSession & asyncpg conn", running: ["Task 1", "Task 2"], ready: [], timers: [], waiting: ["Postgres asyncpg"], done: [], log: { text: "Sessions A & B run safely on separate pooled conns", type: "ok" } },
                { tick: 21, line: 16, phase: "Both queries complete & return connections to pool", running: ["main"], ready: [], timers: [], waiting: [], done: ["Task 1", "Task 2"], log: { text: "[1, 2]", type: "ok" } }
              ]
            },
            shared_crash: {
              label: "CRASH: Sharing 1 AsyncSession in gather()",
              badge: "danger",
              maxTick: 22,
              cores: 1,
              code: `import asyncio
from sqlalchemy import text
from sqlalchemy.ext.asyncio import async_sessionmaker, create_async_engine

engine = create_async_engine("postgresql+asyncpg://user:pass@localhost/app")
SessionLocal = async_sessionmaker(engine, expire_on_commit=False)


async def main() -> None:
    async with SessionLocal() as session:
        # CRASH! asyncpg allows 1 operation per connection at a time!
        await asyncio.gather(
            session.execute(text("SELECT 1")),
            session.execute(text("SELECT 2")),
        )`,
              tasks: [
                { id: "q1", name: "gather q1", segments: [{ start: 0, end: 8, kind: "io", label: "USING CONN" }] },
                { id: "q2", name: "gather q2", segments: [{ start: 2, end: 10, kind: "blocked", label: "CRASH!" }] }
              ],
              events: [
                { tick: 2, line: 13, phase: "asyncpg rejects concurrent queries on 1 AsyncSession!", running: [], ready: [], timers: [], waiting: [], done: [], log: { text: "InterfaceError: another operation is in progress", type: "err" } }
              ]
            }
          }
        },
        mentalModel: "A DB session is a single-lane phone call. Two tasks talking on the same <code>AsyncSession</code> simultaneously garbles the Postgres protocol.",
        internals: "Always set <code>expire_on_commit=False</code> and use <code>selectinload()</code> so accessing attributes never triggers forbidden lazy sync I/O (<code>MissingGreenlet</code>).",
        gotcha: {
          badTitle: "Crash: Implicit lazy loading in async",
          badCode: `user = await session.get(User, 1)
return user.orders  # MissingGreenlet error!`,
          badWhy: "Lazy relationship access tries implicit sync I/O.",
          goodTitle: "Eager load with selectinload()",
          goodCode: `stmt = select(User).options(selectinload(User.orders)).where(User.id == 1)`,
          goodWhy: "Loads relationships cleanly in async queries."
        },
        quiz: {
          question: "What happens if two tasks in `asyncio.gather()` share the same SQLAlchemy `AsyncSession`?",
          options: [
            "Multiplexed cleanly",
            "Fails with concurrency errors because a single asyncpg connection handles one operation at a time",
            "Creates a second DB",
            "Skips the second query"
          ],
          correctIndex: 1,
          explanation: "Each concurrent task must use its own AsyncSession."
        }
      },
      {
        id: "l7_redis",
        title: "Redis async operations",
        summary: "Use `redis.asyncio` with pooled connections and `pipeline()` to batch N commands into a single network round-trip.",
        sim: {
          engine: "architecture",
          arch: "redis_pipe",
          defaultScenario: "pipeline",
          scenarios: {
            pipeline: {
              label: "Pipeline (1 Network RTT vs 3 RTTs)",
              badge: "ok",
              maxTick: 24,
              cores: 1,
              code: `import asyncio
import redis.asyncio as redis


async def main() -> None:
    r = redis.from_url("redis://localhost:6379", decode_responses=True)
    async with r.pipeline(transaction=True) as pipe:
        pipe.incr("page_hits")
        pipe.set("status", "healthy")
        pipe.lpush("audit", "login:42")
        results = await pipe.execute()  # Single TCP round-trip!
    print("Pipeline results:", results)
    await r.aclose()


if __name__ == "__main__":
    asyncio.run(main())`,
              tasks: [
                { id: "seq", name: "Sequential (3 RTT)", segments: [{ start: 0, end: 8, kind: "io", label: "RTT 1" }, { start: 8, end: 16, kind: "io", label: "RTT 2" }, { start: 16, end: 24, kind: "io", label: "RTT 3" }] },
                { id: "pipe", name: "Pipeline (1 RTT!)", segments: [{ start: 0, end: 3, kind: "cpu", label: "BUFFER 3" }, { start: 3, end: 11, kind: "io", label: "1 RTT!" }, { start: 11, end: 13, kind: "cpu", label: "3x FASTER" }] }
              ],
              events: [
                { tick: 0, line: 8, phase: "Commands buffered client-side (0 network calls yet)", running: ["main"], ready: [], timers: [], waiting: [], done: [], log: { text: "Buffered 3 Redis commands", type: "info" } },
                { tick: 3, line: 11, phase: "pipe.execute() sends all 3 in ONE TCP round-trip", running: [], ready: [], timers: [], waiting: ["Redis TCP (1 RTT)"], done: [], log: { text: "Sent batch in 1 RTT!", type: "ok" } },
                { tick: 12, line: 12, phase: "3x lower latency than sequential awaits", running: ["main"], ready: [], timers: [], waiting: [], done: ["Pipeline"], log: { text: "Pipeline results: [1, True, 1]", type: "ok" } }
              ]
            }
          }
        },
        mentalModel: "Sequential <code>await r.get()</code> loops are 100 separate car trips; <code>pipeline()</code> is one shopping list.",
        internals: "Configure <code>socket_timeout</code> and <code>health_check_interval</code>, and close with <code>await r.aclose()</code> on shutdown.",
        gotcha: {
          badTitle: "N+1 Redis RTTs in a loop",
          badCode: `for uid in ids: vals.append(await r.get(f"k:{uid}"))`,
          badWhy: "Pays network RTT latency on every iteration.",
          goodTitle: "Use mget() or pipeline()",
          goodCode: `vals = await r.mget([f"k:{uid}" for uid in ids])`,
          goodWhy: "10–50x faster."
        },
        quiz: {
          question: "How does `redis.asyncio` `pipeline()` boost throughput?",
          options: [
            "Spawns extra Redis servers",
            "Batches multiple commands into a single network round-trip (RTT)",
            "Stores data in Python globals",
            "Disables TCP"
          ],
          correctIndex: 1,
          explanation: "Pipelining eliminates per-command network RTT waiting."
        }
      },
      {
        id: "l7_conn_pool",
        title: "Connection pooling",
        summary: "Pools reuse a bounded set of warm DB connections (`min_size`..`max_size`) with checkout timeouts—protecting databases during traffic spikes.",
        sim: {
          engine: "architecture",
          arch: "conn_pool",
          defaultScenario: "pooled",
          scenarios: {
            pooled: {
              label: "Bounded Pool (max=3) Protects Postgres",
              badge: "ok",
              maxTick: 28,
              cores: 1,
              code: `import asyncio
import asyncpg


async def run_query(pool: asyncpg.Pool, req_id: int) -> int:
    async with pool.acquire(timeout=5.0) as conn:
        return await conn.fetchval("SELECT $1::int", req_id)


async def main() -> None:
    pool = await asyncpg.create_pool(
        "postgresql://user:pass@localhost/app", min_size=2, max_size=3
    )
    results = await asyncio.gather(*(run_query(pool, i) for i in range(6)))
    print("6 requests served via max 3 connections:", results)
    await pool.close()


if __name__ == "__main__":
    asyncio.run(main())`,
              tasks: [
                { id: "c1", name: "Conn #1", segments: [{ start: 0, end: 10, kind: "io", label: "REQ 0" }, { start: 10, end: 20, kind: "io", label: "REQ 3" }] },
                { id: "c2", name: "Conn #2", segments: [{ start: 0, end: 11, kind: "io", label: "REQ 1" }, { start: 11, end: 22, kind: "io", label: "REQ 4" }] },
                { id: "c3", name: "Conn #3", segments: [{ start: 0, end: 12, kind: "io", label: "REQ 2" }, { start: 12, end: 24, kind: "io", label: "REQ 5" }] },
                { id: "wait", name: "Pool Wait Queue", segments: [{ start: 0, end: 10, kind: "waiting", label: "REQ 3,4,5 WAIT" }, { start: 12, end: 26, kind: "cpu", label: "ALL SERVED" }] }
              ],
              events: [
                { tick: 0, line: 6, phase: "Req 0–2 take 3 warm conns; Req 3–5 wait cleanly in pool queue", running: ["Req 0..2"], ready: [], timers: [], waiting: ["Req 3..5 (pool.acquire)", "Postgres (3 conns)"], done: [], log: { text: "DB capped at max 3 connections", type: "info" } },
                { tick: 11, line: 7, phase: "Connections released -> Req 3–5 reuse warm TCP sockets!", running: ["Req 3..5"], ready: [], timers: [], waiting: ["Postgres (3 conns)"], done: ["Req 0..2"], log: { text: "Warm socket reuse — 0 handshake overhead!", type: "ok" } },
                { tick: 25, line: 15, phase: "All 6 completed & pool closed", running: ["main"], ready: [], timers: [], waiting: [], done: ["Req 0..5"], log: { text: "6 requests served via max 3 connections: [0, 1, 2, 3, 4, 5]", type: "ok" } }
              ]
            }
          }
        },
        mentalModel: "Budget <code>workers × pool_max_size</code> safely below Postgres's <code>max_connections</code> (or place PgBouncer in front).",
        internals: "Always configure <code>timeout</code> (fail fast when saturated), <code>pool_recycle</code>, and pre-ping health checks.",
        gotcha: {
          badTitle: "Pool Math Outage: 20 workers × max_size=20 = 400 conns",
          badCode: `# Crashes Postgres with 'too many clients already' at max_connections=100!`,
          badWhy: "Each worker process opens its own independent pool.",
          goodTitle: "Budget total connections across all workers",
          goodCode: `# 8 workers × max_size=10 = 80 conns < 100 max_connections`,
          goodWhy: "Prevents DB connection exhaustion under load."
        },
        quiz: {
          question: "8 async workers each have `pool_size=15, max_overflow=10`. Max possible DB connections?",
          options: ["25", "8 × 25 = 200", "15", "8"],
          correctIndex: 1,
          explanation: "Each worker process maintains its own pool."
        }
      },
      {
        id: "l7_ws_sse",
        title: "WebSockets and SSE",
        summary: "Use SSE for unidirectional server-to-client streams (like LLM tokens) and WebSockets with independent reader/writer tasks + per-client outbound queues for full-duplex chat.",
        sim: {
          engine: "architecture",
          arch: "ws_sse",
          defaultScenario: "ws_duplex",
          scenarios: {
            ws_duplex: {
              label: "WebSocket Full-Duplex (Reader + Writer Tasks)",
              badge: "ok",
              maxTick: 28,
              cores: 1,
              code: `import asyncio
from fastapi import FastAPI, WebSocket

app = FastAPI()


async def reader_loop(ws: WebSocket, out_q: asyncio.Queue[str]) -> None:
    while True:
        msg = await ws.receive_text()
        await out_q.put(f"echo:{msg}")


async def writer_loop(ws: WebSocket, out_q: asyncio.Queue[str]) -> None:
    while True:
        msg = await out_q.get()
        await ws.send_text(msg)


@app.websocket("/ws")
async def ws_endpoint(ws: WebSocket) -> None:
    await ws.accept()
    out_q: asyncio.Queue[str] = asyncio.Queue(maxsize=50)
    async with asyncio.TaskGroup() as tg:
        tg.create_task(reader_loop(ws, out_q))
        tg.create_task(writer_loop(ws, out_q))`,
              tasks: [
                { id: "rd", name: "reader_loop()", segments: [{ start: 0, end: 8, kind: "io", label: "RECV WAIT" }, { start: 8, end: 11, kind: "cpu", label: "PUT Q" }, { start: 11, end: 26, kind: "io", label: "RECV WAIT" }] },
                { id: "wr", name: "writer_loop()", segments: [{ start: 0, end: 11, kind: "io", label: "WAIT Q" }, { start: 11, end: 15, kind: "cpu", label: "SEND" }, { start: 15, end: 26, kind: "io", label: "WAIT Q" }] }
              ],
              events: [
                { tick: 0, line: 23, phase: "TaskGroup runs full-duplex reader & writer concurrently", running: ["reader_loop", "writer_loop"], ready: [], timers: [], waiting: ["WebSocket fd"], done: [], log: { text: "WebSocket accepted (full-duplex)", type: "info" } },
                { tick: 9, line: 10, phase: "Client frame arrives -> pushed to bounded outbound queue", running: ["reader_loop"], ready: ["writer_loop"], timers: [], waiting: [], done: [], log: { text: "Received client message -> queued", type: "ok" } },
                { tick: 13, line: 16, phase: "writer_loop sends frame while reader keeps listening", running: ["writer_loop"], ready: [], timers: [], waiting: ["reader_loop (recv)"], done: [], log: { text: "Sent echo frame!", type: "ok" } }
              ]
            }
          }
        },
        mentalModel: "SSE = radio broadcast over HTTP (great for AI streaming). WebSocket = full-duplex phone call.",
        internals: "Isolate slow WebSocket clients using bounded per-client outbound queues (<code>put_nowait</code> + disconnect on <code>QueueFull</code>) to prevent head-of-line blocking.",
        gotcha: {
          badTitle: "Head-of-Line Blocking in broadcast loop",
          badCode: `for ws in clients: await ws.send_text(msg)  # 1 slow client stalls 1,000 others!`,
          badWhy: "A dead mobile socket freezes the entire broadcast loop.",
          goodTitle: "Per-client bounded Queue + drop slow clients",
          goodCode: `try: client_q.put_nowait(msg)
except asyncio.QueueFull: disconnect(client_q)`,
          goodWhy: "Keeps healthy clients lag-free."
        },
        quiz: {
          question: "Why is SSE often preferred over WebSockets for LLM token streaming?",
          options: [
            "Supports binary audio",
            "LLM streaming is server-to-client over standard HTTP, making SSE simpler, proxy-friendly, and auto-reconnecting",
            "Needs no event loop",
            "WebSockets forbid UTF-8"
          ],
          correctIndex: 1,
          explanation: "Unidirectional HTTP SSE fits token streaming cleanly."
        }
      },
      {
        id: "l7_bg_workers",
        title: "Async background workers",
        summary: "Return `202 Accepted` in <1ms and hand slow jobs to a bounded worker pool—or a durable Redis broker (ARQ/Taskiq) when jobs must survive restarts.",
        sim: {
          engine: "architecture",
          arch: "worker_pool",
          defaultScenario: "bg_workers",
          scenarios: {
            bg_workers: {
              label: "Fast 202 Accepted → Async Worker Pool",
              badge: "ok",
              maxTick: 28,
              cores: 1,
              code: `import asyncio


async def worker(wid: int, queue: asyncio.Queue[str]) -> None:
    while True:
        job = await queue.get()
        try:
            await asyncio.sleep(1.4)
            print(f"Worker-{wid}: finished {job}")
        finally:
            queue.task_done()


async def main() -> None:
    q: asyncio.Queue[str] = asyncio.Queue(maxsize=100)
    workers = [asyncio.create_task(worker(i, q)) for i in range(2)]
    await q.put("email:welcome")
    await q.put("invoice:pdf")
    print("HTTP 202 Accepted returned immediately!")
    await q.join()
    for w in workers:
        w.cancel()


if __name__ == "__main__":
    asyncio.run(main())`,
              tasks: [
                { id: "api", name: "POST /jobs", segments: [{ start: 0, end: 3, kind: "cpu", label: "PUT + 202!" }] },
                { id: "w1", name: "Worker-0", segments: [{ start: 3, end: 18, kind: "io", label: "EMAIL" }, { start: 18, end: 21, kind: "cpu", label: "DONE" }] },
                { id: "w2", name: "Worker-1", segments: [{ start: 4, end: 19, kind: "io", label: "PDF" }, { start: 19, end: 22, kind: "cpu", label: "DONE" }] }
              ],
              events: [
                { tick: 0, line: 19, phase: "API enqueues jobs & returns 202 immediately!", running: ["main"], ready: ["Worker-0", "Worker-1"], timers: [], waiting: [], done: ["POST /jobs (202)"], log: { text: "HTTP 202 Accepted returned immediately!", type: "ok" } },
                { tick: 10, line: 8, phase: "Workers process background jobs concurrently", running: [], ready: [], timers: ["Worker-0 (1.4s)", "Worker-1 (1.4s)"], waiting: ["q.join()"], done: [], log: { text: "Workers processing email & PDF...", type: "info" } },
                { tick: 21, line: 21, phase: "q.join() completes & workers cancel cleanly", running: ["main"], ready: [], timers: [], waiting: [], done: ["Worker-0", "Worker-1"], log: { text: "Worker-0 & Worker-1 finished all jobs", type: "ok" } }
              ]
            }
          }
        },
        mentalModel: "In-memory queues are fast for ephemeral metrics; durable Redis queues (ARQ/Taskiq) are essential for billing/emails that must survive crashes.",
        internals: "Always start and drain in-process workers inside FastAPI's <code>lifespan</code>.",
        gotcha: {
          badTitle: "Data Loss: Critical jobs in in-memory asyncio.Queue",
          badCode: `await billing_queue.put(invoice)  # Lost on pod restart!`,
          badWhy: "Process RAM vanishes on deploy or OOM.",
          goodTitle: "Durable async broker for critical jobs",
          goodCode: `await arq_redis.enqueue_job("send_invoice", order_id)`,
          goodWhy: "Survives restarts with retries & dead-letter queues."
        },
        quiz: {
          question: "When should you use a durable async broker (ARQ/Redis) instead of `asyncio.Queue`?",
          options: [
            "Never",
            "Whenever jobs must survive process restarts or scale across multiple containers",
            "Only for CPU work",
            "Only for SQLite"
          ],
          correctIndex: 1,
          explanation: "In-memory asyncio.Queue does not persist across restarts."
        }
      }
    ]
  },
  {
    id: 8,
    title: "Level 8 — Async AI and Agentic Applications",
    badge: "AI & Agents",
    description: "Build fast LLM & Agentic systems: concurrent LLM calls, parallel RAG, LangChain async, LangGraph parallel nodes, multi-agent orchestration, streaming, and RPM/TPM rate limiting.",
    topics: [
      {
        id: "l8_concurrent_llm",
        title: "Concurrent LLM API calls",
        summary: "LLM APIs spend 99% of wall time waiting on remote GPU inference. Running concurrent calls with `AsyncOpenAI` + `Semaphore` cuts batch latency dramatically.",
        sim: {
          engine: "timeline",
          defaultScenario: "concurrent_llm",
          scenarios: {
            concurrent_llm: {
              label: "8 Prompts with Semaphore(4) (4x Faster)",
              badge: "ok",
              maxTick: 28,
              cores: 1,
              code: `import asyncio
from openai import AsyncOpenAI


async def ask_llm(client: AsyncOpenAI, sem: asyncio.Semaphore, prompt: str) -> str:
    async with sem:
        resp = await client.responses.create(model="gpt-4o-mini", input=prompt)
        return resp.output_text


async def main() -> None:
    client = AsyncOpenAI(timeout=30.0, max_retries=3)
    sem = asyncio.Semaphore(4)
    prompts = [f"Summarize doc #{i}" for i in range(8)]
    async with asyncio.TaskGroup() as tg:
        tasks = [tg.create_task(ask_llm(client, sem, p)) for p in prompts]
    print("Completed summaries:", len(tasks))
    await client.close()


if __name__ == "__main__":
    asyncio.run(main())`,
              tasks: [
                { id: "p1", name: "Prompts 0..3", segments: [{ start: 0, end: 12, kind: "io", label: "LLM GPU WAIT" }, { start: 12, end: 14, kind: "cpu", label: "OK" }] },
                { id: "p2", name: "Prompts 4..7", segments: [{ start: 0, end: 12, kind: "waiting", label: "SEM QUEUE" }, { start: 12, end: 24, kind: "io", label: "LLM GPU WAIT" }, { start: 24, end: 26, kind: "cpu", label: "OK" }] }
              ],
              events: [
                { tick: 0, line: 7, phase: "Prompts 0..3 awaiting remote LLM inference (4/4 slots)", running: ["main"], ready: [], timers: [], waiting: ["Prompts 0..3 (LLM API)", "Prompts 4..7 (sem)"], done: [], log: { text: "4 concurrent LLM requests in flight", type: "info" } },
                { tick: 12, line: 7, phase: "Wave 1 done -> Prompts 4..7 enter immediately", running: [], ready: [], timers: [], waiting: ["Prompts 4..7 (LLM API)"], done: ["Prompts 0..3"], log: { text: "Wave 1 finished -> Wave 2 active", type: "ok" } },
                { tick: 25, line: 17, phase: "8 LLM calls completed in 2 waves!", running: ["main"], ready: [], timers: [], waiting: [], done: ["Prompts 0..3", "Prompts 4..7"], log: { text: "Completed summaries: 8", type: "ok" } }
              ]
            }
          }
        },
        mentalModel: "Your Python CPU is 99.9% idle waiting on LLM GPUs; asyncio drives dozens of concurrent streams on one process.",
        internals: "Always use async SDK clients (<code>AsyncOpenAI</code>, <code>AsyncAnthropic</code>, <code>client.aio</code>)—never sync <code>OpenAI()</code> inside <code>async def</code>.",
        gotcha: {
          badTitle: "Trap: Sync OpenAI() inside async def",
          badCode: `client = OpenAI()
async def ask(p): return client.responses.create(...)  # Freezes loop 3s!`,
          badWhy: "Blocks every user on that worker during inference.",
          goodTitle: "Use AsyncOpenAI + Semaphore + timeout",
          goodCode: `client = AsyncOpenAI(timeout=30.0, max_retries=3)`,
          goodWhy: "Non-blocking + built-in transient retry handling."
        },
        quiz: {
          question: "50 LLM calls take 2s each. With `Semaphore(10)` and `AsyncOpenAI`, roughly how long does it take?",
          options: ["~100s", "~10s (5 waves × 2s)", "~200s", "~0.1s"],
          correctIndex: 1,
          explanation: "10 concurrent calls per 2s wave completes 50 calls in ~10s."
        }
      },
      {
        id: "l8_parallel_rag",
        title: "Parallel RAG retrieval",
        summary: "Fan out Vector DB, BM25 lexical search, and Redis user memory concurrently with `TaskGroup`, then fuse & stream tokens.",
        sim: {
          engine: "architecture",
          arch: "rag_dag",
          defaultScenario: "parallel_rag",
          scenarios: {
            parallel_rag: {
              label: "Parallel Hybrid RAG (1.4s vs 3.5s)",
              badge: "ok",
              maxTick: 28,
              cores: 1,
              code: `import asyncio


async def embed(q: str) -> list[float]:
    await asyncio.sleep(0.4); return [0.1, 0.2]

async def vector_search(vec: list[float]) -> list[str]:
    await asyncio.sleep(0.9); return ["doc_v1", "doc_v2"]

async def bm25_search(q: str) -> list[str]:
    await asyncio.sleep(0.8); return ["doc_k1"]

async def redis_memory(uid: str) -> list[str]:
    await asyncio.sleep(0.3); return ["prev_turn"]


async def main() -> None:
    vec = await embed("asyncio TaskGroup")
    async with asyncio.timeout(1.5), asyncio.TaskGroup() as tg:
        t_v = tg.create_task(vector_search(vec))
        t_b = tg.create_task(bm25_search("asyncio TaskGroup"))
        t_m = tg.create_task(redis_memory("u-1"))
    print("Fused context:", t_v.result() + t_b.result(), "Mem:", t_m.result())


if __name__ == "__main__":
    asyncio.run(main())`,
              tasks: [
                { id: "emb", name: "1. embed()", segments: [{ start: 0, end: 5, kind: "io", label: "0.4s" }] },
                { id: "vec", name: "2a. vector_search", segments: [{ start: 5, end: 15, kind: "io", label: "PARALLEL 0.9s" }] },
                { id: "bm", name: "2b. bm25_search", segments: [{ start: 5, end: 14, kind: "io", label: "PARALLEL 0.8s" }] },
                { id: "mem", name: "2c. redis_memory", segments: [{ start: 5, end: 9, kind: "io", label: "PARALLEL 0.3s" }] },
                { id: "llm", name: "3. Fuse & Answer", segments: [{ start: 15, end: 24, kind: "cpu", label: "RRF FUSED" }] }
              ],
              events: [
                { tick: 0, line: 18, phase: "Embed user query first", running: ["embed"], ready: [], timers: ["embed (0.4s)"], waiting: [], done: [], log: { text: "Embedding query...", type: "info" } },
                { tick: 5, line: 20, phase: "TaskGroup fans out Vector + BM25 + Redis concurrently!", running: ["main"], ready: [], timers: ["vector (0.9s)", "bm25 (0.8s)", "redis (0.3s)"], waiting: ["3 parallel retrievers"], done: ["embed"], log: { text: "Vector + BM25 + Redis running in parallel!", type: "ok" } },
                { tick: 16, line: 23, phase: "Fused in max(0.9, 0.8, 0.3) = 0.9s!", running: ["main"], ready: [], timers: [], waiting: [], done: ["embed", "vector", "bm25", "redis"], log: { text: "Fused context: ['doc_v1', 'doc_v2', 'doc_k1']", type: "ok" } }
              ]
            }
          }
        },
        mentalModel: "Send all 3 scouts (Vector, BM25, Memory) out together instead of one after another.",
        internals: "Wrap optional retrievers in individual <code>asyncio.timeout</code> + fallback `[]` so one failing optional branch doesn't abort the <code>TaskGroup</code>.",
        gotcha: {
          badTitle: "Fragile: Optional retriever crashing primary RAG",
          badCode: `tg.create_task(optional_web_search())  # Raises -> cancels Vector DB!`,
          badWhy: "Unhandled exceptions cancel all siblings in a TaskGroup.",
          goodTitle: "Timeout + fallback inside optional task",
          goodCode: `async def safe_web(q):
    try:
        async with asyncio.timeout(0.8): return await web_search(q)
    except Exception: return []`,
          goodWhy: "Graceful degradation without failing the user request."
        },
        quiz: {
          question: "Vector takes 300ms, BM25 250ms, Redis 50ms in a `TaskGroup`. Total retrieval latency?",
          options: ["600ms", "~300ms (max of parallel retrievers)", "50ms", "900ms"],
          correctIndex: 1,
          explanation: "Parallel wall-clock latency equals the slowest single retriever."
        }
      },
      {
        id: "l8_langchain",
        title: "LangChain ainvoke(), abatch(), astream()",
        summary: "LangChain Runnables expose native async methods: `ainvoke()` (single), `abatch(..., config={'max_concurrency': N})` (bounded), and `astream()` (token streaming).",
        sim: {
          engine: "timeline",
          defaultScenario: "lc_methods",
          scenarios: {
            lc_methods: {
              label: "ainvoke / abatch(max_concurrency=3) / astream",
              badge: "ok",
              maxTick: 28,
              cores: 1,
              code: `import asyncio
from langchain_core.prompts import ChatPromptTemplate
from langchain_openai import ChatOpenAI


async def main() -> None:
    chain = ChatPromptTemplate.from_template("Explain {topic} briefly") | ChatOpenAI(model="gpt-4o-mini")

    single = await chain.ainvoke({"topic": "asyncio"})
    batch = await chain.abatch(
        [{"topic": "TaskGroup"}, {"topic": "Semaphore"}, {"topic": "Queue"}],
        config={"max_concurrency": 3},
    )
    async for chunk in chain.astream({"topic": "Event Loop"}):
        print(chunk.content, end="", flush=True)


if __name__ == "__main__":
    asyncio.run(main())`,
              tasks: [
                { id: "inv", name: "chain.ainvoke()", segments: [{ start: 0, end: 8, kind: "io", label: "SINGLE" }] },
                { id: "bat", name: "chain.abatch(max=3)", segments: [{ start: 9, end: 18, kind: "io", label: "3 CONCURRENT" }] },
                { id: "str", name: "chain.astream()", segments: [{ start: 19, end: 22, kind: "cpu", label: "TOK1" }, { start: 22, end: 25, kind: "cpu", label: "TOK2" }, { start: 25, end: 28, kind: "cpu", label: "TOK3" }] }
              ],
              events: [
                { tick: 0, line: 9, phase: "ainvoke() awaits single runnable chain", running: ["ainvoke"], ready: [], timers: [], waiting: ["OpenAI API"], done: [], log: { text: "ainvoke completed", type: "ok" } },
                { tick: 9, line: 10, phase: "abatch() enforces internal Semaphore(max_concurrency=3)", running: ["abatch"], ready: [], timers: [], waiting: ["3 concurrent LLM calls"], done: ["ainvoke"], log: { text: "abatch bounded to 3 concurrent requests", type: "info" } },
                { tick: 19, line: 14, phase: "astream() yields chunks via async generator", running: ["astream"], ready: [], timers: [], waiting: ["SSE stream"], done: ["ainvoke", "abatch"], log: { text: "Streaming tokens live...", type: "ok" } }
              ]
            }
          }
        },
        mentalModel: "Always use the <code>a*</code> Runnable methods inside async backends so prompts, tools, and callbacks stay non-blocking.",
        internals: "Define custom agent tools as <code>async def my_tool(...)</code> so <code>ainvoke</code>/<code>astream_events</code> run natively on the loop.",
        gotcha: {
          badTitle: "Trap: Sync @tool inside async agent",
          badCode: `@tool
def query_db(q: str): return sync_pg.run(q)`,
          badWhy: "Forces thread overhead or stalls async execution.",
          goodTitle: "Native async @tool",
          goodCode: `@tool
async def query_db(q: str): return await async_pg.fetch(q)`,
          goodWhy: "Native async execution end-to-end."
        },
        quiz: {
          question: "How do you cap concurrency in `chain.abatch(inputs)`?",
          options: ["Pass config={'max_concurrency': 5}", "time.sleep()", "Use invoke()", "Set temperature=0"],
          correctIndex: 0,
          explanation: "RunnableConfig `max_concurrency` enforces an internal Semaphore."
        }
      },
      {
        id: "l8_langgraph",
        title: "LangGraph parallel nodes",
        summary: "LangGraph executes independent superstep fan-out branches concurrently in asyncio and merges outputs via state reducers (`Annotated[list, operator.add]`).",
        sim: {
          engine: "architecture",
          arch: "rag_dag",
          defaultScenario: "superstep",
          scenarios: {
            superstep: {
              label: "LangGraph Superstep Fan-Out → Fan-In",
              badge: "ok",
              maxTick: 28,
              cores: 1,
              code: `import asyncio, operator
from typing import Annotated, TypedDict
from langgraph.graph import END, START, StateGraph


class State(TypedDict):
    query: str
    findings: Annotated[list[str], operator.add]  # Safe parallel merge!


async def web_agent(s: State) -> dict:
    await asyncio.sleep(1.0); return {"findings": ["web_ok"]}

async def db_agent(s: State) -> dict:
    await asyncio.sleep(0.8); return {"findings": ["db_ok"]}

async def synthesizer(s: State) -> dict:
    return {"findings": [f"merged:{len(s['findings'])}"]}


async def main() -> None:
    g = StateGraph(State)
    g.add_node("web", web_agent); g.add_node("db", db_agent); g.add_node("syn", synthesizer)
    g.add_edge(START, "web"); g.add_edge(START, "db")
    g.add_edge(["web", "db"], "syn"); g.add_edge("syn", END)
    print(await g.compile().ainvoke({"query": "status", "findings": []}))


if __name__ == "__main__":
    asyncio.run(main())`,
              tasks: [
                { id: "web", name: "Superstep 1: web", segments: [{ start: 0, end: 14, kind: "io", label: "PARALLEL 1.0s" }] },
                { id: "db", name: "Superstep 1: db", segments: [{ start: 0, end: 11, kind: "io", label: "PARALLEL 0.8s" }] },
                { id: "syn", name: "Superstep 2: syn", segments: [{ start: 14, end: 24, kind: "cpu", label: "REDUCER MERGE" }] }
              ],
              events: [
                { tick: 0, line: 24, phase: "Superstep 1: web & db nodes run CONCURRENTLY!", running: ["web", "db"], ready: [], timers: ["web (1.0s)", "db (0.8s)"], waiting: [], done: [], log: { text: "Superstep 1 running web + db in parallel", type: "info" } },
                { tick: 14, line: 8, phase: "operator.add reducer merges findings -> Superstep 2: syn", running: ["synthesizer"], ready: [], timers: [], waiting: [], done: ["web", "db", "syn"], log: { text: "{'findings': ['db_ok', 'web_ok', 'merged:2']}", type: "ok" } }
              ]
            }
          }
        },
        mentalModel: "Pregel supersteps: all ready nodes in a wave run concurrently, merge via reducers, and trigger the join node.",
        internals: "Use async checkpointers (<code>AsyncPostgresSaver</code>) whenever running <code>await graph.ainvoke()</code>.",
        gotcha: {
          badTitle: "InvalidUpdateError: Parallel nodes writing non-reducer key",
          badCode: `findings: list[str]  # No Annotated reducer -> conflict!`,
          badWhy: "LangGraph rejects ambiguous concurrent overwrites.",
          goodTitle: "Add Annotated reducer",
          goodCode: `findings: Annotated[list[str], operator.add]`,
          goodWhy: "Combines parallel branch outputs cleanly."
        },
        quiz: {
          question: "Why do LangGraph fields updated by parallel nodes need `Annotated[list, operator.add]`?",
          options: [
            "Make lists immutable",
            "Merge concurrent node updates cleanly instead of conflicting",
            "No dict support",
            "GPU acceleration"
          ],
          correctIndex: 1,
          explanation: "Reducers combine concurrent updates from a parallel superstep."
        }
      },
      {
        id: "l8_multi_agent",
        title: "Async multi-agent orchestration",
        summary: "Coordinate specialist async agents concurrently with `TaskGroup`, per-agent `asyncio.timeout`, bounded `Semaphore`, and step/cost caps.",
        sim: {
          engine: "timeline",
          defaultScenario: "orchestrator",
          scenarios: {
            orchestrator: {
              label: "Supervisor → Parallel Agents + Deadlines",
              badge: "ok",
              maxTick: 30,
              cores: 1,
              code: `import asyncio


async def run_agent(name: str, sec: float, timeout_s: float = 5.0) -> str:
    async with asyncio.timeout(timeout_s):
        await asyncio.sleep(sec)
        return f"{name}:done"


async def main() -> None:
    async with asyncio.TaskGroup() as tg:
        r = tg.create_task(run_agent("Researcher", 1.4))
        s = tg.create_task(run_agent("SQLAnalyst", 1.0))
    verified = await run_agent("FactChecker", 0.6)
    print("Report:", r.result(), s.result(), verified)


if __name__ == "__main__":
    asyncio.run(main())`,
              tasks: [
                { id: "sup", name: "Supervisor", segments: [{ start: 0, end: 3, kind: "cpu", label: "DELEGATE" }, { start: 3, end: 23, kind: "io", label: "AWAIT" }, { start: 23, end: 28, kind: "cpu", label: "SYNTH" }] },
                { id: "a1", name: "Researcher", segments: [{ start: 3, end: 17, kind: "io", label: "1.4s" }] },
                { id: "a2", name: "SQLAnalyst", segments: [{ start: 3, end: 13, kind: "io", label: "1.0s" }] },
                { id: "a3", name: "FactChecker", segments: [{ start: 17, end: 23, kind: "io", label: "VERIFY 0.6s" }] }
              ],
              events: [
                { tick: 0, line: 12, phase: "Supervisor fans out Researcher + SQLAnalyst concurrently", running: ["Supervisor"], ready: ["Researcher", "SQLAnalyst"], timers: [], waiting: [], done: [], log: { text: "Dispatched Researcher & SQLAnalyst", type: "info" } },
                { tick: 17, line: 14, phase: "FactChecker verifies combined outputs", running: ["FactChecker"], ready: [], timers: ["FactChecker (0.6s)"], waiting: [], done: ["Researcher", "SQLAnalyst"], log: { text: "Verifying findings...", type: "info" } },
                { tick: 24, line: 15, phase: "Report synthesized cleanly!", running: ["Supervisor"], ready: [], timers: [], waiting: [], done: ["Researcher", "SQLAnalyst", "FactChecker"], log: { text: "Report: Researcher:done SQLAnalyst:done FactChecker:done", type: "ok" } }
              ]
            }
          }
        },
        mentalModel: "A tech lead briefing specialists in parallel with strict deadlines instead of waiting serially.",
        internals: "Always enforce <code>max_steps</code>, per-agent <code>asyncio.timeout</code>, and shared token budgets.",
        gotcha: {
          badTitle: "Runaway agent loop burning budget",
          badCode: `while not done: await agent.step()  # Infinite tool loop!`,
          badWhy: "No step or timeout ceiling.",
          goodTitle: "Enforce max_steps + total timeout",
          goodCode: `async with asyncio.timeout(30):
    for _ in range(MAX_STEPS): ...`,
          goodWhy: "Bounds both wall-clock latency and token spend."
        },
        quiz: {
          question: "Three essential asyncio guardrails for multi-agent orchestrators?",
          options: [
            "time.sleep, globals, recursion",
            "Timeouts, bounded concurrency (Semaphore), and max step/token caps",
            "Unbounded gather",
            "Disable exceptions"
          ],
          correctIndex: 1,
          explanation: "Timeouts, Semaphores, and step/token budgets prevent runaway agents."
        }
      },
      {
        id: "l8_llm_streaming",
        title: "LLM streaming",
        summary: "Stream tokens via FastAPI `StreamingResponse` (SSE) for ~200ms Time-To-First-Token, and abort upstream generation if `request.is_disconnected()`.",
        sim: {
          engine: "timeline",
          defaultScenario: "ttft",
          scenarios: {
            ttft: {
              label: "SSE Token Streaming + Disconnect Abort",
              badge: "ok",
              maxTick: 28,
              cores: 1,
              code: `import asyncio
from fastapi import FastAPI, Request
from fastapi.responses import StreamingResponse

app = FastAPI()


async def fake_llm_tokens():
    for tok in ["Asyncio ", "streams ", "tokens ", "fast!"]:
        await asyncio.sleep(0.4)
        yield tok


@app.get("/chat/stream")
async def stream_chat(request: Request) -> StreamingResponse:
    async def event_gen():
        async for tok in fake_llm_tokens():
            if await request.is_disconnected():
                break  # Stop paying for tokens on client close!
            yield f"data: {tok}\\n\\n"
    return StreamingResponse(event_gen(), media_type="text/event-stream")`,
              tasks: [
                { id: "llm", name: "LLM Token Stream", segments: [{ start: 0, end: 5, kind: "io", label: "TTFT" }, { start: 5, end: 24, kind: "io", label: "GENERATING" }] },
                { id: "sse", name: "FastAPI SSE", segments: [{ start: 5, end: 9, kind: "cpu", label: "TOK 1" }, { start: 10, end: 14, kind: "cpu", label: "TOK 2" }, { start: 15, end: 19, kind: "cpu", label: "TOK 3" }, { start: 20, end: 24, kind: "cpu", label: "TOK 4" }] }
              ],
              events: [
                { tick: 5, line: 20, phase: "TTFT! First token yielded immediately to browser", running: ["FastAPI SSE"], ready: [], timers: [], waiting: ["LLM Stream"], done: [], log: { text: "data: Asyncio ", type: "ok" } },
                { tick: 15, line: 18, phase: "Checking request.is_disconnected() between chunks", running: ["FastAPI SSE"], ready: [], timers: [], waiting: ["LLM Stream"], done: [], log: { text: "data: tokens ", type: "info" } },
                { tick: 24, line: 20, phase: "All tokens streamed cleanly", running: [], ready: [], timers: [], waiting: [], done: ["LLM Stream", "FastAPI SSE"], log: { text: "data: fast! (Stream complete)", type: "ok" } }
              ]
            }
          }
        },
        mentalModel: "Pass each word straight through an async generator to the browser in 200ms instead of waiting 8s for the whole essay.",
        internals: "Closing the upstream LLM context manager on disconnect immediately aborts HTTP generation and saves token spend.",
        gotcha: {
          badTitle: "Cost Leak: Ignoring client disconnect",
          badCode: `# Browser tab closed at token 5, server generates 2,000 more tokens!`,
          badWhy: "Wastes money and sockets.",
          goodTitle: "Check is_disconnected() + close stream",
          goodCode: `if await request.is_disconnected():
    break`,
          goodWhy: "Aborts upstream generation immediately."
        },
        quiz: {
          question: "Why check `request.is_disconnected()` in LLM SSE endpoints?",
          options: [
            "Increases TTFT",
            "Stops upstream generation when the client closes the connection, saving cost and sockets",
            "Required by HTTP/1.0",
            "Caches in Redis"
          ],
          correctIndex: 1,
          explanation: "Prevents generating tokens for disconnected clients."
        }
      },
      {
        id: "l8_rate_limit_tokens",
        title: "Rate limiting and token management",
        summary: "Enforce both RPM and TPM quotas cleanly using an async Token Bucket that computes wait time under lock and sleeps OUTSIDE the lock.",
        sim: {
          engine: "production",
          prodWidget: "token_bucket",
          defaultScenario: "bucket",
          scenarios: {
            bucket: {
              label: "Async Token Bucket (RPM + TPM)",
              badge: "ok",
              maxTick: 30,
              cores: 1,
              code: `import asyncio
import time


class AsyncTokenBucket:
    def __init__(self, rate_per_sec: float, capacity: float) -> None:
        self.rate, self.cap = rate_per_sec, capacity
        self.tokens, self.last = capacity, time.monotonic()
        self.lock = asyncio.Lock()

    async def acquire(self, cost: float = 1.0) -> None:
        while True:
            async with self.lock:
                now = time.monotonic()
                self.tokens = min(self.cap, self.tokens + (now - self.last) * self.rate)
                self.last = now
                if self.tokens >= cost:
                    self.tokens -= cost
                    return
                wait = (cost - self.tokens) / self.rate
            await asyncio.sleep(wait)  # Sleep OUTSIDE lock!


async def main() -> None:
    bucket = AsyncTokenBucket(rate_per_sec=2.0, capacity=6.0)
    await asyncio.gather(*(bucket.acquire(2.0) for _ in range(5)))
    print("All 5 bursts acquired without 429!")


if __name__ == "__main__":
    asyncio.run(main())`,
              tasks: [
                { id: "b1", name: "Calls 1–3", segments: [{ start: 0, end: 8, kind: "cpu", label: "TOKENS OK" }] },
                { id: "b2", name: "Calls 4–5", segments: [{ start: 2, end: 14, kind: "waiting", label: "REFILL SLEEP" }, { start: 14, end: 22, kind: "cpu", label: "ACQUIRED" }] }
              ],
              events: [
                { tick: 0, line: 17, phase: "Calls 1–3 consume 6 capacity immediately", running: ["Calls 1-3"], ready: [], timers: [], waiting: [], done: [], log: { text: "Bucket capacity 6 -> 0 (0ms wait)", type: "ok" } },
                { tick: 5, line: 21, phase: "Calls 4–5 sleep OUTSIDE lock until tokens refill", running: [], ready: [], timers: ["Refill sleep (1.0s)"], waiting: ["Calls 4-5"], done: ["Calls 1-3"], log: { text: "Throttled smoothly — zero HTTP 429s", type: "info" } },
                { tick: 15, line: 18, phase: "Tokens refilled -> Calls 4–5 proceed!", running: ["Calls 4-5"], ready: [], timers: [], waiting: [], done: ["Calls 1-5"], log: { text: "All 5 bursts acquired without 429!", type: "ok" } }
              ]
            }
          }
        },
        mentalModel: "A <code>Semaphore</code> caps concurrency, NOT rate per minute. A Token Bucket refills at your exact RPM & TPM quota.",
        internals: "Always sleep OUTSIDE <code>self.lock</code> so smaller callers aren't blocked while waiting.",
        gotcha: {
          badTitle: "Bug: Sleeping while holding TokenBucket lock",
          badCode: `async with self.lock:
    await asyncio.sleep(wait)  # Blocks all other callers!`,
          badWhy: "Serializes every caller behind one sleep.",
          goodTitle: "Release lock before awaiting sleep",
          goodCode: `async with self.lock: wait = calc_wait()
await asyncio.sleep(wait)`,
          goodWhy: "Allows concurrent token checks."
        },
        quiz: {
          question: "Why isn't `asyncio.Semaphore(5)` alone enough for LLM API rate limits?",
          options: [
            "Doesn't work with HTTP",
            "Semaphore caps in-flight concurrency, not requests/tokens per minute (RPM/TPM) over time",
            "Causes deadlocks",
            "Disables retries"
          ],
          correctIndex: 1,
          explanation: "Fast bursts under a Semaphore can still exceed per-minute RPM/TPM quotas."
        }
      }
    ]
  },
  {
    id: 9,
    title: "Level 9 — Production Engineering",
    badge: "Production",
    description: "Ship bulletproof async services: high-concurrency architecture, bounded concurrency, circuit breakers, memory safety, pytest-asyncio, profiling, and observability.",
    topics: [
      {
        id: "l9_high_concurrency",
        title: "High-concurrency architecture",
        summary: "Scale horizontally across CPU cores using multi-worker Uvicorn (`--workers N`) + `uvloop` + bounded pools + Redis shared state.",
        sim: {
          engine: "architecture",
          arch: "prod_stack",
          defaultScenario: "multi_worker",
          scenarios: {
            multi_worker: {
              label: "4 Workers (uvloop) × Bounded Pools",
              badge: "ok",
              maxTick: 24,
              cores: 4,
              code: `# Production Server Launch (Linux):
# gunicorn app:app -k uvicorn.workers.UvicornWorker --workers 4
import asyncio


async def worker_loop(wid: int) -> str:
    await asyncio.sleep(1.5)
    return f"worker-{wid}: 2500 conns healthy"


async def main() -> None:
    stats = await asyncio.gather(*(worker_loop(i) for i in range(4)))
    print("\\n".join(stats))


if __name__ == "__main__":
    asyncio.run(main())`,
              tasks: [
                { id: "w0", name: "Worker 0 (uvloop)", segments: [{ start: 0, end: 22, kind: "io", label: "2,500 CONC" }] },
                { id: "w1", name: "Worker 1 (uvloop)", segments: [{ start: 0, end: 22, kind: "io", label: "2,500 CONC" }] },
                { id: "w2", name: "Worker 2 (uvloop)", segments: [{ start: 0, end: 22, kind: "io", label: "2,500 CONC" }] },
                { id: "w3", name: "Worker 3 (uvloop)", segments: [{ start: 0, end: 22, kind: "io", label: "2,500 CONC" }] }
              ],
              events: [
                { tick: 0, line: 12, phase: "4 OS workers, each running uvloop on its own core", running: ["W0..W3"], ready: [], timers: [], waiting: ["10,000 concurrent connections"], done: [], log: { text: "4 cores × async I/O = 10,000+ concurrent connections", type: "ok" } }
              ]
            }
          }
        },
        mentalModel: "1 async worker handles huge I/O, but JSON/TLS/auth still use CPU. Running 1 worker per CPU core scales both cleanly.",
        internals: "Match worker count to container cgroup CPU limits (typically 1–2 × CPU quota) and store shared state in Redis/Postgres.",
        gotcha: {
          badTitle: "Trap: Global Python dict shared across --workers 4",
          badCode: `rate_limits = {}  # Diverges across 4 separate processes!`,
          badWhy: "Multi-worker processes do not share memory.",
          goodTitle: "Stateless workers + Redis",
          goodCode: `await redis.incr(f"rl:{user_id}")`,
          goodWhy: "Consistent across all workers and pods."
        },
        quiz: {
          question: "Why run multiple Uvicorn workers (`--workers N`) in production?",
          options: [
            "Asyncio allows only 1 connection per worker",
            "To utilize multiple CPU cores for JSON/TLS/middleware while each worker runs its own event loop",
            "uvloop requires 4 workers",
            "To share globals"
          ],
          correctIndex: 1,
          explanation: "Multi-process workers scale CPU-bound request overhead across cores."
        }
      },
      {
        id: "l9_bounded_concurrency",
        title: "Bounded concurrency",
        summary: "Never fire unbounded `gather(100k_items)`! Use a fixed Worker Pool + bounded `asyncio.Queue` for constant O(W) memory and socket usage.",
        sim: {
          engine: "production",
          prodWidget: "bounded",
          defaultScenario: "bounded",
          scenarios: {
            unbounded: {
              label: "Unbounded gather(10k) -> OOM / 429 Storm!",
              badge: "danger",
              maxTick: 24,
              cores: 1,
              code: `import asyncio


async def fetch(i: int) -> int:
    await asyncio.sleep(1.0)
    return i


async def main() -> None:
    # DISASTER: Creates 10,000 Tasks & sockets simultaneously!
    await asyncio.gather(*(fetch(i) for i in range(10_000)))


if __name__ == "__main__":
    asyncio.run(main())`,
              tasks: [{ id: "sp", name: "10,000 Tasks", segments: [{ start: 0, end: 10, kind: "blocked", label: "FD EXHAUST" }, { start: 10, end: 22, kind: "blocked", label: "OOM / 429" }] }],
              events: [{ tick: 2, line: 11, phase: "10,000 Tasks allocated at once -> FD limit / 429 storm!", running: ["10k Tasks"], ready: [], timers: [], waiting: [], done: [], loopBlocked: true, log: { text: "ERROR: Too many open files / 429 Rate Limit!", type: "err" } }]
            },
            bounded: {
              label: "Fixed Worker Pool (Constant O(W) RAM)",
              badge: "ok",
              maxTick: 24,
              cores: 1,
              code: `import asyncio


async def worker(q: asyncio.Queue[int | None]) -> None:
    while (item := await q.get()) is not None:
        await asyncio.sleep(0.2)  # Bounded work
        q.task_done()
    q.task_done()


async def main() -> None:
    q: asyncio.Queue[int | None] = asyncio.Queue(maxsize=200)
    async with asyncio.TaskGroup() as tg:
        for _ in range(20):
            tg.create_task(worker(q))
        for i in range(100):
            await q.put(i)
        for _ in range(20):
            await q.put(None)
    print("Processed safely with max 20 tasks in RAM!")


if __name__ == "__main__":
    asyncio.run(main())`,
              tasks: [{ id: "w", name: "20 Fixed Workers", segments: [{ start: 0, end: 22, kind: "io", label: "STEADY 20 CONC" }, { start: 22, end: 24, kind: "cpu", label: "DONE" }] }],
              events: [{ tick: 2, line: 15, phase: "Exactly 20 worker tasks drain arbitrarily large stream", running: ["20 Workers"], ready: [], timers: [], waiting: ["Bounded Queue"], done: [], log: { text: "Flat RAM, 0 socket exhaustion, 0% 429s!", type: "ok" } }]
            }
          }
        },
        mentalModel: "A fixed Worker Pool uses constant memory whether you process 100 items or 100 million.",
        internals: "<code>Semaphore</code> bounds active execution, whereas Worker Pool + Queue bounds BOTH active execution AND total Task objects in memory.",
        gotcha: {
          badTitle: "OOM: gather() over 500k generator items",
          badCode: `await asyncio.gather(*(sem_wrap(x) for x in rows_500k))`,
          badWhy: "Instantiates 500k Task objects upfront.",
          goodTitle: "Fixed Worker Pool + Queue",
          goodCode: `for _ in range(50): tg.create_task(worker(bounded_queue))`,
          goodWhy: "Only 50 Tasks ever exist."
        },
        quiz: {
          question: "Why is a Worker Pool + Bounded Queue better than `gather(*(sem_fetch(r) for r in 1M))` for 1M records?",
          options: [
            "gather can't use Semaphore",
            "gather allocates 1M Task objects upfront, while Worker Pool allocates only K worker Tasks",
            "Worker pool bypasses asyncio",
            "gather is sync"
          ],
          correctIndex: 1,
          explanation: "Bounding Task allocation prevents multi-GB RAM spikes."
        }
      },
      {
        id: "l9_circuit_breaker",
        title: "Circuit breaker and fault tolerance",
        summary: "Trips `CLOSED` → `OPEN` after consecutive failures to fail-fast in 0.1ms (protecting pools), then tests recovery via `HALF-OPEN`.",
        sim: {
          engine: "production",
          prodWidget: "circuit_breaker",
          defaultScenario: "cb_demo",
          scenarios: {
            cb_demo: {
              label: "CLOSED → OPEN → HALF-OPEN → CLOSED",
              badge: "ok",
              maxTick: 28,
              cores: 1,
              code: `import asyncio, time


class CircuitOpenError(Exception):
    pass


class AsyncCircuitBreaker:
    def __init__(self, threshold: int = 3, cooldown: float = 5.0) -> None:
        self.threshold, self.cooldown = threshold, cooldown
        self.failures, self.state, self.open_until = 0, "CLOSED", 0.0

    async def call(self, fn):
        if self.state == "OPEN":
            if time.monotonic() < self.open_until:
                raise CircuitOpenError("Fail fast!")
            self.state = "HALF_OPEN"
        try:
            res = await fn()
            self.failures, self.state = 0, "CLOSED"
            return res
        except Exception:
            self.failures += 1
            if self.state == "HALF_OPEN" or self.failures >= self.threshold:
                self.state, self.open_until = "OPEN", time.monotonic() + self.cooldown
            raise


async def main() -> None:
    cb = AsyncCircuitBreaker()
    print("Breaker ready:", cb.state)


if __name__ == "__main__":
    asyncio.run(main())`,
              tasks: [
                { id: "c", name: "CLOSED", segments: [{ start: 0, end: 8, kind: "blocked", label: "3x FAIL" }] },
                { id: "o", name: "OPEN", segments: [{ start: 8, end: 18, kind: "cancelled", label: "FAIL FAST 0.1ms" }] },
                { id: "h", name: "HALF-OPEN", segments: [{ start: 18, end: 24, kind: "cpu", label: "PROBE OK -> CLOSED" }] }
              ],
              events: [
                { tick: 0, line: 24, phase: "3 downstream failures trip breaker to OPEN", running: ["CLOSED"], ready: [], timers: [], waiting: [], done: [], log: { text: "3 failures -> TRIPPED TO OPEN", type: "err" } },
                { tick: 10, line: 16, phase: "OPEN fails fast in 0.1ms (saves connection pools!)", running: ["OPEN"], ready: [], timers: ["Cooldown (5.0s)"], waiting: [], done: [], log: { text: "Fail-fast rejected request in 0.1ms", type: "warn" } },
                { tick: 20, line: 20, phase: "HALF-OPEN probe succeeds -> returns to CLOSED!", running: ["HALF-OPEN"], ready: [], timers: [], waiting: [], done: ["CLOSED"], log: { text: "Downstream recovered -> CLOSED", type: "ok" } }
              ]
            }
          }
        },
        mentalModel: "Like a home electrical breaker tripping to prevent a fire, a Circuit Breaker stops your app from stalling all pools on a dead dependency.",
        internals: "Pair Circuit Breakers with cached/empty fallbacks and per-vendor Semaphores (bulkheading).",
        gotcha: {
          badTitle: "Cascading outage: Retrying a dead vendor with 30s timeout",
          badCode: `# Every worker hangs 30s -> entire API becomes unresponsive!`,
          badWhy: "Amplifies failure across healthy routes.",
          goodTitle: "Circuit Breaker + Fallback",
          goodCode: `try: return await cb.call(fetch_recs)
except CircuitOpenError: return cached_recs`,
          goodWhy: "Graceful degradation in 0.1ms."
        },
        quiz: {
          question: "What is the role of `HALF-OPEN` in a Circuit Breaker?",
          options: [
            "Block permanently",
            "Allow a limited probe after cooldown to test if downstream recovered",
            "Double retries",
            "Close event loop"
          ],
          correctIndex: 1,
          explanation: "HALF-OPEN probes recovery safely before reopening full traffic."
        }
      },
      {
        id: "l9_memory_resources",
        title: "Memory and resource management",
        summary: "Track background tasks in a strong-reference `set`, bound queues/caches, close streams/clients with `async with`, and monitor `len(asyncio.all_tasks())`.",
        sim: {
          engine: "timeline",
          defaultScenario: "task_leak",
          scenarios: {
            task_leak: {
              label: "Strong-Ref Tracking & Zero Leak",
              badge: "ok",
              maxTick: 24,
              cores: 1,
              code: `import asyncio

background_tasks: set[asyncio.Task] = set()


def spawn_tracked(coro) -> asyncio.Task:
    task = asyncio.create_task(coro)
    background_tasks.add(task)
    task.add_done_callback(background_tasks.discard)
    return task


async def send_audit(event: str) -> None:
    await asyncio.sleep(0.8)
    print("Audited:", event)


async def main() -> None:
    spawn_tracked(send_audit("user_login"))
    spawn_tracked(send_audit("order_paid"))
    await asyncio.gather(*list(background_tasks))
    print("Remaining tracked tasks:", len(background_tasks))


if __name__ == "__main__":
    asyncio.run(main())`,
              tasks: [
                { id: "t1", name: "Task #1", segments: [{ start: 0, end: 12, kind: "io", label: "IN SET" }, { start: 12, end: 14, kind: "cpu", label: "DISCARDED" }] },
                { id: "t2", name: "Task #2", segments: [{ start: 2, end: 14, kind: "io", label: "IN SET" }, { start: 14, end: 16, kind: "cpu", label: "DISCARDED" }] }
              ],
              events: [
                { tick: 0, line: 8, phase: "Strong refs added to background_tasks set", running: ["main"], ready: ["Task #1", "Task #2"], timers: [], waiting: [], done: [], log: { text: "Tracked 2 background tasks", type: "info" } },
                { tick: 15, line: 22, phase: "done_callback discards finished tasks -> 0 leaks!", running: ["main"], ready: [], timers: [], waiting: [], done: ["Task #1", "Task #2"], log: { text: "Remaining tracked tasks: 0", type: "ok" } }
              ]
            }
          }
        },
        mentalModel: "Long-running servers run for weeks—any unbounded cache or hung task without a timeout leaks RAM until OOM.",
        internals: "Export <code>len(asyncio.all_tasks())</code> as a Prometheus gauge to spot leaking/stuck coroutines early.",
        gotcha: {
          badTitle: "Leak: Unbounded async cache on dynamic IDs",
          badCode: `@alru_cache(maxsize=None)  # Grows forever!`,
          badWhy: "Slowly OOM-kills long-lived containers.",
          goodTitle: "Bound caches & monitor all_tasks()",
          goodCode: `active = len(asyncio.all_tasks())`,
          goodWhy: "Detects hung tasks and bounds memory."
        },
        quiz: {
          question: "Which built-in call helps detect stuck or leaking coroutines in a running process?",
          options: ["len(asyncio.all_tasks())", "sys.getsizeof(asyncio)", "asyncio.sleep(0)", "os.getpid()"],
          correctIndex: 0,
          explanation: "Monitoring asyncio.all_tasks() reveals growing/stuck tasks."
        }
      },
      {
        id: "l9_pytest_asyncio",
        title: "Async testing with Pytest",
        summary: "Test concurrent FastAPI endpoints and race conditions in-memory with `pytest-asyncio` and `httpx.ASGITransport`—and align fixture loop scopes.",
        sim: {
          engine: "timeline",
          defaultScenario: "pytest_flow",
          scenarios: {
            pytest_flow: {
              label: "pytest-asyncio + ASGITransport Concurrency Test",
              badge: "ok",
              maxTick: 24,
              cores: 1,
              code: `import asyncio
import pytest
from httpx import ASGITransport, AsyncClient
from app.main import app


@pytest.mark.asyncio
async def test_concurrent_checkout() -> None:
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as ac:
        r1, r2 = await asyncio.gather(
            ac.post("/buy/item-1"),
            ac.post("/buy/item-1"),
        )
    assert {r1.status_code, r2.status_code} == {200, 409}`,
              tasks: [
                { id: "fx", name: "Async Fixture", segments: [{ start: 0, end: 4, kind: "cpu", label: "SETUP" }, { start: 20, end: 24, kind: "cpu", label: "TEARDOWN" }] },
                { id: "r1", name: "POST #1", segments: [{ start: 4, end: 18, kind: "io", label: "200 OK" }] },
                { id: "r2", name: "POST #2", segments: [{ start: 4, end: 19, kind: "io", label: "409 CONFLICT" }] }
              ],
              events: [
                { tick: 0, line: 10, phase: "ASGITransport tests FastAPI in-memory (no TCP port)", running: ["Fixture"], ready: [], timers: [], waiting: [], done: [], log: { text: "ASGITransport initialized", type: "info" } },
                { tick: 8, line: 11, phase: "gather() fires 2 concurrent requests to catch race bugs!", running: ["POST #1", "POST #2"], ready: [], timers: [], waiting: [], done: [], log: { text: "Verified atomic lock prevents double-spend: {200, 409}", type: "ok" } }
              ]
            }
          }
        },
        mentalModel: "Sequential unit tests miss race conditions; <code>ASGITransport</code> + <code>gather()</code> reproduces real concurrency in milliseconds.",
        internals: "Align <code>asyncio_default_fixture_loop_scope</code> in <code>pyproject.toml</code> so session-scoped async DB engines match test loops.",
        gotcha: {
          badTitle: "Classic Error: Future attached to a different loop",
          badCode: `@pytest.fixture(scope="session")
def engine(): return create_async_engine(...)  # Crashes on test #2!`,
          badWhy: "Session fixtures bind to loop #1 while function tests create loop #2.",
          goodTitle: "Match fixture loop scope in pyproject.toml",
          goodCode: `[tool.pytest.ini_options]
asyncio_mode = "auto"
asyncio_default_fixture_loop_scope = "session"`,
          goodWhy: "Eliminates cross-loop errors."
        },
        quiz: {
          question: "What causes `RuntimeError: Task got Future attached to a different loop` in pytest-asyncio?",
          options: [
            "Too many asserts",
            "Sharing a pool/Future created on one loop inside a test running on a different loop",
            "Forgetting await on print",
            "Using AsyncClient"
          ],
          correctIndex: 1,
          explanation: "Futures and connection pools are bound to the event loop that created them."
        }
      },
      {
        id: "l9_debug_profile",
        title: "Debugging and profiling",
        summary: "Enable `PYTHONASYNCIODEBUG=1` and `slow_callback_duration` to catch unawaited coroutines and blocking callbacks, and measure Event Loop Lag.",
        sim: {
          engine: "production",
          prodWidget: "loop_lag",
          defaultScenario: "lag_monitor",
          scenarios: {
            lag_monitor: {
              label: "Live Loop Lag Probe + Debug Warnings",
              badge: "warn",
              maxTick: 30,
              cores: 1,
              code: `import asyncio
import time


async def lag_probe() -> None:
    loop = asyncio.get_running_loop()
    loop.slow_callback_duration = 0.05  # Warn if callback > 50ms!
    for i in range(4):
        t0 = loop.time()
        await asyncio.sleep(0.2)
        lag_ms = (loop.time() - t0 - 0.2) * 1000
        print(f"Tick #{i}: lag={lag_ms:.1f}ms")


async def culprit() -> None:
    await asyncio.sleep(0.3)
    time.sleep(0.25)  # Blocking spike!


async def main() -> None:
    await asyncio.gather(lag_probe(), culprit())


if __name__ == "__main__":
    asyncio.run(main(), debug=True)`,
              tasks: [
                { id: "lag", name: "Loop Lag Probe", segments: [{ start: 0, end: 10, kind: "cpu", label: "0.4ms OK" }, { start: 10, end: 18, kind: "blocked", label: "250ms SPIKE" }, { start: 18, end: 30, kind: "cpu", label: "0.5ms OK" }] }
              ],
              events: [
                { tick: 0, line: 12, phase: "Healthy loop lag: ~0.4ms", running: ["lag_probe"], ready: [], timers: ["sleep(0.2s)"], waiting: [], done: [], log: { text: "Tick #0: lag=0.4ms", type: "ok" } },
                { tick: 11, line: 17, phase: "culprit() calls time.sleep(0.25) -> Debug mode flags slow callback!", running: ["culprit"], ready: ["lag_probe (delayed)"], timers: [], waiting: [], done: [], loopBlocked: true, log: { text: "WARNING: Executing <Task> took 0.250s (> 0.05s)!", type: "err" } },
                { tick: 20, line: 12, phase: "Recovered back to 0.5ms lag", running: ["lag_probe"], ready: [], timers: [], waiting: [], done: ["culprit", "lag_probe"], loopBlocked: false, log: { text: "Tick #3: lag=0.5ms", type: "ok" } }
              ]
            }
          }
        },
        mentalModel: "Low CPU usage + high p99 latency = hidden blocking I/O. Event Loop Lag is your #1 diagnostic stethoscope.",
        internals: "Use <code>py-spy top --pid PID</code> in production for zero-overhead flamegraphs and <code>task.print_stack()</code> on stuck tasks.",
        gotcha: {
          badTitle: "Blind Ops: Watching only CPU%",
          badCode: `# CPU is 10%, yet API p99 is 2.0s -> blocking sync call hiding!`,
          badWhy: "Sync I/O burns 0% CPU while freezing the event loop.",
          goodTitle: "Emit Event Loop Lag metric",
          goodCode: `lag_ms = (loop.time() - t0 - 0.1) * 1000`,
          goodWhy: "Immediately reveals event-loop stalls."
        },
        quiz: {
          question: "Server CPU is 10%, yet p99 latency spikes to 2s. Which metric immediately confirms event-loop blocking?",
          options: ["Disk free space", "Event loop lag", "Python version", "Core count"],
          correctIndex: 1,
          explanation: "High loop lag + low CPU is the classic signature of blocking calls on the loop."
        }
      },
      {
        id: "l9_load_observability",
        title: "Load testing and observability",
        summary: "Load-test at realistic concurrency (k6/Locust) and monitor the 4 async golden signals: Loop Lag, Active Tasks, Pool Saturation, and OTel ContextVar spans.",
        sim: {
          engine: "production",
          prodWidget: "loop_lag",
          defaultScenario: "observability",
          scenarios: {
            observability: {
              label: "Golden Async Telemetry Under 2k RPS",
              badge: "ok",
              maxTick: 24,
              cores: 1,
              code: `import asyncio


async def collect_metrics() -> dict:
    loop = asyncio.get_running_loop()
    t0 = loop.time()
    await asyncio.sleep(0.1)
    return {
        "loop_lag_ms": round((loop.time() - t0 - 0.1) * 1000, 2),
        "active_tasks": len(asyncio.all_tasks()),
    }


async def main() -> None:
    print("Telemetry snapshot:", await collect_metrics())


if __name__ == "__main__":
    asyncio.run(main())`,
              tasks: [
                { id: "m1", name: "Loop Lag < 5ms", segments: [{ start: 0, end: 24, kind: "cpu", label: "GREEN" }] },
                { id: "m2", name: "DB Pool 40%", segments: [{ start: 0, end: 24, kind: "io", label: "HEALTHY" }] },
                { id: "m3", name: "OTel ContextVar", segments: [{ start: 0, end: 24, kind: "thread", label: "TRACED" }] }
              ],
              events: [
                { tick: 4, line: 10, phase: "Under 2k RPS load: lag < 5ms, pools < 50%, OTel spans intact", running: ["collect_metrics"], ready: [], timers: [], waiting: [], done: ["collect_metrics"], log: { text: "Telemetry snapshot: {'loop_lag_ms': 0.3, 'active_tasks': 1}", type: "ok" } }
              ]
            }
          }
        },
        mentalModel: "Load testing at concurrency=1 hides every pool bottleneck and loop stall; test with hundreds of concurrent VUs.",
        internals: "OpenTelemetry stores active trace spans in a <code>ContextVar</code>, propagating spans across <code>TaskGroup</code> child tasks automatically.",
        gotcha: {
          badTitle: "Fake Load Test: Sequential bash curl loop",
          badCode: `for i in {1..100}; do curl localhost:8000/api; done`,
          badWhy: "Concurrency=1 never triggers pool exhaustion or race bugs.",
          goodTitle: "Sustained concurrent VUs (k6 / Locust)",
          goodCode: `k6 run --vus 200 --duration 60s load.js`,
          goodWhy: "Exposes real tail latency and pool saturation."
        },
        quiz: {
          question: "How does OpenTelemetry keep trace spans isolated across thousands of concurrent tasks?",
          options: ["Globals", "contextvars.ContextVar", "threading.local()", "SQLite"],
          correctIndex: 1,
          explanation: "ContextVar isolates span context per Task."
        }
      }
    ]
  },
  {
    id: 10,
    title: "Level 10 — Interview and Projects",
    badge: "Mastery",
    description: "Test your mastery: output prediction questions, coding challenges, system design scenarios, production mistakes, and 2 production-grade projects.",
    topics: [
      {
        id: "l10_output_prediction",
        title: "Output prediction questions",
        summary: "Predict exact execution order and outputs before pressing Run—then watch the Event Loop & Background I/O prove why.",
        sim: {
          engine: "interview",
          mode: "output_prediction",
          defaultScenario: "q1_create_task_order",
          scenarios: {
            q1_create_task_order: {
              label: "Q1: Task Creation vs First await",
              badge: "info",
              maxTick: 22,
              cores: 1,
              question: "What exact sequence prints?",
              options: ["A, C, B, D", "A, B, C, D", "C, A, B, D", "A, C, D, B"],
              answerIndex: 0,
              explanation: "create_task(sub()) puts sub onto _ready; it does NOT run until main() hits `await t`! So A -> C -> B -> sleep(0) -> D.",
              code: `import asyncio


async def sub() -> None:
    print("B")
    await asyncio.sleep(0)
    print("D")


async def main() -> None:
    print("A")
    t = asyncio.create_task(sub())
    print("C")
    await t


if __name__ == "__main__":
    asyncio.run(main())`,
              tasks: [
                { id: "m", name: "main()", segments: [{ start: 0, end: 6, kind: "cpu", label: "PRINT A, C" }, { start: 6, end: 18, kind: "io", label: "AWAIT T" }] },
                { id: "s", name: "sub()", segments: [{ start: 6, end: 10, kind: "cpu", label: "PRINT B" }, { start: 10, end: 13, kind: "io", label: "SLEEP(0)" }, { start: 13, end: 18, kind: "cpu", label: "PRINT D" }] }
              ],
              events: [
                { tick: 0, line: 11, phase: "main prints 'A', create_task(sub) queues sub onto _ready", running: ["main"], ready: ["sub"], timers: [], waiting: [], done: [], log: { text: "A", type: "info" } },
                { tick: 3, line: 13, phase: "main hasn't yielded yet -> prints 'C' BEFORE 'B'!", running: ["main"], ready: ["sub"], timers: [], waiting: [], done: [], log: { text: "C", type: "info" } },
                { tick: 6, line: 5, phase: "main awaits t -> sub pops from _ready & prints 'B'!", running: ["sub"], ready: [], timers: [], waiting: ["main"], done: [], log: { text: "B", type: "ok" } },
                { tick: 14, line: 7, phase: "sub resumes after sleep(0) -> prints 'D'!", running: ["sub"], ready: [], timers: [], waiting: ["main"], done: ["sub", "main"], log: { text: "D  (Order: A, C, B, D)", type: "ok" } }
              ]
            },
            q2_sleep_trap: {
              label: "Q2: Order of gather(3s, 1s, 2s)",
              badge: "info",
              maxTick: 24,
              cores: 1,
              question: "What does `print(res)` output?",
              options: ["['B', 'C', 'A']", "['A', 'B', 'C']", "['A', 'C', 'B']", "Raises ValueError"],
              answerIndex: 1,
              explanation: "Tasks finish in order B, C, A, but gather() ALWAYS returns results in input argument order: ['A', 'B', 'C'].",
              code: `import asyncio


async def job(name: str, sec: float) -> str:
    await asyncio.sleep(sec)
    return name


async def main() -> None:
    res = await asyncio.gather(
        job("A", 3.0),
        job("B", 1.0),
        job("C", 2.0),
    )
    print(res)


if __name__ == "__main__":
    asyncio.run(main())`,
              tasks: [
                { id: "a", name: "job('A', 3s)", segments: [{ start: 0, end: 21, kind: "io" }, { start: 21, end: 23, kind: "cpu", label: "IDX 0" }] },
                { id: "b", name: "job('B', 1s)", segments: [{ start: 0, end: 7, kind: "io" }, { start: 7, end: 9, kind: "cpu", label: "IDX 1" }] },
                { id: "c", name: "job('C', 2s)", segments: [{ start: 0, end: 14, kind: "io" }, { start: 14, end: 16, kind: "cpu", label: "IDX 2" }] }
              ],
              events: [
                { tick: 7, line: 5, phase: "B finishes first -> stored at res[1]", running: ["B"], ready: [], timers: ["C (1s)", "A (2s)"], waiting: [], done: ["B"], log: { text: "B done -> res[1] = 'B'", type: "info" } },
                { tick: 22, line: 15, phase: "All done -> gather preserves input order ['A', 'B', 'C']", running: ["main"], ready: [], timers: [], waiting: [], done: ["A", "B", "C"], log: { text: "['A', 'B', 'C']", type: "ok" } }
              ]
            }
          }
        },
        mentalModel: "Two rules solve 95% of questions: (1) nothing switches until <code>await</code>; (2) <code>create_task()</code> only queues onto <code>_ready</code>.",
        internals: "Trace <code>_ready</code> deque and <code>_scheduled</code> timers step-by-step.",
        gotcha: {
          badTitle: "Interview Trap",
          badCode: `t = asyncio.create_task(foo())
print("after create")  # Runs BEFORE foo()!`,
          badWhy: "Task waits in <code>_ready</code> until current frame awaits.",
          goodTitle: "Control passes at await",
          goodCode: `t = asyncio.create_task(foo())
await asyncio.sleep(0)  # Yields to foo()`,
          goodWhy: "Yields one tick so foo() starts."
        },
        quiz: {
          question: "When `asyncio.create_task(coro())` is called inside `main()`, when does `coro()` start running?",
          options: [
            "Before create_task returns",
            "On another thread",
            "When main() next yields at an `await` (or finishes)",
            "Never"
          ],
          correctIndex: 2,
          explanation: "Tasks queued onto `_ready` execute once the running coroutine suspends."
        }
      },
      {
        id: "l10_coding_challenges",
        title: "Async coding challenges",
        summary: "Implement `gather_with_concurrency(n, *coros)` cleanly using `Semaphore` + `TaskGroup` while preserving input order and structured cleanup.",
        sim: {
          engine: "timeline",
          defaultScenario: "gather_sem",
          scenarios: {
            gather_sem: {
              label: "Challenge: gather_with_concurrency(n, *coros)",
              badge: "ok",
              maxTick: 26,
              cores: 1,
              code: `import asyncio
from collections.abc import Coroutine
from typing import Any


async def gather_with_concurrency(n: int, *coros: Coroutine[Any, Any, Any]) -> list[Any]:
    sem = asyncio.Semaphore(n)

    async def run_one(coro: Coroutine[Any, Any, Any]) -> Any:
        async with sem:
            return await coro

    async with asyncio.TaskGroup() as tg:
        tasks = [tg.create_task(run_one(c)) for c in coros]
    return [t.result() for t in tasks]


async def work(i: int) -> str:
    await asyncio.sleep(0.8)
    return f"item-{i}"


async def main() -> None:
    out = await gather_with_concurrency(2, work(1), work(2), work(3))
    print("Ordered bounded output:", out)


if __name__ == "__main__":
    asyncio.run(main())`,
              tasks: [
                { id: "c1", name: "work(1) [Slot 1]", segments: [{ start: 0, end: 10, kind: "io" }] },
                { id: "c2", name: "work(2) [Slot 2]", segments: [{ start: 0, end: 11, kind: "io" }] },
                { id: "c3", name: "work(3) [Queued]", segments: [{ start: 0, end: 10, kind: "waiting" }, { start: 10, end: 21, kind: "io" }] }
              ],
              events: [
                { tick: 0, line: 14, phase: "TaskGroup + Semaphore(2) start work(1) & work(2); work(3) queued", running: ["main"], ready: [], timers: ["work(1)", "work(2)"], waiting: ["work(3) (sem)"], done: [], log: { text: "Bounded to max 2 concurrent tasks", type: "info" } },
                { tick: 22, line: 25, phase: "Returns ['item-1', 'item-2', 'item-3'] in exact order", running: ["main"], ready: [], timers: [], waiting: [], done: ["work(1)", "work(2)", "work(3)"], log: { text: "Ordered bounded output: ['item-1', 'item-2', 'item-3']", type: "ok" } }
              ]
            }
          }
        },
        mentalModel: "Senior solutions combine bounding (<code>Semaphore</code>), structured cancellation (<code>TaskGroup</code>), and exact order preservation.",
        internals: "Wrapping each coroutine inside <code>tg.create_task(run_one(c))</code> ensures unstarted coroutines are cleanly cancelled if an error occurs.",
        gotcha: {
          badTitle: "Trap: Leaving queued coroutines unawaited on early abort",
          badCode: `# Unstarted coroutine objects emit RuntimeWarning if loop exits early!`,
          badWhy: "Coroutines not yet inside Tasks won't be cancelled cleanly.",
          goodTitle: "Wrap all coros in Tasks inside TaskGroup",
          goodCode: `tasks = [tg.create_task(run_one(c)) for c in coros]`,
          goodWhy: "Structured cancellation closes every Task safely."
        },
        quiz: {
          question: "Why wrap `await coro` in `run_one` inside `TaskGroup`?",
          options: [
            "Semaphore bounds active slots while TaskGroup gives structured cancellation and input order",
            "Semaphore only takes ints",
            "To run in threads",
            "To ignore errors"
          ],
          correctIndex: 0,
          explanation: "Combines bounded concurrency, structured safety, and ordered output."
        }
      },
      {
        id: "l10_system_design",
        title: "System design scenarios",
        summary: "Design multi-tenant webhook dispatchers and 100k WebSocket gateways using per-tenant Semaphores (bulkheads), per-domain Circuit Breakers, and durable DLQs.",
        sim: {
          engine: "architecture",
          arch: "prod_stack",
          defaultScenario: "webhook_sys",
          scenarios: {
            webhook_sys: {
              label: "Multi-Tenant Webhook Dispatcher Blueprint",
              badge: "ok",
              maxTick: 28,
              cores: 1,
              code: `import asyncio
from collections import defaultdict


class WebhookDispatcher:
    def __init__(self) -> None:
        self.tenant_sems: dict[str, asyncio.Semaphore] = defaultdict(lambda: asyncio.Semaphore(5))

    async def deliver(self, tenant: str, url: str) -> str:
        async with self.tenant_sems[tenant]:  # Per-tenant bulkhead!
            async with asyncio.timeout(2.0):
                await asyncio.sleep(0.6)
                return f"delivered:{tenant}->{url}"


async def main() -> None:
    d = WebhookDispatcher()
    res = await asyncio.gather(
        d.deliver("acme", "https://acme.test/hook"),
        d.deliver("beta", "https://beta.test/hook"),
    )
    print(res)


if __name__ == "__main__":
    asyncio.run(main())`,
              tasks: [
                { id: "ing", name: "Ingest + Redis", segments: [{ start: 0, end: 4, kind: "cpu", label: "ENQUEUE" }] },
                { id: "wrk", name: "Tenant Bulkheads", segments: [{ start: 4, end: 18, kind: "io", label: "SEM + CB" }] },
                { id: "dlq", name: "Retry / DLQ", segments: [{ start: 18, end: 26, kind: "thread", label: "BACKOFF/DLQ" }] }
              ],
              events: [
                { tick: 0, line: 10, phase: "Per-tenant Semaphores isolate slow customers", running: ["WebhookDispatcher"], ready: [], timers: [], waiting: ["Tenant A & B hooks"], done: [], log: { text: "Bulkhead active: slow Tenant A cannot starve Tenant B", type: "ok" } },
                { tick: 20, line: 22, phase: "Deliveries & retries handled cleanly", running: ["main"], ready: [], timers: [], waiting: [], done: ["acme", "beta"], log: { text: "['delivered:acme->...', 'delivered:beta->...']", type: "ok" } }
              ]
            }
          }
        },
        mentalModel: "Isolation is king: never let one slow tenant webhook or dead domain exhaust shared workers.",
        internals: "Combine per-tenant Semaphores + per-domain Circuit Breakers + shared HTTPX pool + durable DLQ.",
        gotcha: {
          badTitle: "Noisy Neighbor Outage",
          badCode: `# 1 slow customer webhook fills all 100 global workers!`,
          badWhy: "Halts deliveries for every healthy customer.",
          goodTitle: "Per-tenant Semaphore + Circuit Breaker",
          goodCode: `async with tenant_sem[tid]: await domain_cb.call(post)`,
          goodWhy: "Bounds blast radius per tenant."
        },
        quiz: {
          question: "How do you prevent one slow customer webhook from starving all other tenants?",
          options: [
            "Remove timeouts",
            "Use per-tenant Semaphores (bulkheading) + per-domain Circuit Breakers + timeouts",
            "Global asyncio.Lock()",
            "Run sequentially"
          ],
          correctIndex: 1,
          explanation: "Bulkheads + Circuit Breakers isolate noisy neighbors."
        }
      },
      {
        id: "l10_prod_mistakes",
        title: "Common production mistakes",
        summary: "Avoid the 6 classic production bugs: sync blocking in `async def`, missing `await`, unheld `create_task`, shared `AsyncSession`, per-request `AsyncClient`, and unbounded `gather`.",
        sim: {
          engine: "timeline",
          defaultScenario: "checklist",
          scenarios: {
            checklist: {
              label: "6 Deadly Bugs → Production Fixes",
              badge: "danger",
              maxTick: 24,
              cores: 1,
              code: `import asyncio


async def production_checklist() -> None:
    # 1. No time.sleep / requests.get in async def -> await / to_thread
    # 2. Never forget await                          -> PYTHONASYNCIODEBUG=1
    # 3. Never drop create_task() reference          -> bg_tasks.add(t)
    # 4. Never share AsyncSession across gather()    -> 1 session per task
    # 5. Never create httpx.AsyncClient per request  -> share in lifespan
    # 6. Never run unbounded gather(100_000)         -> Worker Pool / Semaphore
    await asyncio.sleep(0.5)
    print("All 6 production invariants verified!")


if __name__ == "__main__":
    asyncio.run(production_checklist())`,
              tasks: [
                { id: "b1", name: "Bug 1: Sync Block", segments: [{ start: 0, end: 12, kind: "blocked", label: "FREEZE" }, { start: 12, end: 24, kind: "cpu", label: "FIXED" }] },
                { id: "b2", name: "Bug 3: GC Task", segments: [{ start: 0, end: 12, kind: "cancelled", label: "GC LOST" }, { start: 12, end: 24, kind: "cpu", label: "TRACKED" }] },
                { id: "b3", name: "Bug 6: Unbounded", segments: [{ start: 0, end: 12, kind: "blocked", label: "OOM / 429" }, { start: 12, end: 24, kind: "cpu", label: "BOUNDED" }] }
              ],
              events: [
                { tick: 0, line: 5, phase: "Reviewing the 6 classic production failures", running: ["Checklist"], ready: [], timers: [], waiting: [], done: [], log: { text: "Every item above causes silent outages in prod!", type: "err" } },
                { tick: 13, line: 12, phase: "All 6 resolved with production patterns", running: ["Checklist"], ready: [], timers: [], waiting: [], done: ["All 6 Fixed!"], log: { text: "All 6 production invariants verified!", type: "ok" } }
              ]
            }
          }
        },
        mentalModel: "Use this 6-point checklist in every async Python PR review.",
        internals: "Plus #7: never use bare <code>except:</code> (which swallows <code>CancelledError</code>).",
        gotcha: {
          badTitle: "Bare except: breaks shutdown",
          badCode: `try: await work()
except: pass  # Swallows CancelledError!`,
          badWhy: "Hangs timeouts and graceful termination.",
          goodTitle: "Catch Exception explicitly",
          goodCode: `except Exception as exc: logger.exception(exc)`,
          goodWhy: "Lets <code>CancelledError</code> propagate cleanly."
        },
        quiz: {
          question: "Which bug causes `create_task()` background work to vanish mid-flight with no error?",
          options: ["TaskGroup", "Not keeping a strong reference to the Task (GC'd)", "AsyncClient", "expire_on_commit=False"],
          correctIndex: 1,
          explanation: "Event loops only keep weak references to Tasks."
        }
      },
      {
        id: "l10_proj_aggregator",
        title: "Project: Concurrent API aggregator",
        summary: "Capstone 1: FastAPI `/dashboard/{uid}` aggregator combining Redis cache, `TaskGroup` fan-out, global `asyncio.timeout`, and Circuit-Breaker optional fallback.",
        sim: {
          engine: "architecture",
          arch: "backend_flow",
          defaultScenario: "aggregator",
          scenarios: {
            aggregator: {
              label: "Concurrent API Aggregator Blueprint",
              badge: "ok",
              maxTick: 30,
              cores: 1,
              code: `import asyncio


async def fetch_required(name: str, sec: float) -> dict:
    await asyncio.sleep(sec)
    return {name: "ok"}


async def fetch_optional_recs() -> list[str]:
    try:
        async with asyncio.timeout(0.5):
            await asyncio.sleep(1.5)  # Slow optional service!
            return ["item_99"]
    except Exception:
        return []  # Graceful fallback without failing TaskGroup!


async def get_dashboard(uid: str) -> dict:
    async with asyncio.timeout(1.8), asyncio.TaskGroup() as tg:
        prof = tg.create_task(fetch_required("profile", 0.9))
        ordr = tg.create_task(fetch_required("orders", 1.1))
        recs = tg.create_task(fetch_optional_recs())
    return {"uid": uid, **prof.result(), **ordr.result(), "recs": recs.result()}


if __name__ == "__main__":
    print(asyncio.run(get_dashboard("u-42")))`,
              tasks: [
                { id: "p", name: "profile (Req)", segments: [{ start: 0, end: 11, kind: "io", label: "200 OK" }] },
                { id: "o", name: "orders (Req)", segments: [{ start: 0, end: 14, kind: "io", label: "200 OK" }] },
                { id: "r", name: "recs (Optional)", segments: [{ start: 0, end: 6, kind: "io", label: "0.5s" }, { start: 6, end: 9, kind: "cancelled", label: "FALLBACK []" }] },
                { id: "res", name: "Aggregate 200", segments: [{ start: 14, end: 22, kind: "cpu", label: "RETURN JSON" }] }
              ],
              events: [
                { tick: 0, line: 20, phase: "TaskGroup fans out profile + orders + optional recs", running: ["main"], ready: [], timers: ["profile", "orders", "recs"], waiting: ["3 upstream APIs"], done: [], log: { text: "Fanned out 3 concurrent calls", type: "info" } },
                { tick: 7, line: 15, phase: "recs timed out at 0.5s -> returns graceful [] fallback!", running: ["recs"], ready: [], timers: ["profile", "orders"], waiting: [], done: ["recs (fallback [])"], log: { text: "recs degraded gracefully to []", type: "warn" } },
                { tick: 16, line: 23, phase: "Dashboard returned 200 OK in ~1.1s!", running: ["main"], ready: [], timers: [], waiting: [], done: ["profile", "orders", "recs"], log: { text: "{'uid': 'u-42', 'profile': 'ok', 'orders': 'ok', 'recs': []}", type: "ok" } }
              ]
            }
          }
        },
        mentalModel: "Separate critical calls from optional enrichments (catch + fallback inside optional task) under one outer deadline.",
        internals: "Add singleflight future coalescing on hot cache misses to stop cache stampedes.",
        gotcha: {
          badTitle: "Cache Stampede on hot key expiry",
          badCode: `# 500 concurrent cache misses hit DB at once!`,
          badWhy: "Thundering herd on TTL expiry.",
          goodTitle: "Coalesce with singleflight Future map",
          goodCode: `if k in inflight: return await inflight[k]`,
          goodWhy: "Only 1 upstream call runs per hot key."
        },
        quiz: {
          question: "Why should `fetch_optional_recs` return fallback `[]` inside itself instead of raising into `TaskGroup`?",
          options: [
            "TaskGroup ignores exceptions",
            "An unhandled exception inside TaskGroup cancels critical sibling tasks (profile & orders)",
            "Skips Redis",
            "Freezes loop"
          ],
          correctIndex: 1,
          explanation: "TaskGroup cancels all siblings when any child raises."
        }
      },
      {
        id: "l10_proj_rag",
        title: "Project: Production-grade async RAG pipeline",
        summary: "Capstone 2: Full end-to-end async RAG pipeline—parallel Vector + BM25 retrieval (`TaskGroup` + timeout), `to_thread` reranking, Dual Token Bucket LLM quota, and SSE token streaming.",
        sim: {
          engine: "architecture",
          arch: "rag_dag",
          defaultScenario: "full_rag",
          scenarios: {
            full_rag: {
              label: "End-to-End Production Async RAG Pipeline",
              badge: "ok",
              maxTick: 32,
              cores: 1,
              code: `import asyncio


async def embed_query(q: str) -> list[float]:
    await asyncio.sleep(0.3); return [0.4, 0.9]

async def vec_search(v: list[float]) -> list[str]:
    await asyncio.sleep(0.7); return ["chunk_1", "chunk_2"]

async def bm25_search(q: str) -> list[str]:
    await asyncio.sleep(0.6); return ["chunk_2", "chunk_3"]

def sync_rerank(chunks: list[str]) -> list[str]:
    return sorted(set(chunks))  # CPU/CrossEncoder -> offload!


async def rag_pipeline(query: str) -> None:
    vec = await embed_query(query)
    async with asyncio.timeout(1.5), asyncio.TaskGroup() as tg:
        t_v = tg.create_task(vec_search(vec))
        t_b = tg.create_task(bm25_search(query))
    top_docs = await asyncio.to_thread(sync_rerank, t_v.result() + t_b.result())
    for tok in ["Grounded ", "on ", *top_docs]:
        await asyncio.sleep(0.2)
        print("SSE token:", tok)


if __name__ == "__main__":
    asyncio.run(rag_pipeline("How does TaskGroup work?"))`,
              tasks: [
                { id: "e", name: "1. embed_query", segments: [{ start: 0, end: 4, kind: "io", label: "0.3s" }] },
                { id: "v", name: "2a. vec_search", segments: [{ start: 4, end: 12, kind: "io", label: "PARALLEL" }] },
                { id: "b", name: "2b. bm25_search", segments: [{ start: 4, end: 11, kind: "io", label: "PARALLEL" }] },
                { id: "rr", name: "3. to_thread rerank", segments: [{ start: 12, end: 17, kind: "thread", label: "THREADPOOL" }] },
                { id: "st", name: "4. SSE Stream", segments: [{ start: 17, end: 30, kind: "io", label: "STREAM TOKENS" }] }
              ],
              events: [
                { tick: 0, line: 18, phase: "Embed query via shared AsyncClient", running: ["embed_query"], ready: [], timers: ["embed (0.3s)"], waiting: [], done: [], log: { text: "Query embedded", type: "info" } },
                { tick: 4, line: 20, phase: "TaskGroup + timeout(1.5) queries Vector & BM25 in parallel", running: ["rag_pipeline"], ready: [], timers: ["vec (0.7s)", "bm25 (0.6s)"], waiting: ["Hybrid Retrieval"], done: ["embed"], log: { text: "Vector + BM25 running concurrently", type: "info" } },
                { tick: 12, line: 22, phase: "Local reranker offloaded cleanly via asyncio.to_thread()", running: [], ready: [], timers: [], waiting: ["main"], offload: ["ThreadPool: sync_rerank"], done: ["vec", "bm25"], log: { text: "Reranked top chunks off-loop", type: "ok" } },
                { tick: 19, line: 25, phase: "Streaming grounded tokens to SSE client", running: ["rag_pipeline"], ready: [], timers: [], waiting: ["SSE stream"], done: ["All"], log: { text: "SSE token: Grounded on chunk_1 chunk_2 chunk_3", type: "ok" } }
              ]
            }
          }
        },
        mentalModel: "All 10 levels combined: non-blocking I/O, TaskGroup retrieval, timeouts, <code>to_thread</code> reranking, TokenBucket LLM quotas, SSE streaming, and graceful pool shutdown.",
        internals: "For document ingestion, pair a bounded <code>asyncio.Queue</code> with fixed embedding workers + exponential backoff.",
        gotcha: {
          badTitle: "Bottleneck: Local CrossEncoder reranker on the event loop",
          badCode: `scores = reranker.predict(pairs)  # Stalls all SSE streams!`,
          badWhy: "PyTorch/CPU inference freezes the event loop.",
          goodTitle: "Offload with to_thread or dedicated inference service",
          goodCode: `scores = await asyncio.to_thread(reranker.predict, pairs)`,
          goodWhy: "Keeps streaming users smooth and lag-free."
        },
        quiz: {
          question: "Which combination protects a production Async RAG API end-to-end?",
          options: [
            "Sequential + unbounded gather",
            "Pooled clients + TaskGroup retrieval with timeout + to_thread rerank + TokenBucket LLM limiter + SSE disconnect check + graceful shutdown",
            "time.sleep + threading.local",
            "New AsyncClient per request"
          ],
          correctIndex: 1,
          explanation: "Every layer works together for low latency, bounded memory, and resilience."
        }
      }
    ]
  }
];
