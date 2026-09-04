# Apache Kafka: Architecture & Commit Log Mechanics

Distributed event streaming model, commit log storage, topic partitions, replication factor, and High Watermark (HW) mechanics.

---

## 1. The Commit Log Model

```
   Topic: order-events
   ┌─────────────────────────────────────────────────────────────┐
   │ Partition 0: [Offset 0] -> [Offset 1] -> [Offset 2] -> ...   │  (Sequential Append)
   └─────────────────────────────────────────────────────────────┘
   ┌─────────────────────────────────────────────────────────────┐
   │ Partition 1: [Offset 0] -> [Offset 1] -> [Offset 2] -> ...   │
   └─────────────────────────────────────────────────────────────┘
```

- **Events / Messages**: Key-value pairs with timestamp, headers, payload (byte array), and assigned offset.
- **Append-Only Sequential Storage**: Fast O(1) disk writes bypassing OS garbage collection and random disk seeks.

---

## 2. Topic & Partition Replication

```
                        Kafka Cluster (Replication Factor = 3)
   ┌──────────────────────┐  ┌──────────────────────┐  ┌──────────────────────┐
   │       Broker 1       │  │       Broker 2       │  │       Broker 3       │
   │ ┌──────────────────┐ │  │ ┌──────────────────┐ │  │ ┌──────────────────┐ │
   │ │ Partition 0      │ │  │ │ Partition 0      │ │  │ │ Partition 0      │ │
   │ │ (Leader)         │ │  │ │ (Follower - ISR) │ │  │ │ (Follower - ISR) │ │
   │ └──────────────────┘ │  │ └──────────────────┘ │  │ └──────────────────┘ │
   └──────────────────────┘  └──────────────────────┘  └──────────────────────┘
```

- **Leader Partition**: Handles all read and write requests for the partition.
- **In-Sync Replicas (ISR)**: Follower replicas actively staying caught up with the Leader's High Watermark.
