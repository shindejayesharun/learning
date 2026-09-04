# SQL Fundamentals: Window Functions, CTEs & Recursive SQL

Mastering analytical window functions (`OVER()`, framing), ranking, running totals, and Common Table Expressions (CTEs & `WITH RECURSIVE`).

---

## 1. Window Functions vs GROUP BY

Unlike `GROUP BY` which collapses rows, Window Functions compute aggregations over a partition while preserving individual row identity.

```sql
SELECT 
    employee_id,
    department_id,
    salary,
    -- Ranking within department
    ROW_NUMBER() OVER (PARTITION BY department_id ORDER BY salary DESC) as rank_in_dept,
    DENSE_RANK() OVER (PARTITION BY department_id ORDER BY salary DESC) as dense_rank_in_dept,
    -- Running Total across department
    SUM(salary) OVER (PARTITION BY department_id ORDER BY hire_date ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) as running_payroll,
    -- Department Average Comparison
    AVG(salary) OVER (PARTITION BY department_id) as dept_avg_salary
FROM employees;
```

---

## 2. Lead, Lag & Sliding Window Frame

```sql
SELECT 
    order_date,
    daily_sales,
    -- Previous day's sales
    LAG(daily_sales, 1) OVER (ORDER BY order_date) as prev_day_sales,
    -- Next day's sales
    LEAD(daily_sales, 1) OVER (ORDER BY order_date) as next_day_sales,
    -- 7-Day Moving Average
    AVG(daily_sales) OVER (ORDER BY order_date ROWS BETWEEN 6 PRECEDING AND CURRENT ROW) as moving_7day_avg
FROM daily_revenue;
```

---

## 3. Common Table Expressions (CTEs)

```sql
WITH RegionalSummary AS (
    SELECT region, SUM(amount) AS total_sales
    FROM sales
    GROUP BY region
),
TopRegions AS (
    SELECT region
    FROM RegionalSummary
    WHERE total_sales > 1000000
)
SELECT s.sales_id, s.region, s.amount
FROM sales s
INNER JOIN TopRegions tr ON s.region = tr.region;
```

---

## 4. Recursive CTEs (Hierarchical Traversal)

```sql
WITH RECURSIVE OrgChart AS (
    -- Anchor Member: Root Manager (CEO)
    SELECT employee_id, name, manager_id, 1 AS depth
    FROM employees
    WHERE manager_id IS NULL

    UNION ALL

    -- Recursive Member: Subordinates
    SELECT e.employee_id, e.name, e.manager_id, oc.depth + 1
    FROM employees e
    INNER JOIN OrgChart oc ON e.manager_id = oc.employee_id
)
SELECT depth, employee_id, name, manager_id
FROM OrgChart
ORDER BY depth, employee_id;
```
