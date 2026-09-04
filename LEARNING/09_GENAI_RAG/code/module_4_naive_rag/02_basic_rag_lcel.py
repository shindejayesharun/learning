import os
from langchain_core.documents import Document
from langchain_core.prompts import PromptTemplate
from langchain_core.runnables import RunnablePassthrough
from langchain_core.output_parsers import StrOutputParser

# Using local embeddings and Milvus for the Vector DB, and Groq for the LLM
from langchain_community.embeddings import HuggingFaceEmbeddings
from langchain_milvus import Milvus
from langchain_groq import ChatGroq

print("-" * 50)
print("MODULE 4 - BASIC RAG PIPELINE (LCEL)")
print("We will connect: Retriever -> Prompt -> LLM -> Output")
print("We use LCEL (LangChain Expression Language) with the '|' pipe operator.")
print("-" * 50)

# 1. Setup Mock Vector DB
docs = [
    Document(page_content="The secret password for the mainframe is 'Bumblebee'."),
    Document(page_content="To reset the server, hold the power button for 10 seconds.")
]

try:
    embeddings = HuggingFaceEmbeddings(model_name="all-MiniLM-L6-v2")
    
    # We use a temporary collection in Milvus Lite
    vector_store = Milvus.from_documents(
        docs,
        embeddings,
        connection_args={"uri": "./milvus_demo.db"},
        collection_name="naive_rag_demo",
        drop_old=True
    )
    
    # Convert Vector Store into a Retriever
    # A retriever is an interface that returns documents given a string query
    retriever = vector_store.as_retriever(search_kwargs={"k": 1})
    print("1. Retriever created.")
except Exception as e:
    print(f"Failed to setup vector store: {e}")
    exit()

# 2. Setup the LLM
# Make sure your GROQ_API_KEY is in the environment
os.environ["GROQ_API_KEY"] = os.environ.get("GROQ_API_KEY", "dummy_key_wont_actually_run")
llm = ChatGroq(model="llama3-8b-8192", temperature=0)
print("2. LLM (Groq) initialized.")

# 3. Setup the Prompt
template = """Answer the question based ONLY on the following context.
If you don't know the answer, just say you don't know.

Context:
{context}

Question: {question}

Answer:"""
prompt = PromptTemplate.from_template(template)
print("3. Prompt Template created.")

# Helper function to format retrieved documents into a single string
def format_docs(docs):
    return "\n\n".join(doc.page_content for doc in docs)

# 4. Build the LCEL Chain
# Read this as: 
# a) Take the input dictionary. For 'context', run the query through the retriever and format the docs.
# b) For 'question', just pass the user's query through (RunnablePassthrough).
# c) Pass that dictionary to the Prompt.
# d) Pass the formatted prompt to the LLM.
# e) Parse the LLM output into a clean string.
print("4. Building LCEL Chain...")
rag_chain = (
    {"context": retriever | format_docs, "question": RunnablePassthrough()}
    | prompt
    | llm
    | StrOutputParser()
)

print("\n" + "="*50)
print("READY! To run this, you need a valid GROQ_API_KEY.")
print("Usage:")
print("response = rag_chain.invoke('What is the secret password?')")
print("print(response)")
print("="*50)
print("Why LCEL? Because it automatically supports streaming, async, and batching out of the box without changing the code!")
