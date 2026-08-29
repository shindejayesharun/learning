# %% [markdown]
# # Module 3: Generation & Advanced RAG Architectures (Step-by-Step)
# This module covers prompt designing, token window calculations, and advanced RAG architectures 
# like HyDE, Corrective RAG (CRAG), Agentic routing, and GraphRAG.

# %%
import tiktoken
from langchain_core.prompts import PromptTemplate

print("Imports completed successfully!")

# %% [markdown]
# ## 1. Prompt Engineering: Grounding & Citations
# Standard prompts often let models rely on their internal training parameters, causing hallucination.
# To prevent this:
# 1. Instruct the model to strictly look at the context.
# 2. Force a specific error string if facts are missing.
# 3. Require citations (e.g. `[source_id: 101]`).

# %%
# Define system prompt template using XML/HTML style delimiters
RAG_PROMPT_TEMPLATE = """You are a secure, factual QA assistant.
Analyze the user query and answer it based ONLY on the provided context block delimited by <context> and </context>.

Constraints:
- If the answer cannot be found in the context, output exactly "Error: Information not found in source documents." and do not speculate.
- Always include citations in your sentences referencing the document source ID (e.g. [source_id: 101]).
- Do not mention the words "<context>" or "provided documents" in your final reply.

<context>
{context_block}
</context>

User Query: {query}
"""

prompt_template = PromptTemplate.from_template(RAG_PROMPT_TEMPLATE)

# Mock context retrieved
retrieved_context = (
    "Document ID: 101\n"
    "Details: The X-90 regulator supports up to 24V DC input.\n\n"
    "Document ID: 102\n"
    "Details: The warranty on all power controllers is 2 years."
)

# Format query
formatted_prompt = prompt_template.format(
    context_block=retrieved_context,
    query="What is the voltage limit of the X-90?"
)

print("Constructed Grounded Prompt:")
print("====================================")
print(formatted_prompt)
print("====================================")

# %% [markdown]
# ## 2. Token Budgeting & Dynamic Context Truncation
# Models have a maximum context token limit.
# Before calling APIs, we must count tokens. If we exceed limits, we dynamically drop lower-ranked
# context chunks to fit the model's budget.
# Let's implement a dynamic truncation function using `tiktoken`.

# %%
def get_token_count(text: str, model_encoding: str = "cl100k_base") -> int:
    """Returns the token count of a given string."""
    encoding = tiktoken.get_encoding(model_encoding)
    return len(encoding.encode(text))

def truncate_context_to_budget(query: str, system_prompt_base: str, 
                               candidate_chunks: list, max_budget_tokens: int) -> list:
    """
    Dynamically includes candidate chunks in rank order until we hit our token budget.
    """
    selected_chunks = []
    
    # Calculate starting token size (Query + System Prompt)
    fixed_token_size = get_token_count(query) + get_token_count(system_prompt_base)
    current_tokens = fixed_token_size
    
    for idx, chunk in enumerate(candidate_chunks):
        chunk_text = f"\nSource ID: {chunk['id']}\nText: {chunk['text']}\n"
        chunk_tokens = get_token_count(chunk_text)
        
        if current_tokens + chunk_tokens <= max_budget_tokens:
            selected_chunks.append(chunk)
            current_tokens += chunk_tokens
            print(f"Added Chunk {chunk['id']} ({chunk_tokens} tokens). Current Total: {current_tokens}")
        else:
            print(f"Skipped Chunk {chunk['id']} ({chunk_tokens} tokens) - Exceeds budget limit of {max_budget_tokens}")
            
    return selected_chunks

# Sample database chunks (already sorted by relevance)
chunks = [
    {"id": "doc_101", "text": "The power supply voltage limit is 24V DC.", "rank": 1},
    {"id": "doc_102", "text": "Operating temp ranges from 0 to 45 degrees Celsius.", "rank": 2},
    {"id": "doc_103", "text": "Designed by the core engineering group in California.", "rank": 3},
    {"id": "doc_104", "text": "Model X-90 is encased in an IP65 rated weather-proof chassis.", "rank": 4}
]

# Set a very low budget for testing (e.g. 80 tokens)
query = "What is the voltage limit of the X-90?"
base_system_prompt = "You are a QA assistant. Answer only from context."

print(f"Base tokens (Prompt + Query): {get_token_count(base_system_prompt) + get_token_count(query)}")
print("Running Dynamic Token Truncation:")
selected = truncate_context_to_budget(query, base_system_prompt, chunks, max_budget_tokens=80)

# %% [markdown]
# ## 3. HyDE (Hypothetical Document Embeddings)
# If a query is very short or vague (e.g. "red light blinking"), it might have low cosine similarity to the
# formal documentation (e.g. "Ethernet interface fails to establish handshake: LED flashes amber").
#
# **HyDE Process**:
# 1. Send query to LLM: "Write a hypothetical document that answers: 'red light blinking'".
# 2. LLM responds with a detailed mock paragraph containing typical terminology (e.g. network failure, error states).
# 3. Embed this *hypothetical* response, and use that vector to search the DB.
# 4. Feed the retrieved *actual* docs to the LLM for the final answer.

# %%
def run_hyde_pipeline_mock(user_query: str):
    print(f"1. User Query: '{user_query}'")
    
    # Simulate LLM generating hypothetical document
    hypothetical_doc = (
        "When the router's red light is blinking, it indicates that the system is failing "
        "to establish a physical WAN connection. This is usually caused by an unplugged coaxial cable, "
        "incorrect DNS configurations, or gateway authentication failures."
    )
    print("\n2. Generated Hypothetical Doc (Rich in semantic terminology):")
    print(repr(hypothetical_doc))
    
    # We embed this hypothetical doc rather than the short user query
    print("\n3. Generating embedding vector over the hypothetical document...")
    # vector = embedding_model.embed_query(hypothetical_doc)
    
    # Simulate DB search returning actual documentation
    db_match = "Tech Specs Section 4.2: WAN physical link loss triggers the red status LED indicator on router SKU-90."
    print(f"\n4. Searched DB and matched actual document:\n'{db_match}'")

run_hyde_pipeline_mock("red light blinking on my device")

# %% [markdown]
# ## 4. Corrective RAG (CRAG)
# CRAG acts as a gatekeeper. Before generating an answer, it evaluates the relevance of retrieved chunks.
# - If relevance is **CORRECT**: Generate response immediately.
# - If relevance is **INCORRECT** or **AMBIGUOUS**: Query is sent to a Web Search API (like Google Search) 
#   to fetch external context before answering.

# %%
def run_crag_flow(query: str, retrieved_docs: list):
    print(f"Query: '{query}'")
    
    # Simulate an LLM Critic evaluator
    # Let's say we check if keywords from the query exist in our document
    doc_text = " ".join(retrieved_docs).lower()
    
    # Grade relevance
    grade = "CORRECT"
    if "voltage" not in doc_text:
        grade = "INCORRECT"
        
    print(f"Critic Relevance Grade: {grade}")
    
    if grade == "CORRECT":
        print("Flow: Proceeding directly to LLM generation using database contexts.")
        # generate_answer(query, retrieved_docs)
    else:
        print("Flow: Database results are irrelevant. Invoking Web Search fallback...")
        # Simulating external search API call
        web_context = "Web search result: Power supply box model X-90 has a peak voltage limit of 24V."
        print(f"Retrieved web context: '{web_context}'")
        print("Flow: Proceeding to generation using web results.")

print("--- Testing CRAG with good context ---")
run_crag_flow("What is the voltage?", ["Specs: The input voltage is 24V."])

print("\n--- Testing CRAG with bad context (triggering fallback) ---")
run_crag_flow("What is the voltage?", ["Warranty: Covers all physical damages for 2 years."])

# %% [markdown]
# ## 5. Agentic RAG
# In Agentic RAG, the LLM acts as an autonomous agent, choosing which tool to run.
#
# *Example*:
# - User asks about internal specs -> LLM calls `vector_db_tool`.
# - User asks about real-time market data -> LLM calls `web_search_tool`.
#
# Let's write a simple router logic demonstrating this routing decision.

# %%
def agent_router(user_query: str) -> str:
    """Simulates an LLM tool-routing choice based on keywords/semantics."""
    q = user_query.lower()
    
    # Tool definitions schemas we show to the LLM:
    # 1. vector_db_tool: Contains proprietary blueprints & system specifications.
    # 2. web_search_tool: Google search engine for real-time news & stock prices.
    
    if "blueprint" in q or "spec" in q or "proprietary" in q or "company policy" in q:
        return "vector_db_tool"
    elif "stock price" in q or "weather" in q or "news today" in q:
        return "web_search_tool"
    else:
        return "vector_db_tool (Default)"

print("User: 'What is the stock price of Apple today?'")
print("Agent chooses tool:", agent_router("What is the stock price of Apple today?"))

print("\nUser: 'Show me the blueprints for the power box.'")
print("Agent chooses tool:", agent_router("Show me the blueprints for the power box."))

# %% [markdown]
# ## 6. GraphRAG (Knowledge Graph RAG)
# Traditional vector databases fail on global queries (e.g. "What are the top 3 themes across all documents?").
# **GraphRAG** addresses this by converting documents into a **Knowledge Graph**:
# 1. **Entity Extraction**: An LLM extracts entities (e.g. "Model X-90", "ACME Corp") and relationships ("Model X-90" -> *manufactured_by* -> "ACME Corp").
# 2. **Community Detection**: Groups related nodes into clusters (communities) using algorithms like Leiden.
# 3. **Global Summarization**: Generates an LLM summary of each community.
# 4. **Querying**: Routes questions to these pre-compiled summaries instead of raw vector chunks.
