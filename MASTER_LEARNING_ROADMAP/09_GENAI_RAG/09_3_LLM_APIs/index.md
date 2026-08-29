# 9.3 LLM APIs

## 9.3.1 OpenAI

### 9.3.1.1 GPT_4_GPT_4o

#### 9.3.1.1.1 Model Names and Versions

**Current GPT-4 Family Models:**

| Model | Model ID | Description |
|-------|----------|-------------|
| GPT-4o | `gpt-4o` | Flagship multimodal model, fastest |
| GPT-4o mini | `gpt-4o-mini` | Cost-efficient, good for simple tasks |
| GPT-4 Turbo | `gpt-4-turbo` | Previous flagship, 128K context |
| GPT-4 | `gpt-4` | Original GPT-4, 8K/32K variants |
| GPT-3.5 Turbo | `gpt-3.5-turbo` | Cost-effective, fast |

**Versioning:**
- Models may have date suffixes: `gpt-4-0613`, `gpt-4-0314`
- Date suffix indicates the snapshot version
- Without suffix, you get the latest stable version
- Deprecated versions still work but may be removed

**Model Lifecycle:**
```
Preview → Stable → Deprecated → Retired
(gpt-4o-preview) → (gpt-4o) → (gpt-4-0314) → (removed)
```

#### 9.3.1.1.2 Context Window (128K)

**Context Window Sizes:**

| Model | Context Window | Max Output |
|-------|----------------|------------|
| GPT-4o | 128,000 tokens | 16,384 tokens |
| GPT-4o mini | 128,000 tokens | 16,384 tokens |
| GPT-4 Turbo | 128,000 tokens | 4,096 tokens |
| GPT-4 32K | 32,768 tokens | 4,096 tokens |
| GPT-4 8K | 8,192 tokens | 4,096 tokens |
| GPT-3.5 Turbo | 16,385 tokens | 4,096 tokens |

**Understanding Context Window:**
```
Total Context = System Prompt + Conversation History + User Input + Output

Example with GPT-4o (128K):
- System prompt: 500 tokens
- Conversation history: 10,000 tokens
- User input: 2,000 tokens
- Available for output: 128,000 - 12,500 = 115,500 tokens (capped at 16,384)
```

**Token Counting:**
- 1 token ≈ 4 characters in English
- 1 token ≈ 0.75 words
- Code and special characters may use more tokens

#### 9.3.1.1.3 Capabilities

**GPT-4o Capabilities:**
- **Text:** Advanced reasoning, writing, analysis
- **Vision:** Image understanding, OCR, chart analysis
- **Audio:** Speech-to-text, text-to-speech, audio understanding
- **Function Calling:** Structured tool use
- **Structured Outputs:** Guaranteed JSON schema adherence
- **Code:** Generation, debugging, explanation
- **Multilingual:** 50+ languages

**Capability Comparison:**

| Capability | GPT-4o | GPT-4 Turbo | GPT-3.5 |
|------------|--------|-------------|---------|
| Complex Reasoning | ★★★★★ | ★★★★★ | ★★★☆☆ |
| Code Generation | ★★★★★ | ★★★★★ | ★★★★☆ |
| Vision | ★★★★★ | ★★★★☆ | ❌ |
| Audio | ★★★★★ | ❌ | ❌ |
| Speed | ★★★★★ | ★★★☆☆ | ★★★★★ |
| Cost Efficiency | ★★★★☆ | ★★★☆☆ | ★★★★★ |

#### 9.3.1.1.4 Multimodal (Vision, Audio)

**Vision Capabilities:**
```python
response = client.chat.completions.create(
    model="gpt-4o",
    messages=[
        {
            "role": "user",
            "content": [
                {"type": "text", "text": "What's in this image?"},
                {
                    "type": "image_url",
                    "image_url": {
                        "url": "https://example.com/image.jpg",
                        # or base64:
                        # "url": "data:image/jpeg;base64,{base64_string}"
                    }
                }
            ]
        }
    ]
)
```

**Vision Use Cases:**
- Document OCR and understanding
- Chart and graph analysis
- Image description and captioning
- Visual question answering
- Diagram interpretation
- Handwriting recognition

**Audio Capabilities (via Audio API):**
```python
# Transcription
transcription = client.audio.transcriptions.create(
    model="whisper-1",
    file=open("audio.mp3", "rb"),
    response_format="verbose_json"
)

# Text-to-Speech
response = client.audio.speech.create(
    model="tts-1",  # or "tts-1-hd" for higher quality
    voice="alloy",  # alloy, echo, fable, onyx, nova, shimmer
    input="Hello, welcome to our service!"
)
response.stream_to_file("output.mp3")
```

#### 9.3.1.1.5 When to Use Which Model

**Decision Guide:**

```
Need multimodal (vision/audio)?
├── Yes → GPT-4o
└── No → Continue

Need complex reasoning or code?
├── Yes → GPT-4o or GPT-4 Turbo
└── No → Continue

Cost-sensitive?
├── Yes → GPT-4o-mini or GPT-3.5
└── No → GPT-4o

Need fastest response?
├── Yes → GPT-4o or GPT-4o-mini
└── No → Any model
```

**Model Selection Matrix:**

| Use Case | Recommended Model | Why |
|----------|-------------------|-----|
| Complex analysis | GPT-4o | Best reasoning |
| Image understanding | GPT-4o | Vision capability |
| Simple Q&A | GPT-4o-mini | Cost-effective |
| High-volume chat | GPT-4o-mini | Low cost, fast |
| Code generation | GPT-4o | Excellent code skills |
| Summarization | GPT-4o-mini | Good enough, cheaper |
| Creative writing | GPT-4o | Best quality |

#### 9.3.1.1.6 Pricing

**Current Pricing (as of 2024):**

| Model | Input (per 1M tokens) | Output (per 1M tokens) |
|-------|----------------------|------------------------|
| GPT-4o | $5.00 | $15.00 |
| GPT-4o mini | $0.15 | $0.60 |
| GPT-4 Turbo | $10.00 | $30.00 |
| GPT-4 32K | $60.00 | $120.00 |
| GPT-3.5 Turbo | $0.50 | $1.50 |

**Other API Pricing:**
| Service | Pricing |
|---------|---------|
| text-embedding-3-small | $0.02 / 1M tokens |
| text-embedding-3-large | $0.13 / 1M tokens |
| Whisper (audio) | $0.006 / minute |
| TTS-1 | $15.00 / 1M characters |
| TTS-1-HD | $30.00 / 1M characters |
| Fine-tuning (training) | Varies by model |
| Batch API | 50% discount |

---

### 9.3.1.2 Chat_Completions_API

#### 9.3.1.2.1 Endpoint

**Endpoint URL:**
```
POST https://api.openai.com/v1/chat/completions
```

**Headers:**
```
Authorization: Bearer sk-xxxxxxxxxxxxxxxxxxxx
Content-Type: application/json
```

**Base URL Variants:**
- Global: `https://api.openai.com/v1`
- Azure: `https://{resource}.openai.azure.com/openai/deployments/{deployment}`
- For Azure, additional headers required: `api-key`

#### 9.3.1.2.2 Request Format

**Complete Request Example:**
```json
{
  "model": "gpt-4o",
  "messages": [
    {"role": "system", "content": "You are a helpful assistant."},
    {"role": "user", "content": "Hello!"},
    {"role": "assistant", "content": "Hi there! How can I help you?"},
    {"role": "user", "content": "What is 2+2?"}
  ],
  "temperature": 0.7,
  "top_p": 1.0,
  "n": 1,
  "stream": false,
  "stop": null,
  "max_tokens": 1000,
  "presence_penalty": 0,
  "frequency_penalty": 0,
  "logit_bias": {},
  "response_format": {"type": "text"},
  "seed": 42,
  "tools": [],
  "tool_choice": "auto"
}
```

#### 9.3.1.2.2.1 model

**Model Parameter:**
```json
{
  "model": "gpt-4o"
}
```

**Accepted Values:**
- `"gpt-4o"` - Latest GPT-4o
- `"gpt-4o-2024-05-13"` - Specific snapshot
- `"gpt-4o-mini"` - Cost-efficient model
- `"gpt-4-turbo"` - GPT-4 Turbo
- `"gpt-4"` - Original GPT-4
- `"gpt-3.5-turbo"` - GPT-3.5

**Best Practice:**
- Use specific snapshot for production (predictable behavior)
- Use base name for development (latest improvements)
- Test new versions before switching

#### 9.3.1.2.2.2 messages (role, content)

**Message Structure:**
```json
{
  "messages": [
    {
      "role": "system",
      "content": "You are a helpful coding assistant."
    },
    {
      "role": "user",
      "content": "Write a Python function to sort a list."
    },
    {
      "role": "assistant",
      "content": "Here's a simple sort function:\n```python\ndef sort_list(lst):\n    return sorted(lst)\n```"
    },
    {
      "role": "user",
      "content": "Can you make it sort in descending order?"
    }
  ]
}
```

**Roles:**
| Role | Purpose | Required? |
|------|---------|-----------|
| `system` | Set behavior/persona | No (but recommended) |
| `user` | User input/query | Yes (at least one) |
| `assistant` | Previous AI responses | No (for conversation history) |
| `tool` | Tool call results | Only when using tools |

**Multimodal Content:**
```json
{
  "role": "user",
  "content": [
    {"type": "text", "text": "Describe this image"},
    {
      "type": "image_url",
      "image_url": {"url": "https://example.com/image.png"}
    }
  ]
}
```

#### 9.3.1.2.2.3 temperature

**Temperature Parameter:**
```json
{
  "temperature": 0.7
}
```

**Range:** 0.0 to 2.0 (default: 1.0 for GPT-4o, 0.7 for GPT-3.5)

**Effect:**
- **0.0:** Deterministic, always picks most likely token
- **0.5:** Low randomness, focused responses
- **1.0:** Default, balanced creativity
- **1.5+:** Very creative, may be incoherent

**Guidelines:**
| Task | Recommended Temperature |
|------|------------------------|
| Code generation | 0.0 - 0.2 |
| Factual Q&A | 0.0 - 0.3 |
| Data extraction | 0.0 - 0.1 |
| Summarization | 0.3 - 0.5 |
| Creative writing | 0.7 - 1.0 |
| Brainstorming | 0.8 - 1.2 |
| Self-consistency | 0.5 - 0.8 |

#### 9.3.1.2.2.4 top_p

**Top-p (Nucleus Sampling):**
```json
{
  "top_p": 1.0
}
```

**Range:** 0.0 to 1.0 (default: 1.0)

**How It Works:**
- Only considers tokens comprising top_p probability mass
- `top_p=0.1`: Only top 10% of probable tokens considered
- `top_p=1.0`: All tokens considered (no filtering)

**Temperature vs Top-p:**
- Generally, use one OR the other, not both
- Temperature is more intuitive for most use cases
- Top-p can be more stable across different prompts

**Recommendation:**
```json
// Option 1: Use temperature, set top_p to 1
{"temperature": 0.7, "top_p": 1.0}

// Option 2: Use top_p, set temperature to 1
{"temperature": 1.0, "top_p": 0.9}
```

#### 9.3.1.2.2.5 n (number of completions)

**N Parameter:**
```json
{
  "n": 3
}
```

**Default:** 1

**Purpose:**
- Generate multiple different responses for the same prompt
- Useful for:
  - Self-consistency voting
  - Generating multiple options
  - A/B testing responses

**Response Structure with n > 1:**
```json
{
  "choices": [
    {"index": 0, "message": {...}, "finish_reason": "stop"},
    {"index": 1, "message": {...}, "finish_reason": "stop"},
    {"index": 2, "message": {...}, "finish_reason": "stop"}
  ],
  "usage": {
    "prompt_tokens": 10,
    "completion_tokens": 90,  // Total across all completions
    "total_tokens": 100
  }
}
```

**Cost Warning:**
- n=3 costs 3x the output tokens
- Use sparingly for cost-sensitive applications

#### 9.3.1.2.2.6 stream

**Stream Parameter:**
```json
{
  "stream": true
}
```

**Default:** false

**Effect:**
- `false`: Wait for complete response before returning
- `true`: Return tokens as they're generated (Server-Sent Events)

**When to Use Streaming:**
- Chat interfaces (show typing effect)
- Long responses (reduce perceived latency)
- Real-time applications

**When NOT to Use Streaming:**
- Batch processing
- When you need the complete response for processing
- Simple API integrations

#### 9.3.1.2.2.7 stop

**Stop Parameter:**
```json
{
  "stop": ["\n", "Human:", "Assistant:"]
}
```

**Types:**
- `string`: Single stop sequence
- `array`: Multiple stop sequences (stops on any)
- `null`: No stop sequence (default)

**Use Cases:**
```json
// Stop at end of code block
{"stop": "```"}

// Stop at specific markers
{"stop": ["\n\n", "---", "END"]}

// For completion-style prompts
{"stop": ["\n", " Q:", " A:"]}
```

**Note:** Stop sequence is NOT included in the response.

#### 9.3.1.2.2.8 max_tokens

**Max Tokens:**
```json
{
  "max_tokens": 500
}
```

**Default:** Model-specific (varies)

**Purpose:**
- Limit the length of the response
- Prevent runaway generation
- Control costs

**Important:** This is the MAXIMUM, not exact. Response may be shorter.

**Calculation:**
```
Available for output = min(max_tokens, model_max_output, remaining_context)
```

**Best Practice:**
- Set a reasonable limit based on expected response length
- Too low: May truncate responses
- Too high: Wasted tokens if response is short

#### 9.3.1.2.2.9 presence_penalty

**Presence Penalty:**
```json
{
  "presence_penalty": 0.5
}
```

**Range:** -2.0 to 2.0 (default: 0)

**Effect:**
- Positive values: Encourage talking about NEW topics
- Negative values: Encourage staying on SAME topics
- Affects all tokens that have appeared at least once

**Use Cases:**
- High positive (0.5-1.0): More diverse, covers multiple aspects
- Zero (default): Natural behavior
- Negative (-0.5 to -1.0): More focused, repetitive (sometimes useful for code)

#### 9.3.1.2.2.10 frequency_penalty

**Frequency Penalty:**
```json
{
  "frequency_penalty": 0.5
}
```

**Range:** -2.0 to 2.0 (default: 0)

**Effect:**
- Positive values: Reduce repetition of exact phrases
- Negative values: Encourage repetition
- Scales with how often a token has appeared

**Difference from Presence Penalty:**
| Aspect | Presence | Frequency |
|--------|----------|-----------|
| Triggers | Token appeared at all | Token appeared multiple times |
| Effect | Binary (on/off) | Proportional to count |
| Use case | Topic diversity | Reduce word repetition |

**Common Settings:**
```json
// Reduce repetition in creative writing
{"presence_penalty": 0.6, "frequency_penalty": 0.6}

// More focused, repetitive (code, data)
{"presence_penalty": 0, "frequency_penalty": 0}
```

#### 9.3.1.2.2.11 logit_bias

**Logit Bias:**
```json
{
  "logit_bias": {
    "1234": -100,  // Token ID 1234 (e.g., a specific word)
    "5678": 50     // Token ID 5678
  }
}
```

**Range:** -100 to 100 per token ID

**Effect:**
- `-100`: Virtually ban a token
- `0`: No change (default)
- `+100`: Strongly favor a token

**Use Cases:**
```python
# Ban certain words
logit_bias = {
    str(bad_word_token_id): -100
}

# Force specific format (e.g., JSON)
logit_bias = {
    str(open_brace_token_id): 10,
    str(close_brace_token_id): 10
}
```

**Getting Token IDs:**
```python
import tiktoken
enc = tiktoken.encoding_for_model("gpt-4o")
token_ids = enc.encode("word to find")
# token_ids[0] is the ID of the first token
```

#### 9.3.1.2.2.12 response_format

**Response Format:**
```json
{
  "response_format": {"type": "json_object"}
}
```

**Options:**
| Type | Description |
|------|-------------|
| `"text"` | Default, any text |
| `"json_object"` | Valid JSON (must mention JSON in prompt) |
| Structured Outputs | JSON Schema enforcement (new) |

**JSON Object Mode:**
```json
{
  "model": "gpt-4o",
  "messages": [
    {
      "role": "system",
      "content": "Return a JSON object with 'name', 'age', and 'city' fields."
    },
    {
      "role": "user", 
      "content": "John is 30 years old and lives in New York."
    }
  ],
  "response_format": {"type": "json_object"}
}
```

**Structured Outputs (New):**
```json
{
  "response_format": {
    "type": "json_schema",
    "json_schema": {
      "name": "person_info",
      "strict": true,
      "schema": {
        "type": "object",
        "properties": {
          "name": {"type": "string"},
          "age": {"type": "integer"},
          "city": {"type": "string"}
        },
        "required": ["name", "age", "city"],
        "additionalProperties": false
      }
    }
  }
}
```

#### 9.3.1.2.2.13 seed

**Seed Parameter:**
```json
{
  "seed": 42
}
```

**Purpose:**
- Attempt to get reproducible outputs
- Same seed + same inputs should give similar results
- Not guaranteed to be identical (due to infrastructure)

**Best Practice:**
```json
// For reproducibility, also set temperature low
{
  "seed": 42,
  "temperature": 0.1
}
```

**Use Cases:**
- Testing and debugging
- Reproducible evaluations
- When consistency matters

#### 9.3.1.2.2.14 tools / tool_choice

**Tools Parameter:**
```json
{
  "tools": [
    {
      "type": "function",
      "function": {
        "name": "get_weather",
        "description": "Get current weather for a location",
        "parameters": {
          "type": "object",
          "properties": {
            "location": {
              "type": "string",
              "description": "City name"
            },
            "unit": {
              "type": "string",
              "enum": ["celsius", "fahrenheit"]
            }
          },
          "required": ["location"]
        }
      }
    }
  ],
  "tool_choice": "auto"
}
```

**Tool Choice Options:**
| Value | Behavior |
|-------|----------|
| `"auto"` | Model decides when to call (default) |
| `"none"` | Never call tools |
| `"required"` | Must call at least one tool |
| `{"type": "function", "function": {"name": "X"}}` | Must call specific function |

---

### 9.3.1.2.3 Response Format

#### 9.3.1.2.3.1 id

**Response ID:**
```json
{
  "id": "chatcmpl-abc123"
}
```

- Unique identifier for this completion
- Useful for logging and debugging
- Format: `chatcmpl-{random_string}`

#### 9.3.1.2.3.2 choices (message, finish_reason)

**Choices Array:**
```json
{
  "choices": [
    {
      "index": 0,
      "message": {
        "role": "assistant",
        "content": "The answer is 42.",
        "tool_calls": null
      },
      "finish_reason": "stop",
      "logprobs": null
    }
  ]
}
```

**Finish Reasons:**
| Reason | Meaning |
|--------|---------|
| `"stop"` | Complete response or hit stop sequence |
| `"length"` | Hit max_tokens limit |
| `"tool_calls"` | Model wants to call a tool |
| `"content_filter"` | Content was filtered |

**Message with Tool Calls:**
```json
{
  "message": {
    "role": "assistant",
    "content": null,
    "tool_calls": [
      {
        "id": "call_abc123",
        "type": "function",
        "function": {
          "name": "get_weather",
          "arguments": "{\"location\": \"San Francisco\"}"
        }
      }
    ]
  },
  "finish_reason": "tool_calls"
}
```

#### 9.3.1.2.3.3 usage (prompt_tokens, completion_tokens, total_tokens)

**Usage Object:**
```json
{
  "usage": {
    "prompt_tokens": 25,
    "completion_tokens": 15,
    "total_tokens": 40
  }
}
```

**Fields:**
| Field | Description |
|-------|-------------|
| `prompt_tokens` | Tokens in the input (all messages) |
| `completion_tokens` | Tokens in the output |
| `total_tokens` | Sum of prompt + completion |

**Cost Calculation:**
```python
def calculate_cost(usage, model="gpt-4o"):
    pricing = {
        "gpt-4o": {"input": 5.0/1_000_000, "output": 15.0/1_000_000},
        "gpt-4o-mini": {"input": 0.15/1_000_000, "output": 0.60/1_000_000},
    }
    input_cost = usage.prompt_tokens * pricing[model]["input"]
    output_cost = usage.completion_tokens * pricing[model]["output"]
    return input_cost + output_cost
```

---

### 9.3.1.2.4 Streaming

#### 9.3.1.2.4.1 stream: true

**Enable Streaming:**
```json
{
  "model": "gpt-4o",
  "messages": [{"role": "user", "content": "Tell me a story"}],
  "stream": true
}
```

**Response Type:** Server-Sent Events (SSE)

#### 9.3.1.2.4.2 Server-Sent Events

**SSE Format:**
```
data: {"id":"chatcmpl-abc","object":"chat.completion.chunk","created":123,"model":"gpt-4o","choices":[{"index":0,"delta":{"role":"assistant","content":""},"finish_reason":null}]}

data: {"id":"chatcmpl-abc","object":"chat.completion.chunk","created":123,"model":"gpt-4o","choices":[{"index":0,"delta":{"content":"Once"},"finish_reason":null}]}

data: {"id":"chatcmpl-abc","object":"chat.completion.chunk","created":123,"model":"gpt-4o","choices":[{"index":0,"delta":{"content":" upon"},"finish_reason":null}]}

data: {"id":"chatcmpl-abc","object":"chat.completion.chunk","created":123,"model":"gpt-4o","choices":[{"index":0,"delta":{"content":" a time"},"finish_reason":null}]}

data: {"id":"chatcmpl-abc","object":"chat.completion.chunk","created":123,"model":"gpt-4o","choices":[{"index":0,"delta":{},"finish_reason":"stop"}]}

data: [DONE]
```

**Key Points:**
- Each chunk has a `delta` instead of full `message`
- First chunk has `role`, subsequent have `content`
- Final chunk has `finish_reason`
- Stream ends with `data: [DONE]`

#### 9.3.1.2.4.3 Chunk Format

**Chunk Structure:**
```json
{
  "id": "chatcmpl-abc123",
  "object": "chat.completion.chunk",
  "created": 1234567890,
  "model": "gpt-4o",
  "choices": [
    {
      "index": 0,
      "delta": {
        "role": "assistant",  // Only in first chunk
        "content": "Hello"     // Token(s) in this chunk
      },
      "finish_reason": null   // null until end
    }
  ]
}
```

**Delta Variations:**
```json
// First chunk
{"delta": {"role": "assistant", "content": ""}}

// Content chunk
{"delta": {"content": "Hello world"}}

// Tool call chunk
{"delta": {"tool_calls": [{"index": 0, "id": "call_123", "function": {"name": "get_weather", "arguments": ""}}]}}

// Final chunk
{"delta": {}, "finish_reason": "stop"}
```

#### 9.3.1.2.4.4 Python Streaming Implementation

**Basic Streaming:**
```python
from openai import OpenAI

client = OpenAI()

stream = client.chat.completions.create(
    model="gpt-4o",
    messages=[{"role": "user", "content": "Tell me a long story"}],
    stream=True
)

for chunk in stream:
    if chunk.choices[0].delta.content is not None:
        print(chunk.choices[0].delta.content, end="", flush=True)
```

**Collecting Full Response:**
```python
def stream_and_collect(prompt: str) -> str:
    stream = client.chat.completions.create(
        model="gpt-4o",
        messages=[{"role": "user", "content": prompt}],
        stream=True
    )
    
    full_response = []
    for chunk in stream:
        content = chunk.choices[0].delta.content
        if content is not None:
            full_response.append(content)
    
    return "".join(full_response)
```

#### 9.3.1.2.4.5 Async Streaming

**Async Implementation:**
```python
import asyncio
from openai import AsyncOpenAI

client = AsyncOpenAI()

async def stream_async(prompt: str):
    stream = await client.chat.completions.create(
        model="gpt-4o",
        messages=[{"role": "user", "content": prompt}],
        stream=True
    )
    
    async for chunk in stream:
        if chunk.choices[0].delta.content:
            print(chunk.choices[0].delta.content, end="", flush=True)

# Run
asyncio.run(stream_async("Tell me a story"))
```

**Async with WebSocket:**
```python
from fastapi import WebSocket
from openai import AsyncOpenAI

client = AsyncOpenAI()

async def websocket_stream(websocket: WebSocket):
    await websocket.accept()
    
    prompt = await websocket.receive_text()
    
    stream = await client.chat.completions.create(
        model="gpt-4o",
        messages=[{"role": "user", "content": prompt}],
        stream=True
    )
    
    async for chunk in stream:
        content = chunk.choices[0].delta.content
        if content:
            await websocket.send_text(content)
    
    await websocket.send_text("[DONE]")
```

---

### 9.3.1.2.5 Python SDK (openai)

#### 9.3.1.2.5.1 Installation

**Installation:**
```bash
pip install openai
```

**Version Check:**
```python
import openai
print(openai.__version__)  # Should be 1.0.0+
```

**Upgrade:**
```bash
pip install --upgrade openai
```

#### 9.3.1.2.5.2 Client Initialization

**Basic Initialization:**
```python
from openai import OpenAI

client = OpenAI()  # Uses OPENAI_API_KEY env var
```

**Explicit API Key:**
```python
client = OpenAI(api_key="sk-xxxxxxxxxxxxxxxx")
```

**Custom Base URL (for proxies/azure):**
```python
client = OpenAI(
    api_key="your-key",
    base_url="https://your-proxy.com/v1"
)
```

**Environment Variable:**
```bash
export OPENAI_API_KEY="sk-xxxxxxxxxxxxxxxx"
```

#### 9.3.1.2.5.3 Synchronous Call

**Basic Call:**
```python
from openai import OpenAI

client = OpenAI()

response = client.chat.completions.create(
    model="gpt-4o",
    messages=[
        {"role": "system", "content": "You are a helpful assistant."},
        {"role": "user", "content": "What is the capital of France?"}
    ]
)

print(response.choices[0].message.content)
# Output: "The capital of France is Paris."
```

**Accessing Response Details:**
```python
response = client.chat.completions.create(...)

# Content
content = response.choices[0].message.content

# Finish reason
finish_reason = response.choices[0].finish_reason

# Token usage
usage = response.usage
print(f"Prompt: {usage.prompt_tokens}")
print(f"Completion: {usage.completion_tokens}")
print(f"Total: {usage.total_tokens}")

# Response ID (for logging)
response_id = response.id
```

#### 9.3.1.2.5.4 Async Call

**Async Client:**
```python
import asyncio
from openai import AsyncOpenAI

client = AsyncOpenAI()

async def get_completion(prompt: str) -> str:
    response = await client.chat.completions.create(
        model="gpt-4o",
        messages=[{"role": "user", "content": prompt}]
    )
    return response.choices[0].message.content

# Run
result = asyncio.run(get_completion("Hello!"))
print(result)
```

**Multiple Concurrent Calls:**
```python
async def get_multiple_completions(prompts: list[str]) -> list[str]:
    tasks = [get_completion(p) for p in prompts]
    return await asyncio.gather(*tasks)

prompts = ["What is 1+1?", "What is 2+2?", "What is 3+3?"]
results = asyncio.run(get_multiple_completions(prompts))
```

#### 9.3.1.2.5.5 Streaming Call

**Basic Streaming:**
```python
stream = client.chat.completions.create(
    model="gpt-4o",
    messages=[{"role": "user", "content": "Tell me a story"}],
    stream=True
)

for chunk in stream:
    content = chunk.choices[0].delta.content
    if content:
        print(content, end="", flush=True)
```

**Streaming with Callback:**
```python
def on_token(token: str):
    # Process each token (e.g., send to WebSocket, update UI)
    pass

stream = client.chat.completions.create(
    model="gpt-4o",
    messages=[{"role": "user", "content": "Explain quantum computing"}],
    stream=True
)

for chunk in stream:
    if chunk.choices[0].delta.content:
        on_token(chunk.choices[0].delta.content)
```

#### 9.3.1.2.5.6 Error Handling

**Error Types:**
```python
from openai import OpenAI, APIError, APIConnectionError, RateLimitError, AuthenticationError

client = OpenAI()

try:
    response = client.chat.completions.create(
        model="gpt-4o",
        messages=[{"role": "user", "content": "Hello"}]
    )
except AuthenticationError as e:
    print(f"Invalid API key: {e}")
except RateLimitError as e:
    print(f"Rate limit exceeded: {e}")
except APIConnectionError as e:
    print(f"Connection error: {e}")
except APIError as e:
    print(f"API error: {e}")
except Exception as e:
    print(f"Unexpected error: {e}")
```

**Error Response Structure:**
```python
except APIError as e:
    print(f"Status code: {e.status_code}")
    print(f"Error type: {e.type}")
    print(f"Error message: {e.message}")
    print(f"Response body: {e.response}")
```

#### 9.3.1.2.5.7 Retry Configuration

**Global Retry Settings:**
```python
from openai import OpenAI

client = OpenAI(
    max_retries=3,  # Retry up to 3 times
)
```

**Custom Retry Logic:**
```python
import time
from openai import OpenAI, RateLimitError

client = OpenAI(max_retries=0)  # Disable automatic retries

def call_with_retry(prompt: str, max_retries: int = 3):
    for attempt in range(max_retries):
        try:
            return client.chat.completions.create(
                model="gpt-4o",
                messages=[{"role": "user", "content": prompt}]
            )
        except RateLimitError as e:
            if attempt == max_retries - 1:
                raise
            wait_time = 2 ** attempt  # Exponential backoff
            print(f"Rate limited. Waiting {wait_time}s...")
            time.sleep(wait_time)
```

#### 9.3.1.2.5.8 Timeout Configuration

**Timeout Settings:**
```python
client = OpenAI(
    timeout=30.0,  # 30 second timeout
)
```

**Per-Request Timeout:**
```python
response = client.chat.completions.create(
    model="gpt-4o",
    messages=[{"role": "user", "content": "Hello"}],
    timeout=60.0  # Override for this request
)
```

**Timeout for Streaming:**
```python
# For streaming, timeout applies to each chunk, not total time
stream = client.chat.completions.create(
    model="gpt-4o",
    messages=[{"role": "user", "content": "Long story"}],
    stream=True,
    timeout=10.0  # 10 seconds between chunks
)
```

#### 9.3.1.2.5.9 Max Retries

**Max Retries Behavior:**
```python
client = OpenAI(
    max_retries=2,  # Default is 2
)
```

**What Gets Retried:**
- Connection errors
- Rate limit errors (429)
- Server errors (5xx)
- Timeout errors

**What Doesn't Get Retried:**
- Authentication errors (401)
- Invalid request errors (400)
- Not found errors (404)

**Disable Retries:**
```python
client = OpenAI(max_retries=0)
```

---

### 9.3.1.3 Function_Calling

#### 9.3.1.3.1 What is Function Calling

Function calling allows the model to request execution of predefined functions, enabling structured data extraction, API interactions, and external tool use.

**How It Works:**
```
1. You define available functions
2. Model decides if/when to call a function
3. Model outputs function name and arguments (JSON)
4. You execute the function locally
5. You send results back to model
6. Model generates final response
```

**Use Cases:**
- Database queries
- API calls
- Calculations
- Information lookup
- Structured data extraction

#### 9.3.1.3.2 Tool Definition Format

**Complete Tool Definition:**
```json
{
  "type": "function",
  "function": {
    "name": "search_products",
    "description": "Search for products in the catalog",
    "parameters": {
      "type": "object",
      "properties": {
        "query": {
          "type": "string",
          "description": "Search query for products"
        },
        "category": {
          "type": "string",
          "enum": ["electronics", "clothing", "home", "sports"],
          "description": "Product category filter"
        },
        "max_price": {
          "type": "number",
          "description": "Maximum price in USD"
        },
        "in_stock_only": {
          "type": "boolean",
          "description": "Only show in-stock items",
          "default": true
        }
      },
      "required": ["query"],
      "additionalProperties": false
    },
    "strict": true
  }
}
```

#### 9.3.1.3.2.1 type: "function"

**Tool Type:**
```json
{"type": "function", "function": {...}}
```

- Currently only `"function"` type is supported
- Other types may be added in the future

#### 9.3.1.3.2.2 function.name

**Function Name:**
```json
{"name": "get_weather"}
```

**Requirements:**
- Must be a valid identifier
- Use snake_case convention
- Descriptive but concise
- Unique across all tools

**Examples:**
- `get_user_by_id`
- `search_database`
- `calculate_tax`
- `send_email`

#### 9.3.1.3.2.3 function.description

**Function Description:**
```json
{
  "description": "Get the current weather conditions for a specified location. Returns temperature, humidity, wind speed, and weather description."
}
```

**Best Practices:**
- Be specific about what the function does
- Mention what it returns
- Include any important limitations
- Help the model decide WHEN to use this function

**Good vs Bad Descriptions:**
```json
// Bad - too vague
{"description": "Weather function"}

// Bad - too detailed
{"description": "This function calls the OpenWeatherMap API using the API key stored in env var WEATHER_API_KEY, makes an HTTP GET request to..."}

// Good - clear and helpful
{"description": "Get current weather for a location. Returns temperature, conditions, and humidity. Use when user asks about current or real-time weather."}
```

#### 9.3.1.3.2.4 function.parameters (JSON Schema)

**Parameters Schema:**
```json
{
  "parameters": {
    "type": "object",
    "properties": {
      "location": {
        "type": "string",
        "description": "City name, e.g., 'San Francisco, CA'"
      },
      "units": {
        "type": "string",
        "enum": ["celsius", "fahrenheit"],
        "description": "Temperature units"
      }
    },
    "required": ["location"]
  }
}
```

**Supported Types:**
| JSON Schema Type | Description |
|-----------------|-------------|
| `string` | Text value |
| `number` | Numeric value (float) |
| `integer` | Whole number |
| `boolean` | True/false |
| `array` | List of values |
| `object` | Nested object |
| `enum` | Fixed set of values |

#### 9.3.1.3.2.5 function.strict (Structured Outputs)

**Strict Mode:**
```json
{
  "strict": true
}
```

**When Enabled:**
- Model MUST output valid JSON matching the schema exactly
- All required properties will be present
- No additional properties
- Enums will only contain valid values

**Requirements for Strict Mode:**
- All properties must have `type`
- Must specify `required` array
- Must set `additionalProperties: false`
- No optional properties without defaults

**Example:**
```json
{
  "name": "extract_person",
  "strict": true,
  "parameters": {
    "type": "object",
    "properties": {
      "name": {"type": "string"},
      "age": {"type": "integer"},
      "email": {"type": "string"}
    },
    "required": ["name", "age", "email"],
    "additionalProperties": false
  }
}
```

---

### 9.3.1.3.3 tool_choice Options

#### 9.3.1.3.3.1 "auto"

**Auto Mode (Default):**
```json
{"tool_choice": "auto"}
```

- Model decides whether to call a tool
- May call zero, one, or multiple tools
- Best for general use cases

#### 9.3.1.3.3.2 "none"

**None Mode:**
```json
{"tool_choice": "none"}
```

- Model will never call tools
- Useful when you want to temporarily disable tools
- Equivalent to not providing tools at all

#### 9.3.1.3.3.3 "required"

**Required Mode:**
```json
{"tool_choice": "required"}
```

- Model MUST call at least one tool
- Will not generate a text response without a tool call
- Useful for forced data extraction

#### 9.3.1.3.3.4 Specific Function Name

**Force Specific Function:**
```json
{
  "tool_choice": {
    "type": "function",
    "function": {"name": "extract_data"}
  }
}
```

- Model MUST call the specified function
- Useful when you know exactly which function should be called
- Great for structured extraction tasks

---

### 9.3.1.3.4 Response with Tool Calls

#### 9.3.1.3.4.1 tool_calls array

**Tool Calls in Response:**
```json
{
  "choices": [
    {
      "message": {
        "role": "assistant",
        "content": null,
        "tool_calls": [
          {
            "id": "call_abc123",
            "type": "function",
            "function": {
              "name": "get_weather",
              "arguments": "{\"location\": \"Paris\", \"units\": \"celsius\"}"
            }
          }
        ]
      },
      "finish_reason": "tool_calls"
    }
  ]
}
```

#### 9.3.1.3.4.2 id, type, function.name, function.arguments

**Tool Call Structure:**
```json
{
  "id": "call_abc123",           // Unique ID for this call
  "type": "function",            // Always "function"
  "function": {
    "name": "get_weather",       // Function to call
    "arguments": "{...}"         // JSON string of arguments
  }
}
```

**Parsing Arguments:**
```python
import json

tool_call = response.choices[0].message.tool_calls[0]
function_name = tool_call.function.name
arguments = json.loads(tool_call.function.arguments)

# Now you can call your function
result = get_weather(**arguments)
```

---

### 9.3.1.3.5 Execution Loop

#### 9.3.1.3.5.1 LLM Returns Tool Call

When the model decides to call a function, it returns a tool call instead of a text response.

#### 9.3.1.3.5.2 Execute Function Locally

```python
def get_weather(location: str, units: str = "fahrenheit") -> dict:
    # Your actual implementation
    # This could call an API, query a database, etc.
    return {
        "location": location,
        "temperature": 72 if units == "fahrenheit" else 22,
        "conditions": "Sunny",
        "humidity": 45
    }

# Execute
result = get_weather(**arguments)
```

#### 9.3.1.3.5.3 Send Result Back to LLM

```python
# Add tool result to messages
messages.append(response.choices[0].message)  # Assistant's tool call
messages.append({
    "role": "tool",
    "tool_call_id": tool_call.id,
    "content": json.dumps(result)
})

# Get final response
final_response = client.chat.completions.create(
    model="gpt-4o",
    messages=messages,
    tools=tools
)
```

#### 9.3.1.3.5.4 LLM Generates Final Answer

The model receives the tool result and generates a natural language response based on it.

---

### 9.3.1.3.6 Parallel Function Calling

**Parallel Calls:**
```json
{
  "tool_calls": [
    {
      "id": "call_1",
      "type": "function",
      "function": {"name": "get_weather", "arguments": "{\"location\": \"NYC\"}"}
    },
    {
      "id": "call_2",
      "type": "function",
      "function": {"name": "get_weather", "arguments": "{\"location\": \"LA\"}"}
    },
    {
      "id": "call_3",
      "type": "function",
      "function": {"name": "get_time", "arguments": "{\"timezone\": \"EST\"}"}
    }
  ]
}
```

**Handling Parallel Calls:**
```python
import asyncio

async def handle_tool_call(tool_call):
    func_name = tool_call.function.name
    args = json.loads(tool_call.function.arguments)
    
    if func_name == "get_weather":
        return await async_get_weather(**args)
    elif func_name == "get_time":
        return await async_get_time(**args)

# Execute all in parallel
results = await asyncio.gather(*[
    handle_tool_call(tc) for tc in tool_calls
])

# Add all results to messages
for tool_call, result in zip(tool_calls, results):
    messages.append({
        "role": "tool",
        "tool_call_id": tool_call.id,
        "content": json.dumps(result)
    })
```

---

### 9.3.1.3.7 Structured Outputs (JSON Schema Enforcement)

**Guaranteed Schema Adherence:**
```python
response = client.chat.completions.create(
    model="gpt-4o",
    messages=[{"role": "user", "content": "Extract info from: John is 30"}],
    response_format={
        "type": "json_schema",
        "json_schema": {
            "name": "person",
            "strict": True,
            "schema": {
                "type": "object",
                "properties": {
                    "name": {"type": "string"},
                    "age": {"type": "integer"}
                },
                "required": ["name", "age"],
                "additionalProperties": False
            }
        }
    }
)

# Guaranteed to be valid JSON matching schema
result = json.loads(response.choices[0].message.content)
```

---

### 9.3.1.4 Assistants_API

#### 9.3.1.4.1 What is Assistants API

The Assistants API provides a higher-level abstraction for building AI assistants with built-in support for:
- Conversations (threads)
- Code execution
- File handling
- Function calling
- Knowledge retrieval

**vs Chat Completions:**
| Feature | Chat Completions | Assistants API |
|---------|------------------|----------------|
| State management | Manual | Built-in (threads) |
| Code execution | Manual | Built-in |
| File handling | Manual | Built-in |
| Conversation history | Manage yourself | Automatic |
| Use case | Simple, one-off | Complex, stateful |

#### 9.3.1.4.2 Assistant Object

**Create Assistant:**
```python
assistant = client.beta.assistants.create(
    name="Math Tutor",
    instructions="You are a helpful math tutor. Explain concepts clearly.",
    model="gpt-4o",
    tools=[{"type": "code_interpreter"}, {"type": "function", "function": {...}}]
)
```

**Assistant Properties:**
- `id`: Unique identifier
- `name`: Display name
- `instructions`: System prompt
- `model`: Model to use
- `tools`: Available tools
- `file_ids`: Attached files
- `metadata`: Custom key-value pairs

#### 9.3.1.4.3 Thread Object

**Create Thread:**
```python
thread = client.beta.threads.create()
```

**Thread with Initial Message:**
```python
thread = client.beta.threads.create(
    messages=[
        {
            "role": "user",
            "content": "I need help with algebra."
        }
    ]
)
```

**Thread = Conversation:**
- Contains all messages
- Persists between API calls
- Can be retrieved/updated later

#### 9.3.1.4.4 Message Object

**Add Message:**
```python
message = client.beta.threads.messages.create(
    thread_id=thread.id,
    role="user",
    content="What is 2x + 5 = 15?"
)
```

**Message Types:**
- Text content
- Image content
- File attachments

#### 9.3.1.4.5 Run Object

**Create Run:**
```python
run = client.beta.threads.runs.create(
    thread_id=thread.id,
    assistant_id=assistant.id
)
```

**Run Statuses:**
- `queued`: Waiting to start
- `in_progress`: Running
- `requires_action`: Needs tool calls handled
- `completed`: Done
- `failed`: Error occurred
- `cancelled`: Cancelled

#### 9.3.1.4.6 Run Steps

**Retrieve Run Steps:**
```python
steps = client.beta.threads.runs.steps.list(
    thread_id=thread.id,
    run_id=run.id
)
```

**Step Types:**
- `message_creation`: Generated a message
- `tool_calls`: Made tool calls

#### 9.3.1.4.7 Tools (Code Interpreter, Retrieval, Function Calling)

**Available Tools:**
```python
tools = [
    {"type": "code_interpreter"},  # Execute Python code
    {"type": "retrieval"},          # Search attached files (deprecated, use file_search)
    {"type": "file_search"},        # Search uploaded files
    {"type": "function", "function": {...}}  # Custom functions
]
```

**Code Interpreter:**
- Can run Python code
- Has access to uploaded files
- Can generate files (charts, data)

#### 9.3.1.4.8 File Uploads

**Upload File:**
```python
# For Code Interpreter or File Search
file = client.files.create(
    file=open("data.csv", "rb"),
    purpose="assistants"  # or "fine-tune"
)

# Attach to assistant
assistant = client.beta.assistants.update(
    assistant_id=assistant.id,
    file_ids=[file.id]
)
```

#### 9.3.1.4.9 Streaming Runs

**Stream Run:**
```python
with client.beta.threads.runs.stream(
    thread_id=thread.id,
    assistant_id=assistant.id
) as stream:
    for event in stream:
        if event.event == "thread.message.delta":
            print(event.data.delta.content[0].text.value, end="")
```

#### 9.3.1.4.10 When to Use vs Chat Completions

**Use Assistants API When:**
- Building a conversational assistant
- Need persistent conversation state
- Using code interpreter
- Need file search capabilities
- Don't want to manage message history

**Use Chat Completions When:**
- Simple one-off requests
- Need full control over messages
- Building custom state management
- Lower latency requirements
- Simpler integration

---

### 9.3.1.5 Embeddings_API

#### 9.3.1.5.1 text-embedding-3-small

**Model Info:**
- Dimensions: 1536 (default), configurable 1-1536
- Performance: Good for most use cases
- Cost: $0.02 / 1M tokens
- Max input: 8191 tokens

**Usage:**
```python
response = client.embeddings.create(
    model="text-embedding-3-small",
    input="Your text here"
)

embedding = response.data[0].embedding
```

#### 9.3.1.5.2 text-embedding-3-large

**Model Info:**
- Dimensions: 3072 (default), configurable 1-3072
- Performance: Best quality
- Cost: $0.13 / 1M tokens
- Max input: 8191 tokens

#### 9.3.1.5.3 Dimensions Parameter (New)

**Reducing Dimensions:**
```python
response = client.embeddings.create(
    model="text-embedding-3-small",
    input="Your text here",
    dimensions=512  # Reduce from 1536 to 512
)
```

**Benefits:**
- Smaller vectors = less storage
- Faster similarity search
- Often minimal quality loss

**Recommended Sizes:**
| Use Case | Recommended Dimensions |
|----------|----------------------|
| Simple similarity | 256-512 |
| RAG (general) | 512-1024 |
| RAG (complex) | 1024-1536 |
| Best quality | 3072 (large model) |

#### 9.3.1.5.4 Request/Response Format

**Request:**
```python
response = client.embeddings.create(
    model="text-embedding-3-small",
    input=["Text 1", "Text 2", "Text 3"],  # Batch
    dimensions=1536,
    encoding_format="float"  # or "base64"
)
```

**Response:**
```python
{
  "object": "list",
  "data": [
    {
      "object": "embedding",
      "embedding": [0.0023, -0.0094, ...],  # 1536 floats
      "index": 0
    },
    {
      "object": "embedding",
      "embedding": [0.0015, -0.0082, ...],
      "index": 1
    }
  ],
  "model": "text-embedding-3-small",
  "usage": {
    "prompt_tokens": 15,
    "total_tokens": 15
  }
}
```

#### 9.3.1.5.5 Batch Embeddings

**Batch Processing:**
```python
texts = ["Document 1 text...", "Document 2 text...", ...]

# Process in batches of 2048 (API limit)
batch_size = 2048
all_embeddings = []

for i in range(0, len(texts), batch_size):
    batch = texts[i:i + batch_size]
    response = client.embeddings.create(
        model="text-embedding-3-small",
        input=batch
    )
    embeddings = [d.embedding for d in response.data]
    all_embeddings.extend(embeddings)
```

#### 9.3.1.5.6 Pricing

**Embedding Pricing:**
| Model | Cost per 1M Tokens |
|-------|-------------------|
| text-embedding-3-small | $0.02 |
| text-embedding-3-large | $0.13 |
| text-embedding-ada-002 | $0.10 (legacy) |

**Cost Example:**
```python
# 1 million words ≈ 1.33 million tokens
# Using text-embedding-3-small:
cost = 1.33 * 0.02  # $0.027 per million words
```

---

### 9.3.1.6 Fine_Tuning_API

#### 9.3.1.6.1 Supported Models

**Models for Fine-Tuning:**
- `gpt-4o-mini` (recommended)
- `gpt-4o` (limited access)
- `gpt-3.5-turbo`
- `davinci-002` (legacy)

#### 9.3.1.6.2 Training File Format (JSONL)

**JSONL Format:**
```jsonl
{"messages": [{"role": "system", "content": "You are a helpful assistant."}, {"role": "user", "content": "Hello"}, {"role": "assistant", "content": "Hi there!"}]}
{"messages": [{"role": "system", "content": "You are a helpful assistant."}, {"role": "user", "content": "How are you?"}, {"role": "assistant", "content": "I'm doing well, thanks for asking!"}]}
```

**Requirements:**
- One conversation per line
- Must include at least 10 examples (recommended: 50+)
- System message should be consistent
- Each conversation should have at least one user and assistant message

#### 9.3.1.6.3 Upload Training File

**Upload:**
```python
file = client.files.create(
    file=open("training_data.jsonl", "rb"),
    purpose="fine-tune"
)
print(file.id)
```

#### 9.3.1.6.4 Create Fine-Tuning Job

**Create Job:**
```python
job = client.fine_tuning.jobs.create(
    training_file=file.id,
    model="gpt-4o-mini",
    hyperparameters={
        "n_epochs": "auto",  # or specific number
        "batch_size": "auto",
        "learning_rate_multiplier": "auto"
    }
)
```

#### 9.3.1.6.5 Monitor Job Status

**Check Status:**
```python
import time

job = client.fine_tuning.jobs.retrieve(job.id)
while job.status not in ["succeeded", "failed"]:
    print(f"Status: {job.status}")
    time.sleep(60)
    job = client.fine_tuning.jobs.retrieve(job.id)

print(f"Final status: {job.status}")
print(f"Fine-tuned model: {job.fine_tuned_model}")
```

**List Events:**
```python
events = client.fine_tuning.jobs.list_events(job.id)
for event in events.data:
    print(f"{event.created_at}: {event.message}")
```

#### 9.3.1.6.6 Use Fine-Tuned Model

**Use the Model:**
```python
response = client.chat.completions.create(
    model=job.fine_tuned_model,  # e.g., "ft:gpt-4o-mini:org::abc123"
    messages=[{"role": "user", "content": "Hello!"}]
)
```

#### 9.3.1.6.7 Pricing

**Fine-Tuning Costs:**
| Component | Cost |
|-----------|------|
| Training (gpt-4o-mini) | $0.003 / 1K tokens (3x base) |
| Training (gpt-3.5-turbo) | $0.008 / 1K tokens |
| Usage (fine-tuned) | Same as base model |

---

### 9.3.1.7 Rate_Limits_Costs

#### 9.3.1.7.1 Tokens Per Minute (TPM)

**TPM Limits by Tier:**

| Tier | GPT-4o | GPT-4o-mini | GPT-4 Turbo |
|------|--------|-------------|-------------|
| Free | 10,000 | 150,000 | - |
| Tier 1 ($5) | 30,000 | 500,000 | 10,000 |
| Tier 2 ($50) | 80,000 | 2,000,000 | 40,000 |
| Tier 3 ($200) | 300,000 | 4,000,000 | 80,000 |
| Tier 4 ($1,000) | 1,000,000 | 5,000,000 | 300,000 |
| Tier 5 ($5,000) | 2,000,000 | 10,000,000 | 1,000,000 |

#### 9.3.1.7.2 Requests Per Minute (RPM)

**RPM Limits:**
- Typically TPM / 1000
- Varies by model and tier
- Separate limits for training, embeddings, etc.

#### 9.3.1.7.3 Rate Limit Headers

**Response Headers:**
```
x-ratelimit-limit-requests: 60
x-ratelimit-limit-tokens: 150000
x-ratelimit-remaining-requests: 59
x-ratelimit-remaining-tokens: 149000
x-ratelimit-reset-requests: 1s
x-ratelimit-reset-tokens: 0.5s
```

**Access in Python:**
```python
response = client.chat.completions.create(...)

# Headers are available on the response object
# Note: Not directly accessible in openai Python SDK
# Use raw response or middleware
```

#### 9.3.1.7.4 Handling Rate Limits (429)

**Handling 429 Errors:**
```python
from openai import RateLimitError
import time

def call_with_backoff(func, *args, max_retries=5, **kwargs):
    for attempt in range(max_retries):
        try:
            return func(*args, **kwargs)
        except RateLimitError as e:
            # Get retry-after header if available
            retry_after = e.response.headers.get('retry-after')
            if retry_after:
                wait_time = float(retry_after)
            else:
                # Exponential backoff
                wait_time = 2 ** attempt + 1
            
            if attempt == max_retries - 1:
                raise
            
            print(f"Rate limited. Waiting {wait_time}s...")
            time.sleep(wait_time)
```

#### 9.3.1.7.5 Cost Per 1K Tokens (Input/Output)

**Pricing Summary:**

| Model | Input / 1K tokens | Output / 1K tokens |
|-------|-------------------|-------------------|
| GPT-4o | $0.005 | $0.015 |
| GPT-4o-mini | $0.00015 | $0.0006 |
| GPT-4 Turbo | $0.01 | $0.03 |
| GPT-3.5 Turbo | $0.0005 | $0.0015 |

#### 9.3.1.7.6 Cost Estimation

**Cost Calculator:**
```python
def estimate_cost(
    input_tokens: int,
    output_tokens: int,
    model: str = "gpt-4o"
) -> float:
    pricing = {
        "gpt-4o": (5.0, 15.0),        # per 1M tokens
        "gpt-4o-mini": (0.15, 0.60),
        "gpt-4-turbo": (10.0, 30.0),
        "gpt-3.5-turbo": (0.50, 1.50),
    }
    
    input_price, output_price = pricing[model]
    
    input_cost = (input_tokens / 1_000_000) * input_price
    output_cost = (output_tokens / 1_000_000) * output_price
    
    return input_cost + output_cost

# Example
cost = estimate_cost(input_tokens=1000, output_tokens=500, model="gpt-4o")
print(f"Estimated cost: ${cost:.6f}")
# Output: Estimated cost: $0.012500
```

#### 9.3.1.7.7 Cost Optimization Strategies

**Strategies:**

1. **Use appropriate model:**
   - Simple tasks → GPT-4o-mini
   - Complex tasks → GPT-4o

2. **Optimize prompts:**
   - Shorter system prompts
   - Remove unnecessary context
   - Trim conversation history

3. **Use caching:**
   - Prompt caching (for repeated prefixes)
   - Response caching (for repeated queries)

4. **Batch API:**
   - 50% discount for non-urgent work
   - 24-hour turnaround

5. **Fine-tuning:**
   - Shorter prompts needed
   - Better accuracy → fewer retries

6. **Token counting:**
   - Count before sending
   - Truncate if necessary

---

## 9.3.2 Google_Gemini

### 9.3.2.1 Gemini_Pro_Ultra

#### 9.3.2.1.1 Model Names (gemini-1.5-pro, gemini-1.5-flash, gemini-ultra)

**Available Models:**

| Model | Model ID | Description |
|-------|----------|-------------|
| Gemini 1.5 Pro | `gemini-1.5-pro` | Best quality, 2M context |
| Gemini 1.5 Flash | `gemini-1.5-flash` | Fast, cost-effective |
| Gemini Pro | `gemini-pro` | Previous generation |
| Gemini Ultra | `gemini-ultra` | Largest model (limited access) |

#### 9.3.2.1.2 Context Window (1M, 2M)

**Context Windows:**
- Gemini 1.5 Pro: Up to 2 million tokens
- Gemini 1.5 Flash: Up to 1 million tokens

**What 1M Tokens Looks Like:**
- ~750,000 English words
- ~30,000 lines of code
- ~1 hour of video
- ~11 hours of audio
- ~2,000 pages of text

#### 9.3.2.1.3 Multimodal (Text, Image, Video, Audio, Code)

**Supported Modalities:**
- Text (input/output)
- Images (input)
- Video (input)
- Audio (input)
- PDF documents (input)
- Code (input/output)

#### 9.3.2.1.4 When to Use Which

**Decision Guide:**
```
Need fastest response?
├── Yes → Gemini 1.5 Flash
└── No → Continue

Need longest context (>1M)?
├── Yes → Gemini 1.5 Pro
└── No → Continue

Complex reasoning needed?
├── Yes → Gemini 1.5 Pro
└── No → Gemini 1.5 Flash (more cost-effective)
```

#### 9.3.2.1.5 Pricing

**Gemini Pricing:**

| Model | Input (per 1M tokens) | Output (per 1M tokens) |
|-------|----------------------|------------------------|
| Gemini 1.5 Pro | $3.50 | $10.50 |
| Gemini 1.5 Flash | $0.075 | $0.30 |
| Gemini Pro | $0.50 | $1.50 |

**Free Tier:**
- 15 RPM for Gemini Pro
- 1 million TPM
- Limited quota per day

---

### 9.3.2.2 Gemini_API

#### 9.3.2.2.1 google-generativeai SDK

**Installation:**
```bash
pip install google-generativeai
```

#### 9.3.2.2.2 Client Initialization (API Key)

```python
import google.generativeai as genai

genai.configure(api_key="YOUR_API_KEY")
```

**Environment Variable:**
```bash
export GOOGLE_API_KEY="your-api-key"
```

#### 9.3.2.2.3 GenerativeModel

```python
model = genai.GenerativeModel('gemini-1.5-pro')
```

#### 9.3.2.2.4 generate_content()

**Basic Usage:**
```python
model = genai.GenerativeModel('gemini-1.5-pro')
response = model.generate_content("Explain quantum computing")
print(response.text)
```

**With Image:**
```python
import PIL.Image

img = PIL.Image.open('image.jpg')
response = model.generate_content([
    "What's in this image?",
    img
])
print(response.text)
```

#### 9.3.2.2.5 Response Object

**Response Properties:**
```python
response = model.generate_content("Hello")

response.text           # Generated text
response.parts          # List of parts (text, images, etc.)
response.candidates      # List of candidate responses
response.prompt_feedback # Safety feedback
response.usage_metadata # Token usage
```

**Token Usage:**
```python
print(response.usage_metadata)
# {
#   'prompt_token_count': 8,
#   'candidates_token_count': 25,
#   'total_token_count': 33
# }
```

#### 9.3.2.2.6 Streaming (generate_content_stream)

**Basic Streaming:**
```python
response = model.generate_content(
    "Tell me a long story",
    stream=True
)

for chunk in response:
    print(chunk.text, end="", flush=True)
```

#### 9.3.2.2.7 Chat Session (start_chat)

**Create Chat:**
```python
chat = model.start_chat(history=[])

response = chat.send_message("Hi, I'm Alice")
print(response.text)

response = chat.send_message("What's my name?")
print(response.text)  # Should say "Alice"
```

#### 9.3.2.2.8 Multi-turn Conversation

**With History:**
```python
chat = model.start_chat(history=[
    {"role": "user", "parts": ["Hi"]},
    {"role": "model", "parts": ["Hello! How can I help?"]},
])

response = chat.send_message("What did I just say?")
print(response.text)  # "You said 'Hi'"
```

#### 9.3.2.2.9 Configuration (generation_config)

**Generation Config:**
```python
response = model.generate_content(
    "Write a poem",
    generation_config=genai.types.GenerationConfig(
        temperature=0.7,
        top_p=0.9,
        top_k=40,
        max_output_tokens=1000,
        candidate_count=1,
        stop_sequences=["\n\n"]
    )
)
```

#### 9.3.2.2.10 Safety Settings

**Safety Categories:**
```python
safety_settings = [
    {
        "category": "HARM_CATEGORY_HARASSMENT",
        "threshold": "BLOCK_MEDIUM_AND_ABOVE"
    },
    {
        "category": "HARM_CATEGORY_HATE_SPEECH",
        "threshold": "BLOCK_ONLY_HIGH"
    },
    # ... more categories
]

response = model.generate_content(
    prompt,
    safety_settings=safety_settings
)
```

**Threshold Levels:**
- `BLOCK_NONE`
- `BLOCK_ONLY_HIGH`
- `BLOCK_MEDIUM_AND_ABOVE`
- `BLOCK_LOW_AND_ABOVE`

#### 9.3.2.2.11 System Instruction

**System Instruction:**
```python
model = genai.GenerativeModel(
    'gemini-1.5-pro',
    system_instruction="You are a helpful coding assistant. Always include code examples."
)

response = model.generate_content("Explain recursion")
```

---

### 9.3.2.3 Function_Calling

#### 9.3.2.3.1 Tool Declaration

**Declare Tools:**
```python
tools = [
    genai.Tool(
        function_declarations=[
            genai.FunctionDeclaration(
                name="get_weather",
                description="Get weather for a location",
                parameters=genai.Schema(
                    type="OBJECT",
                    properties={
                        "location": genai.Schema(type="STRING", description="City name"),
                        "unit": genai.Schema(type="STRING", enum=["celsius", "fahrenheit"])
                    },
                    required=["location"]
                )
            )
        ]
    )
]

model = genai.GenerativeModel('gemini-1.5-pro', tools=tools)
```

#### 9.3.2.3.2 FunctionDeclaration

**Function Declaration:**
```python
genai.FunctionDeclaration(
    name="function_name",
    description="What this function does",
    parameters=genai.Schema(...)
)
```

#### 9.3.2.3.3 Schema (Type, Properties)

**Schema Definition:**
```python
genai.Schema(
    type="OBJECT",
    properties={
        "name": genai.Schema(type="STRING"),
        "age": genai.Schema(type="INTEGER"),
        "scores": genai.Schema(
            type="ARRAY",
            items=genai.Schema(type="NUMBER")
        )
    },
    required=["name", "age"]
)
```

#### 9.3.2.3.4 Tool Config (FunctionCallingMode)

**Tool Config:**
```python
from google.generativeai.types import ToolConfig, FunctionCallingConfig

tool_config = ToolConfig(
    function_calling_config=FunctionCallingConfig(
        mode=FunctionCallingMode.AUTO  # ANY, NONE, AUTO
    )
)

response = model.generate_content(
    "What's the weather in Paris?",
    tools=tools,
    tool_config=tool_config
)
```

**Modes:**
- `AUTO`: Model decides
- `ANY`: Must call a function
- `NONE`: No function calls

#### 9.3.2.3.5 FunctionResponse

**Send Function Result:**
```python
response = model.generate_content(
    [
        "What's the weather in Paris?",
        genai.FunctionResponse(
            name="get_weather",
            response={"temperature": 22, "conditions": "Sunny"}
        )
    ]
)
```

#### 9.3.2.3.6 Execution Loop

**Full Loop:**
```python
chat = model.start_chat()

# User asks question
response = chat.send_message("What's the weather in Paris?", tools=tools)

# Check if function call needed
while response.candidates[0].content.parts[0].function_call:
    func_call = response.candidates[0].content.parts[0].function_call
    
    # Execute function
    result = execute_function(func_call.name, func_call.args)
    
    # Send result back
    response = chat.send_message(
        genai.FunctionResponse(name=func_call.name, response=result),
        tools=tools
    )

print(response.text)
```

#### 9.3.2.3.7 Auto Function Calling

**Automatic Execution:**
```python
# Define your functions
def get_weather(location: str) -> dict:
    return {"temperature": 22, "conditions": "Sunny"}

# Create model with auto function calling
model = genai.GenerativeModel(
    'gemini-1.5-pro',
    tools=[get_weather],
    tool_config=ToolConfig(
        function_calling_config=FunctionCallingConfig(mode="AUTO")
    )
)

# The SDK will automatically execute functions
response = model.generate_content("What's the weather in Paris?")
print(response.text)
```

#### 9.3.2.3.8 Mode (AUTO, ANY, NONE)

| Mode | Behavior |
|------|----------|
| AUTO | Model decides when to call (default) |
| ANY | Must call at least one function |
| NONE | Never call functions |

---

### 9.3.2.4 Grounding_Search

#### 9.3.2.4.1 google_search Tool

**Enable Grounding:**
```python
from google.generativeai.types import Tool

model = genai.GenerativeModel(
    'gemini-1.5-pro',
    tools=[Tool.google_search]
)

response = model.generate_content("What's the latest news about AI?")
```

#### 9.3.2.4.2 Grounding Metadata

**Access Sources:**
```python
response.candidates[0].grounding_metadata
```

#### 9.3.2.4.3 Search Results in Response

**Grounding Chunks:**
```python
for chunk in response.candidates[0].grounding_metadata.grounding_chunks:
    print(f"Source: {chunk.web.uri}")
    print(f"Title: {chunk.web.title}")
```

#### 9.3.2.4.4 Dynamic Retrieval

**Configurable Retrieval:**
```python
tool = Tool(
    google_search=Tool.GoogleSearch(
        dynamic_retrieval_config=Tool.DynamicRetrievalConfig(
            mode="MODE_DYNAMIC",  # or "MODE_UNSET"
            dynamic_threshold=0.6
        )
    )
)
```

---

### 9.3.2.5 Multimodal_Capabilities

#### 9.3.2.5.1 Image Understanding

```python
import PIL.Image

img = PIL.Image.open('photo.jpg')
response = model.generate_content([
    "Describe this image in detail",
    img
])
```

#### 9.3.2.5.2 Video Understanding

```python
import urllib.request

# Upload video file
video_file = genai.upload_file(path='video.mp4')

# Wait for processing
while video_file.state.name == "PROCESSING":
    time.sleep(5)
    video_file = genai.get_file(video_file.name)

# Analyze
response = model.generate_content(
    [video_file, "Summarize this video"],
    request_options={"timeout": 600}
)
```

#### 9.3.2.5.3 Audio Understanding

```python
audio_file = genai.upload_file(path='audio.mp3')

response = model.generate_content(
    [audio_file, "Transcribe and summarize this audio"]
)
```

#### 9.3.2.5.4 Document Understanding (PDF)

```python
pdf_file = genai.upload_file(path='document.pdf')

response = model.generate_content(
    [pdf_file, "Extract all key information from this document"]
)
```

#### 9.3.2.5.5 Code Understanding

```python
code = """
def fibonacci(n):
    if n <= 1:
        return n
    return fibonacci(n-1) + fibonacci(n-2)
"""

response = model.generate_content([
    "Analyze this code for performance issues",
    code
])
```

---

### 9.3.2.6 Vertex_AI_API (Enterprise)

#### 9.3.2.6.1 vs AI Studio API

| Feature | AI Studio | Vertex AI |
|---------|-----------|-----------|
| Pricing | Pay-as-you-go | Committed use discounts |
| Auth | API Key | Service account |
| VPC | No | Yes |
| Audit logs | Basic | Cloud Audit Logs |
| Support | Community | Enterprise |
| SLA | No | Yes |

#### 9.3.2.6.2 Vertex AI SDK

```python
from vertexai.generative_models import GenerativeModel

model = GenerativeModel("gemini-1.5-pro")
response = model.generate_content("Hello!")
```

#### 9.3.2.6.3 Enterprise Features

- VPC Service Controls
- Customer-managed encryption keys
- Private endpoints
- Audit logging
- Compliance certifications

#### 9.3.2.6.4 Pricing Differences

- Vertex AI offers committed use discounts
- AI Studio has no minimum commitment
- Enterprise support included with Vertex AI

---

## 9.3.3 Anthropic_Claude

### 9.3.3.1 Claude_3.5_Sonnet

#### 9.3.3.1.1 Model Names and Versions

| Model | Model ID |
|-------|----------|
| Claude 3.5 Sonnet (latest) | `claude-3-5-sonnet-20241022` |
| Claude 3.5 Sonnet (original) | `claude-3-5-sonnet-20240620` |
| Claude 3 Opus | `claude-3-opus-20240229` |
| Claude 3 Sonnet | `claude-3-sonnet-20240229` |
| Claude 3 Haiku | `claude-3-haiku-20240307` |

#### 9.3.3.1.2 Context Window (200K)

- Claude 3.5 Sonnet: 200,000 tokens
- Claude 3 Opus: 200,000 tokens
- Claude 3 Sonnet: 200,000 tokens
- Claude 3 Haiku: 200,000 tokens

#### 9.3.3.1.3 Capabilities (Code, Analysis, Vision)

- Excellent code generation and understanding
- Strong analytical reasoning
- Vision (image understanding)
- Extended thinking (new)

#### 9.3.3.1.4 vs Claude 3 Opus, Haiku

| Model | Speed | Quality | Cost |
|-------|-------|---------|------|
| Opus | Slow | Highest | High |
| 3.5 Sonnet | Fast | Very High | Medium |
| 3 Sonnet | Fast | High | Medium |
| Haiku | Fastest | Good | Low |

#### 9.3.3.1.5 Model Selection Guide

```
Need best quality regardless of cost? → Claude 3 Opus
Need best balance of quality/speed/cost? → Claude 3.5 Sonnet
Need fast responses for simple tasks? → Claude 3 Haiku
```

#### 9.3.3.1.6 Pricing

| Model | Input / 1M tokens | Output / 1M tokens |
|-------|-------------------|-------------------|
| Claude 3.5 Sonnet | $3.00 | $15.00 |
| Claude 3 Opus | $15.00 | $75.00 |
| Claude 3 Sonnet | $3.00 | $15.00 |
| Claude 3 Haiku | $0.25 | $1.25 |

---

### 9.3.3.2 Claude_API

#### 9.3.3.2.1 anthropic SDK

```bash
pip install anthropic
```

#### 9.3.3.2.2 Client Initialization

```python
import anthropic

client = anthropic.Anthropic()  # Uses ANTHROPIC_API_KEY env var
# or
client = anthropic.Anthropic(api_key="sk-ant-...")
```

#### 9.3.3.2.3 messages.create()

```python
message = client.messages.create(
    model="claude-3-5-sonnet-20241022",
    max_tokens=1024,
    messages=[
        {"role": "user", "content": "Hello!"}
    ]
)

print(message.content[0].text)
```

#### 9.3.3.2.4 Request Format

**Complete Request:**
```python
message = client.messages.create(
    model="claude-3-5-sonnet-20241022",
    max_tokens=4096,  # Required
    messages=[...],
    system="You are a helpful assistant.",
    temperature=0.7,
    top_p=1.0,
    top_k=40,
    stop_sequences=["\n\n"],
    stream=False,
    tools=[...]
)
```

**Key Differences from OpenAI:**
- `max_tokens` is REQUIRED
- `system` is a top-level parameter, not in messages
- Supports `top_k` parameter
- No `n` parameter for multiple completions

#### 9.3.3.2.5 Response Format

```python
# message.content is a list of content blocks
for block in message.content:
    if block.type == "text":
        print(block.text)
    elif block.type == "tool_use":
        print(f"Tool: {block.name}, Args: {block.input}")

# message.usage
print(message.usage)
# Usage(input_tokens=10, output_tokens=25)
```

#### 9.3.3.2.6 Streaming

```python
with client.messages.stream(
    model="claude-3-5-sonnet-20241022",
    max_tokens=1024,
    messages=[{"role": "user", "content": "Tell me a story"}]
) as stream:
    for text in stream.text_stream:
        print(text, end="", flush=True)
```

#### 9.3.3.2.7 Async Client

```python
import asyncio
from anthropic import AsyncAnthropic

client = AsyncAnthropic()

async def main():
    message = await client.messages.create(
        model="claude-3-5-sonnet-20241022",
        max_tokens=1024,
        messages=[{"role": "user", "content": "Hello!"}]
    )
    print(message.content[0].text)

asyncio.run(main())
```

---

### 9.3.3.3 Tool_Use

#### 9.3.3.3.1 Tool Definition

```python
tools = [
    {
        "name": "get_weather",
        "description": "Get weather for a location",
        "input_schema": {
            "type": "object",
            "properties": {
                "location": {"type": "string", "description": "City name"},
                "unit": {"type": "string", "enum": ["celsius", "fahrenheit"]}
            },
            "required": ["location"]
        }
    }
]
```

#### 9.3.3.3.2 tool_choice

```python
# Auto (default)
tool_choice={"type": "auto"}

# Any tool
tool_choice={"type": "any"}

# Specific tool
tool_choice={"type": "tool", "name": "get_weather"}

# No tools
tool_choice={"type": "none"}
```

#### 9.3.3.3.3 tool_result Content Block

```python
response = client.messages.create(
    model="claude-3-5-sonnet-20241022",
    max_tokens=1024,
    tools=tools,
    messages=[
        {"role": "user", "content": "What's the weather in Paris?"},
        # ... model's tool_use response ...
        {
            "role": "user",
            "content": [
                {
                    "type": "tool_result",
                    "tool_use_id": "toolu_...",
                    "content": json.dumps({"temperature": 22, "conditions": "Sunny"})
                }
            ]
        }
    ]
)
```

#### 9.3.3.3.4 Execution Loop

```python
def run_with_tools(prompt: str):
    messages = [{"role": "user", "content": prompt}]
    
    while True:
        response = client.messages.create(
            model="claude-3-5-sonnet-20241022",
            max_tokens=4096,
            tools=tools,
            messages=messages
        )
        
        # Check if tool use
        if response.stop_reason == "tool_use":
            # Add assistant's response
            messages.append({"role": "assistant", "content": response.content})
            
            # Execute each tool and add results
            for block in response.content:
                if block.type == "tool_use":
                    result = execute_function(block.name, block.input)
                    messages.append({
                        "role": "user",
                        "content": [{
                            "type": "tool_result",
                            "tool_use_id": block.id,
                            "content": json.dumps(result)
                        }]
                    })
        else:
            return response.content[0].text
```

#### 9.3.3.3.5 Agentic Tool Use (beta)

```python
import anthropic

# Enable beta agentic features
client = anthropic.Anthropic(betas=["interleaved-thinking-2025-05-14"])

# The model can make multiple tool calls in sequence
# and decide when to stop
```

#### 9.3.3.3.6 Computer Use (beta)

```python
# Computer Use allows Claude to control a computer
# Requires beta header and specific setup

client = anthropic.Anthropic(betas=["computer-use-2024-10-22"])

# Claude can see screenshots and send mouse/keyboard inputs
```

---

### 9.3.3.4 Extended_Thinking

#### 9.3.3.4.1 What is Extended Thinking

Extended Thinking allows Claude to show its reasoning process before answering, similar to Chain of Thought but built into the model.

#### 9.3.3.4.2 When to Use

- Complex reasoning problems
- Math and logic puzzles
- Multi-step analysis
- When you need to see the model's thought process

#### 9.3.3.4.3 Budget Tokens

```python
response = client.messages.create(
    model="claude-3-5-sonnet-20241022",
    max_tokens=16000,
    thinking={
        "type": "enabled",
        "budget_tokens": 10000  # Tokens for thinking
    },
    messages=[{"role": "user", "content": "Solve this complex problem..."}]
)

# Access thinking blocks
for block in response.content:
    if block.type == "thinking":
        print("Thinking:", block.thinking)
    elif block.type == "text":
        print("Answer:", block.text)
```

#### 9.3.3.4.4 Thinking Blocks in Response

**Response Structure:**
```python
# response.content contains:
# 1. thinking blocks (model's reasoning)
# 2. text blocks (final answer)

for block in response.content:
    if block.type == "thinking":
        print(f"[THINKING] {block.thinking}")
    elif block.type == "text":
        print(f"[ANSWER] {block.text}")
```

---

## 9.3.4 Open_Source

### 9.3.4.1 LLaMA_Local_Inference

#### 9.3.4.1.1 Model Weights (Meta License)

**Downloading Weights:**
- Available from Meta's website (requires acceptance of license)
- Also available on Hugging Face (meta-llama)
- License allows commercial use with restrictions

#### 9.3.4.1.2 HuggingFace Download

```python
from huggingface_hub import login, snapshot_download

login("hf_...")  # Required for gated models

# Download model
model_path = snapshot_download(
    repo_id="meta-llama/Meta-Llama-3-8B",
    local_dir="./llama-3-8b"
)
```

#### 9.3.4.1.3 transformers Library Inference

```python
from transformers import AutoTokenizer, AutoModelForCausalLM
import torch

tokenizer = AutoTokenizer.from_pretrained("meta-llama/Meta-Llama-3-8B")
model = AutoModelForCausalLM.from_pretrained(
    "meta-llama/Meta-Llama-3-8B",
    torch_dtype=torch.float16,
    device_map="auto"
)

inputs = tokenizer("Hello, how are you?", return_tensors="pt").to("cuda")
outputs = model.generate(**inputs, max_new_tokens=100)
print(tokenizer.decode(outputs[0], skip_special_tokens=True))
```

#### 9.3.4.1.4 vLLM Inference

```bash
pip install vllm
```

```python
from vllm import LLM, SamplingParams

llm = LLM(model="meta-llama/Meta-Llama-3-8B")
params = SamplingParams(temperature=0.7, max_tokens=100)
outputs = llm.generate(["Hello, how are you?"], params)
print(outputs[0].outputs[0].text)
```

#### 9.3.4.1.5 Text Generation Inference (TGI)

```bash
docker run --gpus all -p 8080:80 \
  -v $PWD/data:/data \
  ghcr.io/huggingface/text-generation-inference:latest \
  --model-id meta-llama/Meta-Llama-3-8B \
  --num-shard 1
```

---

### 9.3.4.2 Mistral_Local

#### 9.3.4.2.1 Model Download

```python
from huggingface_hub import snapshot_download

snapshot_download(
    repo_id="mistralai/Mistral-7B-v0.3",
    local_dir="./mistral-7b"
)
```

#### 9.3.4.2.2 Inference Options

Same as LLaMA: transformers, vLLM, TGI, Ollama

#### 9.3.4.2.3 mistralai SDK

```bash
pip install mistralai
```

```python
from mistralai import Mistral

client = Mistral(api_key="your-api-key")  # For Mistral API
# For local, use Ollama or vLLM with OpenAI-compatible endpoint
```

---

### 9.3.4.3 Ollama

#### 9.3.4.3.1 Installation

**macOS/Linux:**
```bash
curl -fsSL https://ollama.com/install.sh | sh
```

**Windows:**
Download from ollama.com

#### 9.3.4.3.2 ollama pull

```bash
ollama pull llama3.1
ollama pull mistral
ollama pull codellama
```

#### 9.3.4.3.3 ollama run

```bash
ollama run llama3.1 "Hello, how are you?"
```

#### 9.3.4.3.4 ollama serve

```bash
ollama serve
# Starts API server on localhost:11434
```

#### 9.3.4.3.5 Ollama Python SDK

```bash
pip install ollama
```

```python
import ollama

response = ollama.chat(model='llama3.1', messages=[
  {'role': 'user', 'content': 'Hello!'}
])
print(response['message']['content'])
```

#### 9.3.4.3.6 Ollama REST API

```bash
curl http://localhost:11434/api/chat -d '{
  "model": "llama3.1",
  "messages": [{"role": "user", "content": "Hello!"}]
}'
```

#### 9.3.4.3.7 Modelfile

**Create Custom Model:**
```dockerfile
FROM llama3.1

PARAMETER temperature 0.7
PARAMETER num_ctx 4096

SYSTEM """
You are a helpful coding assistant.
Always include code examples.
"""
```

```bash
ollama create mycoder -f Modelfile
ollama run mycoder
```

#### 9.3.4.3.8 Available Models

Popular models:
- `llama3.1`, `llama3.2`
- `mistral`, `mixtral`
- `codellama`
- `gemma2`
- `phi3`
- `qwen2`

#### 9.3.4.3.9 Ollama in Docker

```bash
docker run -d --gpus=all -v ollama:/root/.ollama -p 11434:11434 ollama/ollama
```

#### 9.3.4.3.10 Ollama in Production

**Best Practices:**
- Use GPU acceleration
- Set appropriate context length
- Monitor resource usage
- Consider vLLM for higher throughput

---

### 9.3.4.4 vLLM

#### 9.3.4.4.1 What is vLLM

vLLM is a high-throughput, memory-efficient inference engine for LLMs.

**Key Features:**
- PagedAttention for efficient memory management
- Continuous batching for high throughput
- Speculative decoding for faster inference
- OpenAI-compatible API

#### 9.3.4.4.2 PagedAttention

**Problem:** KV cache memory is wasted due to pre-allocation and fragmentation.

**Solution:** PagedAttention treats KV cache like virtual memory with pages.

**Benefits:**
- Near-zero waste memory
- Share KV cache across requests (same prefix)
- Enable more concurrent requests

#### 9.3.4.4.3 Continuous Batching

**Static Batching:** Wait for batch to fill, process all, wait again.

**Continuous Batching:** Add/remove requests as they arrive.

**Benefits:**
- Higher throughput
- Lower latency
- Better GPU utilization

#### 9.3.4.4.4 Speculative Decoding

Generate multiple tokens per step using a smaller "draft" model.

#### 9.3.4.4.5 Serving with OpenAI-compatible API

```bash
python -m vllm.entrypoints.openai.api_server \
    --model meta-llama/Meta-Llama-3-8B \
    --port 8000
```

```python
# Use with OpenAI SDK
from openai import OpenAI

client = OpenAI(base_url="http://localhost:8000/v1", api_key="not-needed")
response = client.chat.completions.create(
    model="meta-llama/Meta-Llama-3-8B",
    messages=[{"role": "user", "content": "Hello!"}]
)
```

#### 9.3.4.4.6 Python Client

```python
from vllm import LLM, SamplingParams

llm = LLM(model="meta-llama/Meta-Llama-3-8B")
params = SamplingParams(temperature=0.7, max_tokens=100)

# Single
output = llm.generate("Hello!", params)
print(output[0].outputs[0].text)

# Batch
outputs = llm.generate(["Hello!", "How are you?"], params)
```

#### 9.3.4.4.7 CLI Arguments

```bash
python -m vllm.entrypoints.openai.api_server \
    --model meta-llama/Meta-Llama-3-8B \
    --tensor-parallel-size 2 \
    --max-model-len 8192 \
    --gpu-memory-utilization 0.9 \
    --port 8000
```

#### 9.3.4.4.8 Tensor Parallel

Split model across multiple GPUs.

```bash
# 2 GPUs
--tensor-parallel-size 2

# 4 GPUs
--tensor-parallel-size 4
```

#### 9.3.4.4.9 Quantization Support (AWQ, GPTQ)

```bash
# AWQ quantized model
python -m vllm.entrypoints.openai.api_server \
    --model TheBloke/Llama-2-7B-AWQ \
    --quantization awq

# GPTQ quantized model
python -m vllm.entrypoints.openai.api_server \
    --model TheBloke/Llama-2-7B-GPTQ \
    --quantization gptq
```

#### 9.3.4.4.10 Multi-LoRA Serving

Serve multiple fine-tuned models from one base model.

```bash
python -m vllm.entrypoints.openai.api_server \
    --model meta-llama/Meta-Llama-3-8B \
    --enable-lora \
    --lora-modules lora1=/path/to/lora1 lora2=/path/to/lora2
```

---

### 9.3.4.5 Text_Generation_Inference

#### 9.3.4.5.1 HuggingFace TGI

HuggingFace's production-ready inference server.

#### 9.3.4.5.2 Docker Deployment

```bash
docker run --gpus all -p 8080:80 \
    -v $PWD/data:/data \
    ghcr.io/huggingface/text-generation-inference:latest \
    --model-id meta-llama/Meta-Llama-3-8B
```

#### 9.3.4.5.3 OpenAI-compatible API

TGI provides an OpenAI-compatible endpoint.

#### 9.3.4.5.4 Features (Quantization, LoRA, Sharding)

- AWQ, GPTQ, bitsandbytes quantization
- LoRA adapter loading
- Tensor parallelism for sharding

---

### 9.3.4.6 Quantization_GGUF

#### 9.3.4.6.1 What is GGUF

GGUF is a file format for storing quantized LLMs, designed for CPU inference with llama.cpp.

#### 9.3.4.6.2 Quantization Levels

| Level | Bits | Size vs FP16 | Quality |
|-------|------|--------------|---------|
| Q2_K | 2-3 | ~30% | Low |
| Q3_K | 3 | ~40% | Low-Medium |
| Q4_K_M | 4 | ~50% | Good |
| Q5_K_M | 5 | ~60% | Very Good |
| Q6_K | 6 | ~70% | Excellent |
| Q8_0 | 8 | ~90% | Near-lossless |

#### 9.3.4.6.3 Quality vs Size Trade-off

- Q4_K_M: Best balance for most use cases
- Q5_K_M: Better quality, larger
- Q8_0: Near-original quality, large

#### 9.3.4.6.4 llama.cpp

C++ implementation for CPU inference.

```bash
# Clone and build
git clone https://github.com/ggerganov/llama.cpp
cd llama.cpp
make

# Run
./main -m model.gguf -p "Hello, how are you?"
```

#### 9.3.4.6.5 Converting to GGUF

```bash
# Using llama.cpp's convert script
python convert.py /path/to/hf/model --outtype f16 --outfile model-f16.gguf

# Quantize
./llama-quantize model-f16.gguf model-q4_k_m.gguf Q4_K_M
```

#### 9.3.4.6.6 When to Use Which Level

| Use Case | Recommended |
|----------|-------------|
| Limited RAM | Q3_K or Q4_K_M |
| Balanced | Q4_K_M |
| High quality | Q5_K_M or Q6_K |
| Best quality | Q8_0 |
| GPU inference | Use AWQ/GPTQ instead |

---

## 9.3.5 Cost_Optimization

### 9.3.5.1 Token_Counting

#### 9.3.5.1.1 Why Count Tokens

- Estimate costs before API calls
- Ensure text fits in context window
- Monitor usage over time
- Optimize prompts

#### 9.3.5.1.2 tiktoken for OpenAI

```python
import tiktoken

enc = tiktoken.encoding_for_model("gpt-4o")
tokens = enc.encode("Hello, world!")
print(len(tokens))  # Token count
```

#### 9.3.5.1.3 Tokenizer for Other Models

```python
# Claude
import anthropic
# Use their tokenizer or estimate: ~4 chars per token

# Gemini
# No official tokenizer, estimate similarly

# Local models
from transformers import AutoTokenizer
tokenizer = AutoTokenizer.from_pretrained("meta-llama/Meta-Llama-3-8B")
tokens = tokenizer("Hello!", return_tensors="pt")
print(tokens.input_ids.shape[1])
```

#### 9.3.5.1.4 Input vs Output Token Pricing

Output tokens are typically 3x more expensive than input tokens.

```python
def calculate_cost(input_tokens: int, output_tokens: int, model: str) -> float:
    pricing = {
        "gpt-4o": {"input": 5.0, "output": 15.0},
        "claude-3-5-sonnet": {"input": 3.0, "output": 15.0},
        "gemini-1.5-pro": {"input": 3.5, "output": 10.5},
    }
    p = pricing[model]
    return (input_tokens * p["input"] + output_tokens * p["output"]) / 1_000_000
```

#### 9.3.5.1.5 Estimating Before API Call

```python
def estimate_and_check(prompt: str, max_output: int, model: str, budget: float):
    enc = tiktoken.encoding_for_model(model)
    input_tokens = len(enc.encode(prompt))
    
    estimated_cost = calculate_cost(input_tokens, max_output, model)
    
    if estimated_cost > budget:
        raise ValueError(f"Estimated cost ${estimated_cost:.4f} exceeds budget ${budget}")
    
    return input_tokens
```

---

### 9.3.5.2 Caching_Strategies

#### 9.3.5.2.1 Semantic Caching

Cache responses for semantically similar queries.

```python
from sentence_transformers import SentenceTransformer
import numpy as np

class SemanticCache:
    def __init__(self, similarity_threshold=0.95):
        self.model = SentenceTransformer('all-MiniLM-L6-v2')
        self.cache = {}  # {embedding: response}
        self.threshold = similarity_threshold
    
    def get(self, query: str) -> str | None:
        query_emb = self.model.encode(query)
        for cached_emb, response in self.cache.items():
            similarity = np.dot(query_emb, cached_emb)
            if similarity > self.threshold:
                return response
        return None
    
    def set(self, query: str, response: str):
        emb = self.model.encode(query)
        self.cache[tuple(emb)] = response
```

#### 9.3.5.2.2 Exact Match Caching

```python
from functools import lru_cache

@lru_cache(maxsize=1000)
def cached_completion(prompt_hash: str, model: str) -> str:
    # Only cache based on hash
    response = client.chat.completions.create(...)
    return response.choices[0].message.content

# Usage
import hashlib
prompt_hash = hashlib.md5(prompt.encode()).hexdigest()
result = cached_completion(prompt_hash, "gpt-4o")
```

#### 9.3.5.2.3 Redis Cache for LLM

```python
import redis
import json

r = redis.Redis(host='localhost', port=6379, db=0)

def get_with_cache(prompt: str, model: str, ttl: int = 3600) -> str:
    cache_key = f"llm:{model}:{hashlib.md5(prompt.encode()).hexdigest()}"
    
    # Try cache
    cached = r.get(cache_key)
    if cached:
        return json.loads(cached)
    
    # Call LLM
    response = client.chat.completions.create(...)
    result = response.choices[0].message.content
    
    # Cache result
    r.setex(cache_key, ttl, json.dumps(result))
    
    return result
```

#### 9.3.5.2.4 GPTCache Library

```bash
pip install gptcache
```

```python
from gptcache import Cache
from gptcache.manager.factory import manager_factory
from gptcache.processor.pre import get_prompt

cache = Cache()
data_manager = manager_factory("redis", redis_url="redis://localhost:6379")
cache.init(data_manager=data_manager)

# Decorator usage
@cache.data_processible(get_prompt)
def get_response(prompt):
    response = client.chat.completions.create(...)
    return response.choices[0].message.content
```

#### 9.3.5.2.5 Prompt Caching (Anthropic, OpenAI)

**Anthropic Prompt Caching:**
```python
# Cache the system prompt by adding cache_control
response = client.messages.create(
    model="claude-3-5-sonnet-20241022",
    max_tokens=1024,
    system=[
        {
            "type": "text",
            "text": "Long system prompt here..." * 100,
            "cache_control": {"type": "ephemeral"}
        }
    ],
    messages=[{"role": "user", "content": "Hello!"}]
)

# Check cache usage
print(response.usage)  # Shows cache_read_input_tokens, cache_creation_input_tokens
```

**OpenAI Prompt Caching:**
- Automatic for repeated prefixes
- Discounted pricing for cached tokens

#### 9.3.5.2.6 KV Cache in Inference

During inference, the KV cache stores attention keys and values for previously processed tokens.

**Benefits:**
- Avoids recomputing attention for previous tokens
- Critical for autoregressive generation
- Larger context = larger KV cache

**Optimization:**
- PagedAttention (vLLM)
- Sliding window attention (Mistral)
- Quantized KV cache

---

### 9.3.5.3 Model_Selection

#### 9.3.5.3.1 Use Smaller Models for Simple Tasks

**Task-Model Mapping:**
| Task | Recommended Model |
|------|-------------------|
| Classification | GPT-4o-mini, Haiku |
| Simple Q&A | GPT-4o-mini, Flash |
| Summarization | GPT-4o-mini |
| Complex reasoning | GPT-4o, Claude 3.5 Sonnet |
| Code generation | GPT-4o, Claude 3.5 Sonnet |
| Creative writing | GPT-4o |

#### 9.3.5.3.2 Cascade Pattern (Small → Large)

```python
def cascade_completion(prompt: str) -> str:
    # Try small model first
    try:
        response = client.chat.completions.create(
            model="gpt-4o-mini",
            messages=[{"role": "user", "content": prompt}],
            temperature=0
        )
        # Check confidence (heuristic)
        if is_confident(response):
            return response.choices[0].message.content
    except:
        pass
    
    # Fall back to large model
    response = client.chat.completions.create(
        model="gpt-4o",
        messages=[{"role": "user", "content": prompt}]
    )
    return response.choices[0].message.content
```

#### 9.3.5.3.3 Router Pattern (Classify → Route)

```python
def router_completion(prompt: str) -> str:
    # Classify the query
    classification = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[{
            "role": "system",
            "content": "Classify as: 'simple', 'complex', 'creative'"
        }, {
            "role": "user",
            "content": prompt
        }],
        temperature=0
    ).choices[0].message.content
    
    # Route to appropriate model
    if classification == "simple":
        model = "gpt-4o-mini"
    elif classification == "complex":
        model = "gpt-4o"
    else:
        model = "gpt-4o"  # or Claude for creative
    
    response = client.chat.completions.create(
        model=model,
        messages=[{"role": "user", "content": prompt}]
    )
    return response.choices[0].message.content
```

#### 9.3.5.3.4 Open Source vs Proprietary

| Factor | Open Source | Proprietary |
|--------|-------------|-------------|
| Cost (high volume) | Lower | Higher |
| Privacy | Full control | Data sent to API |
| Customization | Full | Limited |
| Maintenance | Required | None |
| Quality (frontier) | Slightly lower | Highest |
| Deployment | Complex | Simple |

---

### 9.3.5.4 Batch_API

#### 9.3.5.4.1 OpenAI Batch API

Process non-urgent requests at 50% discount with 24-hour turnaround.

#### 9.3.5.4.2 50% Cost Reduction

- Input tokens: 50% off
- Output tokens: 50% off

#### 9.3.5.4.3 24-hour Turnaround

Results available within 24 hours (often much faster).

#### 9.3.5.4.4 When to Use

- Bulk processing (embeddings, classifications)
- Non-real-time applications
- High-volume workloads
- Cost-sensitive batch jobs

**Example Use Cases:**
- Processing large document collections
- Batch embeddings for RAG
- Content classification at scale
- Data labeling assistance

```python
# Create batch file
batch_requests = []
for item in items:
    batch_requests.append({
        "custom_id": item["id"],
        "method": "POST",
        "url": "/v1/chat/completions",
        "body": {
            "model": "gpt-4o-mini",
            "messages": [{"role": "user", "content": item["prompt"]}]
        }
    })

# Write to JSONL
with open("batch.jsonl", "w") as f:
    for req in batch_requests:
        f.write(json.dumps(req) + "\n")

# Upload and create batch
batch_file = client.files.create(file=open("batch.jsonl"), purpose="batch")
batch = client.batches.create(
    input_file_id=batch_file.id,
    endpoint="/v1/chat/completions",
    completion_window="24h"
)

# Check status
batch = client.batches.retrieve(batch.id)
print(batch.status)  # validating, in_progress, completed, failed

# Retrieve results when complete
result_file = client.files.content(batch.output_file_id)
```