# Complete PostgreSQL Learning Path for Experienced Developers

## 📋 Table of Contents
1. [Introduction & Architecture](#1-introduction--architecture)
2. [Installation & Setup](#2-installation--setup)
3. [Data Types Deep Dive](#3-data-types-deep-dive)
4. [DDL - Schema Design](#4-ddl---schema-design)
5. [DML - Data Manipulation](#5-dml---data-manipulation)
6. [Advanced Queries](#6-advanced-queries)
7. [Joins Mastery](#7-joins-mastery)
8. [Window Functions](#8-window-functions)
9. [CTEs & Recursive Queries](#9-ctes--recursive-queries)
10. [Indexing Strategies](#10-indexing-strategies)
11. [Transactions & MVCC](#11-transactions--mvcc)
12. [Functions & Procedures](#12-functions--procedures)
13. [Triggers & Event Triggers](#13-triggers--event-triggers)
14. [Views & Materialized Views](#14-views--materialized-views)
15. [JSON/JSONB Deep Dive](#15-jsonjsonb-deep-dive)
16. [Full-Text Search](#16-full-text-search)
17. [Partitioning](#17-partitioning)
18. [Security & Privileges](#18-security--privileges)
19. [Performance Tuning](#19-performance-tuning)
20. [Backup & Recovery](#20-backup--recovery)
21. [Replication](#21-replication)
22. [Extensions](#22-extensions)
23. [Advanced Patterns](#23-advanced-patterns)

---

## 1. Introduction & Architecture

### PostgreSQL Overview
```
PostgreSQL = Object-Relational Database Management System (ORDBMS)
- ACID Compliant - 
    Atomicity: All or nothing.
    Consistency: Rules are always followed.
    Isolation: Independant Execution.
    Durability: Saved changes are permanent.
- MVCC Architecture - 
    Multi-Version Concurrency Control
    - No read locks for writes
    - No write locks for reads
    - Multiple versions of rows
    - Snapshot isolation by default 
- Extensible (Custom types, functions, operators) -
    - Custom Data Types: Beyond standard types (JSON, Arrays, Range, GIS).
    - User-Defined Functions: Logic extending SQL capabilities.
    - Custom Operators: Define new operators and their precedence.
    - Procedural Languages: PL/pgSQL, PL/Python, PL/Perl, PL/Tcl.
- Open Source (PostgreSQL License - similar to BSD/MIT) -  
    - PostgreSQL license is very permissive, similar to BSD/MIT.
    - You can use, modify, and distribute PostgreSQL for free, even in commercial products.
    - No need to release your source code if you modify PostgreSQL.
- 35+ years of active development
```

### Architecture Components
```
┌─────────────────────────────────────────────────────────────┐
│                    CLIENT APPLICATIONS                       │
└─────────────────────────┬───────────────────────────────────┘
                          │ libpq (C Library)
                          │ JDBC, ODBC, npgsql, psycopg2
┌─────────────────────────▼───────────────────────────────────┐
│                    POSTGRESQL SERVER                         │
│  ┌──────────────────────────────────────────────────────┐   │
│  │              QUERY PROCESSOR                          │   │
│  │  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────────┐  │   │
│  │  │ Parser  │→│Rewriter │→│ Planner │→│Executor │  │   │
│  │  └─────────┘  └─────────┘  └─────────┘  └─────────┘  │   │
│  └──────────────────────────────────────────────────────┘   │
│  ┌──────────────────────────────────────────────────────┐   │
│  │              STORAGE MANAGER                          │   │
│  │  ┌─────────┐  ┌─────────┐  ┌─────────┐              │   │
│  │  │  Heap   │  │ Index   │  │ TOAST   │              │   │
│  │  │ (Pages) │  │(B-Tree) │  │ (Large) │              │   │
│  │  └─────────┘  └─────────┘  └─────────┘              │   │
│  └──────────────────────────────────────────────────────┘   │
│  ┌──────────────────────────────────────────────────────┐   │
│  │              TRANSACTION MANAGER (MVCC)               │   │
│  └──────────────────────────────────────────────────────┘   │
│  ┌──────────────────────────────────────────────────────┐   │
│  │              WAL (Write-Ahead Logging)                │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```
PostgreSQL Architecture:
1. Query Processor: 
    - Parse: Converts SQL query to parse tree.
    - Rewrite: Transforms parse tree into query tree.
    - Planner: Generates optimal execution plan.
    - Executor: Executes the plan and returns results.
2. Storage Manager: 
    - Heap: Stores table data in pages.
    - Index: Stores index data in B-trees.
    - TOAST: Stores large objects.
3. Transaction Manager: 
    - MVCC: Multi-Version Concurrency Control.
4. WAL: Write-Ahead Logging.
    - Write logs to disk before writing to disk.
    

### Query Execution Flow
```sql
-- Step 1: Understand how query is processed

EXPLAIN (ANALYZE, BUFFERS, FORMAT TEXT) 
SELECT * FROM users WHERE id = 1;

-- Output shows:
-- Parse → Rewrite → Plan → Execute
```

### Process Architecture
```
┌─────────────────────────────────────────┐
│           postgres (postmaster)         │
│           - Main daemon process         │
│           - Port 5432 listener          │
└─────────────────┬───────────────────────┘
                  │
    ┌─────────────┼─────────────┐
    │             │             │
    ▼             ▼             ▼
┌───────┐   ┌───────┐    ┌───────────┐
│Client │   │Client │    │ Background│
│Backend│   │Backend│    │  Workers  │
│Process│   │Process│    │           │
└───────┘   └───────┘    ├───────────┤
                          │ WAL Writer│
                          │ Checkpoint│
                          │ Autovacuum│
                          │ Stats     │
                          │ Log       │
                          └───────────┘
```

---

## 2. Installation & Setup

### Installation Methods

#### Ubuntu/Debian
```bash
# Add PostgreSQL repository
sudo sh -c 'echo "deb http://apt.postgresql.org/pub/repos/apt $(lsb_release -cs)-pgdg main" > /etc/apt/sources.list.d/pgdg.list'

# Import repository key
wget --quiet -O - https://www.postgresql.org/media/keys/ACCC4CF8.asc | sudo apt-key add -

# Install PostgreSQL 16
sudo apt update
sudo apt install postgresql-16 postgresql-client-16

# Additional packages
sudo apt install postgresql-16-contrib    # Contrib modules
sudo apt install postgresql-server-dev-16 # Development headers
sudo apt install libpq-dev                # Client library development
```

#### CentOS/RHEL
```bash
# Install repository RPM
sudo yum install -y https://download.postgresql.org/pub/repos/yum/reporpms/EL-$(rpm -E %{rhel})-x86_64/pgdg-redhat-repo-latest.noarch.rpm

# Disable built-in PostgreSQL module
sudo yum -qy module disable postgresql

# Install PostgreSQL 16
sudo yum install -y postgresql16-server postgresql16

# Initialize database
sudo /usr/pgsql-16/bin/postgresql-16-setup initdb
sudo systemctl enable --now postgresql-16
```

#### Docker (Development)
```bash
# Run PostgreSQL container
docker run -d \
  --name postgres-dev \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=appdb \
  -p 5432:5432 \
  -v postgres_data:/var/lib/postgresql/data \
  postgres:16

# With custom configuration
docker run -d \
  --name postgres-dev \
  -e POSTGRES_PASSWORD=postgres \
  -v ./postgres.conf:/etc/postgresql/postgresql.conf \
  -v postgres_data:/var/lib/postgresql/data \
  postgres:16 \
  -c config_file=/etc/postgresql/postgresql.conf
```

### Configuration Files
```
/etc/postgresql/16/main/
├── postgresql.conf    # Main configuration
├── pg_hba.conf        # Client authentication
├── pg_ident.conf      # User name maps
└── conf.d/            # Additional config files
```

### Essential Configuration (postgresql.conf)
```ini
# Connection Settings
listen_addresses = '*'
port = 5432
max_connections = 100
superuser_reserved_connections = 3

# Memory Settings
shared_buffers = 256MB              # 25% of RAM (typical)
effective_cache_size = 1GB          # 75% of RAM (typical)
work_mem = 4MB                      # Per-sort operation
maintenance_work_mem = 64MB         # For maintenance tasks
wal_buffers = -1                    # Auto (1/32 of shared_buffers)

# WAL Settings
wal_level = replica
max_wal_size = 1GB
min_wal_size = 80MB
checkpoint_completion_target = 0.9

# Query Planning
random_page_cost = 1.1              # SSD: 1.1, HDD: 4
effective_io_concurrency = 200      # SSD: 200, HDD: 2

# Logging
log_destination = 'stderr'
logging_collector = on
log_directory = 'log'
log_filename = 'postgresql-%Y-%m-%d_%H%M%S.log'
log_min_duration_statement = 100    # Log queries > 100ms
log_checkpoints = on
log_connections = on
log_disconnections = on
log_lock_waits = on

# Autovacuum
autovacuum = on
log_autovacuum_min_duration = 0

# Planner
cpu_tuple_cost = 0.01
cpu_index_tuple_cost = 0.005
cpu_operator_cost = 0.0025
```

### Client Authentication (pg_hba.conf)
```ini
# TYPE  DATABASE        USER            ADDRESS                 METHOD

# Local connections (Unix socket)
local   all             all                                     peer

# IPv4 local connections
host    all             all             127.0.0.1/32            scram-sha-256

# IPv6 local connections  
host    all             all             ::1/128                 scram-sha-256

# Application servers
host    appdb           appuser         192.168.1.0/24          scram-sha-256

# Replication connections
host    replication     replicator      192.168.1.0/24          scram-sha-256

# Trust local development (NOT for production!)
# host    all             all             0.0.0.0/0               trust
```

### Connection Management
```sql
-- View current connections
SELECT 
    pid,
    usename,
    datname,
    client_addr,
    client_port,
    state,
    state_change,
    query,
    query_start
FROM pg_stat_activity
WHERE datname = current_database()
ORDER BY query_start;

-- View connection limits
SELECT name, setting, unit 
FROM pg_settings 
WHERE name IN ('max_connections', 'superuser_reserved_connections');

-- Terminate a connection
SELECT pg_terminate_backend(pid);
-- Or cancel a query
SELECT pg_cancel_backend(pid);

-- Connection pooling with pgBouncer (separate tool)
```

---

## 3. Data Types Deep Dive

### Numeric Types

```sql
-- Integer Types
CREATE TABLE numeric_demo (
    -- Small integer: -32768 to +32767 (2 bytes)
    smallint_col SMALLINT,
    
    -- Integer: -2147483648 to +2147483647 (4 bytes)
    integer_col INTEGER,
    int_col INT,  -- Alias for INTEGER
    
    -- Big integer: -9223372036854775808 to +9223372036854775807 (8 bytes)
    bigint_col BIGINT,
    
    -- Auto-incrementing (serial types)
    serial_col SERIAL,           -- SMALLINT + SEQUENCE (legacy)
    bigserial_col BIGSERIAL,     -- BIGINT + SEQUENCE (legacy)
    
    -- Modern approach: IDENTITY
    id_col INT GENERATED ALWAYS AS IDENTITY,
    id_default INT GENERATED BY DEFAULT AS IDENTITY
);

-- Exact Numeric Types
CREATE TABLE exact_numeric (
    -- NUMERIC(precision, scale) - user-specified precision
    -- precision: total digits (max 131072)
    -- scale: digits after decimal (max 16383)
    price NUMERIC(10, 2),        -- 12345678.99
    amount NUMERIC,              -- Unconstrained
    percentage NUMERIC(5, 2),    -- 100.00
    
    -- DECIMAL is alias for NUMERIC
    decimal_col DECIMAL(20, 6)
);

-- Floating-Point Types (inexact)
CREATE TABLE floating_point (
    -- Single precision: 6 decimal digits (4 bytes)
    real_col REAL,
    float4_col FLOAT4,           -- Alias
    
    -- Double precision: 15 decimal digits (8 bytes)
    double_col DOUBLE PRECISION,
    float8_col FLOAT8,           -- Alias
    float_col FLOAT              -- Alias for DOUBLE PRECISION
);

-- Choosing the right numeric type
/*
┌─────────────────┬──────────────────────────────────────────────┐
│ Type            │ Use Case                                     │
├─────────────────┼──────────────────────────────────────────────┤
│ SMALLINT        │ Limited ranges, flags, small counts          │
│ INTEGER         │ General purpose, IDs, counts                 │
│ BIGINT          │ Large counts, timestamps (microseconds)      │
│ SERIAL/BIGSERIAL│ Legacy auto-increment (avoid in new code)    │
│ IDENTITY        │ Modern auto-increment (preferred)            │
│ NUMERIC(p,s)    │ Money, precise calculations, accounting      │
│ REAL            │ Scientific calculations, when precision OK   │
│ DOUBLE PRECISION│ Scientific calculations, higher precision    │
└─────────────────┴──────────────────────────────────────────────┘
*/

-- Numeric type behaviors
SELECT 1.0::NUMERIC / 3.0::NUMERIC;  -- 0.33333333333333333333 (exact)
SELECT 1.0::REAL / 3.0::REAL;        -- 0.33333334 (approximate)
SELECT 1.0::FLOAT8 / 3.0::FLOAT8;    -- 0.3333333333333333 (approximate)

-- Special values
SELECT 'NaN'::NUMERIC;
SELECT 'Infinity'::NUMERIC;
SELECT '-Infinity'::NUMERIC;
SELECT 'NaN'::REAL;
```

### Monetary Type
```sql
CREATE TABLE monetary_demo (
    amount MONEY
);

-- MONEY type is locale-dependent (NOT recommended for production)
-- Use NUMERIC instead for portability
SHOW lc_monetary;

-- Better approach for money
CREATE TABLE financial (
    amount NUMERIC(19, 4),      -- Store as integer cents in app
    currency_code CHAR(3)       -- ISO 4217
);
```

### Character Types
```sql
CREATE TABLE character_demo (
    -- Fixed length, padded with spaces (1 to 255 chars)
    char_col CHAR(10),
    character_col CHARACTER(10),
    
    -- Variable length with limit (1 to 10485760 chars)
    varchar_col VARCHAR(255),
    character_varying_col CHARACTER VARYING(1000),
    
    -- Variable length, no limit (up to 1GB)
    text_col TEXT
);

-- Character type storage
/*
┌───────────┬─────────────────────────────────────────────────────┐
│ Type      │ Behavior                                            │
├───────────┼─────────────────────────────────────────────────────┤
│ CHAR(n)   │ Padded to n, trailing spaces semantically ignored   │
│ VARCHAR(n)│ Stored as-is, enforces max length                   │
│ TEXT      │ No length limit, same storage as VARCHAR internally │
└───────────┴─────────────────────────────────────────────────────┘
*/

-- Important: CHAR comparison ignores trailing spaces
SELECT 'hello'::CHAR(10) = 'hello   '::CHAR(10);  -- TRUE
SELECT 'hello'::VARCHAR = 'hello   '::VARCHAR;     -- FALSE

-- Text operations
SELECT 
    length(text_col),
    substring(text_col FROM 1 FOR 5),
    upper(text_col),
    lower(text_col),
    trim(text_col),
    ltrim(text_col),
    rtrim(text_col),
    replace(text_col, 'old', 'new'),
    position('pattern' IN text_col),
    left(text_col, 5),
    right(text_col, 5),
    reverse(text_col),
    repeat(text_col, 3),
    lpad(text_col, 10, '0'),
    rpad(text_col, 10, '-'),
    split_part(text_col, ' ', 2),
    regexp_replace(text_col, '[0-9]+', 'X', 'g'),
    regexp_matches(text_col, '(\w+)@(\w+)', 'g')
FROM character_demo;
```

### Date/Time Types
```sql
CREATE TABLE datetime_demo (
    -- Date only (4 bytes): 4713 BC to 5874897 AD
    date_col DATE,
    
    -- Time without timezone (8 bytes): microsecond precision
    time_col TIME,
    time_with_precision TIME(3),     -- Millisecond precision
    
    -- Time with timezone (12 bytes)
    time_tz_col TIME WITH TIME ZONE,
    timetz_col TIMETZ,              -- Alias
    
    -- Timestamp without timezone (8 bytes): 4713 BC to 294276 AD
    timestamp_col TIMESTAMP,
    timestamp_precision TIMESTAMP(3),
    
    -- Timestamp with timezone (8 bytes): stores UTC, displays in session tz
    timestamp_tz_col TIMESTAMP WITH TIME ZONE,
    timestamptz_col TIMESTAMPTZ,    -- Alias
    
    -- Interval for durations
    interval_col INTERVAL,
    interval_precision INTERVAL(3)
);

-- CURRENT vs NOW vs CLOCK_TIMESTAMP
SELECT 
    CURRENT_DATE,                           -- Date
    CURRENT_TIME,                           -- Time (start of transaction)
    CURRENT_TIMESTAMP,                      -- Timestamp (start of transaction)
    LOCALTIME,                              -- Time without tz (start of txn)
    LOCALTIMESTAMP,                         -- Timestamp without tz (start of txn)
    NOW(),                                  -- Same as CURRENT_TIMESTAMP
    TRANSACTION_TIMESTAMP(),                -- Same as CURRENT_TIMESTAMP
    STATEMENT_TIMESTAMP(),                  -- Start of statement
    CLOCK_TIMESTAMP(),                      -- Actual clock time (changes)
    TIMEOFDAY();                            -- Formatted string

-- Timestamp operations
SELECT 
    -- Extraction
    EXTRACT(YEAR FROM timestamp_col) AS year,
    EXTRACT(MONTH FROM timestamp_col) AS month,
    EXTRACT(DAY FROM timestamp_col) AS day,
    EXTRACT(HOUR FROM timestamp_col) AS hour,
    EXTRACT(MINUTE FROM timestamp_col) AS minute,
    EXTRACT(SECOND FROM timestamp_col) AS second,
    EXTRACT(DOW FROM timestamp_col) AS day_of_week,      -- 0=Sunday
    EXTRACT(DOY FROM timestamp_col) AS day_of_year,     -- 1-366
    EXTRACT(QUARTER FROM timestamp_col) AS quarter,
    EXTRACT(WEEK FROM timestamp_col) AS iso_week,
    EXTRACT(ISODOW FROM timestamp_col) AS iso_dow,      -- 1=Monday
    EXTRACT(EPOCH FROM timestamp_col) AS unix_epoch,
    
    -- DATE_TRUNC
    DATE_TRUNC('year', timestamp_col) AS year_start,
    DATE_TRUNC('month', timestamp_col) AS month_start,
    DATE_TRUNC('week', timestamp_col) AS week_start,
    DATE_TRUNC('day', timestamp_col) AS day_start,
    DATE_TRUNC('hour', timestamp_col) AS hour_start,
    
    -- DATE_PART (alternative syntax, returns double)
    DATE_PART('year', timestamp_col) AS year_part,
    
    -- Arithmetic
    timestamp_col + INTERVAL '1 day' AS tomorrow,
    timestamp_col - INTERVAL '1 hour' AS hour_ago,
    timestamp_col + INTERVAL '1 month 2 days 3 hours' AS complex,
    timestamp_col - timestamp_col AS difference,
    
    -- Age
    AGE(timestamp_col),                          -- From now
    AGE(timestamp_col, timestamp_col - INTERVAL '1 year')  -- Between dates

FROM datetime_demo;

-- Timezone handling (CRITICAL for distributed systems)
SET TIME ZONE 'UTC';
SELECT CURRENT_TIMESTAMP;  -- Shows UTC

SET TIME ZONE 'America/New_York';
SELECT CURRENT_TIMESTAMP;  -- Shows EST/EDT

-- Always use TIMESTAMPTZ for multi-timezone applications
-- Storage: Always UTC internally
-- Display: Converted to session timezone

-- Interval operations
SELECT 
    INTERVAL '1 year' * 3,
    INTERVAL '1 day' + INTERVAL '2 hours',
    INTERVAL '1 month 15 days' / 2,
    EXTRACT(DAYS FROM INTERVAL '5 days 4 hours'),
    JUSTIFY_DAYS(INTERVAL '30 days 4 hours'),  -- Becomes 1 month 4 days
    JUSTIFY_HOURS(INTERVAL '25 hours');        -- Becomes 1 day 1 hour

-- Date/Time formatting
SELECT 
    TO_CHAR(timestamp_col, 'YYYY-MM-DD HH24:MI:SS') AS iso_format,
    TO_CHAR(timestamp_col, 'MM/DD/YYYY') AS us_format,
    TO_CHAR(timestamp_col, 'DD-MON-YYYY HH12:MI:SS AM') AS nice_format,
    TO_CHAR(timestamp_col, '"Week" W "of" YYYY-"Q"Q') AS custom,
    
    -- Parsing
    TO_TIMESTAMP('2024-01-15 14:30:00', 'YYYY-MM-DD HH24:MI:SS'),
    TO_DATE('15/01/2024', 'DD/MM/YYYY'),
    TO_TIMESTAMP('Jan 15, 2024 02:30 PM', 'Mon DD, YYYY HH12:MI AM')
FROM datetime_demo;
```

### Boolean Type
```sql
CREATE TABLE boolean_demo (
    active BOOLEAN,
    is_deleted BOOL,             -- Alias
    verified BOOLEAN DEFAULT FALSE
);

-- Boolean literals and input
INSERT INTO boolean_demo (active, is_deleted) VALUES
    (TRUE, FALSE),
    (FALSE, TRUE),
    ('t', 'f'),                  -- Single character
    ('true', 'false'),           -- Full words
    ('yes', 'no'),               -- Uncommon but valid
    ('on', 'off'),               -- Uncommon but valid
    ('1', '0'),                  -- Numbers (not recommended)
    (NULL, NULL);                -- NULL (three-state logic)

-- Boolean operations
SELECT 
    active,
    NOT active,
    active AND is_deleted,
    active OR is_deleted,
    active IS TRUE,
    active IS NOT TRUE,
    active IS FALSE,
    active IS UNKNOWN,           -- IS NULL for booleans
    COALESCE(active, FALSE) AS safe_bool
FROM boolean_demo;

-- Boolean in WHERE clauses
SELECT * FROM boolean_demo 
WHERE active IS TRUE;           -- Use IS TRUE, not just "active"
                                -- (NULL would be filtered by both TRUE and FALSE)

-- Boolean casting
SELECT 
    TRUE::INT,                   -- 1
    FALSE::INT,                  -- 0
    1::BOOLEAN,                  -- TRUE
    0::BOOLEAN,                  -- FALSE
    NULL::BOOLEAN;               -- NULL
```

### Binary Types
```sql
CREATE TABLE binary_demo (
    -- Raw binary data (1-4GB)
    data BYTEA,
    
    -- Large object (stored separately, up to 4TB)
    -- Use lo_* functions
    large_object_oid OID
);

-- BYTEA operations
INSERT INTO binary_demo (data) VALUES 
    (E'\\x48656C6C6F20576F726C64'),  -- Hex format: "Hello World"
    (E'\\000\\001\\002\\003');       -- Escape format: bytes 0,1,2,3

SELECT 
    data,
    LENGTH(data),
    GET_BYTE(data, 0),
    SET_BYTE(data, 0, 88),
    ENCODE(data, 'hex'),
    ENCODE(data, 'base64'),
    DECODE('SGVsbG8gV29ybGQ=', 'base64'),
    SUBSTRING(data FROM 1 FOR 5)
FROM binary_demo;

-- Large Objects (for files > 1MB)
SELECT lo_create(0);                        -- Create empty LO
SELECT lo_import('/path/to/file', oid);     -- Import file
SELECT lo_export(oid, '/path/to/output');   -- Export
SELECT lo_unlink(oid);                      -- Delete

-- Create table with LO reference
CREATE TABLE documents (
    id SERIAL PRIMARY KEY,
    name TEXT,
    file_data OID REFERENCES pg_largeobject_metadata(oid)
);
```

### UUID Type
```sql
-- Enable UUID extension (usually pre-enabled)
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE uuid_demo (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    v1_id UUID DEFAULT uuid_generate_v1(),           -- Time-based
    v1mc_id UUID DEFAULT uuid_generate_v1mc(),       -- Time-based, random MAC
    v4_id UUID DEFAULT gen_random_uuid(),            -- Random (PG 13+, built-in)
    name TEXT
);

-- UUID generation methods
SELECT 
    uuid_generate_v1(),         -- Time + MAC address
    uuid_generate_v1mc(),       -- Time + random MAC
    uuid_generate_v4(),         -- Random
    gen_random_uuid();          -- Random (built-in, preferred)

-- UUID operations
SELECT 
    id,
    id::TEXT AS uuid_string,
    SUBSTRING(id::TEXT FROM 1 FOR 8) AS first_part,
    (id = '550e8400-e29b-41d4-a716-446655440000'::UUID) AS is_equal
FROM uuid_demo;

-- UUID as B-tree index (note: random UUIDs cause index bloat)
-- Consider using UUID v7 or ULID for better index locality
```

### Network Address Types
```sql
CREATE TABLE network_demo (
    -- IPv4 or IPv6 host address (7 or 19 bytes)
    inet_addr INET,
    
    -- IPv4 or IPv6 network (7 or 19 bytes)
    cidr_addr CIDR,
    
    -- MAC address (6 bytes)
    mac_addr MACADDR,
    macaddr8_addr MACADDR8       -- 8-byte MAC (EUI-64)
);

INSERT INTO network_demo VALUES
    ('192.168.1.100', '192.168.1.0/24', '08:00:2b:01:02:03', NULL),
    ('2001:db8::1', '2001:db8::/32', '08-00-2B-01-02-03', '08:00:2B:FF:FE:01:02:03'),
    ('10.0.0.1/32', '10.0.0.0/8', NULL, NULL);

-- INET/CIDR operations
SELECT 
    inet_addr,
    host(inet_addr),                    -- Extract host
    masklen(inet_addr),                 -- Get prefix length
    network(inet_addr),                 -- Get network
    broadcast(inet_addr),               -- Get broadcast
    netmask(inet_addr),                 -- Get netmask
    inet_merge(inet_addr, inet_addr),   -- Merge networks
    inet_contained(cidr_addr, inet_addr),  -- Is host in network?
    inet_contains(cidr_addr, inet_addr),   -- Same, reversed args
    inet_same_family(inet_addr, cidr_addr), -- Same IP version?
    inet_family(inet_addr)              -- 4 or 6
FROM network_demo;

-- Network containment tests
SELECT * FROM network_demo 
WHERE inet_addr << '192.168.0.0/16'::CIDR;   -- Is contained by

SELECT * FROM network_demo 
WHERE cidr_addr >>= '192.168.1.100'::INET;   -- Contains

-- MACADDR operations
SELECT 
    mac_addr,
    macaddr8_addr,
    macaddr8_set7bit(macaddr8_addr)  -- Modified EUI-64
FROM network_demo;
```

### Bit String Types
```sql
CREATE TABLE bit_demo (
    -- Fixed length bit string
    flags BIT(8),
    
    -- Variable length bit string
    bit_data BIT VARYING(64)
);

INSERT INTO bit_demo VALUES
    (B'10101010', B'110011001100'),
    (B'11110000', B'1010101010101010');

-- Bit operations
SELECT 
    flags,
    bit_data,
    LENGTH(flags),
    LENGTH(bit_data),
    flags & B'11001100' AS bit_and,
    flags | B'11001100' AS bit_or,
    flags # B'11001100' AS bit_xor,
    ~flags AS bit_not,
    flags >> 2 AS shift_right,
    flags << 2 AS shift_left,
    GET_BIT(flags, 0),
    SET_BIT(flags, 0, 1)
FROM bit_demo;
```

### Array Types
```sql
CREATE TABLE array_demo (
    id SERIAL PRIMARY KEY,
    -- Array of integers
    numbers INTEGER[],
    -- Array with dimensions
    matrix INTEGER[][],
    -- Array of text
    tags TEXT[],
    -- Array of composite types
    coordinates POINT[]
);

-- Array literals
INSERT INTO array_demo (numbers, tags, coordinates) VALUES
    (ARRAY[1, 2, 3, 4, 5], ARRAY['postgres', 'database', 'sql'], ARRAY['(1,2)', '(3,4)']),
    ('{1,2,3,4,5}', '{a,b,c}', NULL),
    ('{{1,2},{3,4}}', NULL, NULL),  -- 2D array
    (NULL, ARRAY[]::TEXT[], NULL);  -- Empty array

-- Array operations
SELECT 
    numbers,
    numbers[1],                        -- First element (1-indexed!)
    numbers[1:3],                      -- Slice
    array_length(numbers, 1),          -- Length of first dimension
    array_dims(numbers),               -- Dimension info
    array_ndims(numbers),              -- Number of dimensions
    array_lower(numbers, 1),           -- Lower bound (usually 1)
    array_upper(numbers, 1),           -- Upper bound
    
    -- Modification
    numbers || 6,                      -- Append element
    0 || numbers,                      -- Prepend element
    numbers || ARRAY[6, 7],            -- Append array
    array_remove(numbers, 3),          -- Remove element
    array_replace(numbers, 2, 20),     -- Replace element
    array_prepend(0, numbers),         -- Prepend
    array_append(numbers, 6),          -- Append
    array_cat(numbers, ARRAY[6, 7]),   -- Concatenate
    
    -- Aggregation
    unnest(numbers) AS number          -- Expand to rows
FROM array_demo;

-- Array aggregation
SELECT 
    id,
    array_agg(number) AS collected
FROM (
    SELECT id, unnest(numbers) AS number
    FROM array_demo
    WHERE numbers IS NOT NULL
) sub
GROUP BY id;

-- Array contains/overlap
SELECT * FROM array_demo
WHERE numbers @> ARRAY[1, 2];           -- Contains all

SELECT * FROM array_demo
WHERE numbers && ARRAY[3, 4, 5];        -- Overlaps (any common)

SELECT * FROM array_demo
WHERE numbers <@ ARRAY[1, 2, 3, 4, 5, 6];  -- Is contained by

-- Array as indexed column (GIN index)
CREATE INDEX idx_array_demo_numbers ON array_demo USING GIN (numbers);

-- ANY and ALL operators
SELECT * FROM array_demo
WHERE 3 = ANY(numbers);                -- 3 is in array

SELECT * FROM array_demo
WHERE 3 > ALL(numbers);                -- 3 > every element

-- Multidimensional arrays
SELECT 
    matrix[1][1],                      -- First row, first col
    matrix[1:2][1:2]                   -- 2x2 submatrix
FROM array_demo
WHERE matrix IS NOT NULL;
```

### Composite Types
```sql
-- Define composite type
CREATE TYPE address_type AS (
    street TEXT,
    city TEXT,
    state CHAR(2),
    zip_code TEXT
);

CREATE TYPE money_type AS (
    amount NUMERIC(19, 2),
    currency CHAR(3)
);

CREATE TABLE composite_demo (
    id SERIAL PRIMARY KEY,
    name TEXT,
    address address_type,
    salary money_type,
    -- Array of composite
    previous_salaries money_type[]
);

-- Insert composite values
INSERT INTO composite_demo (name, address, salary, previous_salaries) VALUES
    ('John Doe', 
     ROW('123 Main St', 'New York', 'NY', '10001'),
     ROW(75000.00, 'USD'),
     ARRAY[ROW(70000.00, 'USD'), ROW(65000.00, 'USD')]),
     
    ('Jane Smith',
     '(456 Oak Ave, Los Angeles, CA, 90001)'::address_type,
     '(85000.00, USD)'::money_type,
     NULL);

-- Access composite fields
SELECT 
    name,
    (address).street,
    (address).city,
    (address).state,
    (salary).amount,
    (salary).currency,
    previous_salaries[1].amount AS prev_salary_1
FROM composite_demo;

-- Update composite fields
UPDATE composite_demo 
SET address.street = '789 Pine Rd'
WHERE id = 1;

-- Composite type in functions
CREATE OR REPLACE FUNCTION get_full_address(addr address_type)
RETURNS TEXT AS $$
BEGIN
    RETURN addr.street || ', ' || addr.city || ', ' || addr.state || ' ' || addr.zip_code;
END;
$$ LANGUAGE plpgsql;

SELECT id, name, get_full_address(address) FROM composite_demo;

-- Composite type constraints (need CHECK with table)
ALTER TABLE composite_demo ADD CONSTRAINT valid_currency
CHECK ((salary).currency IN ('USD', 'EUR', 'GBP'));
```

### Range Types
```sql
-- Built-in range types
CREATE TABLE range_demo (
    -- Integer ranges
    int_range INT4RANGE,
    
    -- Big integer ranges
    bigint_range INT8RANGE,
    
    -- Numeric ranges
    num_range NUMRANGE,
    
    -- Timestamp ranges
    ts_range TSRANGE,
    
    -- Timestamp with tz ranges
    tstz_range TSTZRANGE,
    
    -- Date ranges
    date_range DATERANGE
);

INSERT INTO range_demo VALUES
    ('[1, 10]', '[100, 200]', '(0.0, 1.0)', 
     '["2024-01-01", "2024-12-31"]', 
     '["2024-01-01 00:00:00+00", "2024-12-31 23:59:59+00")',
     '[2024-01-01, 2024-12-31]'),
     
    ('(1, 11)', '(100, 201)', '[0.0, 1.0]',
     '["2024-01-01", "2024-01-31")',
     NULL,
     NULL);

-- Range operations
SELECT 
    int_range,
    lower(int_range),                   -- Lower bound
    upper(int_range),                   -- Upper bound
    isempty(int_range),                 -- Is empty?
    lower_inc(int_range),               -- Lower inclusive?
    upper_inc(int_range),               -- Upper inclusive?
    lower_inf(int_range),               -- Lower infinite?
    upper_inf(int_range),               -- Upper infinite?
    
    -- Range operations
    int_range * int_range AS intersection,  -- Overlap
    int_range + int_range AS union,         -- Union
    int_range - int_range AS difference,    -- Difference
    
    -- Containment
    int_range @> 5,                     -- Contains element
    int_range @> '[3,7]'::INT4RANGE,    -- Contains range
    '[3,7]'::INT4RANGE <@ int_range,    -- Contained by
    int_range && '[5,15]'::INT4RANGE    -- Overlaps?
FROM range_demo;

-- Range aggregation
SELECT 
    unnest(array_agg(int_range)) AS range_val
FROM range_demo
WHERE int_range IS NOT NULL;

-- Custom range type
CREATE TYPE floatrange AS RANGE (
    subtype = float8,
    subtype_diff = float8mi
);

CREATE TABLE reservations (
    room_id INT,
    during TSRANGE,
    EXCLUDE USING gist (room_id WITH =, during WITH &&)  -- Prevent overlaps
);

INSERT INTO reservations VALUES
    (101, '[2024-01-01 14:00, 2024-01-03 10:00)'),
    (101, '[2024-01-03 14:00, 2024-01-05 10:00)');

-- This will fail (overlap)
-- INSERT INTO reservations VALUES
--     (101, '[2024-01-02 14:00, 2024-01-04 10:00)');
```

### Domain Types (Constrained Types)
```sql
-- Create custom types with constraints
CREATE DOMAIN email_address AS TEXT
CHECK (
    VALUE ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'
);

CREATE DOMAIN positive_integer AS INTEGER
CHECK (VALUE > 0);

CREATE DOMAIN percentage AS NUMERIC(5, 2)
CHECK (VALUE >= 0 AND VALUE <= 100);

CREATE DOMAIN us_phone AS TEXT
CHECK (
    VALUE ~ '^\+1?[2-9][0-9]{2}[2-9][0-9]{6}$' OR
    VALUE ~ '^\([2-9][0-9]{2}\) ?[2-9][0-9]{3}-[0-9]{4}$'
);

CREATE DOMAIN non_empty_text AS TEXT
CHECK (VALUE IS NOT NULL AND TRIM(VALUE) != '');

CREATE DOMAIN future_timestamp AS TIMESTAMPTZ
CHECK (VALUE > CURRENT_TIMESTAMP);

-- Use domains
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    email email_address NOT NULL,
    age positive_integer,
    discount percentage DEFAULT 0,
    phone us_phone,
    name non_empty_text,
    expires_at future_timestamp
);

-- Domain constraints are enforced
INSERT INTO users (email, age, discount, name, expires_at) VALUES
    ('test@example.com', 25, 15.50, 'John', NOW() + INTERVAL '30 days'),
    ('valid@email.org', 30, 100, 'Jane', NOW() + INTERVAL '1 year');

-- These will fail:
-- INSERT INTO users (email, age, discount, name) VALUES
--     ('invalid-email', 25, 15, 'Test', NOW() + INTERVAL '1 day');
--     ('test@email.com', -5, 15, 'Test', NOW() + INTERVAL '1 day');
--     ('test@email.com', 25, 150, 'Test', NOW() + INTERVAL '1 day');

-- View domain constraints
SELECT 
    t.typname AS domain_name,
    c.conname AS constraint_name,
    pg_get_constraintdef(c.oid) AS constraint_definition
FROM pg_type t
JOIN pg_namespace n ON t.typnamespace = n.oid
JOIN pg_constraint c ON c.contypid = t.oid
WHERE t.typtype = 'd'
ORDER BY t.typname;

-- Alter domain
ALTER DOMAIN email_address ADD CONSTRAINT valid_email
CHECK (VALUE ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$');

ALTER DOMAIN percentage DROP CONSTRAINT percentage_check;
ALTER DOMAIN percentage ADD CONSTRAINT percentage_check
CHECK (VALUE >= 0 AND VALUE <= 100);
```

### ENUM Types
```sql
-- Create ENUM type
CREATE TYPE order_status AS ENUM (
    'pending',
    'confirmed',
    'processing',
    'shipped',
    'delivered',
    'cancelled',
    'refunded'
);

CREATE TYPE user_role AS ENUM (
    'guest',
    'member',
    'premium',
    'admin',
    'super_admin'
);

-- Use ENUM
CREATE TABLE orders (
    id SERIAL PRIMARY KEY,
    status order_status NOT NULL DEFAULT 'pending',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

INSERT INTO orders (status) VALUES
    ('pending'),
    ('confirmed'),
    (NULL);  -- If nullable

-- ENUM operations
SELECT 
    status,
    status::TEXT,
    status::INTEGER AS sort_order,       -- Internal order
    status > 'processing',               -- Comparison
    status = 'pending'::order_status
FROM orders;

-- ENUM functions
SELECT enum_range(NULL::order_status);              -- All values
SELECT enum_first(NULL::order_status);              -- First value
SELECT enum_last(NULL::order_status);               -- Last value
SELECT enum_range(NULL::order_status, 'shipped');   -- From shipped to end
SELECT enum_range('processing', 'delivered'::order_status);  -- Range

-- Add new value (can't add in middle, only at end)
ALTER TYPE order_status ADD VALUE IF NOT EXISTS 'returned' AFTER 'delivered';

-- Rename value
ALTER TYPE order_status RENAME VALUE 'cancelled' TO 'canceled';

-- ENUM in queries
SELECT * FROM orders 
WHERE status IN ('pending', 'confirmed');

-- ENUM ordering is by definition order, not alphabetically
SELECT * FROM orders ORDER BY status;

-- ENUM type information
SELECT 
    t.typname,
    e.enumlabel,
    e.enumsortorder,
    e.enumtypid
FROM pg_type t
JOIN pg_enum e ON e.enumtypid = t.oid
WHERE t.typname = 'order_status'
ORDER BY e.enumsortorder;
```

### Type Casting & Conversion
```sql
-- Explicit casting syntaxes
SELECT 
    '123'::INTEGER,
    INTEGER '123',
    CAST('123' AS INTEGER),
    '123.45'::NUMERIC(10, 2),
    '2024-01-15'::DATE,
    'true'::BOOLEAN;

-- Implicit casting (when safe)
SELECT 
    1 + 2.0,                    -- INT -> NUMERIC
    'text' || 123,              -- INT -> TEXT
    TIMESTAMP '2024-01-15' + 1; -- INT -> INTERVAL

-- Conversion functions
SELECT 
    TO_NUMBER('1,234.56', '9,999.99'),
    TO_CHAR(1234.56, '9,999.99'),
    TO_CHAR(NOW(), 'YYYY-MM-DD HH24:MI:SS'),
    TO_TIMESTAMP('2024-01-15', 'YYYY-MM-DD'),
    TO_DATE('15-01-2024', 'DD-MM-YYYY');

-- Safe casting (returns NULL instead of error)
SELECT 
    'abc'::INTEGER,              -- ERROR
    'abc'::INTEGER::TEXT,        -- ERROR (still errors)
    NULLIF('abc', '')::INTEGER;  -- Still ERROR

-- Create safe cast function
CREATE OR REPLACE FUNCTION safe_to_int(text)
RETURNS INTEGER AS $$
BEGIN
    RETURN $1::INTEGER;
EXCEPTION WHEN invalid_text_representation THEN
    RETURN NULL;
END;
$$ LANGUAGE plpgsql;

SELECT safe_to_int('123');   -- 123
SELECT safe_to_int('abc');   -- NULL

-- Type equivalence checking
SELECT 
    pg_typeof(1),
    pg_typeof(1.0),
    pg_typeof('text'),
    pg_typeof(NOW()),
    pg_typeof(ARRAY[1,2,3]);
```

---

## 4. DDL - Schema Design

### Database Creation
```sql
-- Basic creation
CREATE DATABASE myapp;

-- With options
CREATE DATABASE myapp
    WITH 
    OWNER = postgres
    ENCODING = 'UTF8'
    LC_COLLATE = 'en_US.UTF-8'
    LC_CTYPE = 'en_US.UTF-8'
    TEMPLATE = template0
    CONNECTION LIMIT = 100
    IS_TEMPLATE = FALSE;

-- Clone existing database
CREATE DATABASE myapp_copy TEMPLATE myapp;

-- View databases
SELECT datname, datdba::regrole, encoding, datcollate, datctype 
FROM pg_database;

-- Connect to database
\c myapp

-- Drop database (no active connections allowed)
DROP DATABASE IF EXISTS myapp;

-- Force disconnect and drop
SELECT pg_terminate_backend(pid) 
FROM pg_stat_activity 
WHERE datname = 'myapp' AND pid <> pg_backend_pid();

DROP DATABASE myapp;
```

### Schema Management
```sql
-- Create schemas
CREATE SCHEMA app;
CREATE SCHEMA IF NOT EXISTS app;
CREATE SCHEMA audit AUTHORIZATION audit_user;

-- Set search path (like namespaces)
SET search_path TO app, public;

-- Permanent search path (per user/database)
ALTER DATABASE myapp SET search_path TO app, public;
ALTER ROLE myuser SET search_path TO app, public;

-- Create objects in schema
CREATE TABLE app.users (
    id SERIAL PRIMARY KEY,
    name TEXT
);

-- Qualified names
SELECT * FROM app.users;

-- Move object to different schema
ALTER TABLE public.users SET SCHEMA app;

-- Drop schema
DROP SCHEMA IF EXISTS app CASCADE;  -- CASCADE drops all objects

-- View schemas
SELECT 
    nspname AS schema_name,
    nspowner::regrole AS owner,
    nspacl AS permissions
FROM pg_namespace
ORDER BY nspname;
```

### Tables - Complete Reference

```sql
-- Basic table
CREATE TABLE users (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    username TEXT NOT NULL,
    email TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Comprehensive table with all features
CREATE TABLE orders (
    -- Column definitions
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    
    order_number TEXT NOT NULL,
    
    user_id BIGINT NOT NULL,
    
    status order_status NOT NULL DEFAULT 'pending',
    
    subtotal NUMERIC(12, 2) NOT NULL CHECK (subtotal >= 0),
    tax NUMERIC(12, 2) NOT NULL DEFAULT 0 CHECK (tax >= 0),
    shipping NUMERIC(12, 2) NOT NULL DEFAULT 0 CHECK (shipping >= 0),
    total NUMERIC(12, 2) GENERATED ALWAYS AS (subtotal + tax + shipping) STORED,
    
    shipping_address address_type,
    billing_address address_type,
    
    metadata JSONB DEFAULT '{}'::JSONB,
    
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    deleted_at TIMESTAMPTZ,
    
    -- Table constraints
    CONSTRAINT uq_orders_order_number UNIQUE (order_number),
    CONSTRAINT chk_orders_status_transition CHECK (
        -- Complex business logic in constraint
        CASE 
            WHEN status = 'shipped' THEN created_at < NOW() - INTERVAL '1 hour'
            ELSE TRUE
        END
    ),
    CONSTRAINT fk_orders_user 
        FOREIGN KEY (user_id) 
        REFERENCES users(id) 
        ON DELETE RESTRICT 
        ON UPDATE CASCADE
);

-- Generated columns
CREATE TABLE products (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    price NUMERIC(10, 2) NOT NULL,
    tax_rate NUMERIC(5, 4) NOT NULL DEFAULT 0.10,
    -- STORED: computed on write, takes space, can be indexed
    price_with_tax NUMERIC(12, 2) 
        GENERATED ALWAYS AS (price * (1 + tax_rate)) STORED,
    -- VIRTUAL: computed on read (PostgreSQL 17+)
    -- price_display TEXT 
    --     GENERATED ALWAYS AS ('$' || price) VIRTUAL
);

-- Temporary tables
CREATE TEMPORARY TABLE temp_import (
    id SERIAL,
    data TEXT
) ON COMMIT DROP;  -- OR ON COMMIT DELETE ROWS (default) or ON COMMIT PRESERVE ROWS

-- UNLOGGED tables (faster, lost on crash)
CREATE UNLOGGED TABLE session_data (
    session_id TEXT PRIMARY KEY,
    data JSONB,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- LIKE clause (copy structure)
CREATE TABLE orders_archive (LIKE orders INCLUDING ALL);

-- IF NOT EXISTS
CREATE TABLE IF NOT EXISTS settings (
    key TEXT PRIMARY KEY,
    value TEXT
);
```

### Constraints Deep Dive
```sql
-- NOT NULL
ALTER TABLE users ALTER COLUMN email SET NOT NULL;
ALTER TABLE users ALTER COLUMN email DROP NOT NULL;

-- UNIQUE
ALTER TABLE users ADD CONSTRAINT uq_users_email UNIQUE (email);
ALTER TABLE users ADD CONSTRAINT uq_users_username_email UNIQUE (username, email);

-- Check constraints
ALTER TABLE users ADD CONSTRAINT chk_users_email 
    CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$');

ALTER TABLE users ADD CONSTRAINT chk_users_age 
    CHECK (age IS NULL OR (age >= 0 AND age <= 150));

-- NO INHERIT check (not enforced on child tables)
ALTER TABLE users ADD CONSTRAINT chk_users_adult 
    CHECK (age >= 18) NO INHERIT;

-- PRIMARY KEY
ALTER TABLE users ADD PRIMARY KEY (id);
-- Composite primary key
CREATE TABLE order_items (
    order_id BIGINT NOT NULL,
    line_number INT NOT NULL,
    product_id BIGINT NOT NULL,
    quantity INT NOT NULL,
    PRIMARY KEY (order_id, line_number)
);

-- FOREIGN KEY
ALTER TABLE orders 
ADD CONSTRAINT fk_orders_user 
FOREIGN KEY (user_id) REFERENCES users(id);

-- FK with actions
ALTER TABLE order_items
ADD CONSTRAINT fk_order_items_order
FOREIGN KEY (order_id) REFERENCES orders(id)
ON DELETE CASCADE           -- Delete items when order deleted
ON UPDATE CASCADE;          -- Update items when order PK updated

-- Other FK actions:
-- ON DELETE/UPDATE SET NULL (column must be nullable)
-- ON DELETE/UPDATE SET DEFAULT (column must have default)
-- ON DELETE/UPDATE RESTRICT (prevent - default)
-- ON DELETE/UPDATE NO ACTION (defer to end of transaction)

-- DEFERRABLE constraints (check at commit time)
ALTER TABLE orders
ADD CONSTRAINT fk_orders_user_deferred
FOREIGN KEY (user_id) REFERENCES users(id)
DEFERRABLE INITIALLY DEFERRED;  -- Or INITIALLY IMMEDIATE

-- Now this works:
BEGIN;
DELETE FROM users WHERE id = 1;  -- No error yet
-- ... do other things
INSERT INTO users (id, username, email) VALUES (1, 'test', 'test@test.com');
COMMIT;  -- Constraint checked here

-- View constraints
SELECT 
    conname AS constraint_name,
    contype AS constraint_type,
    conrelid::regclass AS table_name,
    conkey AS columns,
    confrelid::regclass AS foreign_table,
    confkey AS foreign_columns,
    pg_get_constraintdef(oid) AS definition,
    condeferrable,
    condeferred
FROM pg_constraint
WHERE conrelid = 'orders'::regclass
ORDER BY conname;

-- Constraint validation (for adding to existing data)
ALTER TABLE orders 
ADD CONSTRAINT chk_orders_total_positive 
CHECK (total >= 0) NOT VALID;  -- Add without checking existing data

-- Later, validate during low-traffic period
ALTER TABLE orders VALIDATE CONSTRAINT chk_orders_total_positive;
```

### Table Alterations
```sql
-- Add column
ALTER TABLE users ADD COLUMN phone TEXT;
ALTER TABLE users ADD COLUMN age INTEGER DEFAULT NULL;

-- Add column with NOT NULL (need default or populate first)
ALTER TABLE users ADD COLUMN status TEXT DEFAULT 'active' NOT NULL;

-- Drop column
ALTER TABLE users DROP COLUMN phone;
ALTER TABLE users DROP COLUMN IF EXISTS phone CASCADE;

-- Rename column
ALTER TABLE users RENAME COLUMN username TO login_name;

-- Change column type
ALTER TABLE users ALTER COLUMN age TYPE INTEGER USING age::INTEGER;
ALTER TABLE users ALTER COLUMN age TYPE SMALLINT USING age::SMALLINT;

-- Change column default
ALTER TABLE users ALTER COLUMN status SET DEFAULT 'active';
ALTER TABLE users ALTER COLUMN status DROP DEFAULT;

-- Change column NOT NULL
ALTER TABLE users ALTER COLUMN email SET NOT NULL;
ALTER TABLE users ALTER COLUMN email DROP NOT NULL;

-- Rename table
ALTER TABLE users RENAME TO app_users;

-- Change table schema
ALTER TABLE users SET SCHEMA app;

-- Set table properties
ALTER TABLE users SET (fillfactor = 90);
ALTER TABLE users SET (autovacuum_enabled = true);
ALTER TABLE users RESET (fillfactor);

-- Add table comment
COMMENT ON TABLE users IS 'Application users';
COMMENT ON COLUMN users.email IS 'User email address (unique)';
COMMENT ON CONSTRAINT uq_users_email ON users IS 'Ensures email uniqueness';

-- Drop table
DROP TABLE users;
DROP TABLE IF EXISTS users CASCADE;
DROP TABLE users CASCADE;  -- Drop dependent objects too
```

### Inheritance (Table Inheritance)
```sql
-- Parent table
CREATE TABLE entities (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Child tables
CREATE TABLE users (
    username TEXT NOT NULL,
    email TEXT NOT NULL
) INHERITS (entities);

CREATE TABLE companies (
    name TEXT NOT NULL,
    tax_id TEXT
) INHERITS (entities);

-- Insert goes to specific table
INSERT INTO users (username, email) VALUES ('john', 'john@test.com');
INSERT INTO companies (name, tax_id) VALUES ('Acme', '12345');

-- Query parent only gets children too
SELECT * FROM entities;  -- Returns from users AND companies

-- Query only parent (no children)
SELECT * FROM ONLY entities;

-- Query only specific child
SELECT * FROM users;

-- Add constraint to child
ALTER TABLE users ADD CONSTRAINT uq_users_email UNIQUE (email);

-- Inheritance caveats:
-- 1. Unique/Primary constraints only apply to each table, not across inheritance
-- 2. Foreign keys don't cascade through inheritance
-- 3. CHECK constraints are inherited unless NO INHERIT
-- 4. Indexes are not inherited
-- 5. Not true OOP - consider composition instead

-- Modern alternative: Use composition with polymorphic associations
CREATE TABLE base_entities (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    entity_type TEXT NOT NULL CHECK (entity_type IN ('user', 'company')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE users_composed (
    entity_id BIGINT PRIMARY KEY REFERENCES base_entities(id) ON DELETE CASCADE,
    username TEXT NOT NULL,
    email TEXT NOT NULL
);

CREATE TABLE companies_composed (
    entity_id BIGINT PRIMARY KEY REFERENCES base_entities(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    tax_id TEXT
);
```

### Partitioning
```sql
-- Range Partitioning (by date range)
CREATE TABLE orders (
    id BIGINT NOT NULL,
    order_date DATE NOT NULL,
    customer_id BIGINT NOT NULL,
    total NUMERIC(12, 2) NOT NULL,
    status TEXT NOT NULL,
    PRIMARY KEY (id, order_date)  -- Must include partition key
) PARTITION BY RANGE (order_date);

-- Create partitions
CREATE TABLE orders_2024_q1 PARTITION OF orders
    FOR VALUES FROM ('2024-01-01') TO ('2024-04-01');
    
CREATE TABLE orders_2024_q2 PARTITION OF orders
    FOR VALUES FROM ('2024-04-01') TO ('2024-07-01');
    
CREATE TABLE orders_2024_q3 PARTITION OF orders
    FOR VALUES FROM ('2024-07-01') TO ('2024-10-01');
    
CREATE TABLE orders_2024_q4 PARTITION OF orders
    FOR VALUES FROM ('2024-10-01') TO ('2025-01-01');

-- Default partition (catches unmatched values)
CREATE TABLE orders_default PARTITION OF orders DEFAULT;

-- List Partitioning (by discrete values)
CREATE TABLE customers (
    id BIGINT NOT NULL,
    region TEXT NOT NULL,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    PRIMARY KEY (id, region)
) PARTITION BY LIST (region);

CREATE TABLE customers_na PARTITION OF customers
    FOR VALUES IN ('US', 'CA', 'MX');
    
CREATE TABLE customers_eu PARTITION OF customers
    FOR VALUES IN ('UK', 'DE', 'FR', 'IT', 'ES');
    
CREATE TABLE customers_apac PARTITION OF customers
    FOR VALUES IN ('JP', 'CN', 'IN', 'AU');

CREATE TABLE customers_other PARTITION OF customers DEFAULT;

-- Hash Partitioning (for even distribution)
CREATE TABLE events (
    id BIGINT NOT NULL,
    event_type TEXT NOT NULL,
    event_data JSONB,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    PRIMARY KEY (id, event_type)
) PARTITION BY HASH (event_type);

CREATE TABLE events_p0 PARTITION OF events FOR VALUES WITH (MODULUS 4, REMAINDER 0);
CREATE TABLE events_p1 PARTITION OF events FOR VALUES WITH (MODULUS 4, REMAINDER 1);
CREATE TABLE events_p2 PARTITION OF events FOR VALUES WITH (MODULUS 4, REMAINDER 2);
CREATE TABLE events_p3 PARTITION OF events FOR VALUES WITH (MODULUS 4, REMAINDER 3);

-- Multi-level Partitioning
CREATE TABLE log_entries (
    id BIGINT NOT NULL,
    log_date DATE NOT NULL,
    level TEXT NOT NULL,
    message TEXT,
    PRIMARY KEY (id, log_date, level)
) PARTITION BY RANGE (log_date);

CREATE TABLE log_entries_2024 PARTITION OF log_entries
    FOR VALUES FROM ('2024-01-01') TO ('2025-01-01')
    PARTITION BY LIST (level);

CREATE TABLE log_entries_2024_error PARTITION OF log_entries_2024
    FOR VALUES IN ('ERROR', 'FATAL');
    
CREATE TABLE log_entries_2024_warning PARTITION OF log_entries_2024
    FOR VALUES IN ('WARNING');
    
CREATE TABLE log_entries_2024_info PARTITION OF log_entries_2024
    FOR VALUES IN ('INFO', 'DEBUG', 'TRACE');

-- Partition-specific features
CREATE TABLE orders_2024_q1_archived PARTITION OF orders
    FOR VALUES FROM ('2024-01-01') TO ('2024-04-01')
    WITH (fillfactor = 100);  -- No space for updates

-- Detach partition (for archiving)
ALTER TABLE orders DETACH PARTITION orders_2024_q1;

-- Attach partition back
ALTER TABLE orders ATTACH PARTITION orders_2024_q1
    FOR VALUES FROM ('2024-01-01') TO ('2024-04-01');

-- Verify data before attaching
ALTER TABLE orders ATTACH PARTITION orders_2024_q1
    FOR VALUES FROM ('2024-01-01') TO ('2024-04-01')
    WITH (VALIDATION);  -- Default, scans data

-- Skip validation if you're sure
ALTER TABLE orders ATTACH PARTITION orders_2024_q1
    FOR VALUES FROM ('2024-01-01') TO ('2024-04-01')
    WITH (NO VALIDATION);

-- Partition management
-- View partitions
SELECT 
    inhparent::regclass AS parent_table,
    inhrelid::regclass AS partition_name,
    pg_size_pretty(pg_relation_size(inhrelid::regclass)) AS size
FROM pg_inherits
WHERE inhparent = 'orders'::regclass
ORDER BY partition_name;

-- Automated partition creation function
CREATE OR REPLACE FUNCTION create_monthly_partitions(
    table_name TEXT,
    start_date DATE,
    end_date DATE
) RETURNS VOID AS $$
DECLARE
    current_date DATE := start_date;
    partition_name TEXT;
    next_month DATE;
BEGIN
    WHILE current_date < end_date LOOP
        next_month := current_date + INTERVAL '1 month';
        partition_name := table_name || '_' || TO_CHAR(current_date, 'YYYY_MM');
        
        EXECUTE format(
            'CREATE TABLE IF NOT EXISTS %I PARTITION OF %I 
             FOR VALUES FROM (%L) TO (%L)',
            partition_name, table_name, current_date, next_month
        );
        
        current_date := next_month;
    END LOOP;
END;
$$ LANGUAGE plpgsql;

-- Usage
SELECT create_monthly_partitions('orders', '2025-01-01', '2026-01-01');
```

### Sequences
```sql
-- Create sequence
CREATE SEQUENCE order_number_seq
    START WITH 1000
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 20;

-- Use sequence
SELECT nextval('order_number_seq');   -- Get next value
SELECT currval('order_number_seq');   -- Current value (after nextval in session)
SELECT lastval();                     -- Last value from any sequence in session
SELECT setval('order_number_seq', 5000);  -- Set value (next is 5001)
SELECT setval('order_number_seq', 5000, false);  -- Set, next is 5000

-- Column default with sequence
ALTER TABLE orders ALTER COLUMN order_number 
SET DEFAULT 'ORD-' || TO_CHAR(nextval('order_number_seq'), 'FM000000');

-- Sequence owned by column (auto-drop)
CREATE SEQUENCE user_id_seq OWNED BY users.id;

-- Alter sequence
ALTER SEQUENCE order_number_seq 
    RESTART WITH 10000
    INCREMENT BY 1
    CACHE 50
    OWNED BY NONE;

-- View sequences
SELECT * FROM order_number_seq;

-- Sequence information
SELECT 
    sequencename,
    last_value,
    start_value,
    increment_by,
    max_value,
    min_value,
    cache_value,
    is_cycled,
    is_called
FROM pg_sequences;
```

---

## 5. DML - Data Manipulation

### INSERT Variations
```sql
-- Basic INSERT
INSERT INTO users (username, email, created_at) 
VALUES ('john_doe', 'john@example.com', NOW());

-- Multiple rows (single statement - faster)
INSERT INTO users (username, email) VALUES
    ('user1', 'user1@example.com'),
    ('user2', 'user2@example.com'),
    ('user3', 'user3@example.com');

-- INSERT from SELECT
INSERT INTO users_archive (username, email, created_at)
SELECT username, email, created_at
FROM users
WHERE created_at < NOW() - INTERVAL '1 year';

-- INSERT with DEFAULT values
INSERT INTO users (username, email) 
VALUES ('auto_user', 'auto@example.com');  -- Uses defaults for other columns

INSERT INTO users DEFAULT VALUES;  -- All defaults

-- INSERT ... ON CONFLICT (Upsert)
INSERT INTO users (username, email) 
VALUES ('john_doe', 'new_email@example.com')
ON CONFLICT (username) 
DO NOTHING;

INSERT INTO users (username, email, updated_at) 
VALUES ('john_doe', 'new_email@example.com', NOW())
ON CONFLICT (username) 
DO UPDATE SET 
    email = EXCLUDED.email,
    updated_at = EXCLUDED.updated_at;

-- Conditional upsert
INSERT INTO users (username, email) 
VALUES ('john_doe', 'new_email@example.com')
ON CONFLICT (username) 
DO UPDATE SET 
    email = EXCLUDED.email
WHERE users.email != EXCLUDED.email;  -- Only update if different

INSERT INTO users (username, email) 
VALUES ('john_doe', 'new_email@example.com')
ON CONFLICT (username) 
DO UPDATE SET 
    email = EXCLUDED.email
RETURNING id, username, 
    (xmax = 0) AS was_inserted;  -- xmax=0 means insert, not update

-- INSERT with CTE
WITH new_users AS (
    SELECT 
        unnest(ARRAY['user_a', 'user_b', 'user_c']) AS username,
        unnest(ARRAY['a@test.com', 'b@test.com', 'c@test.com']) AS email
)
INSERT INTO users (username, email)
SELECT username, email FROM new_users
RETURNING id, username;

-- INSERT with OVERRIDING (for IDENTITY columns)
INSERT INTO users (id, username, email) 
OVERRIDING SYSTEM VALUE  -- Bypass IDENTITY generation
VALUES (999, 'manual_id', 'manual@test.com');

INSERT INTO users (id, username, email) 
OVERRIDING USER VALUE   -- Use IDENTITY even if value provided
VALUES (999, 'auto_id', 'auto@test.com');
```

### UPDATE Variations
```sql
-- Basic UPDATE
UPDATE users 
SET email = 'new_email@example.com',
    updated_at = NOW()
WHERE id = 1;

-- UPDATE with FROM (join update)
UPDATE orders o
SET status = 'shipped',
    shipped_at = NOW()
FROM shipments s
WHERE o.id = s.order_id
  AND s.carrier = 'FedEx';

-- UPDATE with subquery
UPDATE users
SET total_orders = subquery.order_count
FROM (
    SELECT user_id, COUNT(*) AS order_count
    FROM orders
    GROUP BY user_id
) subquery
WHERE users.id = subquery.user_id;

-- UPDATE with CASE
UPDATE products
SET price = CASE
    WHEN category = 'Electronics' THEN price * 0.9
    WHEN category = 'Clothing' THEN price * 0.85
    ELSE price
END,
    updated_at = NOW()
WHERE category IN ('Electronics', 'Clothing');

-- UPDATE with RETURNING
UPDATE users
SET last_login = NOW()
WHERE id = 1
RETURNING id, username, last_login;

-- UPDATE with CTE
WITH updated AS (
    UPDATE orders
    SET status = 'cancelled'
    WHERE status = 'pending'
      AND created_at < NOW() - INTERVAL '7 days'
    RETURNING id, user_id, total
)
UPDATE users
SET balance = balance + u.total
FROM updated u
WHERE users.id = u.user_id;

-- UPDATE skipping locked rows (for concurrent updates)
UPDATE orders
SET status = 'processing'
WHERE id IN (
    SELECT id FROM orders 
    WHERE status = 'pending'
    FOR UPDATE SKIP LOCKED
    LIMIT 100
)
RETURNING id;

-- UPDATE only changed values (reduce WAL writes)
UPDATE users
SET email = CASE WHEN email != 'new@test.com' THEN 'new@test.com' ELSE email END,
    username = CASE WHEN username != 'new_name' THEN 'new_name' ELSE username END
WHERE id = 1;
```

### DELETE Variations
```sql
-- Basic DELETE
DELETE FROM users WHERE id = 1;

-- DELETE with RETURNING
DELETE FROM users
WHERE last_login < NOW() - INTERVAL '1 year'
RETURNING id, username;

-- DELETE with USING (join delete)
DELETE FROM order_items
USING orders
WHERE order_items.order_id = orders.id
  AND orders.status = 'cancelled';

-- DELETE with subquery
DELETE FROM users
WHERE id IN (
    SELECT user_id 
    FROM user_sessions 
    WHERE last_activity < NOW() - INTERVAL '30 days'
);

-- DELETE with CTE
WITH deleted_orders AS (
    DELETE FROM orders
    WHERE status = 'cancelled'
      AND updated_at < NOW() - INTERVAL '30 days'
    RETURNING id, user_id
)
DELETE FROM order_items
WHERE order_id IN (SELECT id FROM deleted_orders);

-- Truncate (fast, non-transactional)
TRUNCATE TABLE temp_data;
TRUNCATE TABLE temp_data RESTART IDENTITY;  -- Reset sequences
TRUNCATE TABLE temp_data CASCADE;           -- Truncate dependent tables
TRUNCATE TABLE temp_data, temp_data2;       -- Multiple tables

-- Soft delete pattern
UPDATE users SET deleted_at = NOW() WHERE id = 1;

-- Query excluding soft-deleted
SELECT * FROM users WHERE deleted_at IS NULL;
```

### MERGE (PostgreSQL 15+)
```sql
-- MERGE combines INSERT, UPDATE, DELETE
MERGE INTO inventory target
USING (
    SELECT 
        product_id,
        quantity_change,
        operation
    FROM incoming_updates
) source
ON target.product_id = source.product_id
WHEN MATCHED AND source.operation = 'ADD' THEN
    UPDATE SET quantity = target.quantity + source.quantity_change
WHEN MATCHED AND source.operation = 'REMOVE' THEN
    UPDATE SET quantity = target.quantity - source.quantity_change
WHEN MATCHED AND target.quantity <= 0 THEN
    DELETE
WHEN NOT MATCHED AND source.operation = 'ADD' THEN
    INSERT (product_id, quantity)
    VALUES (source.product_id, source.quantity_change)
WHEN NOT MATCHED THEN
    DO NOTHING;

-- MERGE with RETURNING
MERGE INTO users target
USING new_users source
ON target.email = source.email
WHEN MATCHED THEN
    UPDATE SET last_name = source.last_name, updated_at = NOW()
WHEN NOT MATCHED THEN
    INSERT (first_name, last_name, email)
    VALUES (source.first_name, source.last_name, source.email)
RETURNING merge_action(), target.id, target.email;
-- merge_action() returns: 'INSERT', 'UPDATE', or 'DELETE'
```

### Data Import/Export
```sql
-- COPY FROM (import)
COPY users FROM '/path/to/users.csv' 
WITH (FORMAT CSV, HEADER true, DELIMITER ',');

COPY users FROM '/path/to/users.tsv'
WITH (FORMAT tab, HEADER true);

COPY users FROM '/path/to/users.csv'
WITH (
    FORMAT CSV,
    HEADER true,
    DELIMITER ',',
    QUOTE '"',
    ESCAPE '\',
    NULL '',
    FORCE_NOT_NULL (email),      -- Never treat as NULL
    FORCE_NULL (phone),          -- Treat empty as NULL
    ENCODING 'UTF8'
);

-- COPY TO (export)
COPY users TO '/path/to/users_export.csv'
WITH (FORMAT CSV, HEADER true);

COPY (SELECT * FROM users WHERE created_at > '2024-01-01') 
TO '/path/to/recent_users.csv'
WITH (FORMAT CSV, HEADER true);

-- Programmatic COPY (from psql)
\copy users FROM '/path/to/users.csv' CSV HEADER
\copy users TO '/path/to/users.csv' CSV HEADER

-- Binary format (faster, not portable)
COPY users FROM '/path/to/users.bin' WITH (FORMAT binary);
COPY users TO '/path/to/users.bin' WITH (FORMAT binary);

-- Import from STDIN
COPY users (username, email) FROM STDIN WITH (FORMAT CSV);
john_doe,john@example.com
jane_doe,jane@example.com
\.

-- Export to STDOUT
COPY (SELECT * FROM users LIMIT 10) TO STDOUT WITH (FORMAT CSV);
```

---

## 6. Advanced Queries

### SELECT Statement Anatomy
```sql
-- Complete SELECT syntax
SELECT 
    [DISTINCT | DISTINCT ON (column1, ...)]
    expression [AS alias],
    window_function() OVER (partition_clause order_clause frame_clause),
    ...
FROM 
    table_name [table_alias]
    [JOIN table_name ON condition]*
[WHERE 
    condition
    [AND | OR condition]*
]
[GROUP BY 
    grouping_column,
    ROLLUP(column, ...),
    CUBE(column, ...),
    GROUPING SETS((col1), (col2), ())
]
[HAVING 
    aggregate_condition
]
[WINDOW 
    window_name AS (window_specification),
    ...
]
[UNION | INTERSECT | EXCEPT [ALL] select_statement]
[ORDER BY 
    sort_expression [ASC | DESC] [NULLS {FIRST | LAST}],
    ...
]
[LIMIT {count | ALL}]
[OFFSET start [ROWS | ROW]]
[FETCH {FIRST | NEXT} count {ROWS | ROW} ONLY]
[FOR {UPDATE | NO KEY UPDATE | SHARE | KEY SHARE} 
    [OF table_name] [NOWAIT | SKIP LOCKED]
    [OF table_name] ...]
```

### DISTINCT Variations
```sql
-- Basic DISTINCT
SELECT DISTINCT category FROM products;

-- DISTINCT ON (first row per group)
SELECT DISTINCT ON (category)
    category,
    name,
    price
FROM products
ORDER BY category, price DESC;  -- Must order by DISTINCT ON column first

-- Distinct with NULLs (NULLs are considered equal)
SELECT DISTINCT nullable_col FROM table;

-- Count distinct
SELECT COUNT(DISTINCT user_id) FROM orders;
SELECT COUNT(*) FILTER (WHERE status = 'active') AS active_count FROM users;
```

### Filtering Deep Dive
```sql
-- Comparison operators
SELECT * FROM products WHERE price > 100;
SELECT * FROM products WHERE price >= 100;
SELECT * FROM products WHERE price <> 0;
SELECT * FROM products WHERE price != 0;  -- Same as <>

-- Pattern matching
-- LIKE (case-sensitive, % = any chars, _ = single char)
SELECT * FROM users WHERE username LIKE 'john%';
SELECT * FROM users WHERE username LIKE '%_doe';
SELECT * FROM users WHERE username NOT LIKE 'admin%';

-- ILIKE (case-insensitive)
SELECT * FROM users WHERE email ILIKE '%@example.com';

-- SIMILAR TO (POSIX regex-like)
SELECT * FROM users WHERE username SIMILAR TO '(john|jane)_\w+';

-- Regular expressions (most powerful)
SELECT * FROM users WHERE username ~ '^[a-z]+\d+$';         -- Matches regex
SELECT * FROM users WHERE username ~* '^[A-Z]+';            -- Case-insensitive
SELECT * FROM users WHERE username !~ '^[0-9]';             -- Does not match
SELECT * FROM users WHERE username !~* 'admin';             -- Case-insensitive not match

-- Common regex patterns
WHERE email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'
WHERE phone ~ '^\+?1?[2-9][0-9]{2}[2-9][0-9]{6}$'
WHERE zipcode ~ '^\d{5}(-\d{4})?$'
WHERE ip_address ~ '^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$'

-- Range operators (for ranges)
SELECT * FROM reservations 
WHERE during && '[2024-01-01, 2024-01-31]'::tsrange;  -- Overlaps

SELECT * FROM products 
WHERE price_range @> 50;  -- Contains

-- Array operators
SELECT * FROM users WHERE tags @> ARRAY['admin'];      -- Contains all
SELECT * FROM users WHERE tags && ARRAY['admin', 'user'];  -- Overlaps

-- IS operators
SELECT * FROM users WHERE email IS NULL;
SELECT * FROM users WHERE email IS NOT NULL;
SELECT * FROM users WHERE email IS DISTINCT FROM 'test@test.com';  -- NULL-safe
SELECT * FROM users WHERE email IS NOT DISTINCT FROM 'test@test.com';

-- BETWEEN (inclusive)
SELECT * FROM products WHERE price BETWEEN 10 AND 100;
SELECT * FROM orders WHERE created_at BETWEEN 
    '2024-01-01' AND '2024-12-31';

-- IN
SELECT * FROM users WHERE status IN ('active', 'pending', 'verified');
SELECT * FROM users WHERE id IN (SELECT user_id FROM admins);

-- NOT IN (beware of NULLs!)
-- If subquery returns any NULL, NOT IN returns no rows
SELECT * FROM users WHERE id NOT IN (SELECT user_id FROM blocked_users);
-- Safer alternative:
SELECT * FROM users WHERE NOT EXISTS (
    SELECT 1 FROM blocked_users WHERE blocked_users.user_id = users.id
);

-- ANY (equivalent to IN for lists)
SELECT * FROM users WHERE id = ANY(ARRAY[1, 2, 3, 4, 5]);
SELECT * FROM users WHERE id = ANY('{1,2,3,4,5}'::INT[]);

-- ALL (all must satisfy)
SELECT * FROM products WHERE price > ALL(ARRAY[10, 20, 30]);

-- EXISTS / NOT EXISTS
SELECT * FROM users u 
WHERE EXISTS (
    SELECT 1 FROM orders o WHERE o.user_id = u.id AND o.total > 1000
);

-- Row comparison
SELECT * FROM users WHERE (username, email) = ('john', 'john@test.com');
SELECT * FROM users WHERE (username, email) IN (
    ('john', 'john@test.com'),
    ('jane', 'jane@test.com')
);

-- Composite type comparison
SELECT * FROM users 
WHERE address = ROW('123 Main St', 'New York', 'NY', '10001')::address_type;
```

### Conditional Expressions
```sql
-- CASE expression
SELECT 
    name,
    CASE 
        WHEN score >= 90 THEN 'A'
        WHEN score >= 80 THEN 'B'
        WHEN score >= 70 THEN 'C'
        WHEN score >= 60 THEN 'D'
        ELSE 'F'
    END AS grade,
    
    -- Searched CASE (more flexible)
    CASE 
        WHEN status = 'active' AND last_login > NOW() - INTERVAL '7 days' THEN 'Active Recent'
        WHEN status = 'active' THEN 'Active Stale'
        WHEN status = 'inactive' THEN 'Inactive'
        ELSE 'Unknown'
    END AS user_state

FROM students;

-- Simple CASE (equals comparison only)
SELECT 
    category,
    CASE category
        WHEN 'Electronics' THEN 'Tech'
        WHEN 'Clothing' THEN 'Apparel'
        WHEN 'Books' THEN 'Literature'
        ELSE 'Other'
    END AS category_group
FROM products;

-- COALESCE (first non-null)
SELECT 
    COALESCE(nickname, first_name, 'Anonymous') AS display_name,
    COALESCE(phone, mobile, 'N/A') AS contact_number
FROM users;

-- NULLIF (returns NULL if equal)
SELECT 
    NULLIF(status, 'deleted') AS safe_status,  -- NULL if deleted
    quantity - NULLIF(reserved, 0) AS available  -- Avoid division by zero pattern
FROM inventory;

-- GREATEST / LEAST
SELECT 
    GREATEST(price, msrp, 0) AS effective_price,
    LEAST(created_at, updated_at) AS first_modified
FROM products;

-- COALESCE with aggregates
SELECT 
    user_id,
    COALESCE(SUM(amount), 0) AS total_spent,  -- NULL -> 0
    COUNT(*) FILTER (WHERE status = 'completed') AS completed_orders,
    AVG(amount) FILTER (WHERE amount > 100) AS avg_large_order
FROM orders
GROUP BY user_id;

-- Conditional aggregation
SELECT 
    DATE_TRUNC('month', created_at) AS month,
    COUNT(*) AS total_orders,
    COUNT(*) FILTER (WHERE status = 'completed') AS completed,
    COUNT(*) FILTER (WHERE status = 'cancelled') AS cancelled,
    SUM(total) FILTER (WHERE status = 'completed') AS revenue,
    AVG(total) FILTER (WHERE status = 'completed') AS avg_order
FROM orders
GROUP BY DATE_TRUNC('month', created_at)
ORDER BY month;
```

### Subqueries
```sql
-- Scalar subquery (returns single value)
SELECT 
    name,
    (SELECT COUNT(*) FROM orders WHERE user_id = users.id) AS order_count
FROM users;

-- In WHERE clause
SELECT * FROM products
WHERE price > (SELECT AVG(price) FROM products);

-- Correlated subquery (executes for each row)
SELECT u.*,
    (SELECT COUNT(*) FROM orders o WHERE o.user_id = u.id) AS order_count,
    (SELECT SUM(total) FROM orders o WHERE o.user_id = u.id) AS total_spent
FROM users u;

-- EXISTS with correlated subquery
SELECT u.*
FROM users u
WHERE EXISTS (
    SELECT 1 FROM orders o 
    WHERE o.user_id = u.id 
    AND o.total > 1000
);

-- NOT EXISTS
SELECT u.*
FROM users u
WHERE NOT EXISTS (
    SELECT 1 FROM orders o WHERE o.user_id = u.id
);

-- IN with subquery
SELECT * FROM users
WHERE id IN (SELECT DISTINCT user_id FROM orders WHERE total > 1000);

-- ANY with subquery
SELECT * FROM products
WHERE category = ANY(SELECT category FROM featured_categories);

-- Derived table (subquery in FROM)
SELECT 
    category,
    product_count,
    avg_price,
    CASE WHEN avg_price > 100 THEN 'Premium' ELSE 'Budget' END AS tier
FROM (
    SELECT 
        category,
        COUNT(*) AS product_count,
        AVG(price) AS avg_price
    FROM products
    GROUP BY category
) category_stats
WHERE product_count > 10;

-- LATERAL subquery (can reference previous tables)
SELECT 
    u.username,
    o.order_number,
    oi.product_name
FROM users u
CROSS JOIN LATERAL (
    SELECT id, order_number, total
    FROM orders
    WHERE user_id = u.id
    ORDER BY created_at DESC
    LIMIT 3
) o
CROSS JOIN LATERAL (
    SELECT p.name AS product_name
    FROM order_items oi
    JOIN products p ON p.id = oi.product_id
    WHERE oi.order_id = o.id
    LIMIT 1
) oi;

-- LATERAL with function
SELECT 
    u.username,
    unnest(u.tags) AS tag
FROM users u
WHERE u.tags IS NOT NULL;

-- Subquery in HAVING
SELECT category, COUNT(*) AS product_count
FROM products
GROUP BY category
HAVING COUNT(*) > (SELECT AVG(product_count) FROM (
    SELECT COUNT(*) AS product_count
    FROM products
    GROUP BY category
) sub);
```

---

## 7. Joins Mastery

### Join Types Overview
```
┌─────────────────────────────────────────────────────────────────────┐
│                        JOIN TYPES                                    │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  INNER JOIN          LEFT JOIN           RIGHT JOIN                  │
│  ┌─────┐            ┌─────┐             ┌─────┐                     │
│  │  A  │            │ A   │             │   A │                     │
│  │ ╔═══╗│            │ ╔═══╗│             │╔═══ ║│                    │
│  │ ║ B ║│            │ ║ B ║│             │║ B  ║│                    │
│  │ ╚═══╝│            │ ╚═══╝│             │╚═══ ╝│                    │
│  │     │            │ C   │             │   C │                     │
│  └─────┘            └─────┘             └─────┘                     │
│                                                                      │
│  FULL OUTER JOIN      CROSS JOIN          SELF JOIN                  │
│  ┌─────┐            ┌─────┐             ┌─────┐                     │
│  │ A   │            │A B A│             │ ╔═══╗│                    │
│  │ ╔═══╗│            │C D C│             │ ║ ↔ ║│                    │
│  │ ║ B ║│            │E F E│             │ ╚═══╝│                    │
│  │ ╚═══╝│            └─────┘             └─────┘                     │
│  │   C │                                                         │
│  └─────┘                                                         │
└─────────────────────────────────────────────────────────────────────┘
```

### Inner Join
```sql
-- Basic INNER JOIN
SELECT 
    o.id AS order_id,
    o.order_number,
    u.username,
    o.total
FROM orders o
INNER JOIN users u ON o.user_id = u.id;

-- Multiple joins
SELECT 
    o.order_number,
    u.username,
    p.name AS product_name,
    oi.quantity,
    oi.price
FROM orders o
JOIN users u ON o.user_id = u.id
JOIN order_items oi ON oi.order_id = o.id
JOIN products p ON oi.product_id = p.id;

-- Join with multiple conditions
SELECT *
FROM orders o
JOIN users u ON o.user_id = u.id AND u.status = 'active'
JOIN order_items oi ON oi.order_id = o.id AND oi.quantity > 0;

-- Join with OR conditions (can be slow)
SELECT *
FROM orders o
JOIN users u ON o.user_id = u.id OR o.email = u.email;
```

### Left Join
```sql
-- LEFT JOIN (all from left, matching from right)
SELECT 
    u.username,
    COUNT(o.id) AS order_count,    -- COUNT(col) ignores NULL
    SUM(o.total) AS total_spent
FROM users u
LEFT JOIN orders o ON o.user_id = u.id
GROUP BY u.username;

-- LEFT JOIN with NULL check (find unmatched)
SELECT u.*
FROM users u
LEFT JOIN orders o ON o.user_id = u.id
WHERE o.id IS NULL;  -- No matching orders

-- Multiple LEFT JOINs
SELECT 
    u.username,
    p.name AS primary_product,
    c.name AS category_name,
    s.name AS supplier_name
FROM users u
LEFT JOIN orders o ON o.user_id = u.id
LEFT JOIN order_items oi ON oi.order_id = o.id
LEFT JOIN products p ON p.id = oi.product_id
LEFT JOIN categories c ON c.id = p.category_id
LEFT JOIN suppliers s ON s.id = p.supplier_id;
```

### Right Join
```sql
-- RIGHT JOIN (all from right, matching from left)
-- Less common, can be rewritten as LEFT JOIN

SELECT 
    o.order_number,
    u.username
FROM orders o
RIGHT JOIN users u ON o.user_id = u.id;

-- Equivalent to:
SELECT 
    o.order_number,
    u.username
FROM users u
LEFT JOIN orders o ON o.user_id = u.id;
```

### Full Outer Join
```sql
-- FULL OUTER JOIN (all from both tables)
SELECT 
    COALESCE(u.username, 'Unknown User') AS username,
    COALESCE(o.order_number, 'No Orders') AS order_number
FROM users u
FULL OUTER JOIN orders o ON o.user_id = u.id;

-- Find differences between tables
SELECT 
    u.id,
    u.username,
    u.email,
    CASE 
        WHEN o.id IS NULL THEN 'Missing in orders'
        ELSE 'Matched'
    END AS status
FROM users u
FULL OUTER JOIN orders o ON o.user_id = u.id
WHERE u.id IS NULL OR o.id IS NULL;
```

### Cross Join
```sql
-- CROSS JOIN (Cartesian product)
SELECT 
    c.name AS color,
    s.name AS size
FROM colors c
CROSS JOIN sizes s;

-- Implicit cross join (comma syntax - avoid)
SELECT c.name, s.name FROM colors c, sizes s;

-- CROSS JOIN LATERAL (useful with set-returning functions)
SELECT 
    u.username,
    g.date AS generate_date
FROM users u
CROSS JOIN LATERAL generate_series(
    u.created_at::DATE,
    u.created_at::DATE + INTERVAL '30 days',
    INTERVAL '1 day'
) AS g(date);
```

### Self Join
```sql
-- Hierarchical data with self join
CREATE TABLE employees (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    manager_id INTEGER REFERENCES employees(id),
    department TEXT
);

-- Employee with manager
SELECT 
    e.name AS employee,
    m.name AS manager
FROM employees e
LEFT JOIN employees m ON e.manager_id = m.id;

-- Org chart with levels
WITH RECURSIVE org_chart AS (
    -- Base case: top-level managers
    SELECT 
        id,
        name,
        manager_id,
        1 AS level,
        ARRAY[name] AS path
    FROM employees
    WHERE manager_id IS NULL
    
    UNION ALL
    
    -- Recursive case: employees under managers
    SELECT 
        e.id,
        e.name,
        e.manager_id,
        oc.level + 1,
        oc.path || e.name
    FROM employees e
    JOIN org_chart oc ON e.manager_id = oc.id
)
SELECT 
    REPEAT('  ', level - 1) || name AS org_tree,
    level,
    array_to_string(path, ' → ') AS reporting_path
FROM org_chart
ORDER BY path;
```

### Advanced Join Patterns
```sql
-- Join with derived table
SELECT 
    u.username,
    order_stats.order_count,
    order_stats.total_spent
FROM users u
JOIN (
    SELECT 
        user_id,
        COUNT(*) AS order_count,
        SUM(total) AS total_spent
    FROM orders
    GROUP BY user_id
    HAVING COUNT(*) > 5
) order_stats ON order_stats.user_id = u.id;

-- Join with CTE
WITH user_order_stats AS (
    SELECT 
        user_id,
        COUNT(*) AS order_count,
        SUM(total) AS total_spent
    FROM orders
    GROUP BY user_id
),
high_value_users AS (
    SELECT * FROM user_order_stats WHERE total_spent > 1000
)
SELECT 
    u.username,
    h.order_count,
    h.total_spent
FROM users u
JOIN high_value_users h ON h.user_id = u.id;

-- Conditional join
SELECT 
    o.order_number,
    CASE 
        WHEN o.shipping_method = 'pickup' THEN l.name
        ELSE a.city || ', ' || a.state
    END AS delivery_location
FROM orders o
LEFT JOIN locations l ON o.location_id = l.id AND o.shipping_method = 'pickup'
LEFT JOIN addresses a ON o.address_id = a.id AND o.shipping_method != 'pickup';

-- Multiple matches per row (one-to-many explosion)
SELECT 
    u.username,
    t.tag
FROM users u
CROSS JOIN LATERAL unnest(u.tags) AS t(tag)
WHERE u.tags IS NOT NULL;

-- Anti-join pattern (NOT EXISTS is usually faster than NOT IN)
SELECT u.*
FROM users u
WHERE NOT EXISTS (
    SELECT 1 FROM orders o WHERE o.user_id = u.id
);

-- Semi-join pattern (EXISTS is usually faster than IN)
SELECT u.*
FROM users u
WHERE EXISTS (
    SELECT 1 FROM orders o 
    WHERE o.user_id = u.id AND o.total > 1000
);

-- Join with window function result
WITH ranked_orders AS (
    SELECT 
        *,
        ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY created_at DESC) AS rn
    FROM orders
)
SELECT 
    u.username,
    ro.order_number,
    ro.total
FROM users u
JOIN ranked_orders ro ON ro.user_id = u.id AND ro.rn = 1;
```

### Join Performance Considerations
```sql
-- Analyze join performance
EXPLAIN (ANALYZE, BUFFERS)
SELECT * FROM orders o JOIN users u ON o.user_id = u.id;

-- Ensure join columns are indexed
CREATE INDEX idx_orders_user_id ON orders(user_id);

-- Join order matters (PostgreSQL usually optimizes, but not always)
-- Put smaller table first for hash joins
-- Put filtered table first

-- Use appropriate join type hints (rarely needed)
SET enable_hashjoin = off;   -- Disable hash join
SET enable_mergejoin = off;  -- Disable merge join
SET enable_nestloop = off;   -- Disable nested loop join

-- Join column types must match for index usage
-- BAD: orders.user_id INT JOIN users.id BIGINT
-- GOOD: orders.user_id BIGINT JOIN users.id BIGINT

-- Join with row limit
SELECT *
FROM large_table l
JOIN medium_table m ON m.id = l.fk_id
WHERE l.status = 'active'
LIMIT 100;
```

---

## 8. Window Functions

### Window Function Syntax
```sql
window_function() OVER (
    [PARTITION BY partition_expression, ...]
    [ORDER BY sort_expression [ASC | DESC] [NULLS {FIRST | LAST}], ...]
    [frame_clause]
)

-- Frame clauses:
-- ROWS BETWEEN start AND end
-- RANGE BETWEEN start AND end
-- GROUPS BETWEEN start AND end

-- Frame bounds:
-- UNBOUNDED PRECEDING
-- n PRECEDING
-- CURRENT ROW
-- n FOLLOWING
-- UNBOUNDED FOLLOWING
```

### Aggregate Window Functions
```sql
-- Running totals
SELECT 
    order_date,
    daily_total,
    SUM(daily_total) OVER (
        ORDER BY order_date
        ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
    ) AS running_total
FROM daily_sales;

-- Partitioned running totals
SELECT 
    user_id,
    order_date,
    order_total,
    SUM(order_total) OVER (
        PARTITION BY user_id
        ORDER BY order_date
        ROWS UNBOUNDED PRECEDING
    ) AS user_running_total
FROM orders;

-- Moving averages
SELECT 
    date,
    value,
    AVG(value) OVER (
        ORDER BY date
        ROWS BETWEEN 6 PRECEDING AND CURRENT ROW  -- 7-day moving avg
    ) AS ma_7day,
    AVG(value) OVER (
        ORDER BY date
        ROWS BETWEEN 29 PRECEDING AND CURRENT ROW  -- 30-day moving avg
    ) AS ma_30day
FROM daily_metrics;

-- Percentage of total
SELECT 
    category,
    sales,
    sales * 100.0 / SUM(sales) OVER () AS pct_of_total,
    sales * 100.0 / SUM(sales) OVER (PARTITION BY region) AS pct_of_region
FROM product_sales;

-- First and last values in partition
SELECT 
    user_id,
    order_date,
    order_total,
    FIRST_VALUE(order_total) OVER (
        PARTITION BY user_id ORDER BY order_date
        ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING
    ) AS first_order_total,
    LAST_VALUE(order_total) OVER (
        PARTITION BY user_id ORDER BY order_date
        ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING
    ) AS last_order_total
FROM orders;

-- Nth value
SELECT 
    product_id,
    date,
    price,
    NTH_VALUE(price, 3) OVER (
        PARTITION BY product_id ORDER BY date
        ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING
    ) AS third_price
FROM price_history;

-- Lag and Lead
SELECT 
    date,
    revenue,
    LAG(revenue, 1) OVER (ORDER BY date) AS prev_day_revenue,
    LAG(revenue, 7) OVER (ORDER BY date) AS prev_week_revenue,
    LEAD(revenue, 1) OVER (ORDER BY date) AS next_day_revenue,
    revenue - LAG(revenue, 1) OVER (ORDER BY date) AS day_over_day_change,
    (revenue - LAG(revenue, 1) OVER (ORDER BY date)) * 100.0 / 
        LAG(revenue, 1) OVER (ORDER BY date) AS pct_change
FROM daily_revenue;

-- Lag with default and ignore nulls
SELECT 
    date,
    value,
    LAG(value IGNORE NULLS) OVER (ORDER BY date) AS prev_non_null,
    LEAD(value IGNORE NULLS, 1, 0) OVER (ORDER BY date) AS next_or_zero
FROM measurements;

-- Difference from average
SELECT 
    employee_id,
    department,
    salary,
    salary - AVG(salary) OVER (PARTITION BY department) AS diff_from_avg,
    salary / AVG(salary) OVER (PARTITION BY department) AS ratio_to_avg
FROM employees;

-- Rank with aggregate
SELECT 
    category,
    product_name,
    sales,
    RANK() OVER (PARTITION BY category ORDER BY sales DESC) AS rank_in_category,
    sales * 100.0 / SUM(sales) OVER (PARTITION BY category) AS pct_of_category,
    sales * 100.0 / SUM(sales) OVER () AS pct_total
FROM product_sales
ORDER BY category, sales DESC;
```

### Ranking Functions
```sql
-- RANK: Same rank, gaps after ties (1,2,2,4)
-- DENSE_RANK: Same rank, no gaps (1,2,2,3)
-- ROW_NUMBER: Unique number (1,2,3,4)
-- PERCENT_RANK: 0 to 1, relative rank
-- CUME_DIST: Cumulative distribution

SELECT 
    name,
    department,
    salary,
    ROW_NUMBER() OVER (PARTITION BY department ORDER BY salary DESC) AS row_num,
    RANK() OVER (PARTITION BY department ORDER BY salary DESC) AS rank,
    DENSE_RANK() OVER (PARTITION BY department ORDER BY salary DESC) AS dense_rank,
    PERCENT_RANK() OVER (PARTITION BY department ORDER BY salary DESC) AS pct_rank,
    CUME_DIST() OVER (PARTITION BY department ORDER BY salary DESC) AS cume_dist,
    NTILE(4) OVER (PARTITION BY department ORDER BY salary DESC) AS quartile
FROM employees;

-- Top N per category
WITH ranked AS (
    SELECT 
        *,
        ROW_NUMBER() OVER (PARTITION BY category ORDER BY sales DESC) AS rn
    FROM product_sales
)
SELECT * FROM ranked WHERE rn <= 10;  -- Top 10 per category

-- Dense rank for unique rankings without gaps
SELECT 
    score,
    DENSE_RANK() OVER (ORDER BY score DESC) AS rank,
    COUNT(*) FILTER (WHERE score >= s.score) AS rank_alt
FROM scores s
GROUP BY score
ORDER BY score DESC;
```

### Value Functions
```sql
-- FIRST_VALUE, LAST_VALUE, NTH_VALUE
SELECT 
    date,
    symbol,
    price,
    FIRST_VALUE(price) OVER (
        PARTITION BY symbol 
        ORDER BY date
        ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING
    ) AS first_price,
    LAST_VALUE(price) OVER (
        PARTITION BY symbol 
        ORDER BY date
        ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING
    ) AS last_price,
    NTH_VALUE(price, 3) OVER (
        PARTITION BY symbol 
        ORDER BY date
        ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING
    ) AS third_price
FROM stock_prices;

-- Important: LAST_VALUE default frame is UNBOUNDED PRECEDING TO CURRENT ROW
-- You usually want UNBOUNDED PRECEDING TO UNBOUNDED FOLLOWING
```

### Frame Specifications
```sql
-- ROWS: Physical offset
SELECT 
    date,
    value,
    SUM(value) OVER (
        ORDER BY date
        ROWS BETWEEN 2 PRECEDING AND 2 FOLLOWING
    ) AS sum_5_rows
FROM data;

-- RANGE: Logical offset (based on ORDER BY value)
SELECT 
    price,
    SUM(quantity) OVER (
        ORDER BY price
        RANGE BETWEEN 10 PRECEDING AND 10 FOLLOWING
    ) AS sum_within_10_dollars
FROM trades;

-- GROUPS: Groups with same ORDER BY value count as one
SELECT 
    score,
    COUNT(*) OVER (
        ORDER BY score
        GROUPS BETWEEN 1 PRECEDING AND 1 FOLLOWING
    ) AS count_with_ties
FROM test_scores;

-- EXCLUDE clause (PostgreSQL 11+)
SELECT 
    date,
    value,
    AVG(value) OVER (
        ORDER BY date
        ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
        EXCLUDE CURRENT ROW  -- Exclude current row from calculation
    ) AS avg_before,
    AVG(value) OVER (
        ORDER BY date
        ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
        EXCLUDE TIES  -- Exclude rows with same ORDER BY value
    ) AS avg_before_distinct,
    AVG(value) OVER (
        ORDER BY date
        ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
        EXCLUDE GROUP  -- Exclude current row and all its ties
    ) AS avg_before_group,
    AVG(value) OVER (
        ORDER BY date
        ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
        EXCLUDE NO OTHERS  -- Default, include everything
    ) AS avg_all
FROM data;
```

### Named Windows
```sql
SELECT 
    department,
    employee,
    salary,
    SUM(salary) OVER w_dept AS dept_total,
    AVG(salary) OVER w_dept AS dept_avg,
    RANK() OVER w_dept_salary AS salary_rank,
    LAG(salary) OVER w_emp_date AS prev_salary
FROM employees
WINDOW 
    w_dept AS (PARTITION BY department),
    w_dept_salary AS (PARTITION BY department ORDER BY salary DESC),
    w_emp_date AS (PARTITION BY department ORDER BY hire_date);
```

### Advanced Window Patterns
```sql
-- Gaps and islands problem
-- Find consecutive sequences
WITH numbered AS (
    SELECT 
        user_id,
        login_date,
        login_date - (ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY login_date))::INT AS grp
    FROM user_logins
)
SELECT 
    user_id,
    MIN(login_date) AS streak_start,
    MAX(login_date) AS streak_end,
    COUNT(*) AS streak_length
FROM numbered
GROUP BY user_id, grp
HAVING COUNT(*) >= 3  -- Streaks of 3+ days
ORDER BY user_id, streak_start;

-- Time since previous event
SELECT 
    event_type,
    event_time,
    event_time - LAG(event_time) OVER (
        PARTITION BY event_type ORDER BY event_time
    ) AS time_since_prev,
    EXTRACT(EPOCH FROM (
        event_time - LAG(event_time) OVER (PARTITION BY event_type ORDER BY event_time)
    )) / 60 AS minutes_since_prev
FROM events;

-- Cumulative distinct count
SELECT 
    date,
    user_id,
    COUNT(DISTINCT user_id) OVER (
        ORDER BY date
        ROWS UNBOUNDED PRECEDING
    ) AS cumulative_users
FROM logins;

-- Percentage change with handling for first row
SELECT 
    date,
    value,
    CASE 
        WHEN LAG(value) OVER (ORDER BY date) IS NULL THEN NULL
        ELSE (value - LAG(value) OVER (ORDER BY date)) * 100.0 / 
             LAG(value) OVER (ORDER BY date)
    END AS pct_change
FROM metrics;

-- Remove duplicates keeping first
WITH ranked AS (
    SELECT 
        *,
        ROW_NUMBER() OVER (
            PARTITION BY email 
            ORDER BY created_at
        ) AS rn
    FROM users
)
DELETE FROM users
WHERE id IN (SELECT id FROM ranked WHERE rn > 1);
```

---

## 9. CTEs & Recursive Queries

### Common Table Expressions (CTEs)
```sql
-- Basic CTE (readable alternative to subquery)
WITH active_users AS (
    SELECT id, username, email
    FROM users
    WHERE status = 'active'
      AND last_login > NOW() - INTERVAL '30 days'
)
SELECT 
    au.username,
    COUNT(o.id) AS order_count,
    SUM(o.total) AS total_spent
FROM active_users au
JOIN orders o ON o.user_id = au.id
GROUP BY au.username
ORDER BY total_spent DESC;

-- Multiple CTEs
WITH 
active_users AS (
    SELECT id, username
    FROM users
    WHERE status = 'active'
),
user_orders AS (
    SELECT 
        user_id,
        COUNT(*) AS order_count,
        SUM(total) AS total_spent
    FROM orders
    GROUP BY user_id
),
high_value_users AS (
    SELECT 
        au.username,
        COALESCE(uo.order_count, 0) AS order_count,
        COALESCE(uo.total_spent, 0) AS total_spent
    FROM active_users au
    LEFT JOIN user_orders uo ON uo.user_id = au.id
    WHERE COALESCE(uo.total_spent, 0) > 1000
)
SELECT * FROM high_value_users ORDER BY total_spent DESC;

-- CTE with INSERT
WITH new_data AS (
    SELECT 
        unnest(ARRAY['user1', 'user2', 'user3']) AS username,
        unnest(ARRAY['e1@t.com', 'e2@t.com', 'e3@t.com']) AS email
)
INSERT INTO users (username, email)
SELECT username, email FROM new_data
RETURNING id, username;

-- CTE with UPDATE
WITH users_to_update AS (
    SELECT id
    FROM users
    WHERE last_login < NOW() - INTERVAL '1 year'
      AND status = 'active'
    FOR UPDATE SKIP LOCKED
)
UPDATE users
SET status = 'inactive'
WHERE id IN (SELECT id FROM users_to_update)
RETURNING id, username;

-- CTE with DELETE
WITH orders_to_delete AS (
    SELECT id
    FROM orders
    WHERE status = 'cancelled'
      AND updated_at < NOW() - INTERVAL '30 days'
)
DELETE FROM order_items
WHERE order_id IN (SELECT id FROM orders_to_delete);

-- Materialized CTE hint (PostgreSQL 12+)
-- By default, CTEs may be inlined (not materialized)
WITH active_users AS MATERIALIZED (  -- Force materialization
    SELECT * FROM users WHERE status = 'active'
)
SELECT * FROM active_users;

WITH active_users AS NOT MATERIALIZED (  -- Allow inlining (default)
    SELECT * FROM users WHERE status = 'active'
)
SELECT * FROM active_users JOIN orders ON orders.user_id = active_users.id;
```

### Recursive CTEs
```sql
-- Basic recursive CTE structure
WITH RECURSIVE cte_name AS (
    -- Base case (non-recursive)
    SELECT ...
    
    UNION ALL
    
    -- Recursive case (references cte_name)
    SELECT ...
    FROM cte_name
    WHERE ...  -- Termination condition
)
SELECT * FROM cte_name;

-- Hierarchical data (org chart)
WITH RECURSIVE org_tree AS (
    -- Base: top-level employees
    SELECT 
        id,
        name,
        manager_id,
        1 AS level,
        ARRAY[id] AS id_path,
        ARRAY[name] AS name_path
    FROM employees
    WHERE manager_id IS NULL
    
    UNION ALL
    
    -- Recursive: employees under managers
    SELECT 
        e.id,
        e.name,
        e.manager_id,
        ot.level + 1,
        ot.id_path || e.id,
        ot.name_path || e.name
    FROM employees e
    JOIN org_tree ot ON e.manager_id = ot.id
)
SELECT 
    REPEAT('    ', level - 1) || name AS tree,
    level,
    array_to_string(name_path, ' > ') AS path
FROM org_tree
ORDER BY id_path;

-- Graph traversal (bill of materials)
WITH RECURSIVE bom AS (
    -- Base: top-level assemblies
    SELECT 
        assembly_id AS parent_id,
        component_id AS child_id,
        quantity,
        1 AS depth,
        ARRAY[assembly_id, component_id] AS path
    FROM bill_of_materials
    WHERE assembly_id = 'FINISHED_PRODUCT'
    
    UNION ALL
    
    -- Recursive: components that are themselves assemblies
    SELECT 
        bom.child_id AS parent_id,
        b.component_id AS child_id,
        bom.quantity * b.quantity AS total_quantity,
        bom.depth + 1,
        bom.path || b.component_id
    FROM bom
    JOIN bill_of_materials b ON b.assembly_id = bom.child_id
    WHERE NOT b.component_id = ANY(bom.path)  -- Prevent cycles
      AND bom.depth < 10  -- Max depth
)
SELECT 
    parent_id,
    child_id,
    SUM(total_quantity) AS total_needed
FROM bom
GROUP BY parent_id, child_id
ORDER BY parent_id, child_id;

-- Date series generation
WITH RECURSIVE dates AS (
    SELECT DATE '2024-01-01' AS date
    
    UNION ALL
    
    SELECT date + 1
    FROM dates
    WHERE date < '2024-12-31'
)
SELECT 
    d.date,
    COALESCE(SUM(o.total), 0) AS daily_total
FROM dates d
LEFT JOIN orders o ON o.created_at::DATE = d.date
GROUP BY d.date
ORDER BY d.date;

-- Fibonacci sequence
WITH RECURSIVE fibonacci(n, a, b) AS (
    SELECT 1, 0, 1  -- n=1, fib(0)=0, fib(1)=1
    
    UNION ALL
    
    SELECT n + 1, b, a + b
    FROM fibonacci
    WHERE n < 20
)
SELECT n, a AS fib_number
FROM fibonacci;

-- String/token splitting (recursive)
WITH RECURSIVE split AS (
    SELECT 
        'apple,banana,cherry,date,elderberry' AS input,
        ''::TEXT AS prev,
        POSITION(',' IN 'apple,banana,cherry,date,elderberry') AS pos,
        1 AS idx
    
    UNION ALL
    
    SELECT 
        SUBSTRING(input FROM pos + 1),
        SUBSTRING(input FROM 1 FOR pos - 1) AS token,
        POSITION(',' IN SUBSTRING(input FROM pos + 1)),
        idx + 1
    FROM split
    WHERE pos > 0
)
SELECT prev AS token FROM split WHERE prev != ''
UNION ALL
SELECT input FROM split WHERE POSITION(',' IN input) = 0 AND input != '';

-- Permutations
WITH RECURSIVE perms AS (
    SELECT 
        ARRAY['A', 'B', 'C'] AS items,
        ARRAY[]::TEXT[] AS perm,
        0 AS depth
    
    UNION ALL
    
    SELECT 
        items,
        perm || items[i],
        depth + 1
    FROM perms, generate_subscripts(items, 1) AS i
    WHERE depth < array_length(items, 1)
      AND NOT items[i] = ANY(perm)
)
SELECT perm
FROM perms
WHERE depth = array_length(items, 1);

-- Tree aggregation (sum up the hierarchy)
WITH RECURSIVE dept_tree AS (
    -- Base: leaf departments
    SELECT 
        id,
        parent_id,
        name,
        budget,
        budget AS total_budget,
        id AS root_id
    FROM departments
    WHERE id NOT IN (SELECT DISTINCT parent_id FROM departments WHERE parent_id IS NOT NULL)
    
    UNION ALL
    
    -- Recursive: parent departments
    SELECT 
        d.id,
        d.parent_id,
        d.name,
        d.budget,
        d.budget + dt.total_budget,
        COALESCE(dt.root_id, d.id)
    FROM departments d
    JOIN dept_tree dt ON dt.parent_id = d.id
)
SELECT 
    id,
    name,
    budget,
    total_budget
FROM dept_tree
WHERE parent_id IS NULL;  -- Top-level departments
```

### Advanced CTE Patterns
```sql
-- Dijkstra's algorithm (shortest path)
WITH RECURSIVE shortest_path AS (
    -- Base: start node
    SELECT 
        'A' AS node,
        0 AS cost,
        ARRAY['A'] AS path,
        FALSE AS visited
    
    UNION ALL
    
    -- Recursive: expand to neighbors
    SELECT 
        e.target,
        sp.cost + e.cost,
        sp.path || e.target,
        TRUE
    FROM shortest_path sp
    JOIN edges e ON e.source = sp.node
    WHERE NOT e.target = ANY(sp.path)  -- No cycles
      AND sp.cost + e.cost < 1000      -- Max cost limit
)
SELECT path, cost
FROM shortest_path
WHERE node = 'Z'  -- Destination
ORDER BY cost
LIMIT 1;

-- Topological sort
WITH RECURSIVE toposort AS (
    -- Base: nodes with no incoming edges
    SELECT 
        node,
        ARRAY[node] AS sorted,
        ARRAY[node] AS visited
    FROM nodes
    WHERE node NOT IN (SELECT target FROM edges)
    
    UNION ALL
    
    -- Recursive: add nodes whose dependencies are satisfied
    SELECT 
        n.node,
        ts.sorted || n.node,
        ts.visited || n.node
    FROM toposort ts
    JOIN nodes n ON TRUE
    WHERE n.node NOT IN (SELECT unnest(ts.visited))
      AND NOT EXISTS (
          SELECT 1 FROM edges e 
          WHERE e.target = n.node 
          AND e.source NOT IN (SELECT unnest(ts.visited))
      )
)
SELECT sorted FROM toposort
WHERE array_length(sorted, 1) = (SELECT COUNT(*) FROM nodes)
ORDER BY array_length(sorted, 1) DESC
LIMIT 1;
```

---

## 10. Indexing Strategies

### Index Types Overview
```
┌─────────────────────────────────────────────────────────────────────┐
│                        INDEX TYPES                                   │
├─────────────────────────────────────────────────────────────────────┤
│ B-Tree    │ Default, =, <, >, <=, >=, BETWEEN, IN, LIKE prefix     │
│ Hash      │ = only (rarely used)                                    │
│ GiST      │ Geometric, full-text, ranges                            │
│ GIN       │ Arrays, JSONB, full-text                                 │
│ BRIN      │ Large tables with natural ordering                       │
│ SP-GiST   │ Non-balanced data (trees, KD-trees)                     │
│ Bloom     │ Multiple columns with AND conditions                     │
└─────────────────────────────────────────────────────────────────────┘
```

### B-Tree Index (Default)
```sql
-- Basic index
CREATE INDEX idx_users_email ON users(email);

-- Unique index
CREATE UNIQUE INDEX idx_users_username ON users(username);

-- Composite index
CREATE INDEX idx_orders_user_date ON orders(user_id, created_at);

-- Index with conditions (partial index)
CREATE INDEX idx_orders_active ON orders(user_id) 
WHERE status NOT IN ('cancelled', 'deleted');

-- Index with expression
CREATE INDEX idx_users_lower_email ON users(LOWER(email));

-- Index with INCLUDE (covering index)
CREATE INDEX idx_orders_user_date_include 
ON orders(user_id, created_at) 
INCLUDE (total, status);

-- Concurrent index creation (no table lock)
CREATE INDEX CONCURRENTLY idx_users_email ON users(email);

-- Index with storage parameters
CREATE INDEX idx_orders_created ON orders(created_at)
WITH (fillfactor = 90);

-- Partial unique index (conditional uniqueness)
CREATE UNIQUE INDEX idx_active_usernames ON users(username)
WHERE deleted_at IS NULL;

-- View index details
SELECT 
    indexname,
    tablename,
    indexdef
FROM pg_indexes
WHERE tablename = 'users';

-- Detailed index info
SELECT 
    i.relname AS index_name,
    t.relname AS table_name,
    a.attname AS column_name,
    am.amname AS index_type,
    ix.indisunique AS is_unique,
    ix.indisprimary AS is_primary,
    pg_get_indexdef(ix.indexrelid) AS index_definition
FROM pg_index ix
JOIN pg_class i ON i.oid = ix.indexrelid
JOIN pg_class t ON t.oid = ix.indrelid
JOIN pg_am am ON am.oid = i.relam
JOIN pg_attribute a ON a.attrelid = t.oid AND a.attnum = ANY(ix.indkey)
WHERE t.relname = 'orders'
ORDER BY i.relname;

-- Index size
SELECT 
    pg_size_pretty(pg_relation_size('idx_users_email')) AS index_size,
    pg_size_pretty(pg_total_relation_size('users')) AS table_size,
    ROUND(
        100.0 * pg_relation_size('idx_users_email') / 
        pg_total_relation_size('users'), 2
    ) AS index_to_table_ratio
FROM (
    SELECT 'idx_users_email' AS idx_users_email, 'users' AS users
) sub;

-- Index usage statistics
SELECT 
    schemaname,
    tablename,
    indexname,
    idx_tup_read,
    idx_tup_fetch,
    idx_scan
FROM pg_stat_user_indexes
ORDER BY idx_scan DESC;
```

### B-Tree Index Usage Patterns
```sql
-- Index works for: =, <, >, <=, >=, BETWEEN, IN, LIKE 'prefix%', IS NULL, IS NOT NULL
SELECT * FROM users WHERE email = 'test@test.com';           -- Uses index
SELECT * FROM users WHERE email > 'm@test.com';              -- Uses index
SELECT * FROM users WHERE email BETWEEN 'a@test.com' AND 'm@test.com';  -- Uses index
SELECT * FROM users WHERE email IN ('a@t.com', 'b@t.com');   -- Uses index
SELECT * FROM users WHERE email LIKE 'john%';                -- Uses index
SELECT * FROM users WHERE email LIKE '%@test.com';           -- Does NOT use index
SELECT * FROM users WHERE email IS NULL;                     -- Uses index

-- Composite index column order matters
-- Index: (user_id, created_at)
WHERE user_id = 1                                    -- Uses index (first column)
WHERE user_id = 1 AND created_at > '2024-01-01'      -- Uses index (both columns)
WHERE created_at > '2024-01-01'                      -- Does NOT use index (second column only)
WHERE user_id IN (1, 2, 3) AND created_at > '2024-01-01'  -- Uses index

-- Sort avoidance
-- Index: (user_id, created_at DESC)
SELECT * FROM orders WHERE user_id = 1 ORDER BY created_at DESC;  -- Uses index, no sort

-- Covering index (INCLUDE)
-- Index: (user_id, created_at) INCLUDE (total, status)
SELECT user_id, created_at, total, status 
FROM orders WHERE user_id = 1;  -- Index-only scan (no heap access)
```

### Hash Index
```sql
-- Hash index: Only for = operator
CREATE INDEX idx_users_id_hash ON users USING HASH (id);

-- Use case: Exact lookups where you don't need range queries
-- Usually B-Tree is better because it handles = and ranges

-- Compare:
-- Hash: O(1) for = only, not WAL-logged before PG 10 (unsafe for replication)
-- B-Tree: O(log n) for =, <, >, etc., fully WAL-logged

-- Generally avoid Hash indexes; use B-Tree instead
```

### GIN Index (Generalized Inverted Index)
```sql
-- Best for: Arrays, JSONB, Full-text search
-- Contains all values pointing to rows

-- GIN on arrays
CREATE INDEX idx_users_tags ON users USING GIN (tags);

-- Queries that use GIN
SELECT * FROM users WHERE tags @> ARRAY['admin'];        -- Contains
SELECT * FROM users WHERE tags && ARRAY['admin', 'user']; -- Overlaps
SELECT * FROM users WHERE tags @> '{}';                    -- Non-empty

-- GIN on JSONB
CREATE TABLE products (
    id SERIAL PRIMARY KEY,
    attributes JSONB
);

CREATE INDEX idx_products_attributes ON products USING GIN (attributes);

-- Queries that use GIN on JSONB
SELECT * FROM products WHERE attributes @> '{"color": "red"}';
SELECT * FROM products WHERE attributes ? 'price';
SELECT * FROM products WHERE attributes ?| ARRAY['price', 'color'];
SELECT * FROM products WHERE attributes ?& ARRAY['price', 'color'];

-- GIN with JSONB path (PostgreSQL 12+)
SELECT * FROM products 
WHERE attributes @? '$.price ? (@ > 100)';

-- GIN index options
CREATE INDEX idx_users_tags_fast ON users USING GIN (tags) 
WITH (fastupdate = on, gin_pending_list_limit = 4MB);

-- fastupdate: Queues updates, faster writes, slower reads until cleaned
-- Good for high-write, lower-read scenarios

-- GIN operator classes
-- jsonb_path_ops: Smaller index, supports @> only
CREATE INDEX idx_products_attrs_path ON products USING GIN (attributes jsonb_path_ops);

-- Compare:
-- Default jsonb_ops: Supports ?, ?|, ?&, @>, @? - Larger index
-- jsonb_path_ops: Supports @> only - Smaller, faster for containment
```

### GiST Index (Generalized Search Tree)
```sql
-- Best for: Geometric data, Ranges, Full-text search (different behavior than GIN)

-- GiST on ranges
CREATE TABLE reservations (
    id SERIAL PRIMARY KEY,
    room_id INT,
    during TSRANGE
);

CREATE INDEX idx_reservations_during ON reservations USING GiST (during);

-- Range queries
SELECT * FROM reservations 
WHERE during && '[2024-01-01, 2024-01-31]'::tsrange;

SELECT * FROM reservations 
WHERE during @> '2024-01-15 10:00'::timestamp;

SELECT * FROM reservations 
WHERE during <@ '[2024-01-01, 2024-12-31]'::tsrange;

-- GiST for exclusion constraints
ALTER TABLE reservations ADD CONSTRAINT no_overlap
EXCLUDE USING gist (room_id WITH =, during WITH &&);

-- GiST on geometric types
CREATE TABLE locations (
    id SERIAL PRIMARY KEY,
    name TEXT,
    coords POINT
);

CREATE INDEX idx_locations_coords ON locations USING GiST (coords);

-- Distance queries
SELECT * FROM locations 
WHERE coords <@ circle '((0,0), 10)';

-- GiST on full-text (different from GIN)
CREATE INDEX idx_docs_fts_gist ON documents USING GiST (to_tsvector('english', content));
-- GiST: Smaller, faster updates, less precise (may need recheck)
-- GIN: Larger, slower updates, more precise
```

### BRIN Index (Block Range Index)
```sql
-- Best for: Very large tables with naturally ordered data
-- Stores min/max per block range, extremely small

-- Example: Time-series data
CREATE TABLE measurements (
    id BIGINT GENERATED ALWAYS AS IDENTITY,
    sensor_id INT,
    timestamp TIMESTAMPTZ NOT NULL,
    value DOUBLE PRECISION
) PARTITION BY RANGE (timestamp);

-- BRIN index on timestamp (naturally ordered)
CREATE INDEX idx_measurements_ts_brin ON measurements USING BRIN (timestamp)
WITH (pages_per_range = 128);  -- Default is 128 pages (~1MB)

-- BRIN on multiple columns
CREATE INDEX idx_measurements_sensor_ts_brin ON measurements USING BRIN (sensor_id, timestamp);

-- When BRIN works well:
-- 1. Table is large (millions+ of rows)
-- 2. Data is physically ordered by indexed column
-- 3. Queries typically scan large portions of the table
-- 4. Index size is more important than lookup speed

-- Compare index sizes
SELECT 
    pg_size_pretty(pg_relation_size('idx_measurements_ts_brin')) AS brin_size,
    pg_size_pretty(pg_relation_size('idx_measurements_ts_btree')) AS btree_size
FROM (
    SELECT 
        'idx_measurements_ts_brin' AS idx_measurements_ts_brin,
        'idx_measurements_ts_btree' AS idx_measurements_ts_btree
) sub;

-- BRIN is typically 99%+ smaller than B-Tree

-- Ensure data is ordered for BRIN efficiency
CLUSTER measurements USING idx_measurements_ts_brin;

-- Or use pg_repack for zero-downtime reorganization
```

### SP-GiST Index
```sql
-- Best for: Non-balanced data structures (quad-trees, KD-trees, radix trees)

-- SP-GiST on text (prefix tree)
CREATE INDEX idx_names_spgist ON users USING SPGIST (username);

-- SP-GiST on geometric types
CREATE INDEX idx_points_spgist ON locations USING SPGIST (coords);

-- Use cases where SP-GiST outperforms GiST:
-- - Natural language text with common prefixes
-- - KD-tree data (nearest neighbor)
-- - Quad-tree data (2D spatial)
```

### Bloom Index
```sql
-- Extension required
CREATE EXTENSION IF NOT EXISTS bloom;

-- Best for: Multiple column equality checks with AND
-- Probabilistic: May return false positives (needs recheck)

CREATE INDEX idx_users_bloom ON users USING bloom (username, email, status)
WITH (length = 128, col1 = 2, col2 = 2, col3 = 1);
-- length: Bit vector length (more bits = fewer false positives)
-- colN: Number of bits per column

-- Queries that benefit
SELECT * FROM users 
WHERE username = 'john' AND email = 'john@test.com' AND status = 'active';

-- Bloom is smaller than separate B-Tree indexes
-- But: Only helps with = operator, not range queries
```

### Index Maintenance
```sql
-- Rebuild index
REINDEX INDEX idx_users_email;
REINDEX INDEX CONCURRENTLY idx_users_email;  -- No table lock (PG 12+)

-- Rebuild all indexes on a table
REINDEX TABLE users;
REINDEX TABLE CONCURRENTLY users;  -- PG 12+

-- Analyze after index changes
ANALYZE users;

-- Check index bloat
SELECT 
    schemaname || '.' || tablename AS table_name,
    indexname,
    pg_size_pretty(pg_relation_size(indexname::regclass)) AS index_size,
    idx_scan AS index_scans,
    idx_tup_read AS tuples_read,
    idx_tup_fetch AS tuples_fetched,
    CASE 
        WHEN idx_scan = 0 THEN 'UNUSED'
        WHEN idx_scan < 100 THEN 'RARELY USED'
        ELSE 'USED'
    END AS usage_status
FROM pg_stat_user_indexes
ORDER BY idx_scan ASC;

-- Find unused indexes (candidate for removal)
SELECT 
    schemaname || '.' || tablename AS table,
    indexname,
    pg_size_pretty(pg_relation_size(indexname::regclass)) AS size,
    idx_scan
FROM pg_stat_user_indexes
WHERE idx_scan = 0
  AND indexname NOT LIKE '%_pkey'  -- Keep primary keys
ORDER BY pg_relation_size(indexname::regclass) DESC;

-- Find duplicate indexes
SELECT 
    pg_size_pretty(SUM(pg_relation_size(indexname::regclass))) AS total_size,
    array_agg(indexname) AS duplicate_indexes
FROM (
    SELECT 
        indexrelid::regclass AS indexname,
        indrelid::regclass AS tablename,
        indkey::TEXT AS columns
    FROM pg_index
) sub
GROUP BY tablename, columns
HAVING COUNT(*) > 1;

-- Set fillfactor for update-heavy tables
ALTER TABLE orders SET (fillfactor = 90);
-- Lower fillfactor = more space for updates = less page splits

-- Vacuum settings for index maintenance
ALTER TABLE orders SET (autovacuum_vacuum_scale_factor = 0.05);
ALTER TABLE orders SET (autovacuum_analyze_scale_factor = 0.02);
```

### Index Design Guidelines
```sql
-- 1. Index columns used in WHERE, JOIN, ORDER BY
-- 2. Put most selective columns first in composite indexes
-- 3. Use partial indexes to reduce index size
-- 4. Use INCLUDE for covering indexes
-- 5. Consider index order for sorting

-- Good partial index examples
CREATE INDEX idx_active_orders ON orders(user_id) 
WHERE status = 'active';

CREATE INDEX idx_recent_logins ON users(last_login) 
WHERE last_login > NOW() - INTERVAL '30 days';

CREATE INDEX idx_high_value_orders ON orders(total) 
WHERE total > 1000;

-- Good covering index example
-- Query: SELECT user_id, total, status FROM orders WHERE user_id = ?
CREATE INDEX idx_orders_covering ON orders(user_id) 
INCLUDE (total, status);
-- Allows index-only scan

-- Bad index examples
-- Don't index low-cardinality columns alone
CREATE INDEX idx_orders_status ON orders(status);  -- Only 5-10 distinct values

-- Don't create indexes you won't use
-- Check query patterns first

-- Monitor and adjust
SELECT 
    relname AS table,
    indexrelname AS index,
    CASE 
        WHEN idx_scan = 0 THEN 'DROP CANDIDATE'
        WHEN idx_scan < 10 THEN 'REVIEW'
        ELSE 'KEEP'
    END AS recommendation
FROM pg_stat_user_indexes
ORDER BY idx_scan;
```

---

## 11. Transactions & MVCC

### Transaction Basics
```sql
-- Start transaction explicitly
BEGIN;
-- or
START TRANSACTION;

-- DML operations
UPDATE accounts SET balance = balance - 100 WHERE id = 1;
UPDATE accounts SET balance = balance + 100 WHERE id = 2;

-- Commit or rollback
COMMIT;
-- or
ROLLBACK;

-- Transaction with savepoints
BEGIN;
    INSERT INTO orders (user_id, total) VALUES (1, 100);
    SAVEPOINT order_created;
    
    -- This might fail
    INSERT INTO order_items (order_id, product_id) VALUES (currval('orders_id_seq'), 999);
    
    -- If it fails, rollback to savepoint
    -- ROLLBACK TO order_created;
    
    -- Continue with other operations
    UPDATE orders SET status = 'confirmed' WHERE id = currval('orders_id_seq');
    
COMMIT;

-- Nested savepoints
BEGIN;
    SAVEPOINT sp1;
    INSERT INTO t1 VALUES (1);
    SAVEPOINT sp2;
    INSERT INTO t2 VALUES (1);
    ROLLBACK TO sp2;  -- Rolls back t2 insert only
    ROLLBACK TO sp1;  -- Rolls back t1 insert too
COMMIT;  -- Nothing committed

-- Transaction isolation levels
SET TRANSACTION ISOLATION LEVEL READ COMMITTED;    -- Default
SET TRANSACTION ISOLATION LEVEL REPEATABLE READ;   -- No phantom reads
SET TRANSACTION ISOLATION LEVEL SERIALIZABLE;      -- Full isolation

-- Read-only transactions
SET TRANSACTION READ ONLY;
BEGIN READ ONLY;
SELECT * FROM users;  -- Allowed
-- INSERT INTO users ...  -- Error: read-only transaction
COMMIT;

-- Set transaction characteristics
BEGIN ISOLATION LEVEL REPEATABLE READ READ ONLY;
```

### MVCC (Multi-Version Concurrency Control)
```sql
-- PostgreSQL MVCC: Readers don't block writers, writers don't block readers
-- Each row has system columns: xmin, xmax, cmin, cmax

-- View system columns
SELECT 
    xmin,  -- Transaction ID that inserted the row
    xmax,  -- Transaction ID that deleted/updated the row (0 if current)
    cmin,  -- Command ID within inserting transaction
    cmax,  -- Command ID within deleting transaction
    ctid   -- Physical location (block, offset)
FROM users
WHERE id = 1;

-- Transaction visibility
BEGIN;
    -- Your transaction sees:
    -- Rows with xmin committed and (xmax = 0 OR xmax not committed)
    -- Depends on isolation level for snapshot timing

    UPDATE users SET name = 'new_name' WHERE id = 1;
    
    -- Now in this transaction:
    -- Original row: xmax = current txid
    -- New row: xmin = current txid
    
    SELECT xmin, xmax, name FROM users WHERE id = 1;
    
ROLLBACK;

-- Row versioning example
BEGIN ISOLATION LEVEL REPEATABLE READ;
    -- Take snapshot at first query
    SELECT * FROM users WHERE id = 1;  -- Snapshot taken here
    
    -- In another session:
    -- UPDATE users SET name = 'changed' WHERE id = 1;
    -- COMMIT;
    
    -- Back in this session:
    SELECT * FROM users WHERE id = 1;  -- Still sees old version!
    
COMMIT;
```

### Isolation Levels in Detail
```sql
-- READ COMMITTED (default)
-- - Each statement sees only rows committed before the statement began
-- - Phantom reads possible
-- - Non-repeatable reads possible

-- REPEATABLE READ
-- - All statements see only rows committed before transaction began
-- - No phantom reads (PostgreSQL prevents this)
-- - No non-repeatable reads
-- - May get serialization failure on write conflicts

-- SERIALIZABLE
-- - Full serializability
-- - Behaves as if transactions ran one after another
-- - Most likely to get serialization failures

-- Demonstrate READ COMMITTED behavior
-- Session 1:
BEGIN ISOLATION LEVEL READ COMMITTED;
SELECT balance FROM accounts WHERE id = 1;  -- Shows 1000

-- Session 2:
UPDATE accounts SET balance = 900 WHERE id = 1;
COMMIT;

-- Session 1 (continued):
SELECT balance FROM accounts WHERE id = 1;  -- Shows 900 (non-repeatable read!)
COMMIT;

-- Demonstrate REPEATABLE READ behavior
-- Session 1:
BEGIN ISOLATION LEVEL REPEATABLE READ;
SELECT balance FROM accounts WHERE id = 1;  -- Shows 1000

-- Session 2:
UPDATE accounts SET balance = 900 WHERE id = 1;
COMMIT;

-- Session 1 (continued):
SELECT balance FROM accounts WHERE id = 1;  -- Still shows 1000!
UPDATE accounts SET balance = balance - 50 WHERE id = 1;  -- ERROR! Serialization failure
-- ERROR: could not serialize access due to concurrent update
ROLLBACK;

-- SERIALIZABLE example
-- Session 1:
BEGIN ISOLATION LEVEL SERIALIZABLE;
SELECT SUM(balance) FROM accounts;  -- Shows 2000

-- Session 2:
BEGIN ISOLATION LEVEL SERIALIZABLE;
UPDATE accounts SET balance = balance + 100 WHERE id = 1;
COMMIT;

-- Session 1 (continued):
UPDATE accounts SET balance = balance - 100 WHERE id = 2;
-- ERROR: could not serialize access due to read/write dependencies
ROLLBACK;
```

### Locking
```sql
-- Row-level locks
SELECT * FROM accounts WHERE id = 1 FOR UPDATE;           -- Exclusive lock
SELECT * FROM accounts WHERE id = 1 FOR NO KEY UPDATE;    -- Doesn't lock foreign keys
SELECT * FROM accounts WHERE id = 1 FOR SHARE;            -- Shared lock (multiple readers)
SELECT * FROM accounts WHERE id = 1 FOR KEY SHARE;        -- Shared, allows FK changes

-- Lock behavior
-- Session 1:
BEGIN;
SELECT * FROM accounts WHERE id = 1 FOR UPDATE;

-- Session 2:
SELECT * FROM accounts WHERE id = 1 FOR UPDATE;  -- Blocks!
SELECT * FROM accounts WHERE id = 1 FOR SHARE;    -- Blocks!
SELECT * FROM accounts WHERE id = 1;              -- No block (MVCC read)

-- Session 1:
COMMIT;

-- Session 2 (unblocked):
-- Returns result

-- NOWAIT: Don't wait, error immediately
SELECT * FROM accounts WHERE id = 1 FOR UPDATE NOWAIT;
-- ERROR: could not obtain lock on row

-- SKIP LOCKED: Skip locked rows, return unlocked ones
SELECT * FROM accounts 
WHERE status = 'pending' 
FOR UPDATE SKIP LOCKED
LIMIT 10;
-- Great for job queues!

-- Lock timeout
SET lock_timeout = '5s';
SELECT * FROM accounts WHERE id = 1 FOR UPDATE;
-- ERROR: canceling statement due to lock timeout

-- Advisory locks (application-level locks)
-- Session-level (released at transaction end or session end)
SELECT pg_advisory_lock(12345);                    -- Wait for lock
SELECT pg_advisory_lock_shared(12345);             -- Shared advisory lock
SELECT pg_try_advisory_lock(12345);                -- Return immediately, NULL if not available
SELECT pg_try_advisory_lock_shared(12345);         -- Shared, non-blocking
SELECT pg_advisory_unlock(12345);                  -- Release
SELECT pg_advisory_unlock_all();                   -- Release all session locks

-- Transaction-level advisory locks (released at transaction end)
SELECT pg_advisory_xact_lock(12345);
SELECT pg_advisory_xact_lock_shared(12345);
SELECT pg_try_advisory_xact_lock(12345);

-- Use advisory locks for distributed locking
SELECT pg_try_advisory_lock(hashtext('process_orders_' || date::TEXT));

-- View locks
SELECT 
    locktype,
    relation::regclass AS table,
    page,
    tuple,
    virtualxid,
    transactionid,
    classid,
    objid,
    objsubid,
    virtualtransaction,
    pid,
    mode,
    granted,
    fastpath
FROM pg_locks
WHERE NOT granted OR pid <> pg_backend_pid()
ORDER BY pid;

-- Blocking queries
SELECT 
    blocked.pid AS blocked_pid,
    blocked.query AS blocked_query,
    blocking.pid AS blocking_pid,
    blocking.query AS blocking_query
FROM pg_stat_activity blocked
JOIN pg_locks blocked_locks ON blocked_locks.pid = blocked.pid
JOIN pg_locks blocking_locks ON blocking_locks.locktype = blocked_locks.locktype
    AND blocking_locks.DATABASE IS NOT DISTINCT FROM blocked_locks.DATABASE
    AND blocking_locks.relation IS NOT DISTINCT FROM blocked_locks.relation
    AND blocking_locks.page IS NOT DISTINCT FROM blocked_locks.page
    AND blocking_locks.tuple IS NOT DISTINCT FROM blocked_locks.tuple
    AND blocking_locks.virtualxid IS NOT DISTINCT FROM blocked_locks.virtualxid
    AND blocking_locks.transactionid IS NOT DISTINCT FROM blocked_locks.transactionid
    AND blocking_locks.classid IS NOT DISTINCT FROM blocked_locks.classid
    AND blocking_locks.objid IS NOT DISTINCT FROM blocked_locks.objid
    AND blocking_locks.objsubid IS NOT DISTINCT FROM blocked_locks.objsubid
    AND blocking_locks.pid != blocked_locks.pid
JOIN pg_stat_activity blocking ON blocking.pid = blocking_locks.pid
WHERE NOT blocked_locks.granted;
```

### Transaction Management Best Practices
```sql
-- Keep transactions short
BEGIN;
    -- Do work
COMMIT;
-- Not:
BEGIN;
    -- Do some work
    -- Wait for user input (BAD!)
    -- Do more work
COMMIT;

-- Use appropriate isolation level
-- Default READ COMMITTED is usually fine
-- Use REPEATABLE READ for complex read-heavy operations
-- Use SERIALIZABLE only when absolutely necessary

-- Handle deadlocks
-- PostgreSQL automatically detects and resolves deadlocks
-- One transaction gets error, other proceeds
-- Application should retry the failed transaction

-- Retry pattern (application code):
-- DO $$
-- BEGIN
--     LOOP
--         BEGIN
--             -- Your transaction here
--             UPDATE accounts SET balance = balance - 100 WHERE id = 1;
--             UPDATE accounts SET balance = balance + 100 WHERE id = 2;
--             COMMIT;
--             EXIT;  -- Success, exit loop
--         EXCEPTION WHEN serialization_failure THEN
--             ROLLBACK;
--             -- Optionally add delay
--             PERFORM pg_sleep(0.1 * random());
--         END;
--     END LOOP;
-- END $$;

-- Two-phase commit (distributed transactions)
BEGIN;
    UPDATE accounts SET balance = balance - 100 WHERE id = 1;
    PREPARE TRANSACTION 'transfer_123';

-- On another server:
BEGIN;
    UPDATE accounts SET balance = balance + 100 WHERE id = 2;
    PREPARE TRANSACTION 'transfer_123';

-- Commit both:
COMMIT PREPARED 'transfer_123';

-- Or rollback:
ROLLBACK PREPARED 'transfer_123';

-- View prepared transactions
SELECT * FROM pg_prepared_xacts;
```

---

This is getting very long. Let me continue with the remaining sections in a more concise format to fit the response:

## 12. Functions & Procedures

```sql
-- SQL Function
CREATE OR REPLACE FUNCTION add(a NUMERIC, b NUMERIC)
RETURNS NUMERIC AS $$
    SELECT a + b;
$$ LANGUAGE SQL IMMUTABLE;

-- PL/pgSQL Function
CREATE OR REPLACE FUNCTION get_user_orders(p_user_id BIGINT)
RETURNS TABLE (order_id BIGINT, total NUMERIC, status TEXT) AS $$
BEGIN
    RETURN QUERY
    SELECT o.id, o.total, o.status::TEXT
    FROM orders o
    WHERE o.user_id = p_user_id
    ORDER BY o.created_at DESC;
END;
$$ LANGUAGE plpgsql STABLE;

-- Procedure (can transaction control)
CREATE OR REPLACE PROCEDURE transfer_funds(
    p_from_id BIGINT,
    p_to_id BIGINT,
    p_amount NUMERIC
) LANGUAGE plpgsql AS $$
BEGIN
    UPDATE accounts SET balance = balance - p_amount WHERE id = p_from_id;
    UPDATE accounts SET balance = balance + p_amount WHERE id = p_to_id;
    COMMIT;
EXCEPTION
    WHEN OTHERS THEN
        ROLLBACK;
        RAISE;
END;
$$;

-- Call procedure
CALL transfer_funds(1, 2, 100);

-- Function volatility
-- IMMUTABLE: Same input always same output, no database access
-- STABLE: Same input same output within single query, can access DB
-- VOLATILE: Can change, can modify DB (default)

-- Function with OUT parameters
CREATE OR REPLACE FUNCTION divide(
    a NUMERIC,
    b NUMERIC,
    OUT result NUMERIC,
    OUT remainder NUMERIC
) AS $$
BEGIN
    result := a / b;
    remainder := a % b;
END;
$$ LANGUAGE plpgsql IMMUTABLE;

-- Select: SELECT * FROM divide(10, 3);

-- Recursive function
CREATE OR REPLACE FUNCTION factorial(n INTEGER)
RETURNS BIGINT AS $$
BEGIN
    IF n <= 1 THEN
        RETURN 1;
    ELSE
        RETURN n * factorial(n - 1);
    END IF;
END;
$$ LANGUAGE plpgsql IMMUTABLE;

-- Function with exception handling
CREATE OR REPLACE FUNCTION safe_divide(a NUMERIC, b NUMERIC)
RETURNS NUMERIC AS $$
DECLARE
    result NUMERIC;
BEGIN
    IF b = 0 THEN
        RAISE EXCEPTION 'Division by zero';
    END IF;
    result := a / b;
    RETURN result;
EXCEPTION
    WHEN division_by_zero THEN
        RETURN NULL;
    WHEN OTHERS THEN
        RAISE NOTICE 'Unexpected error: %', SQLERRM;
        RETURN NULL;
END;
$$ LANGUAGE plpgsql;

-- RAISE options
RAISE NOTICE 'This is a notice';           -- Visible to client
RAISE LOG 'This goes to server log';
RAISE DEBUG 'Debug info: %', variable;
RAISE WARNING 'Warning: %', message;
RAISE EXCEPTION 'Error occurred';          -- Aborts transaction

-- Custom exception
CREATE OR REPLACE FUNCTION withdraw(account_id BIGINT, amount NUMERIC)
RETURNS VOID AS $$
DECLARE
    current_balance NUMERIC;
BEGIN
    SELECT balance INTO current_balance FROM accounts WHERE id = account_id;
    
    IF current_balance IS NULL THEN
        RAISE EXCEPTION 'Account % not found', account_id;
    ELSIF amount > current_balance THEN
        RAISE EXCEPTION 'Insufficient funds. Balance: %, Requested: %', 
            current_balance, amount;
    END IF;
    
    UPDATE accounts SET balance = balance - amount WHERE id = account_id;
END;
$$ LANGUAGE plpgsql;
```

## 13. Triggers & Event Triggers

```sql
-- Trigger function
CREATE OR REPLACE FUNCTION update_modified_timestamp()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply trigger
CREATE TRIGGER set_updated_at
    BEFORE UPDATE ON users
    FOR EACH ROW
    EXECUTE FUNCTION update_modified_timestamp();

-- Audit trigger
CREATE TABLE audit_log (
    id BIGINT GENERATED ALWAYS AS IDENTITY,
    table_name TEXT NOT NULL,
    operation TEXT NOT NULL,
    old_data JSONB,
    new_data JSONB,
    changed_by TEXT,
    changed_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE OR REPLACE FUNCTION audit_trigger_func()
RETURNS TRIGGER AS $$
BEGIN
    IF TG_OP = 'INSERT' THEN
        INSERT INTO audit_log (table_name, operation, new_data, changed_by)
        VALUES (TG_TABLE_NAME, 'INSERT', to_jsonb(NEW), current_user);
        RETURN NEW;
    ELSIF TG_OP = 'UPDATE' THEN
        INSERT INTO audit_log (table_name, operation, old_data, new_data, changed_by)
        VALUES (TG_TABLE_NAME, 'UPDATE', to_jsonb(OLD), to_jsonb(NEW), current_user);
        RETURN NEW;
    ELSIF TG_OP = 'DELETE' THEN
        INSERT INTO audit_log (table_name, operation, old_data, changed_by)
        VALUES (TG_TABLE_NAME, 'DELETE', to_jsonb(OLD), current_user);
        RETURN OLD;
    END IF;
END;
$$ LANGUAGE plpgsql;

-- Apply to multiple tables
CREATE TRIGGER users_audit
    AFTER INSERT OR UPDATE OR DELETE ON users
    FOR EACH ROW EXECUTE FUNCTION audit_trigger_func();

-- Trigger timing options
-- BEFORE/AFTER: Before or after the operation
-- INSTEAD OF: For views (replace the operation)
-- FOR EACH ROW: Row-level trigger
-- FOR EACH STATEMENT: Statement-level trigger (once per statement)

-- Conditional trigger execution
CREATE OR REPLACE FUNCTION conditional_audit()
RETURNS TRIGGER AS $$
BEGIN
    -- Only log if specific columns changed
    IF OLD.status IS DISTINCT FROM NEW.status OR
       OLD.balance IS DISTINCT FROM NEW.balance THEN
        INSERT INTO audit_log (table_name, operation, old_data, new_data)
        VALUES (TG_TABLE_NAME, TG_OP, to_jsonb(OLD), to_jsonb(NEW));
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- WHEN clause (simpler conditional)
CREATE TRIGGER users_conditional_audit
    AFTER UPDATE ON users
    FOR EACH ROW
    WHEN (OLD.status IS DISTINCT FROM NEW.status)
    EXECUTE FUNCTION audit_trigger_func();

-- Event trigger (DDL-level)
CREATE OR REPLACE FUNCTION log_ddl_changes()
RETURNS EVENT_TRIGGER AS $$
BEGIN
    INSERT INTO ddl_audit (event_type, object_type, schema_name, object_name, command)
    VALUES (
        TG_EVENT,
        TG_TAG,
        pg_catalog.current_query()::JSONB->>'schema',
        pg_catalog.current_query()::JSONB->>'name',
        pg_catalog.current_query()
    );
END;
$$ LANGUAGE plpgsql;

CREATE EVENT TRIGGER ddl_trigger
    ON DDL_COMMAND_END
    EXECUTE FUNCTION log_ddl_changes();

-- View triggers
CREATE VIEW user_orders_view AS
SELECT u.id AS user_id, u.username, o.id AS order_id, o.total
FROM users u
LEFT JOIN orders o ON o.user_id = u.id;

CREATE OR REPLACE FUNCTION user_orders_insert()
RETURNS TRIGGER AS $$
BEGIN
    -- Handle view insert
    INSERT INTO users (id, username) VALUES (NEW.user_id, NEW.username)
    ON CONFLICT (id) DO NOTHING;
    IF NEW.order_id IS NOT NULL THEN
        INSERT INTO orders (id, user_id, total) 
        VALUES (NEW.order_id, NEW.user_id, NEW.total);
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER user_orders_view_insert
    INSTEAD OF INSERT ON user_orders_view
    FOR EACH ROW EXECUTE FUNCTION user_orders_insert();
```

## 14. Views & Materialized Views

```sql
-- Regular view (virtual, no storage)
CREATE VIEW active_users AS
SELECT id, username, email, last_login
FROM users
WHERE status = 'active' AND deleted_at IS NULL;

-- Updatable view (simple views are updatable)
CREATE VIEW user_emails AS
SELECT id, email FROM users;

-- This