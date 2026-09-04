# MongoDB: Replica Sets, Sharding & Production Security

Replica set election & read/write concerns, horizontal sharded cluster architecture, RBAC, and client-side field-level encryption (CSFLE).

---

## 1. Replica Sets & Read/Write Concerns

```
                     ┌───────────────────────────┐
                     │       Primary Node        │
                     │       (Accepts Writes)    │
                     └─────────────┬─────────────┘
                                   │ Oplog Replication
                      ┌────────────┴────────────┐
                      ▼                         ▼
            ┌───────────────────┐     ┌───────────────────┐
            │ Secondary Node 1  │     │ Secondary Node 2  │
            │ (Read Replica)    │     │ (Read Replica)    │
            └───────────────────┘     └───────────────────┘
```

- **Write Concern**: `w: "majority"` ensures write is committed to a majority of replica nodes before returning success.
- **Read Concern**: `majority` returns data committed by a majority of nodes (prevents dirty reads).

---

## 2. Sharded Cluster Architecture

```
                      ┌───────────────────────────┐
                      │      mongos Routers       │
                      └─────────────┬─────────────┘
                                    │
            ┌───────────────────────┼───────────────────────┐
            ▼                       ▼                       ▼
   ┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
   │ Shard A (Replica│     │ Shard B (Replica│     │ Config Servers  │
   │ Set: Range 1-N) │     │ Set: Range N-M) │     │ (Metadata Catalog│
   └─────────────────┘     └─────────────────┘     └─────────────────┘
```

---

## 3. Production Security Hardening

```javascript
// Enable Authentication & Create Admin User
use admin
db.createUser({
  user: "siteAdmin",
  pwd: passwordPrompt(),
  roles: [ { role: "userAdminAnyDatabase", db: "admin" }, "readWriteAnyDatabase" ]
});
```

```yaml
# mongod.conf Security Hardening
net:
  port: 27017
  bindIp: 127.0.0.1,10.0.0.5
security:
  authorization: enabled
```
