# SQL Fundamentals: Joins, Set Operations & Subqueries

Mastering INNER, LEFT, RIGHT, FULL, CROSS, and SELF JOINs, set operations (`UNION`, `INTERSECT`, `EXCEPT`), and correlated subqueries.

---

## 1. Visual Guide to SQL Joins

```
        INNER JOIN                      LEFT JOIN                     FULL JOIN
   ┌───────┐ ┌───────┐             ┌───────┐ ┌───────┐           ┌───────┐ ┌───────┐
   │       │█│       │             │███████│█│       │           │███████│█│███████│
   │   A   │█│   B   │             │██ A ██│█│   B   │           │██ A ██│█│██ B ██│
   │       │█│       │             │███████│█│       │           │███████│█│███████│
   └───────┘ └───────┘             └───────┘ └───────┘           └───────┘ └───────┘
```

---

## 2. Join Implementations & Syntax

```sql
-- 1. INNER JOIN
SELECT u.username, o.order_id, o.total_amount
FROM users u
INNER JOIN orders o ON u.user_id = o.user_id;

-- 2. LEFT OUTER JOIN (Find users with NO orders)
SELECT u.username, o.order_id
FROM users u
LEFT JOIN orders o ON u.user_id = o.user_id
WHERE o.order_id IS NULL;

-- 3. FULL OUTER JOIN
SELECT u.username, o.order_id
FROM users u
FULL OUTER JOIN orders o ON u.user_id = o.user_id;

-- 4. SELF JOIN (Organizational Hierarchy)
SELECT e.name AS employee, m.name AS manager
FROM employees e
LEFT JOIN employees m ON e.manager_id = m.employee_id;
```

---

## 3. Subqueries vs Correlated Subqueries

```sql
-- Scalar Subquery
SELECT username, age
FROM users
WHERE age > (SELECT AVG(age) FROM users);

-- Correlated Subquery (Evaluates per row)
SELECT u.username, o.total_amount
FROM users u
INNER JOIN orders o ON u.user_id = o.user_id
WHERE o.total_amount > (
    SELECT AVG(total_amount)
    FROM orders
    WHERE user_id = u.user_id
);

-- EXISTS vs IN
SELECT username FROM users u
WHERE EXISTS (
    SELECT 1 FROM orders o WHERE o.user_id = u.user_id AND o.total_amount > 500
);
```

---

## 4. Set Operations (`UNION`, `INTERSECT`, `EXCEPT`)

```sql
-- UNION ALL (Preserves duplicates, high performance)
SELECT email FROM customer_leads
UNION ALL
SELECT email FROM registered_users;

-- EXCEPT (Find elements in A but not B)
SELECT product_id FROM inventory
EXCEPT
SELECT product_id FROM ordered_items;
```
