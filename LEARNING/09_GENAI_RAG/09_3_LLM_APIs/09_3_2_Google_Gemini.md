# 9.3.2 Google Gemini API Deep Dive

Google's Gemini model family (1.5 Pro and 1.5 Flash) features native multimodality and context window limits up to 2 million tokens. This guide details the integration endpoints, parameters, and python SDK structures using the official `google-generativeai` package.

---

## 9.3.2.1 Model Families & Capabilities

| Model | Context Window | Input Cost (per 1M tokens) | Output Cost (per 1M tokens) | Key Capabilities |
| :--- | :--- | :--- | :--- | :--- |
| **Gemini 1.5 Pro** | 2,000,000 tokens | \$1.25 | \$5.00 | Massive context window. Natively multimodal across text, audio, video, and code. |
| **Gemini 1.5 Flash** | 1,000,000 tokens | \$0.075 | \$0.30 | High speed, lightweight model optimized for low-latency tasks. |

---

## 9.3.2.2 Gemini API SDK Integration

The python library is `google-generativeai`. It uses key-based authentication.

### 1. Basic Content Generation, Streaming, and Configuration

```python
import os
import google.generativeai as genai

# Configure client with API Key
genai.configure(api_key=os.environ.get("GEMINI_API_KEY"))

# Create generation config parameters
config = genai.types.GenerationConfig(
    temperature=0.2,
    top_p=0.9,
    max_output_tokens=500
)

# Initialize GenerativeModel
model = genai.GenerativeModel(
    model_name="gemini-1.5-flash",
    generation_config=config,
    system_instruction="You are a senior hardware engineer. Keep explanations brief."
)

# 1. Standard Generation
response = model.generate_content("Explain the difference between FPGA and ASIC.")
print("Gemini Response:\n", response.text)

# 2. Token Streaming
print("\nStreaming response: ", end="")
stream_response = model.generate_content("Describe quantum tunneling.", stream=True)
for chunk in stream_response:
    print(chunk.text, end="")
print()
```

### 2. Multi-turn Conversational Sessions

Gemini supports stateful chat sessions locally using the `start_chat` helper, which automatically manages the dialogue turn history.

```python
# Start an active chat session
chat = model.start_chat(history=[])

# Send consecutive messages
response1 = chat.send_message("What is the main advantage of Rust over C++?")
print("Turn 1:", response1.text)

response2 = chat.send_message("Does it have garbage collection?")
print("Turn 2:", response2.text) # Model retains memory of the Rust context
```

### 3. Modifying Safety Settings
Gemini enforces strict filters. You can configure these thresholds in the generation request:

```python
from google.generativeai.types import HarmCategory, HarmBlockThreshold

safety = {
    HarmCategory.HARM_CATEGORY_HARASSMENT: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
    HarmCategory.HARM_CATEGORY_HATE_SPEECH: HarmBlockThreshold.BLOCK_LOW_AND_ABOVE,
    HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT: HarmBlockThreshold.BLOCK_NONE
}

model_with_safety = genai.GenerativeModel(
    model_name="gemini-1.5-flash",
    safety_settings=safety
)
```

---

## 9.3.2.3 Function Calling

Functions can be declared and passed as tools to the model.

```python
def get_current_temperature(location: str) -> str:
    """Check the temperature of a given city location."""
    # Local implementation
    if "Paris" in location:
        return "15°C"
    return "22°C"

# Initialize model passing function directly as a tool
model_with_tools = genai.GenerativeModel(
    model_name="gemini-1.5-flash",
    tools=[get_current_temperature]
)

response = model_with_tools.generate_content("Is it cold in Paris right now?")

# Parse function call from response
function_call = response.candidates[0].content.parts[0].function_call
if function_call:
    print("Function to Call:", function_call.name)
    print("Arguments:", function_call.args)
```

---

## 9.3.2.4 Grounding with Google Search

Gemini supports real-time grounding, allowing the model to query Google Search to answer queries with live information.

```python
# Initialize model with built-in search grounding tool
model_grounded = genai.GenerativeModel(
    model_name="gemini-1.5-flash",
    tools=[{"google_search": {}}] # Google Search tool configuration
)

response = model_grounded.generate_content("What were the latest announcements from Google I/O?")

# Access grounding metadata and sources
metadata = response.candidates[0].grounding_metadata
print("Grounded text:\n", response.text)
if metadata.web_search_queries:
    print("Search Queries executed:", metadata.web_search_queries)
```

---

## 9.3.2.5 Multimodal Capabilities

Gemini is natively trained to process image and video binaries alongside text.

```python
import PIL.Image

# Load local image using PIL
img = PIL.Image.open("circuit_board.png")

model_multimodal = genai.GenerativeModel("gemini-1.5-flash")

# Pass image binary and prompt in list
response = model_multimodal.generate_content([
    "Identify if there are any faulty resistors visible on this circuit board.",
    img
])
print(response.text)
```

---

## 9.3.2.6 Vertex AI vs. Google AI Studio (Vertex AI SDK)

*   **Google AI Studio**: Targeted at developers, startups, and rapid prototyping. Uses the `google-generativeai` package and API keys.
*   **Vertex AI**: Targeted at enterprise workloads. Uses the `google-cloud-aiplatform` package, enforces enterprise-grade security and compliance (IAM permissions, VPC containment), and guarantees data privacy (user data is never used to train Google foundation models).

### Vertex AI SDK Initialization Pattern

```python
from vertexai.generative_models import GenerativeModel
import vertexai

# Initialize Vertex AI Context
vertexai.init(project="my-gcp-project-id", location="us-central1")

# Load model via Vertex AI
vertex_model = GenerativeModel("gemini-1.5-flash-001")
response = vertex_model.generate_content("Hello from enterprise cloud!")
```
