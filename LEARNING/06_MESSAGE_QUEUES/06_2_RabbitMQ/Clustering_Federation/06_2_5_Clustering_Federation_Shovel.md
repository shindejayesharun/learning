# RabbitMQ: Clustering, Federation & Shovel Plugins

RabbitMQ Erlang cluster setup, WAN replication with Federation plugin, and message relocation using Shovel.

---

## 1. RabbitMQ Cluster Architecture

RabbitMQ nodes connect to form a cluster where virtual hosts, users, permissions, and exchange definitions are shared across all nodes.

```
                    HAProxy / Network Load Balancer
                                  │
          ┌───────────────────────┼───────────────────────┐
          ▼                       ▼                       ▼
┌───────────────────┐   ┌───────────────────┐   ┌───────────────────┐
│  RabbitMQ Node 1  │   │  RabbitMQ Node 2  │   │  RabbitMQ Node 3  │
│  (Erlang Cookie)  │   │  (Erlang Cookie)  │   │  (Erlang Cookie)  │
└───────────────────┘   └───────────────────┘   └───────────────────┘
```

- **Erlang Cookie**: Secret shared key required for nodes to authenticate and communicate.

---

## 2. Federation Plugin vs Shovel Plugin

- **Federation Plugin**: Connects brokers across WAN (Data Centers / Clouds). Messages are pulled asynchronously over WAN only when remote consumers exist.
- **Shovel Plugin**: Unidirectional message pipeline continuously moving messages from a source queue to a destination exchange or queue. Ideal for blue-green cluster migrations.
