# 9.1.2.4 Model Size & Capability Comparison

When selecting or deploying a Large Language Model (LLM), understanding the trade-offs between parameter counts, context window sizes, training data, compute cost, and downstream task performance is crucial. This guide provides a detailed comparative breakdown across popular open-weights and proprietary models.

---

## 9.1.2.4.1 Parameter Counts & Architectures

Parameter counts directly correlate with a model's capacity to store factual knowledge and perform complex reasoning. Modern architectures use dense parameters or sparse MoE (Mixture of Experts) configurations:

| Model | Parameter Count (Total) | Active Parameters (Per Token) | Architecture Type | Key Features |
| :--- | :--- | :--- | :--- | :--- |
| **Mistral 7B** | 7.3B | 7.3B | Dense Decoder | SWA, GQA, Rolling Cache |
| **LLaMA-3 8B** | 8.03B | 8.03B | Dense Decoder | GQA, 128k Vocab, RoPE |
| **LLaMA-2 13B** | 13.0B | 13.0B | Dense Decoder | Standard MHA, 4k Context |
| **LLaMA-2 70B** | 68.9B | 68.9B | Dense Decoder | GQA, 4k Context |
| **LLaMA-3 70B** | 70.6B | 70.6B | Dense Decoder | GQA, 128k Vocab, 8k Context |
| **Mixtral 8x7B** | 46.7B | 12.9B | Sparse MoE | 8 Experts, 2 Active per token |
| **Mixtral 8x22B** | 141B | 39B | Sparse MoE | 8 Experts, 2 Active per token |

---

## 9.1.2.4.2 Context Window Sizes

The context window limits the total amount of text (prompt + completion) the model can process in a single forward pass.

| Model Family | Base Context Window | Maximum Extrapolated Context | Extrapolation Method |
| :--- | :--- | :--- | :--- |
| **LLaMA-2** | 4,096 tokens | 4,096 tokens | N/A |
| **Mistral 7B** | 8,192 tokens | 32,768 tokens | Sliding Window Attention (SWA) |
| **LLaMA-3** | 8,192 tokens | 131,072 tokens (LLaMA-3.1) | RoPE alpha-scaling / YaRN |
| **Mixtral 8x7B** | 32,768 tokens | 32,768 tokens | RoPE scaling |
| **Claude 3.5 Sonnet** | 200,000 tokens | 200,000 tokens | Proprietary |
| **GPT-4o** | 128,000 tokens | 128,000 tokens | Proprietary |
| **Gemini 1.5 Pro** | 1,000,000 tokens | 2,000,000 tokens | Multi-needle architecture / Ring Attention |

---

## 9.1.2.4.3 Training Dataset Sizes

Models are trained on vast corpora of tokenized data. The volume of pre-training tokens determines how well-grounded the model is.

*   **LLaMA-1 7B / 13B**: Trained on **1.0 Trillion** tokens.
*   **LLaMA-1 33B / 65B**: Trained on **1.4 Trillion** tokens.
*   **LLaMA-2 (All sizes)**: Trained on **2.0 Trillion** tokens.
*   **Mistral 7B**: Trained on **3.0 Trillion** tokens.
*   **LLaMA-3 (8B / 70B)**: Trained on **15.0 Trillion** tokens (a massive 7.5x increase in data scaling compared to LLaMA-2).

---

## 9.1.2.4.4 Training Compute Sizing

Training these models requires massive GPU clusters and months of runtime. The standard metric is GPU-hours (typically using NVIDIA A100 or H100 GPUs).

*   **LLaMA-2 7B**: ~184,320 A100 GPU-hours.
*   **LLaMA-2 70B**: ~1,720,320 A100 GPU-hours.
*   **LLaMA-3 8B**: ~1,300,000 H100 GPU-hours equivalent.
*   **LLaMA-3 70B**: ~6,400,000 H100 GPU-hours equivalent.
*   **LLaMA-3 405B**: ~30,800,000 H100 GPU-hours equivalent.

---

## 9.1.2.4.5 Standard Benchmark Comparison

Benchmarks measure capabilities across reasoning, math, coding, and general knowledge:
*   **MMLU** (Massive Multitask Language Understanding) - General knowledge.
*   **GSM8K** (Grade School Math 8k) - Multi-step math reasoning.
*   **HumanEval** - Python programming task pass rate.
*   **GPQA** (Graduate-Level Google-Proof Q&A) - Expert-level reasoning.

| Benchmark | LLaMA-2 7B | LLaMA-3 8B | LLaMA-2 70B | LLaMA-3 70B | Mixtral 8x7B | GPT-4o | Claude 3.5 Sonnet |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **MMLU** | 54.3% | 68.4% | 68.9% | 82.0% | 70.6% | 88.7% | **88.7%** |
| **GSM8K** | 14.6% | 79.6% | 56.8% | 93.0% | 58.4% | **96.0%** | 96.4% |
| **HumanEval**| 12.8% | 62.2% | 29.9% | 84.1% | 40.2% | 90.2% | **92.0%** |
| **GPQA** | N/A | 34.2% | N/A | 46.7% | N/A | 53.6% | **59.4%** |

---

## 9.1.2.4.6 Local Hosting Cost & VRAM Calculations

When running open-weights models locally or in a private cloud, GPU memory (VRAM) is the primary constraint. 

### Weight Memory Formula
To calculate the memory required to load model weights:

$$\text{Weight Size (GB)} = \frac{N_{\text{parameters}} \times b_{\text{precision}}}{8 \times 10^9}$$

Where $b_{\text{precision}}$ is the number of bits per parameter:
*   **FP16 / BF16**: 16 bits (2 bytes) per parameter.
*   **INT8 Quantized**: 8 bits (1 byte) per parameter.
*   **INT4 Quantized (GGUF/AWQ)**: 4 bits (0.5 bytes) per parameter.

### KV Cache Memory Formula (Per Sequence)
For active inference, you must also reserve VRAM for the KV cache:

$$\text{KV Cache Size (GB)} = \frac{2 \times N_{\text{layers}} \times d_{\text{model}} \times n_{\text{ctx}} \times b_{\text{precision}} \times (h_{KV} / h_Q)}{8 \times 10^9}$$

*   For a standard dense model with $32$ layers, hidden dimension of $4096$, context of $8192$, and using FP16 (2 bytes):
    $$\text{KV Cache} \approx \frac{2 \times 32 \times 4096 \times 8192 \times 16}{8 \times 10^9 \times 8} \approx 2.14 \text{ GB of VRAM per concurrent user stream}$$

### VRAM Requirements Cheat Sheet
The table below specifies the absolute minimum VRAM required to load model weights (excluding the KV Cache and system overhead):

| Model Size | FP16 / BF16 (16-bit) | INT8 (8-bit) | INT4 (4-bit) | Recommended GPU Hardware (Single GPU) |
| :--- | :--- | :--- | :--- | :--- |
| **7B / 8B** | ~16 GB VRAM | ~9 GB VRAM | ~6 GB VRAM | RTX 3090/4090 (24GB) or RTX 4070 Ti (12GB/16GB) |
| **13B** | ~28 GB VRAM | ~15 GB VRAM | ~9 GB VRAM | RTX 3090/4090 (24GB) or Mac Studio M3 |
| **Mixtral 8x7B**| ~92 GB VRAM | ~48 GB VRAM | ~26 GB VRAM | RTX 3090/4090 x2 or RTX A6000 (48GB) |
| **70B** | ~140 GB VRAM | ~78 GB VRAM | ~42 GB VRAM | Mac Studio (128GB Unified) or A100/H100 (80GB) x2 |
| **141B (8x22B)**| ~282 GB VRAM | ~150 GB VRAM | ~85 GB VRAM | A100 (80GB) x4 or Mac Studio (192GB Unified) |
