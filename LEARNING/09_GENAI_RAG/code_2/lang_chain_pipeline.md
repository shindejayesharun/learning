Welcome to the comprehensive, end-to-end LangChain masterclass. 

We are going to build an **Agentic RAG (Retrieval-Augmented Generation) Assistant**. This project will ingest a PDF, allow the LLM to search it, give the LLM tools (like a calculator and web search), and remember chat history.

### 🌟 The "Dev vs. Prod" LLM Strategy
You requested **Grok (xAI) for testing** and **another LLM (like OpenAI/Anthropic) for production**. 
The modern, best-practice way to do this in LangChain is using `init_chat_model`. It allows you to swap models dynamically without rewriting your chain logic.

---

### Phase 1: Environment & LLM Setup

First, install the required packages:
```bash
pip install langchain langchain-core langchain-openai langchain-community faiss-cpu pypdf langgraph python-dotenv
```

Create a `.env` file:
```env
# Dev (Grok)
XAI_API_KEY=xai-your_grok_key_here
# Prod (OpenAI)
OPENAI_API_KEY=sk-your_openai_key_here
ENVIRONMENT=dev # Change to 'prod' to switch LLMs
```

**The Code:**
```python
import os
from dotenv import load_dotenv
from langchain.chat_models import init_chat_model

load_dotenv()

def get_llm():
    """Returns Grok for Dev, OpenAI for Prod."""
    env = os.getenv("ENVIRONMENT", "dev")
    
    if env == "dev":
        # Grok is OpenAI-compatible. We use ChatOpenAI with xAI's base URL.
        return init_chat_model(
            model="grok-beta", 
            model_provider="openai", # Tells LangChain to use OpenAI SDK format
            api_key=os.getenv("XAI_API_KEY"),
            base_url="https://api.x.ai/v1" # xAI endpoint
        )
    else:
        # Production: Switch to OpenAI, Anthropic, etc.
        return init_chat_model(
            model="gpt-4o", 
            model_provider="openai",
            api_key=os.getenv("OPENAI_API_KEY")
        )

llm = get_llm()
print(f"Using LLM: {llm.model_name}")
```

---

### Phase 2: Building Chains (Multiple Ways)

LangChain has evolved. We will look at the **Old Way** (for context) and the **Modern Way** (LCEL - LangChain Expression Language).

#### Way 1: The Old Way (Deprecated, but you'll see it in old tutorials)
```python
# DO NOT USE IN NEW PROJECTS
from langchain.chains import LLMChain
from langchain.prompts import PromptTemplate

prompt = PromptTemplate(template="Tell me a joke about {topic}", input_variables=["topic"])
# chain = LLMChain(llm=llm, prompt=prompt) 
```

#### Way 2: The Modern Way (LCEL - LangChain Expression Language)
LCEL uses the `|` (pipe) operator. It is synchronous, asynchronous, and streamable out of the box.

```python
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser

# 1. Define Prompt
prompt = ChatPromptTemplate.from_messages([
    ("system", "You are a helpful assistant."),
    ("user", "Tell me a joke about {topic}")
])

# 2. Define Output Parser (converts AIMessage to string)
parser = StrOutputParser()

# 3. Chain them using LCEL
chain = prompt | llm | parser

# Run it
result = chain.invoke({"topic": "programming"})
print(result)
```

---

### Phase 3: RAG - Ingesting and Retrieving Data

We need to load a document, split it, embed it, and store it.

#### Step 3.1: Load and Split
```python
from langchain_community.document_loaders import PyPDFLoader
from langchain.text_splitter import RecursiveCharacterTextSplitter

# Load a sample PDF (replace with your file path)
loader = PyPDFLoader("sample_document.pdf") 
documents = loader.load()

# Split into chunks
text_splitter = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=200)
splits = text_splitter.split_documents(documents)
```

#### Step 3.2: Vector Store (FAISS)
```python
from langchain_openai import OpenAIEmbeddings
from langchain_community.vectorstores import FAISS

# Note: For Grok dev, you can still use OpenAI embeddings, or use HuggingFace embeddings for free.
# Let's use a free local embedding model so you don't need an OpenAI key for dev.
from langchain_community.embeddings import HuggingFaceEmbeddings
embeddings = HuggingFaceEmbeddings(model_name="sentence-transformers/all-MiniLM-L6-v2")

vectorstore = FAISS.from_documents(documents=splits, embedding=embeddings)
```

#### Step 3.3: Retrieval (Multiple Ways)
Here is where we satisfy your request to see **multiple ways** to do the same thing.

**Way A: Standard Retriever (Simple)**
```python
retriever = vectorstore.as_retriever(search_kwargs={"k": 3})
docs = retriever.invoke("What is the main topic of the document?")
```

**Way B: Multi-Query Retriever (Advanced - Better for complex questions)**
*How it works:* The LLM generates 3 different variations of the user's question, retrieves docs for all 3, and combines them.
```python
from langchain.retrievers.multi_query import MultiQueryRetriever

multi_retriever = MultiQueryRetriever.from_llm(
    retriever=vectorstore.as_retriever(), 
    llm=llm
)
# If user asks: "How do the financial results compare to last year?"
# LLM generates: 
# 1. "What are the current financial results?"
# 2. "What were last year's financial results?"
# 3. "What is the year-over-year financial comparison?"
docs = multi_retriever.invoke("How do the financial results compare to last year?")
```

**Way C: Contextual Compression (Advanced - Removes irrelevant text from retrieved docs)**
```python
from langchain.retrievers.document_compressors import LLMChainExtractor
from langchain.retrievers import ContextualCompressionRetriever

compressor = LLMChainExtractor.from_llm(llm)
compression_retriever = ContextualCompressionRetriever(
    base_compressor=compressor, 
    base_retriever=vectorstore.as_retriever()
)
```

#### Step 3.4: The RAG Chain (LCEL)
```python
from langchain_core.runnables import RunnablePassthrough

def format_docs(docs):
    return "\n\n".join(doc.page_content for doc in docs)

rag_prompt = ChatPromptTemplate.from_messages([
    ("system", "Answer based on context:\n{context}"),
    ("user", "{question}")
])

rag_chain = (
    {"context": retriever | format_docs, "question": RunnablePassthrough()}
    | rag_prompt
    | llm
    | StrOutputParser()
)

print(rag_chain.invoke("What is the summary of the document?"))
```

---

### Phase 4: Tools and Agents (Multiple Ways)

Now we give the LLM "Tools" (like a calculator or the RAG retriever) so it can act as an Agent.

#### Step 4.1: Define Tools
```python
from langchain_core.tools import tool
import math

@tool
def calculator(expression: str) -> str:
    """Use this tool to evaluate math expressions. Input should be a valid math string."""
    try:
        return str(eval(expression, {"__builtins__": None}, {"math": math}))
    except Exception as e:
        return f"Error: {e}"

@tool
def rag_search(query: str) -> str:
    """Use this tool to search the company PDF document for information."""
    docs = retriever.invoke(query)
    return format_docs(docs)

tools = [calculator, rag_search]
```

#### Step 4.2: Building the Agent (Multiple Ways)

**Way A: The Legacy LangChain Agent (`create_tool_calling_agent`)**
*Note: This is the older way. It works, but LangGraph is the new standard.*
```python
from langchain.agents import create_tool_calling_agent, AgentExecutor
from langchain_core.prompts import ChatPromptTemplate, MessagesPlaceholder

agent_prompt = ChatPromptTemplate.from_messages([
    ("system", "You are a helpful assistant. Use tools to answer."),
    MessagesPlaceholder(variable_name="chat_history"),
    ("user", "{input}"),
    MessagesPlaceholder(variable_name="agent_scratchpad"),
])

agent = create_tool_calling_agent(llm, tools, agent_prompt)
agent_executor = AgentExecutor(agent=agent, tools=tools, verbose=True)

agent_executor.invoke({"input": "What is the square root of the number of pages in the PDF?"})
```

**Way B: The Modern LangGraph Agent (`create_react_agent`) - RECOMMENDED**
*Note: This is the state-of-the-art way. It uses a graph-based approach, handles loops better, and is production-ready.*
```python
from langgraph.prebuilt import create_react_agent

# Much simpler! No need for AgentExecutor or complex prompts.
graph_agent = create_react_agent(llm, tools)

# Invoke it
response = graph_agent.invoke({
    "messages": [("user", "Calculate 45 * 12, then search the PDF for 'revenue'")]
})

# Extract the final answer
final_answer = response["messages"][-1].content
print(final_answer)
```

---

### Phase 5: Adding Memory (Chat History)

To make it a real chatbot, it needs to remember past conversations. We will integrate memory into our **Modern LangGraph Agent**.

```python
from langgraph.checkpoint.memory import MemorySaver

# 1. Create a memory saver (In production, use PostgresSaver or RedisSaver)
memory = MemorySaver()

# 2. Recreate the agent with the memory checkpointer
agent_with_memory = create_react_agent(
    llm, 
    tools, 
    checkpointer=memory # This enables memory!
)

# 3. Define a Thread ID (simulating a specific user session)
config = {"configurable": {"thread_id": "user_123_session_1"}}

# Turn 1
response1 = agent_with_memory.invoke(
    {"messages": [("user", "My name is Alice and I love Python.")]},
    config=config
)

# Turn 2 (Notice we don't pass the history, the agent remembers!)
response2 = agent_with_memory.invoke(
    {"messages": [("user", "What is my name and what programming language do I love?")]},
    config=config
)

print(response2["messages"][-1].content) 
# Output: "Your name is Alice and you love Python."
```

---

### Phase 6: The End-to-End Production-Ready Script

Here is the complete, unified script combining Grok/Prod swapping, RAG, Tools, Agents, and Memory.

```python
import os
from dotenv import load_dotenv
from langchain.chat_models import init_chat_model
from langchain_community.document_loaders import TextLoader # Using text for easy testing
from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain_community.vectorstores import FAISS
from langchain_community.embeddings import HuggingFaceEmbeddings
from langchain_core.tools import tool
from langgraph.prebuilt import create_react_agent
from langgraph.checkpoint.memory import MemorySaver

# 1. SETUP
load_dotenv()
ENV = os.getenv("ENVIRONMENT", "dev")

if ENV == "dev":
    llm = init_chat_model(model="grok-beta", model_provider="openai", 
                          api_key=os.getenv("XAI_API_KEY"), base_url="https://api.x.ai/v1")
else:
    llm = init_chat_model(model="gpt-4o", model_provider="openai", 
                          api_key=os.getenv("OPENAI_API_KEY"))

# 2. RAG SETUP (Fake data for testing)
with open("test_doc.txt", "w") as f:
    f.write("LangChain is a framework for LLM apps. Grok is an AI by xAI. LangGraph is for agents.")

loader = TextLoader("test_doc.txt")
docs = RecursiveCharacterTextSplitter(chunk_size=100, chunk_overlap=20).split_documents(loader.load())
vectorstore = FAISS.from_documents(docs, HuggingFaceEmbeddings(model_name="all-MiniLM-L6-v2"))
retriever = vectorstore.as_retriever()

# 3. TOOLS
@tool
def search_knowledge_base(query: str) -> str:
    """Search the internal knowledge base for facts."""
    docs = retriever.invoke(query)
    return "\n".join([d.page_content for d in docs])

@tool
def multiply(a: int, b: int) -> int:
    """Multiply two numbers."""
    return a * b

tools = [search_knowledge_base, multiply]

# 4. AGENT WITH MEMORY
memory = MemorySaver()
agent = create_react_agent(llm, tools, checkpointer=memory)
config = {"configurable": {"thread_id": "session_99"}}

# 5. CHAT LOOP
print(f"--- Running in {ENV.upper()} mode with {llm.model_name} ---")
print("Type 'quit' to exit.\n")

while True:
    user_input = input("You: ")
    if user_input.lower() in ['quit', 'exit']:
        break
        
    response = agent.invoke(
        {"messages": [("user", user_input)]},
        config=config
    )
    
    # The last message is the AI's response
    ai_message = response["messages"][-1].content
    print(f"AI: {ai_message}\n")
```

### Summary of What You Learned:
1. **LLM Swapping:** Used `init_chat_model` to seamlessly switch between Grok (Dev) and OpenAI (Prod).
2. **LCEL:** Used the `|` pipe operator to build chains instead of deprecated `LLMChain`.
3. **RAG:** Built a retrieval pipeline and saw 3 ways to retrieve (Standard, Multi-Query, Contextual Compression).
4. **Agents:** Saw the legacy `AgentExecutor` vs the modern, recommended `create_react_agent` (LangGraph).
5. **Memory:** Added persistent chat history using LangGraph's `checkpointer`.

### Next Steps for Production:
*   **Tracing:** Add `os.environ["LANGSMITH_TRACING"] = "true"` to visualize your chains and debug Grok's outputs.
*   **Vector DB:** Swap `FAISS` (in-memory) for `Pinecone`, `Weaviate`, or `PGVector` for production persistence.
*   **Memory:** Swap `MemorySaver` (in-memory) for `PostgresSaver` so chat history survives server restarts.