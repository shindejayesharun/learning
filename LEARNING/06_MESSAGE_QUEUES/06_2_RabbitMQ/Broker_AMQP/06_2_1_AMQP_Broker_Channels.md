# RabbitMQ: AMQP 0-9-1 Broker Architecture & Channels

Message broker paradigm, AMQP protocol components (Connections, Channels, Exchanges, Queues, Bindings), Erlang BEAM VM, and `rabbitmqctl`.

---

## 1. AMQP 0-9-1 Protocol Architecture

```
                  Producer App
                       │
                       ▼ TCP Connection (Port 5672)
              ┌─────────────────────────────────────────────────┐
              │ Channel 1           Channel 2       Channel 3   │  (AMQP Multiplexed Channels)
              └───────┬─────────────────┬───────────────┬───────┘
                      │                 │               │
                      ▼                 ▼               ▼
                 ┌──────────┐      ┌──────────┐    ┌──────────┐
                 │ Exchange │ ───► │ Bindings │ ──►│  Queues  │ ──► Consumers
                 └──────────┘      └──────────┘    └──────────┘
```

- **Connections**: Long-lived single TCP connection between client and broker.
- **Channels**: Lightweight virtual connections multiplexed inside a single TCP connection.
- **Exchanges**: Message routing engines accepting publisher messages.
- **Queues**: In-memory / disk buffer storing messages until consumed.

---

## 2. Admin Tooling (`rabbitmqctl`)

```bash
# Check Cluster Status
rabbitmqctl status

# List Queues & Message Counts
rabbitmqctl list_queues name messages_ready messages_unacknowledged consumers

# List Exchanges & Bindings
rabbitmqctl list_exchanges
rabbitmqctl list_bindings
```
