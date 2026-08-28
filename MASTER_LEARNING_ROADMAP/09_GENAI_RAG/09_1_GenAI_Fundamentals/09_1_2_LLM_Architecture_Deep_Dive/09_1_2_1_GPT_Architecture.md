# 9.1.2.1 GPT Architecture (Decoder-Only Transformer)

The Generative Pre-trained Transformer (GPT) family of models is built on a **decoder-only** variant of the Transformer architecture originally introduced by Vaswani et al. in 2017. Unlike the encoder-decoder design used for machine translation, GPT simplifies the structure by discarding the encoder and the encoder-decoder cross-attention layer, optimizing the network purely for causal autoregressive language modeling.

---

## 9.1.2.1.1 Decoder-Only Transformer

A GPT model consists of a stack of identical Transformer decoder blocks. The critical property of a decoder-only model is its **causal self-attention mechanism**, which ensures that the prediction for token $i$ can depend only on the known outputs at positions less than $i$.

```
Input Tokens: [ "The", "cat", "sat" ]
                    │
                    ▼
          ┌───────────────────┐
          │ Token Embeddings  │
          └─────────┬─────────┘
                    ▼
          ┌───────────────────┐
          │Positional Encoding│
          └─────────┬─────────┘
                    ▼
       ┌────────────┴────────────┐
       │   Layer Normalization   │
       └────────────┬────────────┘
                    ▼
   ┌─────────────────────────────────┐ ◄───┐
   │  Causal Self-Attention Layer    │     │
   │  (Masks out future tokens:      │     │
   │   Query attends only to past Q) │     │
   └────────────────┬────────────────┘     │
                    ▼                      │
   ┌─────────────────────────────────┐     │
   │          Residual Add           │     │ Repeated
   └────────────────┬────────────────┘     │ N Layers
                    ▼                      │
   ┌─────────────────────────────────┐     │
   │   Feed-Forward Network (FFN)    │     │
   └────────────────┬────────────────┘     │
                    ▼                      │
   ┌─────────────────────────────────┐     │
   │          Residual Add           │ ────┘
   └────────────────┬────────────────┘
                    ▼
       ┌────────────┴────────────┐
       │ Final Layer Norm (Pre)  │
       └────────────┬────────────┘
                    ▼
       ┌────────────┴────────────┐
       │   Linear (Unembed)      │
       └────────────┬────────────┘
                    ▼
       ┌────────────┴────────────┐
       │        Softmax          │
       └────────────┬────────────┘
                    ▼
Output Probabilities: [ "on", "the", "mat" ]
```

### Causal Attention Masking
To prevent the model from looking ahead at future tokens during self-attention, we apply a causal attention mask to the raw attention scores before the softmax operation. Given Query ($Q$), Key ($K$), and Value ($V$) matrices:

$$\text{Attention}(Q, K, V) = \text{softmax}\left( \frac{QK^T}{\sqrt{d_k}} + M \right) V$$

Where $M$ is the causal attention mask matrix defined as:

$$M_{ij} = \begin{cases} 0 & \text{if } i \ge j \\ -\infty & \text{if } i < j \end{cases}$$

Adding $-\infty$ to the future token positions forces the softmax output for those positions to become exactly $0$, preventing any information flow from future positions to the current token position during training.

---

## 9.1.2.1.2 Autoregressive Generation

GPT generates text sequentially token-by-token. At each step:
1.  The sequence of tokens generated so far $[t_1, t_2, \dots, t_k]$ is fed into the model.
2.  The model computes the forward pass and outputs a probability distribution over the entire vocabulary for the next token position:
    $$P(t_{k+1} \mid t_1, \dots, t_k) = \text{softmax}(\mathbf{z}_k)$$
    where $\mathbf{z}_k$ is the logit vector output at the final sequence position.
3.  A token is sampled from this distribution (using decoding strategies like temperature, top-k, or top-p).
4.  The selected token is appended to the sequence: $[t_1, \dots, t_k, t_{k+1}]$.
5.  The process repeats until an End-of-Sequence (`<eos>`) token is generated or the maximum context length is reached.

---

## 9.1.2.1.3 Token Embedding + Positional Encoding

Since self-attention processes all tokens in parallel, it is permutation-invariant and has no inherent sense of word order. To encode sequential order, positional information must be added to the input representations.

1.  **Token Embedding**: An input token index $t_i$ is mapped to a continuous vector using a lookup table $W_e \in \mathbb{R}^{V \times d_{\text{model}}}$, where $V$ is the vocabulary size and $d_{\text{model}}$ is the model hidden dimension:
    $$\mathbf{x}_i^{\text{tok}} = W_e[t_i]$$
2.  **Positional Encoding**: In the original GPT-1/2/3 models, a learned positional embedding matrix $W_p \in \mathbb{R}^{n_{\text{ctx}} \times d_{\text{model}}}$ was used, where $n_{\text{ctx}}$ is the maximum context length. The positional embedding vector for index $i$ is added directly to the token embedding:
    $$\mathbf{x}_i = \mathbf{x}_i^{\text{tok}} + W_p[i]$$
3.  **Alternate (Sinusoidal)**: Some architectures use fixed sinusoidal encodings rather than learned ones:
    $$PE_{(pos, 2i)} = \sin\left(\frac{pos}{10000^{2i/d_{\text{model}}}}\right)$$
    $$PE_{(pos, 2i+1)} = \cos\left(\frac{pos}{10000^{2i/d_{\text{model}}}}\right)$$

---

## 9.1.2.1.4 Layer Stack (N Layers)

Each of the $N$ layers contains two primary sub-blocks:

### 1. Multi-Head Self-Attention (MHA)
Projecting input representations into Query, Key, and Value matrices for $h$ heads:
$$Q_c = X W_Q^{(c)}, \quad K_c = X W_K^{(c)}, \quad V_c = X W_V^{(c)} \quad \text{for } c \in \{1, \dots, h\}$$
Where $W_Q^{(c)}, W_K^{(c)}, W_V^{(c)} \in \mathbb{R}^{d_{\text{model}} \times d_k}$ and $d_k = d_{\text{model}} / h$.
The outputs of each head are concatenated and projected back to the hidden dimension:
$$\text{MultiHead}(Q, K, V) = \text{Concat}(\text{Head}_1, \dots, \text{Head}_h) W_O$$
Where $W_O \in \mathbb{R}^{d_{\text{model}} \times d_{\text{model}}}$.

#### 9.1.2.1.4.1 PyTorch Causal Self-Attention Module

Here is a full PyTorch implementation of a causal multi-head self-attention module showing head splitting, projection, masking, and scaling:

```python
import math
import torch
import torch.nn as nn
import torch.nn.functional as F

class CausalSelfAttention(nn.Module):
    def __init__(self, d_model: int, n_heads: int, dropout: float = 0.1, max_seq_len: int = 2048):
        super().__init__()
        assert d_model % n_heads == 0, "d_model must be divisible by n_heads"
        
        self.d_model = d_model
        self.n_heads = n_heads
        self.d_k = d_model // n_heads
        
        # Combine Q, K, V projections into a single linear projection for speed
        self.c_attn = nn.Linear(d_model, 3 * d_model, bias=True)
        # Output projection
        self.c_proj = nn.Linear(d_model, d_model, bias=True)
        
        # Regularization
        self.attn_dropout = nn.Dropout(dropout)
        self.resid_dropout = nn.Dropout(dropout)
        
        # Register the causal mask matrix as a persistent buffer (not a learnable parameter)
        self.register_buffer(
            "bias", 
            torch.tril(torch.ones(max_seq_len, max_seq_len)).view(1, 1, max_seq_len, max_seq_len)
        )

    def forward(self, x: torch.Tensor) -> torch.Tensor:
        # x shape: (B, T, C) -> Batch, Sequence Length, Hidden Dimension (d_model)
        B, T, C = x.size()
        
        # Project input to get query, key, value matrices
        q, k, v = self.c_attn(x).split(self.d_model, dim=2)
        
        # Reshape to split into multiple heads: (B, T, C) -> (B, n_heads, T, d_k)
        q = q.view(B, T, self.n_heads, self.d_k).transpose(1, 2)
        k = k.view(B, T, self.n_heads, self.d_k).transpose(1, 2)
        v = v.view(B, T, self.n_heads, self.d_k).transpose(1, 2)
        
        # Compute scaled dot-product attention: (B, n_heads, T, d_k) x (B, n_heads, d_k, T) -> (B, n_heads, T, T)
        att_scores = torch.matmul(q, k.transpose(-2, -1)) / math.sqrt(self.d_k)
        
        # Apply causal mask: fill future tokens with -inf
        att_scores = att_scores.masked_fill(self.bias[:, :, :T, :T] == 0, float("-inf"))
        
        # Compute attention probabilities
        att_probs = F.softmax(att_scores, dim=-1)
        att_probs = self.attn_dropout(att_probs)
        
        # Multiply by value matrix: (B, n_heads, T, T) x (B, n_heads, T, d_k) -> (B, n_heads, T, d_k)
        y = torch.matmul(att_probs, v)
        
        # Re-assemble heads back into original dimensions: (B, T, C)
        y = y.transpose(1, 2).contiguous().view(B, T, C)
        
        # Project output and apply dropout
        out = self.resid_dropout(self.c_proj(y))
        return out
```

### 2. Position-wise Feed-Forward Network (FFN)
Applied to each position separately:
$$\text{FFN}(x) = \text{Activation}(x W_1 + b_1) W_2 + b_2$$
Typically, $W_1 \in \mathbb{R}^{d_{\text{model}} \times d_{ff}}$ and $W_2 \in \mathbb{R}^{d_{ff} \times d_{\text{model}}}$ where $d_{ff} = 4 \times d_{\text{model}}$. In classic GPT, the activation function is GeLU (Gaussian Error Linear Unit).

### Pre-LayerNorm vs Post-LayerNorm
*   **Post-LN (Original Transformer)**: LayerNorm is applied *after* adding the residual connection. This can lead to training instabilities at high depth because gradient magnitudes scale poorly with layer depth.
    $$x_{l+1} = \text{LN}(x_l + \text{SubLayer}(x_l))$$
*   **Pre-LN (Modern GPT/LLaMA)**: LayerNorm is applied to the input of each sub-block *before* the attention or FFN calculation. The residual connection bypasses the normalization. This stabilizes gradients and allows training of extremely deep networks without collapse.
    $$x_{l+1} = x_l + \text{SubLayer}(\text{LN}(x_l))$$

---

## 9.1.2.1.5 Final Layer Norm + Linear + Softmax

After passing through all $N$ layers, the sequence goes through a final normalization step and is projected back into vocabulary space:
$$\mathbf{y}_i = \text{LN}(\mathbf{x}_i^{(N)})$$
$$\mathbf{z}_i = \mathbf{y}_i W_e^T$$
Here, the linear projection layer often uses the transpose of the token embedding matrix $W_e$ (known as **weight tying** or **parameter sharing** between the input embeddings and output projection layer, which saves significant memory).
$$\hat{p}_{i, v} = \frac{e^{z_{i, v}}}{\sum_{j=1}^{V} e^{z_{i, j}}}$$

---

## 9.1.2.1.6 Parameter Count Breakdown

To calculate the parameter count of a decoder-only GPT architecture with weight tying, hidden dimension $d$, feed-forward dimension $d_{ff} = 4d$, vocabulary size $V$, number of layers $N$, and context window size $C$:

1.  **Embeddings**:
    *   Token Embeddings: $V \times d$ parameters.
    *   Position Embeddings: $C \times d$ parameters.
2.  **Transformer Blocks (per layer)**:
    *   Attention Projectors ($Q, K, V$): $3 \times d \times d$ weights (plus biases: $3d$).
    *   Attention Output Projector ($O$): $d \times d$ weights (plus biases: $d$).
    *   Feed-Forward Network (FFN):
        *   Gate Layer: $d \times 4d$ weights (plus biases: $4d$).
        *   Down Projector: $4d \times d$ weights (plus biases: $d$).
    *   Layer Normalizations: Two norms per layer $\Rightarrow 2 \times 2d$ parameters (gamma and beta).
    *   *Total per block* $\approx 12d^2$ parameters (ignoring small linear bias/norm terms).
3.  **Final Layer Norm**:
    *   $2d$ parameters.

Thus, the total parameter count $P$ (excluding the shared embedding/unembedding output parameters) is roughly:

$$P \approx V \cdot d + C \cdot d + N \cdot (12d^2 + 13d)$$

For a model like GPT-3 (175B):
*   $N = 96$ layers
*   $d = 12288$
*   $h = 96$ heads
*   $V = 50257$
*   Total non-embedding parameters are dominated by the $12 N d^2$ term:
    $$12 \times 96 \times (12288)^2 \approx 173.9 \text{ Billion Parameters}$$

---

## 9.1.2.1.7 Compute Requirements

### Training FLOPs
During training, each parameter is involved in one forward pass (1 multiply-accumulate = 2 FLOPs) and one backward pass (double the forward pass FLOPs = 4 FLOPs). Thus, the total floating-point operations (FLOPs) required to train a model with $N_{\text{params}}$ parameters on $D$ tokens is:

$$\text{Training Cost} \approx 6 \times N_{\text{params}} \times D \quad \text{FLOPs}$$

*   **Chinchilla Scaling Laws** (Hoffmann et al., 2022) suggest that to train an optimal model, the dataset size $D$ should scale proportionally with model size, roughly $20$ tokens per parameter.

### Inference & KV Cache Memory
During generation, the attention mechanism computes dot products between queries and keys. Re-computing the keys ($K$) and values ($V$) of past tokens at every step is highly redundant. Instead, we store them in memory. This is called the **KV Cache**.

The size of the KV cache (in bytes, assuming FP16 precision) per sequence is:

$$\text{KV Cache Size} = 2 \times 2 \times N_{\text{layers}} \times d_{\text{model}} \times \text{Sequence Length} \quad \text{Bytes}$$

*   The first factor of $2$ accounts for saving both Key and Value vectors.
*   The second factor of $2$ accounts for FP16 storage (2 bytes per float).
*   For a 70B parameter model ($N_{\text{layers}} = 80$, $d_{\text{model}} = 8192$) with a sequence length of 4096:
    $$\text{KV Cache Size} = 4 \times 80 \times 8192 \times 4096 = 10,737,418,240 \text{ Bytes} \approx 10.74 \text{ GB of VRAM per user sequence!}$$
*   This memory overhead makes serving LLMs at scale highly memory-bound rather than compute-bound.
