# 9.4.2 Milvus Vector Database Deep Dive

Milvus is an open-source, highly scalable vector database designed for high-performance vector similarity search. This guide details local standalone deployment, collection schemas, index configurations, and vector operations using the modern **`MilvusClient`** API.

---

## 9.4.2.1 Standalone Setup & Connection

Run Milvus locally using Docker Compose:

```yaml
# docker-compose.yml (Standalone Milvus)
version: '3.5'
services:
  etcd:
    image: quay.io/coreos/etcd:v3.5.5
    environment:
      - ETCD_AUTO_COMPACTION_RETENTION=1
    volumes:
      - ${DOCKER_VOLUME_DIRECTORY:-.}/volumes/etcd:/etcd
    command: etcd -advertise-client-urls=http://127.0.0.1:2379 -listen-client-urls=http://0.0.0.0:2379 --data-dir /etcd

  minio:
    image: minio/minio:RELEASE.2023-03-20T20-16-18Z
    environment:
      - MINIO_ROOT_USER=minioadmin
      - MINIO_ROOT_PASSWORD=minioadmin
    volumes:
      - ${DOCKER_VOLUME_DIRECTORY:-.}/volumes/minio:/data
    command: minio server /data
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:9000/minio/health/live"]
      interval: 30s
      timeout: 20s
      retries: 3

  standalone:
    image: milvusdb/milvus:v2.4.0
    command: ["milvus", "run", "standalone"]
    environment:
      - ETCD_ENDPOINTS=etcd:2379
      - MINIO_ADDRESS=minio:9000
    volumes:
      - ${DOCKER_VOLUME_DIRECTORY:-.}/volumes/milvus:/var/lib/milvus
    ports:
      - "19530:19530" # Milvus Client Port
      - "9091:9091"   # Management Port
    depends_on:
      - "etcd"
      - "minio"
```

*   **Attu UI**: Milvus provides Attu (`docker run -p 8000:80 -e MILVUS_URL=http://localhost:19530 zilliz/attu:latest`), a web-based GUI to visually manage collections, schemas, and run queries.

---

## 9.4.2.2 Python SDK: Schema Definition & Collection Creation

The python library is `pymilvus`. We use the modern `MilvusClient` to define collections and field types.

```python
import numpy as np
from pymilvus import MilvusClient, DataType

# 1. Initialize Client
client = MilvusClient(uri="http://localhost:19530")

# 2. Define Schema
schema = client.create_schema(
    auto_id=False,
    enable_dynamic_field=True # Allows inserting arbitrary JSON metadata fields dynamically
)

# 3. Add Fields
schema.add_field(field_name="id", datatype=DataType.INT64, is_primary=True)
schema.add_field(field_name="vector", datatype=DataType.FLOAT_VECTOR, dim=128)
schema.add_field(field_name="category", datatype=DataType.VARCHAR, max_length=64)
schema.add_field(field_name="price", datatype=DataType.FLOAT)
```

---

## 9.4.2.3 Index Building & Loading

After defining the schema, create the collection and build the index before loading it into memory for querying.

```python
# 1. Create Collection
client.create_collection(
    collection_name="products_collection",
    schema=schema
)

# 2. Define Index Parameters (HNSW Index with Cosine Metric)
index_params = client.prepare_index_params()
index_params.add_index(
    field_name="vector",
    metric_type="COSINE",
    index_type="HNSW",
    params={
        "M": 16,                # Max links per node
        "efConstruction": 64    # Candidate pool evaluation size
    }
)

# 3. Create the Index
client.create_index(
    collection_name="products_collection",
    index_params=index_params
)

# 4. Load the collection into VRAM/RAM (Required before search)
client.load_collection(collection_name="products_collection")
```

---

## 9.4.2.4 CRUD Operations

```python
# Generate dummy data
data = [
    {
        "id": i,
        "vector": np.random.randn(128).tolist(),
        "category": "electronics" if i % 2 == 0 else "clothing",
        "price": float(10.0 * i),
        "stock": i * 5 # Inserted dynamically (dynamic field enabled)
    }
    for i in range(10)
]

# 1. Insert Data (Batch Insert)
client.insert(collection_name="products_collection", data=data)

# 2. Upsert Data (Update if ID exists, otherwise insert)
updated_record = [{
    "id": 1,
    "vector": np.random.randn(128).tolist(),
    "category": "clothing",
    "price": 99.99,
    "stock": 100
}]
client.upsert(collection_name="products_collection", data=updated_record)

# 3. Delete Data by primary keys
client.delete(collection_name="products_collection", pks=[8, 9])
```

---

## 9.4.2.5 Vector Search & Metadata Filtering

Milvus supports hybrid search, combining vector similarity with scalar logical filters.

```python
# Create dummy query vector
query_vector = np.random.randn(128).tolist()

# 1. Hybrid Search (Vector similarity + Boolean metadata filter)
results = client.search(
    collection_name="products_collection",
    data=[query_vector],
    limit=3, # top_k
    # Scalar filter expression
    filter="category == 'electronics' and price < 50.0",
    output_fields=["category", "price", "stock"], # Retrieve scalar payloads
    search_params={"metric_type": "COSINE", "params": {"ef": 64}} # efSearch parameter
)

# Parse Search Results
for hits in results:
    for hit in hits:
        print(f"ID: {hit['id']}, Score (Cosine): {hit['distance']}")
        print(f"Payload: {hit['entity']}")

# 2. Querying (Scalar filtering without vector similarity)
records = client.query(
    collection_name="products_collection",
    filter="id in [1, 2, 3]",
    output_fields=["category"]
)
print("Query output:", records)
```

---

## 9.4.2.6 Search Iterators

For processing massive result sets without overloading memory, Milvus supports **Search Iterators** to fetch results page-by-page:

```python
iterator = client.get_search_iterator(
    collection_name="products_collection",
    data=[query_vector],
    batch_size=10,
    output_fields=["category"]
)

# Fetch pages
while True:
    result_page = iterator.next()
    if not result_page:
        break
    print(f"Fetched {len(result_page)} items...")
```
