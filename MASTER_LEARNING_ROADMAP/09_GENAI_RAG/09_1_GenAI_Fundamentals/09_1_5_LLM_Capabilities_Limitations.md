# 9.1.5 LLM Capabilities & Limitations

Large Language Models exhibit emergent capabilities that make them highly general-purpose task solvers. However, they also possess fundamental architectural limitations that require external strategies (like Retrieval-Augmented Generation - RAG, and Agentic frameworks) to mitigate.

---

## 9.1.5.1 Capabilities of LLMs

These capabilities emerge at large parameter scales and extensive pre-training.

### 1. Text Generation & Summarization
*   **Text Generation**: Writing essays, drafts, email correspondence, creative writing, and dialogue.
*   **Summarization**: Condensing massive texts while retaining core concepts. Supports adjusting length, tone, and formatting constraints (e.g., bullet points vs narrative paragraphs).

### 2. Machine Translation
*   **Multilingual Translation**: Translating between high-resource and low-resource languages. Unlike dictionary lookup or rule-based translation, LLMs excel at capturing idiomatic context, cultural tone adjustments, and localized naming conventions.

### 3. Code Generation & Analysis
*   **Syntax Completion**: Generating code from natural language prompts.
*   **Refactoring & Debugging**: Identifying vulnerabilities, explaining stack traces, and converting code between languages (e.g., migrating Java code to Python).
*   **Logical Structuring**: Understanding code repositories as structured dependency graphs.

### 4. Reasoning & Chain-of-Thought (CoT)
By forcing the model to generate intermediate reasoning steps before arriving at a final answer, LLMs can solve complex multi-step reasoning problems that zero-shot prompts struggle with:
*   *Prompt*: *"Let's think step by step..."*
*   CoT activates logical pathways sequentially, converting one large reasoning jump into smaller next-token predictions.

### 5. Few-Shot In-Context Learning
LLMs can learn new behaviors or formatting instructions purely from a few examples provided in the prompt context, without updating their underlying neural weights:
*   **Zero-shot**: *"Translate 'apple' to French."*
*   **Few-shot**:
    *   *"Dog -> Chien"*
    *   *"Cat -> Chat"*
    *   *"Apple -> "* (Model completes with `Pasteque` / `Pomme` based on the demonstrated mapping pattern).

### 6. Tool Use & Function Calling
Modern models can format their outputs as structured commands (e.g., JSON schemas) to interface with external systems. 
*   The model evaluates a user prompt, recognizes it cannot solve it internally (e.g., *"What is the stock price of Apple right now?"*), and outputs a tool call:
    ```json
    {"tool": "get_stock_price", "args": {"ticker": "AAPL"}}
    ```
*   The application executes the code and returns the result, allowing the model to generate the final response.

### 7. Native Multimodality
Processing diverse input signals (text, images, audio, video) through unified token spaces, enabling cross-modal analysis (e.g., transcribing a handwritten equation from an image, executing it, and explaining the result in audio).

---

## 9.1.5.2 Limitations of LLMs

These limitations are structural and cannot be fully solved by scaling parameters alone.

| Limitation | Technical Root Cause | Mitigation Strategy |
| :--- | :--- | :--- |
| **Hallucination** | Maximum likelihood training encourages plausible-sounding token sequences over absolute factual correctness. | RAG (Context Grounding), LLM-as-a-Judge, temperature reduction, citation forcing. |
| **Knowledge Cutoff** | The model's parameters are frozen once training completes; it cannot learn new facts autonomously. | RAG, Web Search tools, fine-tuning on new data streams. |
| **No Real-Time Knowledge** | Lack of direct interface with live databases or external APIs. | Function calling, web scraper tools, live news API integrations. |
| **Context Window Limits** | Quadratic memory complexity of attention ($O(N^2)$) caps the maximum active sequence length. | Chunking, vector databases, sliding window attention, model routing. |
| **Math & Logic Errors** | Tokenizers break numbers into irregular subwords (e.g., `34892` -> `['34', '892']`), disrupting positional arithmetic. | Python REPL code interpreter tool integration. |
| **Bias & Fairness** | The model reflects cultural biases, toxicities, and imbalances present in the pre-training web data. | Safety guardrails (NeMo), RLHF, Constitutional AI alignment. |
| **Lack of Grounding** | Models deal in semantic associations rather than logical objects; they have no connection to physical reality. | grounding with fact-checked external knowledge bases (RAG). |
| **Cannot Access Private Data** | Enterprise documentation behind firewalls is absent from public pre-training corpora. | Enterprise RAG architectures with role-based access control. |
| **Determinism Issues** | Floating point rounding errors in parallel GPU clusters cause slight variance (even at temperature = 0). | System prompt hardening, structured outputs (JSON schema enforcement). |
| **High Cost at Scale** | Autoregressive generation computes queries against all active keys/values, causing high compute and memory requirements. | Small task-specific models (cascading), quantization, prompt caching. |

---

## 9.1.5.3 Emergent Capabilities vs. Limitations Trade-off

The chart below shows the trade-off between task complexity and reliability:

```
Task Reliability
  ▲
1.0 ┼──────────────────────────────────────────────────────────┐
    │  Simple Tasks (Translation, Summarization)               │
    │  ──► Very high reliability, minimal hallucinations.     │
    ├───────────────────────────────────────────┐              │
    │  Structured Output & Tool Use             │              │
    │  ──► Moderate reliability, requires schema│              │
    │      validation.                          │              │
    ├─────────────────────────────┐             │              │
    │  Multi-Step Reasoning (Math)│             │              │
    │  ──► High hallucination risk│             │              │
    │      needs CoT / Python run │             │              │
0.0 ┼─────────────────────────────┴─────────────┴──────────────┴
    └──────────────────────────────────────────────────────────► Task Complexity
```

As task complexity grows, the model's likelihood of failure (hallucination, boundary loss) increases, highlighting the need for robust system architectures like **Retrieval-Augmented Generation (RAG)** and **Agentic loops** to handle complex enterprise requirements.
