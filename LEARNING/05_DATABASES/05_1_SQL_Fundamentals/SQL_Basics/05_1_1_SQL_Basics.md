# SQL Fundamentals: Relational Theory, Syntax & Constraints

A deep dive into Codd's relational rules, SQL sublanguages (DDL, DML, DCL, TCL), data normalization, and integrity constraints.

---

## 1. Relational Model & Codd's Rules

```
     ┌──────────────────────────────────────────────────────────┐
     │                       Database                           │
     └────────────────────────────┬─────────────────────────────┘
                                  │
                  ┌───────────────┴───────────────┐
                  ▼                               ▼
     ┌──────────────────────────┐   ┌──────────────────────────┐
     │      Table (Relation)    │   │      Table (Relation)    │
     ├──────────────────────────┤   ├──────────────────────────┤
     │ Tuple (Row / Record)     │   │ Tuple (Row / Record)     │
     │ Attribute (Column/Field) │   │ Attribute (Column/Field) │
     └──────────────────────────┘   └──────────────────────────┘
```

### SQL Sublanguages Overview
- **DDL (Data Definition Language)**: `CREATE`, `ALTER`, `DROP`, `TRUNCATE`
- **DML (Data Manipulation Language)**: `SELECT`, `INSERT`, `UPDATE`, `DELETE`, `MERGE`
- **DCL (Data Control Language)**: `GRANT`, `REVOKE`
- **TCL (Transaction Control Language)**: `COMMIT`, `ROLLBACK`, `SAVEPOINT`

---

## 2. Data Normalization (1NF to BCNF)

1. **First Normal Form (1NF)**: Atomic values, no repeating groups.
2. **Second Normal Form (2NF)**: In 1NF and no partial dependencies (non-key attributes depend on whole candidate key).
3. **Third Normal Form (3NF)**: In 2NF and no transitive dependencies ($A \rightarrow B \rightarrow C$).
4. **Boyce-Codd Normal Form (BCNF)**: Every determinant is a candidate key.

---

## 3. Table Creation & Integrity Constraints

```sql
CREATE TABLE users (
    user_id SERIAL PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(255) NOT NULL UNIQUE,
    age INT CHECK (age >= 18),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE orders (
    order_id SERIAL PRIMARY KEY,
    user_id INT NOT NULL,
    total_amount DECIMAL(10, 2) NOT NULL CHECK (total_amount >= 0),
    status VARCHAR(20) DEFAULT 'pending',
    CONSTRAINT fk_user FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE
);
```

---

## 4. DML Operations & Filtering

```sql
-- Insert
INSERT INTO users (username, email, age)
VALUES ('john_doe', 'john@example.com', 28)
RETURNING user_id, created_at;

-- Update with atomic expression
UPDATE orders
SET status = 'completed', total_amount = total_amount * 0.9
WHERE user_id = 1 AND status = 'pending';

-- Complex WHERE filtering
SELECT * FROM users
WHERE age BETWEEN 18 AND 35
  AND email LIKE '%@example.com'
  AND username IS NOT NULL
ORDER BY created_at DESC
LIMIT 10 OFFSET 0;
```
