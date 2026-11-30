window.AsyncVisual = window.AsyncVisual || {};
window.AsyncVisual.LEVELS_PART1 = [
  {
    id: 1,
    title: "Level 1 — Fundamentals",
    badge: "Zero",
    description: "Build rock-solid intuition: sync vs async, blocking vs non-blocking, concurrency vs parallelism, CPU vs I/O, and Process vs Thread vs Coroutine.",
    topics: [
      {
        id: "l1_sync_vs_async",
        title: "Synchronous vs asynchronous programming",
        summary: "Synchronous code executes one operation to completion before starting the next. Asynchronous code yields control during waits so other tasks progress concurrently.",
        sim: {
          engine: "timeline",
          defaultScenario: "async",
          scenarios: {
            sync: {
              label: "Synchronous (5.0s)",
              badge: "warn",
              maxTick: 50,
              cores: 1,
              code: `import time


def fetch_user() -> str:
    print("Fetching user...")
    time.sleep(3)
    print("User fetched")
    return "user_1"


def fetch_orders() -> str:
    print("Fetching orders...")
    time.sleep(2)
    print("Orders fetched")
    return "orders_1"


def main() -> None:
    start = time.perf_counter()
    user = fetch_user()
    orders = fetch_orders()
    elapsed = time.perf_counter() - start
    print(f"Done ({user}, {orders}) in {elapsed:.2f}s")


if __name__ == "__main__":
    main()`,
              tasks: [
                { id: "main", name: "MainThread", segments: [
                  { start: 0, end: 2, kind: "cpu", label: "RUN" },
                  { start: 2, end: 30, kind: "blocked", label: "SLEEP 3s" },
                  { start: 30, end: 33, kind: "cpu", label: "RUN" },
                  { start: 33, end: 50, kind: "blocked", label: "SLEEP 2s" }
                ]},
                { id: "user", name: "fetch_user()", segments: [
                  { start: 0, end: 2, kind: "cpu", label: "START" },
                  { start: 2, end: 30, kind: "blocked", label: "WAIT 3s" },
                  { start: 30, end: 31, kind: "cpu", label: "RETURN" }
                ]},
                { id: "orders", name: "fetch_orders()", segments: [
                  { start: 0, end: 31, kind: "idle", label: "NOT STARTED" },
                  { start: 31, end: 33, kind: "cpu", label: "START" },
                  { start: 33, end: 50, kind: "blocked", label: "WAIT 2s" }
                ]}
              ],
              events: [
                { tick: 0, line: 20, phase: "main() calls fetch_user() — runs on MainThread", running: ["fetch_user"], ready: [], timers: [], waiting: [], done: [], loopBlocked: false, log: { text: "Fetching user...", type: "info" } },
                { tick: 3, line: 6, phase: "Thread sleeps in OS kernel for 3s (blocks everything)", running: [], ready: [], timers: [], waiting: ["MainThread (time.sleep 3s)"], done: [], loopBlocked: true },
                { tick: 30, line: 7, phase: "fetch_user() returns; NOW fetch_orders() starts", running: ["fetch_user"], ready: [], timers: [], waiting: [], done: ["fetch_user"], loopBlocked: false, log: { text: "User fetched", type: "ok" } },
                { tick: 31, line: 21, phase: "main() calls fetch_orders()", running: ["fetch_orders"], ready: [], timers: [], waiting: [], done: ["fetch_user"], loopBlocked: false, log: { text: "Fetching orders...", type: "info" } },
                { tick: 34, line: 13, phase: "Thread blocked again in time.sleep(2)", running: [], ready: [], timers: [], waiting: ["MainThread (time.sleep 2s)"], done: ["fetch_user"], loopBlocked: true },
                { tick: 50, line: 23, phase: "Sequential total: 5.00s", running: [], ready: [], timers: [], waiting: [], done: ["MainThread", "fetch_user", "fetch_orders"], loopBlocked: false, log: { text: "Orders fetched — Done (user_1, orders_1) in 5.00s", type: "warn" } }
              ]
            },
            async: {
              label: "Asynchronous (3.0s)",
              badge: "ok",
              maxTick: 30,
              cores: 1,
              code: `import asyncio
import time


async def fetch_user() -> str:
    print("Fetching user...")
    await asyncio.sleep(3)
    print("User fetched")
    return "user_1"


async def fetch_orders() -> str:
    print("Fetching orders...")
    await asyncio.sleep(2)
    print("Orders fetched")
    return "orders_1"


async def main() -> None:
    start = time.perf_counter()
    user, orders = await asyncio.gather(
        fetch_user(),
        fetch_orders(),
    )
    elapsed = time.perf_counter() - start
    print(f"Done ({user}, {orders}) in {elapsed:.2f}s")


if __name__ == "__main__":
    asyncio.run(main())`,
              tasks: [
                { id: "user", name: "fetch_user()", segments: [
                  { start: 0, end: 2, kind: "cpu", label: "START" },
                  { start: 2, end: 29, kind: "io", label: "AWAIT 3s" },
                  { start: 29, end: 30, kind: "cpu", label: "DONE" }
                ]},
                { id: "orders", name: "fetch_orders()", segments: [
                  { start: 0, end: 2, kind: "idle", label: "QUEUED" },
                  { start: 2, end: 4, kind: "cpu", label: "START" },
                  { start: 4, end: 22, kind: "io", label: "AWAIT 2s" },
                  { start: 22, end: 24, kind: "cpu", label: "DONE" }
                ]}
              ],
              events: [
                { tick: 0, line: 21, phase: "Event loop runs fetch_user() until await", running: ["fetch_user"], ready: ["fetch_orders"], timers: [], waiting: [], done: [], log: { text: "Fetching user...", type: "info" } },
                { tick: 2, line: 7, phase: "fetch_user registers 3s timer -> loop pops fetch_orders!", running: ["fetch_orders"], ready: [], timers: ["fetch_user (3.0s)"], waiting: ["Timer Heap (epoll timeout)"], done: [], log: { text: "Fetching orders...", type: "info" } },
                { tick: 4, line: 14, phase: "Both suspended; selector sleeps at 0% CPU until 2.0s timer", running: [], ready: [], timers: ["fetch_orders (2.0s)", "fetch_user (3.0s)"], waiting: ["OS Selector sleeping"], done: [] },
                { tick: 22, line: 15, phase: "2.0s timer fires -> fetch_orders wakes & finishes first!", running: ["fetch_orders"], ready: [], timers: ["fetch_user (1.0s left)"], waiting: [], done: [], log: { text: "Orders fetched", type: "ok" } },
                { tick: 29, line: 8, phase: "3.0s timer fires -> fetch_user wakes & finishes", running: ["fetch_user"], ready: [], timers: [], waiting: [], done: ["fetch_orders"], log: { text: "User fetched", type: "ok" } },
                { tick: 30, line: 26, phase: "Concurrent total: 3.00s (Saved 2.0s!)", running: [], ready: [], timers: [], waiting: [], done: ["fetch_orders", "fetch_user"], log: { text: "Done (user_1, orders_1) in 3.00s", type: "ok" } }
              ]
            }
          }
        },
        mentalModel: "Imagine a chef making pasta and toast. Synchronous: boil pasta for 10 min staring at the pot, THEN put bread in the toaster for 2 min (12 min total). Asynchronous: put pasta on to boil, immediately start the toaster while waiting, and serve both in 10 min. Same 1 chef (single thread), zero wasted idle waiting.",
        internals: "In synchronous Python, <code>time.sleep()</code> or <code>requests.get()</code> puts the OS thread to sleep inside the kernel—no other Python code on that thread can run. In <code>asyncio</code>, <code>await</code> suspends only the current coroutine frame on the heap and hands control back to the event loop, which picks the next ready task in microseconds.",
        gotcha: {
          badTitle: "Anti-Pattern: async def without concurrency",
          badCode: `async def main():
    user = await fetch_user()      # Takes 3s
    orders = await fetch_orders()  # Starts AFTER! Takes 2s (5s total)`,
          badWhy: "Awaiting two coroutines one after another runs them sequentially.",
          goodTitle: "Production Pattern: Schedule concurrently",
          goodCode: `async def main():
    async with asyncio.TaskGroup() as tg:
        u = tg.create_task(fetch_user())
        o = tg.create_task(fetch_orders())
    # Total = max(3s, 2s) = 3s`,
          goodWhy: "Both coroutines are wrapped in Tasks so the event loop overlaps their waits."
        },
        quiz: {
          question: "In the async version above (3s user fetch, 2s orders fetch), which prints FIRST after 'Fetching orders...'?",
          options: [
            "User fetched (because fetch_user started first)",
            "Orders fetched (because 2s completes before 3s)",
            "Both print simultaneously",
            "It raises RuntimeError"
          ],
          correctIndex: 1,
          explanation: "Both start at ~0.0s. fetch_orders sleeps 2s while fetch_user sleeps 3s, so fetch_orders resumes and prints first at t=2.0s."
        }
      },
      {
        id: "l1_blocking_vs_nonblocking",
        title: "Blocking vs non-blocking operations",
        summary: "Blocking calls halt the calling thread until data arrives. Non-blocking calls register with an OS selector (epoll/kqueue/IOCP) to notify the event loop when ready.",
        sim: {
          engine: "timeline",
          defaultScenario: "nonblocking",
          scenarios: {
            blocking: {
              label: "Blocking time.sleep() Freezes Loop",
              badge: "danger",
              maxTick: 40,
              cores: 1,
              code: `import asyncio
import time


async def bad_handler() -> str:
    print("bad_handler started (blocking!)")
    time.sleep(2.5)  # Freezes event loop thread!
    print("bad_handler finished")
    return "done"


async def heartbeat() -> None:
    for i in range(1, 5):
        print(f"heartbeat ping #{i}")
        await asyncio.sleep(0.5)


async def main() -> None:
    await asyncio.gather(bad_handler(), heartbeat())


if __name__ == "__main__":
    asyncio.run(main())`,
              tasks: [
                { id: "bad", name: "bad_handler", segments: [{ start: 0, end: 2, kind: "cpu", label: "START" }, { start: 2, end: 28, kind: "blocked", label: "FROZEN LOOP" }, { start: 28, end: 30, kind: "cpu", label: "DONE" }] },
                { id: "hb", name: "heartbeat", segments: [{ start: 0, end: 2, kind: "idle", label: "STARVED" }, { start: 2, end: 28, kind: "blocked", label: "MISSED!" }, { start: 28, end: 35, kind: "cpu", label: "LATE PING" }] }
              ],
              events: [
                { tick: 0, line: 7, phase: "bad_handler calls blocking time.sleep(2.5)", running: ["bad_handler"], ready: ["heartbeat"], timers: [], waiting: [], done: [], loopBlocked: true, log: { text: "bad_handler started (blocking!) -> EVENT LOOP FROZEN", type: "err" } },
                { tick: 15, line: 7, phase: "Heartbeat starved in _ready — healthcheck fails!", running: [], ready: ["heartbeat (starved!)"], timers: [], waiting: ["Kernel sleep (thread halted)"], done: [], loopBlocked: true, log: { text: "WARNING: Heartbeat missed 3 ticks!", type: "err" } },
                { tick: 28, line: 14, phase: "Blocking call returns; heartbeat finally runs 2.5s late", running: ["heartbeat"], ready: [], timers: [], waiting: [], done: ["bad_handler"], loopBlocked: false, log: { text: "heartbeat ping #1 (2.5s late!)", type: "warn" } }
              ]
            },
            nonblocking: {
              label: "Non-Blocking I/O (OS Selector)",
              badge: "ok",
              maxTick: 40,
              cores: 1,
              code: `import asyncio


async def non_blocking_io() -> str:
    print("Socket registered in epoll/IOCP...")
    await asyncio.sleep(2.5)  # Simulates non-blocking network I/O
    print("Socket readable -> response received!")
    return "200 OK"


async def heartbeat() -> None:
    for i in range(1, 5):
        print(f"heartbeat ping #{i}")
        await asyncio.sleep(0.5)


async def main() -> None:
    res, _ = await asyncio.gather(non_blocking_io(), heartbeat())
    print("Result:", res)


if __name__ == "__main__":
    asyncio.run(main())`,
              tasks: [
                { id: "good", name: "non_blocking_io", segments: [{ start: 0, end: 2, kind: "cpu", label: "SEND" }, { start: 2, end: 28, kind: "io", label: "OS SELECTOR" }, { start: 28, end: 30, kind: "cpu", label: "RECV" }] },
                { id: "hb", name: "heartbeat", segments: [{ start: 2, end: 4, kind: "cpu", label: "PING 1" }, { start: 4, end: 12, kind: "io", label: "WAIT" }, { start: 12, end: 14, kind: "cpu", label: "PING 2" }, { start: 14, end: 22, kind: "io", label: "WAIT" }, { start: 22, end: 24, kind: "cpu", label: "PING 3" }] }
              ],
              events: [
                { tick: 0, line: 6, phase: "non_blocking_io parks socket in OS selector -> yields!", running: ["non_blocking_io"], ready: ["heartbeat"], timers: [], waiting: [], done: [], log: { text: "Socket registered in epoll/IOCP...", type: "info" } },
                { tick: 3, line: 13, phase: "Heartbeat #1 runs immediately", running: ["heartbeat"], ready: [], timers: ["heartbeat (0.5s)"], waiting: ["fd=7 (socket read)"], done: [], log: { text: "heartbeat ping #1", type: "ok" } },
                { tick: 13, line: 13, phase: "Heartbeat #2 runs right on time", running: ["heartbeat"], ready: [], timers: ["heartbeat (0.5s)"], waiting: ["fd=7 (socket read)"], done: [], log: { text: "heartbeat ping #2", type: "ok" } },
                { tick: 23, line: 13, phase: "Heartbeat #3 runs right on time", running: ["heartbeat"], ready: [], timers: ["heartbeat (0.5s)"], waiting: ["fd=7 (socket read)"], done: [], log: { text: "heartbeat ping #3", type: "ok" } },
                { tick: 28, line: 7, phase: "OS Selector signals fd=7 readable -> wakes coroutine!", running: ["non_blocking_io"], ready: [], timers: [], waiting: [], done: ["heartbeat", "non_blocking_io"], log: { text: "Socket readable -> Result: 200 OK", type: "ok" } }
              ]
            }
          }
        },
        mentalModel: "Blocking = calling a restaurant and holding the phone line silently until they cook your pizza. Non-blocking = placing your order, getting a buzzer (OS file descriptor), and handling 50 other errands until the buzzer vibrates.",
        internals: "OS sockets use <code>O_NONBLOCK</code>. When Python calls <code>recv()</code> and no bytes are ready, the kernel returns <code>EAGAIN</code> instead of sleeping the thread. Asyncio registers that file descriptor with <code>selectors</code> (<code>epoll</code>/<code>kqueue</code>/<code>IOCP</code>) and wakes the task only when data arrives.",
        gotcha: {
          badTitle: "Trap: Mixing sync libraries inside async def",
          badCode: `async def get_profile(uid: int):
    return requests.get(f"https://api/{uid}").json()  # Blocks loop!`,
          badWhy: "One <code>requests.get()</code> stalls every WebSocket and HTTP request on that worker.",
          goodTitle: "Fix: Async-native client or asyncio.to_thread()",
          goodCode: `async def get_profile(uid: int):
    resp = await client.get(f"https://api/{uid}")
    return resp.json()`,
          goodWhy: "Use <code>httpx</code>, <code>aiohttp</code>, <code>asyncpg</code>, or <code>await asyncio.to_thread(...)</code>."
        },
        quiz: {
          question: "If you call `time.sleep(5)` inside an `async def` endpoint in FastAPI, what happens?",
          options: [
            "Only that request waits 5s; other async requests continue normally",
            "The entire event loop thread freezes for 5s, stalling all concurrent requests",
            "Python automatically converts time.sleep into asyncio.sleep",
            "Python raises BlockingIOError"
          ],
          correctIndex: 1,
          explanation: "time.sleep() blocks the OS thread running the event loop, starving every coroutine on that loop."
        }
      },
      {
        id: "l1_concurrency_vs_parallelism",
        title: "Concurrency vs parallelism",
        summary: "Concurrency is interleaved progress on 1+ cores (ideal for I/O). Parallelism is simultaneous execution on multiple CPU cores (ideal for heavy compute).",
        sim: {
          engine: "timeline",
          defaultScenario: "concurrent",
          scenarios: {
            concurrent: {
              label: "Concurrency (1 Core · Event Loop)",
              badge: "info",
              maxTick: 34,
              cores: 1,
              code: `import asyncio


async def io_task(name: str, delay: float) -> str:
    print(f"[{name}] start CPU prep")
    await asyncio.sleep(delay)  # Yields to Background I/O!
    print(f"[{name}] finish CPU parse")
    return name


async def main() -> None:
    results = await asyncio.gather(
        io_task("A", 1.5),
        io_task("B", 1.6),
        io_task("C", 1.7),
    )
    print("Concurrent results:", results)


if __name__ == "__main__":
    asyncio.run(main())`,
              tasks: [
                { id: "a", name: "Task A (Core 0)", segments: [{ start: 0, end: 3, kind: "cpu", label: "PREP" }, { start: 3, end: 18, kind: "io", label: "BG I/O" }, { start: 18, end: 21, kind: "cpu", label: "PARSE" }] },
                { id: "b", name: "Task B (Core 0)", segments: [{ start: 3, end: 6, kind: "cpu", label: "PREP" }, { start: 6, end: 22, kind: "io", label: "BG I/O" }, { start: 22, end: 25, kind: "cpu", label: "PARSE" }] },
                { id: "c", name: "Task C (Core 0)", segments: [{ start: 6, end: 9, kind: "cpu", label: "PREP" }, { start: 9, end: 26, kind: "io", label: "BG I/O" }, { start: 26, end: 30, kind: "cpu", label: "PARSE" }] }
              ],
              events: [
                { tick: 0, line: 5, phase: "Core 0 executes Task A prep slice", running: ["Task A"], ready: ["Task B", "Task C"], timers: [], waiting: [], done: [], log: { text: "[A] start CPU prep", type: "info" } },
                { tick: 3, line: 6, phase: "Task A awaits Background I/O -> Core 0 switches to Task B", running: ["Task B"], ready: ["Task C"], timers: [], waiting: ["Task A (I/O)"], done: [], log: { text: "[B] start CPU prep", type: "info" } },
                { tick: 6, line: 6, phase: "Task B awaits -> Core 0 switches to Task C", running: ["Task C"], ready: [], timers: [], waiting: ["Task A (I/O)", "Task B (I/O)"], done: [], log: { text: "[C] start CPU prep", type: "info" } },
                { tick: 18, line: 7, phase: "Task A I/O ready -> finishes on Core 0", running: ["Task A"], ready: [], timers: [], waiting: ["Task B (I/O)", "Task C (I/O)"], done: [], log: { text: "[A] finish CPU parse", type: "ok" } },
                { tick: 30, line: 17, phase: "All 3 interleaved cleanly on 1 core!", running: [], ready: [], timers: [], waiting: [], done: ["Task A", "Task B", "Task C"], log: { text: "Concurrent results: ['A', 'B', 'C']", type: "ok" } }
              ]
            },
            parallel: {
              label: "Parallelism (4 Cores · ProcessPool)",
              badge: "ok",
              maxTick: 24,
              cores: 4,
              code: `import asyncio
from concurrent.futures import ProcessPoolExecutor


def heavy_compute(n: int) -> int:
    return sum(i * i for i in range(n))


async def main() -> None:
    loop = asyncio.get_running_loop()
    with ProcessPoolExecutor(max_workers=4) as pool:
        tasks = [loop.run_in_executor(pool, heavy_compute, 5_000_000) for _ in range(4)]
        results = await asyncio.gather(*tasks)
    print("Parallel results count:", len(results))


if __name__ == "__main__":
    asyncio.run(main())`,
              tasks: [
                { id: "p1", name: "Proc 1 (Core 0)", segments: [{ start: 2, end: 20, kind: "thread", label: "CPU CORE 0" }] },
                { id: "p2", name: "Proc 2 (Core 1)", segments: [{ start: 2, end: 20, kind: "thread", label: "CPU CORE 1" }] },
                { id: "p3", name: "Proc 3 (Core 2)", segments: [{ start: 2, end: 20, kind: "thread", label: "CPU CORE 2" }] },
                { id: "p4", name: "Proc 4 (Core 3)", segments: [{ start: 2, end: 20, kind: "thread", label: "CPU CORE 3" }] }
              ],
              events: [
                { tick: 0, line: 12, phase: "Event loop dispatches 4 CPU jobs to ProcessPoolExecutor", running: ["main()"], ready: [], timers: [], waiting: [], offload: ["Proc 1..4"], done: [], log: { text: "Spawned 4 worker processes across 4 CPU cores", type: "info" } },
                { tick: 10, line: 13, phase: "4 CPU cores run simultaneously while Event Loop stays idle/free!", running: [], ready: [], timers: [], waiting: ["main() awaiting futures"], offload: ["Proc 1 (C0)", "Proc 2 (C1)", "Proc 3 (C2)", "Proc 4 (C3)"], done: [] },
                { tick: 21, line: 14, phase: "All 4 CPU results returned!", running: ["main()"], ready: [], timers: [], waiting: [], offload: [], done: ["Proc 1..4"], log: { text: "Parallel results count: 4", type: "ok" } }
              ]
            }
          }
        },
        mentalModel: "Concurrency is one juggler keeping 5 balls in the air (interleaving). Parallelism is 4 chefs chopping 4 onions at the exact same instant (multiple hardware cores).",
        internals: "Because standard CPython uses the GIL, OS threads cannot execute Python bytecode in parallel across cores; use <code>asyncio</code> for I/O concurrency and <code>ProcessPoolExecutor</code> for true multi-core CPU parallelism.",
        gotcha: {
          badTitle: "Myth: Asyncio speeds up pure Python CPU loops",
          badCode: `async def hash_all(pwds):
    return await asyncio.gather(*(cpu_hash(p) for p in pwds))`,
          badWhy: "Without an <code>await</code> inside <code>cpu_hash</code>, tasks execute sequentially with zero speedup.",
          goodTitle: "Fix: Asyncio coordinates + ProcessPool computes",
          goodCode: `await asyncio.gather(*(loop.run_in_executor(pool, cpu_hash, p) for p in pwds))`,
          goodWhy: "Combine event-loop orchestration with process workers for CPU work."
        },
        quiz: {
          question: "Can a single-core machine run tasks concurrently? Can it run them in parallel?",
          options: [
            "Yes concurrently, No in parallel",
            "No concurrently, Yes in parallel",
            "Yes to both",
            "No to both"
          ],
          correctIndex: 0,
          explanation: "Concurrency only requires interleaved progress on 1 core; true parallelism requires multiple execution cores."
        }
      },
      {
        id: "l1_cpu_vs_io",
        title: "CPU-bound vs I/O-bound operations",
        summary: "I/O-bound tasks wait on network, DB, or disk → use asyncio. CPU-bound tasks crunch numbers continuously → offload to ProcessPoolExecutor.",
        sim: {
          engine: "timeline",
          defaultScenario: "io_bound",
          scenarios: {
            io_bound: {
              label: "I/O-Bound (95% Wait → Asyncio Wins)",
              badge: "ok",
              maxTick: 32,
              cores: 1,
              code: `import asyncio


async def call_service(req_id: int) -> str:
    payload = f"req-{req_id}"     # <1ms CPU
    await asyncio.sleep(2.2)      # 2200ms Network I/O wait
    return f"{payload}:200"       # <1ms CPU


async def main() -> None:
    res = await asyncio.gather(*(call_service(i) for i in range(1, 5)))
    print("Responses:", res)


if __name__ == "__main__":
    asyncio.run(main())`,
              tasks: [
                { id: "r1", name: "Req 1", segments: [{ start: 0, end: 2, kind: "cpu" }, { start: 2, end: 24, kind: "io", label: "NET I/O" }, { start: 24, end: 26, kind: "cpu" }] },
                { id: "r2", name: "Req 2", segments: [{ start: 2, end: 4, kind: "cpu" }, { start: 4, end: 26, kind: "io", label: "NET I/O" }, { start: 26, end: 28, kind: "cpu" }] },
                { id: "r3", name: "Req 3", segments: [{ start: 4, end: 6, kind: "cpu" }, { start: 6, end: 28, kind: "io", label: "NET I/O" }, { start: 28, end: 30, kind: "cpu" }] },
                { id: "r4", name: "Req 4", segments: [{ start: 6, end: 8, kind: "cpu" }, { start: 8, end: 30, kind: "io", label: "NET I/O" }, { start: 30, end: 32, kind: "cpu" }] }
              ],
              events: [
                { tick: 0, line: 5, phase: "Tiny CPU prep -> parked on OS Selector", running: ["Req 1"], ready: ["Req 2..4"], timers: [], waiting: [], done: [], log: { text: "Launching 4 I/O requests...", type: "info" } },
                { tick: 14, line: 6, phase: "All 4 sockets awaiting response in Kernel (0% Python CPU)", running: [], ready: [], timers: [], waiting: ["Req 1..4 (Network I/O)"], done: [] },
                { tick: 32, line: 12, phase: "All 4 completed in ~1x latency!", running: [], ready: [], timers: [], waiting: [], done: ["Req 1", "Req 2", "Req 3", "Req 4"], log: { text: "Responses: ['req-1:200', ..., 'req-4:200']", type: "ok" } }
              ]
            },
            cpu_bound: {
              label: "CPU-Bound in async def (Starves Loop!)",
              badge: "danger",
              maxTick: 40,
              cores: 1,
              code: `import asyncio


async def cpu_heavy(n: int) -> int:
    # NO await! Holds Python CPU 100% until finished
    return sum(i * i for i in range(n))


async def healthcheck() -> None:
    await asyncio.sleep(0.1)
    print("Healthcheck: 200 OK")


async def main() -> None:
    await asyncio.gather(cpu_heavy(40_000_000), cpu_heavy(40_000_000), healthcheck())


if __name__ == "__main__":
    asyncio.run(main())`,
              tasks: [
                { id: "c1", name: "cpu_heavy #1", segments: [{ start: 0, end: 19, kind: "blocked", label: "100% CPU" }] },
                { id: "c2", name: "cpu_heavy #2", segments: [{ start: 0, end: 19, kind: "idle", label: "QUEUED" }, { start: 19, end: 38, kind: "blocked", label: "100% CPU" }] },
                { id: "api", name: "healthcheck()", segments: [{ start: 0, end: 38, kind: "blocked", label: "STARVED 3.8s!" }, { start: 38, end: 40, kind: "cpu", label: "LATE" }] }
              ],
              events: [
                { tick: 0, line: 6, phase: "cpu_heavy #1 hogs event loop with zero await points", running: ["cpu_heavy #1"], ready: ["cpu_heavy #2", "healthcheck"], timers: [], waiting: [], done: [], loopBlocked: true, log: { text: "Loop blocked by 100% CPU loop!", type: "err" } },
                { tick: 20, line: 6, phase: "cpu_heavy #2 runs; healthcheck still starved!", running: ["cpu_heavy #2"], ready: ["healthcheck"], timers: [], waiting: [], done: ["cpu_heavy #1"], loopBlocked: true, log: { text: "Healthcheck timed out!", type: "err" } },
                { tick: 39, line: 11, phase: "healthcheck finally finishes 3.8s late", running: ["healthcheck"], ready: [], timers: [], waiting: [], done: ["cpu_heavy #1", "cpu_heavy #2", "healthcheck"], loopBlocked: false, log: { text: "Healthcheck: 200 OK (way too late!)", type: "warn" } }
              ]
            }
          }
        },
        mentalModel: "Ask: 'Is the CPU sweating or waiting?' Calling Postgres/LLM/S3 = waiting (<code>asyncio</code>). Parsing 50MB JSON, hashing passwords, or image resizing = sweating (<code>ProcessPoolExecutor</code>).",
        internals: "An event loop does ~100k+ coroutine switches/sec, but any synchronous CPU burst of 100ms adds +100ms tail latency to every other task on that loop.",
        gotcha: {
          badTitle: "Hidden CPU Trap: Huge json.loads() or bcrypt",
          badCode: `async def webhook(raw: bytes):
    return json.loads(raw)  # 25MB JSON freezes loop for 200ms!`,
          badWhy: "Pure-CPU parsing or crypto blocks the event loop just like <code>time.sleep</code>.",
          goodTitle: "Fix: Offload heavy parsing/crypto",
          goodCode: `async def webhook(raw: bytes):
    return await asyncio.to_thread(json.loads, raw)`,
          goodWhy: "Offload heavy CPU/blocking work so the event loop stays responsive."
        },
        quiz: {
          question: "Which workload gains the LEAST from single-thread asyncio (without ProcessPool)?",
          options: [
            "Fetching 200 URLs concurrently",
            "Querying Redis + Postgres + LLM API",
            "Computing SHA-256 hashes 10 million times",
            "Handling 5,000 idle WebSocket connections"
          ],
          correctIndex: 2,
          explanation: "Hashing 10M times is pure CPU work; without ProcessPoolExecutor it runs sequentially."
        }
      },
      {
        id: "l1_process_thread_coro",
        title: "Process vs thread vs coroutine",
        summary: "Processes (~30MB+, OS-isolated, multi-core), Threads (~8MB stack, OS-preempted, GIL), Coroutines (~2KB, cooperative, 100k+ per loop).",
        sim: {
          engine: "timeline",
          defaultScenario: "compare",
          scenarios: {
            compare: {
              label: "Compare Footprint & Scheduling",
              badge: "info",
              maxTick: 30,
              cores: 2,
              code: `import asyncio, os, threading
from concurrent.futures import ProcessPoolExecutor, ThreadPoolExecutor


def worker_info(kind: str) -> str:
    return f"{kind}: pid={os.getpid()} tid={threading.get_ident()}"


async def coro_worker(i: int) -> str:
    await asyncio.sleep(0.5)
    return worker_info(f"coro-{i}")


async def main() -> None:
    loop = asyncio.get_running_loop()
    with ThreadPoolExecutor(2) as tp, ProcessPoolExecutor(2) as pp:
        results = await asyncio.gather(
            coro_worker(1),
            loop.run_in_executor(tp, worker_info, "thread"),
            loop.run_in_executor(pp, worker_info, "process"),
        )
    for r in results:
        print(r)


if __name__ == "__main__":
    asyncio.run(main())`,
              tasks: [
                { id: "proc", name: "OS Process (~30MB)", segments: [{ start: 0, end: 8, kind: "thread", label: "SPAWN PID" }, { start: 8, end: 22, kind: "cpu", label: "OWN GIL" }, { start: 22, end: 30, kind: "io", label: "IPC PIPE" }] },
                { id: "thr", name: "OS Thread (~8MB)", segments: [{ start: 0, end: 4, kind: "thread", label: "STACK" }, { start: 4, end: 12, kind: "cpu", label: "GIL" }, { start: 12, end: 20, kind: "blocked", label: "PREEMPT" }, { start: 20, end: 30, kind: "cpu", label: "RESUME" }] },
                { id: "coro", name: "Coroutine (~2KB)", segments: [{ start: 0, end: 2, kind: "cpu", label: "CREATE" }, { start: 2, end: 26, kind: "io", label: "SELECTOR" }, { start: 26, end: 30, kind: "cpu", label: "DONE" }] }
              ],
              events: [
                { tick: 0, line: 17, phase: "Launching Coroutine + ThreadPool + ProcessPool side by side", running: ["coro-1"], ready: [], timers: [], waiting: [], offload: ["thread", "process"], done: [], log: { text: "Coroutine: ~2KB RAM | Thread: ~8MB | Process: ~30MB+", type: "info" } },
                { tick: 12, line: 19, phase: "OS preempts threads randomly; coroutines yield ONLY at await", running: ["coro-1"], ready: [], timers: ["coro-1 (0.5s)"], waiting: [], offload: ["thread (OS preempted)", "process (own PID)"], done: [], log: { text: "process has its own PID & GIL!", type: "info" } },
                { tick: 28, line: 23, phase: "All 3 paradigms finished and gathered cleanly", running: [], ready: [], timers: [], waiting: [], offload: [], done: ["Process", "Thread", "Coroutine"], log: { text: "coro-1, thread, process all printed!", type: "ok" } }
              ]
            }
          }
        },
        mentalModel: "Processes = separate houses (isolated, multi-core, costly). Threads = roommates in one house (shared memory, OS interrupts anytime). Coroutines = one ultra-fast coordinator switching cleanly only at <code>await</code>.",
        internals: "Coroutines allocate a lightweight frame object (~2–4KB) and switch in user-space (~0.1 µs) without kernel context-switch overhead.",
        gotcha: {
          badTitle: "Anti-Pattern: Spawning 5,000 OS threads",
          badCode: `with ThreadPoolExecutor(max_workers=5000) as pool:
    pool.map(fetch, urls_5000)  # Multi-GB virtual memory + scheduler thrashing!`,
          badWhy: "Thousands of threads exhaust RAM and waste CPU on kernel context switches.",
          goodTitle: "Production: Coroutines + Semaphore",
          goodCode: `sem = asyncio.Semaphore(100)  # 5,000 coroutines = ~10MB RAM`,
          goodWhy: "Coroutines scale cleanly to tens of thousands of concurrent I/O tasks."
        },
        quiz: {
          question: "Roughly how much memory does 10,000 idle Python coroutines consume compared to 10,000 OS threads?",
          options: [
            "Coroutines ~20–40 MB vs Threads ~several GBs",
            "Both use the exact same memory",
            "Threads use less memory than coroutines",
            "Coroutines use 8 MB each"
          ],
          correctIndex: 0,
          explanation: "Coroutines live on the Python heap (~2–4 KB each), while OS threads reserve native C stacks."
        }
      }
    ]
  },
  {
    id: 2,
    title: "Level 2 — Python Async Core",
    badge: "Core",
    description: "Master async/await mechanics, coroutine objects, event loop internals, Awaitables/Tasks/Futures, cooperative multitasking, and asyncio.run().",
    topics: [
      {
        id: "l2_async_await",
        title: "async and await keywords",
        summary: "`async def` defines a coroutine function. `await` pauses the coroutine frame at that line, hands control to the event loop, and resumes when the awaited object resolves.",
        sim: {
          engine: "timeline",
          defaultScenario: "mechanics",
          scenarios: {
            mechanics: {
              label: "Step-by-Step Frame Suspend & Resume",
              badge: "ok",
              maxTick: 30,
              cores: 1,
              code: `import asyncio


async def db_query(user_id: int) -> dict:
    print(f"DB: querying user {user_id}...")
    await asyncio.sleep(2.0)  # Yields to Background I/O
    return {"id": user_id, "role": "admin"}


async def fetch_profile(user_id: int) -> dict:
    print("1. Before await")
    data = await db_query(user_id)  # Frame suspends here!
    print("3. Resumed with:", data)
    return data


async def main() -> None:
    profile = await fetch_profile(42)
    print("4. Final:", profile)


if __name__ == "__main__":
    asyncio.run(main())`,
              tasks: [
                { id: "outer", name: "fetch_profile()", segments: [{ start: 0, end: 4, kind: "cpu", label: "BEFORE" }, { start: 4, end: 24, kind: "io", label: "SUSPENDED" }, { start: 24, end: 30, kind: "cpu", label: "RESUMED" }] },
                { id: "inner", name: "db_query()", segments: [{ start: 4, end: 6, kind: "cpu", label: "CALL" }, { start: 6, end: 24, kind: "io", label: "SLEEP 2s" }] }
              ],
              events: [
                { tick: 0, line: 11, phase: "Runs synchronously until await", running: ["fetch_profile"], ready: [], timers: [], waiting: [], done: [], log: { text: "1. Before await", type: "info" } },
                { tick: 4, line: 12, phase: "await suspends fetch_profile & enters db_query", running: ["db_query"], ready: [], timers: [], waiting: ["fetch_profile (suspended)"], done: [], log: { text: "DB: querying user 42...", type: "info" } },
                { tick: 7, line: 6, phase: "db_query parks 2.0s timer -> Event Loop idle at 0% CPU", running: [], ready: [], timers: ["db_query (2.0s)"], waiting: ["OS Selector sleeping"], done: [] },
                { tick: 24, line: 13, phase: "db_query returns dict -> fetch_profile resumes line 13!", running: ["fetch_profile"], ready: [], timers: [], waiting: [], done: ["db_query"], log: { text: "3. Resumed with: {'id': 42, 'role': 'admin'}", type: "ok" } },
                { tick: 29, line: 19, phase: "main() receives profile", running: ["main"], ready: [], timers: [], waiting: [], done: ["db_query", "fetch_profile", "main"], log: { text: "4. Final: {'id': 42, 'role': 'admin'}", type: "ok" } }
              ]
            }
          }
        },
        mentalModel: "<code>await</code> is a bookmark inside a function. Python saves all local variables and the exact line number onto the heap, lets other tasks run, and jumps back to the next line when the awaited work completes.",
        internals: "CPython compiles <code>async def</code> into a coroutine object (<code>CO_COROUTINE</code>). <code>await x</code> calls <code>x.__await__()</code> and yields Futures up to the driving Task.",
        gotcha: {
          badTitle: "SyntaxError: await inside sync def",
          badCode: `def normal_func():
    return await db_query(1)  # SyntaxError!`,
          badWhy: "<code>await</code> is only valid inside <code>async def</code> functions.",
          goodTitle: "Keep async boundaries clean",
          goodCode: `async def service():
    return await db_query(1)`,
          goodWhy: "Keep I/O chains async and invoke <code>asyncio.run()</code> at the entrypoint."
        },
        quiz: {
          question: "Can an `async def` function contain zero `await` statements?",
          options: [
            "Yes, it is still a coroutine function and returns a coroutine object when called",
            "No, Python raises SyntaxError",
            "Yes, and calling it executes synchronously",
            "No, it becomes a generator"
          ],
          correctIndex: 0,
          explanation: "Any `async def` function returns a coroutine object when called, even without `await` inside."
        }
      },
      {
        id: "l2_coroutines",
        title: "Coroutines and coroutine objects",
        summary: "Calling `my_coro()` does NOT run a single line! It creates an unstarted coroutine object that only runs when awaited or wrapped in a Task.",
        sim: {
          engine: "timeline",
          defaultScenario: "unawaited",
          scenarios: {
            unawaited: {
              label: "Trap: Calling Without await",
              badge: "danger",
              maxTick: 20,
              cores: 1,
              code: `import asyncio


async def send_email(to: str) -> None:
    print(f"Sending email to {to}...")  # NEVER RUNS!
    await asyncio.sleep(0.5)


async def main() -> None:
    coro = send_email("dev@example.com")  # Only creates object!
    print("Created:", type(coro))
    # Forgot 'await coro' -> RuntimeWarning on GC!


if __name__ == "__main__":
    asyncio.run(main())`,
              tasks: [
                { id: "main", name: "main()", segments: [{ start: 0, end: 18, kind: "cpu", label: "EXITS" }] },
                { id: "coro", name: "send_email()", segments: [{ start: 0, end: 18, kind: "cancelled", label: "NEVER EXECUTED!" }] }
              ],
              events: [
                { tick: 2, line: 10, phase: "send_email() instantiates <coroutine object> (0 lines run)", running: ["main"], ready: [], timers: [], waiting: [], done: [], log: { text: "Created: <class 'coroutine'>", type: "info" } },
                { tick: 14, line: 12, phase: "main() exits -> GC destroys unawaited coroutine!", running: ["main"], ready: [], timers: [], waiting: [], done: ["main"], log: { text: "RuntimeWarning: coroutine 'send_email' was never awaited", type: "err" } }
              ]
            },
            awaited: {
              label: "Properly Awaited Coroutine",
              badge: "ok",
              maxTick: 20,
              cores: 1,
              code: `import asyncio


async def send_email(to: str) -> None:
    print(f"Sending email to {to}...")
    await asyncio.sleep(1.0)
    print("Email sent!")


async def main() -> None:
    coro = send_email("dev@example.com")
    await coro  # Drives the coroutine!


if __name__ == "__main__":
    asyncio.run(main())`,
              tasks: [
                { id: "main", name: "main()", segments: [{ start: 0, end: 4, kind: "cpu" }, { start: 4, end: 18, kind: "io" }, { start: 18, end: 20, kind: "cpu" }] },
                { id: "coro", name: "send_email()", segments: [{ start: 4, end: 6, kind: "cpu" }, { start: 6, end: 18, kind: "io" }] }
              ],
              events: [
                { tick: 1, line: 11, phase: "Coroutine object created (idle until await)", running: ["main"], ready: [], timers: [], waiting: [], done: [] },
                { tick: 4, line: 12, phase: "await coro drives send_email()!", running: ["send_email"], ready: [], timers: [], waiting: ["main"], done: [], log: { text: "Sending email to dev@example.com...", type: "info" } },
                { tick: 18, line: 7, phase: "Email sent & main() exits cleanly", running: ["main"], ready: [], timers: [], waiting: [], done: ["send_email", "main"], log: { text: "Email sent!", type: "ok" } }
              ]
            }
          }
        },
        mentalModel: "Calling a normal function hits Play. Calling an <code>async def</code> function prints a movie ticket (coroutine object). Nothing plays until you hand it to <code>await</code> or <code>create_task()</code>.",
        internals: "A coroutine object holds <code>cr_frame</code>, <code>cr_running</code>, and <code>cr_code</code>. It is single-use: once awaited to completion, awaiting the same object again raises <code>RuntimeError</code>.",
        gotcha: {
          badTitle: "Bug: Awaiting the same coroutine object twice",
          badCode: `c = fetch()
await c
await c  # RuntimeError: cannot reuse already awaited coroutine!`,
          badWhy: "Coroutines are single-use state machines.",
          goodTitle: "Fix: Call the coroutine function fresh",
          goodCode: `await fetch()
await fetch()`,
          goodWhy: "Each call returns a fresh coroutine object."
        },
        quiz: {
          question: "What happens immediately when you execute `x = my_async_fn()` without `await`?",
          options: [
            "my_async_fn starts running in the background",
            "x becomes a coroutine object and zero lines of my_async_fn body run yet",
            "Python raises SyntaxError",
            "x becomes a Task automatically"
          ],
          correctIndex: 1,
          explanation: "Calling an async def function returns an unstarted coroutine object."
        }
      },
      {
        id: "l2_event_loop",
        title: "Event loop and internal working",
        summary: "The event loop runs a single-threaded cycle: ① drain `_ready` deque → ② poll OS selector (`epoll`/`kqueue`/`IOCP`) & check `_scheduled` timer heap → ③ move ready I/O & expired timers back to `_ready`.",
        sim: {
          engine: "timeline",
          defaultScenario: "loop_cycle",
          scenarios: {
            loop_cycle: {
              label: "Trace Event Loop ↔ Background Selector",
              badge: "info",
              maxTick: 30,
              cores: 1,
              code: `import asyncio


async def io_job() -> None:
    print("io_job: waiting on socket...")
    await asyncio.sleep(1.5)
    print("io_job: socket ready!")


async def timer_job() -> None:
    print("timer_job: scheduling 0.8s timer...")
    await asyncio.sleep(0.8)
    print("timer_job: timer fired!")


async def main() -> None:
    await asyncio.gather(io_job(), timer_job())


if __name__ == "__main__":
    asyncio.run(main())`,
              tasks: [
                { id: "t1", name: "io_job (fd=7)", segments: [{ start: 0, end: 4, kind: "cpu", label: "_ready->RUN" }, { start: 4, end: 22, kind: "io", label: "SELECTOR" }, { start: 22, end: 26, kind: "cpu", label: "WAKE" }] },
                { id: "t2", name: "timer_job", segments: [{ start: 4, end: 8, kind: "cpu", label: "_ready->RUN" }, { start: 8, end: 18, kind: "io", label: "TIMER HEAP" }, { start: 18, end: 22, kind: "cpu", label: "WAKE" }] },
                { id: "sel", name: "OS Selector", segments: [{ start: 8, end: 18, kind: "thread", label: "epoll_wait()" }] }
              ],
              events: [
                { tick: 0, line: 5, phase: "① Drain _ready deque: pop io_job", running: ["io_job"], ready: ["timer_job"], timers: [], waiting: [], done: [], log: { text: "io_job: waiting on socket...", type: "info" } },
                { tick: 4, line: 11, phase: "① io_job awaits -> pop timer_job from _ready", running: ["timer_job"], ready: [], timers: [], waiting: ["io_job (1.5s)"], done: [], log: { text: "timer_job: scheduling 0.8s timer...", type: "info" } },
                { tick: 8, line: 17, phase: "② _ready empty -> OS selector sleeps until earliest timer (0.8s)", running: [], ready: [], timers: ["timer_job (0.8s)", "io_job (1.5s)"], waiting: ["epoll_wait(timeout=0.8s)"], done: [] },
                { tick: 18, line: 13, phase: "③ Timer expired -> timer_job pushed to _ready & runs!", running: ["timer_job"], ready: [], timers: ["io_job (0.7s)"], waiting: [], done: ["timer_job"], log: { text: "timer_job: timer fired!", type: "ok" } },
                { tick: 22, line: 7, phase: "③ fd=7 ready -> io_job pushed to _ready & finishes!", running: ["io_job"], ready: [], timers: [], waiting: [], done: ["timer_job", "io_job"], log: { text: "io_job: socket ready!", type: "ok" } }
              ]
            }
          }
        },
        mentalModel: "The event loop is an air-traffic controller: planes on the runway (<code>_ready</code>) take off one by one; planes in the air (Background I/O / timers) cost 0 controller attention until radar pings.",
        internals: "<code>BaseEventLoop</code> stores immediate callbacks in <code>_ready</code> (<code>collections.deque</code>) and delayed callbacks in <code>_scheduled</code> (min-heap). Timeout passed to <code>selector.select(timeout)</code> is <code>0</code> if <code>_ready</code> is non-empty, else <code>earliest_timer - now</code>.",
        gotcha: {
          badTitle: "Deprecated: asyncio.get_event_loop() in 3.10+",
          badCode: `loop = asyncio.get_event_loop()  # Emits DeprecationWarning / fails in 3.12+!`,
          badWhy: "Calling <code>get_event_loop()</code> outside a running loop is deprecated/removed.",
          goodTitle: "Modern: asyncio.get_running_loop()",
          goodCode: `loop = asyncio.get_running_loop()  # Safe inside any coroutine`,
          goodWhy: "Returns the active loop cleanly or raises <code>RuntimeError</code> if none exists."
        },
        quiz: {
          question: "When `_ready` is empty and no timers have expired, how much CPU does `selector.select(timeout)` use?",
          options: [
            "100% CPU busy-waiting",
            "~0% CPU — the OS kernel sleeps the thread until an I/O event or timer fires",
            "50% CPU",
            "It exits immediately"
          ],
          correctIndex: 1,
          explanation: "OS multiplexing syscalls sleep in the kernel with ~0% CPU until an event arrives."
        }
      },
      {
        id: "l2_awaitables_tasks_futures",
        title: "Awaitables, Tasks and Futures",
        summary: "Awaitables implement `__await__`: Coroutines, Futures, and Tasks (which subclass Future to drive coroutines on the event loop).",
        sim: {
          engine: "timeline",
          defaultScenario: "hierarchy",
          scenarios: {
            hierarchy: {
              label: "Future ← Task ← Coroutine Resolution",
              badge: "info",
              maxTick: 28,
              cores: 1,
              code: `import asyncio


async def worker(fut: asyncio.Future) -> str:
    print("worker: awaiting low-level Future...")
    val = await fut  # Registers Task._wakeup on fut!
    print("worker: Future resolved with:", val)
    return val.upper()


async def main() -> None:
    loop = asyncio.get_running_loop()
    fut = loop.create_future()
    loop.call_later(1.5, fut.set_result, "hello_async")
    task = asyncio.create_task(worker(fut))
    result = await task
    print("Task result:", result)


if __name__ == "__main__":
    asyncio.run(main())`,
              tasks: [
                { id: "task", name: "Task(worker)", segments: [{ start: 0, end: 3, kind: "cpu", label: "START" }, { start: 3, end: 18, kind: "io", label: "WAIT FUT" }, { start: 18, end: 24, kind: "cpu", label: "WAKE+UPPER" }] },
                { id: "fut", name: "asyncio.Future", segments: [{ start: 0, end: 18, kind: "io", label: "PENDING" }, { start: 18, end: 20, kind: "cpu", label: "SET_RESULT" }] }
              ],
              events: [
                { tick: 0, line: 13, phase: "Future created + 1.5s timer scheduled on loop", running: ["main"], ready: ["Task(worker)"], timers: ["call_later(1.5s)"], waiting: [], done: [], log: { text: "Created Future & Task(worker)", type: "info" } },
                { tick: 3, line: 6, phase: "worker() hits await fut -> parks on Future callback", running: ["Task(worker)"], ready: [], timers: ["call_later(1.5s)"], waiting: ["fut (pending)"], done: [], log: { text: "worker: awaiting low-level Future...", type: "info" } },
                { tick: 18, line: 14, phase: "Timer fires -> fut.set_result('hello_async') wakes Task!", running: ["Task(worker)"], ready: [], timers: [], waiting: [], done: ["Future"], log: { text: "worker: Future resolved with: hello_async", type: "ok" } },
                { tick: 24, line: 17, phase: "Task resolves with 'HELLO_ASYNC'", running: ["main"], ready: [], timers: [], waiting: [], done: ["Future", "Task(worker)"], log: { text: "Task result: HELLO_ASYNC", type: "ok" } }
              ]
            }
          }
        },
        mentalModel: "<strong>Future</strong> = an empty box with a callback buzzer. <strong>Coroutine</strong> = step-by-step instructions. <strong>Task</strong> = a <code>Future</code> that drives a coroutine until the box is filled.",
        internals: "<code>issubclass(asyncio.Task, asyncio.Future)</code> is <code>True</code>. When a Task awaits a Future, it attaches <code>self.__wakeup</code> via <code>fut.add_done_callback</code>.",
        gotcha: {
          badTitle: "Misuse: Creating manual Futures in app code",
          badCode: `fut = asyncio.Future()  # Unnecessary boilerplate in app logic!`,
          badWhy: "Manual Futures are meant for library/protocol adapters.",
          goodTitle: "Use Tasks, Events, or Queues",
          goodCode: `task = asyncio.create_task(work())
event = asyncio.Event()`,
          goodWhy: "High-level primitives are safer and clearer."
        },
        quiz: {
          question: "What is the relationship between `asyncio.Task` and `asyncio.Future`?",
          options: [
            "Future subclasses Task",
            "Task subclasses Future and drives a coroutine",
            "They are unrelated",
            "Coroutine subclasses Task"
          ],
          correctIndex: 1,
          explanation: "Task inherits from Future and adds coroutine stepping."
        }
      },
      {
        id: "l2_cooperative",
        title: "Cooperative multitasking",
        summary: "Tasks voluntarily yield control at `await` points. No preemption occurs between awaits—preventing torn state, but requiring polite yielding in long loops.",
        sim: {
          engine: "timeline",
          defaultScenario: "polite",
          scenarios: {
            polite: {
              label: "Polite Yielding via await asyncio.sleep(0)",
              badge: "ok",
              maxTick: 28,
              cores: 1,
              code: `import asyncio


async def batch_job() -> None:
    for step in range(1, 4):
        print(f"batch_job step {step}")
        await asyncio.sleep(0)  # Yield 1 tick to _ready!


async def api_ping() -> None:
    print("api_ping: 200 OK (served immediately!)")


async def main() -> None:
    await asyncio.gather(batch_job(), api_ping())


if __name__ == "__main__":
    asyncio.run(main())`,
              tasks: [
                { id: "b", name: "batch_job()", segments: [{ start: 0, end: 5, kind: "cpu", label: "STEP 1" }, { start: 8, end: 13, kind: "cpu", label: "STEP 2" }, { start: 16, end: 22, kind: "cpu", label: "STEP 3" }] },
                { id: "ui", name: "api_ping()", segments: [{ start: 5, end: 8, kind: "cpu", label: "200 OK!" }] }
              ],
              events: [
                { tick: 0, line: 6, phase: "batch_job runs step 1, then yields via sleep(0)", running: ["batch_job"], ready: ["api_ping"], timers: [], waiting: [], done: [], log: { text: "batch_job step 1", type: "info" } },
                { tick: 5, line: 11, phase: "sleep(0) let api_ping run without waiting!", running: ["api_ping"], ready: ["batch_job"], timers: [], waiting: [], done: ["api_ping"], log: { text: "api_ping: 200 OK (served immediately!)", type: "ok" } },
                { tick: 16, line: 6, phase: "batch_job completes remaining steps", running: ["batch_job"], ready: [], timers: [], waiting: [], done: ["api_ping", "batch_job"], log: { text: "batch_job step 2 & 3 complete", type: "ok" } }
              ]
            },
            greedy: {
              label: "Greedy Loop (No await -> Starvation!)",
              badge: "danger",
              maxTick: 28,
              cores: 1,
              code: `import asyncio


async def greedy_loop() -> None:
    total = 0
    for i in range(50_000_000):  # NO await!
        total += i
    print("greedy done:", total)


async def api_ping() -> None:
    print("api_ping: 200 OK (STARVED!)")


async def main() -> None:
    await asyncio.gather(greedy_loop(), api_ping())


if __name__ == "__main__":
    asyncio.run(main())`,
              tasks: [
                { id: "g", name: "greedy_loop()", segments: [{ start: 0, end: 25, kind: "blocked", label: "HOGS LOOP" }] },
                { id: "ui", name: "api_ping()", segments: [{ start: 0, end: 25, kind: "idle", label: "STARVED" }, { start: 25, end: 28, kind: "cpu", label: "LATE" }] }
              ],
              events: [
                { tick: 0, line: 7, phase: "greedy_loop never awaits -> api_ping stuck in _ready!", running: ["greedy_loop"], ready: ["api_ping (starved!)"], timers: [], waiting: [], done: [], loopBlocked: true, log: { text: "Event loop starved by tight Python loop!", type: "err" } },
                { tick: 25, line: 12, phase: "greedy_loop exits -> api_ping runs 2.5s late", running: ["api_ping"], ready: [], timers: [], waiting: [], done: ["greedy_loop", "api_ping"], loopBlocked: false, log: { text: "api_ping: 200 OK (STARVED!)", type: "warn" } }
              ]
            }
          }
        },
        mentalModel: "Speakers sharing one microphone: others only speak when the current speaker yields the floor (<code>await</code>).",
        internals: "<code>await asyncio.sleep(0)</code> pushes the task back onto <code>_ready</code> for the next tick, letting queued ready tasks execute a turn.",
        gotcha: {
          badTitle: "Infinite Hang: Busy-waiting without await",
          badCode: `while not ready:
    pass  # Event loop can NEVER switch to set ready=True!`,
          badWhy: "No <code>await</code> means no other task ever runs to change <code>ready</code>.",
          goodTitle: "Use asyncio.Event",
          goodCode: `await ready_event.wait()`,
          goodWhy: "Zero busy-waiting and instant wakeup."
        },
        quiz: {
          question: "What does `await asyncio.sleep(0)` actually do?",
          options: [
            "Nothing",
            "Suspends the current task for one event loop tick so other ready tasks can run",
            "Sleeps the OS thread for 1ms",
            "Raises ValueError"
          ],
          correctIndex: 1,
          explanation: "sleep(0) yields control to `_ready` tasks for one turn."
        }
      },
      {
        id: "l2_asyncio_run",
        title: "asyncio.run()",
        summary: "`asyncio.run(main())` creates a loop, runs `main()`, cancels lingering tasks, drains async generators & default executor, and closes the loop.",
        sim: {
          engine: "timeline",
          defaultScenario: "lifecycle",
          scenarios: {
            lifecycle: {
              label: "5-Phase asyncio.run() Lifecycle",
              badge: "ok",
              maxTick: 30,
              cores: 1,
              code: `import asyncio


async def background_monitor() -> None:
    try:
        print("monitor: watching...")
        await asyncio.sleep(999)
    except asyncio.CancelledError:
        print("monitor: cancelled by asyncio.run() cleanup!")
        raise


async def main() -> str:
    _bg = asyncio.create_task(background_monitor())
    await asyncio.sleep(1.0)
    print("main: returning 'OK'")
    return "OK"


if __name__ == "__main__":
    res = asyncio.run(main())
    print("Runner returned:", res)`,
              tasks: [
                { id: "loop", name: "asyncio.run()", segments: [{ start: 0, end: 4, kind: "cpu", label: "1. NEW LOOP" }, { start: 4, end: 18, kind: "io", label: "2. RUN MAIN" }, { start: 18, end: 23, kind: "cancelled", label: "3. CANCEL BG" }, { start: 23, end: 27, kind: "thread", label: "4. SHUTDOWN" }, { start: 27, end: 30, kind: "cpu", label: "5. CLOSED" }] },
                { id: "bg", name: "background_monitor", segments: [{ start: 4, end: 18, kind: "io", label: "SLEEP 999s" }, { start: 18, end: 22, kind: "cancelled", label: "CANCELLED" }] }
              ],
              events: [
                { tick: 0, line: 21, phase: "1. Create fresh Event Loop", running: ["asyncio.run"], ready: [], timers: [], waiting: [], done: [], log: { text: "1. Created fresh Event Loop", type: "info" } },
                { tick: 5, line: 6, phase: "2. main() & background_monitor() running", running: ["background_monitor"], ready: [], timers: ["main (1.0s)", "monitor (999s)"], waiting: [], done: [], log: { text: "monitor: watching...", type: "info" } },
                { tick: 18, line: 16, phase: "3. main() returned -> asyncio.run cancels lingering monitor!", running: ["background_monitor"], ready: [], timers: [], waiting: [], done: ["main"], log: { text: "main: returning 'OK' -> cancelling leftover tasks", type: "warn" } },
                { tick: 22, line: 9, phase: "4. Shutdown asyncgens & default executor", running: ["asyncio.run"], ready: [], timers: [], waiting: [], done: ["main", "background_monitor"], log: { text: "monitor: cancelled by asyncio.run() cleanup!", type: "warn" } },
                { tick: 28, line: 22, phase: "5. Loop closed cleanly -> Runner returned: OK", running: [], ready: [], timers: [], waiting: [], done: ["main", "background_monitor", "asyncio.run"], log: { text: "Runner returned: OK", type: "ok" } }
              ]
            }
          }
        },
        mentalModel: "Renting a theater: sets up the stage (new loop), runs your play (<code>main()</code>), sweeps stray actors off stage (cancels lingering tasks), shuts down lights/executors, and locks the doors.",
        internals: "Python 3.11+ also offers <code>asyncio.Runner()</code> when you need to run multiple sequential <code>runner.run(...)</code> calls on the same loop.",
        gotcha: {
          badTitle: "Crash: Calling asyncio.run() inside a running loop",
          badCode: `async def endpoint():
    asyncio.run(helper())  # RuntimeError: already running!`,
          badWhy: "Only one loop can run per thread.",
          goodTitle: "Await directly inside async code",
          goodCode: `async def endpoint():
    await helper()`,
          goodWhy: "Call <code>asyncio.run()</code> once at the synchronous entrypoint."
        },
        quiz: {
          question: "What does `asyncio.run(main())` do to unfinished background tasks when `main()` returns?",
          options: [
            "Waits forever",
            "Cancels all remaining tasks, awaits their cancellation, shuts down asyncgens/executors, and closes the loop",
            "Detaches them into daemon threads",
            "Raises ValueError"
          ],
          correctIndex: 1,
          explanation: "asyncio.run() cancels remaining tasks before tearing down the loop."
        }
      }
    ]
  },
  {
    id: 3,
    title: "Level 3 — Concurrent Execution",
    badge: "Concurrency",
    description: "Orchestrate tasks with create_task, gather, wait, as_completed, TaskGroup, and structured concurrency.",
    topics: [
      {
        id: "l3_create_task",
        title: "asyncio.create_task()",
        summary: "Wraps a coroutine into a Task and enqueues it onto `_ready` immediately. Always keep a strong reference so GC doesn't collect it mid-flight!",
        sim: {
          engine: "timeline",
          defaultScenario: "eager",
          scenarios: {
            eager: {
              label: "Concurrent Tasks via create_task()",
              badge: "ok",
              maxTick: 26,
              cores: 1,
              code: `import asyncio


async def job(name: str, delay: float) -> str:
    print(f"{name}: started")
    await asyncio.sleep(delay)
    print(f"{name}: finished")
    return f"{name}_ok"


async def main() -> None:
    t1 = asyncio.create_task(job("JobA", 1.8), name="JobA")
    t2 = asyncio.create_task(job("JobB", 1.8), name="JobB")
    r1 = await t1
    r2 = await t2
    print("Results:", r1, r2)


if __name__ == "__main__":
    asyncio.run(main())`,
              tasks: [
                { id: "main", name: "main()", segments: [{ start: 0, end: 3, kind: "cpu", label: "CREATE" }, { start: 3, end: 23, kind: "io", label: "AWAIT" }, { start: 23, end: 26, kind: "cpu", label: "DONE" }] },
                { id: "t1", name: "Task(JobA)", segments: [{ start: 3, end: 5, kind: "cpu" }, { start: 5, end: 23, kind: "io", label: "BG 1.8s" }] },
                { id: "t2", name: "Task(JobB)", segments: [{ start: 5, end: 7, kind: "cpu" }, { start: 7, end: 23, kind: "io", label: "BG 1.8s" }] }
              ],
              events: [
                { tick: 0, line: 13, phase: "create_task puts JobA & JobB onto _ready queue", running: ["main"], ready: ["JobA", "JobB"], timers: [], waiting: [], done: [], log: { text: "Scheduled JobA & JobB on _ready", type: "info" } },
                { tick: 3, line: 5, phase: "main hits await t1 -> JobA runs & suspends", running: ["JobA"], ready: ["JobB"], timers: [], waiting: ["main"], done: [], log: { text: "JobA: started", type: "info" } },
                { tick: 5, line: 5, phase: "JobB runs & suspends -> both waiting concurrently!", running: ["JobB"], ready: [], timers: ["JobA (1.8s)", "JobB (1.8s)"], waiting: ["main"], done: [], log: { text: "JobB: started", type: "info" } },
                { tick: 23, line: 16, phase: "Both done in ~1.8s total!", running: ["main"], ready: [], timers: [], waiting: [], done: ["JobA", "JobB", "main"], log: { text: "Results: JobA_ok JobB_ok", type: "ok" } }
              ]
            },
            gc_trap: {
              label: "Trap: Unreferenced Task Collected by GC!",
              badge: "danger",
              maxTick: 22,
              cores: 1,
              code: `import asyncio
import gc


async def audit_log() -> None:
    print("audit: writing...")
    await asyncio.sleep(1.0)
    print("audit: saved!")  # NEVER REACHED if GC runs!


async def main() -> None:
    # BUG: Event loop holds only a WEAK reference!
    asyncio.create_task(audit_log())
    await asyncio.sleep(0.2)
    gc.collect()  # Destroys unreferenced Task mid-await!


if __name__ == "__main__":
    asyncio.run(main())`,
              tasks: [
                { id: "main", name: "main()", segments: [{ start: 0, end: 20, kind: "io", label: "RUNNING" }] },
                { id: "fire", name: "audit_log (unheld)", segments: [{ start: 2, end: 9, kind: "io", label: "RUNNING" }, { start: 9, end: 18, kind: "cancelled", label: "GC DESTROYED!" }] }
              ],
              events: [
                { tick: 2, line: 6, phase: "audit_log starts with ZERO strong references", running: ["audit_log"], ready: [], timers: ["main (0.2s)", "audit (1.0s)"], waiting: [], done: [], log: { text: "audit: writing...", type: "warn" } },
                { tick: 10, line: 15, phase: "gc.collect() destroys unreferenced Task mid-flight!", running: ["main"], ready: [], timers: [], waiting: [], done: [], log: { text: "BUG: audit_log vanished before saving!", type: "err" } }
              ]
            }
          }
        },
        mentalModel: "Keep a strong reference (in a variable or <code>set()</code>) to every background Task you spawn, or Python's garbage collector can terminate it mid-await!",
        internals: "The event loop stores only weak references in <code>_all_tasks</code>. Official pattern: <code>bg_tasks.add(task); task.add_done_callback(bg_tasks.discard)</code>.",
        gotcha: {
          badTitle: "Trap: Unheld create_task()",
          badCode: `asyncio.create_task(send_metrics())  # May be GC'd mid-flight!`,
          badWhy: "No strong reference keeps the Task alive.",
          goodTitle: "Official Pattern: Strong Reference Set",
          goodCode: `bg_tasks = set()
t = asyncio.create_task(send_metrics())
bg_tasks.add(t)
t.add_done_callback(bg_tasks.discard)`,
          goodWhy: "Automatically removes the reference once done."
        },
        quiz: {
          question: "Why does Python warn against calling `asyncio.create_task(coro())` without keeping a reference?",
          options: [
            "The event loop holds only a weak reference, so GC can destroy the pending Task mid-execution",
            "It raises TypeError",
            "It blocks the main thread",
            "It runs synchronously"
          ],
          correctIndex: 0,
          explanation: "Without a strong reference, GC can reclaim a suspended Task object."
        }
      },
      {
        id: "l3_gather",
        title: "asyncio.gather()",
        summary: "Runs multiple awaitables concurrently and returns results in exact input order. Note that `gather()` does NOT cancel siblings when one fails.",
        sim: {
          engine: "timeline",
          defaultScenario: "order",
          scenarios: {
            order: {
              label: "Preserves Input Order [slow, fast, mid]",
              badge: "ok",
              maxTick: 30,
              cores: 1,
              code: `import asyncio


async def fetch(name: str, delay: float) -> str:
    await asyncio.sleep(delay)
    print(f"Finished: {name}")
    return name


async def main() -> None:
    results = await asyncio.gather(
        fetch("slow", 3.0),
        fetch("fast", 1.0),
        fetch("mid", 2.0),
    )
    print("Returned list:", results)


if __name__ == "__main__":
    asyncio.run(main())`,
              tasks: [
                { id: "s", name: "fetch('slow', 3s)", segments: [{ start: 0, end: 28, kind: "io", label: "3.0s" }, { start: 28, end: 30, kind: "cpu", label: "IDX 0" }] },
                { id: "f", name: "fetch('fast', 1s)", segments: [{ start: 0, end: 10, kind: "io", label: "1.0s" }, { start: 10, end: 12, kind: "cpu", label: "IDX 1" }] },
                { id: "m", name: "fetch('mid', 2s)", segments: [{ start: 0, end: 20, kind: "io", label: "2.0s" }, { start: 20, end: 22, kind: "cpu", label: "IDX 2" }] }
              ],
              events: [
                { tick: 0, line: 11, phase: "All 3 tasks scheduled concurrently", running: ["main"], ready: ["slow", "fast", "mid"], timers: [], waiting: [], done: [], log: { text: "gather() started 3 tasks", type: "info" } },
                { tick: 11, line: 6, phase: "fast completes first -> stored at results[1]", running: ["fast"], ready: [], timers: ["mid (1s)", "slow (2s)"], waiting: [], done: ["fast"], log: { text: "Finished: fast", type: "info" } },
                { tick: 21, line: 6, phase: "mid completes -> stored at results[2]", running: ["mid"], ready: [], timers: ["slow (1s)"], waiting: [], done: ["fast", "mid"], log: { text: "Finished: mid", type: "info" } },
                { tick: 30, line: 16, phase: "slow completes -> returns input-ordered list!", running: ["main"], ready: [], timers: [], waiting: [], done: ["fast", "mid", "slow"], log: { text: "Returned list: ['slow', 'fast', 'mid']", type: "ok" } }
              ]
            },
            err_trap: {
              label: "Trap: Error Leaves Sibling Orphaned!",
              badge: "danger",
              maxTick: 28,
              cores: 1,
              code: `import asyncio


async def fail_fast() -> None:
    await asyncio.sleep(1.0)
    raise ValueError("boom!")


async def slow_sibling() -> None:
    await asyncio.sleep(3.0)
    print("slow_sibling STILL ran to completion!")


async def main() -> None:
    try:
        await asyncio.gather(fail_fast(), slow_sibling())
    except ValueError as err:
        print("Caught:", err)
    await asyncio.sleep(2.5)


if __name__ == "__main__":
    asyncio.run(main())`,
              tasks: [
                { id: "fail", name: "fail_fast()", segments: [{ start: 0, end: 10, kind: "io" }, { start: 10, end: 12, kind: "blocked", label: "RAISES!" }] },
                { id: "slow", name: "slow_sibling()", segments: [{ start: 0, end: 12, kind: "io" }, { start: 12, end: 28, kind: "blocked", label: "ORPHANED!" }] }
              ],
              events: [
                { tick: 10, line: 6, phase: "fail_fast() raises ValueError at 1.0s", running: ["fail_fast"], ready: [], timers: ["slow_sibling (2s left)"], waiting: [], done: [], log: { text: "Caught: boom!", type: "err" } },
                { tick: 22, line: 11, phase: "gather did NOT cancel slow_sibling()!", running: ["slow_sibling"], ready: [], timers: [], waiting: [], done: ["fail_fast", "slow_sibling"], log: { text: "slow_sibling STILL ran to completion!", type: "warn" } }
              ]
            }
          }
        },
        mentalModel: "<code>gather()</code> waits for every runner and hands back results in lane order—but if runner 1 crashes, <code>gather()</code> exits early without calling off runner 2.",
        internals: "Pass <code>return_exceptions=True</code> to capture errors as values in the returned list, or use <code>asyncio.TaskGroup()</code> for automatic sibling cancellation.",
        gotcha: {
          badTitle: "Assuming gather() cancels siblings on failure",
          badCode: `await asyncio.gather(t1, t2)  # If t1 fails, t2 keeps running!`,
          badWhy: "Can leak mutations or open connections.",
          goodTitle: "Use TaskGroup or return_exceptions=True",
          goodCode: `results = await asyncio.gather(t1, t2, return_exceptions=True)`,
          goodWhy: "Inspect errors explicitly or get automatic cancellation with <code>TaskGroup</code>."
        },
        quiz: {
          question: "When `asyncio.gather(a(), b())` fails in `a()` with `return_exceptions=False`, what happens to `b()`?",
          options: [
            "gather cancels b() automatically",
            "gather raises a()'s exception immediately and leaves b() running",
            "gather waits for b() before raising",
            "b() also raises ValueError"
          ],
          correctIndex: 1,
          explanation: "Unlike TaskGroup, gather() does not cancel sibling tasks on error."
        }
      },
      {
        id: "l3_wait",
        title: "asyncio.wait()",
        summary: "Returns `(done, pending)` Task sets based on `return_when`: `FIRST_COMPLETED`, `FIRST_EXCEPTION`, or `ALL_COMPLETED`.",
        sim: {
          engine: "timeline",
          defaultScenario: "first_completed",
          scenarios: {
            first_completed: {
              label: "Hedged Race (FIRST_COMPLETED)",
              badge: "ok",
              maxTick: 24,
              cores: 1,
              code: `import asyncio


async def query_replica(name: str, delay: float) -> str:
    await asyncio.sleep(delay)
    return f"{name}:data"


async def main() -> None:
    tasks = {
        asyncio.create_task(query_replica("replica_a", 2.5)),
        asyncio.create_task(query_replica("replica_b", 1.0)),
    }
    done, pending = await asyncio.wait(
        tasks, return_when=asyncio.FIRST_COMPLETED
    )
    winner = next(iter(done)).result()
    for p in pending:
        p.cancel()
    await asyncio.gather(*pending, return_exceptions=True)
    print("Winner:", winner)


if __name__ == "__main__":
    asyncio.run(main())`,
              tasks: [
                { id: "ra", name: "replica_a (2.5s)", segments: [{ start: 0, end: 10, kind: "io" }, { start: 10, end: 14, kind: "cancelled", label: "CANCELLED" }] },
                { id: "rb", name: "replica_b (1.0s)", segments: [{ start: 0, end: 10, kind: "io" }, { start: 10, end: 12, kind: "cpu", label: "WINNER" }] }
              ],
              events: [
                { tick: 0, line: 14, phase: "Racing replica_a vs replica_b in Background I/O", running: ["main"], ready: [], timers: ["replica_b (1.0s)", "replica_a (2.5s)"], waiting: [], done: [], log: { text: "Hedged request sent to both replicas", type: "info" } },
                { tick: 10, line: 17, phase: "replica_b finishes first -> wait() returns (done, pending)", running: ["main"], ready: [], timers: [], waiting: ["pending: replica_a"], done: ["done: replica_b"], log: { text: "Winner: replica_b:data", type: "ok" } },
                { tick: 13, line: 19, phase: "Explicitly cancel & await pending replica_a", running: ["main"], ready: [], timers: [], waiting: [], done: ["replica_b", "replica_a (cancelled)"], log: { text: "Cancelled slower replica_a cleanly", type: "warn" } }
              ]
            }
          }
        },
        mentalModel: "A referee handing you two sets: <code>done</code> and <code>pending</code>. You choose what to do with <code>pending</code>.",
        internals: "Python 3.11+ requires passing <code>Task</code> objects (not raw coroutines) to <code>asyncio.wait()</code>.",
        gotcha: {
          badTitle: "TypeError in 3.11+: Passing raw coroutines",
          badCode: `await asyncio.wait([coro1(), coro2()])  # Forbidden in 3.11+!`,
          badWhy: "Raw coroutines are no longer implicitly wrapped.",
          goodTitle: "Pass a set of Tasks",
          goodCode: `tasks = {asyncio.create_task(c) for c in (coro1(), coro2())}
done, pending = await asyncio.wait(tasks, return_when=asyncio.FIRST_COMPLETED)`,
          goodWhy: "Gives you explicit Task handles to cancel or re-wait."
        },
        quiz: {
          question: "What does `asyncio.wait(tasks, return_when=asyncio.FIRST_COMPLETED)` do to `pending` tasks?",
          options: [
            "Auto-cancels them",
            "Leaves them running and returns them in the `pending` set",
            "Waits for them before returning",
            "Raises CancelledError"
          ],
          correctIndex: 1,
          explanation: "asyncio.wait() never auto-cancels pending tasks; you handle cancellation explicitly."
        }
      },
      {
        id: "l3_as_completed",
        title: "asyncio.as_completed()",
        summary: "Yields futures in completion order (fastest first) so you can process or stream results immediately as each arrives.",
        sim: {
          engine: "timeline",
          defaultScenario: "fastest",
          scenarios: {
            fastest: {
              label: "Stream Results Fastest-First",
              badge: "ok",
              maxTick: 30,
              cores: 1,
              code: `import asyncio


async def fetch(name: str, delay: float) -> tuple[str, float]:
    await asyncio.sleep(delay)
    return name, delay


async def main() -> None:
    coros = [fetch("A", 3.0), fetch("B", 1.0), fetch("C", 2.0)]
    for fut in asyncio.as_completed(coros):
        name, delay = await fut
        print(f"Arrived first/next: {name} ({delay}s)")


if __name__ == "__main__":
    asyncio.run(main())`,
              tasks: [
                { id: "a", name: "fetch('A', 3.0s)", segments: [{ start: 0, end: 28, kind: "io" }, { start: 28, end: 30, kind: "cpu", label: "3rd" }] },
                { id: "b", name: "fetch('B', 1.0s)", segments: [{ start: 0, end: 10, kind: "io" }, { start: 10, end: 12, kind: "cpu", label: "1st!" }] },
                { id: "c", name: "fetch('C', 2.0s)", segments: [{ start: 0, end: 20, kind: "io" }, { start: 20, end: 22, kind: "cpu", label: "2nd!" }] }
              ],
              events: [
                { tick: 0, line: 11, phase: "All 3 launched; iterating as_completed()", running: ["main"], ready: [], timers: ["B (1s)", "C (2s)", "A (3s)"], waiting: [], done: [], log: { text: "Waiting for fastest completion...", type: "info" } },
                { tick: 11, line: 13, phase: "B completes at 1.0s -> yielded immediately!", running: ["B"], ready: [], timers: ["C (1s)", "A (2s)"], waiting: [], done: ["B"], log: { text: "Arrived first/next: B (1.0s)", type: "ok" } },
                { tick: 21, line: 13, phase: "C completes at 2.0s -> yielded next", running: ["C"], ready: [], timers: ["A (1s)"], waiting: [], done: ["B", "C"], log: { text: "Arrived first/next: C (2.0s)", type: "ok" } },
                { tick: 29, line: 13, phase: "A completes at 3.0s", running: ["A"], ready: [], timers: [], waiting: [], done: ["B", "C", "A"], log: { text: "Arrived first/next: A (3.0s)", type: "ok" } }
              ]
            }
          }
        },
        mentalModel: "Serve each dish the instant it leaves the kitchen instead of waiting for the slowest dish.",
        internals: "Uses an internal queue fed by <code>done_callback</code>s; Python 3.13+ also supports <code>async for fut in asyncio.as_completed(...)</code>.",
        gotcha: {
          badTitle: "Losing input identity on out-of-order results",
          badCode: `for fut in asyncio.as_completed([fetch(u) for u in urls]):
    data = await fut  # Which URL produced this?`,
          badWhy: "Arrival order doesn't match input order.",
          goodTitle: "Tag output with key/URL",
          goodCode: `async def fetch_tagged(url): return url, await fetch(url)`,
          goodWhy: "Always return `(key, value)` or use `task.get_name()`."
        },
        quiz: {
          question: "If tasks take [4s, 1s, 2s], in what order does `asyncio.as_completed()` yield them?",
          options: ["[4s, 1s, 2s]", "[1s, 2s, 4s]", "[4s, 2s, 1s]", "Random"],
          correctIndex: 1,
          explanation: "as_completed yields futures in exact completion order."
        }
      },
      {
        id: "l3_task_group",
        title: "asyncio.TaskGroup()",
        summary: "Python 3.11+ structured concurrency: waits for all child tasks on exit, cancels siblings automatically on any error, and bundles errors into `ExceptionGroup`.",
        sim: {
          engine: "timeline",
          defaultScenario: "error_cancel",
          scenarios: {
            error_cancel: {
              label: "Failure Auto-Cancels Siblings + except*",
              badge: "ok",
              maxTick: 26,
              cores: 1,
              code: `import asyncio


async def fail_fast() -> None:
    await asyncio.sleep(1.0)
    raise ValueError("invalid payload")


async def long_worker(name: str) -> None:
    try:
        await asyncio.sleep(5.0)
    except asyncio.CancelledError:
        print(f"{name}: auto-cancelled cleanly!")
        raise


async def main() -> None:
    try:
        async with asyncio.TaskGroup() as tg:
            tg.create_task(fail_fast())
            tg.create_task(long_worker("db_sync"))
            tg.create_task(long_worker("http_push"))
    except* ValueError as eg:
        print("Caught ExceptionGroup:", eg.exceptions)


if __name__ == "__main__":
    asyncio.run(main())`,
              tasks: [
                { id: "t1", name: "fail_fast()", segments: [{ start: 0, end: 10, kind: "io" }, { start: 10, end: 12, kind: "blocked", label: "ValueError" }] },
                { id: "t2", name: "db_sync", segments: [{ start: 0, end: 12, kind: "io" }, { start: 12, end: 16, kind: "cancelled", label: "CANCELLED" }] },
                { id: "t3", name: "http_push", segments: [{ start: 0, end: 12, kind: "io" }, { start: 12, end: 16, kind: "cancelled", label: "CANCELLED" }] }
              ],
              events: [
                { tick: 0, line: 19, phase: "TaskGroup opens scope & spawns 3 child tasks", running: ["main"], ready: ["fail_fast", "db_sync", "http_push"], timers: [], waiting: [], done: [], log: { text: "TaskGroup scope opened", type: "info" } },
                { tick: 10, line: 6, phase: "fail_fast raises ValueError -> TaskGroup cancels siblings!", running: ["fail_fast"], ready: [], timers: ["db_sync", "http_push"], waiting: [], done: [], log: { text: "fail_fast raised ValueError!", type: "err" } },
                { tick: 13, line: 13, phase: "db_sync & http_push receive CancelledError & clean up!", running: ["db_sync", "http_push"], ready: [], timers: [], waiting: [], done: ["fail_fast (err)", "db_sync", "http_push"], log: { text: "db_sync & http_push: auto-cancelled cleanly!", type: "warn" } },
                { tick: 19, line: 23, phase: "except* ValueError catches ExceptionGroup", running: ["main"], ready: [], timers: [], waiting: [], done: ["fail_fast", "db_sync", "http_push"], log: { text: "Caught ExceptionGroup: (ValueError('invalid payload'),)", type: "ok" } }
              ]
            }
          }
        },
        mentalModel: "A strict parent: children cannot outlive the <code>async with</code> block, and if one crashes, all siblings are recalled before raising.",
        internals: "PEP 654 bundles concurrent child errors into <code>ExceptionGroup</code>; use <code>except* ErrorType as eg:</code> to match subsets.",
        gotcha: {
          badTitle: "Plain except ValueError misses ExceptionGroup",
          badCode: `try:
    async with asyncio.TaskGroup() as tg:
        tg.create_task(fail())
except ValueError:  # Does NOT catch ExceptionGroup!
    pass`,
          badWhy: "<code>TaskGroup</code> wraps exceptions in <code>ExceptionGroup</code>.",
          goodTitle: "Use except* syntax",
          goodCode: `except* ValueError as eg:
    handle(eg.exceptions)`,
          goodWhy: "<code>except*</code> unpacks matching sub-exceptions cleanly."
        },
        quiz: {
          question: "What happens when one task inside `asyncio.TaskGroup()` raises `RuntimeError`?",
          options: [
            "Other tasks keep running",
            "TaskGroup cancels all sibling tasks, awaits their cleanup, and raises ExceptionGroup",
            "Only that task stops",
            "Python exits immediately"
          ],
          correctIndex: 1,
          explanation: "TaskGroup enforces structured cancellation across all sibling tasks."
        }
      },
      {
        id: "l3_structured_concurrency",
        title: "Structured concurrency",
        summary: "Child task lifetimes are strictly bounded by lexical `async with` scopes—eliminating leaked tasks, silent failures, and dangling connections.",
        sim: {
          engine: "timeline",
          defaultScenario: "structured",
          scenarios: {
            structured: {
              label: "Lexical Scope Bounds Child Lifetimes",
              badge: "ok",
              maxTick: 28,
              cores: 1,
              code: `import asyncio


async def fetch_auth() -> str:
    await asyncio.sleep(1.2)
    return "auth_ok"


async def fetch_profile() -> dict:
    await asyncio.sleep(1.7)
    return {"name": "Jayesh"}


async def handle_request() -> dict:
    async with asyncio.TaskGroup() as tg:
        a = tg.create_task(fetch_auth())
        b = tg.create_task(fetch_profile())
    # Guaranteed: both a & b finished BEFORE returning!
    return {"auth": a.result(), "profile": b.result()}


async def main() -> None:
    print("Response:", await handle_request())


if __name__ == "__main__":
    asyncio.run(main())`,
              tasks: [
                { id: "req", name: "handle_request()", segments: [{ start: 0, end: 3, kind: "cpu", label: "ENTER" }, { start: 3, end: 22, kind: "io", label: "JOIN SCOPE" }, { start: 22, end: 28, kind: "cpu", label: "RETURN" }] },
                { id: "a", name: "  ├─ fetch_auth", segments: [{ start: 3, end: 15, kind: "io", label: "1.2s" }, { start: 15, end: 17, kind: "cpu", label: "DONE" }] },
                { id: "b", name: "  └─ fetch_profile", segments: [{ start: 3, end: 20, kind: "io", label: "1.7s" }, { start: 20, end: 22, kind: "cpu", label: "DONE" }] }
              ],
              events: [
                { tick: 0, line: 15, phase: "handle_request enters TaskGroup scope", running: ["handle_request"], ready: ["fetch_auth", "fetch_profile"], timers: [], waiting: [], done: [], log: { text: "Entered structured TaskGroup scope", type: "info" } },
                { tick: 5, line: 16, phase: "Both child tasks bound to handle_request scope", running: [], ready: [], timers: ["fetch_auth (1.2s)", "fetch_profile (1.7s)"], waiting: ["handle_request (joining)"], done: [], log: { text: "No child can outlive handle_request()", type: "info" } },
                { tick: 22, line: 19, phase: "Scope exits ONLY after all children resolve", running: ["handle_request"], ready: [], timers: [], waiting: [], done: ["fetch_auth", "fetch_profile", "handle_request"], log: { text: "Response: {'auth': 'auth_ok', 'profile': {'name': 'Jayesh'}}", type: "ok" } }
              ]
            }
          }
        },
        mentalModel: "Fire-and-forget <code>create_task()</code> is like <code>GOTO</code>. Structured concurrency gives concurrency clean block scoping so every branch joins back before the block exits.",
        internals: "Cancelling the parent task automatically propagates cancellation down through nested <code>TaskGroup</code>s.",
        gotcha: {
          badTitle: "Unstructured: Leaked fire-and-forget tasks",
          badCode: `async def process():
    asyncio.create_task(sub_job())  # Outlives process()!`,
          badWhy: "Dangling tasks mutate DBs or hold pools after the request ended.",
          goodTitle: "Structured: Pass TaskGroup down explicitly",
          goodCode: `async def process(tg: asyncio.TaskGroup):
    tg.create_task(sub_job())`,
          goodWhy: "Makes ownership and lifetime explicit."
        },
        quiz: {
          question: "What is the core guarantee of Structured Concurrency?",
          options: [
            "Every task gets an OS process",
            "Concurrent tasks cannot outlive their spawning scope and errors/cancellations propagate cleanly",
            "Tasks run sequentially",
            "No try/except needed"
          ],
          correctIndex: 1,
          explanation: "Structured concurrency binds child task lifetimes to a lexical scope."
        }
      }
    ]
  },
  {
    id: 4,
    title: "Level 4 — Error and Lifecycle Management",
    badge: "Resilience",
    description: "Handle failures gracefully: exceptions, cancellation, timeouts, shielding, exponential backoff, and graceful shutdown.",
    topics: [
      {
        id: "l4_exception_handling",
        title: "Exception handling",
        summary: "Use `TaskGroup` + `except*` to split multiple concurrent errors cleanly, or `gather(..., return_exceptions=True)` to inspect each result.",
        sim: {
          engine: "timeline",
          defaultScenario: "exception_group",
          scenarios: {
            exception_group: {
              label: "except* Splitting Multiple Errors",
              badge: "ok",
              maxTick: 24,
              cores: 1,
              code: `import asyncio


async def call_a() -> None:
    await asyncio.sleep(0.8)
    raise TimeoutError("vendor A timed out")


async def call_b() -> None:
    await asyncio.sleep(0.9)
    raise ValueError("vendor B bad schema")


async def main() -> None:
    try:
        async with asyncio.TaskGroup() as tg:
            tg.create_task(call_a())
            tg.create_task(call_b())
    except* TimeoutError as eg:
        print("Handled Timeouts:", len(eg.exceptions))
    except* ValueError as eg:
        print("Handled Values:", len(eg.exceptions))


if __name__ == "__main__":
    asyncio.run(main())`,
              tasks: [
                { id: "a", name: "call_a()", segments: [{ start: 0, end: 8, kind: "io" }, { start: 8, end: 11, kind: "blocked", label: "TimeoutError" }] },
                { id: "b", name: "call_b()", segments: [{ start: 0, end: 9, kind: "io" }, { start: 9, end: 12, kind: "blocked", label: "ValueError" }] }
              ],
              events: [
                { tick: 8, line: 6, phase: "call_a raises TimeoutError", running: ["call_a"], ready: [], timers: ["call_b"], waiting: [], done: ["call_a (err)"], log: { text: "call_a -> TimeoutError", type: "err" } },
                { tick: 10, line: 11, phase: "call_b also raises ValueError before cancellation finishes", running: ["call_b"], ready: [], timers: [], waiting: [], done: ["call_a (err)", "call_b (err)"], log: { text: "call_b -> ValueError", type: "err" } },
                { tick: 16, line: 20, phase: "except* TimeoutError handles TimeoutError subset", running: ["main"], ready: [], timers: [], waiting: [], done: ["call_a", "call_b"], log: { text: "Handled Timeouts: 1", type: "warn" } },
                { tick: 21, line: 22, phase: "except* ValueError handles ValueError subset", running: ["main"], ready: [], timers: [], waiting: [], done: ["call_a", "call_b"], log: { text: "Handled Values: 1", type: "ok" } }
              ]
            }
          }
        },
        mentalModel: "<code>except*</code> acts like a mail sorter: it routes every <code>TimeoutError</code> to the first handler, every <code>ValueError</code> to the second, and re-raises anything unmatched.",
        internals: "Un-awaited failed Tasks print <code>Task exception was never retrieved</code> only when GC'd—always attach a <code>done_callback</code> if fire-and-forget.",
        gotcha: {
          badTitle: "Silent Failure: Unretrieved background Task error",
          badCode: `asyncio.create_task(charge_card())  # Fails silently until GC!`,
          badWhy: "Caller returns success while background work crashed.",
          goodTitle: "Attach done_callback logger",
          goodCode: `def log_err(t: asyncio.Task):
    if not t.cancelled() and (exc := t.exception()):
        logger.error("Task failed", exc_info=exc)`,
          goodWhy: "Surfaces background failures immediately."
        },
        quiz: {
          question: "If `call_a` raises `TimeoutError` and `call_b` raises `ValueError` in a `TaskGroup`, what happens with only `except* TimeoutError:`?",
          options: [
            "Both are swallowed",
            "TimeoutError is handled, and the remaining ExceptionGroup(ValueError) propagates",
            "ValueError turns into TimeoutError",
            "Program hangs"
          ],
          correctIndex: 1,
          explanation: "except* only extracts matching types and re-raises remaining exceptions."
        }
      },
      {
        id: "l4_cancellation",
        title: "Task cancellation",
        summary: "`task.cancel()` injects `CancelledError` at the task's next `await`. Run cleanup in `finally` and ALWAYS re-raise `CancelledError`.",
        sim: {
          engine: "timeline",
          defaultScenario: "cancel_flow",
          scenarios: {
            cancel_flow: {
              label: "cancel() → CancelledError → finally Cleanup",
              badge: "warn",
              maxTick: 28,
              cores: 1,
              code: `import asyncio


async def worker() -> None:
    print("Opening DB connection...")
    try:
        await asyncio.sleep(10.0)  # CancelledError injected here!
    finally:
        await asyncio.sleep(0.3)   # Async cleanup works in finally!
        print("DB connection closed cleanly!")


async def main() -> None:
    task = asyncio.create_task(worker())
    await asyncio.sleep(1.0)
    task.cancel()
    try:
        await task
    except asyncio.CancelledError:
        print("Main observed clean cancellation")


if __name__ == "__main__":
    asyncio.run(main())`,
              tasks: [
                { id: "w", name: "worker()", segments: [{ start: 0, end: 3, kind: "cpu", label: "OPEN" }, { start: 3, end: 12, kind: "io", label: "SLEEP 10s" }, { start: 12, end: 17, kind: "cancelled", label: "CancelledError" }, { start: 17, end: 24, kind: "cpu", label: "FINALLY CLOSE" }] }
              ],
              events: [
                { tick: 0, line: 5, phase: "worker opens connection & sleeps 10s", running: ["worker"], ready: [], timers: ["worker (10s)", "main (1s)"], waiting: [], done: [], log: { text: "Opening DB connection...", type: "info" } },
                { tick: 12, line: 16, phase: "main calls task.cancel() -> injects CancelledError!", running: ["worker"], ready: [], timers: [], waiting: ["main (awaiting task)"], done: [], log: { text: "CancelledError injected into worker!", type: "warn" } },
                { tick: 18, line: 10, phase: "finally block executes cleanup & re-raises", running: ["worker"], ready: [], timers: [], waiting: [], done: ["worker (cancelled)"], log: { text: "DB connection closed cleanly!", type: "ok" } },
                { tick: 24, line: 20, phase: "main() observes CancelledError", running: ["main"], ready: [], timers: [], waiting: [], done: ["worker", "main"], log: { text: "Main observed clean cancellation", type: "ok" } }
              ]
            }
          }
        },
        mentalModel: "Calling <code>task.cancel()</code> delivers a polite eviction notice (<code>CancelledError</code>) at the next <code>await</code> so the task can clean up resources in <code>finally:</code>.",
        internals: "<code>CancelledError</code> inherits from <code>BaseException</code> (since Python 3.8), so <code>except Exception:</code> won't accidentally swallow it.",
        gotcha: {
          badTitle: "Cardinal Sin: Swallowing CancelledError",
          badCode: `except asyncio.CancelledError:
    return "ignored"  # Breaks TaskGroup, timeouts, and SIGTERM shutdown!`,
          badWhy: "Suppressing <code>CancelledError</code> leaves callers hanging.",
          goodTitle: "Always re-raise after cleanup",
          goodCode: `except asyncio.CancelledError:
    await cleanup()
    raise`,
          goodWhy: "Clean up, then re-raise."
        },
        quiz: {
          question: "Why does `CancelledError` inherit from `BaseException` instead of `Exception`?",
          options: [
            "So broad `except Exception:` blocks do not accidentally swallow task cancellation",
            "Because it is a syntax error",
            "To run in a thread",
            "To skip finally blocks"
          ],
          correctIndex: 0,
          explanation: "BaseException keeps cancellation separate from normal application Exception handlers."
        }
      },
      {
        id: "l4_timeouts",
        title: "Timeouts and wait_for()",
        summary: "Enforce total block deadlines with `async with asyncio.timeout(sec):` (Python 3.11+) or single-call deadlines with `asyncio.wait_for()`.",
        sim: {
          engine: "timeline",
          defaultScenario: "timeout311",
          scenarios: {
            timeout311: {
              label: "asyncio.timeout(1.5) Shared Budget",
              badge: "ok",
              maxTick: 26,
              cores: 1,
              code: `import asyncio


async def step(name: str, sec: float) -> str:
    print(f"Starting {name} ({sec}s)")
    await asyncio.sleep(sec)
    return f"{name}_done"


async def main() -> None:
    try:
        async with asyncio.timeout(1.5):
            await step("step_1", 0.8)  # Uses 0.8s of 1.5s budget
            await step("step_2", 2.0)  # Exceeds remaining 0.7s!
    except TimeoutError:
        print("Budget of 1.5s expired -> step_2 cancelled!")


if __name__ == "__main__":
    asyncio.run(main())`,
              tasks: [
                { id: "s1", name: "step_1 (0.8s)", segments: [{ start: 0, end: 8, kind: "io", label: "0.8s OK" }] },
                { id: "s2", name: "step_2 (2.0s)", segments: [{ start: 8, end: 15, kind: "io", label: "0.7s" }, { start: 15, end: 19, kind: "cancelled", label: "CANCELLED" }] },
                { id: "tm", name: "1.5s Deadline", segments: [{ start: 0, end: 15, kind: "thread", label: "BUDGET" }, { start: 15, end: 17, kind: "blocked", label: "EXPIRED" }] }
              ],
              events: [
                { tick: 0, line: 12, phase: "asyncio.timeout(1.5) schedules deadline on Timer Heap", running: ["step_1"], ready: [], timers: ["Deadline (1.5s)", "step_1 (0.8s)"], waiting: [], done: [], log: { text: "Starting step_1 (0.8s)", type: "info" } },
                { tick: 8, line: 14, phase: "step_1 done -> 0.7s left for step_2", running: ["step_2"], ready: [], timers: ["Deadline (0.7s left)", "step_2 (2.0s)"], waiting: [], done: ["step_1"], log: { text: "Starting step_2 (2.0s)", type: "info" } },
                { tick: 15, line: 16, phase: "1.5s deadline fires -> cancels step_2 -> raises TimeoutError", running: ["main"], ready: [], timers: [], waiting: [], done: ["step_1", "step_2 (cancelled)"], log: { text: "Budget of 1.5s expired -> step_2 cancelled!", type: "err" } }
              ]
            }
          }
        },
        mentalModel: "<code>wait_for(coro, 5)</code> puts a timer on one call; <code>asyncio.timeout(5)</code> puts one total budget across a whole multi-step workflow.",
        internals: "When the deadline fires, <code>asyncio.timeout</code> cancels the task, awaits cancellation completion, and converts <code>CancelledError</code> into built-in <code>TimeoutError</code>.",
        gotcha: {
          badTitle: "Anti-Pattern: Network calls with no timeout",
          badCode: `resp = await client.get("https://slow-vendor.com")  # Can hang forever!`,
          badWhy: "Hung TCP sockets tie up pools and memory indefinitely.",
          goodTitle: "Always enforce deadline budgets",
          goodCode: `async with asyncio.timeout(3.0):
    resp = await client.get(url)`,
          goodWhy: "Caps worst-case tail latency."
        },
        quiz: {
          question: "In `async with asyncio.timeout(2): await a(); await b()` where `a()` takes 1.5s and `b()` takes 1.0s, what happens?",
          options: [
            "Both succeed",
            "b() is cancelled at t=2.0s and TimeoutError is raised",
            "a() retries",
            "Waits 2.5s"
          ],
          correctIndex: 1,
          explanation: "asyncio.timeout shares one 2.0s deadline across the entire block."
        }
      },
      {
        id: "l4_shield",
        title: "asyncio.shield()",
        summary: "`asyncio.shield(task)` protects a critical inner Task from outer cancellation—raising `CancelledError`/`TimeoutError` to the caller while letting the inner write finish.",
        sim: {
          engine: "timeline",
          defaultScenario: "shield_demo",
          scenarios: {
            shield_demo: {
              label: "Timeout Cancels Wrapper — Payment Finishes",
              badge: "ok",
              maxTick: 28,
              cores: 1,
              code: `import asyncio


async def commit_payment(order_id: str) -> str:
    print(f"Committing payment {order_id}...")
    await asyncio.sleep(2.0)
    print(f"Payment {order_id} committed!")
    return "paid"


async def main() -> None:
    pay_task = asyncio.create_task(commit_payment("ORD-9"))
    try:
        await asyncio.wait_for(asyncio.shield(pay_task), timeout=1.0)
    except TimeoutError:
        print("Client timed out at 1s, waiting for shielded write...")
        res = await pay_task  # Keep tracking so it isn't orphaned!
        print("Shielded result:", res)


if __name__ == "__main__":
    asyncio.run(main())`,
              tasks: [
                { id: "outer", name: "wait_for(shield)", segments: [{ start: 0, end: 10, kind: "io", label: "WAIT 1s" }, { start: 10, end: 13, kind: "cancelled", label: "TIMEOUT" }] },
                { id: "inner", name: "commit_payment()", segments: [{ start: 0, end: 10, kind: "io", label: "SHIELDED" }, { start: 10, end: 22, kind: "io", label: "FINISHING" }, { start: 22, end: 26, kind: "cpu", label: "COMMITTED" }] }
              ],
              events: [
                { tick: 0, line: 14, phase: "shield() wraps pay_task behind breakaway outer Future", running: ["commit_payment"], ready: [], timers: ["wait_for (1.0s)", "commit_payment (2.0s)"], waiting: [], done: [], log: { text: "Committing payment ORD-9...", type: "info" } },
                { tick: 10, line: 16, phase: "1.0s timeout breaks outer shield ONLY -> pay_task stays alive!", running: ["main"], ready: [], timers: ["commit_payment (1.0s left)"], waiting: ["pay_task (shielded)"], done: ["wait_for (TimeoutError)"], log: { text: "Client timed out at 1s, waiting for shielded write...", type: "warn" } },
                { tick: 22, line: 18, phase: "commit_payment completes uninterrupted!", running: ["commit_payment"], ready: [], timers: [], waiting: [], done: ["commit_payment"], log: { text: "Payment ORD-9 committed! -> Shielded result: paid", type: "ok" } }
              ]
            }
          }
        },
        mentalModel: "A breakaway glass shell: an outer cancel shatters the shell, while the critical DB commit inside keeps running safely.",
        internals: "Always create and store the inner <code>Task</code> first before passing it to <code>asyncio.shield(task)</code> so you keep ownership.",
        gotcha: {
          badTitle: "Bug: Shielding an unreferenced coroutine",
          badCode: `await asyncio.wait_for(asyncio.shield(save_audit()), timeout=1.0)`,
          badWhy: "After timeout, nobody holds a reference to <code>save_audit()</code>.",
          goodTitle: "Create Task & retain reference",
          goodCode: `t = asyncio.create_task(save_audit())
bg_tasks.add(t); t.add_done_callback(bg_tasks.discard)
await asyncio.wait_for(asyncio.shield(t), timeout=1.0)`,
          goodWhy: "Ensures the shielded task isn't GC'd or silently lost."
        },
        quiz: {
          question: "When `wait_for(asyncio.shield(task), 1.0)` times out at 1.0s, what happens to `task`?",
          options: [
            "task is cancelled",
            "wait_for raises TimeoutError while task continues running uncancelled",
            "wait_for hangs",
            "task restarts"
          ],
          correctIndex: 1,
          explanation: "shield() absorbs the outer cancellation."
        }
      },
      {
        id: "l4_retry_backoff",
        title: "Retry and exponential backoff",
        summary: "Recover from transient 429/503/network errors with capped exponential backoff + random jitter so clients don't synchronize into retry storms.",
        sim: {
          engine: "timeline",
          defaultScenario: "jitter",
          scenarios: {
            jitter: {
              label: "Exponential Backoff + Full Jitter",
              badge: "ok",
              maxTick: 34,
              cores: 1,
              code: `import asyncio
import random


async def unreliable_call(cid: int, attempt: int) -> str:
    await asyncio.sleep(0.2)
    if attempt < 2:
        raise ConnectionError(f"C{cid}: 503 Unavailable")
    return f"C{cid}: 200 OK"


async def retry_backoff(cid: int, max_retries: int = 3) -> str:
    for attempt in range(max_retries):
        try:
            return await unreliable_call(cid, attempt)
        except ConnectionError as err:
            if attempt == max_retries - 1:
                raise
            delay = min(4.0, (2 ** attempt) * 0.4) * random.uniform(0.5, 1.0)
            print(f"{err} -> sleep {delay:.2f}s")
            await asyncio.sleep(delay)
    raise RuntimeError("unreachable")


async def main() -> None:
    res = await asyncio.gather(retry_backoff(1), retry_backoff(2))
    print("Recovered:", res)


if __name__ == "__main__":
    asyncio.run(main())`,
              tasks: [
                { id: "c1", name: "Client 1", segments: [{ start: 0, end: 3, kind: "blocked", label: "503" }, { start: 3, end: 8, kind: "io", label: "JITTER 0.5s" }, { start: 8, end: 11, kind: "blocked", label: "503" }, { start: 11, end: 21, kind: "io", label: "JITTER 1.0s" }, { start: 21, end: 25, kind: "cpu", label: "200 OK" }] },
                { id: "c2", name: "Client 2", segments: [{ start: 0, end: 3, kind: "blocked", label: "503" }, { start: 3, end: 10, kind: "io", label: "JITTER 0.7s" }, { start: 10, end: 13, kind: "blocked", label: "503" }, { start: 13, end: 26, kind: "io", label: "JITTER 1.3s" }, { start: 26, end: 30, kind: "cpu", label: "200 OK" }] }
              ],
              events: [
                { tick: 0, line: 8, phase: "Attempt 0 hits transient 503 on both clients", running: ["Client 1", "Client 2"], ready: [], timers: [], waiting: [], done: [], log: { text: "C1 & C2: 503 Unavailable", type: "err" } },
                { tick: 4, line: 19, phase: "Random jitter desynchronizes retry timers!", running: [], ready: [], timers: ["C1 (0.5s)", "C2 (0.7s)"], waiting: ["Background timers"], done: [], log: { text: "Jitter prevents thundering-herd spike", type: "info" } },
                { tick: 21, line: 9, phase: "Client 1 succeeds on attempt 2", running: ["Client 1"], ready: [], timers: ["C2 (0.5s left)"], waiting: [], done: ["Client 1"], log: { text: "C1: 200 OK", type: "ok" } },
                { tick: 27, line: 27, phase: "Client 2 succeeds -> both recovered!", running: ["Client 2"], ready: [], timers: [], waiting: [], done: ["Client 1", "Client 2"], log: { text: "Recovered: ['C1: 200 OK', 'C2: 200 OK']", type: "ok" } }
              ]
            }
          }
        },
        mentalModel: "Without jitter, 1,000 failed clients retry in lockstep waves, re-crashing your recovering server. Random jitter spreads retries smoothly.",
        internals: "Never retry <code>CancelledError</code> or permanent 400 Bad Request errors, and cap total time with an outer <code>asyncio.timeout</code>.",
        gotcha: {
          badTitle: "Anti-Pattern: Retrying 4xx / CancelledError",
          badCode: `except Exception:  # Retries permanent 400 validation bugs!
    await asyncio.sleep(1)`,
          badWhy: "Wastes quota and delays surfacing real bugs.",
          goodTitle: "Retry only transient errors + cap total timeout",
          goodCode: `async with asyncio.timeout(15):
    return await retry_transient(call_api)`,
          goodWhy: "Bounds total retry latency."
        },
        quiz: {
          question: "Why is random jitter added to exponential backoff?",
          options: [
            "Faster CPU math",
            "To prevent synchronized retry waves (thundering herd) from hammering a recovering service",
            "To bypass the GIL",
            "asyncio.sleep requires it"
          ],
          correctIndex: 1,
          explanation: "Jitter desynchronizes concurrent clients after outages."
        }
      },
      {
        id: "l4_graceful_shutdown",
        title: "Graceful shutdown",
        summary: "On SIGTERM: ① stop accepting new work → ② signal shutdown Event → ③ drain in-flight tasks (with timeout) → ④ close DB/HTTP pools LAST.",
        sim: {
          engine: "timeline",
          defaultScenario: "shutdown",
          scenarios: {
            shutdown: {
              label: "SIGTERM → Drain → Close Pools",
              badge: "ok",
              maxTick: 32,
              cores: 1,
              code: `import asyncio


async def db_pool_close() -> None:
    await asyncio.sleep(0.4)
    print("DB & HTTP pools closed cleanly.")


async def handle_inflight_req(req_id: int) -> None:
    print(f"Req #{req_id}: processing...")
    await asyncio.sleep(1.8)
    print(f"Req #{req_id}: 200 OK committed!")


async def main() -> None:
    stop_event = asyncio.Event()
    inflight = asyncio.create_task(handle_inflight_req(101))
    await asyncio.sleep(0.8)  # Simulate SIGTERM arriving!
    print("SIGTERM: stop accepting new requests, draining...")
    stop_event.set()
    await asyncio.wait_for(inflight, timeout=5.0)
    await db_pool_close()


if __name__ == "__main__":
    asyncio.run(main())`,
              tasks: [
                { id: "sig", name: "SIGTERM Handler", segments: [{ start: 8, end: 10, kind: "blocked", label: "STOP INTAKE" }] },
                { id: "inflight", name: "In-flight Req #101", segments: [{ start: 0, end: 18, kind: "io", label: "DRAINING" }, { start: 18, end: 21, kind: "cpu", label: "200 OK" }] },
                { id: "pools", name: "DB & HTTP Pools", segments: [{ start: 0, end: 22, kind: "cpu", label: "OPEN" }, { start: 22, end: 29, kind: "thread", label: "ACLOSE()" }] }
              ],
              events: [
                { tick: 0, line: 10, phase: "Server processing Req #101", running: ["Req #101"], ready: [], timers: ["Req #101 (1.8s)", "SIGTERM (0.8s)"], waiting: [], done: [], log: { text: "Req #101: processing...", type: "info" } },
                { tick: 8, line: 19, phase: "SIGTERM arrives -> stop_event.set(), wait for Req #101 to drain", running: ["main"], ready: [], timers: ["Req #101 (1.0s left)"], waiting: [], done: [], log: { text: "SIGTERM: stop accepting new requests, draining...", type: "warn" } },
                { tick: 19, line: 12, phase: "Req #101 committed cleanly!", running: ["Req #101"], ready: [], timers: [], waiting: [], done: ["Req #101"], log: { text: "Req #101: 200 OK committed!", type: "ok" } },
                { tick: 23, line: 22, phase: "All tasks drained -> close DB & HTTP pools LAST", running: ["db_pool_close"], ready: [], timers: [], waiting: [], done: ["Req #101", "Pools Closed"], log: { text: "DB & HTTP pools closed cleanly.", type: "ok" } }
              ]
            }
          }
        },
        mentalModel: "A restaurant at closing time: flip the door sign to Closed, let seated diners finish eating (drain), and turn off the kitchen last (close pools).",
        internals: "Use FastAPI's <code>lifespan</code> context manager and Unix <code>loop.add_signal_handler</code> to trigger clean drains.",
        gotcha: {
          badTitle: "Crash: Closing DB pool BEFORE draining workers",
          badCode: `await db_pool.close()
await drain_workers()  # Workers crash with 'Pool is closed'!`,
          badWhy: "In-flight tasks still need pools until they finish.",
          goodTitle: "Close pools LAST",
          goodCode: `await drain_with_timeout(tasks, 10)
await db_pool.close()`,
          goodWhy: "Guarantees zero aborted writes."
        },
        quiz: {
          question: "In what order should graceful shutdown execute?",
          options: [
            "Close DB pools → cancel tasks → stop intake",
            "Stop intake → drain/cancel in-flight tasks → close DB & HTTP pools",
            "os._exit(0)",
            "Close HTTP pool first"
          ],
          correctIndex: 1,
          explanation: "Always drain tasks while pools are still open, then close pools last."
        }
      }
    ]
  },
  {
    id: 5,
    title: "Level 5 — Synchronization and Communication",
    badge: "Sync & Queues",
    description: "Coordinate shared state and pipelines safely: Lock, Semaphore, Event, Condition, Queue, Producer-Consumer, and Race Conditions & Deadlocks.",
    topics: [
      {
        id: "l5_lock",
        title: "asyncio.Lock()",
        summary: "Protects multi-step read-await-write critical sections so concurrent coroutines don't overwrite each other across `await` boundaries.",
        sim: {
          engine: "sync_primitive",
          primitive: "lock_race",
          defaultScenario: "with_lock",
          scenarios: {
            no_lock: {
              label: "NO Lock -> Race Condition ($60 Bug!)",
              badge: "danger",
              maxTick: 24,
              cores: 1,
              code: `import asyncio

balance = 100


async def withdraw(name: str, amount: int) -> None:
    global balance
    tmp = balance            # Both read 100!
    await asyncio.sleep(0.5) # Yields mid-operation!
    balance = tmp - amount   # Lost update!
    print(f"{name}: wrote balance={balance}")


async def main() -> None:
    await asyncio.gather(withdraw("T1", 30), withdraw("T2", 40))
    print("FINAL (expected 30):", balance)


if __name__ == "__main__":
    asyncio.run(main())`,
              tasks: [
                { id: "w1", name: "T1 (-30)", segments: [{ start: 0, end: 3, kind: "cpu", label: "READ 100" }, { start: 3, end: 13, kind: "io", label: "AWAIT" }, { start: 13, end: 17, kind: "blocked", label: "WRITE 70" }] },
                { id: "w2", name: "T2 (-40)", segments: [{ start: 3, end: 6, kind: "cpu", label: "READ 100!" }, { start: 6, end: 17, kind: "io", label: "AWAIT" }, { start: 17, end: 21, kind: "blocked", label: "WRITE 60!" }] }
              ],
              events: [
                { tick: 0, line: 8, phase: "T1 reads balance=100, then awaits", running: ["T1"], ready: ["T2"], timers: [], waiting: [], done: [], log: { text: "T1 read tmp=100", type: "info" } },
                { tick: 3, line: 8, phase: "T2 ALSO reads stale balance=100!", running: ["T2"], ready: [], timers: ["T1 (0.5s)", "T2 (0.5s)"], waiting: [], done: [], log: { text: "T2 read stale tmp=100!", type: "warn" } },
                { tick: 13, line: 11, phase: "T1 writes 70", running: ["T1"], ready: [], timers: ["T2 (0.2s)"], waiting: [], done: ["T1"], log: { text: "T1: wrote balance=70", type: "warn" } },
                { tick: 18, line: 16, phase: "T2 overwrites with 60! $30 vanished!", running: ["T2"], ready: [], timers: [], waiting: [], done: ["T1", "T2"], log: { text: "FINAL (expected 30): 60  <-- RACE BUG!", type: "err" } }
              ]
            },
            with_lock: {
              label: "WITH asyncio.Lock() -> Safe ($30)",
              badge: "ok",
              maxTick: 28,
              cores: 1,
              code: `import asyncio

balance = 100


async def withdraw(lock: asyncio.Lock, name: str, amount: int) -> None:
    global balance
    async with lock:             # Mutual exclusion!
        tmp = balance
        await asyncio.sleep(0.5)
        balance = tmp - amount
        print(f"{name}: wrote balance={balance}")


async def main() -> None:
    lock = asyncio.Lock()
    await asyncio.gather(withdraw(lock, "T1", 30), withdraw(lock, "T2", 40))
    print("FINAL (exact):", balance)


if __name__ == "__main__":
    asyncio.run(main())`,
              tasks: [
                { id: "w1", name: "T1 (-30)", segments: [{ start: 0, end: 3, kind: "cpu", label: "ACQUIRE" }, { start: 3, end: 11, kind: "io", label: "LOCKED" }, { start: 11, end: 14, kind: "cpu", label: "WRITE 70" }] },
                { id: "w2", name: "T2 (-40)", segments: [{ start: 2, end: 14, kind: "waiting", label: "WAIT LOCK" }, { start: 14, end: 16, kind: "cpu", label: "READ 70" }, { start: 16, end: 24, kind: "io" }, { start: 24, end: 27, kind: "cpu", label: "WRITE 30" }] }
              ],
              events: [
                { tick: 0, line: 8, phase: "T1 acquires Lock; T2 parks in lock waiter queue", running: ["T1"], ready: [], timers: ["T1 (0.5s)"], waiting: ["T2 (waiting lock)"], done: [], log: { text: "T1 acquired lock", type: "info" } },
                { tick: 11, line: 12, phase: "T1 writes 70 & releases Lock -> wakes T2!", running: ["T1"], ready: ["T2"], timers: [], waiting: [], done: ["T1"], log: { text: "T1: wrote balance=70", type: "ok" } },
                { tick: 14, line: 9, phase: "T2 acquires Lock, reads fresh 70", running: ["T2"], ready: [], timers: ["T2 (0.5s)"], waiting: [], done: ["T1"], log: { text: "T2 reads fresh balance=70", type: "info" } },
                { tick: 25, line: 18, phase: "T2 writes 30 — exact!", running: ["main"], ready: [], timers: [], waiting: [], done: ["T1", "T2"], log: { text: "FINAL (exact): 30", type: "ok" } }
              ]
            }
          }
        },
        mentalModel: "Even on 1 thread, any <code>await</code> inside read-modify-write lets another task sneak in. <code>async with lock:</code> keeps the entire sequence atomic.",
        internals: "<code>asyncio.Lock</code> is NOT re-entrant and NOT thread-safe.",
        gotcha: {
          badTitle: "Deadlock: Re-entering the same asyncio.Lock",
          badCode: `async with lock:
    async with lock:  # Hangs forever!`,
          badWhy: "<code>asyncio.Lock</code> is non-reentrant.",
          goodTitle: "Acquire lock once at public boundary",
          goodCode: `async with lock:
    await _unlocked_helper()`,
          goodWhy: "Keep inner helpers unlocked."
        },
        quiz: {
          question: "Why can race conditions STILL happen in single-threaded asyncio?",
          options: [
            "OS preempts coroutines mid-line",
            "A coroutine can read shared state, hit an `await`, and resume after another task modified it",
            "Python shuffles variables",
            "They cannot happen"
          ],
          correctIndex: 1,
          explanation: "Any non-atomic operation spanning an `await` can interleave."
        }
      },
      {
        id: "l5_semaphore",
        title: "asyncio.Semaphore()",
        summary: "Caps concurrent executions to `N` slots—preventing connection exhaustion and upstream 429 rate-limit storms.",
        sim: {
          engine: "sync_primitive",
          primitive: "semaphore",
          defaultScenario: "sem2",
          scenarios: {
            sem2: {
              label: "Semaphore(2) Bounding 5 Tasks",
              badge: "ok",
              maxTick: 32,
              cores: 1,
              code: `import asyncio


async def call_api(sem: asyncio.Semaphore, idx: int) -> int:
    async with sem:
        print(f"Task {idx}: acquired slot")
        await asyncio.sleep(1.0)
        print(f"Task {idx}: released slot")
        return idx


async def main() -> None:
    sem = asyncio.Semaphore(2)
    results = await asyncio.gather(*(call_api(sem, i) for i in range(5)))
    print("All done:", results)


if __name__ == "__main__":
    asyncio.run(main())`,
              tasks: [
                { id: "t0", name: "Task 0", segments: [{ start: 0, end: 10, kind: "io", label: "SLOT 1" }] },
                { id: "t1", name: "Task 1", segments: [{ start: 0, end: 10, kind: "io", label: "SLOT 2" }] },
                { id: "t2", name: "Task 2", segments: [{ start: 0, end: 10, kind: "waiting", label: "QUEUED" }, { start: 10, end: 20, kind: "io", label: "SLOT 1" }] },
                { id: "t3", name: "Task 3", segments: [{ start: 0, end: 10, kind: "waiting", label: "QUEUED" }, { start: 10, end: 20, kind: "io", label: "SLOT 2" }] },
                { id: "t4", name: "Task 4", segments: [{ start: 0, end: 20, kind: "waiting", label: "QUEUED" }, { start: 20, end: 30, kind: "io", label: "SLOT 1" }] }
              ],
              events: [
                { tick: 0, line: 6, phase: "Tasks 0 & 1 enter; Tasks 2–4 queue on Semaphore", running: ["Task 0", "Task 1"], ready: [], timers: ["Task 0 (1s)", "Task 1 (1s)"], waiting: ["Task 2..4 (sem)"], done: [], log: { text: "Task 0 & 1 acquired slots (2/2)", type: "info" } },
                { tick: 10, line: 8, phase: "Wave 1 done -> Tasks 2 & 3 enter slots!", running: ["Task 2", "Task 3"], ready: [], timers: ["Task 2 (1s)", "Task 3 (1s)"], waiting: ["Task 4 (sem)"], done: ["Task 0", "Task 1"], log: { text: "Task 2 & 3 acquired slots (2/2)", type: "ok" } },
                { tick: 20, line: 6, phase: "Task 4 enters final slot", running: ["Task 4"], ready: [], timers: ["Task 4 (1s)"], waiting: [], done: ["Task 0..3"], log: { text: "Task 4 acquired slot (1/2)", type: "info" } },
                { tick: 30, line: 15, phase: "All 5 finished cleanly!", running: ["main"], ready: [], timers: [], waiting: [], done: ["Task 0..4"], log: { text: "All done: [0, 1, 2, 3, 4]", type: "ok" } }
              ]
            }
          }
        },
        mentalModel: "A club bouncer allowing at most <code>N</code> guests inside at once.",
        internals: "Prefer <code>async with sem:</code> (or <code>BoundedSemaphore(N)</code> to guard against extra manual <code>release()</code>).",
        gotcha: {
          badTitle: "Bug: Creating Semaphore inside each call",
          badCode: `async def fetch(url):
    async with asyncio.Semaphore(5): ...  # Zero shared limit!`,
          badWhy: "Each call gets a separate semaphore.",
          goodTitle: "Share 1 Semaphore instance",
          goodCode: `SEM = asyncio.Semaphore(10)`,
          goodWhy: "Share across all callers."
        },
        quiz: {
          question: "How do you cap 1,000 URLs to at most 10 concurrent connections?",
          options: ["asyncio.Lock()", "async with asyncio.Semaphore(10):", "time.sleep(0.1)", "1,000 processes"],
          correctIndex: 1,
          explanation: "Semaphore(10) enforces max 10 active coroutines."
        }
      },
      {
        id: "l5_event",
        title: "asyncio.Event()",
        summary: "Boolean gate (`set()` / `clear()`) that lets N tasks sleep at `await event.wait()` and wakes all of them simultaneously when set.",
        sim: {
          engine: "sync_primitive",
          primitive: "event_cond",
          defaultScenario: "gate",
          scenarios: {
            gate: {
              label: "Event.set() Wakes All Waiters",
              badge: "ok",
              maxTick: 24,
              cores: 1,
              code: `import asyncio


async def worker(ready_evt: asyncio.Event, wid: int) -> None:
    print(f"Worker {wid}: waiting for green light...")
    await ready_evt.wait()
    print(f"Worker {wid}: GO!")


async def starter(ready_evt: asyncio.Event) -> None:
    await asyncio.sleep(1.2)
    print("Starter: cache warmed -> ready_evt.set()!")
    ready_evt.set()


async def main() -> None:
    evt = asyncio.Event()
    await asyncio.gather(
        worker(evt, 1), worker(evt, 2), worker(evt, 3), starter(evt)
    )


if __name__ == "__main__":
    asyncio.run(main())`,
              tasks: [
                { id: "w1", name: "Worker 1", segments: [{ start: 0, end: 12, kind: "waiting", label: "WAIT" }, { start: 12, end: 20, kind: "cpu", label: "GO!" }] },
                { id: "w2", name: "Worker 2", segments: [{ start: 0, end: 12, kind: "waiting", label: "WAIT" }, { start: 12, end: 20, kind: "cpu", label: "GO!" }] },
                { id: "w3", name: "Worker 3", segments: [{ start: 0, end: 12, kind: "waiting", label: "WAIT" }, { start: 12, end: 20, kind: "cpu", label: "GO!" }] },
                { id: "st", name: "Starter", segments: [{ start: 0, end: 12, kind: "io", label: "WARMUP" }, { start: 12, end: 14, kind: "cpu", label: "SET()" }] }
              ],
              events: [
                { tick: 0, line: 6, phase: "Workers 1–3 sleep on ready_evt.wait()", running: ["Starter"], ready: [], timers: ["Starter (1.2s)"], waiting: ["W1", "W2", "W3 (Event=False)"], done: [], log: { text: "Workers 1-3 waiting for green light...", type: "info" } },
                { tick: 12, line: 13, phase: "ready_evt.set() wakes ALL 3 workers onto _ready!", running: ["Starter"], ready: ["W1", "W2", "W3"], timers: [], waiting: [], done: ["Starter"], log: { text: "Starter: cache warmed -> ready_evt.set()!", type: "ok" } },
                { tick: 17, line: 7, phase: "All 3 workers execute!", running: ["W1", "W2", "W3"], ready: [], timers: [], waiting: [], done: ["Starter", "W1", "W2", "W3"], log: { text: "Worker 1, 2, 3: GO!", type: "ok" } }
              ]
            }
          }
        },
        mentalModel: "A starting pistol: 1 or 1,000 runners wait at the line, and when <code>set()</code> fires, everyone starts together.",
        internals: "If already set, <code>await event.wait()</code> returns immediately without suspending.",
        gotcha: {
          badTitle: "Polling loop instead of Event",
          badCode: `while not ready: await asyncio.sleep(0.1)`,
          badWhy: "Wastes wakeups and adds artificial polling latency.",
          goodTitle: "Zero-latency Event wakeup",
          goodCode: `await ready_event.wait()`,
          goodWhy: "Wakes immediately on <code>set()</code>."
        },
        quiz: {
          question: "If 50 tasks await `event.wait()`, how many wake on `event.set()`?",
          options: ["Only 1", "All 50 tasks", "None", "Only the newest"],
          correctIndex: 1,
          explanation: "Event.set() wakes every waiting task."
        }
      },
      {
        id: "l5_condition",
        title: "asyncio.Condition()",
        summary: "Combines a `Lock` + predicate wait/notify (`wait_for(pred)`, `notify(1)`, `notify_all()`) for precise state coordination.",
        sim: {
          engine: "sync_primitive",
          primitive: "event_cond",
          defaultScenario: "cond_notify",
          scenarios: {
            cond_notify: {
              label: "Condition.notify(1) Precision Wakeup",
              badge: "info",
              maxTick: 26,
              cores: 1,
              code: `import asyncio


async def consumer(cond: asyncio.Condition, items: list[str], cid: int) -> None:
    async with cond:
        await cond.wait_for(lambda: len(items) > 0)
        job = items.pop(0)
        print(f"Consumer {cid}: got {job}")


async def producer(cond: asyncio.Condition, items: list[str]) -> None:
    await asyncio.sleep(1.0)
    async with cond:
        items.append("job-1")
        cond.notify(1)  # Wake exactly 1 consumer!


async def main() -> None:
    cond = asyncio.Condition()
    items: list[str] = []
    c1 = asyncio.create_task(consumer(cond, items, 1))
    c2 = asyncio.create_task(consumer(cond, items, 2))
    await producer(cond, items)
    await asyncio.sleep(0.2)
    c2.cancel()
    await asyncio.gather(c1, c2, return_exceptions=True)


if __name__ == "__main__":
    asyncio.run(main())`,
              tasks: [
                { id: "c1", name: "Consumer 1", segments: [{ start: 0, end: 12, kind: "waiting", label: "WAIT PRED" }, { start: 12, end: 18, kind: "cpu", label: "GOT JOB-1" }] },
                { id: "c2", name: "Consumer 2", segments: [{ start: 0, end: 22, kind: "waiting", label: "ASLEEP" }, { start: 22, end: 25, kind: "cancelled", label: "CLEAN STOP" }] },
                { id: "p", name: "Producer", segments: [{ start: 0, end: 10, kind: "io" }, { start: 10, end: 12, kind: "cpu", label: "NOTIFY(1)" }] }
              ],
              events: [
                { tick: 0, line: 6, phase: "Consumers wait_for(items) -> release lock & park", running: ["Producer"], ready: [], timers: ["Producer (1.0s)"], waiting: ["Consumer 1", "Consumer 2 (Condition)"], done: [], log: { text: "Consumers waiting on Condition predicate", type: "info" } },
                { tick: 10, line: 15, phase: "Producer appends 'job-1' & calls cond.notify(1)", running: ["Producer"], ready: ["Consumer 1"], timers: [], waiting: ["Consumer 2 (still asleep)"], done: ["Producer"], log: { text: "notify(1) woke only Consumer 1!", type: "ok" } },
                { tick: 15, line: 8, phase: "Consumer 1 pops job-1; Consumer 2 never needlessly woken", running: ["Consumer 1"], ready: [], timers: [], waiting: ["Consumer 2"], done: ["Producer", "Consumer 1"], log: { text: "Consumer 1: got job-1", type: "ok" } }
              ]
            }
          }
        },
        mentalModel: "Unlike <code>Event</code> (wakes everyone), <code>Condition</code> lets waiters sleep on a predicate under a lock and wake only 1 or all.",
        internals: "<code>await cond.wait()</code> atomically releases the Lock while sleeping and re-acquires it before returning.",
        gotcha: {
          badTitle: "RuntimeError: notify() without holding Condition lock",
          badCode: `cond.notify(1)  # Must be inside async with cond:!`,
          badWhy: "Condition requires owning the underlying Lock.",
          goodTitle: "Always wrap in async with cond:",
          goodCode: `async with cond:
    items.append(x)
    cond.notify(1)`,
          goodWhy: "State change + notify happen atomically."
        },
        quiz: {
          question: "Why prefer `await cond.wait_for(pred)` over `if not pred: await cond.wait()`?",
          options: [
            "wait_for loops after re-acquiring the lock so stale/spurious wakeups cannot slip past",
            "wait_for needs no lock",
            "if is slower",
            "wait_for spawns threads"
          ],
          correctIndex: 0,
          explanation: "wait_for re-checks the predicate in a while loop after waking."
        }
      },
      {
        id: "l5_queue",
        title: "asyncio.Queue()",
        summary: "Bounded FIFO async buffer (`maxsize > 0`) with `put()`, `get()`, `task_done()`, and `join()` — providing built-in backpressure.",
        sim: {
          engine: "sync_primitive",
          primitive: "queue_belt",
          defaultScenario: "bounded",
          scenarios: {
            bounded: {
              label: "Bounded Queue(maxsize=3) Backpressure",
              badge: "ok",
              maxTick: 30,
              cores: 1,
              code: `import asyncio


async def producer(q: asyncio.Queue[int]) -> None:
    for i in range(1, 5):
        await q.put(i)  # Pauses when queue has 3 items!
        print(f"Produced {i} (qsize={q.qsize()})")


async def consumer(q: asyncio.Queue[int]) -> None:
    while True:
        item = await q.get()
        try:
            await asyncio.sleep(0.8)
            print(f"Consumed {item}")
        finally:
            q.task_done()


async def main() -> None:
    q: asyncio.Queue[int] = asyncio.Queue(maxsize=3)
    c = asyncio.create_task(consumer(q))
    await producer(q)
    await q.join()
    c.cancel()


if __name__ == "__main__":
    asyncio.run(main())`,
              tasks: [
                { id: "prod", name: "producer()", segments: [{ start: 0, end: 6, kind: "cpu", label: "PUT 1,2,3" }, { start: 6, end: 14, kind: "waiting", label: "FULL! PAUSE" }, { start: 14, end: 18, kind: "cpu", label: "PUT 4" }] },
                { id: "cons", name: "consumer()", segments: [{ start: 2, end: 14, kind: "io", label: "WORK #1" }, { start: 14, end: 24, kind: "io", label: "WORK #2..4" }, { start: 24, end: 30, kind: "cpu", label: "JOIN OK" }] }
              ],
              events: [
                { tick: 0, line: 6, phase: "Producer fills Queue(maxsize=3)", running: ["producer"], ready: ["consumer"], timers: [], waiting: [], done: [], log: { text: "Produced 1, 2, 3 (qsize=3 FULL)", type: "warn" } },
                { tick: 6, line: 6, phase: "q.put(4) suspends producer -> backpressure keeps RAM bounded!", running: ["consumer"], ready: [], timers: ["consumer (0.8s)"], waiting: ["producer (queue full)"], done: [], log: { text: "Queue full -> producer paused!", type: "info" } },
                { tick: 14, line: 15, phase: "Consumer pops #1 -> frees slot -> Producer puts #4!", running: ["producer", "consumer"], ready: [], timers: [], waiting: [], done: [], log: { text: "Consumed 1 -> Produced 4", type: "ok" } },
                { tick: 28, line: 24, phase: "q.join() resolves after all task_done() calls", running: ["main"], ready: [], timers: [], waiting: [], done: ["producer", "consumer"], log: { text: "q.join() completed!", type: "ok" } }
              ]
            }
          }
        },
        mentalModel: "A 3-tray conveyor belt between a fast baker and a slow decorator: once 3 trays are full, the baker pauses cleanly instead of flooding the floor.",
        internals: "Also available: <code>LifoQueue</code> and <code>PriorityQueue</code>. Always call <code>q.task_done()</code> in <code>finally:</code> when using <code>q.join()</code>.",
        gotcha: {
          badTitle: "OOM Bomb: asyncio.Queue(maxsize=0)",
          badCode: `q = asyncio.Queue()  # maxsize=0 means infinite unbounded buffer!`,
          badWhy: "Slow consumers cause unbounded memory growth until OOM.",
          goodTitle: "Always set maxsize",
          goodCode: `q = asyncio.Queue(maxsize=1000)`,
          goodWhy: "Propagates backpressure safely."
        },
        quiz: {
          question: "What happens if `q = asyncio.Queue(maxsize=5)` is full and a coroutine calls `await q.put(x)`?",
          options: [
            "Drops oldest item",
            "Raises QueueFull",
            "Suspends cleanly until a consumer calls get()",
            "Expands maxsize"
          ],
          correctIndex: 2,
          explanation: "await q.put() blocks cooperatively until space opens."
        }
      },
      {
        id: "l5_producer_consumer",
        title: "Producer-consumer pattern",
        summary: "Decouples variable-rate producers from a fixed pool of N workers using a bounded `asyncio.Queue` and clean shutdown.",
        sim: {
          engine: "sync_primitive",
          primitive: "queue_belt",
          defaultScenario: "pipeline",
          scenarios: {
            pipeline: {
              label: "2 Producers → Queue → 3 Workers",
              badge: "ok",
              maxTick: 30,
              cores: 1,
              code: `import asyncio


async def producer(q: asyncio.Queue[str | None], pid: int) -> None:
    for i in range(3):
        await q.put(f"p{pid}-job{i}")


async def worker(q: asyncio.Queue[str | None], wid: int) -> None:
    while True:
        item = await q.get()
        try:
            if item is None:
                return  # Clean sentinel exit!
            await asyncio.sleep(0.7)
            print(f"W{wid} processed {item}")
        finally:
            q.task_done()


async def main() -> None:
    q: asyncio.Queue[str | None] = asyncio.Queue(maxsize=4)
    workers = [asyncio.create_task(worker(q, i)) for i in range(3)]
    await asyncio.gather(producer(q, 1), producer(q, 2))
    for _ in workers:
        await q.put(None)  # 1 sentinel per worker!
    await asyncio.gather(*workers)


if __name__ == "__main__":
    asyncio.run(main())`,
              tasks: [
                { id: "p", name: "Producers (x2)", segments: [{ start: 0, end: 11, kind: "cpu", label: "PUT 6 JOBS" }] },
                { id: "w1", name: "Worker 0", segments: [{ start: 2, end: 10, kind: "io" }, { start: 10, end: 18, kind: "io" }, { start: 18, end: 22, kind: "cpu", label: "SENTINEL" }] },
                { id: "w2", name: "Worker 1", segments: [{ start: 3, end: 11, kind: "io" }, { start: 11, end: 19, kind: "io" }, { start: 19, end: 22, kind: "cpu", label: "SENTINEL" }] },
                { id: "w3", name: "Worker 2", segments: [{ start: 4, end: 12, kind: "io" }, { start: 12, end: 20, kind: "io" }, { start: 20, end: 22, kind: "cpu", label: "SENTINEL" }] }
              ],
              events: [
                { tick: 0, line: 24, phase: "Producers enqueue 6 jobs; 3 workers pull concurrently", running: ["Producers", "W0..2"], ready: [], timers: ["W0..2 (0.7s)"], waiting: [], done: [], log: { text: "Pipeline active: 2 producers -> 3 workers", type: "info" } },
                { tick: 12, line: 26, phase: "Producers finished -> push 3 None sentinels", running: ["main"], ready: [], timers: ["W0..2"], waiting: [], done: ["Producers"], log: { text: "Sentinels enqueued", type: "info" } },
                { tick: 22, line: 27, phase: "All jobs drained & workers exited cleanly!", running: ["main"], ready: [], timers: [], waiting: [], done: ["W0", "W1", "W2"], log: { text: "All 6 jobs processed & workers stopped cleanly", type: "ok" } }
              ]
            }
          }
        },
        mentalModel: "Passengers feeding a roped queue while 3 agents pull the next person when ready.",
        internals: "Shut down cleanly either via <code>await q.join()</code> + cancel or by sending <code>N</code> sentinel <code>None</code> values.",
        gotcha: {
          badTitle: "Deadlock: Skipping q.task_done() on error",
          badCode: `item = await q.get()
await process(item)  # Raises! q.join() hangs forever!
q.task_done()`,
          badWhy: "Unfinished item count stays > 0.",
          goodTitle: "Always call task_done() in finally",
          goodCode: `try:
    await process(item)
finally:
    q.task_done()`,
          goodWhy: "<code>q.join()</code> never hangs even on task errors."
        },
        quiz: {
          question: "Where should `q.task_done()` be placed inside a worker?",
          options: ["Before q.get()", "Inside a `finally:` block after processing", "In the producer", "Automatic"],
          correctIndex: 1,
          explanation: "finally guarantees task_done() runs even if processing raises."
        }
      },
      {
        id: "l5_race_deadlock",
        title: "Race conditions and deadlocks",
        summary: "Acquire multiple locks in a consistent canonical order to prevent AB-BA deadlocks, and keep lock critical sections tiny.",
        sim: {
          engine: "sync_primitive",
          primitive: "lock_race",
          defaultScenario: "deadlock",
          scenarios: {
            deadlock: {
              label: "AB-BA Deadlock (Hangs Forever!)",
              badge: "danger",
              maxTick: 24,
              cores: 1,
              code: `import asyncio


async def task_1(lock_a: asyncio.Lock, lock_b: asyncio.Lock) -> None:
    async with lock_a:
        await asyncio.sleep(0.2)
        async with lock_b:  # Waits for T2!
            print("T1 done")


async def task_2(lock_a: asyncio.Lock, lock_b: asyncio.Lock) -> None:
    async with lock_b:
        await asyncio.sleep(0.2)
        async with lock_a:  # Waits for T1! -> DEADLOCK!
            print("T2 done")


async def main() -> None:
    la, lb = asyncio.Lock(), asyncio.Lock()
    await asyncio.wait_for(asyncio.gather(task_1(la, lb), task_2(la, lb)), timeout=2.0)


if __name__ == "__main__":
    asyncio.run(main())`,
              tasks: [
                { id: "t1", name: "T1 (holds A)", segments: [{ start: 0, end: 4, kind: "cpu", label: "GOT A" }, { start: 4, end: 24, kind: "blocked", label: "WAITS B ∞" }] },
                { id: "t2", name: "T2 (holds B)", segments: [{ start: 2, end: 6, kind: "cpu", label: "GOT B" }, { start: 6, end: 24, kind: "blocked", label: "WAITS A ∞" }] }
              ],
              events: [
                { tick: 0, line: 5, phase: "T1 acquires lock_a", running: ["T1"], ready: ["T2"], timers: [], waiting: [], done: [], log: { text: "T1 acquired Lock A", type: "info" } },
                { tick: 2, line: 12, phase: "T2 acquires lock_b", running: ["T2"], ready: [], timers: ["T1", "T2"], waiting: [], done: [], log: { text: "T2 acquired Lock B", type: "info" } },
                { tick: 7, line: 14, phase: "Circular wait: T1 wants B, T2 wants A -> DEADLOCK!", running: [], ready: [], timers: [], waiting: ["T1 (wants B)", "T2 (wants A)"], done: [], log: { text: "DEADLOCK! Both tasks hang until timeout!", type: "err" } }
              ]
            },
            ordered: {
              label: "Fix: Canonical Lock Ordering (A → B)",
              badge: "ok",
              maxTick: 24,
              cores: 1,
              code: `import asyncio
from dataclasses import dataclass, field


@dataclass
class Account:
    id: int
    balance: int
    lock: asyncio.Lock = field(default_factory=asyncio.Lock)


async def transfer(src: Account, dst: Account, amt: int) -> None:
    first, second = sorted([src, dst], key=lambda a: a.id)
    async with first.lock:
        async with second.lock:  # Canonical order: deadlock impossible!
            src.balance -= amt
            dst.balance += amt


async def main() -> None:
    a, b = Account(1, 100), Account(2, 100)
    await asyncio.gather(transfer(a, b, 20), transfer(b, a, 10))
    print("Safe balances:", a.balance, b.balance)


if __name__ == "__main__":
    asyncio.run(main())`,
              tasks: [
                { id: "t1", name: "Transfer A->B", segments: [{ start: 0, end: 10, kind: "io", label: "LOCKS 1->2" }, { start: 10, end: 12, kind: "cpu", label: "DONE" }] },
                { id: "t2", name: "Transfer B->A", segments: [{ start: 2, end: 12, kind: "waiting", label: "WAIT LOCK 1" }, { start: 12, end: 22, kind: "io", label: "LOCKS 1->2" }, { start: 22, end: 24, kind: "cpu", label: "DONE" }] }
              ],
              events: [
                { tick: 0, line: 14, phase: "Both tasks lock Account(1) first, then Account(2)", running: ["T1"], ready: [], timers: [], waiting: ["T2 (waits Lock 1)"], done: [], log: { text: "T1 holds Lock 1 -> Lock 2", type: "info" } },
                { tick: 12, line: 15, phase: "T1 releases -> T2 acquires Lock 1 -> Lock 2", running: ["T2"], ready: [], timers: [], waiting: [], done: ["T1"], log: { text: "T2 proceeds cleanly", type: "ok" } },
                { tick: 23, line: 23, phase: "Safe balances: 90 110", running: ["main"], ready: [], timers: [], waiting: [], done: ["T1", "T2"], log: { text: "Safe balances: 90 110", type: "ok" } }
              ]
            }
          }
        },
        mentalModel: "Two drivers on a one-lane bridge refusing to back up. Canonical ordering makes everyone enter in sorted order.",
        internals: "Note: in an async AB-BA deadlock, the event loop doesn't freeze—other endpoints keep working while the two deadlocked tasks hang silently.",
        gotcha: {
          badTitle: "Trap: Holding a Lock across slow network I/O",
          badCode: `async with lock:
    await call_slow_llm()  # Serializes all traffic for 10s!`,
          badWhy: "Destroys concurrency.",
          goodTitle: "Hold locks only around quick state updates",
          goodCode: `res = await call_slow_llm()
async with lock:
    cache[k] = res`,
          goodWhy: "Maximizes concurrency."
        },
        quiz: {
          question: "How do you prevent AB-BA deadlocks when two tasks need two different locks?",
          options: [
            "Use asyncio.sleep(0)",
            "Acquire locks in a consistent canonical order (e.g. sorted by ID)",
            "Use asyncio.Event",
            "Use asyncio.shield()"
          ],
          correctIndex: 1,
          explanation: "Consistent lock ordering breaks circular wait."
        }
      }
    ]
  }
];
