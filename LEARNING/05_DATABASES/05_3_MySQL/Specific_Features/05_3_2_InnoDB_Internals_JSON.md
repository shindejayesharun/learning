# MySQL: InnoDB Storage Engine Internals & Native JSON

InnoDB memory and disk structures, locking mechanisms (Record, Gap, Next-Key locks), and native JSON functions with Virtual Generated Columns.

---

## 1. InnoDB Memory & Disk Structures

- **Buffer Pool**: In-memory cache holding pages of tables and indexes.
- **Redo Log (`ib_logfile`)**: WAL crash-recovery file recording transactions before disk write.
- **Undo Log**: Stores previous versions of modified records for rollback and MVCC reads.
- **Doublewrite Buffer**: Prevents partial page write corruption by writing pages twice to disk.

---

## 2. InnoDB Locking Mechanics

```sql
-- Record Lock (Locks specific row)
SELECT * FROM accounts WHERE account_id = 10 FOR UPDATE;

-- Gap Lock (Locks gap between index records to prevent phantom reads)
-- Next-Key Lock (Combination of Record Lock + Gap Lock)
```

---

## 3. Native JSON Data Type & Virtual Generated Columns

```sql
-- Table with Native JSON Column
CREATE TABLE product_catalog (
    product_id INT AUTO_INCREMENT PRIMARY KEY,
    attributes JSON NOT NULL,
    -- Generated Column for Indexing JSON Fields
    brand VARCHAR(100) GENERATED ALWAYS AS (attributes->>'$.brand') STORED,
    INDEX idx_brand (brand)
);

-- Inserting JSON Data
INSERT INTO product_catalog (attributes) 
VALUES ('{"brand": "Apple", "model": "iPhone 15", "specs": {"ram": "6GB", "storage": "128GB"}}');

-- Querying JSON with Operators (-> and ->>)
SELECT 
    attributes->>'$.brand' AS brand_name,
    attributes->'$.specs.ram' AS ram_spec
FROM product_catalog
WHERE attributes->>'$.brand' = 'Apple';
```
