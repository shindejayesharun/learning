# Elasticsearch: Python Client & Dense Vector Search (k-NN)

Integrating `elasticsearch-py`, bulk helper streaming, and dense vector similarity search (k-NN) for AI RAG systems.

---

## 1. Async Python Client (`elasticsearch-py`)

```python
import asyncio
from elasticsearch import AsyncElasticsearch, helpers

async def main():
    es = AsyncElasticsearch("http://localhost:9200", basic_auth=("elastic", "secret"))
    
    # Bulk Indexing
    actions = [
        {"_index": "articles", "_id": i, "title": f"Article {i}", "content": "Sample content..."}
        for i in range(100)
    ]
    await helpers.async_bulk(es, actions)
    
    # Query Execution
    response = await es.search(
        index="articles",
        query={"match": {"title": "Article 42"}}
    )
    print(response["hits"]["hits"])
    await es.close()

asyncio.run(main())
```

---

## 2. Dense Vector k-NN Search in Elasticsearch

```python
# Create Vector Index Mapping
mapping = {
    "mappings": {
        "properties": {
            "title": {"type": "text"},
            "vector_embedding": {
                "type": "dense_vector",
                "dims": 1536,
                "index": True,
                "similarity": "cosine"
            }
        }
    }
}

# Perform k-NN Similarity Search Query
knn_query = {
    "knn": {
        "field": "vector_embedding",
        "query_vector": [0.012, -0.045, ...],  # 1536 floats
        "k": 5,
        "num_candidates": 100
    }
}
```
