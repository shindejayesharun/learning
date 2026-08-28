# 9.1.4.1 Pre-training

Pre-training is the initial phase of LLM development where a model learns the statistical properties of human language, code, and logic. A randomly initialized neural network is trained on massive amounts of raw, unlabeled text in a self-supervised manner to predict the next token in a sequence.

---

## 9.1.4.1.1 Training Objective: Causal Language Modeling

The standard objective function for pre-training a decoder-only LLM is **Causal Language Modeling (CLM)**, which is formulated as minimizing the multi-class cross-entropy loss over a sequence of tokens.

Given a training corpus of sequences $U = \{u_1, u_2, \dots, u_N\}$, the model minimizes the negative log-likelihood:

$$\mathcal{L}(U) = -\sum_{i=1}^{N} \log P(u_i \mid u_{1}, u_{2}, \dots, u_{i-1}; \Theta)$$

Where:
*   $u_i$ is the target token at position $i$.
*   $u_{1}, \dots, u_{i-1}$ is the history context.
*   $\Theta$ represents the model parameters.
*   The probability $P(u_i \mid \cdot)$ is computed by passing the hidden state $\mathbf{h}_{i-1}$ of the previous token through the vocabulary projection layer and applying softmax:
    $$P(u_i = v \mid u_{<i}) = \frac{e^{\mathbf{h}_{i-1}^T \mathbf{w}_v}}{\sum_{j=1}^{V} e^{\mathbf{h}_{i-1}^T \mathbf{w}_j}}$$

This is a self-supervised task because the label for position $i$ is simply the next token in the sequence itself.

---

## 9.1.4.1.2 Training Data Sources

Pre-training datasets are composed of trillions of tokens aggregated from diverse digital sources:

*   **Web Crawls (e.g., Common Crawl)**: Massive, noisy extracts of the public internet containing web pages, blog posts, forum threads, and news articles.
*   **Curated Web Content (e.g., C4, RefinedWeb)**: Filtered versions of Common Crawl with adult content, machine-generated text, and boilerplate text removed.
*   **Books (e.g., Project Gutenberg)**: High-quality, long-form narrative text that helps the model learn long-range context dependencies and narrative structure.
*   **Wikipedia**: High-factuality, encyclopedic content providing structural knowledge.
*   **Scientific Literature (e.g., arXiv, PubMed)**: Professional articles that develop mathematical, logical, and domain-specific reasoning capabilities.
*   **Source Code (e.g., GitHub, StackOverflow)**: Programming languages, comments, and Q&A threads. Code training significantly improves logical reasoning and structured problem-solving skills in LLMs, even for non-code prompts.

---

## 9.1.4.1.3 Data Cleaning and Filtering

Raw web data is highly polluted. Modern pipelines use strict data cleaning steps to prepare the text for tokenization:

1.  **Text Extraction**: Strip HTML tags, navigation bars, ads, boilerplate text, and metadata.
2.  **Language Identification**: Run fast text classification models (e.g., FastText) to categorize documents by language and discard low-confidence classifications.
3.  **Heuristic Quality Filters**:
    *   Exclude documents with too few or too many words.
    *   Discard pages with an abnormally high density of punctuation, numbers, or repetitive characters (which indicate spam or machine errors).
    *   Apply "word list" filters to remove offensive, toxic, or adult content.
4.  **Toxicity & PII Removal**: Scrub personally identifiable information (PII) like phone numbers, emails, and credit cards.

---

## 9.1.4.1.4 Data Deduplication

Web text contains significant duplicate content (syndicated news, copy-paste blogs, boilerplate footers), which leads to memorization and training inefficiencies.

*   **Document-Level Deduplication**: Uses hashing algorithms like **MinHash** and Locality-Sensitive Hashing (**LSH**) to compute Jaccard similarity between document sets:
    $$J(A, B) = \frac{|A \cap B|}{|A \cup B|}$$
    If $J(A, B) > 0.8$, one of the documents is discarded.
*   **Line-Level/Paragraph-Level Deduplication**: Removes repeating boilerplate phrases (e.g., *"Click here to read more..."*).

---

## 9.1.4.1.5 Data Mixing Ratios

The balance of data sources (the **data mix**) is one of the most critical decisions during pre-training. An unoptimized mix leads to degradation (e.g., too much web content degrades coding; too much code degrades language naturalness).

A typical pre-training mixing ratio (e.g., similar to LLaMA-2) might look like:

```
                  ┌──────────────────────────────────────────────┐
                  │          LLM Data Mix Distribution           │
                  └──────────────────────┬───────────────────────┘
                                         │
     ┌──────────────┬──────────────┬─────┴──────┬──────────────┬──────────────┐
     ▼              ▼              ▼            ▼              ▼              ▼
┌───────────┐  ┌───────────┐  ┌──────────┐ ┌───────────┐  ┌───────────┐  ┌───────────┐
│Web Crawls │  │   Code    │  │  Books   │ │ Wikipedia │  │Academic   │  │  Others   │
│   (67%)   │  │   (12%)   │  │  (10%)   │ │   (4%)    │  │  (4.5%)   │  │  (2.5%)   │
└───────────┘  └───────────┘  └──────────┘ └───────────┘  └───────────┘  └───────────┘
```

During training, datasets are sampled using weighted probabilities based on these ratios.

---

## 9.1.4.1.6 Training Infrastructure

Training models with billions of parameters requires massive computational clusters:
*   **Accelerators**: Nvidia A100/H100/H200 GPUs or Google TPU v4/v5e.
*   **High-Speed Interconnect**: Node-to-node communication speed is the primary bottleneck. Clusters use NVIDIA InfiniBand (up to 400Gb/s per GPU link) or Ultra Ethernet, utilizing custom network topologies (Fat-Tree) to minimize latency during weight synchronization.

---

## 9.1.4.1.7 Distributed Training (FSDP & DeepSpeed ZeRO)

A 70B parameter model in FP16 requires 140 GB of VRAM just to hold the weights. Optimizers (like AdamW) require another 4 bytes per parameter (moments), and gradients require 2 bytes. The total memory needed exceeds the capacity of any single GPU (80GB). Therefore, training must be distributed.

```
ZeRO-1: Split Optimizer States across GPUs
ZeRO-2: Split Optimizer States + Gradients across GPUs
ZeRO-3 (FSDP): Split Optimizer States + Gradients + Model Parameters across GPUs

[ GPU 1 ] ── Holds Part 1 of (Parameters + Gradients + Optimizer States)
[ GPU 2 ] ── Holds Part 2 of (Parameters + Gradients + Optimizer States)
[ GPU 3 ] ── Holds Part 3 of (Parameters + Gradients + Optimizer States)
[ GPU 4 ] ── Holds Part 4 of (Parameters + Gradients + Optimizer States)
    ▲
    └─► Synchronize via All-Gather communication during forward/backward passes
```

### DeepSpeed ZeRO (Zero Redundancy Optimizer)
*   **ZeRO-Stage 1**: Partitions the AdamW optimizer states across parallel GPUs.
*   **ZeRO-Stage 2**: Partitions both optimizer states and gradients.
*   **ZeRO-Stage 3 (Fully Sharded Data Parallel - FSDP)**: Partitions optimizer states, gradients, and model weights. During the forward pass, a GPU gathers parameters from other nodes using high-speed collective communication (`All-Gather`), performs computation, and immediately discards parameters it does not own. This reduces memory overhead to $1/N$ (where $N$ is the number of GPUs), enabling training of arbitrarily large models.

### 9.1.4.1.7.1 Detailed Communication Primitives in FSDP & ZeRO-3

To coordinate parameters across partitioned GPUs, FSDP and ZeRO-3 rely on three core collective communication primitives: **All-Gather**, **Reduce-Scatter**, and **All-Reduce**.

#### 1. All-Gather
During the forward and backward passes of ZeRO-3, each GPU only holds a shard of the layer weights. Before computing the layer activation, the GPUs must rebuild the full weight matrix.
*   **Mechanism**: Every GPU broadcasts its local shard to all other GPUs in the communication group.
*   **Result**: Every GPU ends up with a copy of the complete tensor.

```
Initial State (Sharded):
GPU 0: [ A ]   GPU 1: [ B ]   GPU 2: [ C ]   GPU 3: [ D ]

After All-Gather:
GPU 0: [ A, B, C, D ]
GPU 1: [ A, B, C, D ]
GPU 2: [ A, B, C, D ]
GPU 3: [ A, B, C, D ]
```

#### 2. Reduce-Scatter
After the backward pass, each GPU computes gradients for the full layer weights. However, since the weights are sharded, the gradients must also be sharded and averaged across the GPUs.
*   **Mechanism**: The full gradient matrices are summed across the GPUs (Reduction), and the resulting averaged gradient is split (Scattered) so that each GPU only retains the segment corresponding to its parameter ownership.
*   **Result**: Each GPU ends up with its respective shard of the averaged gradients, avoiding the memory overhead of storing full gradients on all GPUs.

```
Initial State (Full Gradients):
GPU 0: [ G0, G1, G2, G3 ]
GPU 1: [ G0, G1, G2, G3 ]
GPU 2: [ G0, G1, G2, G3 ]
GPU 3: [ G0, G1, G2, G3 ]

After Reduce-Scatter (Summed & Partitioned):
GPU 0: [ sum(G0) ]
GPU 1: [ sum(G1) ]
GPU 2: [ sum(G2) ]
GPU 3: [ sum(G3) ]
```

#### 3. All-Reduce
In standard Data Parallel training (without parameter sharding), all GPUs need the fully synchronized gradients of the entire model to update their local copies.
*   **Mechanism**: An All-Reduce operation performs a summation across all nodes and distributes the final sum to everyone. It is mathematically equivalent to running a **Reduce-Scatter** followed by an **All-Gather**.
*   **Result**: Every GPU obtains the fully summed and averaged gradient tensor.

```
Initial State:
GPU 0: [ A0 ]   GPU 1: [ A1 ]   GPU 2: [ A2 ]   GPU 3: [ A3 ]

After All-Reduce:
GPU 0: [ sum(A) ]   GPU 1: [ sum(A) ]   GPU 2: [ sum(A) ]   GPU 3: [ sum(A) ]
```

By scheduling **All-Gather** operations on a layer-by-layer basis just-in-time during the forward pass, and immediate **Reduce-Scatter** operations on gradients during the backward pass, FSDP maintains a constant peak memory usage that scales down linearly with the size of the cluster.

---

## 9.1.4.1.8 Training Duration & Hyperparameters

Pre-training is characterized by specific optimization configurations:
*   **Optimizer**: AdamW with $\beta_1 = 0.9$, $\beta_2 = 0.95$.
*   **Weight Decay**: Typically $0.1$.
*   **Precision**: Mixed precision (BF16 or FP16) to conserve bandwidth.
*   **Learning Rate Schedule**: Cosine learning rate decay with a linear warmup phase.

```
Learning Rate
  ▲
  │     / \
  │    /   \
  │   /     \
  │  /       \
  │ /         \
  │/           \__________________
  └───────────────────────────────► Training Steps
    ◄─Warmup──► ◄──────Decay──────►
```

*   **Warmup**: Linearly increase learning rate over the first 1-5% of training steps to prevent gradient explosion.
*   **Cosine Decay**: Gradually decay learning rate to 10% of its peak value.

---

## 9.1.4.1.9 Training Cost Estimation

To estimate the dollar cost of training a model:

1.  Calculate total training FLOPs:
    $$\text{FLOPs} = 6 \times N_{\text{params}} \times D_{\text{tokens}}$$
2.  Calculate GPU hours based on GPU Floating Point Efficiency (typically ~35-40% of peak theoretical performance due to network communication overhead):
    $$\text{GPU Hours} = \frac{\text{FLOPs}}{\text{Peak FP16 FLOPs/s} \times \text{Efficiency} \times 3600}$$
3.  For a 70B model trained on 2 Trillion tokens using H100 GPUs (Peak theoretical FP16 tensor performance = 989 TFLOPs/s):
    $$\text{FLOPs} = 6 \times (70 \times 10^9) \times (2 \times 10^{12}) = 8.4 \times 10^{23} \text{ FLOPs}$$
    $$\text{GPU Hours} = \frac{8.4 \times 10^{23}}{(9.89 \times 10^{14}) \times 0.38 \times 3600} \approx 620,000 \text{ H100 GPU Hours}$$
4.  At a spot instance cost of \$2.50 per H100 GPU hour, the compute cost is:

$$\text{Compute Cost} \approx 620,000 \times 2.50 \approx \$1,550,000$$

---

## 9.1.4.1.10 Checkpointing & Evaluation

Due to hardware faults in large clusters (nodes crashing, network links failing), training runs save **checkpoints** (full parameter, gradient, and optimizer states saved to persistent storage) every few hundred steps.

During training, models are continuously evaluated on validation subsets and benchmark metrics (like perplexity) to monitor for training anomalies, such as loss spikes or divergence.
