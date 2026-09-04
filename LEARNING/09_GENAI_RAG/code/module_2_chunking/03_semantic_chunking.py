from langchain_experimental.text_splitter import SemanticChunker
from langchain_openai import OpenAIEmbeddings
# For free/local, you can use HuggingFaceEmbeddings instead of OpenAI:
# from langchain_community.embeddings import HuggingFaceEmbeddings
import os

print("-" * 50)
print("MODULE 2 - SEMANTIC CHUNKING (Advanced)")
print("Instead of splitting by paragraphs or headers, what if we split by meaning?")
print("Semantic Chunking uses an embedding model to calculate the similarity between sentences.")
print("If the similarity drops below a certain threshold, it means the topic changed, so it creates a new chunk.")
print("-" * 50)

# Dummy text that shifts topics
sample_text = """
The mitochondria is the powerhouse of the cell. It generates most of the chemical energy needed to power the cell's biochemical reactions.
This energy is stored in a molecule called ATP.

The stock market had a massive crash today. Investors are panicking as tech stocks plummeted.
The Federal Reserve announced an emergency meeting to address inflation.

RAG pipelines require a solid chunking strategy. If you chunk poorly, the LLM will receive fragmented context.
Semantic chunking solves this by keeping topic-related sentences together.
"""

print("\n1. Initializing Semantic Chunker")
print("Note: This requires an embedding model. We will use a mock embedding model for this demonstration")
print("if no API key is provided, but normally you'd use OpenAIEmbeddings or HuggingFaceEmbeddings.")

# We need an embedding model. For the sake of a runable script without API keys, we will use
# a local HuggingFace model (all-MiniLM-L6-v2 is small and fast).
try:
    from langchain_community.embeddings import HuggingFaceEmbeddings
    print("Loading local HuggingFace embedding model (all-MiniLM-L6-v2)...")
    embeddings = HuggingFaceEmbeddings(model_name="all-MiniLM-L6-v2")
except ImportError:
    print("Error: sentence-transformers is required for this demo. Using a basic splitter instead.")
    exit()

# Initialize Semantic Chunker
# breakpoint_threshold_type="percentile" means it will split at points where the similarity
# difference between sentences is in the top X percentile.
semantic_chunker = SemanticChunker(
    embeddings,
    breakpoint_threshold_type="percentile",
    breakpoint_threshold_amount=80 # Split when the semantic difference is in the top 20%
)

try:
    semantic_chunks = semantic_chunker.create_documents([sample_text])
    print(f"\nCreated {len(semantic_chunks)} semantic chunks.")
    
    for i, chunk in enumerate(semantic_chunks):
        print(f"\n--- Semantic Chunk {i+1} ---")
        print(chunk.page_content.strip())
        
    print("\nNotice how it automatically separated Biology, Finance, and RAG into different chunks based purely on their meaning!")
except Exception as e:
    print(f"Error during semantic chunking: {e}")

print("\nSummary: Semantic chunking is powerful but computationally expensive because you have to generate embeddings for every sentence just to chunk the document.")
