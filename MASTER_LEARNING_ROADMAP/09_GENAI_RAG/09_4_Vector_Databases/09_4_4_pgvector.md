# 9.4.4 pgvector Deep Dive

`pgvector` is an open-source extension for PostgreSQL that enables storing, indexing, and querying vector embeddings directly within your existing relational databases. This integrates vector similarity search alongside standard relational tables, schemas, constraints, and ACID transactions.

---

## 9.4.4.1 pgvector Setup & SQL Table Initialization

Initialize the extension and create a table containing vector columns.

```sql
-- 1. Enable pgvector extension (run once per database)
CREATE EXTENSION IF NOT EXISTS vector;

-- 2. Create table hosting vector column
CREATE TABLE documents (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    -- Define vector column with dimension size (e.g. 1536 for OpenAI embeddings)
    embedding vector(1536)
);
```

---

## 9.4.4.2 Vector Operations & Distance Queries

pgvector uses custom SQL operators to perform vector calculations in queries:
*   `<->`: Euclidean ($L_2$) Distance
*   `<=>`: Cosine Distance
*   `<#>`: Negative Inner Product (used for Dot Product maximization)

### SQL Query Examples

```sql
-- 1. Insert records
INSERT INTO documents (title, content, embedding) VALUES 
('Semantic Search', 'Vector databases index embeddings.', '[0.015, -0.02, 0.44, ... 1536 elements]'),
('ACID Compliance', 'PostgreSQL enforces strict transactional boundaries.', '[-0.11, 0.08, -0.02, ... 1536 elements]');

-- 2. Exact Cosine Distance Query (Exact K-NN)
-- Matches closest items based on cosine distance. Sorting ascending returns closest items.
SELECT id, title, content, embedding <=> '[0.02, -0.01, 0.41, ...]' AS cosine_dist
FROM documents
ORDER BY embedding <=> '[0.02, -0.01, 0.41, ...]'
LIMIT 5;

-- 3. Hybrid SQL Query (Combining Vector Similarity with Relational WHERE Clauses)
SELECT id, title, content
FROM documents
WHERE title LIKE 'Semantic%' AND (embedding <=> '[0.02, -0.01, 0.41, ...]') < 0.35
ORDER BY embedding <=> '[0.02, -0.01, 0.41, ...]'
LIMIT 1;
```

---

## 9.4.4.3 Approximate Nearest Neighbor (ANN) Indexing

To avoid brute-force scanning of the entire database, build HNSW or IVFFlat indices directly on the vector column.

### 1. HNSW Index (Hierarchical Navigable Small World)
HNSW index is generally recommended for pgvector because it supports dynamic updates (new records are immediately added to the graph without requiring index rebuilding) and yields higher query recall.

```sql
-- Create HNSW index using Cosine Distance
CREATE INDEX ON documents USING hnsw (embedding vector_cosine_ops)
WITH (
    m = 16,               -- Max links per node
    ef_construction = 64  -- Candidate pool evaluation size
);
```

*   `vector_cosine_ops`: Optimize for Cosine Distance. Replace with `vector_l2_ops` or `vector_ip_ops` if querying with `<->` or `<#>` respectively.

### 2. IVFFlat Index (Inverted File Index)
IVFFlat is a memory-efficient centroid index. It requires the table to be populated with data *before* index creation to ensure accurate $K$-Means clustering.

```sql
-- Create IVFFlat index using Cosine Distance
CREATE INDEX ON documents USING ivfflat (embedding vector_cosine_ops) 
WITH (lists = 100); -- Number of centroids/lists (nlist)
```

*   *Rule of thumb for `lists`*: Set `lists` $= N / 1000$ for up to 1M rows.
*   **Querying ($n\_probe$)**: Configure the search scope in the active PostgreSQL session:
    ```sql
    SET ivfflat.probes = 10; -- Check 10 centroids per query (higher = better recall, slower)
    ```

---

## 9.4.4.4 Python RAG Integration

Query pgvector programmatically using raw database drivers (`psycopg2`) or standard ORM libraries like SQLAlchemy.

### 1. Raw psycopg2 Connection & Querying

```python
import os
import psycopg2
from pgvector.psycopg2 import register_vector

# Establish database connection
conn = psycopg2.connect("dbname=postgres user=postgres password=secret host=localhost port=5432")
cur = conn.cursor()

# Register the vector type with psycopg2
register_vector(conn)

query_vector = [0.015] * 1536

# Execute hybrid search with pgvector operator
cur.execute(
    "SELECT id, title, embedding <=> %s AS distance FROM documents ORDER BY embedding <=> %s LIMIT %s",
    (query_vector, query_vector, 3)
)

results = cur.fetchall()
for row in results:
    print(f"ID: {row[0]}, Title: {row[1]}, Cosine Distance: {row[2]}")

cur.close()
conn.close()
```

### 2. LangChain Integration with pgvector

```python
from langchain_community.vectorstores import PGVector
from langchain_openai import OpenAIEmbeddings

# Define connection string
CONNECTION_STRING = "postgresql+psycopg2://postgres:secret@localhost:5432/postgres"

# Initialize vector store mapping
db = PGVector.from_documents(
    documents=docs, # List of LangChain Document objects
    embedding=OpenAIEmbeddings(),
    collection_name="text_collections",
    connection_string=CONNECTION_STRING,
    pre_delete_collection=False
)

# Run similarity search
query = "What is semantic search?"
similar_docs = db.similarity_search_with_score(query, k=3)
for doc, score in similar_docs:
    print(f"Content: {doc.page_content}, Score: {score}")
```
