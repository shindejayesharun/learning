# %% [markdown]
# # Module 1: Ingestion, Chunking, and Embeddings (Step-by-Step)
# This interactive tutorial covers the first phase of the RAG pipeline: preparing raw data and vectorizing it.
# We will compare different options, run implementations side-by-side, and explore code optimizations.
#
# Let's start by importing the necessary libraries.

# %%
import os
import sys
from typing import Iterator
from langchain_core.document_loaders import BaseLoader
from langchain_core.documents import Document

print("Imports completed successfully!")

# %% [markdown]
# ## 1. Document Loaders
# Document Loaders read various file streams and convert them into LangChain `Document` objects.
# A `Document` contains two main properties:
# 1. `page_content`: The raw text string.
# 2. `metadata`: A Python dictionary containing attributes (e.g. source, page index, creation date).
#
# Let's compare standard loader options:
# - **PyMuPDFLoader (fitz)**: Super fast, reads digital text, returns one Document per page.
# - **PDFPlumberLoader**: Slower, but excels at table structure parsing and keeping columns clean.
# - **WebBaseLoader**: Scrapes single web pages using BeautifulSoup.
# - **RecursiveUrlLoader**: Crawls web pages to a specific depth.
#
# Let's implement a **Custom Loader** by subclassing `BaseLoader`. This is vital when loading data
# from APIs, custom JSON layouts, or database tables.

# %%
class CustomSQLMockLoader(BaseLoader):
    """
    A custom loader that simulates reading rows from a relational database and 
    streaming them out as LangChain Documents using standard lazy_load generator patterns.
    """
    def __init__(self, table_name: str):
        self.table_name = table_name

    def lazy_load(self) -> Iterator[Document]:
        # Simulating SQL database records
        db_records = [
            {
                "id": 101,
                "text": "Product specifications: The model X-90 uses 24V DC input and has short-circuit protection.",
                "category": "hardware"
            },
            {
                "id": 102,
                "text": "Return Policy: Customers can return unopened items within 30 days for a full refund.",
                "category": "legal"
            }
        ]
        
        for record in db_records:
            # Yielding a Document for each database row
            yield Document(
                page_content=record["text"],
                metadata={
                    "id": record["id"],
                    "category": record["category"],
                    "source": f"db_table_{self.table_name}"
                }
            )

# Instantiate and test our custom loader
loader = CustomSQLMockLoader(table_name="kb_articles")
docs = list(loader.lazy_load())

for idx, doc in enumerate(docs):
    print(f"\nDocument {idx+1}:")
    print(f"Content: {doc.page_content}")
    print(f"Metadata: {doc.metadata}")

# %% [markdown]
# ## 2. Text Splitters (Chunking Strategies)
# Since LLMs have context limits and search engines work best with highly focused segments,
# we need to split documents into "chunks".
#
# Let's compare three splitters:
# 1. **Recursive Character Text Splitter (Default/Best Practice)**:
#    Recursively cuts text using separators like paragraphs (`\n\n`), sentences (`\n`), and spaces (` `).
#    It tries to keep blocks together until they reach `chunk_size`.
# 2. **Semantic Chunking**:
#    Splits based on semantic distance. Converts sentences to embeddings, computes distances,
#    and places breakpoints where sentences deviate significantly.
# 3. **Markdown Header Splitter**:
#    Triggers splits on markdown headers (`#`, `##`, etc.) keeping header metadata on the chunk.

# %%
from langchain_text_splitters import RecursiveCharacterTextSplitter

# Mock document content mimicking a long article
sample_text = (
    "Overview of Neural Networks.\n\n"
    "Artificial neural networks (ANNs) are computing systems inspired by biological brains. "
    "They consist of interconnected nodes called neurons. Neurons are structured in layers. "
    "An input layer receives features, hidden layers learn patterns, and an output layer predicts values.\n\n"
    "Training Algorithms.\n\n"
    "Neural networks are trained using backpropagation. In backpropagation, the model calculates the gradient "
    "of the loss function with respect to weights. It adjusts weights using optimization algorithms like Gradient Descent, "
    "Adam, or RMSprop. This process runs iteratively across many epochs to minimize the validation error rate."
)

print("Sample text size in characters:", len(sample_text))

# Let's configure Recursive Character Text Splitter
# We want chunk size of 150 chars with 30 chars overlap.
splitter = RecursiveCharacterTextSplitter(
    chunk_size=150,
    chunk_overlap=30,
    length_function=len
)

chunks = splitter.split_text(sample_text)

print(f"\nCreated {len(chunks)} chunks using RecursiveCharacterTextSplitter:")
for idx, chunk in enumerate(chunks):
    print(f"--- Chunk {idx+1} (Length: {len(chunk)}) ---")
    print(repr(chunk)) # Show layout exactly

# %% [markdown]
# ### Understanding Chunk Overlap
# Notice how Chunk 2 ends with words that are repeated at the beginning of Chunk 3.
# **Why do we need overlap?**
# Without overlap, if a sentence is split exactly in half, the semantic context of both halves
# is corrupted. An overlap ensures that transitions, relationships, and keywords are preserved.

# %% [markdown]
# ## 3. Table Extraction and Cleaning
# Standard loaders extract text line-by-line, causing tabular data columns to merge into an 
# unreadable string. For production RAG, tables should be extracted using libraries like `pdfplumber`,
# formatted into Markdown Tables, and then chunked separately.
#
# Below is a simulation showing how column strings are converted into a structured Markdown representation.

# %%
# Mock table data structure extracted from a PDF reader
raw_pdf_table = [
    ["Component", "Voltage", "Operating Temp"],
    ["Regulator A", "24V", "0-45C"],
    ["Controller B", "5V", "-10 to 60C"],
]

def format_table_as_markdown(table_data):
    """Converts a raw nested list table into clean, readable Markdown syntax."""
    if not table_data:
        return ""
    
    headers = table_data[0]
    rows = table_data[1:]
    
    # Generate markdown headers boundary
    md = f"| {' | '.join(str(h) for h in headers)} |\n"
    md += f"| {' | '.join(['---'] * len(headers))} |\n"
    
    # Generate rows
    for row in rows:
        md += f"| {' | '.join(str(r) for r in row)} |\n"
        
    return md

markdown_table = format_table_as_markdown(raw_pdf_table)
print("Extracted Table converted to Markdown for context insertion:")
print(markdown_table)

# %% [markdown]
# ## 4. Embedding Strategies & Model Options
# An embedding model converts text chunks into lists of decimal numbers (vectors).
# Similarity is evaluated in high-dimensional vector space.
#
# Let's compare options:
# 1. **text-embedding-3-small (OpenAI)**: 1536 dimensions. Very low cost ($0.02 / 1M tokens), high speed.
# 2. **text-embedding-3-large (OpenAI)**: 3072 dimensions. Best semantic density ($0.13 / 1M tokens).
# 3. **bge-large-en-v1.5 (Local/HF)**: 1024 dimensions. Leading open weights model. Requires local GPU/VRAM.
# 4. **all-MiniLM-L6-v2 (Local/HF)**: 384 dimensions. Extremely lightweight, ideal for low resources.
#
# Let's write a mock embedding helper to demonstrate the math of vector similarity.

# %%
import numpy as np

# Simple mock embedding function generating random normalized vector dimensions
def mock_get_embedding(text: str, dimension: int = 1536) -> np.ndarray:
    """Returns a normalized mock vector representing text embedding."""
    # Seed based on string hash for deterministic outputs
    seed = abs(hash(text)) % (2**32)
    rng = np.random.default_rng(seed)
    
    vec = rng.standard_normal(dimension)
    norm = np.linalg.norm(vec)
    return vec / norm if norm > 0 else vec

# Generate vectors
vec_query = mock_get_embedding("What is the input voltage of Model X?")
vec_match = mock_get_embedding("Product specs: Model X runs on 24V power.")
vec_irrelevant = mock_get_embedding("Our return policy allows items back in 30 days.")

# Cosine similarity calculation (Dot product of normalized vectors)
sim_match = np.dot(vec_query, vec_match)
sim_irrelevant = np.dot(vec_query, vec_irrelevant)

print(f"Cosine Similarity (Query vs. Relevant spec): {sim_match:.4f}")
print(f"Cosine Similarity (Query vs. Return Policy): {sim_irrelevant:.4f}")

# %% [markdown]
# ## 5. Matryoshka Embeddings
# Matryoshka Representation Learning (MRL) trains models to pack the most important
# information into the *first* dimensions of the vector. 
#
# **Why?**
# Instead of storing 1536 float values per chunk, we can truncate the vector down to 256 or 512 dimensions.
# This cuts Vector DB storage costs and increases query performance by up to 80% while retaining ~95%+ accuracy.
#
# Let's demonstrate Matryoshka slicing:

# %%
# Simulate text-embedding-3-large output (3072 dimensions)
full_vector = mock_get_embedding("Database configuration settings", dimension=3072)
print("Full Embedding Vector dimensions:", full_vector.shape[0])

# Slice the vector down to Matryoshka levels
truncated_512 = full_vector[:512]
# Normalize the sliced vector to preserve length metrics
truncated_512 = truncated_512 / np.linalg.norm(truncated_512)

truncated_256 = full_vector[:256]
truncated_256 = truncated_256 / np.linalg.norm(truncated_256)

print("Truncated 512 Vector dimensions:", truncated_512.shape[0])
print("Truncated 256 Vector dimensions:", truncated_256.shape[0])

# Let's run similarity comparisons with Matryoshka
query_full = mock_get_embedding("How to configure databases", dimension=3072)
query_512 = query_full[:512]
query_512 = query_512 / np.linalg.norm(query_512)

sim_full = np.dot(full_vector, query_full)
sim_512 = np.dot(truncated_512, query_512)

print(f"\nCosine Similarity with 3072 dimensions: {sim_full:.4f}")
print(f"Cosine Similarity with 512 dimensions:  {sim_512:.4f}")
print(f"Difference: {abs(sim_full - sim_512):.4f} (Minimal loss of similarity context!)")
