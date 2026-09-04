# 9.4.5 Chroma & Weaviate Deep Dive

This guide covers two distinct vector database architectures: **Chroma** (a lightweight, embeddable database ideal for development and edge devices) and **Weaviate** (an enterprise graph-based vector database supporting semantic references and custom vectorizer modules).

---

# PART 1: Chroma Vector Database

Chroma operates as an embedded vector database that runs inside your Python application, requiring no external database services.

## 9.4.5.1 Chroma Setup (Ephemeral vs. Persistent)

Chroma supports three connection modes:
1.  **Ephemeral**: In-memory storage, data is lost when Python process exits.
2.  **Persistent**: Saves database state to a local directory.
3.  **HTTP Client**: Connects to a standalone Chroma server (`chroma run --path ./db`).

```python
import chromadb
from chromadb.utils import embedding_functions

# 1. Ephemeral Client (In-memory)
client = chromadb.EphemeralClient()

# 2. Persistent Client (Saves to Disk)
# client = chromadb.PersistentClient(path="./chroma_db")

# 3. Configure OpenAI Embedding Function
openai_ef = embedding_functions.OpenAIEmbeddingFunction(
    api_key=os.environ.get("OPENAI_API_KEY"),
    model_name="text-embedding-3-small"
)

# 4. Create or Get Collection
collection = client.get_or_create_collection(
    name="documents_collection",
    embedding_function=openai_ef
)
```

## 9.4.5.2 Chroma CRUD Operations & Metadata Filters

```python
# 1. Add Documents (Chroma handles embedding generation automatically via openai_ef)
collection.add(
    documents=["HNSW indexes are fast.", "ASIC chips are highly specialized."],
    metadatas=[{"category": "tech", "priority": 1}, {"category": "hardware", "priority": 2}],
    ids=["doc_1", "doc_2"]
)

# 2. Query Collection with Metadata Filtering (Where Operators)
results = collection.query(
    query_texts=["Is there information on hardware?"],
    n_results=1,
    # Scalar filters
    where={
        "$and": [
            {"category": {"$eq": "hardware"}},
            {"priority": {"$gte": 2}}
        ]
    }
)

print("Query Results:")
for doc, metadata in zip(results["documents"][0], results["metadatas"][0]):
    print(f"Doc: {doc}, Metadata: {metadata}")

# 3. Update Document
collection.update(
    ids=["doc_1"],
    documents=["HNSW multi-layer graphs are extremely fast."],
    metadatas=[{"category": "tech", "priority": 3}]
)

# 4. Delete Document
collection.delete(ids=["doc_2"])
```

---

# PART 2: Weaviate Vector Database

Weaviate maps data objects to customizable **Collections** (formerly Classes) and can integrate third-party **Modules** (e.g., HuggingFace, OpenAI) to vectorize data dynamically on insert. Weaviate `v4` python SDK uses type-safe queries.

## 9.4.5.3 Weaviate Collections & Properties Schema Definition

Initialize Weaviate and define a data Collection schema:

```python
import os
import weaviate
import weaviate.classes as wvc

# 1. Initialize client using modern v4 API
client = weaviate.connect_to_local(
    headers={
        "X-OpenAI-API-Key": os.environ.get("OPENAI_API_KEY") # Pass key for auto-vectorization
    }
)

# 2. Define Collection Schema Class
client.collections.create(
    name="Article",
    # Define vectorizer module configuration (Auto-vectorizes texts on insert)
    vectorizer_config=wvc.config.Configure.Vectorizer.text2vec_openai(
        model="small",
        type_="text"
    ),
    properties=[
        wvc.config.Property(name="title", data_type=wvc.config.DataType.TEXT),
        wvc.config.Property(name="content", data_type=wvc.config.DataType.TEXT),
        wvc.config.Property(name="author", data_type=wvc.config.DataType.TEXT)
    ]
)
```

## 9.4.5.4 Weaviate CRUD & Hybrid Queries

```python
# Connect to collection
articles = client.collections.get("Article")

# 1. Insert Data (Vectorizer converts title and content to vectors automatically)
uuid = articles.insert(
    properties={
        "title": "Introduction to RAG",
        "content": "Retrieval-Augmented Generation combines queries with context docs.",
        "author": "Alice"
    }
)
print("Inserted UUID:", uuid)

# 2. Hybrid Querying (Vector search combined with keyword BM25 search)
response = articles.query.hybrid(
    query="RAG document systems",
    alpha=0.5, # 0.0 = Pure BM25 Keyword, 1.0 = Pure Vector Search
    limit=2,
    # Metadata filter expression
    filters=wvc.query.Filter.by_property("author").equal("Alice")
)

# Parse response
for o in response.objects:
    print(f"Title: {o.properties['title']}")
    print(f"Content: {o.properties['content']}")
    print(f"UUID: {o.uuid}")

# 3. Clean up client connection
client.close()
```

## 9.4.5.5 Graph Relations in Weaviate (Cross-References)

Weaviate allows establishing **cross-reference relations** between data classes, representing semantic properties as a graph:

```python
# Define reference property from 'Article' to another collection 'Author'
client.collections.get("Article").config.add_reference(
    wvc.config.ReferenceProperty(
        name="writtenBy",
        target_collection="Author"
    )
)

# Inserting reference linking Article to Author uuid
articles.data.reference_add(
    from_uuid=article_uuid,
    from_property_name="writtenBy",
    to_uuid=author_uuid
)
```
