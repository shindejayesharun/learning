"""Phase 0.1 — Synchronous vs. Asynchronous clients, streaming, timeouts, and cancellation.

Problem statement:
    Model a fake external API client synchronously and asynchronously, run concurrent
    calls with asyncio.gather(), stream token chunks with an async generator, and
    enforce timeouts and graceful cancellation.

Expected behavior:
    Concurrent async calls finish much faster than sequential sync calls, async
    generators yield incremental chunks, slow calls time out cleanly, and cancelled
    tasks execute cleanup in `finally`.
"""

from __future__ import annotations

import asyncio
import time
from collections.abc import AsyncIterator


def sync_fetch_record(record_id: str, delay_sec: float = 0.05) -> dict[str, str]:
    """Blocking synchronous fake API call."""
    time.sleep(delay_sec)
    return {"record_id": record_id, "status": "ok"}


async def async_fetch_record(
    record_id: str,
    delay_sec: float = 0.05,
    cleanup_log: list[str] | None = None,
) -> dict[str, str]:
    """Non-blocking async fake API call with cancellation cleanup."""
    try:
        await asyncio.sleep(delay_sec)
        return {"record_id": record_id, "status": "ok"}
    except asyncio.CancelledError:
        if cleanup_log is not None:
            cleanup_log.append(f"cleaned_up:{record_id}")
        # Always re-raise CancelledError unless intentionally suppressing cancellation.
        raise


async def async_stream_tokens(text: str, delay_sec: float = 0.01) -> AsyncIterator[str]:
    """Async generator simulating token-by-token model streaming."""
    for word in text.split():
        await asyncio.sleep(delay_sec)
        yield word


async def fetch_with_timeout(record_id: str, delay_sec: float, timeout_sec: float) -> dict[str, str]:
    """Wrap an async call in a strict timeout boundary."""
    return await asyncio.wait_for(async_fetch_record(record_id, delay_sec=delay_sec), timeout=timeout_sec)


async def run_async_demos() -> None:
    print("=== 1. Concurrent Fan-Out with asyncio.gather ===")
    t0 = time.perf_counter()
    results = await asyncio.gather(
        async_fetch_record("CRM-1", delay_sec=0.08),
        async_fetch_record("BILLING-2", delay_sec=0.08),
        async_fetch_record("DOCS-3", delay_sec=0.08),
    )
    elapsed_async = time.perf_counter() - t0
    print(f"Async gather (3 x 80ms) took {elapsed_async:.3f}s -> {results}")

    print("\n=== 2. Async Generator Streaming (async for) ===")
    tokens: list[str] = []
    async for token in async_stream_tokens("LangGraph streams tokens cleanly"):
        tokens.append(token)
        print(token, end=" ", flush=True)
    print(f"\nCollected {len(tokens)} chunks.")

    print("\n=== 3. Timeout Handling (asyncio.wait_for) ===")
    try:
        await fetch_with_timeout("SLOW-API", delay_sec=0.25, timeout_sec=0.05)
    except TimeoutError:
        print("Timed out as expected after 0.05s without hanging the event loop.")

    print("\n=== 4. Task Cancellation & Cleanup ===")
    cleanup_log: list[str] = []
    task = asyncio.create_task(
        async_fetch_record("LONG-JOB", delay_sec=1.0, cleanup_log=cleanup_log)
    )
    await asyncio.sleep(0.02)
    task.cancel()
    try:
        await task
    except asyncio.CancelledError:
        print("Task cancelled cleanly; cleanup_log =", cleanup_log)


def main() -> None:
    print("=== 0. Sequential Sync Baseline ===")
    t0 = time.perf_counter()
    sync_results = [sync_fetch_record(rid, delay_sec=0.08) for rid in ("CRM-1", "BILLING-2", "DOCS-3")]
    elapsed_sync = time.perf_counter() - t0
    print(f"Sync sequential (3 x 80ms) took {elapsed_sync:.3f}s -> {sync_results}\n")

    asyncio.run(run_async_demos())


if __name__ == "__main__":
    main()
