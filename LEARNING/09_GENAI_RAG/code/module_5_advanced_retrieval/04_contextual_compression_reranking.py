import os
from langchain_community.vectorstores import Milvus
from langchain_community.embeddings import HuggingFaceEmbeddings
from langchain_core.documents import Document
from langchain.retrievers import ContextualCompressionRetriever

# We use a HuggingFace CrossEncoder for re-ranking instead of Cohere to avoid needing another API key
from langchain_community.cross_encoders import HuggingFaceCrossEncoder
from langchain.retrievers.document_compressors import CrossEncoderReranker

print("-" * 50)
print("MODULE 5 - CONTEXTUAL COMPRESSION & RE-RANKING")
print("Problem: Vector DBs use 'Bi-Encoders' (fast, but compare vectors in isolation).")
print("They often return documents that use similar words but have the WRONG context.")
print("Solution: Retrieve 20 documents quickly using the Vector DB (Bi-Encoder),")
print("then pass them through a 'Cross-Encoder' (slow, highly accurate) to re-score and keep only the top 3.")
print("-" * 50)

# Dummy documents (some are relevant to 'apple fruit', some to 'apple company')
docs = [
    Document(page_content="Apple announced the new iPhone today.", metadata={"id": 1}),
    Document(page_content="I ate a delicious red apple for breakfast.", metadata={"id": 2}),
    Document(page_content="Apple's stock price hit an all-time high.", metadata={"id": 3}),
    Document(page_content="Granny Smith apples are great for baking pies.", metadata={"id": 4}),
    Document(page_content="The new Apple silicon chips are incredibly fast.", metadata={"id": 5})
]

try:
    print("\n1. Setting up base Vector Store Retriever (Fetching top 5)...")
    embeddings = HuggingFaceEmbeddings(model_name="all-MiniLM-L6-v2")
    vector_store = Milvus.from_documents(
        docs, embeddings,
        connection_args={"uri": "./milvus_rerank.db"},
        collection_name="rerank_demo",
        drop_old=True
    )
    # The base retriever gets many documents (high recall)
    base_retriever = vector_store.as_retriever(search_kwargs={"k": 5})
    
    print("\n2. Setting up Cross-Encoder Re-ranker (Keeping top 2)...")
    # A Cross-Encoder takes BOTH the query and the document at the same time and outputs a relevance score.
    # It is much more accurate than cosine similarity.
    cross_encoder = HuggingFaceCrossEncoder(model_name="cross-encoder/ms-marco-MiniLM-L-6-v2")
    compressor = CrossEncoderReranker(model=cross_encoder, top_n=2)
    
    # We wrap the base retriever with the compressor
    compression_retriever = ContextualCompressionRetriever(
        base_compressor=compressor, 
        base_retriever=base_retriever
    )
    
    query = "Tell me about the technology company that makes phones."
    print(f"\nUser Query: '{query}'")
    
    print("\n--- RESULTS WITHOUT RE-RANKING (Base Retriever) ---")
    base_results = base_retriever.invoke(query)
    for i, doc in enumerate(base_results):
        print(f"Result {i+1}: {doc.page_content}")
        
    print("\n--- RESULTS WITH RE-RANKING (Compression Retriever) ---")
    # This will fetch 5, re-score them using the Cross-Encoder, and return the top 2
    compressed_results = compression_retriever.invoke(query)
    for i, doc in enumerate(compressed_results):
        print(f"Result {i+1}: {doc.page_content}")
        
except Exception as e:
    print(f"\nError: {e}")
    print("You may need to run 'pip install sentence-transformers'")

print("\nSummary: Re-ranking is the single most effective way to improve RAG accuracy. Always fetch more documents than you need (e.g., k=20) and re-rank them down to the top 3-5 before feeding them to the LLM.")
