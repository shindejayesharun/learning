# Apache Kafka: Schema Registry & Kafka Connect (CDC)

Confluent Schema Registry (Avro/Protobuf), schema evolution compatibility rules, Kafka Connect architecture, and Change Data Capture (CDC with Debezium).

---

## 1. Confluent Schema Registry Architecture

```
                  Producer                           Schema Registry
              ┌───────────────┐                     ┌───────────────┐
              │ 1. Check/     │ ─── Check Schema ─► │ Register &    │
              │    Register   │ ◄── Return ID ───── │ Validate      │
              └───────┬───────┘                     └───────────────┘
                      │
           2. Send Payload + Schema ID
                      │
                      ▼
               Kafka Broker
```

---

## 2. Kafka Connect & Change Data Capture (CDC with Debezium)

Kafka ConnectStreams database change logs (PostgreSQL / MySQL WAL) into Kafka topics automatically.

```json
// Example Debezium PostgreSQL Source Connector Configuration
{
  "name": "postgres-cdc-connector",
  "config": {
    "connector.class": "io.debezium.connector.postgresql.PostgresConnector",
    "database.hostname": "postgres-db",
    "database.port": "5432",
    "database.user": "postgres",
    "database.password": "secret",
    "database.dbname": "appdb",
    "database.server.name": "dbserver1",
    "plugin.name": "pgoutput",
    "table.include.list": "public.users,public.orders"
  }
}
```
