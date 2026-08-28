# 9.3.1 OpenAI APIs & SDK Deep Dive

OpenAI provides APIs for text generation, embeddings, function calling, agents, and fine-tuning. This guide details the integration endpoints, parameters, and python SDK structures using the modern `v1.x.x` client instantiation model.

---

## 9.3.1.1 Model Families & Capabilities

| Model | Context Window | Input Cost (per 1M tokens) | Output Cost (per 1M tokens) | Key Capabilities |
| :--- | :--- | :--- | :--- | :--- |
| **GPT-4o** | 128,000 tokens | \$2.50 | \$10.00 | Flagship multimodal model (vision, audio). Fast and highly capable. |
| **GPT-4o-mini** | 128,000 tokens | \$0.15 | \$0.60 | Highly cost-efficient, lightweight multimodal model. |
| **o1-pro** | 200,000 tokens | \$15.00 | \$60.00 | Advanced reasoning model featuring internal thinking tokens. |

---

## 9.3.1.2 Chat Completions API

The Chat Completions endpoint (`https://api.openai.com/v1/chat/completions`) processes dialogue context and generates responses.

### 1. Request Configuration Parameters
*   `model`: Target model identifier (e.g., `"gpt-4o"`).
*   `messages`: List of message objects representing dialogue history:
    *   `role`: `"system"`, `"user"`, `"assistant"`, or `"tool"`.
    *   `content`: The text content or multimodal content array.
*   `temperature`: Sampling temperature between $0$ and $2$. Lower values (e.g., $0.0$) yield deterministic outputs; higher values yield creative variance.
*   `top_p`: Nucleus sampling threshold. Only tokens making up the top `top_p` probability mass are considered. Do not modify both `temperature` and `top_p` simultaneously.
*   `stream`: Boolean. If true, tokens are streamed back via Server-Sent Events (SSE).
*   `response_format`: Structure constraint (e.g., `{"type": "json_object"}`).

### 2. Python SDK Implementation (Sync, Async, and Streaming)

```python
import os
import asyncio
from openai import OpenAI, AsyncOpenAI

# Initialize Synchronous Client
client = OpenAI(
    api_key=os.environ.get("OPENAI_API_KEY"),
    max_retries=3,
    timeout=20.0
)

# 1. Standard Synchronous Call
response = client.chat.completions.create(
    model="gpt-4o-mini",
    messages=[
        {"role": "system", "content": "You are a brief assistant."},
        {"role": "user", "content": "Explain gravity in one sentence."}
    ],
    temperature=0.0
)
print("Sync Response:", response.choices[0].message.content)

# 2. Token Streaming (SSE)
stream = client.chat.completions.create(
    model="gpt-4o-mini",
    messages=[{"role": "user", "content": "Write a short poem about coding."}],
    stream=True
)
print("Streaming output: ", end="")
for chunk in stream:
    if chunk.choices[0].delta.content is not None:
        print(chunk.choices[0].delta.content, end="")
print()

# 3. Asynchronous Execution
async def async_call():
    async_client = AsyncOpenAI(api_key=os.environ.get("OPENAI_API_KEY"))
    async_response = await async_client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[{"role": "user", "content": "Hello!"}]
    )
    print("Async Response:", async_response.choices[0].message.content)

asyncio.run(async_call())
```

---

## 9.3.1.3 Function Calling & Structured Outputs

Function calling allows the model to output a structured JSON schema to execute local functions. **Structured Outputs** guarantees that the generated JSON adheres strictly to a user-provided Pydantic schema.

```python
from pydantic import BaseModel, Field
from openai import OpenAI

class DeliveryDetails(BaseModel):
    order_id: str = Field(description="The unique 8-character order identifier")
    courier_company: str = Field(description="Name of the shipping company")
    expected_delivery_days: int = Field(description="Days until delivery")

client = OpenAI()

# Call enforcing strict Structured Output matching the Pydantic schema
completion = client.beta.chat.completions.parse(
    model="gpt-4o-mini",
    messages=[
        {"role": "system", "content": "Extract delivery information from the user request."},
        {"role": "user", "content": "Your order #884920A is shipped via FedEx and will arrive in 3 days."}
    ],
    response_format=DeliveryDetails, # Enforces schema match
)

# Parse output directly as a structured Pydantic object
delivery_info = completion.choices[0].message.parsed
print(f"Order: {delivery_info.order_id}, Courier: {delivery_info.courier_company}")
```

---

## 9.3.1.4 Assistants API

The Assistants API handles persistent conversation state (Threads), uploads, and runs. It integrates two primary tools: **Code Interpreter** (compiling/running sandboxed Python code) and **File Search** (RAG over vector stores).

```python
from openai import OpenAI
import time

client = OpenAI()

# 1. Create an Assistant with Code Interpreter enabled
assistant = client.beta.assistants.create(
    name="Math Solver",
    instructions="You are a personal math tutor. Write and run code to solve problems.",
    tools=[{"type": "code_interpreter"}],
    model="gpt-4o-mini"
)

# 2. Create a Thread (Represents a conversation session)
thread = client.beta.threads.create()

# 3. Add a Message to the Thread
message = client.beta.threads.messages.create(
    thread_id=thread.id,
    role="user",
    content="Find the 50th Fibonacci number."
)

# 4. Trigger a Run
run = client.beta.threads.runs.create(
    thread_id=thread.id,
    assistant_id=assistant.id
)

# 5. Poll the Run status
while run.status in ["queued", "in_progress"]:
    time.sleep(1)
    run = client.beta.threads.runs.retrieve(thread_id=thread.id, run_id=run.id)

# 6. Retrieve Messages
messages = client.beta.threads.messages.list(thread_id=thread.id)
for msg in messages:
    print(f"{msg.role}: {msg.content[0].text.value}")
```

---

## 9.3.1.5 Embeddings API

Generates dense vector representations of text strings.

```python
client = OpenAI()

response = client.embeddings.create(
    model="text-embedding-3-small",
    input=["Retrieval-Augmented Generation", "Vector Databases"],
    dimensions=256 # Truncate vector size (saves indexing memory while retaining semantics)
)

vector_representation = response.data[0].embedding
print("Embedding Dimensions size:", len(vector_representation)) # Output: 256
```

---

## 9.3.1.6 Fine-Tuning API

Allows customizing models on proprietary training datasets.
*   **Format**: JSONL file format with target chat arrays:
    `{"messages": [{"role": "system", "content": "..."}, {"role": "user", "content": "..."}, {"role": "assistant", "content": "..."}]}`

```python
# Upload training data file
training_file = client.files.create(
    file=open("train_data.jsonl", "rb"),
    purpose="fine-tune"
)

# Start a fine-tuning job
job = client.fine_tuning.jobs.create(
    training_file=training_file.id,
    model="gpt-4o-mini"
)
print("Fine-tuning Job ID:", job.id)
```

---

## 9.3.1.7 Rate Limits, Costs & Error Handling

OpenAI throttles traffic using two metrics:
*   **RPM** (Requests Per Minute)
*   **TPM** (Tokens Per Minute)

If rate limits are breached, the API returns a `429 Too Many Requests` error.

### Error Handling Pattern

```python
import openai
from openai import OpenAI

client = OpenAI()

try:
    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[{"role": "user", "content": "Hello"}]
    )
except openai.RateLimitError as e:
    print(f"Rate limit hit: {e}. Back off and retry.")
except openai.APIConnectionError as e:
    print(f"Server connection failed: {e}")
except openai.APIError as e:
    print(f"API returned generic error: {e}")
```
