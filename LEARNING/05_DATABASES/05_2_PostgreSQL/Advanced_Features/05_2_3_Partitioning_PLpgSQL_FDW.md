# PostgreSQL: Partitioning, PL/pgSQL & Foreign Data Wrappers

Declarative table partitioning, stored procedures with PL/pgSQL, triggers, and Foreign Data Wrappers (FDW).

---

## 1. Declarative Table Partitioning (Range & List)

```sql
-- Parent Table
CREATE TABLE audit_logs (
    log_id BIGSERIAL,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL,
    user_id INT,
    action VARCHAR(100)
) PARTITION BY RANGE (created_at);

-- Partitions
CREATE TABLE audit_logs_2026_q1 PARTITION OF audit_logs
    FOR VALUES FROM ('2026-01-01 00:00:00+00') TO ('2026-04-01 00:00:00+00');

CREATE TABLE audit_logs_2026_q2 PARTITION OF audit_logs
    FOR VALUES FROM ('2026-04-01 00:00:00+00') TO ('2026-07-01 00:00:00+00');
```

---

## 2. PL/pgSQL Stored Procedures & Triggers

```sql
-- Trigger Function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Attaching Trigger to Table
CREATE TRIGGER set_updated_at
BEFORE UPDATE ON user_profiles
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();
```

---

## 3. Foreign Data Wrappers (`postgres_fdw`)

```sql
-- Enable Extension
CREATE EXTENSION postgres_fdw;

-- Create Remote Server Reference
CREATE SERVER remote_db_server
FOREIGN DATA WRAPPER postgres_fdw
OPTIONS (host 'remote-db.internal', port '5432', dbname 'analytics');

-- User Mapping
CREATE USER MAPPING FOR local_user
SERVER remote_db_server
OPTIONS (user 'remote_reader', password 'secure_password');

-- Import Foreign Schema
IMPORT FOREIGN SCHEMA public
FROM SERVER remote_db_server
INTO public;
```
