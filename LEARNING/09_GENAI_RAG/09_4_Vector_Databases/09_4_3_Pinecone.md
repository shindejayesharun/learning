# 9.4.3 Pinecone Vector Database Deep Dive

Pinecone is a managed cloud-native vector database designed to support large-scale vector operations with low latency. This guide details index management (serverless vs pod-based), document upserting with metadata payloads, metadata filtering, and multi-tenant namespaces using the modern `pinecone` Python SDK.

---

## 9.4.3.1 Setup & Initialization

First, install the client (`pip install pinecone`).

```python
import os
from pinecone import Pinecone, ServerlessSpec, PodSpec

# Initialize Pinecone Client
pc = Pinecone(api_key=os.environ.get("PINECONE_API_KEY"))
```

---

## 9.4.3.2 Index Management (Serverless vs. Pod-based)

Pinecone supports two architecture modes:
1.  **Serverless**: Scaling compute and storage independently. Ideal for dynamic workloads where index sizes change frequently (billed purely by read/write queries and storage).
2.  **Pod-based**: High-performance deployments where raw compute instances (pods) are reserved (billed at hourly rates per active pod).

```python
# 1. Create a Serverless Index (HNSW-based under the hood)
pc.create_index(
    name="ecommerce-index",
    dimension=1536, # E.g., text-embedding-3-small
    metric="cosine", # Metric options: cosine, euclidean, dotproduct
    spec=ServerlessSpec(
        cloud="aws",
        region="us-east-1"
    )
)

# 2. Describe and List active indexes
active_indexes = pc.list_indexes()
print("My Indexes:", [idx.name for idx in active_indexes])

index_info = pc.describe_index("ecommerce-index")
print(f"Index State: {index_info.status.state}") # Output: Ready

# 3. Connect to the active index
index = pc.Index("ecommerce-index")

# 4. Delete the index
# pc.delete_index("ecommerce-index")
```

---

## 9.4.3.3 Upserting Vectors with Metadata

Pinecone expects vectors to be formatted with a unique string ID, a float vector list, and optional JSON metadata dictionaries.

```python
# Create connection to index
index = pc.Index("ecommerce-index")

# Prepare payload
records = [
    {
        "id": "prod_1",
        "values": [0.15] * 1536, # Example dummy vector
        "metadata": {
            "category": "electronics",
            "price": 299.99,
            "on_sale": True,
            "colors": ["black", "silver"]
        }
    },
    {
        "id": "prod_2",
        "values": [-0.08] * 1536,
        "metadata": {
            "category": "apparel",
            "price": 49.99,
            "on_sale": False,
            "colors": ["red", "blue"]
        }
    }
]

# 1. Upsert Data (Writes/Updates records)
upsert_response = index.upsert(vectors=records)
print("Upsert results:", upsert_response) # Output: {'upserted_count': 2}

# 2. Fetch records by ID directly
fetched = index.fetch(ids=["prod_1"])
print("Fetched Metadata:", fetched["vectors"]["prod_1"]["metadata"])
```

---

## 9.4.3.4 Vector Querying & Metadata Filtering

Pinecone supports rich metadata queries to filter vector neighborhoods before scoring.

```python
# Define query vector
query_vector = [0.12] * 1536

# Query index combining similarity search with boolean metadata matching
results = index.query(
    vector=query_vector,
    top_k=2,
    include_values=False,
    include_metadata=True, # Retrieve JSON payload
    # Metadata query expression using MongoDB-like operators
    filter={
        "category": {"$eq": "electronics"},
        "price": {"$lt": 500.00},
        "on_sale": {"$eq": True}
    }
)

# Parse query matches
for match in results["matches"]:
    print(f"ID: {match['id']}, Score: {match['score']}")
    print(f"Metadata: {match['metadata']}")
```

---

## 9.4.3.5 Multi-Tenant Isolation with Namespaces

**Namespaces** allow partition-level isolation within a single Pinecone index. Queries inside one namespace are completely isolated from all other namespaces, saving indexing costs by avoiding creating separate physical indexes.

*   *Typical Use Case*: SaaS applications hosting multi-tenant database systems where each customer's data must be completely insulated.

```python
# 1. Upsert records into specific Tenant namespace
index.upsert(
    vectors=records,
    namespace="tenant-acme-corp"
)

# 2. Query within that specific Namespace only
results_acme = index.query(
    vector=query_vector,
    top_k=5,
    namespace="tenant-acme-corp",
    include_metadata=True
)
print("ACME Tenant results:", results_acme["matches"])

# 3. Querying without the namespace will search the default empty namespace,
# which returns no results from tenant-acme-corp
results_default = index.query(vector=query_vector, top_k=5)
print("Default namespace results count:", len(results_default["matches"])) # Output: 0

# 4. Delete namespace content
# index.delete(delete_all=True, namespace="tenant-acme-corp")
```
