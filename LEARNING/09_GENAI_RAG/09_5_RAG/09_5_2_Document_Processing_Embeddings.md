# 9.5.2 Document Ingestion, Splitters, & Embedding Strategies

This guide covers the technical details of extracting unstructured text, cleaning/segmenting it into chunks, and vectorizing it for optimal retrieval.

---

## 9.5.2.1 Document Loaders

Loaders read file streams and convert them into LangChain `Document` objects containing `page_content` (string) and `metadata` (dictionary).

### 1. PDF Loaders Compared

*   **`PyPDFLoader`**: Simple, lightweight parser. Good for standard, digital text-based PDFs. Slow on large files.
*   **`PyMuPDFLoader` (fitz)**: Extremely fast C-based parser. Retrieves text, formatting, and page dimensions. Excellent for high-speed batch workloads.
*   **`PDFPlumberLoader`**: Detailed parser that excels at extracting tables and tabular data from columns. Slow.
*   **`UnstructuredPDFLoader`**: Heavy wrapper that chunks documents into semantic elements (narratives, titles, lists) using layout models.
*   **`AmazonTextractPDFLoader`**: Cloud-based service that executes OCR, extracting tables, key-value forms, and raw text from scanned PDFs.

```python
# PyMuPDF Implementation (Recommended for general speed)
from langchain_community.document_loaders import PyMuPDFLoader

loader = PyMuPDFLoader("contract_draft.pdf")
docs = loader.load() # Returns list of Document objects (one per page)
print(f"Loaded {len(docs)} pages. Content sample:\n", docs[0].page_content[:200])
```

### 2. Web Scrapers
To ingest documentation or web assets, use LangChain web loaders:

```python
from langchain_community.document_loaders import WebBaseLoader, RecursiveUrlLoader
from bs4 import BeautifulSoup

# 1. Scraping a single webpage
loader = WebBaseLoader("https://docs.python.org/3/")
# Customize BeautifulSoup parsing to strip navigation elements
loader.requests_kwargs = {'headers': {'User-Agent': 'Mozilla/5.0'}}
docs = loader.load()

# 2. Recursive Web Crawling (Retrieves linked pages down to a depth)
crawler = RecursiveUrlLoader(
    url="https://docs.python.org/3/library/unittest.html",
    max_depth=2,
    extractor=lambda x: BeautifulSoup(x, "html.parser").text
)
crawled_docs = crawler.load()
```

### 3. Custom Loaders Subclassing BaseLoader
For custom database connections or proprietary file formats, subclass `BaseLoader` and implement `lazy_load`:

```python
from typing import Iterator
from langchain_core.document_loaders import BaseLoader
from langchain_core.documents import Document

class SQLQueryLoader(BaseLoader):
    def __init__(self, connection_string: str, query: str):
        self.connection_string = connection_string
        self.query = query

    def lazy_load(self) -> Iterator[Document]:
        # Connect to DB and stream records
        # Mock database yield:
        db_records = [{"id": 1, "text": "Customer transaction history...", "source": "db_sales"}]
        
        for record in db_records:
            yield Document(
                page_content=record["text"],
                metadata={"id": record["id"], "source": record["source"]}
            )
```

---

## 9.5.2.2 Text Splitters (Chunking Strategies)

Since LLMs have token limits and similarity search matches localized contexts, documents must be split into logical chunks.

```
Original Text: "This is sentence one. \n\n This is sentence two. This is sentence three."
               └───────────────────────┬───────────────────────────────────────┘
                                       ▼ (Splitting)
Chunk 1: "This is sentence one."       Chunk 2: "This is sentence two. This is..."
```

### 1. Recursive Character Text Splitter (Recommended Default)
Splits text recursively using a list of separators in order (`["\n\n", "\n", " ", ""]`). It attempts to keep paragraphs together first, then sentences, and finally words, until the target chunk size is satisfied.

```python
from langchain_text_splitters import RecursiveCharacterTextSplitter

splitter = RecursiveCharacterTextSplitter(
    chunk_size=500,       # Max character count per chunk
    chunk_overlap=50,     # Overlap characters between chunks to preserve context boundaries
    length_function=len
)
chunks = splitter.split_documents(docs)
```

### 2. Semantic Chunking
Splits documents based on semantic distance rather than character/token counts. It measures cosine distance between consecutive sentences and places a breakpoint when the distance exceeds a percentile threshold.

```python
from langchain_experimental.text_splitter import SemanticChunker
from langchain_openai import OpenAIEmbeddings

semantic_splitter = SemanticChunker(
    OpenAIEmbeddings(model="text-embedding-3-small"),
    breakpoint_threshold_type="percentile" # Breaks when sentence distance exceeds e.g. 95th percentile
)
semantic_chunks = semantic_splitter.split_documents(docs)
```

### 3. Markdown Header Splitter
Splits markdown files based on structural headers (`#`, `##`, `###`), preserving header context as metadata keys on each chunk.

```python
from langchain_text_splitters import MarkdownHeaderHeadingSplitter

headers_to_split_on = [
    ("#", "Header_1"),
    ("##", "Header_2"),
]
markdown_splitter = MarkdownHeaderHeadingSplitter(headers_to_split_on=headers_to_split_on)
```

---

## 9.5.2.3 Document Cleaning & Table/Image Extraction

Raw documents contain structural noise that degrades embedding vector quality.

### 1. Table Extraction (pdfplumber)
Standard text extraction turns tables into unreadable strings. Use `pdfplumber` to extract tables and format them as Markdown before chunking.

```python
import pdfplumber

def extract_pdf_tables_as_markdown(pdf_path: str) -> str:
    markdown_tables = []
    with pdfplumber.open(pdf_path) as pdf:
        for page in pdf.pages:
            tables = page.extract_tables()
            for table in tables:
                # Convert table array to markdown string
                headers = table[0]
                rows = table[1:]
                md = f"| {' | '.join(str(h) for h in headers)} |\n"
                md += f"| {' | '.join(['---'] * len(headers))} |\n"
                for row in rows:
                    md += f"| {' | '.join(str(r) for r in row)} |\n"
                markdown_tables.append(md)
    return "\n\n".join(markdown_tables)
```

### 2. Image OCR using Tesseract
Convert scanned PDF pages to images and execute OCR to retrieve hidden text:

```python
import pytesseract
from pdf2image import convert_from_path

def ocr_scanned_pdf(pdf_path: str) -> str:
    images = convert_from_path(pdf_path)
    text_content = []
    for img in images:
        # Run Tesseract OCR on page image
        text = pytesseract.image_to_string(img)
        text_content.append(text)
    return "\n\n".join(text_content)
```

---

## 9.5.2.4 Embedding Strategy & Models

### 1. Model Selection Matrix

| Model | Provider | Dimension | Cost / 1M tokens | Key Strength |
| :--- | :--- | :--- | :--- | :--- |
| **`text-embedding-3-small`** | OpenAI | 1536 (configurable) | \$0.02 | Cheap, industry standard, dimensions compression. |
| **`text-embedding-3-large`** | OpenAI | 3072 (configurable) | \$0.13 | High semantic density for complex domains. |
| **`bge-large-en-v1.5`** | BAAI (Local) | 1024 | Free | Leading open-weights model on MTEB leaderboard. |
| **`all-MiniLM-L6-v2`** | Hugging Face (Local)| 384 | Free | Extremely fast, small VRAM fingerprint. |
| **`embed-english-v3.0`** | Cohere | 1024 | \$0.10 | Excellent search alignment via target input types. |

### 2. Local Inference with Sentence-Transformers

Run open-weights embedding models locally on your GPU using `sentence-transformers`:

```python
from langchain_community.embeddings import HuggingFaceEmbeddings

# Load model onto GPU (cuda)
embeddings = HuggingFaceEmbeddings(
    model_name="BAAI/bge-large-en-v1.5",
    model_kwargs={"device": "cuda"},
    encode_kwargs={"normalize_embeddings": True} # Normalizes to 1.0 for Dot Product speed
)

vector = embeddings.embed_query("Is there an active connection?")
print("Vector length:", len(vector)) # Output: 1024
```

### 3. Matryoshka Embeddings
Traditional embeddings require storing the full vector dimension (e.g. 1536 floats). **Matryoshka Representation Learning** trains models to pack the most important semantic information into the *first* coordinates of the vector. 
*   **How to Use**: You can truncate a 1536-dimension vector down to 256 or 512 dimensions by simply slicing the array (`vector[:256]`). This reduces storage footprints in vector databases by up to **80%** while retaining over **95%** of the model's original retrieval performance.
