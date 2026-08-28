# 9.3.3 Anthropic Claude API Deep Dive

Anthropic's Claude 3 and 3.5 model families (Sonnet, Opus, and Haiku) utilize a 200,000-token context window. This guide details the integration endpoints, parameters, and python SDK structures using the official `anthropic` package.

---

## 9.3.3.1 Model Families & Capabilities

| Model | Context Window | Input Cost (per 1M tokens) | Output Cost (per 1M tokens) | Key Capabilities |
| :--- | :--- | :--- | :--- | :--- |
| **Claude 3.5 Sonnet** | 200,000 tokens | \$3.00 | \$15.00 | Industry-leading coding, analysis, and reasoning model. |
| **Claude 3.5 Haiku** | 200,000 tokens | \$0.25 | \$1.25 | Extremely fast, cost-efficient model for lightweight automation. |
| **Claude 3 Opus** | 200,000 tokens | \$15.00 | \$75.00 | Highly nuanced reasoning model (being updated to 3.5 version). |

---

## 9.3.3.2 Claude API Integration

The python library is `anthropic`. The primary endpoint is the Messages API (`messages.create()`).

### 1. Request Configuration Parameters
*   `model`: Target model identifier (e.g., `"claude-3-5-sonnet-20241022"`).
*   `max_tokens`: Required parameter. Sets the maximum limit for generation output.
*   `system`: Unlike OpenAI, the system prompt is passed as a top-level parameter rather than as a message role.
*   `messages`: Dialogue history, containing `role` (`"user"`, `"assistant"`) and `content` (text string or block list).

### 2. Python SDK Implementation

```python
import os
from anthropic import Anthropic, AsyncAnthropic

# Initialize Client
client = Anthropic(api_key=os.environ.get("ANTHROPIC_API_KEY"))

# 1. Standard Generation
message = client.messages.create(
    model="claude-3-5-sonnet-20241022",
    max_tokens=1000,
    temperature=0.0,
    system="You are an expert compiler engineer. Summarize outputs concisely.",
    messages=[
        {"role": "user", "content": "Explain what a SSA (Static Single Assignment) form does in compiler IR."}
    ]
)
print("Claude Response:\n", message.content[0].text)

# 2. Token Streaming
stream = client.messages.create(
    model="claude-3-5-sonnet-20241022",
    max_tokens=500,
    messages=[{"role": "user", "content": "Write a short story about an AI."}],
    stream=True
)
print("\nStreaming response: ", end="")
for event in stream:
    if event.type == "content_block_delta":
        print(event.delta.text, end="")
print()
```

---

## 9.3.3.3 Tool Use (Function Calling)

Claude supports tool execution. When a tool is triggered, the model outputs a `tool_use` content block, and the developer must return a `tool_result` block in a subsequent message.

```python
import os
from anthropic import Anthropic

client = Anthropic(api_key=os.environ.get("ANTHROPIC_API_KEY"))

# 1. Define tools schema
tools_schema = [
    {
        "name": "calculate_tax",
        "description": "Calculate income tax based on annual salary.",
        "input_schema": {
            "type": "object",
            "properties": {
                "salary": {"type": "number", "description": "The annual salary in USD"},
                "state": {"type": "string", "description": "US State code (e.g. CA, NY)"}
            },
            "required": ["salary", "state"]
        }
    }
]

# 2. Initial request to model
response = client.messages.create(
    model="claude-3-5-sonnet-20241022",
    max_tokens=1000,
    tools=tools_schema,
    messages=[
        {"role": "user", "content": "I live in NY and earn $120,000. How much tax do I owe?"}
    ]
)

# 3. Handle model response (Tool Call)
for block in response.content:
    if block.type == "tool_use":
        tool_id = block.id
        tool_name = block.name
        tool_input = block.input
        
        print(f"Model requested tool: {tool_name} with input: {tool_input}")
        
        # Local execution of the function
        result = "Estimated tax: $30,000" 
        
        # 4. Send tool result back to the model
        follow_up_response = client.messages.create(
            model="claude-3-5-sonnet-20241022",
            max_tokens=1000,
            tools=tools_schema,
            messages=[
                {"role": "user", "content": "I live in NY and earn $120,000. How much tax do I owe?"},
                {"role": "assistant", "content": response.content}, # Pass the tool_use block
                {
                    "role": "user",
                    "content": [
                        {
                            "type": "tool_result",
                            "tool_use_id": tool_id,
                            "content": result
                        }
                    ]
                }
            ]
        )
        print("Final Answer:\n", follow_up_response.content[0].text)
```

---

## 9.3.3.4 Extended Thinking (Reasoning Budget)

For complex programming and logical verification tasks, Claude 3.5 Sonnet supports **Extended Thinking**. By enabling this parameter, the model is allocated a token budget to output its internal chain of thought (reasoning path) before generating the final response.

```python
import os
from anthropic import Anthropic

client = Anthropic(api_key=os.environ.get("ANTHROPIC_API_KEY"))

response = client.messages.create(
    model="claude-3-5-sonnet-20241022",
    max_tokens=4000,
    # Configure the thinking budget
    thinking={
        "type": "enabled",
        "budget_tokens": 2048 # Allocate tokens for thinking
    },
    messages=[
        {"role": "user", "content": "Prove that there are infinitely many prime numbers using Euclid's theorem."}
    ]
)

# Parse response contents: separated into thinking and text blocks
for block in response.content:
    if block.type == "thinking":
        print("--- INTERNAL THINKING PATH ---")
        print(block.thinking)
    elif block.type == "text":
        print("\n--- FINAL OUTPUT ---")
        print(block.text)
```

*   **When to Use**: High-complexity tasks (e.g., verifying code implementations, solving multi-factor logic puzzles, debugging complex algorithms).
*   **Token Billing**: Thinking tokens are billed at the standard output token rate. Ensure `max_tokens` is configured high enough to fit both the `budget_tokens` and the final text output.
