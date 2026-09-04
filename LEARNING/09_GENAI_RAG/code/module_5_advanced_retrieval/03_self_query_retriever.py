import os
from langchain_core.documents import Document
from langchain_community.vectorstores import Milvus
from langchain_community.embeddings import HuggingFaceEmbeddings
from langchain.retrievers.self_query.base import SelfQueryRetriever
from langchain.chains.query_constructor.base import AttributeInfo
from langchain_groq import ChatGroq

print("-" * 50)
print("MODULE 5 - SELF-QUERY RETRIEVER")
print("Problem: 'What did Apple release in 2023?' -> A vector search will look for the numbers '2023' in the text.")
print("But 2023 is usually metadata, not semantic text.")
print("Solution: Use an LLM to read the user's natural language and write a strict metadata filter (WHERE year = 2023 AND company = 'Apple') BEFORE doing the vector search.")
print("-" * 50)

docs = [
    Document(page_content="We released the new iPhone 14.", metadata={"year": 2022, "company": "Apple"}),
    Document(page_content="We released the new Vision Pro.", metadata={"year": 2023, "company": "Apple"}),
    Document(page_content="We released the Pixel 8.", metadata={"year": 2023, "company": "Google"})
]

try:
    embeddings = HuggingFaceEmbeddings(model_name="all-MiniLM-L6-v2")
    vector_store = Milvus.from_documents(
        docs, embeddings,
        connection_args={"uri": "./milvus_self_query.db"},
        collection_name="self_query_demo",
        drop_old=True
    )
except Exception as e:
    print(f"Vector store setup failed: {e}")
    exit()

# 1. Define the Metadata Schema for the LLM
# We have to tell the LLM exactly what metadata fields exist in our database so it knows what it can filter on.
metadata_field_info = [
    AttributeInfo(
        name="year",
        description="The year the product was released",
        type="integer",
    ),
    AttributeInfo(
        name="company",
        description="The company that released the product",
        type="string",
    ),
]
document_content_description = "Brief descriptions of tech product releases"

# 2. Setup LLM
os.environ["GROQ_API_KEY"] = os.environ.get("GROQ_API_KEY", "dummy_key")
try:
    llm = ChatGroq(model="llama3-8b-8192", temperature=0)
    
    print("\n1. Setting up SelfQueryRetriever...")
    # Note: SelfQueryRetriever translates the LLM's output into the specific query syntax of the underlying vector store (Milvus in this case).
    retriever = SelfQueryRetriever.from_llm(
        llm,
        vector_store,
        document_content_description,
        metadata_field_info,
        verbose=True
    )
    
    query = "What did Apple release in 2023?"
    print(f"\n2. Executing natural language query: '{query}'")
    print("Behind the scenes, the LLM turns this into: semantic_query='', filter={'and': [{'eq': ('company', 'Apple')}, {'eq': ('year', 2023)}]}")
    
    # Try to execute (will fail if API key is invalid)
    docs = retriever.invoke(query)
    for d in docs:
        print(f"Result: {d.page_content} (Metadata: {d.metadata})")
        
except Exception as e:
    print(f"\n(Execution skipped/failed due to API key: {e})")

print("\nSummary: Self-Querying is vital for E-commerce or log data where users want to search by both meaning ('a red shirt') and exact constraints ('under $20').")
