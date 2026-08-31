import os
from langchain_core.documents import Document

print("-" * 50)
print("MODULE 3 - VECTOR DATABASES (MILVUS)")
print("Milvus is an open-source, highly scalable vector database.")
print("It is designed for massive scale (billions of vectors), unlike local DBs like Chroma.")
print("We will use Milvus Lite here, which runs locally without Docker for easy testing.")
print("-" * 50)

# Dummy documents
docs = [
    Document(page_content="Milvus is a vector database built for GenAI applications.", metadata={"source": "doc1", "category": "database"}),
    Document(page_content="RAG pipelines combine retrieval with LLM generation.", metadata={"source": "doc2", "category": "ai"}),
    Document(page_content="LangChain provides a standard interface for many vector stores.", metadata={"source": "doc3", "category": "framework"})
]

try:
    from langchain_community.embeddings import HuggingFaceEmbeddings
    from langchain_milvus import Milvus
    
    embeddings = HuggingFaceEmbeddings(model_name="all-MiniLM-L6-v2")
    
    # Connection string for Milvus Lite (creates a local file)
    CONNECTION_URI = "./milvus_demo.db"
    COLLECTION_NAME = "rag_demo_collection"
    
    print(f"\n1. Initializing Milvus Database at {CONNECTION_URI}...")
    
    # Create the vector store and ingest documents
    vector_store = Milvus.from_documents(
        docs,
        embeddings,
        connection_args={"uri": CONNECTION_URI},
        collection_name=COLLECTION_NAME,
        drop_old=True # Drop collection if it already exists for this demo
    )
    
    print("Documents ingested successfully into Milvus!")
    
    print("\n2. Performing Semantic Search in Milvus")
    query = "What is used for storing embeddings at scale?"
    
    # search kwargs (k=2 returns top 2 results)
    results = vector_store.similarity_search(query, k=2)
    
    for i, res in enumerate(results):
        print(f"\nResult {i+1}:")
        print(f"Content: {res.page_content}")
        print(f"Metadata: {res.metadata}")
        
    print("\n3. Performing Metadata-Filtered Search")
    print("Milvus supports complex boolean filtering on metadata.")
    
    # Filter by category = 'framework'
    expr = "category == 'framework'"
    filtered_results = vector_store.similarity_search("database", expr=expr)
    
    print(f"\nFiltered Result (where category='framework'):")
    if filtered_results:
        print(filtered_results[0].page_content)
        
except ImportError as e:
    print(f"Missing dependency: {e}. Run 'pip install pymilvus langchain-milvus sentence-transformers'.")


print("\n" + "="*50)
print("HOW IT COMPARES TO OTHERS:")
print("1. ChromaDB: Easiest for local prototyping. Very simple setup (`Chroma.from_documents()`). But not meant for massive distributed production loads.")
print("2. FAISS: A library by Facebook. It's an index, not a true database (no CRUD operations out-of-the-box). Extremely fast for purely local memory searches.")
print("3. Milvus (This demo): Industry standard for massive production scale. You can run it locally (Milvus Lite) or scale it to Kubernetes clusters.")
