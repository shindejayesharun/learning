from langchain.retrievers import ParentDocumentRetriever
from langchain_community.vectorstores import Milvus
from langchain_community.embeddings import HuggingFaceEmbeddings
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_core.documents import Document
from langchain.storage import InMemoryStore

print("-" * 50)
print("MODULE 5 - PARENT DOCUMENT RETRIEVER")
print("Problem: Small chunks have high search precision, but lack enough context for the LLM to answer properly.")
print("Large chunks have great context, but introduce noise in the vector search.")
print("Solution: Split documents into SMALL chunks for the Vector DB.")
print("When a small chunk matches, return its original LARGE parent chunk to the LLM.")
print("-" * 50)

# Dummy document (A full page of text)
large_document = Document(
    page_content="""
    [PARENT DOCUMENT START]
    Section 1: The CEO is John Doe. He started the company in 2015. 
    Section 2: The company's main product is the 'Turbo Widget'. It is made of titanium and costs $50.
    Section 3: Our headquarters is located in Austin, Texas. We have 500 employees.
    [PARENT DOCUMENT END]
    """,
    metadata={"source": "company_handbook.pdf"}
)

try:
    embeddings = HuggingFaceEmbeddings(model_name="all-MiniLM-L6-v2")
    
    # We use an InMemoryStore to hold the LARGE parent chunks (in production, use Redis or MongoDB)
    store = InMemoryStore()
    
    # We use Milvus to hold the SMALL child chunks (the vectors)
    vector_store = Milvus(
        embedding_function=embeddings,
        connection_args={"uri": "./milvus_parent_doc.db"},
        collection_name="child_chunks_demo",
        drop_old=True
    )
    
    # We need two splitters! One for parents, one for children.
    # In this case, we won't split the parent (we keep the whole document as parent)
    # We will split the children into tiny 50-character chunks
    child_splitter = RecursiveCharacterTextSplitter(chunk_size=50)
    
    retriever = ParentDocumentRetriever(
        vectorstore=vector_store,
        docstore=store,
        child_splitter=child_splitter,
        # If we wanted to split the parent into medium chunks, we'd add parent_splitter=...
    )
    
    print("\n1. Ingesting Document into Parent/Child system...")
    retriever.add_documents([large_document])
    
    print("Done! The docstore has the full document. The vectorstore has the tiny pieces.")
    
    print("\n2. Querying for a specific tiny detail: 'What is the widget made of?'")
    query = "What is the widget made of?"
    
    # Behind the scenes:
    # 1. It searches the Vector DB for "titanium" (matches the tiny child chunk).
    # 2. It looks up the parent ID of that child chunk.
    # 3. It fetches the FULL parent document from the InMemoryStore and returns it!
    
    retrieved_docs = retriever.invoke(query)
    
    print(f"\nRetrieved {len(retrieved_docs)} document(s).")
    print(f"Content returned to LLM:\n{retrieved_docs[0].page_content.strip()}")
    
except Exception as e:
    print(f"Error: {e}")

print("\nSummary: Parent Document Retriever gives you the best of both worlds: highly accurate search (small vectors) and rich context for generation (large text).")
