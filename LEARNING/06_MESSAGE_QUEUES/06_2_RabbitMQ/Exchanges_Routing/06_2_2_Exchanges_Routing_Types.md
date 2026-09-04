# RabbitMQ: Exchange Routing Types & Message Bindings

Direct, Fanout, Topic, Headers, Default Exchanges, and Alternate Exchanges.

---

## 1. The 4 Core Exchange Routing Types

### 1. Direct Exchange (Exact Match)
Routes messages to queues where `routing_key == binding_key`.
```
   [Publisher] ──(rk: "pdf")──► [Direct Exchange] ──(bk: "pdf")──► [PDF Generation Queue]
```

### 2. Fanout Exchange (Broadcast)
Ignores routing key completely; broadcasts every message to ALL bound queues.
```
                                                  ┌──► [Audit Logger Queue]
   [Publisher] ──► [Fanout Exchange] ─────────────┼──► [Email Notification Queue]
                                                  └──► [Analytics Stream Queue]
```

### 3. Topic Exchange (Pattern Wildcards)
Matches routing key against binding patterns using wildcards:
- `*` (asterisk): Replaces exactly **1 word**.
- `#` (hash): Replaces **0 or more words**.

```
   Pattern: "europe.user.#"  matches  "europe.user.login" and "europe.user.cart.checkout"
   Pattern: "*.critical"     matches  "auth.critical" and "payment.critical"
```

### 4. Headers Exchange (Header Key-Value Match)
Routes based on message header attributes rather than routing key string (`x-match: all` or `x-match: any`).

---

## 2. Alternate Exchanges (Handling Unroutable Messages)

If an exchange receives a message that matches no bound queue, an **Alternate Exchange** captures the unroutable message instead of silently dropping it.
