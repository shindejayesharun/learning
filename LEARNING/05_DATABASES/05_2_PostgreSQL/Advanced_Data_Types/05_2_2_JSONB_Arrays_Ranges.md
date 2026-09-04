# PostgreSQL: Advanced Native Data Types (JSONB, Arrays & Ranges)

Working with JSONB semi-structured documents, native array fields, range types, and specialized GIN indexing.

---

## 1. `JSON` vs `JSONB`

- `JSON`: Stores exact text representation (preserves whitespace, key order, duplicate keys). Slower query execution.
- `JSONB`: Stores decomposed binary format. Eliminates duplicates & whitespace. Supports **GIN Indexing**.

```sql
CREATE TABLE user_profiles (
    user_id SERIAL PRIMARY KEY,
    attributes JSONB NOT NULL,
    tags TEXT[] DEFAULT '{}',
    subscription_period TSTZRANGE
);
```

---

## 2. Querying & Modifying JSONB Documents

```sql
-- Insert JSONB data
INSERT INTO user_profiles (attributes, tags, subscription_period)
VALUES (
    '{"theme": "dark", "notifications": {"email": true, "sms": false}, "roles": ["admin", "editor"]}',
    ARRAY['beta_tester', 'premium'],
    tstzrange('2026-01-01 00:00:00+00', '2026-12-31 23:59:59+00')
);

-- JSONB Field Extraction Operators
SELECT 
    attributes->>'theme' AS theme_str,                     -- Extract as text ('dark')
    (attributes->'notifications'->>'email')::boolean AS email_notif, -- Nested extract
    attributes @> '{"theme": "dark"}' AS is_dark_mode       -- Containment check (true)
FROM user_profiles;

-- JSONB GIN Indexing for Fast Querying
CREATE INDEX idx_user_profiles_jsonb ON user_profiles USING GIN (attributes);
```

---

## 3. Arrays & Range Types Operations

```sql
-- Query Array Containment
SELECT * FROM user_profiles
WHERE 'premium' = ANY(tags);

-- Expand Array Rows
SELECT user_id, unnest(tags) AS single_tag FROM user_profiles;

-- Range Overlap Operator (&&)
SELECT * FROM user_profiles
WHERE subscription_period && tstzrange('2026-06-01 00:00:00+00', '2026-06-30 00:00:00+00');
```
