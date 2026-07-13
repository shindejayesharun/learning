# Complete Guide to RAG (Retrieval-Augmented Generation)

## 📚 Table of Contents
1. [What is RAG?](#1-what-is-rag)
2. [Why RAG is Needed](#2-why-rag-is-needed)
3. [RAG Architecture Deep Dive](#3-rag-architecture-deep-dive)
4. [Document Processing](#4-document-processing)
5. [Chunking Strategies](#5-chunking-strategies)
6. [Embeddings](#6-embeddings)
7. [Vector Databases](#7-vector-databases)
8. [Retrieval Strategies](#8-retrieval-strategies)
9. [Reranking](#9-reranking)
10. [Advanced RAG Techniques](#10-advanced-rag-techniques)
11. [Evaluation](#11-evaluation)
12. [Practical Implementation](#12-practical-implementation)
13. [Challenges & Solutions](#13-challenges--solutions)

---

## 1. What is RAG?

**RAG** combines **information retrieval** with **text generation** to create more accurate, contextual, and up-to-date responses from LLMs.

```
┌─────────────────────────────────────────────────────────────────┐
│                         SIMPLE LLM                              │
│  User Question ──→ LLM (trained data only) ──→ Answer           │
│  Problem: No access to private/recent data                      │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                            RAG                                  │
│                                                                  │
│  User Question ──→ [Retrieve] ──→ [Augment] ──→ [Generate]       │
│                          ↓              ↓                        │
│                   Knowledge Base    LLM + Context                 │
│                          ↓              ↓                        │
│                   Relevant Docs    Grounded Answer               │
└─────────────────────────────────────────────────────────────────┘
```

### The Three Pillars of RAG

| Pillar | Function | Key Question |
|--------|----------|--------------|
| **Retrieve** | Find relevant information | "What do I know about this?" |
| **Augment** | Combine context with query | "How does this help answer?" |
| **Generate** | Produce final response | "What should I say?" |

---

## 2. Why RAG is Needed

### Limitations of Pure LLMs

```python
# Problems RAG Solves
problems = {
    "knowledge_cutoff": "Training data has a fixed date (can't answer recent questions)",
    "hallucination": "May generate plausible but false information",
    "no_private_data": "Can't access your company's internal documents",
    "no_attribution": "Can't provide sources for claims",
    "cost_of_finetuning": "Updating knowledge requires expensive retraining",
    "memory_limitations": "Can't store large amounts of factual information accurately"
}
```

### RAG vs Fine-tuning

| Aspect | RAG | Fine-tuning |
|--------|-----|-------------|
| **Knowledge Updates** | Update database instantly | Requires retraining |
| **Cost** | Lower ongoing cost | High training cost |
| **Data Privacy** | Better control | Data baked into model |
| **Hallucination** | Reduced (grounded) | Still possible |
| **Use Case** | Factual Q&A | Style/behavior change |
| **Citation** | Easy to provide | Difficult |

---

## 3. RAG Architecture Deep Dive

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                           RAG SYSTEM ARCHITECTURE                            │
└─────────────────────────────────────────────────────────────────────────────┘

                    ┌──────────────────────┐
                    │   DATA SOURCES       │
                    │  PDF, Web, DB, API   │
                    └──────────┬───────────┘
                               │
                               ▼
┌──────────────────────────────────────────────────────────────────────────────┐
│                          INGESTION PIPELINE                                   │
│  ┌─────────────┐   ┌─────────────┐   ┌─────────────┐   ┌─────────────┐       │
│  │   LOADER    │──▶│  EXTRACTOR  │──▶│  SPLITTER   │──▶│  EMBEDDER   │       │
│  │ (Load docs) │   │ (Parse text)│   │  (Chunks)   │   │(Vectorize)  │       │
│  └─────────────┘   └─────────────┘   └─────────────┘   └──────┬──────┘       │
│                                                                │              │
└────────────────────────────────────────────────────────────────│──────────────┘
                                                                 │
                                                                 ▼
                    ┌──────────────────────────────────────┐
                    │         VECTOR DATABASE               │
                    │  ┌─────────────────────────────────┐  │
                    │  │  Chunk 1 │ Embedding 1 │ Meta   │  │
                    │  │  Chunk 2 │ Embedding 2 │ Meta   │  │
                    │  │  Chunk 3 │ Embedding 3 │ Meta   │  │
                    │  │    ...   │    ...      │  ...   │  │
                    │  └─────────────────────────────────┘  │
                    └──────────────────┬───────────────────┘
                                       │
                                       ▼
┌──────────────────────────────────────────────────────────────────────────────┐
│                           QUERY PIPELINE                                     │
│                                                                              │
│   User Query                                                                 │
│       │                                                                      │
│       ▼                                                                      │
│  ┌─────────────┐   ┌─────────────┐   ┌─────────────┐   ┌─────────────┐       │
│  │   QUERY     │──▶│  RETRIEVER  │──▶│  RERANKER   │──▶│  CONTEXT    │       │
│  │ TRANSFORM   │   │ (Top-K)     │   │ (Reorder)   │   │  BUILDER    │       │
│  └─────────────┘   └─────────────┘   └─────────────┘   └──────┬──────┘       │
│                                                                │              │
└────────────────────────────────────────────────────────────────│──────────────┘
                                                                 │
                                                                 ▼
                    ┌──────────────────────────────────────┐
                    │              LLM                      │
                    │   Prompt + Context + Question         │
                    │              │                        │
                    │              ▼                        │
                    │         Response                     │
                    └──────────────────────────────────────┘
```

---

## 4. Document Processing

### 4.1 Document Loaders

```python
# Different loaders for different formats
from langchain.document_loaders import (
    PyPDFLoader,           # PDF files
    TextLoader,            # Plain text
    Docx2txtLoader,        # Word documents
    UnstructuredHTMLLoader,# HTML pages
    CSVLoader,             # CSV files
    WebBaseLoader,         # Web pages
    SeleniumURLLoader,     # JavaScript-rendered pages
    RecursiveUrlLoader,    # Crawl websites
    PostgreSQLLoader,      # Databases
    NotionDBLoader,        # Notion
    ConfluenceLoader,      # Confluence
    GitLoader,             # Git repositories
)

# Example: Loading PDF
loader = PyPDFLoader("document.pdf")
pages = loader.load()

# Each page is a Document object with:
# - page_content: The text
# - metadata: {"source": "doc.pdf", "page": 1}
```

### 4.2 Document Extraction & Cleaning

```python
import re
from typing import List
from langchain.schema import Document

class DocumentCleaner:
    """Clean and normalize document text"""
    
    def __init__(self):
        self.patterns = {
            'extra_whitespace': r'\s+',
            'page_numbers': r'\n\s*\d+\s*\n',
            'headers_footers': r'(?m)^(.*?)\n-{3,}$',
            'special_chars': r'[^\w\s.,!?;:\-\(\)\[\]\'"]',
        }
    
    def clean(self, documents: List[Document]) -> List[Document]:
        cleaned_docs = []
        for doc in documents:
            text = doc.page_content
            
            # Remove extra whitespace
            text = re.sub(self.patterns['extra_whitespace'], ' ', text)
            
            # Remove page numbers (if applicable)
            # text = re.sub(self.patterns['page_numbers'], '\n', text)
            
            # Normalize line breaks
            text = re.sub(r'\n{3,}', '\n\n', text)
            
            # Strip leading/trailing whitespace
            text = text.strip()
            
            cleaned_doc = Document(
                page_content=text,
                metadata=doc.metadata
            )
            cleaned_docs.append(cleaned_doc)
        
        return cleaned_docs


# Advanced: Using specialized extractors for complex documents
class StructuredExtractor:
    """Extract structured data from unstructured documents"""
    
    def extract_tables(self, document: Document) -> List[dict]:
        """Extract tables from document"""
        # Using libraries like:
        # - camelot-py
        # - tabula-py
        # - pdfplumber
        # - unstructured
        pass
    
    def extract_images(self, document: Document) -> List[dict]:
        """Extract and OCR images"""
        # Using:
        # - pytesseract
        # - AWS Textract
        # - Google Document AI
        pass
```

### 4.3 Metadata Enrichment

```python
from datetime import datetime
from typing import Optional
import hashlib

class MetadataEnricher:
    """Add useful metadata to documents"""
    
    def enrich(self, documents: List[Document], 
               source_type: str,
               author: Optional[str] = None) -> List[Document]:
        
        enriched_docs = []
        for i, doc in enumerate(documents):
            # Create unique ID
            chunk_id = hashlib.md5(
                f"{doc.page_content}{i}".encode()
            ).hexdigest()[:12]
            
            # Enrich metadata
            metadata = {
                **doc.metadata,
                "chunk_id": chunk_id,
                "source_type": source_type,
                "author": author,
                "ingested_at": datetime.now().isoformat(),
                "char_count": len(doc.page_content),
                "word_count": len(doc.page_content.split()),
            }
            
            enriched_docs.append(Document(
                page_content=doc.page_content,
                metadata=metadata
            ))
        
        return enriched_docs


# Usage
enricher = MetadataEnricher()
docs = enricher.enrich(
    documents=pages,
    source_type="financial_report",
    author="Finance Team"
)
```

---

## 5. Chunking Strategies

### 5.1 Understanding Chunking

```
WHY CHUNKING MATTERS:
┌─────────────────────────────────────────────────────────────────┐
│                                                                  │
│  Too Large Chunks          Too Small Chunks          Optimal     │
│  ┌─────────────────┐      ┌──┐┌──┐┌──┐┌──┐       ┌────────┐    │
│  │                 │      │  ││  ││  ││  │       │        │    │
│  │  Noisy, loses   │      │  ││  ││  ││  │       │Focused,│    │
│  │  focus, exceeds  │      │Lo│ss│es│ c│ontext  │Context │    │
│  │  context window  │      │  ││  ││  ││  │       │rich    │    │
│  │                 │      └──┘└──┘└──┘└──┘       └────────┘    │
│  └─────────────────┘                                          │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘

TRADE-OFFS:
- Larger chunks: More context, but potentially less relevant
- Smaller chunks: More precise, but may lose context
- Overlap: Helps maintain context between chunks
```

### 5.2 Chunking Methods Comparison

```python
from langchain.text_splitter import (
    RecursiveCharacterTextSplitter,
    CharacterTextSplitter,
    TokenTextSplitter,
    MarkdownHeaderTextSplitter,
    HTMLHeaderTextSplitter,
    LatexTextSplitter,
    PythonCodeTextSplitter,
)

# ============================================================
# 1. RECURSIVE CHARACTER SPLITTER (Most Recommended)
# ============================================================
recursive_splitter = RecursiveCharacterTextSplitter(
    chunk_size=1000,           # Target size of each chunk
    chunk_overlap=200,         # Overlap between chunks
    length_function=len,       # How to measure length
    separators=[               # Priority order of separators
        "\n\n",                # Paragraph breaks (highest priority)
        "\n",                  # Line breaks
        ". ",                  # Sentences
        ", ",                  # Clauses
        " ",                   # Words
        "",                    # Characters (lowest priority)
    ],
)

# ============================================================
# 2. CHARACTER SPLITTER (Simple)
# ============================================================
character_splitter = CharacterTextSplitter(
    chunk_size=1000,
    chunk_overlap=200,
    separator="\n\n",  # Single separator
)

# ============================================================
# 3. TOKEN-BASED SPLITTER (For LLM context limits)
# ============================================================
token_splitter = TokenTextSplitter(
    chunk_size=500,        # In tokens
    chunk_overlap=50,
    encoding_name="cl100k_base",  # Tiktoken encoding
)

# ============================================================
# 4. MARKDOWN SPLITTER (Preserves structure)
# ============================================================
markdown_splitter = MarkdownHeaderTextSplitter(
    headers_to_split_on=[
        ("#", "Header 1"),
        ("##", "Header 2"),
        ("###", "Header 3"),
    ],
)

# ============================================================
# 5. SEMANTIC SPLITTER (AI-powered)
# ============================================================
from langchain_experimental.text_splitter import SemanticChunker
from langchain_openai import OpenAIEmbeddings

semantic_splitter = SemanticChunker(
    embeddings=OpenAIEmbeddings(),
    breakpoint_threshold_type="percentile",  # or "standard_deviation", "interquartile"
    breakpoint_threshold_amount=95,
)
```

### 5.3 Advanced Chunking Strategies

```python
class AdvancedChunkingStrategies:
    """Advanced chunking techniques for specific use cases"""
    
    # ============================================================
    # PROPOSITION-BASED CHUNKING
    # Break document into individual propositions/facts
    # ============================================================
    @staticmethod
    def proposition_chunking(document: Document, llm) -> List[Document]:
        """
        Decompose document into atomic facts/propositions
        Better for precise retrieval
        """
        prompt = f"""
        Decompose the following text into independent, 
        atomic propositions (facts). Each proposition should:
        - Be self-contained and meaningful
        - Preserve as much information as possible
        - Not depend on context from other propositions
        
        Text: {document.page_content}
        
        Output each proposition on a new line:
        """
        
        response = llm.invoke(prompt)
        propositions = response.content.split('\n')
        
        return [
            Document(
                page_content=prop.strip(),
                metadata={
                    **document.metadata,
                    "chunk_type": "proposition",
                    "proposition_index": i
                }
            )
            for i, prop in enumerate(propositions)
            if prop.strip()
        ]
    
    # ============================================================
    # PARENT-CHILD CHUNKING (Small-to-Big)
    # ============================================================
    @staticmethod
    def parent_child_chunking(
        documents: List[Document],
        parent_size: int = 2000,
        child_size: int = 400,
        child_overlap: int = 50
    ) -> tuple[List[Document], List[Document]]:
        """
        Create hierarchical chunks:
        - Parent chunks: Larger context for generation
        - Child chunks: Smaller pieces for precise retrieval
        
        Returns: (parent_chunks, child_chunks)
        """
        parent_splitter = RecursiveCharacterTextSplitter(
            chunk_size=parent_size,
            chunk_overlap=child_size
        )
        
        child_splitter = RecursiveCharacterTextSplitter(
            chunk_size=child_size,
            chunk_overlap=child_overlap
        )
        
        parent_chunks = parent_splitter.split_documents(documents)
        
        child_chunks = []
        for i, parent in enumerate(parent_chunks):
            children = child_splitter.split_documents([parent])
            for child in children:
                child.metadata["parent_id"] = i
                child.metadata["parent_chunk"] = parent.page_content
            child_chunks.extend(children)
        
        return parent_chunks, child_chunks
    
    # ============================================================
    # SENTENCE WINDOW RETRIEVAL
    # ============================================================
    @staticmethod
    def sentence_window_chunking(
        document: Document,
        window_size: int = 3
    ) -> List[Document]:
        """
        Each chunk is a single sentence,
        but metadata includes surrounding sentences for context
        """
        import nltk
        nltk.download('punkt')
        sentences = nltk.sent_tokenize(document.page_content)
        
        chunks = []
        for i, sentence in enumerate(sentences):
            # Get window of surrounding sentences
            start = max(0, i - window_size)
            end = min(len(sentences), i + window_size + 1)
            
            window_context = " ".join(sentences[start:end])
            
            chunks.append(Document(
                page_content=sentence,  # Only the sentence for embedding
                metadata={
                    **document.metadata,
                    "window_context": window_context,  # Full window for generation
                    "sentence_index": i
                }
            ))
        
        return chunks
    
    # ============================================================
    # DOCUMENT SUMMARY CHUNKING
    # ============================================================
    @staticmethod
    def summary_enriched_chunking(
        documents: List[Document],
        llm
    ) -> List[Document]:
        """
        Add summary to each chunk's metadata
        Helps with retrieval when summary matches query better
        """
        enriched_chunks = []
        
        for doc in documents:
            # Generate summary
            summary_prompt = f"""
            Summarize the following text in 1-2 sentences,
            focusing on the main topics and key information:
            
            {doc.page_content}
            """
            summary = llm.invoke(summary_prompt).content
            
            enriched_chunks.append(Document(
                page_content=doc.page_content,
                metadata={
                    **doc.metadata,
                    "summary": summary
                }
            ))
        
        return enriched_chunks
```

### 5.4 Choosing Chunk Parameters

```python
# Heuristics for chunk size selection
CHUNK_SIZE_GUIDELINES = {
    "general_qa": {
        "chunk_size": 500-1000,
        "overlap": 100-200,
        "reason": "Balances context and precision"
    },
    "technical_docs": {
        "chunk_size": 1000-2000,
        "overlap": 200-300,
        "reason": "Code and technical explanations need more context"
    },
    "legal_contracts": {
        "chunk_size": 1500-2500,
        "overlap": 300-500,
        "reason": "Legal text is dense and clauses reference each other"
    },
    "customer_support": {
        "chunk_size": 200-500,
        "overlap": 50-100,
        "reason": "FAQ-style content is discrete"
    },
    "academic_papers": {
        "chunk_size": 800-1200,
        "overlap": 150-250,
        "reason": "Arguments span paragraphs but not entire papers"
    }
}

# Rule of thumb for overlap
def calculate_overlap(chunk_size: int) -> int:
    """Overlap should be 10-25% of chunk size"""
    return int(chunk_size * 0.2)
```

---

## 6. Embeddings

### 6.1 What are Embeddings?

```
TEXT ──→ EMBEDDING MODEL ──→ VECTOR (Array of Numbers)

"Apple is a fruit" ──→ [0.23, -0.45, 0.67, 0.12, ..., -0.34]
                                       │
                                       ▼
                              High-dimensional space
                              (typically 768-3072 dimensions)

SIMILAR CONCEPTS ARE CLOSE IN VECTOR SPACE:

                    "Apple is a fruit"  ●
                                      ╱
                                     ╱
                    "Orange is citrus" ●
                                   ╱
                                  ╱
                 "Car is a vehicle" ●────── "Truck is big" ●
```

### 6.2 Embedding Models Comparison

```python
# Popular Embedding Models
EMBEDDING_MODELS = {
    "OpenAI": {
        "text-embedding-3-small": {
            "dimensions": 1536,
            "max_tokens": 8191,
            "cost_per_1k_tokens": 0.00002,
            "performance": "Good"
        },
        "text-embedding-3-large": {
            "dimensions": 3072,
            "max_tokens": 8191,
            "cost_per_1k_tokens": 0.00013,
            "performance": "Excellent"
        }
    },
    "Cohere": {
        "embed-english-v3.0": {
            "dimensions": 1024,
            "max_tokens": 512,
            "specialty": "English retrieval"
        },
        "embed-multilingual-v3.0": {
            "dimensions": 1024,
            "max_tokens": 512,
            "specialty": "100+ languages"
        }
    },
    "Open Source": {
        "BAAI/bge-large-en-v1.5": {
            "dimensions": 1024,
            "max_tokens": 512,
            "performance": "Excellent for open source"
        },
        "sentence-transformers/all-MiniLM-L6-v2": {
            "dimensions": 384,
            "max_tokens": 256,
            "performance": "Fast, lightweight"
        },
        "intfloat/e5-large-v2": {
            "dimensions": 1024,
            "max_tokens": 512,
            "performance": "Strong general purpose"
        },
        "nomic-embed-text-v1.5": {
            "dimensions": 768,
            "max_tokens": 8192,
            "specialty": "Long context, Matryoshka"
        }
    }
}
```

### 6.3 Using Embeddings in RAG

```python
from langchain_openai import OpenAIEmbeddings
from langchain_community.embeddings import HuggingFaceEmbeddings
from sentence_transformers import SentenceTransformer

# ============================================================
# OpenAI Embeddings
# ============================================================
openai_embeddings = OpenAIEmbeddings(
    model="text-embedding-3-small",
    dimensions=1536,  # Can reduce for efficiency
)

# Embed a single text
vector = openai_embeddings.embed_query("What is RAG?")
print(f"Vector length: {len(vector)}")  # 1536

# Embed multiple texts (batch)
vectors = openai_embeddings.embed_documents([
    "RAG combines retrieval and generation",
    "Vector databases store embeddings",
    "LLMs generate human-like text"
])

# ============================================================
# Open Source Embeddings (HuggingFace)
# ============================================================
hf_embeddings = HuggingFaceEmbeddings(
    model_name="BAAI/bge-large-en-v1.5",
    model_kwargs={'device': 'cuda'},  # or 'cpu'
    encode_kwargs={'normalize_embeddings': True}  # Important for cosine similarity
)

# ============================================================
# Direct Sentence Transformers (more control)
# ============================================================
model = SentenceTransformer('BAAI/bge-large-en-v1.5')

# For retrieval, add instruction prefix (important for some models!)
query_instruction = "Represent this sentence for searching relevant passages: "
query_embedding = model.encode(
    query_instruction + "What is machine learning?",
    normalize_embeddings=True
)

# For documents, no prefix needed
doc_embedding = model.encode(
    "Machine learning is a subset of artificial intelligence",
    normalize_embeddings=True
)

# Calculate similarity
import numpy as np
similarity = np.dot(query_embedding, doc_embedding)
print(f"Cosine similarity: {similarity}")
```

### 6.4 Embedding Best Practices

```python
class EmbeddingBestPractices:
    """
    Key practices for effective embeddings in RAG
    """
    
    # 1. NORMALIZE EMBEDDINGS
    # Always normalize for cosine similarity
    def normalize(self, vectors: np.ndarray) -> np.ndarray:
        return vectors / np.linalg.norm(vectors, axis=1, keepdims=True)
    
    # 2. BATCH EMBEDDING
    # Process in batches for efficiency and rate limits
    def batch_embed(self, texts: List[str], batch_size: int = 100, embeddings=None):
        all_embeddings = []
        for i in range(0, len(texts), batch_size):
            batch = texts[i:i + batch_size]
            embeddings_batch = embeddings.embed_documents(batch)
            all_embeddings.extend(embeddings_batch)
        return all_embeddings
    
    # 3. HANDLE LONG TEXTS
    # Text longer than model's max_tokens gets truncated
    def check_and_truncate(self, text: str, max_tokens: int) -> str:
        # Rough estimate: 1 token ≈ 4 characters
        max_chars = max_tokens * 4
        if len(text) > max_chars:
            return text[:max_chars]
        return text
    
    # 4. USE INSTRUCTION PREFIXES (for models that support it)
    INSTRUCTION_PREFIXES = {
        "query": "Represent this sentence for searching relevant passages: ",
        "document": "",  # No prefix for documents
        "classification": "Represent this text for classification: "
    }
    
    # 5. MATRYOSHKA EMBEDDINGS (for flexible dimensions)
    # Some models (like nomic-embed) support truncated embeddings
    def matryoshka_truncate(self, embedding: List[float], target_dim: int):
        """Truncate to smaller dimension without significant quality loss"""
        return embedding[:target_dim]
```

---

## 7. Vector Databases

### 7.1 Vector Database Comparison

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                    VECTOR DATABASE COMPARISON                                │
├──────────────┬──────────┬──────────┬──────────┬──────────┬──────────────────┤
│   Feature    │ Chroma   │ Pinecone │  Weaviate │  Qdrant  │   pgvector      │
├──────────────┼──────────┼──────────┼──────────┼──────────┼──────────────────┤
│ Type         │ Embedded │ Managed  │ Managed/ │ Managed/ │ Postgres Ext.   │
│              │          │ Service  │ Self-host│ Self-host│                 │
├──────────────┼──────────┼──────────┼──────────┼──────────┼──────────────────┤
│ Ease of Use  │ ★★★★★   │ ★★★★☆   │ ★★★★☆  │ ★★★★☆  │ ★★★☆☆          │
├──────────────┼──────────┼──────────┼──────────┼──────────┼──────────────────┤
│ Scalability  │ ★★☆☆☆   │ ★★★★★   │ ★★★★★  │ ★★★★★  │ ★★★★☆          │
├──────────────┼──────────┼──────────┼──────────┼──────────┼──────────────────┤
│ Filtering    │ ★★★☆☆   │ ★★★★☆   │ ★★★★★  │ ★★★★★  │ ★★★★★          │
├──────────────┼──────────┼──────────┼──────────┼──────────┼──────────────────┤
│ Hybrid Search│ ★☆☆☆☆   │ ★★★★☆   │ ★★★★★  │ ★★★★★  │ ★★★☆☆          │
├──────────────┼──────────┼──────────┼──────────┼──────────┼──────────────────┤
│ Cost         │ Free     │ Paid     │ Freemium │ Free     │ Free (PG cost)   │
├──────────────┼──────────┼──────────┼──────────┼──────────┼──────────────────┤
│ Best For     │ Prototyp │ Product  │ Enterprise│ Self-host│ Existing PG     │
│              │ ing      │          │ Apps     │ /Prod    │ infrastructure  │
└──────────────┴──────────┴──────────┴──────────┴──────────┴──────────────────┘
```

### 7.2 ChromaDB (Great for Prototyping)

```python
import chromadb
from chromadb.config import Settings

# ============================================================
# Setup
# ============================================================
# In-memory (data lost when program ends)
client = chromadb.Client()

# Persistent (saves to disk)
client = chromadb.PersistentClient(path="./chroma_db")

# With custom settings
client = chromadb.Client(Settings(
    chroma_db_impl="duckdb+parquet",
    persist_directory="./chroma_db",
    anonymized_telemetry=False
))

# ============================================================
# Create Collection
# ============================================================
collection = client.get_or_create_collection(
    name="my_documents",
    metadata={"description": "Company documents"},
    # Optional: Specify embedding function
)

# With custom embedding function
from chromadb.utils import embedding_functions
openai_ef = embedding_functions.OpenAIEmbeddingFunction(
    model_name="text-embedding-3-small"
)

collection = client.get_or_create_collection(
    name="my_documents",
    embedding_function=openai_ef
)

# ============================================================
# Add Documents
# ============================================================
collection.add(
    documents=[
        "RAG combines retrieval and generation",
        "Vector databases store embeddings efficiently",
        "Chunking breaks documents into smaller pieces"
    ],
    metadatas=[
        {"source": "tutorial", "page": 1},
        {"source": "tutorial", "page": 2},
        {"source": "tutorial", "page": 3}
    ],
    ids=["doc1", "doc2", "doc3"]
)

# ============================================================
# Query
# ============================================================
results = collection.query(
    query_texts=["What is RAG?"],
    n_results=3,
    where={"source": "tutorial"},  # Metadata filtering
    where_document={"$contains": "retrieval"}  # Document content filtering
)

# ============================================================
# Update and Delete
# ============================================================
collection.update(
    ids=["doc1"],
    documents=["Updated: RAG retrieves relevant context before generation"]
)

collection.delete(ids=["doc2"])
```

### 7.3 Pinecone (Great for Production)

```python
from pinecone import Pinecone, ServerlessSpec
import os

# ============================================================
# Initialize
# ============================================================
pc = Pinecone(api_key=os.environ.get("PINECONE_API_KEY"))

# ============================================================
# Create Index
# ============================================================
# Serverless (recommended)
pc.create_index(
    name="my-rag-index",
    dimension=1536,  # Must match embedding dimension
    metric="cosine",  # or "euclidean", "dotproduct"
    spec=ServerlessSpec(
        cloud="aws",
        region="us-east-1"
    )
)

# Pod-based (for high scale)
# pc.create_index(
#     name="my-rag-index",
#     dimension=1536,
#     metric="cosine",
#     spec=PodSpec(
#         environment="us-east-1-aws",
#         pod_type="p1.x1",
#         pods=1
#     )
# )

# ============================================================
# Connect to Index
# ============================================================
index = pc.Index("my-rag-index")

# ============================================================
# Upsert Vectors
# ============================================================
vectors_to_upsert = [
    {
        "id": "doc1",
        "values": [0.1, 0.2, 0.3, ...],  # 1536 dimensions
        "metadata": {
            "source": "tutorial",
            "chunk": 1,
            "text": "RAG combines retrieval and generation"
        }
    },
    {
        "id": "doc2",
        "values": [0.4, 0.5, 0.6, ...],
        "metadata": {
            "source": "tutorial",
            "chunk": 2,
            "text": "Vector databases store embeddings"
        }
    }
]

index.upsert(vectors=vectors_to_upsert)

# ============================================================
# Query
# ============================================================
query_result = index.query(
    vector=[0.1, 0.2, 0.3, ...],  # Query embedding
    top_k=5,
    include_metadata=True,
    include_values=False,
    filter={
        "source": {"$eq": "tutorial"},
        "chunk": {"$gte": 1}
    }
)

# ============================================================
# Delete
# ============================================================
index.delete(ids=["doc1"])

# Delete by filter
index.delete(filter={"source": {"$eq": "outdated"}})
```

### 7.4 Qdrant (Great for Self-hosting)

```python
from qdrant_client import QdrantClient
from qdrant_client.models import (
    Distance, VectorParams, PointStruct,
    Filter, FieldCondition, MatchValue
)

# ============================================================
# Setup
# ============================================================
# In-memory
client = QdrantClient(":memory:")

# Persistent
client = QdrantClient(path="./qdrant_data")

# Remote
# client = QdrantClient(url="http://localhost:6333")
# client = QdrantClient(
#     url="https://xyz.cloud.qdrant.io",
#     api_key="your-api-key"
# )

# ============================================================
# Create Collection
# ============================================================
client.create_collection(
    collection_name="my_documents",
    vectors_config=VectorParams(
        size=1536,
        distance=Distance.COSINE
    )
)

# With multiple vectors (e.g., dense + sparse)
# client.create_collection(
#     collection_name="my_documents",
#     vectors_config={
#         "dense": VectorParams(size=1536, distance=Distance.COSINE),
#         "sparse": SparseVectorParams()
#     }
# )

# ============================================================
# Upsert Points
# ============================================================
client.upsert(
    collection_name="my_documents",
    points=[
        PointStruct(
            id=1,
            vector=[0.1, 0.2, 0.3, ...],
            payload={
                "text": "RAG combines retrieval and generation",
                "source": "tutorial",
                "page": 1
            }
        ),
        PointStruct(
            id=2,
            vector=[0.4, 0.5, 0.6, ...],
            payload={
                "text": "Vector databases store embeddings",
                "source": "tutorial",
                "page": 2
            }
        )
    ]
)

# ============================================================
# Query with Filtering
# ============================================================
results = client.query_points(
    collection_name="my_documents",
    query=[0.1, 0.2, 0.3, ...],
    limit=5,
    query_filter=Filter(
        must=[
            FieldCondition(key="source", match=MatchValue(value="tutorial"))
        ]
    ),
    with_payload=True
)

# ============================================================
# Scroll (for pagination)
# ============================================================
all_points = client.scroll(
    collection_name="my_documents",
    limit=100,
    with_payload=True
)
```

### 7.5 pgvector (PostgreSQL Extension)

```python
import psycopg2
from pgvector.psycopg2 import register_vector

# ============================================================
# Setup
# ============================================================
conn = psycopg2.connect("dbname=rag_db user=postgres")
register_vector(conn)
cur = conn.cursor()

# Enable extension (run once)
cur.execute("CREATE EXTENSION IF NOT EXISTS vector;")
conn.commit()

# ============================================================
# Create Table
# ============================================================
cur.execute("""
    CREATE TABLE documents (
        id SERIAL PRIMARY KEY,
        content TEXT,
        embedding VECTOR(1536),
        metadata JSONB,
        created_at TIMESTAMP DEFAULT NOW()
    );
""")

# Create index for faster search
cur.execute("""
    CREATE INDEX ON documents 
    USING ivfflat (embedding vector_cosine_ops)
    WITH (lists = 100);
""")
conn.commit()

# ============================================================
# Insert
# ============================================================
cur.execute(
    "INSERT INTO documents (content, embedding, metadata) VALUES (%s, %s, %s)",
    (
        "RAG combines retrieval and generation",
        [0.1, 0.2, 0.3, ...],
        {"source": "tutorial", "page": 1}
    )
)
conn.commit()

# ============================================================
# Query
# ============================================================
cur.execute("""
    SELECT content, metadata, 
           1 - (embedding <=> %s) as similarity
    FROM documents
    WHERE metadata->>'source' = 'tutorial'
    ORDER BY embedding <=> %s
    LIMIT 5;
""", ([0.1, 0.2, 0.3, ...], [0.1, 0.2, 0.3, ...]))

results = cur.fetchall()
```

---

## 8. Retrieval Strategies

### 8.1 Basic Retrieval

```python
from langchain_community.vectorstores import Chroma
from langchain_openai import OpenAIEmbeddings

# Setup
embeddings = OpenAIEmbeddings()
vectorstore = Chroma.from_documents(documents, embeddings, collection_name="docs")

# ============================================================
# Similarity Search (Basic)
# ============================================================
results = vectorstore.similarity_search(
    "What is RAG?",
    k=5  # Number of results
)

# ============================================================
# Similarity Search with Score
# ============================================================
results_with_scores = vectorstore.similarity_search_with_score(
    "What is RAG?",
    k=5
)

for doc, score in results_with_scores:
    print(f"Score: {score:.4f}")
    print(f"Content: {doc.page_content[:100]}...\n")
    # Note: Lower score = more similar (distance)
    # For cosine distance: 0 = identical, 2 = opposite

# ============================================================
# Similarity Search with Metadata Filtering
# ============================================================
results = vectorstore.similarity_search(
    "What is RAG?",
    k=5,
    filter={
        "source": "tutorial",
        "page": {"$gte": 1}
    }
)
```

### 8.2 MMR (Maximal Marginal Relevance)

```python
# MMR balances relevance with diversity
# Prevents returning very similar chunks

results = vectorstore.max_marginal_relevance_search(
    "What is RAG?",
    k=5,           # Total results to return
    fetch_k=20,    # Initial candidates to fetch
    lambda_mult=0.5  # 0 = max diversity, 1 = max relevance
)

# How MMR works:
# 1. Fetch top-k candidates by similarity
# 2. Iteratively select results that are:
#    - Relevant to query
#    - Different from already selected results
# 3. Formula: MMR = λ * sim(d, q) - (1-λ) * max(sim(d, d_selected))
```

### 8.3 Multi-Query Retrieval

```python
from langchain_core.output_parsers import StrOutputParser
from langchain_openai import ChatOpenAI
from langchain_core.prompts import ChatPromptTemplate

def multi_query_retrieval(question: str, retriever, llm) -> list:
    """
    Generate multiple variations of the query
    to improve recall
    """
    
    # Generate query variations
    prompt = ChatPromptTemplate.from_template("""
    You are an AI language model assistant. Your task is to generate 
    3 different versions of the given user question to retrieve 
    relevant documents from a vector database.
    
    By generating multiple perspectives on the user question, 
    your goal is to help the user overcome some of the limitations 
    of distance-based similarity search.
    
    Provide these alternative questions separated by newlines.
    Original question: {question}
    """)
    
    generate_queries = (
        prompt 
        | llm 
        | StrOutputParser() 
        | (lambda x: x.split("\n"))
    )
    
    # Get queries
    queries = generate_queries.invoke({"question": question})
    all_queries = [question] + queries  # Include original
    
    print("Generated queries:")
    for q in all_queries:
        print(f"  - {q}")
    
    # Retrieve from all queries
    all_results = []
    for query in all_queries:
        results = retriever.invoke(query)
        all_results.extend(results)
    
    # Deduplicate by content
    seen = set()
    unique_results = []
    for doc in all_results:
        if doc.page_content not in seen:
            seen.add(doc.page_content)
            unique_results.append(doc)
    
    return unique_results[:5]  # Return top 5 unique


# Usage
llm = ChatOpenAI(model="gpt-4")
results = multi_query_retrieval("What is RAG?", vectorstore.as_retriever(), llm)
```

### 8.4 Contextual Compression

```python
from langchain.retrievers import ContextualCompressionRetriever
from langchain_community.document_compressors import LLMChainExtractor
from langchain_community.document_compressors import LLMChainFilter

# ============================================================
# LLM Chain Extractor
# Extracts only relevant parts of each document
# ============================================================
compressor = LLMChainExtractor.from_llm(llm)

compression_retriever = ContextualCompressionRetriever(
    base_compressor=compressor,
    base_retriever=vectorstore.as_retriever(k=10)
)

compressed_docs = compression_retriever.invoke("What is RAG?")
# Each document now contains only relevant information

# ============================================================
# LLM Chain Filter
# Decides whether to include/exclude each document
# ============================================================
filter_compressor = LLMChainFilter.from_llm(llm)

filter_retriever = ContextualCompressionRetriever(
    base_compressor=filter_compressor,
    base_retriever=vectorstore.as_retriever(k=10)
)

filtered_docs = filter_retriever.invoke("What is RAG?")
# Documents are either included fully or excluded

# ============================================================
# Embeddings Filter
# Filters based on embedding similarity threshold
# ============================================================
from langchain_community.document_compressors import EmbeddingsFilter

embeddings_filter = EmbeddingsFilter(
    embeddings=embeddings,
    similarity_threshold=0.7  # Only keep docs above this similarity
)

embedding_filter_retriever = ContextualCompressionRetriever(
    base_compressor=embeddings_filter,
    base_retriever=vectorstore.as_retriever(k=20)
)
```

### 8.5 Ensemble Retrieval

```python
from langchain.retrievers import EnsembleRetriever
from langchain_community.retrievers import BM25Retriever

# ============================================================
# BM25 Retriever (Keyword-based)
# ============================================================
bm25_retriever = BM25Retriever.from_documents(documents)
bm25_retriever.k = 5

# ============================================================
# Vector Retriever (Semantic)
# ============================================================
vector_retriever = vectorstore.as_retriever(
    search_kwargs={"k": 5}
)

# ============================================================
# Ensemble: Combine Both
# ============================================================
ensemble_retriever = EnsembleRetriever(
    retrievers=[bm25_retriever, vector_retriever],
    weights=[0.4, 0.6]  # 40% keyword, 60% semantic
)

results = ensemble_retriever.invoke("What is RAG?")
# Combines the best of both approaches!
```

---

## 9. Reranking

### 9.1 Why Reranking?

```
WITHOUT RERANKING:
Query: "How to deploy machine learning models?"
┌─────────────────────────────────────────────────────────┐
│  1. "Machine learning basics" (score: 0.85) ❌          │
│  2. "Deploy ML models to production" (score: 0.82) ✅  │
│  3. "ML model training tips" (score: 0.80) ❌          │
│  4. "Docker for ML deployment" (score: 0.78) ✅        │
│  5. "What is machine learning?" (score: 0.76) ❌       │
└─────────────────────────────────────────────────────────┘

WITH RERANKING:
┌─────────────────────────────────────────────────────────┐
│  1. "Deploy ML models to production" (rerank: 0.95) ✅  │
│  2. "Docker for ML deployment" (rerank: 0.88) ✅       │
│  3. "Machine learning basics" (rerank: 0.45) ❌        │
│  4. "ML model training tips" (rerank: 0.35) ❌        │
│  5. "What is machine learning?" (rerank: 0.20) ❌     │
└─────────────────────────────────────────────────────────┘
```

### 9.2 Cross-Encoder Rerankers

```python
# ============================================================
# Cohere Reranker (Recommended)
# ============================================================
import cohere
from langchain_community.document_compressors import CohereRerank

cohere_client = cohere.Client("your-api-key")

# Direct API usage
def rerank_with_cohere(query: str, documents: list, top_k: int = 5):
    results = cohere_client.rerank(
        model="rerank-english-v3.0",  # or rerank-multilingual-v3.0
        query=query,
        documents=[doc.page_content for doc in documents],
        top_n=top_k
    )
    
    reranked_docs = []
    for result in results.results:
        doc = documents[result.index]
        doc.metadata["rerank_score"] = result.relevance_score
        reranked_docs.append(doc)
    
    return reranked_docs

# With LangChain
cohere_reranker = CohereRerank(
    cohere_api_key="your-api-key",
    model="rerank-english-v3.0",
    top_n=5
)

reranker_retriever = ContextualCompressionRetriever(
    base_compressor=cohere_reranker,
    base_retriever=vectorstore.as_retriever(k=20)  # Fetch more, then rerank
)


# ============================================================
# Cross-Encoder (Open Source)
# ============================================================
from sentence_transformers import CrossEncoder

def rerank_with_cross_encoder(query: str, documents: list, top_k: int = 5):
    # Load model
    model = CrossEncoder('cross-encoder/ms-marco-MiniLM-L-6-v2')
    
    # Score each (query, document) pair
    pairs = [[query, doc.page_content] for doc in documents]
    scores = model.predict(pairs)
    
    # Sort by score
    scored_docs = list(zip(documents, scores))
    scored_docs.sort(key=lambda x: x[1], reverse=True)
    
    # Return top-k
    return [
        Document(
            page_content=doc.page_content,
            metadata={**doc.metadata, "rerank_score": float(score)}
        )
        for doc, score in scored_docs[:top_k]
    ]


# ============================================================
# Jina Reranker
# ============================================================
from langchain_community.document_compressors import JinaRerank

jina_reranker = JinaRerank(
    jina_api_key="your-api-key",
    model_name="jina-reranker-v2-base-multilingual",
    top_n=5
)
```

### 9.3 LLM as Reranker (Listwise)

```python
def rerank_with_llm(query: str, documents: list, llm, top_k: int = 5) -> list:
    """
    Use LLM to score and rank documents
    More expensive but can capture complex relevance
    """
    
    # Create numbered list of documents
    doc_list = "\n\n".join([
        f"[{i+1}] {doc.page_content}"
        for i, doc in enumerate(documents)
    ])
    
    prompt = f"""
    You are a search relevance judge. Given the following query and 
    documents, score each document's relevance to the query on a 
    scale of 0-100.
    
    Query: {query}
    
    Documents:
    {doc_list}
    
    Provide your scores as a JSON array of objects with "index" and "score" fields.
    Only include documents with score > 50.
    Example: [{{"index": 1, "score": 85}}, {{"index": 3, "score": 72}}]
    """
    
    response = llm.invoke(prompt)
    
    # Parse response and sort
    import json
    try:
        scores = json.loads(response.content)
        scores.sort(key=lambda x: x["score"], reverse=True)
        
        reranked = []
        for item in scores[:top_k]:
            idx = item["index"] - 1
            doc = documents[idx]
            doc.metadata["llm_rerank_score"] = item["score"]
            reranked.append(doc)
        
        return reranked
    except:
        # Fallback to original order
        return documents[:top_k]
```

---

## 10. Advanced RAG Techniques

### 10.1 HyDE (Hypothetical Document Embeddings)

```python
def hyde_retrieval(question: str, llm, retriever) -> list:
    """
    Generate a hypothetical answer, then use it for retrieval
    Works well when queries are questions and documents are answers
    """
    
    # Step 1: Generate hypothetical answer
    hyde_prompt = f"""
    Write a concise, factual answer to the following question.
    Base your answer on general knowledge. If unsure, make 
    reasonable assumptions but state them.
    
    Question: {question}
    
    Answer:
    """
    
    hypothetical_answer = llm.invoke(hyde_prompt).content
    print(f"Hypothetical answer: {hypothetical_answer[:200]}...")
    
    # Step 2: Use hypothetical answer for retrieval
    # The idea: answer embeddings are closer to document embeddings
    # than question embeddings
    results = retriever.invoke(hypothetical_answer)
    
    return results


# Usage
results = hyde_retrieval(
    "What is the capital of France?",
    llm,
    vectorstore.as_retriever(k=5)
)
```

### 10.2 Step-Back Prompting

```python
def step_back_retrieval(question: str, llm, retriever) -> list:
    """
    Generate a more abstract/general question for retrieval,
    then use both the step-back and original for final answer
    """
    
    # Step 1: Generate step-back question
    step_back_prompt = f"""
    You are an expert at asking good follow-up questions.
    Given a specific question, generate a more general, 
    abstract version that would help retrieve relevant 
    background information.
    
    Specific question: {question}
    
    General/abstract question (step-back):
    """
    
    step_back_question = llm.invoke(step_back_prompt).content
    print(f"Step-back question: {step_back_question}")
    
    # Step 2: Retrieve with step-back question
    context_docs = retriever.invoke(step_back_question)
    
    return context_docs
```

### 10.3 Graph RAG

```python
from neo4j import GraphDatabase
import networkx as nx

class GraphRAG:
    """
    Combine vector search with graph traversal
    Useful for multi-hop reasoning and relationship queries
    """
    
    def __init__(self, neo4j_uri, neo4j_user, neo4j_password):
        self.driver = GraphDatabase.driver(neo4j_uri, auth=(neo4j_user, neo4j_password))
    
    def create_graph_from_documents(self, documents, llm):
        """Extract entities and relationships from documents"""
        
        for doc in documents:
            # Extract entities and relationships using LLM
            extraction_prompt = f"""
            Extract entities and relationships from this text.
            Output as JSON with "entities" and "relationships" arrays.
            
            Text: {doc.page_content}
            
            Entities: [{{"name": "...", "type": "..."}}]
            Relationships: [{{"source": "...", "target": "...", "type": "..."}}]
            """
            
            response = llm.invoke(extraction_prompt)
            # Parse and store in Neo4j
            # ...
    
    def graph_retrieval(self, query: str, llm) -> list:
        """Retrieve using graph traversal"""
        
        # Step 1: Extract entities from query
        entity_prompt = f"Extract key entities from: {query}"
        entities = llm.invoke(entity_prompt).content
        
        # Step 2: Find related nodes in graph
        cypher_query = """
        MATCH (e:Entity)-[r]->(related)
        WHERE e.name IN $entities
        RETURN e, r, related
        LIMIT 20
        """
        
        # Step 3: Return connected subgraph as context
        # ...
    
    def hybrid_retrieval(self, query: str, vector_retriever, llm, alpha=0.5):
        """Combine vector and graph retrieval"""
        
        # Vector retrieval
        vector_results = vector_retriever.invoke(query)
        
        # Graph retrieval
        graph_results = self.graph_retrieval(query, llm)
        
        # Combine with weights
        # ...
```

### 10.4 Agentic RAG

```python
from langchain.agents import create_openai_tools_agent, AgentExecutor
from langchain.tools import tool

# Define tools for the agent
@tool
def search_documents(query: str) -> str:
    """Search internal documents for information"""
    results = vectorstore.similarity_search(query, k=3)
    return "\n\n".join([doc.page_content for doc in results])

@tool
def search_web(query: str) -> str:
    """Search the web for current information"""
    # Implement web search
    pass

@tool
def query_database(sql_query: str) -> str:
    """Query the company database"""
    # Implement database query
    pass

@tool
def calculate(expression: str) -> str:
    """Calculate mathematical expressions"""
    try:
        return str(eval(expression))
    except:
        return "Calculation error"

# Create agent with RAG capabilities
tools = [search_documents, search_web, query_database, calculate]

prompt = """
You are a helpful assistant with access to multiple tools.
For factual questions about company data, use search_documents.
For current events or external info, use search_web.
For data analysis, use query_database and calculate.

Always cite your sources when using search_documents.
"""

agent = create_openai_tools_agent(llm, tools, prompt)
agent_executor = AgentExecutor(agent=agent, tools=tools, verbose=True)

# Usage
response = agent_executor.invoke({
    "input": "What was our Q3 revenue and how does it compare to industry average?"
})
```

### 10.5 Self-RAG

```python
class SelfRAG:
    """
    Self-Reflective RAG that verifies its own outputs
    """
    
    def __init__(self, llm, retriever):
        self.llm = llm
        self.retriever = retriever
    
    def retrieve_and_generate(self, question: str) -> dict:
        
        # Step 1: Decide if retrieval is needed
        retrieval_decision = self._should_retrieve(question)
        
        if retrieval_decision["should_retrieve"]:
            # Step 2: Retrieve documents
            docs = self.retriever.invoke(question)
            
            # Step 3: Generate response
            response = self._generate_with_context(question, docs)
            
            # Step 4: Verify if response is supported by documents
            verification = self._verify_support(response, docs)
            
            if not verification["is_supported"]:
                # Step 5: If not supported, try to refine
                response = self._refine_response(response, verification["issues"], docs)
            
            return {
                "answer": response,
                "documents": docs,
                "retrieval_used": True,
                "verification": verification
            }
        else:
            # Answer directly from LLM knowledge
            response = self.llm.invoke(question).content
            return {
                "answer": response,
                "documents": [],
                "retrieval_used": False,
                "verification": None
            }
    
    def _should_retrieve(self, question: str) -> dict:
        prompt = f"""
        Determine if the following question requires retrieval 
        from a knowledge base to answer accurately.
        
        Consider retrieval necessary if:
        - Question asks about specific documents/data
        - Question requires recent information
        - Question is about proprietary/internal knowledge
        
        Question: {question}
        
        Respond in JSON: {{"should_retrieve": true/false, "reason": "..."}}
        """
        response = self.llm.invoke(prompt)
        return json.loads(response.content)
    
    def _verify_support(self, response: str, docs: list) -> dict:
        prompt = f"""
        Verify if the following response is supported by the documents.
        
        Response: {response}
        
        Documents:
        {chr(10).join([f"[{i}] {d.page_content}" for i, d in enumerate(docs)])}
        
        Check each claim in the response against the documents.
        Respond in JSON:
        {{
            "is_supported": true/false,
            "issues": ["list of unsupported claims"],
            "confidence": 0.0-1.0
        }}
        """
        response = self.llm.invoke(prompt)
        return json.loads(response.content)
```

### 10.6 Corrective RAG (CRAG)

```python
class CorrectiveRAG:
    """
    CRAG: Corrective Retrieval-Augmented Generation
    Self-grades retrieved documents and triggers corrections
    """
    
    def __init__(self, llm, retriever, web_search_tool):
        self.llm = llm
        self.retriever = retriever
        self.web_search = web_search_tool
    
    def query(self, question: str) -> dict:
        
        # Step 1: Initial retrieval
        docs = self.retriever.invoke(question)
        
        # Step 2: Grade each document's relevance
        graded_docs = []
        for doc in docs:
            grade = self._grade_document(question, doc)
            graded_docs.append((doc, grade))
        
        # Step 3: Split by grade
        correct_docs = [d for d, g in graded_docs if g == "correct"]
        ambiguous_docs = [d for d, g in graded_docs if g == "ambiguous"]
        incorrect_docs = [d for d, g in graded_docs if g == "incorrect"]
        
        # Step 4: Handle based on grades
        final_context = []
        
        if correct_docs:
            # Use correct documents directly
            final_context.extend(correct_docs)
        
        if ambiguous_docs:
            # Refine ambiguous documents (split into smaller chunks, re-embed)
            refined = self._refine_documents(ambiguous_docs)
            final_context.extend(refined)
        
        if incorrect_docs or len(correct_docs) < 2:
            # Trigger web search as fallback
            web_results = self.web_search.invoke(question)
            final_context.extend(web_results)
        
        # Step 5: Generate final answer
        answer = self._generate(question, final_context)
        
        return {
            "answer": answer,
            "context": final_context,
            "grades": {"correct": len(correct_docs), 
                      "ambiguous": len(ambiguous_docs),
                      "incorrect": len(incorrect_docs)}
        }
    
    def _grade_document(self, question: str, doc) -> str:
        prompt = f"""
        Grade the relevance of this document to the question.
        
        Question: {question}
        Document: {doc.page_content}
        
        Grade as one of:
        - "correct": Directly relevant and accurate
        - "ambiguous": Partially relevant, needs clarification
        - "incorrect": Not relevant or contains errors
        
        Grade:
        """
        response = self.llm.invoke(prompt)
        grade = response.content.strip().lower()
        if grade not in ["correct", "ambiguous", "incorrect"]:
            grade = "ambiguous"
        return grade
    
    def _refine_documents(self, docs: list) -> list:
        """Split ambiguous documents into smaller chunks for re-evaluation"""
        splitter = RecursiveCharacterTextSplitter(chunk_size=200, chunk_overlap=50)
        refined = []
        for doc in docs:
            chunks = splitter.split_documents([doc])
            refined.extend(chunks)
        return refined[:5]  # Limit to prevent context overflow
```

---

## 11. Evaluation

### 11.1 Evaluation Framework

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         RAG EVALUATION DIMENSIONS                            │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  ┌─────────────────┐   ┌─────────────────┐   ┌─────────────────┐           │
│  │   RETRIEVAL     │   │   GENERATION    │   │   END-TO-END    │           │
│  │   QUALITY       │   │   QUALITY       │   │   QUALITY       │           │
│  ├─────────────────┤   ├─────────────────┤   ├─────────────────┤           │
│  │ • Precision     │   │ • Faithfulness  │   │ • Answer        │           │
│  │ • Recall        │   │ • Relevancy    │   │   Relevancy     │           │
│  │ • MRR           │   │ • Completeness │   │ • Correctness   │           │
│  │ • NDCG          │   │ • Coherence    │   │ • Helpfulness   │           │
│  └─────────────────┘   └─────────────────┘   └─────────────────┘           │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘
```

### 11.2 Metrics Implementation

```python
import numpy as np
from typing import List

# ============================================================
# RETRIEVAL METRICS
# ============================================================

def precision_at_k(retrieved: List[str], relevant: List[str], k: int) -> float:
    """What fraction of retrieved docs are relevant?"""
    retrieved_k = retrieved[:k]
    relevant_set = set(relevant)
    return len([d for d in retrieved_k if d in relevant_set]) / k


def recall_at_k(retrieved: List[str], relevant: List[str], k: int) -> float:
    """What fraction of relevant docs are retrieved?"""
    retrieved_k = set(retrieved[:k])
    relevant_set = set(relevant)
    return len(retrieved_k & relevant_set) / len(relevant_set) if relevant_set else 0


def mrr(retrieved_lists: List[List[str]], relevant_lists: List[List[str]]) -> float:
    """Mean Reciprocal Rank - position of first relevant doc"""
    rr_sum = 0
    for retrieved, relevant in zip(retrieved_lists, relevant_lists):
        relevant_set = set(relevant)
        for i, doc in enumerate(retrieved, 1):
            if doc in relevant_set:
                rr_sum += 1 / i
                break
    return rr_sum / len(retrieved_lists)


def ndcg_at_k(retrieved: List[str], relevant: List[str], k: int) -> float:
    """Normalized Discounted Cumulative Gain"""
    relevant_set = set(relevant)
    
    # DCG
    dcg = 0
    for i, doc in enumerate(retrieved[:k], 1):
        if doc in relevant_set:
            dcg += 1 / np.log2(i + 1)
    
    # Ideal DCG
    idcg = sum(1 / np.log2(i + 1) for i in range(1, min(k, len(relevant)) + 1))
    
    return dcg / idcg if idcg > 0 else 0


# ============================================================
# GENERATION METRICS (using LLM as judge)
# ============================================================

def evaluate_faithfulness(answer: str, context: List[str], llm) -> dict:
    """Is the answer supported by the context?"""
    
    context_text = "\n\n".join(context)
    
    prompt = f"""
    Evaluate if the answer is faithful to the context.
    
    Context:
    {context_text}
    
    Answer:
    {answer}
    
    For each claim in the answer, determine if it's supported by the context.
    Respond in JSON:
    {{
        "score": 0.0-1.0,
        "faithful_claims": ["list of supported claims"],
        "unfaithful_claims": ["list of unsupported claims"],
        "explanation": "..."
    }}
    """
    
    response = llm.invoke(prompt)
    return json.loads(response.content)


def evaluate_answer_relevancy(question: str, answer: str, llm) -> dict:
    """Is the answer relevant to the question?"""
    
    prompt = f"""
    Evaluate if the answer is relevant to the question.
    
    Question: {question}
    Answer: {answer}
    
    Consider:
    - Does it address what was asked?
    - Is there unnecessary information?
    - Is it complete?
    
    Respond in JSON:
    {{
        "score": 0.0-1.0,
        "explanation": "..."
    }}
    """
    
    response = llm.invoke(prompt)
    return json.loads(response.content)


def evaluate_context_relevancy(question: str, context: List[str], llm) -> dict:
    """Is the retrieved context relevant to the question?"""
    
    context_text = "\n\n".join([f"[{i+1}] {c}" for i, c in enumerate(context)])
    
    prompt = f"""
    Evaluate if each context piece is relevant to the question.
    
    Question: {question}
    
    Context pieces:
    {context_text}
    
    For each piece, rate its relevance as "essential", "useful", or "irrelevant".
    Respond in JSON:
    {{
        "score": 0.0-1.0,  // fraction of essential/useful pieces
        "piece_ratings": [{{"index": 1, "rating": "essential", "reason": "..."}}, ...],
        "explanation": "..."
    }}
    """
    
    response = llm.invoke(prompt)
    return json.loads(response.content)
```

### 11.3 Using RAGAS Framework

```python
from ragas import evaluate
from ragas.metrics import (
    faithfulness,
    answer_relevancy,
    context_precision,
    context_recall,
    answer_correctness,
    answer_similarity
)
from datasets import Dataset

# Prepare evaluation dataset
eval_data = {
    "question": [
        "What is RAG?",
        "How does chunking work?",
        "What are embeddings?"
    ],
    "answer": [
        "RAG combines retrieval and generation...",
        "Chunking breaks documents into smaller pieces...",
        "Embeddings are vector representations..."
    ],
    "contexts": [
        ["RAG is a technique that combines retrieval...", "Retrieval augmented generation..."],
        ["Chunking involves splitting documents...", "The chunk size affects retrieval..."],
        ["Embeddings convert text to vectors...", "Vector representations capture meaning..."]
    ],
    "ground_truth": [
        "RAG (Retrieval-Augmented Generation) is...",
        "Chunking is the process of dividing...",
        "Embeddings are dense vector representations..."
    ]
}

dataset = Dataset.from_dict(eval_data)

# Run evaluation
results = evaluate(
    dataset=dataset,
    metrics=[
        faithfulness,
        answer_relevancy,
        context_precision,
        context_recall,
        answer_correctness,
    ]
)

print(results)
# Output:
# {'faithfulness': 0.85, 'answer_relevancy': 0.92, 
#  'context_precision': 0.78, 'context_recall': 0.85,
#  'answer_correctness': 0.88}
```

### 11.4 Creating Test Datasets

```python
from langchain_openai import OpenAIEmbeddings, ChatOpenAI
from ragas.testset.generator import TestsetGenerator
from ragas.testset.evolutions import simple, reasoning, multi_context

# Initialize generator
generator = TestsetGenerator.with_openai()

# Generate synthetic test set
testset = generator.generate_with_langchain_docs(
    documents=documents,
    test_size=50,  # Number of test questions
    distributions={
        simple: 0.4,        # Simple questions
        reasoning: 0.3,     # Questions requiring reasoning
        multi_context: 0.3  # Questions needing multiple documents
    }
)

# Save test set
testset.to_csv("rag_test_set.csv")

# The test set includes:
# - question: The generated question
# - ground_truth: The expected answer
# - contexts: Relevant document chunks
# - metadata: Question type, difficulty, etc.
```

---

## 12. Practical Implementation

### 12.1 Complete RAG Pipeline

```python
"""
Complete Production-Ready RAG Pipeline
"""

import os
from typing import List, Optional
from dataclasses import dataclass
from enum import Enum

from langchain.schema import Document
from langchain_openai import OpenAIEmbeddings, ChatOpenAI
from langchain_community.vectorstores import Chroma
from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain.retrievers import ContextualCompressionRetriever, EnsembleRetriever
from langchain_community.retrievers import BM25Retriever
from langchain_community.document_compressors import CohereRerank
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser
from langchain_core.runnables import RunnablePassthrough, RunnableParallel


class RetrievalStrategy(Enum):
    SIMPLE = "simple"
    MMR = "mmr"
    MULTI_QUERY = "multi_query"
    ENSEMBLE = "ensemble"
    RERANK = "rerank"


@dataclass
class RAGConfig:
    """Configuration for RAG pipeline"""
    chunk_size: int = 1000
    chunk_overlap: int = 200
    retrieval_strategy: RetrievalStrategy = RetrievalStrategy.RERANK
    top_k_retrieval: int = 20
    top_k_final: int = 5
    use_reranking: bool = True
    use_ensemble: bool = True
    llm_model: str = "gpt-4"
    temperature: float = 0.1
    embedding_model: str = "text-embedding-3-small"


class RAGPipeline:
    """Complete RAG Pipeline"""
    
    def __init__(self, config: RAGConfig = RAGConfig()):
        self.config = config
        self._initialize_components()
    
    def _initialize_components(self):
        """Initialize all pipeline components"""
        
        # LLM
        self.llm = ChatOpenAI(
            model=self.config.llm_model,
            temperature=self.config.temperature
        )
        
        # Embeddings
        self.embeddings = OpenAIEmbeddings(
            model=self.config.embedding_model
        )
        
        # Text Splitter
        self.text_splitter = RecursiveCharacterTextSplitter(
            chunk_size=self.config.chunk_size,
            chunk_overlap=self.config.chunk_overlap,
            separators=["\n\n", "\n", ". ", ", ", " ", ""]
        )
        
        # Components (initialized after ingestion)
        self.vectorstore = None
        self.bm25_retriever = None
        self.retriever = None
        self.chain = None
    
    def ingest(self, documents: List[Document]):
        """Ingest documents into the pipeline"""
        
        print(f"Ingesting {len(documents)} documents...")
        
        # Step 1: Split documents
        print("  - Splitting documents...")
        chunks = self.text_splitter.split_documents(documents)
        print(f"  - Created {len(chunks)} chunks")
        
        # Step 2: Create vector store
        print("  - Creating vector store...")
        self.vectorstore = Chroma.from_documents(
            documents=chunks,
            embedding=self.embeddings,
            collection_name="rag_documents"
        )
        
        # Step 3: Create BM25 retriever
        print("  - Creating BM25 index...")
        self.bm25_retriever = BM25Retriever.from_documents(chunks)
        self.bm25_retriever.k = self.config.top_k_final
        
        # Step 4: Setup retrieval chain
        self._setup_retriever()
        
        # Step 5: Setup generation chain
        self._setup_chain()
        
        print("Ingestion complete!")
    
    def _setup_retriever(self):
        """Setup the retrieval component based on strategy"""
        
        strategy = self.config.retrieval_strategy
        
        if strategy == RetrievalStrategy.SIMPLE:
            self.retriever = self.vectorstore.as_retriever(
                search_kwargs={"k": self.config.top_k_final}
            )
        
        elif strategy == RetrievalStrategy.MMR:
            self.retriever = self.vectorstore.as_retriever(
                search_type="mmr",
                search_kwargs={
                    "k": self.config.top_k_final,
                    "fetch_k": self.config.top_k_retrieval
                }
            )
        
        elif strategy == RetrievalStrategy.ENSEMBLE:
            vector_retriever = self.vectorstore.as_retriever(
                search_kwargs={"k": self.config.top_k_final}
            )
            self.retriever = EnsembleRetriever(
                retrievers=[self.bm25_retriever, vector_retriever],
                weights=[0.4, 0.6]
            )
        
        elif strategy == RetrievalStrategy.RERANK:
            # Get more candidates, then rerank
            base_retriever = self.vectorstore.as_retriever(
                search_kwargs={"k": self.config.top_k_retrieval}
            )
            
            if self.config.use_ensemble:
                base_retriever = EnsembleRetriever(
                    retrievers=[
                        self.bm25_retriever,
                        self.vectorstore.as_retriever(
                            search_kwargs={"k": self.config.top_k_retrieval}
                        )
                    ],
                    weights=[0.4, 0.6]
                )
            
            # Add reranking
            reranker = CohereRerank(
                cohere_api_key=os.getenv("COHERE_API_KEY"),
                model="rerank-english-v3.0",
                top_n=self.config.top_k_final
            )
            
            self.retriever = ContextualCompressionRetriever(
                base_compressor=reranker,
                base_retriever=base_retriever
            )
    
    def _setup_chain(self):
        """Setup the generation chain"""
        
        # Prompt template
        template = """You are a helpful assistant. Use the following context 
        to answer the question. If you don't know the answer based on the 
        context, say so honestly. Always cite your sources.

        Context:
        {context}

        Question: {question}

        Answer:"""
        
        prompt = ChatPromptTemplate.from_template(template)
        
        # Format documents
        def format_docs(docs):
            return "\n\n".join([
                f"[Source {i+1}]: {doc.page_content}"
                for i, doc in enumerate(docs)
            ])
        
        # Create chain
        self.chain = (
            {
                "context": self.retriever | format_docs,
                "question": RunnablePassthrough()
            }
            | prompt
            | self.llm
            | StrOutputParser()
        )
    
    def query(self, question: str) -> dict:
        """Query the RAG pipeline"""
        
        # Get retrieved documents
        retrieved_docs = self.retriever.invoke(question)
        
        # Generate answer
        answer = self.chain.invoke(question)
        
        # Return structured response
        return {
            "question": question,
            "answer": answer,
            "sources": [
                {
                    "content": doc.page_content[:200] + "...",
                    "metadata": doc.metadata,
                    "score": doc.metadata.get("rerank_score")
                }
                for doc in retrieved_docs
            ]
        }


# ============================================================
# Usage Example
# ============================================================
if __name__ == "__main__":
    
    # Configure
    config = RAGConfig(
        chunk_size=1000,
        chunk_overlap=200,
        retrieval_strategy=RetrievalStrategy.RERANK,
        top_k_retrieval=20,
        top_k_final=5
    )
    
    # Initialize
    pipeline = RAGPipeline(config)
    
    # Ingest documents (in practice, load from files)
    documents = [
        Document(page_content="RAG combines retrieval and generation...", metadata={"source": "doc1"}),
        Document(page_content="Vector databases store embeddings...", metadata={"source": "doc2"}),
        # ... more documents
    ]
    pipeline.ingest(documents)
    
    # Query
    result = pipeline.query("What is RAG?")
    print(result["answer"])
    print("\nSources:")
    for source in result["sources"]:
        print(f"  - {source['content'][:100]}...")
```

### 12.2 with LangGraph (Advanced)

```python
from langgraph.graph import StateGraph, END
from typing import TypedDict, List, Annotated
import operator

class RAGState(TypedDict):
    question: str
    documents: List[Document]
    generation: str
    retries: int
    max_retries: int

def retrieve(state: RAGState) -> RAGState:
    """Retrieve documents"""
    question = state["question"]
    documents = retriever.invoke(question)
    return {"documents": documents}

def generate(state: RAGState) -> RAGState:
    """Generate answer"""
    question = state["question"]
    docs = state["documents"]
    
    prompt = f"""Answer based on context:
    Context: {format_docs(docs)}
    Question: {question}
    """
    
    generation = llm.invoke(prompt).content
    return {"generation": generation}

def grade_documents(state: RAGState) -> RAGState:
    """Grade retrieved documents"""
    # ... implementation
    pass

def decide_to_retrieve(state: RAGState) -> str:
    """Decide whether to retrieve more or generate"""
    if state["retries"] < state["max_retries"]:
        return "retrieve"
    return "generate"

# Build graph
workflow = StateGraph(RAGState)

workflow.add_node("retrieve", retrieve)
workflow.add_node("generate", generate)
workflow.add_node("grade_documents", grade_documents)

workflow.set_entry_point("retrieve")
workflow.add_edge("retrieve", "grade_documents")
workflow.add_conditional_edges(
    "grade_documents",
    decide_to_retrieve,
    {"retrieve": "retrieve", "generate": "generate"}
)
workflow.add_edge("generate", END)

app = workflow.compile()

# Run
result = app.invoke({
    "question": "What is RAG?",
    "retries": 0,
    "max_retries": 2
})
```

---

## 13. Challenges & Solutions

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                    COMMON RAG CHALLENGES & SOLUTIONS                         │
├────────────────────────────┬────────────────────────────────────────────────┤
│       CHALLENGE            │              SOLUTIONS                          │
├────────────────────────────┼────────────────────────────────────────────────┤
│ Missing Context            │ • Better chunking strategy                     │
│ (Chunks too small)         │ • Parent-child retrieval                       │
│                            │ • Sentence window retrieval                    │
├────────────────────────────┼────────────────────────────────────────────────┤
│ Noisy Retrieval            │ • Use reranking                                │
│ (Irrelevant results)       │ • Hybrid search (BM25 + vector)                │
│                            │ • Metadata filtering                           │
├────────────────────────────┼────────────────────────────────────────────────┤
│ Hallucination              │ • Faithfulness evaluation                      │
│ (Making up answers)        │ • Strict prompting ("only use context")        │
│                            │ • Verification step                            │
├────────────────────────────┼────────────────────────────────────────────────┤
│ Complex Queries            │ • Query decomposition                          │
│ (Multi-part questions)     │ • Step-back prompting                          │
│                            │ • Sub-query routing                            │
├────────────────────────────┼────────────────────────────────────────────────┤
│ Tables & Figures           │ • Specialized extractors (camelot, unstructured)│
│ (Structured data)          │ • Table-specific chunking                      │
│                            │ • Multi-modal RAG                              │
├────────────────────────────┼────────────────────────────────────────────────┤
│ Large Document Sets        │ • Hierarchical indexing                        │
│ (Millions of chunks)       │ • Approximate nearest neighbor (ANN)          │
│                            │ • Sharding/partitioning                        │
├────────────────────────────┼────────────────────────────────────────────────┤
│ Outdated Information       │ • Document versioning                          │
│ (Stale data)               │ • Time-based filtering                         │
│                            │ • Recency-aware retrieval                      │
├────────────────────────────┼────────────────────────────────────────────────┤
│ Multi-language             │ • Multilingual embeddings                      │
│                            │ • Translation step                             │
│                            │ • Language detection + routing                 │
└────────────────────────────┴────────────────────────────────────────────────┘
```

---

## 📚 Learning Resources

### Papers to Read
1. **Original RAG Paper**: "Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks" (Lewis et al., 2020)
2. **Self-RAG**: "Self-RAG: Learning to Retrieve, Generate, and Critique through Self-Reflection" (2023)
3. **CRAG**: "Corrective Retrieval Augmented Generation" (2024)
4. **HyDE**: "Precise Zero-Shot Dense Retrieval without Relevance Labels" (2022)

### Frameworks & Tools
- **LangChain/LangGraph**: Most popular RAG framework
- **LlamaIndex**: Great for data ingestion and indexing
- **Haystack**: Production-ready pipeline framework
- **RAGAS**: RAG evaluation framework

### Practice Datasets
- SQuAD 2.0
- MS MARCO
- Natural Questions
- Your own documents!

---

## 🎯 Next Steps

1. **Start Simple**: Build a basic RAG with LangChain + Chroma
2. **Experiment**: Try different chunking strategies and compare
3. **Add Reranking**: Implement Cohere or cross-encoder reranking
4. **Evaluate**: Use RAGAS to measure quality
5. **Go Advanced**: Implement Self-RAG or Agentic RAG
6. **Productionize**: Add monitoring, logging, and optimization

Would you like me to dive deeper into any specific aspect of RAG?