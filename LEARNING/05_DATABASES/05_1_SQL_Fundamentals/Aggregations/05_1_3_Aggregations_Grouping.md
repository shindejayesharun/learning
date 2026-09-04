# SQL Fundamentals: Aggregations, Grouping & Conditional Logic

Mastering aggregate functions, `GROUP BY`, `HAVING`, `ROLLUP`, `CUBE`, `GROUPING SETS`, and conditional logic (`CASE` / `FILTER`).

---

## 1. Aggregate Functions & Logical Order of Execution

```
  1. FROM        (Join tables)
  2. WHERE       (Filter raw rows BEFORE aggregation)
  3. GROUP BY    (Group remaining rows into buckets)
  4. HAVING      (Filter grouped buckets AFTER aggregation)
  5. SELECT      (Compute final columns & aggregations)
  6. ORDER BY    (Sort final result set)
  7. LIMIT       (Restrict output row count)
```

---

## 2. Grouping & Aggregate Operations

```sql
SELECT 
    department_id,
    COUNT(*) AS total_employees,
    COUNT(commission) AS employees_with_commission,
    AVG(salary) AS avg_salary,
    SUM(salary) AS total_payroll
FROM employees
WHERE is_active = TRUE
GROUP BY department_id
HAVING AVG(salary) > 50000
ORDER BY avg_salary DESC;
```

---

## 3. Subtotals & Multidimensional Aggregation

```sql
-- ROLLUP (Hierarchical Subtotals: Country -> Region -> City -> Total)
SELECT country, region, city, SUM(sales) AS total_sales
FROM regional_sales
GROUP BY ROLLUP (country, region, city);

-- GROUPING SETS (Specific Aggregate Combinations)
SELECT department_id, job_title, SUM(salary)
FROM employees
GROUP BY GROUPING SETS (
    (department_id, job_title),
    (department_id),
    ()
);
```

---

## 4. Conditional Aggregation & Data Pivoting

```sql
-- Inline Conditional Aggregation using FILTER (PostgreSQL / standard SQL)
SELECT 
    department_id,
    COUNT(*) AS total_staff,
    COUNT(*) FILTER (WHERE gender = 'F') AS female_staff,
    SUM(salary) FILTER (WHERE role = 'Manager') AS manager_payroll
FROM employees
GROUP BY department_id;

-- Data Pivoting using CASE WHEN (Cross-database compatible)
SELECT 
    year,
    SUM(CASE WHEN quarter = 'Q1' THEN revenue ELSE 0 END) AS q1_revenue,
    SUM(CASE WHEN quarter = 'Q2' THEN revenue ELSE 0 END) AS q2_revenue,
    SUM(CASE WHEN quarter = 'Q3' THEN revenue ELSE 0 END) AS q3_revenue,
    SUM(CASE WHEN quarter = 'Q4' THEN revenue ELSE 0 END) AS q4_revenue
FROM financial_reports
GROUP BY year;
```
