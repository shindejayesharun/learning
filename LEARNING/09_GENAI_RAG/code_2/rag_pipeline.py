"""
RAG Pipeline Module
Handles Document Loading, Chunking, Vector Storage (FAISS), and Advanced Retrieval Strategies.
Includes:
- Standard Retriever
- Multi-Query Retriever
- Contextual Compression Retriever
"""

import os
import warnings
from typing import List

warnings.filterwarnings("ignore", category=DeprecationWarning)
warnings.filterwarnings("ignore", category=UserWarning)

from langchain_community.document_loaders import PyPDFLoader, TextLoader
from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain_community.vectorstores import FAISS
from langchain_community.embeddings import HuggingFaceEmbeddings
from langchain_core.documents import Document
from langchain_core.vectorstores import VectorStoreRetriever

def build_vectorstore(
    source: str = "test_doc.txt",
    chunk_size: int = 500,
    chunk_overlap: int = 50,
    embedding_model: str = "all-MiniLM-L6-v2"
) -> FAISS:
    """
    Loads text/PDF document, splits into chunks, embeds with local HuggingFace embeddings,
    and returns an in-memory FAISS VectorStore.
    """
    # 1. Load document
    if source.endswith(".pdf"):
        if not os.path.exists(source):
            raise FileNotFoundError(f"PDF file not found at: {source}")
        loader = PyPDFLoader(source)
        raw_docs = loader.load()
    else:
        # Create sample file if missing
        if not os.path.exists(source):
            with open(source, "w", encoding="utf-8") as f:
                f.write(
                    "LangChain is a framework for developing applications powered by language models.\n"
                    "Grok is a frontier AI model developed by xAI.\n"
                    "LangGraph is a library for building stateful, multi-actor applications with LLMs.\n"
                    "Retrieval-Augmented Generation (RAG) grounds LLM responses on specific documents.\n"
                    "FAISS (Facebook AI Similarity Search) provides fast vector search functionality."
                )
        loader = TextLoader(source, encoding="utf-8")
        raw_docs = loader.load()

    # 2. Chunk text
    text_splitter = RecursiveCharacterTextSplitter(
        chunk_size=chunk_size,
        chunk_overlap=chunk_overlap
    )
    splits = text_splitter.split_documents(raw_docs)
    print(f"[RAG Pipeline] Loaded & Split '{source}' into {len(splits)} chunks.")

    # 3. Create Embeddings & Store in FAISS
    print(f"[RAG Pipeline] Generating embeddings with '{embedding_model}'...")
    embeddings = HuggingFaceEmbeddings(model_name=embedding_model)
    vectorstore = FAISS.from_documents(documents=splits, embedding=embeddings)
    return vectorstore

def get_standard_retriever(vectorstore: FAISS, k: int = 3) -> VectorStoreRetriever:
    """Way A: Standard Similarity Search Retriever."""
    return vectorstore.as_retriever(search_kwargs={"k": k})

def get_multi_query_retriever(vectorstore: FAISS, llm, k: int = 3):
    """
    Way B: Multi-Query Retriever (Generates variations of the input query to capture multiple angles).
    """
    from langchain.retrievers.multi_query import MultiQueryRetriever
    return MultiQueryRetriever.from_llm(
        retriever=vectorstore.as_retriever(search_kwargs={"k": k}),
        llm=llm
    )

def get_contextual_compression_retriever(vectorstore: FAISS, llm, k: int = 3):
    """
    Way C: Contextual Compression Retriever (Strips out irrelevant passages from retrieved docs).
    """
    from langchain.retrievers.document_compressors import LLMChainExtractor
    from langchain.retrievers import ContextualCompressionRetriever
    
    compressor = LLMChainExtractor.from_llm(llm)
    return ContextualCompressionRetriever(
        base_compressor=compressor,
        base_retriever=vectorstore.as_retriever(search_kwargs={"k": k})
    )

def format_docs(docs: List[Document]) -> str:
    """Helper to join document contents into a clean text block."""
    return "\n\n".join([f"--- Chunk {i+1} ---\n" + doc.page_content for i, doc in enumerate(docs)])

if __name__ == "__main__":
    # Quick standalone test
    vs = build_vectorstore()
    retriever = get_standard_retriever(vs)
    results = retriever.invoke("What is Grok?")
    print("\n[Test Retrieval Results]:")
    print(format_docs(results))
