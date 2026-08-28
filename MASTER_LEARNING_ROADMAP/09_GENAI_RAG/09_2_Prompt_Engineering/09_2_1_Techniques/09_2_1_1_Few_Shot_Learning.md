# 9.2.1.1 Zero-Shot, One-Shot, & Few-Shot Learning

In-Context Learning (ICL) is the ability of Large Language Models to perform new tasks without updating their weights, using only natural language prompt demonstrations. The density of examples provided determines whether the configuration is Zero-Shot, One-Shot, or Few-Shot.

---

## 9.2.1.1.1 Zero-Shot Prompting

Zero-Shot prompting feeds the model a direct instruction without any example demonstrations of the expected task.

```
┌────────────────────────────────────────────────────────┐
│                        Prompt                          │
│ Classify the sentiment of the text into Positive,      │
│ Neutral, or Negative.                                  │
│ Text: "The new UI is quite laggy."                     │
│ Sentiment:                                             │
└──────────────────────────┬─────────────────────────────┘
                           │ (Forward Pass)
                           ▼
┌────────────────────────────────────────────────────────┐
│                      Completion                        │
│ Negative                                               │
└────────────────────────────────────────────────────────┘
```

*   **Mechanism**: The model relies entirely on the probability distributions and conceptual associations learned during its pre-training phase.
*   **When It Works**: 
    *   Standard, common tasks (e.g., translation, basic summarization, simple sentiment classification).
    *   Instructions that can be clearly communicated via direct directives.
    *   When utilizing highly capable foundation models (like GPT-4o or Claude 3.5 Sonnet).
*   **When It Fails**:
    *   Complex, niche classification schemas (e.g., categorizing customer support tickets into 50 proprietary company codes).
    *   Strict formatting constraints (e.g., requiring output to be a exact JSON dictionary without extra text).
    *   Tasks involving non-trivial logical jumps or custom reasoning rules.

---

## 9.2.1.1.2 One-Shot Prompting

One-Shot prompting provides the model with exactly **one example** showing the input format and the expected output format before presenting the target query.

```
┌────────────────────────────────────────────────────────┐
│                        Prompt                          │
│ Extract the main entities (Names, Locations) from text.│
│                                                        │
│ Text: "Elon Musk visited the Tesla gigafactory in      │
│        Berlin last Monday."                            │
│ Entities: {"Names": ["Elon Musk"],                     │
│            "Locations": ["Berlin"]}                    │
│                                                        │
│ Text: "Sundar Pichai was seen at the Google headquarters│
│        in Mountain View."                              │
│ Entities:                                              │
└──────────────────────────┬─────────────────────────────┘
                           │
                           ▼
┌────────────────────────────────────────────────────────┐
│                      Completion                        │
│ {"Names": ["Sundar Pichai"],                           │
│  "Locations": ["Mountain View"]}                       │
└────────────────────────────────────────────────────────┘
```

*   **Mechanism**: The single demonstration provides a formatting template, helping the model align its token generation structure (such as JSON syntax) with the prompt's layout.
*   **When to Use Over Zero-Shot**:
    *   When the output format is structured or non-standard (e.g., custom code formatting, specific JSON schemas).
    *   When explaining a styling constraint is easier through demonstration than writing explicit rules.

---

## 9.2.1.1.3 Few-Shot Prompting

Few-Shot prompting provides a small set of demonstration examples (typically **3 to 5 samples**) before the target query.

### When to Use
*   When the target task has high variance or subtle rules that are hard to describe in a direct system instruction.
*   For classification tasks with edge cases (e.g., distinguishing between sarcastic and non-sarcastic customer reviews).
*   When using smaller models (e.g., 7B or 8B parameter models) that require guidance to align with task boundaries.

### Example Selection Strategies
Providing poor examples degrades performance. Two primary strategies exist for selecting high-quality examples:

1.  **Diverse Sampling**: Selecting examples that cover different sub-aspects of the task, ensuring the model does not narrow its attention to a single feature.
2.  **Semantic Similarity (Semantic Few-Shot)**: For a query $Q$, use an embedding model to compute similarity against a bank of historical labeled examples:
    $$\text{similarity} = \cos(E(Q), E(X_i))$$
    Retrieve and present the top-$k$ most similar historical examples as the few-shot demonstrations in the prompt. This provides the model with in-context examples that match the exact semantic context of the active query.

### Example Ordering & Biases
LLMs are highly sensitive to the order in which few-shot examples are presented. This manifests as two primary biases:

1.  **Recency Bias (Position Bias)**: The model is highly prone to copying the label or format of the **last example** shown in the prompt. 
2.  **Majority Label Bias**: If 4 out of 5 examples shown are classified as "Positive", the model is heavily biased to output "Positive" for the query, regardless of the true context.
*   *Mitigation*: Ensure labels are balanced in the demonstrations, and randomize example order across iterations or place the most semantically relevant examples closest to the final query.

### Token Cost vs. Performance
Every example added to a few-shot prompt increases the total input token count. 

$$\text{Total Tokens} = \text{System Prompt} + \sum_{i=1}^{k} \text{Tokens}(Example_i) + \text{Query}$$

*   Because attention compute scales quadratically $O(N^2)$ with context window length, adding too many examples:
    1.  Increases API compute costs significantly.
    2.  Increases inference latency (time-to-first-token).
    3.  Can degrade performance if the model suffers from the "lost in the middle" phenomenon (forgetting information placed in the middle of long contexts).
*   *Rule of Thumb*: 3 to 5 examples represent the optimal Pareto frontier for balancing formatting precision against token efficiency.
