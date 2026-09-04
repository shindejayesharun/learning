# Apache Kafka: KRaft Metadata Quorum & Log Compaction

KRaft consensus algorithm (ZooKeeper-less Kafka), segment files (`.log`, `.index`, `.timeindex`), zero-copy technology, and key-based log compaction.

---

## 1. ZooKeeper vs KRaft Consensus Architecture

- **Legacy ZooKeeper**: External cluster required to maintain topic metadata, partition states, and controller election. Slow metadata sync during large cluster failovers.
- **KRaft (KIP-500)**: Native Raft-based consensus protocol internal to Kafka. Controllers store metadata directly in a special internal metadata log. Enables **instant controller failover** and millions of partitions per cluster.

---

## 2. Segment File Structures & Zero-Copy Writes

Each partition directory contains:
- `0000000000.log`: Raw binary event messages.
- `0000000000.index`: Sparse index mapping offset to exact byte position in `.log`.
- `0000000000.timeindex`: Sparse index mapping timestamp to offset.

### Zero-Copy Performance (`sendfile`)
Kafka transfers bytes directly from OS Page Cache to Network NIC Buffer via `sendfile()` system call, bypassing CPU user-space context switches.

---

## 3. Log Compaction Engine (`cleanup.policy=compact`)

Log compaction retains the latest message payload for each record key within a partition, discarding obsolete updates. Ideal for storing current system state (Event Sourcing).
