# 9.3.5 API Cost & Latency Optimization

Production LLM deployments must balance token consumption, request latency, and financial costs. This guide details architectural design patterns for **Prompt Caching**, **Semantic Caching**, **Model Routing Cascades**, and **Batch API** execution.

---

## 9.3.5.1 Token Estimation

To prevent cost overruns, count prompt tokens locally before triggering external APIs. OpenAI uses `tiktoken` to count tokens based on model encoding models:

```python
import tiktoken

def estimate_prompt_cost(text: str, model_name: str = "gpt-4o-mini") -> float:
    # 1. Map model to correct BPE encoder
    encoding = tiktoken.encoding_for_model(model_name)
    # 2. Tokenize text
    token_ids = encoding.encode(text)
    num_tokens = len(token_ids)
    
    # 3. Calculate cost (GPT-4o-mini input cost = $0.15 per 1M tokens)
    cost = (num_tokens / 1,000,000) * 0.15
    return num_tokens, cost

tokens, cost = estimate_prompt_cost("Analyze this customer database query...", "gpt-4o-mini")
print(f"Token count: {tokens}, Estimated Input Cost: ${cost:.6f}")
```

---

## 9.3.5.2 Prompt Caching (Provider-Side Caching)

Prompt Caching automatically caches the prefix of long prompts (such as system instructions, RAG context, or chat history) on the API provider's server. When a subsequent request contains the same prefix, the provider uses the cached tokens, reducing latency and cost.

*   **Anthropic Claude**: Charges a discounted rate for cached prompt tokens. Caching is triggered by adding a `"cache_control": {"type": "ephemeral"}` metadata block to the target block in the message array.
*   **OpenAI**: Automatically caches prompts longer than 1024 tokens. Cache hits are processed with a 50% discount on input tokens.

```python
# Anthropic Prompt Caching Example
import anthropic

client = anthropic.Anthropic()

response = client.messages.create(
    model="claude-3-5-sonnet-20241022",
    max_tokens=1000,
    messages=[
        {
            "role": "user",
            "content": [
                {
                    "type": "text",
                    "text": "This is a massive reference document of 10,000 tokens...",
                    # Enforces caching of this text block
                    "cache_control": {"type": "ephemeral"}
                },
                {
                    "type": "text",
                    "text": "What is the summary of the first section?"
                }
            ]
        }
    ]
)
```

---

## 9.3.5.3 Semantic Caching with Redis

Standard exact-match caching misses minor variations in user questions (e.g., *"What is the capital of France?"* vs. *"Tell me the capital of France"*). **Semantic Caching** embeds incoming queries and uses vector similarity search to find and return cached responses to semantically equivalent questions, completely bypassing the LLM API call.

```python
import numpy as np
from redis import Redis
from redis.commands.search.query import Query

# Conceptual Redis Semantic Cache implementation
class SemanticCache:
    def __init__(self, redis_url: str = "redis://localhost:6379", threshold: float = 0.90):
        self.redis = Redis.from_url(redis_url)
        self.threshold = threshold

    def _get_embedding(self, text: str) -> np.ndarray:
        # Mock embedding call (e.g., text-embedding-3-small)
        # Returns a 1536-dimension float32 array
        return np.random.randn(1536).astype(np.float32)

    def check_cache(self, query_text: str) -> str | None:
        query_vector = self._get_embedding(query_text).tobytes()
        
        # Query Redis for vectors within the cosine distance threshold
        redis_query = (
            Query("*=>[VECTOR_RANGE $threshold @vector]")
            .return_fields("response", "vector_distance")
            .sort_by("vector_distance")
            .dialect(2)
        )
        
        results = self.redis.ft("idx:cache").search(
            redis_query, 
            query_params={"threshold": self.threshold, "vector": query_vector}
        )
        
        if results.docs:
            print(f"Semantic Cache Hit! Similarity distance: {results.docs[0].vector_distance}")
            return results.docs[0].response
        return None

    def update_cache(self, query_text: str, response_text: str):
        vector = self._get_embedding(query_text).tobytes()
        self.redis.hset(
            f"cache:{query_text}",
            mapping={
                "query": query_text,
                "response": response_text,
                "vector": vector
            }
        )
```

---

## 9.3.5.4 Model Selection: Cascade & Router Patterns

To minimize cost, avoid sending every query to the most capable (and expensive) model. Instead, implement a **Cascade** or **Router** architecture:

```
                    ┌─────────────────────────┐
                    │    Incoming Query       │
                    └────────────┬────────────┘
                                 │
                                 ▼
                    ┌─────────────────────────┐
                    │   Model Router (Fast)   │
                    └────────────┬────────────┘
                                 │
         ┌───────────────────────┴───────────────────────┐
         ▼ (Simple Task)                                 ▼ (Complex/Code Task)
┌──────────────────┐                            ┌──────────────────┐
│ GPT-4o-mini      │                            │ GPT-4o           │
│ Cost: $0.15/1M   │                            │ Cost: $2.50/1M   │
└──────────────────┘                            └──────────────────┘
```

1.  **Model Router**: A small classifier model (or a fast LLM with a strict system prompt) parses the incoming query and route it:
    *   Simple task (summarization, simple classification) $\rightarrow$ route to `gpt-4o-mini`.
    *   Complex task (code generation, logical proof) $\rightarrow$ route to `gpt-4o` or `claude-3-5-sonnet`.
2.  **Cascade Pattern**: Send the query to the cheap model first. The cheap model outputs the response along with a confidence score. If the confidence falls below a threshold, the system cascades the request to the larger model.

---

## 9.3.5.5 Batch API

If real-time latency is not required (e.g., offline summarization, bulk data labeling, or batch ETL translations), use the **Batch API**.
*   **Cost Discount**: OpenAI offers a **50% discount** on input and output tokens for Batch requests.
*   **Turnaround Time**: Results are processed asynchronously and guaranteed to return within **24 hours**.

### Python Batch Execution Workflow

```python
from openai import OpenAI

client = OpenAI()

# 1. Create a batch input file containing multiple requests in JSONL format
# Each line represents an independent API request
batch_file = client.files.create(
    file=open("batch_queries.jsonl", "rb"),
    purpose="batch"
)

# 2. Create the Batch Job
batch_job = client.batches.create(
    input_file_id=batch_file.id,
    endpoint="/v1/chat/completions",
    completion_window="24h"
)
print(f"Batch Job Created! ID: {batch_job.id}, Status: {batch_job.status}")

# 3. Check Status (Poll periodically)
# status_check = client.batches.retrieve(batch_job.id)
# If status_check.status == "completed", retrieve output_file_id and download results
```
