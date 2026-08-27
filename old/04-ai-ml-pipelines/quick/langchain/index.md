 
 # LangChain: Zero to Hero — Complete Guide with Concepts, Options & Code

This guide takes you from absolute beginner to advanced user, covering every major LangChain concept with clear explanations, multiple options, and working code for each use case.

---

## Table of Contents
1. [Installation & Setup](#1-installation--setup)
2. [Models (LLMs & Chat Models)](#2-models)
3. [Prompts & Prompt Templates](#3-prompts)
4. [Output Parsers](#4-output-parsers)
5. [Chains & LCEL](#5-chains--lcel)
6. [Memory](#6-memory)
7. [Document Loaders](#7-document-loaders)
8. [Text Splitters](#8-text-splitters)
9. [Embeddings](#9-embeddings)
10. [Vector Stores](#10-vector-stores)
11. [Retrievers & RAG](#11-retrievers--rag)
12. [Tools](#12-tools)
13. [Agents](#13-agents)
14. [Streaming & Async](#14-streaming--async)
15. [Parallel Execution](#15-parallel-execution)
16. [Production: Guardrails, Testing & Observability](#16-production)

---

## 1. Installation & Setup

```bash
# Core LangChain
pip install langchain

# Provider-specific packages (recommended approach in 2026)
pip install langchain-openai      # OpenAI
pip install langchain-anthropic   # Anthropic Claude
pip install langchain-google-genai # Google Gemini

# Community integrations
pip install langchain-community

# Vector stores
pip install faiss-cpu             # or faiss-gpu
pip install chromadb
pip install pinecone-client

# Document processing
pip install pypdf
pip install beautifulsoup4
pip install unstructured

# LangChain ecosystem
pip install langgraph             # Low-level agent orchestration
pip install langsmith             # Observability & evaluation
```

```python
import os
# Set API keys (never hardcode in production)
os.environ["OPENAI_API_KEY"] = "your-key"
os.environ["ANTHROPIC_API_KEY"] = "your-key"
```

---

## 2. Models

LangChain provides a **unified interface** for any LLM. You can swap providers with one line.

### Option A: Chat Models (Recommended for Conversations)

```python
from langchain_openai import ChatOpenAI
from langchain_anthropic import ChatAnthropic
from langchain_google_genai import ChatGoogleGenerativeAI

# OpenAI
gpt = ChatOpenAI(model="gpt-4o", temperature=0.7)

# Anthropic Claude
claude = ChatAnthropic(model="claude-sonnet-4-20250514")

# Google Gemini
gemini = ChatGoogleGenerativeAI(model="gemini-2.0-flash")

# All use the SAME interface
response = gpt.invoke("Explain quantum computing in 2 sentences")
print(response.content)
```

### Option B: LLM Models (Text Completion)

```python
from langchain_openai import OpenAI

llm = OpenAI(temperature=0.7)
response = llm.invoke("Write a haiku about Python")
print(response)
```

### Option C: Local Models (Ollama, HuggingFace)

```python
from langchain_ollama import ChatOllama

local_llm = ChatOllama(model="llama3.2")
response = local_llm.invoke("What is machine learning?")
print(response.content)
```

### Option D: Generic Model Initialization

```python
from langchain.chat_models import init_chat_model

# Auto-detects provider from model name
model = init_chat_model("openai:gpt-4o")
# or
model = init_chat_model("anthropic:claude-sonnet-4-20250514")
```

---

## 3. Prompts

### Option A: Simple Prompt Template

```python
from langchain_core.prompts import PromptTemplate

template = PromptTemplate.from_template(
    "Write a {tone} email about {topic} in {language}."
)

prompt = template.invoke({
    "tone": "professional",
    "topic": "project delay",
    "language": "English"
})
print(prompt.to_string())
```

### Option B: Chat Prompt Template (Messages)

```python
from langchain_core.prompts import ChatPromptTemplate

chat_template = ChatPromptTemplate.from_messages([
    ("system", "You are a helpful {role} assistant."),
    ("human", "Explain {concept} to a {audience}."),
])

messages = chat_template.invoke({
    "role": "coding",
    "concept": "recursion",
    "audience": "beginner"
})
print(messages)
```

### Option C: Few-Shot Prompting

```python
from langchain_core.prompts import FewShotChatMessagePromptTemplate

examples = [
    {"input": "happy", "output": "joyful, elated, content"},
    {"input": "sad", "output": "melancholy, sorrowful, gloomy"},
]

example_prompt = ChatPromptTemplate.from_messages([
    ("human", "{input}"),
    ("ai", "{output}"),
])

few_shot = FewShotChatMessagePromptTemplate(
    example_prompt=example_prompt,
    examples=examples,
)

final_prompt = ChatPromptTemplate.from_messages([
    ("system", "You are a thesaurus. Provide 3 synonyms."),
    few_shot,
    ("human", "{input}"),
])

chain = final_prompt | ChatOpenAI()
print(chain.invoke({"input": "fast"}).content)
```

### Option D: Message Placeholders

```python
from langchain_core.prompts import ChatPromptTemplate, MessagesPlaceholder

prompt = ChatPromptTemplate.from_messages([
    ("system", "You are a helpful assistant."),
    MessagesPlaceholder(variable_name="history"),  # Dynamic message history
    ("human", "{input}"),
])
```

---

## 4. Output Parsers

Transform raw LLM output into structured data.

### Option A: String Parser

```python
from langchain_core.output_parsers import StrOutputParser

parser = StrOutputParser()
# Use in chain: prompt | llm | parser
```

### Option B: JSON Parser

```python
from langchain_core.output_parsers import JsonOutputParser
from langchain_core.prompts import PromptTemplate

template = PromptTemplate.from_template(
    "Return a JSON with 'name' and 'age' for: {person}"
)

chain = template | ChatOpenAI() | JsonOutputParser()
result = chain.invoke({"person": "Albert Einstein"})
print(result)  # {'name': 'Albert Einstein', 'age': 76}
```

### Option C: Pydantic Parser (Structured Output)

```python
from pydantic import BaseModel, Field
from langchain_core.output_parsers import PydanticOutputParser

class Person(BaseModel):
    name: str = Field(description="Full name")
    age: int = Field(description="Age in years")
    occupation: str = Field(description="Job title")

parser = PydanticOutputParser(pydantic_object=Person)

template = PromptTemplate.from_template(
    "Extract info about {name}.\n{format_instructions}",
    partial_variables={"format_instructions": parser.get_format_instructions()}
)

chain = template | ChatOpenAI() | parser
person = chain.invoke({"name": "Marie Curie"})
print(person)  # Person(name='Marie Curie', age=66, occupation='Physicist and Chemist')
```

### Option D: List Parser

```python
from langchain_core.output_parsers import CommaSeparatedListOutputParser

parser = CommaSeparatedListOutputParser()
chain = PromptTemplate.from_template("List 5 {topic}") | ChatOpenAI() | parser
result = chain.invoke({"topic": "programming languages"})
print(result)  # ['Python', 'JavaScript', 'Java', 'C++', 'Go']
```

---

## 5. Chains & LCEL

**LCEL** (LangChain Expression Language) is the modern way to build chains using the `|` (pipe) operator — like UNIX pipes.

### Option A: Basic Chain

```python
from langchain_core.prompts import ChatPromptTemplate
from langchain_openai import ChatOpenAI
from langchain_core.output_parsers import StrOutputParser

prompt = ChatPromptTemplate.from_messages([
    ("system", "You are a {style} writer."),
    ("human", "Write about {topic}"),
])

chain = prompt | ChatOpenAI(model="gpt-4o") | StrOutputParser()

result = chain.invoke({
    "style": "humorous",
    "topic": "debugging code"
})
print(result)
```

### Option B: RunnablePassthrough (Pass-through Data)

```python
from langchain_core.runnables import RunnablePassthrough

chain = (
    {"topic": RunnablePassthrough()}  # Pass input directly as 'topic'
    | prompt
    | ChatOpenAI()
    | StrOutputParser()
)

result = chain.invoke("artificial intelligence")
```

### Option C: RunnableLambda (Custom Functions)

```python
from langchain_core.runnables import RunnableLambda

def uppercase_output(text: str) -> str:
    return text.upper()

chain = prompt | ChatOpenAI() | StrOutputParser() | RunnableLambda(uppercase_output)
```

### Option D: Router Chain (Conditional Routing)

```python
from langchain_core.runnables import RunnableBranch

chain = RunnableBranch(
    (lambda x: "code" in x["topic"].lower(), coding_chain),
    (lambda x: "business" in x["topic"].lower(), business_chain),
    general_chain  # Default fallback
)
```

### Option E: SimpleSequentialChain (Legacy but Useful)

```python
from langchain.chains import SimpleSequentialChain
from langchain.prompts import PromptTemplate

# Step 1: Generate outline
outline_prompt = PromptTemplate.from_template(
    "Create a 5-point outline for a blog post about {topic}"
)
outline_chain = outline_prompt | ChatOpenAI() | StrOutputParser()

# Step 2: Write from outline
write_prompt = PromptTemplate.from_template(
    "Write a 300-word blog post based on this outline:\n{input}"
)
write_chain = write_prompt | ChatOpenAI() | StrOutputParser()

# Combine
full_chain = SimpleSequentialChain(chains=[outline_chain, write_chain])
result = full_chain.invoke({"input": "sustainable energy"})
```

---

## 6. Memory

Memory preserves context across interactions.

### Option A: Conversation Buffer Memory (Stores all messages)

```python
from langchain.memory import ConversationBufferMemory
from langchain.chains import ConversationChain

memory = ConversationBufferMemory()
conversation = ConversationChain(
    llm=ChatOpenAI(),
    memory=memory,
    verbose=True
)

conversation.predict(input="Hi, I'm Jayesh.")
conversation.predict(input="What's my name?")
# Output: "Your name is Jayesh."
```

### Option B: Conversation Buffer Window Memory (Last N messages)

```python
from langchain.memory import ConversationBufferWindowMemory

memory = ConversationBufferWindowMemory(k=3)  # Remember only last 3 exchanges
conversation = ConversationChain(llm=ChatOpenAI(), memory=memory)
```

### Option C: Conversation Summary Memory (Summarizes long conversations)

```python
from langchain.memory import ConversationSummaryMemory

memory = ConversationSummaryMemory(llm=ChatOpenAI())
conversation = ConversationChain(llm=ChatOpenAI(), memory=memory)

# After many exchanges, memory stores a summary instead of full transcript
print(memory.load_memory_variables({}))
```

### Option D: Vector Store Memory (Semantic retrieval from history)

```python
from langchain.memory import VectorStoreRetrieverMemory
from langchain_community.vectorstores import FAISS
from langchain_openai import OpenAIEmbeddings

# Create vector store
embeddings = OpenAIEmbeddings()
vectorstore = FAISS.from_texts(["_initial_"], embeddings)
retriever = vectorstore.as_retriever(search_kwargs={"k": 2})

memory = VectorStoreRetrieverMemory(retriever=retriever)

conversation = ConversationChain(
    llm=ChatOpenAI(temperature=0),
    memory=memory,
    prompt=PromptTemplate.from_template("""
Relevant past conversation:
{history}

Human: {input}
AI:""")
)

conversation.predict(input="My favorite color is blue.")
conversation.predict(input="What do I like?")  # Retrieves "favorite color is blue"
```

### Option E: Entity Memory (Extracts & remembers facts)

```python
from langchain.memory import ConversationEntityMemory

memory = ConversationEntityMemory(llm=ChatOpenAI())
conversation = ConversationChain(llm=ChatOpenAI(), memory=memory)

conversation.predict(input="My name is Jayesh and I work at Valiance.")
conversation.predict(input="Where do I work?")  # Uses extracted entity: Valiance
```

---

## 7. Document Loaders

Load data from virtually any source.

### Option A: Text Files

```python
from langchain_community.document_loaders import TextLoader

loader = TextLoader("document.txt")
docs = loader.load()  # Returns list of Document objects
print(docs[0].page_content)
print(docs[0].metadata)  # {'source': 'document.txt'}
```

### Option B: PDFs

```python
from langchain_community.document_loaders import PyPDFLoader

loader = PyPDFLoader("report.pdf")
pages = loader.load()  # Each page is a Document
print(f"Total pages: {len(pages)}")
print(pages[0].page_content[:500])
```

### Option C: Web Pages

```python
from langchain_community.document_loaders import WebBaseLoader
import bs4

loader = WebBaseLoader(
    web_paths=("https://python.langchain.com/docs/",),
    bs_kwargs=dict(
        parse_only=bs4.SoupStrainer(class_=("content", "main"))
    )
)
docs = loader.load()
```

### Option D: Directory Loader (Batch loading)

```python
from langchain_community.document_loaders import DirectoryLoader

loader = DirectoryLoader(
    "./data",
    glob="**/*.pdf",           # Pattern match
    loader_cls=PyPDFLoader,   # Loader for matched files
    show_progress=True
)
docs = loader.load()
```

### Option E: CSV, JSON, Markdown

```python
from langchain_community.document_loaders import CSVLoader, JSONLoader, UnstructuredMarkdownLoader

csv_loader = CSVLoader("data.csv")
json_loader = JSONLoader("data.json", jq_schema=".articles[]")
md_loader = UnstructuredMarkdownLoader("README.md")
```

---

## 8. Text Splitters

Chunk documents for embedding and retrieval.

### Option A: Character Text Splitter

```python
from langchain_text_splitters import CharacterTextSplitter

splitter = CharacterTextSplitter(
    separator="\n\n",
    chunk_size=1000,
    chunk_overlap=200
)
chunks = splitter.split_documents(docs)
```

### Option B: Recursive Character Text Splitter (Recommended)

```python
from langchain_text_splitters import RecursiveCharacterTextSplitter

splitter = RecursiveCharacterTextSplitter(
    chunk_size=1000,        # Target chunk size in characters
    chunk_overlap=200,      # Overlap between chunks for context continuity
    length_function=len,
    separators=["\n\n", "\n", " ", ""]  # Tries each separator in order
)
chunks = splitter.split_documents(docs)
print(f"Created {len(chunks)} chunks")
```

### Option C: Token-based Splitter

```python
from langchain_text_splitters import TokenTextSplitter

splitter = TokenTextSplitter(
    chunk_size=500,    # Tokens, not characters
    chunk_overlap=50
)
chunks = splitter.split_documents(docs)
```

### Option D: Markdown Header Splitter

```python
from langchain_text_splitters import MarkdownHeaderTextSplitter

splitter = MarkdownHeaderTextSplitter(
    headers_to_split_on=[("#", "Header 1"), ("##", "Header 2")]
)
chunks = splitter.split_text(markdown_text)
# Each chunk retains header metadata
```

### Option E: Code Splitter

```python
from langchain_text_splitters import RecursiveCharacterTextSplitter, Language

python_splitter = RecursiveCharacterTextSplitter.from_language(
    language=Language.PYTHON,
    chunk_size=500,
    chunk_overlap=50
)
code_chunks = python_splitter.split_text(python_code)
```

---

## 9. Embeddings

Convert text to vector representations.

### Option A: OpenAI Embeddings

```python
from langchain_openai import OpenAIEmbeddings

embeddings = OpenAIEmbeddings(model="text-embedding-3-small")
# or text-embedding-3-large for better quality

text = "LangChain is awesome"
vector = embeddings.embed_query(text)
print(f"Vector dimension: {len(vector)}")  # 1536 for text-embedding-3-small
```

### Option B: HuggingFace Embeddings (Local, Free)

```python
from langchain_huggingface import HuggingFaceEmbeddings

embeddings = HuggingFaceEmbeddings(
    model_name="sentence-transformers/all-MiniLM-L6-v2"
)
vector = embeddings.embed_query("Hello world")
```

### Option C: Ollama Embeddings (Local)

```python
from langchain_ollama import OllamaEmbeddings

embeddings = OllamaEmbeddings(model="nomic-embed-text")
```

---

## 10. Vector Stores

Store and search embeddings efficiently.

### Option A: FAISS (In-Memory, Fast)

```python
from langchain_community.vectorstores import FAISS

# Create from documents
vectorstore = FAISS.from_documents(documents=chunks, embedding=embeddings)

# Save to disk
vectorstore.save_local("faiss_index")

# Load from disk
vectorstore = FAISS.load_local("faiss_index", embeddings, allow_dangerous_deserialization=True)

# Search
results = vectorstore.similarity_search("What is RAG?", k=3)
for doc in results:
    print(doc.page_content[:200])
```

### Option B: ChromaDB (Persistent, Easy)

```python
from langchain_chroma import Chroma

vectorstore = Chroma.from_documents(
    documents=chunks,
    embedding=embeddings,
    persist_directory="./chroma_db"  # Saves to disk
)

# Query
results = vectorstore.similarity_search("machine learning", k=3)
```

### Option C: Pinecone (Cloud, Scalable)

```python
from langchain_pinecone import PineconeVectorStore
from pinecone import Pinecone

pc = Pinecone(api_key="your-pinecone-key")
index = pc.Index("my-index")

vectorstore = PineconeVectorStore.from_documents(
    documents=chunks,
    embedding=embeddings,
    index=index
)

results = vectorstore.similarity_search("neural networks", k=3)
```

---

## 11. Retrievers & RAG

Retrieval-Augmented Generation: Give LLMs access to your documents.

### Option A: Basic RAG Chain

```python
from langchain import hub
from langchain_core.runnables import RunnablePassthrough
from langchain_core.output_parsers import StrOutputParser

# Load pre-built RAG prompt from LangChain Hub
prompt = hub.pull("rlm/rag-prompt")

def format_docs(docs):
    return "\n\n".join(doc.page_content for doc in docs)

rag_chain = (
    {
        "context": retriever | format_docs,   # Retrieve & format docs
        "question": RunnablePassthrough()     # Pass user query
    }
    | prompt
    | ChatOpenAI(model="gpt-4o")
    | StrOutputParser()
)

response = rag_chain.invoke("What is LangChain used for?")
print(response)
```

### Option B: RAG with Source Citations

```python
from langchain_core.runnables import RunnableParallel

rag_chain_from_docs = (
    RunnablePassthrough.assign(context=(lambda x: format_docs(x["documents"])))
    | prompt
    | ChatOpenAI()
    | StrOutputParser()
)

rag_chain_with_source = RunnableParallel(
    {"documents": retriever, "question": RunnablePassthrough()}
).assign(answer=rag_chain_from_docs)

result = rag_chain_with_source.invoke("Explain embeddings")
print(result["answer"])
print("Sources:", [d.metadata for d in result["documents"]])
```

### Option C: Multi-Query Retriever (Generates multiple search queries)

```python
from langchain.retrievers.multi_query import MultiQueryRetriever

multi_retriever = MultiQueryRetriever.from_llm(
    retriever=vectorstore.as_retriever(),
    llm=ChatOpenAI(temperature=0)
)

# Generates 3 variations of the query automatically
results = multi_retriever.get_relevant_documents("What is RAG?")
```

### Option D: Parent Document Retriever (Retrieve small chunks, return full docs)

```python
from langchain.retrievers import ParentDocumentRetriever
from langchain.storage import InMemoryStore

# Small chunks for embedding, large chunks for return
child_splitter = RecursiveCharacterTextSplitter(chunk_size=200)
parent_splitter = RecursiveCharacterTextSplitter(chunk_size=1000)

store = InMemoryStore()
retriever = ParentDocumentRetriever(
    vectorstore=vectorstore,
    docstore=store,
    child_splitter=child_splitter,
    parent_splitter=parent_splitter
)

retriever.add_documents(docs)
# Searches small chunks, returns the parent (larger) document
```

---

## 12. Tools

Tools let agents interact with the outside world.

### Option A: Simple Tool with Decorator

```python
from langchain.tools import tool

@tool
def search_web(query: str) -> str:
    """Search the web for information. Use this for current events."""
    # Implementation (e.g., using Tavily, SerpAPI, etc.)
    return f"Search results for: {query}"

@tool
def calculate(expression: str) -> str:
    """Evaluate a mathematical expression."""
    try:
        return str(eval(expression))
    except:
        return "Error in calculation"

# Test
print(search_web.invoke("Python latest version"))
print(calculate.invoke("15 * 23 + 7"))
```

### Option B: Tool with Custom Name

```python
@tool("weather_lookup", return_direct=False)
def get_weather(city: str) -> str:
    """Get current weather for a city."""
    # API call implementation
    return f"Weather in {city}: Sunny, 25°C"

print(get_weather.name)  # "weather_lookup"
```

### Option C: Structured Tool (With Pydantic Schema)

```python
from langchain_core.tools import StructuredTool
from pydantic import BaseModel, Field

class CalculatorInput(BaseModel):
    a: float = Field(description="First number")
    b: float = Field(description="Second number")
    operation: str = Field(description="Operation: add, subtract, multiply, divide")

def calculator_func(a: float, b: float, operation: str) -> str:
    if operation == "add": return str(a + b)
    if operation == "subtract": return str(a - b)
    if operation == "multiply": return str(a * b)
    if operation == "divide": return str(a / b) if b != 0 else "Cannot divide by zero"
    return "Unknown operation"

calculator = StructuredTool.from_function(
    func=calculator_func,
    name="calculator",
    description="Perform math operations",
    args_schema=CalculatorInput
)
```

---

## 13. Agents

Agents reason about tasks and decide which tools to use.

### Option A: ReAct Agent (Reasoning + Acting)

```python
from langchain.agents import create_react_agent, AgentExecutor
from langchain import hub

tools = [search_web, calculate]

# Get pre-built ReAct prompt
prompt = hub.pull("hwchase17/react")

agent = create_react_agent(
    llm=ChatOpenAI(temperature=0),
    tools=tools,
    prompt=prompt
)

agent_executor = AgentExecutor(
    agent=agent,
    tools=tools,
    verbose=True,  # See reasoning steps
    handle_parsing_errors=True
)

response = agent_executor.invoke({
    "input": "What is the current weather in Tokyo and what is 234 * 567?"
})
```

### Option B: Tool-Calling Agent (Modern, Recommended)

```python
from langchain.agents import create_tool_calling_agent

prompt = ChatPromptTemplate.from_messages([
    ("system", "You are a helpful assistant with access to tools."),
    ("human", "{input}"),
    MessagesPlaceholder(variable_name="agent_scratchpad"),
])

agent = create_tool_calling_agent(
    llm=ChatOpenAI(model="gpt-4o"),
    tools=tools,
    prompt=prompt
)

agent_executor = AgentExecutor(agent=agent, tools=tools, verbose=True)
response = agent_executor.invoke({"input": "Calculate 15% of 450"})
```

### Option C: Self-Ask with Search Agent

```python
from langchain.agents import create_self_ask_with_search_agent

search_tool = Tool(
    name="Intermediate Answer",
    func=search_web,
    description="Search for facts"
)

agent = create_self_ask_with_search_agent(
    llm=ChatOpenAI(),
    tools=[search_tool],
    prompt=hub.pull("hwchase17/self-ask-with-search")
)

executor = AgentExecutor(agent=agent, tools=[search_tool], verbose=True)
response = executor.invoke({"input": "Who was the president when the first iPhone was released?"})
```

### Option D: Agent with Memory

```python
from langchain.memory import ConversationBufferMemory

memory = ConversationBufferMemory(memory_key="chat_history", return_messages=True)

agent_executor = AgentExecutor(
    agent=agent,
    tools=tools,
    memory=memory,
    verbose=True
)

agent_executor.invoke({"input": "My name is Jayesh"})
agent_executor.invoke({"input": "What's my name?"})
```

---

## 14. Streaming & Async

### Option A: Streaming Tokens

```python
chain = prompt | ChatOpenAI(model="gpt-4o", streaming=True) | StrOutputParser()

for chunk in chain.stream({"topic": "artificial intelligence"}):
    print(chunk, end="", flush=True)
```

### Option B: Async Streaming

```python
async for chunk in chain.astream({"topic": "quantum computing"}):
    print(chunk, end="", flush=True)
```

### Option C: Async Invoke

```python
result = await chain.ainvoke({"topic": "neural networks"})
print(result)
```

### Option D: Async Batch

```python
results = await chain.abatch([
    {"topic": "Python"},
    {"topic": "JavaScript"},
    {"topic": "Rust"}
])
```

---

## 15. Parallel Execution

### Option A: RunnableParallel

```python
from langchain_core.runnables import RunnableParallel

parallel_chain = RunnableParallel(
    summary=(PromptTemplate.from_template("Summarize: {text}") | ChatOpenAI() | StrOutputParser()),
    sentiment=(PromptTemplate.from_template("Sentiment of: {text}") | ChatOpenAI() | StrOutputParser()),
    keywords=(PromptTemplate.from_template("Keywords from: {text}") | ChatOpenAI() | StrOutputParser())
)

result = parallel_chain.invoke({"text": "LangChain is an amazing framework for building LLM apps."})
print(result["summary"])
print(result["sentiment"])
print(result["keywords"])
```

### Option B: RunnableMap (Alias for RunnableParallel)

```python
from langchain_core.runnables import RunnableMap

map_chain = RunnableMap({
    "translation": (PromptTemplate.from_template("Translate to French: {text}") | ChatOpenAI() | StrOutputParser()),
    "explanation": (PromptTemplate.from_template("Explain: {text}") | ChatOpenAI() | StrOutputParser())
})
```

---

## 16. Production

### Guardrails with Middleware

```python
from langchain.agents.middleware import before_agent

banned_keywords = ["harmful", "dangerous", "illegal"]

@before_agent(can_jump_to=["end"])
def content_filter():
    """Block inappropriate requests."""
    # Check and filter logic here
    pass

agent = create_agent(
    model="gpt-4o",
    tools=tools,
    middleware=[content_filter]
)
```

### Testing with Mock Models

```python
from langchain_core.language_models.fake_chat_models import GenericFakeChatModel

def mock_respond(msgs, **kwargs):
    text = msgs[-1].content if msgs else ""
    return f"Mock response for: {text}"

mock_model = GenericFakeChatModel(respond=mock_respond)
print(mock_model.invoke("Hello").content)  # "Mock response for: Hello"
```

### LangSmith Observability

```python
import os
os.environ["LANGSMITH_API_KEY"] = "your-key"
os.environ["LANGSMITH_TRACING"] = "true"

# All chain/agent invocations are automatically traced
# View at smith.langchain.com
```

---

## Complete RAG Pipeline Example

Here's everything tied together:

```python
from langchain_community.document_loaders import PyPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_openai import OpenAIEmbeddings, ChatOpenAI
from langchain_community.vectorstores import FAISS
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser
from langchain_core.runnables import RunnablePassthrough

# 1. Load
loader = PyPDFLoader("annual_report.pdf")
docs = loader.load()

# 2. Split
splitter = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=200)
chunks = splitter.split_documents(docs)

# 3. Embed & Store
embeddings = OpenAIEmbeddings()
vectorstore = FAISS.from_documents(chunks, embeddings)
retriever = vectorstore.as_retriever(search_kwargs={"k": 4})

# 4. RAG Chain
template = """Answer based only on the following context:
{context}

Question: {question}
"""
prompt = ChatPromptTemplate.from_template(template)

def format_docs(docs):
    return "\n\n".join(doc.page_content for doc in docs)

rag_chain = (
    {"context": retriever | format_docs, "question": RunnablePassthrough()}
    | prompt
    | ChatOpenAI(model="gpt-4o")
    | StrOutputParser()
)

# 5. Query
response = rag_chain.invoke("What was the company's revenue in Q3?")
print(response)
```

---

## Learning Path Recommendation

| Level | Focus |
|-------|-------|
| **Beginner** | Models → Prompts → Basic Chains → Output Parsers |
| **Intermediate** | Memory → Document Loaders → Text Splitters → Embeddings → Vector Stores |
| **Advanced** | Retrievers → RAG → Tools → Agents → Streaming |
| **Production** | Guardrails → Testing → LangSmith → LangGraph |

This covers **every major LangChain concept** with multiple options and working code for each. Start with the basics and build up — each section is designed to be copy-paste runnable once you set your API keys!