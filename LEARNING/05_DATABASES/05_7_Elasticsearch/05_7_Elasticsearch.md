# 05_7_Elasticsearch - Master Book Index & Roadmap

---

## Part I: Distributed Search & Lucene Foundations (Basics)

### 1. Introduction to Search Engines & Elasticsearch
- Full-Text Search Engine Architecture vs Relational Databases
- Apache Lucene Core Architecture
  - Inverted Index Data Structure (Term Dictionary, Postings List)
  - Segments, Immutable Segment Design & Segment Merging
- Elasticsearch Distributed Cluster Architecture
  - Cluster, Nodes (Master-eligible, Data, Ingest, Coordinating, ML nodes)
  - Indices, Shards (Primary Shards vs Replica Shards)
  - Shard Routing Mechanics (`hash(routing_value) % number_of_primary_shards`)

### 2. REST API & Core Document Operations
- RESTful HTTP API Navigation
- Cluster Health Checks (`GET /_cluster/health`, Green, Yellow, Red Statuses)
- Document Indexing (`PUT /index/_doc/id`, `POST /index/_doc`)
- Document Retrieval (`GET /index/_doc/id`) & Deletion (`DELETE /index/_doc/id`)
- Bulk API Operations (`POST /_bulk`) for High-Throughput Ingestion
- Document Versioning & Optimistic Concurrency Control (`if_seq_no` & `if_primary_term`)

---

## Part II: Indexing, Mappings & Analysis (Indexing_Mapping)

### 3. Index Mappings & Field Types
- Explicit Mappings vs Dynamic Mappings (`dynamic: true | false | strict`)
- Core Field Data Types (`text`, `keyword`, `integer`, `long`, `float`, `boolean`, `date`)
- Specialized Data Types (`geo_point`, `geo_shape`, `ip`, `dense_vector`, `nested`, `object`)
- Multi-fields (`text` with sub-field `keyword` for sorting & exact matches)
- Index Templates & Component Templates (`_index_template`)

### 4. Text Analysis Engine
- Text Analysis Pipeline (Character Filters -> Tokenizer -> Token Filters)
- Standard Analyzers vs Custom Analyzers
- Built-in Tokenizers (Standard, Whitespace, N-gram, Edge N-gram)
- Token Filters (Lowercase, Stopwords, Stemmer, Synonym Filter)
- Testing Analyzers with `POST /_analyze` API

---

## Part III: Search API & Aggregations (Search_API)

### 5. Query DSL & Search Execution
- Search API Endpoint (`GET /index/_search`)
- Query Context vs Filter Context (Relevance Scoring `_score` vs Binary Match Filtering)
- Leaf Queries
  - `match` vs `match_phrase` vs `term` vs `terms`
  - Range Queries (`range`)
  - Wildcard, Prefix & Fuzzy Queries (`fuzzy` Levenshtein distance)
- Compound Queries
  - `bool` Query (`must`, `filter`, `should`, `must_not`)
  - `boosting` & `constant_score` Queries
- Pagination Strategies (From/Size vs `search_after` vs Point in Time - PIT)

### 6. Aggregations Engine
- Aggregations Framework Concepts & Syntax
- **Metric Aggregations**: `sum`, `avg`, `min`, `max`, `stats`, `cardinality` (HyperLogLog)
- **Bucket Aggregations**: `terms`, `histogram`, `date_histogram`, `range`, `filter`
- Pipeline Aggregations (`derivative`, `moving_avg`, `cumulative_sum`)
- Nested Aggregations on Complex Document Hierarchies

---

## Part IV: Python Integration & Vector Search (Python_Integration)

### 7. Python Client & Modern Search Patterns
- Official Python Client (`elasticsearch-py`) & Async Client (`AsyncElasticsearch`)
- Connection Pooling, Node Sniffing & Retries
- Python Helpers (`elasticsearch.helpers.bulk`, `scan` helper for deep paging)
- Dense Vector Search & k-NN (k-Nearest Neighbors) Search in Elasticsearch
- Integrating Elasticsearch as Vector Store / Hybrid Search Engine for RAG Systems

---

## Part V: Observability & ELK Stack (ELK_Stack)

### 8. The ELK Stack Ecosystem
- Logstash Pipeline (Inputs, Filters: Grok/JSON/Mutate, Outputs)
- Beats Lightweight Data Shippers (Filebeat, Metricbeat, Heartbeat)
- Kibana Dashboards, Visualization & Index Patterns
- Index Lifecycle Management (ILM) Policies (Hot, Warm, Cold, Frozen, Delete Phases)
- Cluster Monitoring, Performance Tuning & Heap Size Allocation Rules
