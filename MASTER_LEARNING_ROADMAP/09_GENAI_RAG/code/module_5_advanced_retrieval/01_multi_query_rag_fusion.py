import os
import logging
from langchain.retrievers.multi_query import MultiQueryRetriever
from langchain_groq import ChatGroq
from langchain_community.embeddings import HuggingFaceEmbeddings
from langchain_milvus import Milvus
from langchain_core.documents import Document

# Set up logging to see exactly what queries the LLM generates behind the scenes!
logging.basicConfig()
logging.getLogger("langchain.retrievers.multi_query").setLevel(logging.INFO)

print("-" * 50)
print("MODULE 5 - MULTI-QUERY RETRIEVAL & RAG FUSION")
print("Problem: A user's query might be worded poorly and miss the right vectors.")
print("Solution: Ask an LLM to generate 3-5 alternative ways to ask the same question,")
print("search the Vector DB for ALL of them, and combine the unique results.")
print("-" * 50)

# 1. Setup Mock Vector DB
docs = [
    Document(page_content="Our Q3 revenue increased by 15% due to cloud sales.", metadata={"topic": "finance"}),
    Document(page_content="The new AI hardware cluster was deployed in September.", metadata={"topic": "engineering"}),
    Document(page_content="Employee satisfaction score rose to 4.8/5.", metadata={"topic": "hr"})
]

try:
    embeddings = HuggingFaceEmbeddings(model_name="all-MiniLM-L6-v2")
    vector_store = Milvus.from_documents(
        docs, embeddings,
        connection_args={"uri": "./milvus_multi_query.db"},
        collection_name="multi_query_demo",
        drop_old=True
    )
    # Base retriever
    base_retriever = vector_store.as_retriever(search_kwargs={"k": 1})
except Exception as e:
    print(f"Vector store setup failed: {e}")
    exit()

# 2. Setup LLM
# We need an LLM to generate the alternative queries.
os.environ["GROQ_API_KEY"] = os.environ.get("GROQ_API_KEY", "dummy_key")
try:
    llm = ChatGroq(model="llama3-8b-8192", temperature=0)
except Exception:
    print("Failed to init Groq. Need API key.")
    exit()

# 3. Setup MultiQueryRetriever
print("\nCreating Multi-Query Retriever...")
# It uses the LLM to write the variations, then uses the base_retriever to fetch for each variation.
mq_retriever = MultiQueryRetriever.from_llm(
    retriever=base_retriever,
    llm=llm
)

# 4. Run the query
user_query = "Tell me about our company's money making performance recently."

print(f"\nUser's Original Query: '{user_query}'")
print("\nExecuting Search... (Watch the INFO logs below to see the generated queries!)")
print("-" * 30)

try:
    # If the API key is fake, this will fail. But we wrap in try-except to show the code.
    unique_docs = mq_retriever.invoke(user_query)
    
    print("-" * 30)
    print(f"Retrieved {len(unique_docs)} unique documents across all variations:")
    for d in unique_docs:
        print(f"- {d.page_content}")
except Exception as e:
    print(f"\n(Execution skipped because of invalid API Key, but the code structure is correct. Error: {e})")

print("\nSummary: Multi-Query increases Recall (finding the needle in the haystack) by attacking the Vector DB from multiple linguistic angles. RAG-Fusion takes this a step further by using a reciprocal rank formula to score the overlaps!")
