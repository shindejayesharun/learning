# 9.5.4 Advanced RAG Architectures & Generation Strategies

Designing production RAG systems requires moving beyond simple retrieve-and-generate chains. This guide details advanced prompt styling, token management, and dynamic retrieval architectures (Agentic RAG, CRAG, HyDE, and GraphRAG).

---

## 9.5.5.1 Generation & Context Window Management

### 1. Context Injection Prompt Template
System prompts in RAG must strictly bind the model to the retrieved context to prevent hallucinations.

```
You are a secure, factual QA assistant. Analyze the user query and answer it based ONLY on the provided context block delimited by <context> and </context>.

Constraints:
- If the answer cannot be found in the context, output exactly "Error: Information not found in source documents." and do not speculate.
- Always include citations in your sentences referencing the document source ID (e.g. [source_id: 12]).
- Do not mention the text "<context>" or "provided documents" in your final reply.

<context>
{retrieved_context}
</context>

User Query: {user_query}
```

### 2. Context Window Token Budgets
To prevent out-of-memory errors or token truncation, calculate token footprints before calling the LLM API:

$$\text{Token Budget} = \text{Context Tokens} + \text{System Prompt Tokens} + \text{Query Tokens} + \text{Max Output Tokens} \le \text{Model Context Limit}$$

If the total exceeds the model's limits:
1.  **Truncate**: Drop lowest-ranked context chunks.
2.  **Summarize**: Pass long context chunks to a faster model (e.g., GPT-4o-mini) to extract key facts first, compiling a compressed context summary.

---

## 9.5.5.2 Advanced RAG Architectures

```
                          ┌───────────────────────────┐
                          │      Incoming Query       │
                          └─────────────┬─────────────┘
                                        │
                                        ▼
                          ┌───────────────────────────┐
                          │   RAG Router / Classifier │
                          └─────────────┬─────────────┘
                                        │
         ┌──────────────────────────────┼──────────────────────────────┐
         ▼ (Simple Match)               ▼ (No Context Match)           ▼ (Relationship/Global)
┌──────────────────┐           ┌──────────────────┐           ┌──────────────────┐
│   Vector DB /    │           │ Web Search       │           │  Knowledge Graph │
│   Dense Search   │           │ Fallback (CRAG)  │           │   (GraphRAG)     │
└──────────────────┘           └──────────────────┘           └──────────────────┘
```

### 1. Agentic RAG
In Agentic RAG, the LLM acts as an autonomous agent, choosing which retrieval tools to execute based on the user's intent.

```python
# Conceptual Agentic Router using LangChain tools
from langchain_core.tools import tool
from langchain_openai import ChatOpenAI

@tool
def vector_database_search(query: str) -> str:
    """Query the vector database containing proprietary product specifications."""
    return "Retrieved Product specs: Voltage limit is 24V."

@tool
def web_search(query: str) -> str:
    """Execute search query on Google Search for real-time information."""
    return "Retrieved Google Web search results: Stock price is $120."

# Bind tools to model
llm = ChatOpenAI(model="gpt-4o-mini", temperature=0.0)
tools = [vector_database_search, web_search]
llm_with_tools = llm.bind_tools(tools)

# Run router: the model determines which function call to output based on the query
response = llm_with_tools.invoke("What is the voltage limit of our proprietary power box?")
print("Selected Tool Call:", response.tool_calls[0]["name"]) # Output: vector_database_search
```

### 2. Corrective RAG (CRAG)
CRAG adds a retrieval evaluator step before generation.
1.  The system retrieves documents and grades their relevance to the query (`Correct`, `Incorrect`, or `Ambiguous`).
2.  If evaluated as `Correct`, the system proceeds to generate the response.
3.  If evaluated as `Incorrect` or `Ambiguous`, the query is rewritten and sent to a **Web Search API** to fetch correct context.

```python
# Conceptual CRAG evaluation loop logic
def corrective_rag_flow(query: str, retrieved_docs: list) -> str:
    # 1. Evaluate document relevance using an LLM critic
    grade = evaluate_retrieval_relevance(query, retrieved_docs)
    
    if grade == "CORRECT":
        # Proceed to generation
        return generate_answer(query, retrieved_docs)
    else:
        print("Retrieval graded as poor. Executing Web Search Fallback...")
        # 2. Trigger fallback tool
        web_context = execute_web_search(query)
        # 3. Augment and generate
        return generate_answer(query, web_context)
```

### 3. HyDE (Hypothetical Document Embeddings)
HyDE (Gao et al., 2022) is designed to solve the **short query problem** (e.g. user enters "No connection, red light on router", which has low embedding similarity to a detailed tech manual document saying "To diagnose ethernet hardware connectivity loss on model X...").
*   **Mechanism**:
    1.  The user's query is passed to an LLM, which generates a *hypothetical* answer.
    2.  This hypothetical answer (which is long, detailed, and contains relevant technical terminology) is embedded.
    3.  The hypothetical embedding is used to search the Vector DB.
    4.  The retrieved actual documents are then used to generate the final, grounded response.

```python
# HyDE Pipeline Implementation
def hyde_search(query: str, db_retriever) -> list:
    # 1. Generate hypothetical response
    hyde_prompt = f"Write a hypothetical document that answers this query: {query}"
    hypothetical_doc = llm.predict(hyde_prompt)
    
    # 2. Search using the hypothetical document embedding representation
    retrieved_documents = db_retriever.get_relevant_documents(hypothetical_doc)
    return retrieved_documents
```

### 4. Graph RAG
Traditional vector databases fail on global query aggregation (*"What are the top 3 themes across all documents?"*) or multi-entity relationship mapping. **Graph RAG** resolves this by converting documents into a **Knowledge Graph**.
*   **Entity Extraction**: Extract entities (people, products, organizations) and relationships (Entity A - *belongs to* - Entity B) using an LLM.
*   **Community Detection**: Group related entities into hierarchical clusters (communities) using algorithms like Leiden.
*   **Global Querying**: Generate summaries for each community. When a global query is made, the system routes queries across community summaries rather than searching individual raw chunks, providing global semantic coverage.
