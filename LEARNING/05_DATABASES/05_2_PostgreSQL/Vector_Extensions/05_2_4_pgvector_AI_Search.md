# PostgreSQL: Vector Extensions & AI Search (`pgvector`)

High-performance vector embeddings storage, distance metrics, HNSW & IVFFlat indexing, and building RAG search pipelines in PostgreSQL.

---

## 1. Enabling `pgvector` & Schema Setup

```sql
-- Enable Vector Extension
CREATE EXTENSION IF NOT EXISTS vector;

-- Create Table with 1536-dimensional Embedding Column (OpenAI text-embedding-3-small)
CREATE TABLE document_embeddings (
    id BIGSERIAL PRIMARY KEY,
    document_title VARCHAR(255),
    content_chunk TEXT,
    embedding vector(1536)
);
```

---

## 2. Vector Distance Operators

1. **L2 Distance / Euclidean Distance (`<->`)**: Measure straight-line distance in vector space.
2. **Inner Product / Dot Product (`<#>`)**: Measure dot product for normalized vectors.
3. **Cosine Distance (`<=>`)**: Measure angular distance between vector directions.

```sql
-- Query Nearest Neighbors using Cosine Similarity
SELECT document_title, content_chunk, 1 - (embedding <=> '[0.012, -0.045, ...]') AS similarity
FROM document_embeddings
ORDER BY embedding <=> '[0.012, -0.045, ...]'
LIMIT 5;
```

---

## 3. High-Performance HNSW & IVFFlat Vector Indexing

```sql
-- HNSW (Hierarchical Navigable Small World) Index (Recommended for Production)
CREATE INDEX idx_embeddings_hnsw ON document_embeddings 
USING hnsw (embedding vector_cosine_ops)
WITH (m = 16, ef_construction = 64);

-- IVFFlat Index
CREATE INDEX idx_embeddings_ivfflat ON document_embeddings 
USING ivfflat (embedding vector_cosine_ops)
WITH (lists = 100);
```
