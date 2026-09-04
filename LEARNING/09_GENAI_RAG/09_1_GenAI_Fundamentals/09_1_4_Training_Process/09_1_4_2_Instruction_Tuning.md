# 9.1.4.2 Instruction Tuning & Supervised Fine-Tuning (SFT)

A base pre-trained LLM is a next-token completion engine. If prompted with *"What is the capital of France?"*, it might complete it with *"What is the capital of Germany?"* because it has modeled lists of questions from the web. 

**Instruction Tuning** (or Supervised Fine-Tuning, SFT) is the process of aligning a base model to behave as a helpful assistant that follows instructions and engages in multi-turn conversations.

---

## 9.1.4.2.1 Why Instruction Tuning

Instruction tuning updates the model's parameters to transition it from a raw probability predictor to an interactive chat assistant. During SFT, the model learns:
1.  **Format Constraints**: How to parse system prompts, user questions, and structure answers.
2.  **Conversational Turn-Taking**: Recognizing when to stop generating (generating the End-of-Turn token) to let the user reply.
3.  **Behavioral Style**: Adopting a polite, helpful, and objective tone.

---

## 9.1.4.2.2 Instruction Dataset Formats

Instruction data consists of target prompt-response sequences. The dataset is formatted to reflect instruction-following behavior:

*   **Single-Turn Instruction**:
    ```json
    {
      "instruction": "Explain quantum computing in simple terms.",
      "response": "Quantum computing is like having a computer that can think about many possibilities at once, instead of one by one..."
    }
    ```
*   **Multi-Turn Dialogue**:
    ```json
    {
      "messages": [
        {"role": "system", "content": "You are a helpful programming assistant."},
        {"role": "user", "content": "How do I reverse a list in Python?"},
        {"role": "assistant", "content": "You can use the `.reverse()` method or slicing: `my_list[::-1]`."},
        {"role": "user", "content": "What is the difference between them?"}
      ]
    }
    ```

---

## 9.1.4.2.3 Dataset Sources

SFT relies on curated instruction datasets:

*   **Alpaca (Meta/Stanford, 2023)**: 52,000 instruction-following samples generated synthetically using OpenAI's `text-davinci-003` via Self-Instruct.
*   **Dolly (Databricks, 2023)**: 15,000 high-quality, human-generated instruction samples covering brainstorming, classification, Q&A, and summarization.
*   **Open-Orca**: Millions of augmented instruction-response pairs designed to replicate the reasoning processes of larger models (GPT-4) on smaller open models.
*   **ShareGPT**: Publicly shared conversations between users and ChatGPT, capturing natural multi-turn conversational structures.

---

## 9.1.4.2.4 Dataset Quality & LIMA Insights

The **LIMA** (Less Is More for Alignment) paper by Zhou et al. (2023) demonstrated a fundamental alignment principle:

> **The Alignment Hypothesis**: A model's knowledge and capabilities are learned almost entirely during pre-training, while alignment teaches it which sub-distribution of formats to output. 

LIMA showed that fine-tuning a 65B parameter base model on just **1,000 meticulously curated, high-quality instruction-response pairs** yielded performance competitive with models trained on 50,000+ synthetic samples. 
*   **Takeaway**: Dataset quality and stylistic diversity are significantly more important than raw volume during the SFT phase.

---

## 9.1.4.2.5 Chat Template Formatting

To separate user input from system instructions and assistant responses, we wrap dialogue turns in special control tokens. These formats are compiled at runtime using **Jinja2 templates**.

### 1. ChatML (Chat Markup Language)
Developed by OpenAI, ChatML wraps roles using `<|im_start|>` and `<|im_end|>` boundaries:
```
<|im_start|>system
You are a helpful assistant.<|im_end|>
<|im_start|>user
What is 2+2?<|im_end|>
<|im_start|>assistant
4<|im_end|>
```

### 2. LLaMA-3 Chat Template
LLaMA-3 uses custom special tokens:
```
<|begin_of_text|><|start_header_id|>system<|end_header_id|>

You are a helpful assistant.<|eot_id|><|start_header_id|>user<|end_header_id|>

What is 2+2?<|eot_id|><|start_header_id|>assistant<|end_header_id|>

4<|eot_id|>
```

---

## 9.1.4.2.6 The SFT Training Process

During SFT, the prompt and response are concatenated into a single sequence for training. However, computing loss on the prompt tokens is counterproductive because it forces the model to memorize user questions.

### Loss Masking
To prevent the model from updating its weights to predict the prompt, we apply **loss masking**. The cross-entropy loss is calculated *only* on the assistant's response tokens.

```
Token Sequence: [ <bos>, "What", "is", "2+2?", "<sep>", "4", "<eos>" ]
Labels:         [ -100,  -100,  -100,  -100,   -100,  "4", "<eos>" ]
                                                      ▲      ▲
                                                Compute Loss Only Here
```

In PyTorch, setting labels to `-100` instructs the cross-entropy function (`nn.CrossEntropyLoss(ignore_index=-100)`) to ignore those positions during gradient calculation:

$$\mathcal{L}_{SFT} = -\sum_{i \in \text{assistant tokens}} \log P(t_i \mid t_{<i})$$

---

## 9.1.4.2.7 Hyperparameters for SFT

SFT is highly sensitive to overfitting since the model is learning format rather than facts. 
*   **Learning Rate**: Significantly lower than pre-training. Typically $1 \times 10^{-5}$ to $2 \times 10^{-5}$ for full fine-tuning, or $1 \times 10^{-4}$ to $2 \times 10^{-4}$ for LoRA (Low-Rank Adaptation).
*   **Epochs**: Typically limited to **1 to 3 epochs**. Training beyond 3 epochs causes model outputs to degrade into repetitive phrases, and reduces the model's factual recall capability (catastrophic forgetting).
*   **Batch Size**: 32 to 128 sequences.
