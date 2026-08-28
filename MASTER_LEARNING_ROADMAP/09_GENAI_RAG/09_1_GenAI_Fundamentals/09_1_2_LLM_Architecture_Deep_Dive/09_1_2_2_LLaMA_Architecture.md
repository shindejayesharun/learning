# 9.1.2.2 LLaMA Architecture

The LLaMA (Large Language Model Meta AI) architecture, introduced by Meta in 2023, represents a set of critical improvements to the standard Transformer decoder designed to optimize training stability, computational efficiency, and representation capacity. LLaMA-1, LLaMA-2, and LLaMA-3 models utilize these architectural updates, which have become the industry standard for open-source foundation models.

---

## 9.1.2.2.1 Differences from GPT

LLaMA introduces key modifications to the standard GPT-3 architecture. The table below outlines these major design variations:

| Architectural Component | GPT-3 (Classic Transformer) | LLaMA (Modern Decoder-Only) |
| :--- | :--- | :--- |
| **Normalizer** | LayerNorm | **RMSNorm** (Root Mean Square Normalization) |
| **Normalization Location** | Pre-LN (Layer input) | **Pre-LN** (Layer input) |
| **Positional Encoding** | Learned Absolute Positional Embeddings | **RoPE** (Rotary Position Embedding) |
| **Activation Function** | GeLU (Gaussian Error Linear Unit) | **SwiGLU** (Swish Gated Linear Unit) |
| **Bias Terms** | Used in Attention projection & Linear layers | **Removed** from all projection & Linear layers |
| **Attention Mechanism** | Multi-Head Attention (MHA) | **Grouped Query Attention (GQA)** (LLaMA-2/3) |
| **Tokenizer** | Byte-Level BPE (50k vocabulary) | **SentencePiece BPE** (32k / LLaMA-3: 128k vocabulary) |

---

## 9.1.2.2.2 RMSNorm vs LayerNorm

Standard LayerNorm computes both the mean and variance of the hidden state vectors to normalize inputs. Root Mean Square Normalization (RMSNorm) simplifies this process by assuming that centering the distribution (subtracting the mean) is computationally unnecessary for stabilizing training. 

### Mathematical Formulation

*   **LayerNorm**:
    $$\text{LN}(\mathbf{x}) = \frac{\mathbf{x} - \mu}{\sqrt{\sigma^2 + \epsilon}} \odot \gamma + \beta$$
    where $\mu = \frac{1}{d} \sum_{i=1}^d x_i$ and $\sigma^2 = \frac{1}{d} \sum_{i=1}^d (x_i - \mu)^2$.
*   **RMSNorm**:
    $$\text{RMSNorm}(\mathbf{x}) = \frac{\mathbf{x}}{\text{RMS}(\mathbf{x})} \odot \gamma \quad \text{where} \quad \text{RMS}(\mathbf{x}) = \sqrt{\frac{1}{d} \sum_{i=1}^{d} x_i^2 + \epsilon}$$
    Here, $\gamma \in \mathbb{R}^d$ is a learnable scaling parameter. Centering computations ($\mu$) and shift parameter ($\beta$) are omitted. RMSNorm saves roughly 7% to 10% of gradient calculation overhead per normalization layer.

### PyTorch Implementation

```python
import torch
import torch.nn as nn

class RMSNorm(nn.Module):
    def __init__(self, dim: int, eps: float = 1e-6):
        super().__init__()
        self.eps = eps
        self.gamma = nn.Parameter(torch.ones(dim))

    def forward(self, x: torch.Tensor) -> torch.Tensor:
        # Calculate RMS along the last dimension (hidden dimension)
        variance = x.pow(2).mean(-1, keepdim=True)
        # Normalize and apply scaling factor gamma
        normalized = x * torch.rsqrt(variance + self.eps)
        return normalized * self.gamma
```

---

## 9.1.2.2.3 RoPE (Rotary Position Embedding)

Rotary Position Embedding (RoPE) replaces absolute positional encodings with a relative positional encoding scheme. RoPE encodes positions by applying a rotation matrix to the Query ($Q$) and Key ($K$) vectors in the complex plane, rather than adding positional vectors to the token embeddings.

### Mathematical Concept & d-Dimensional Block-Diagonal Matrix

For a 2-dimensional vector $\mathbf{x} = (x_1, x_2)^T$, RoPE rotates it in the 2D plane by an angle $m\theta$ corresponding to its sequence position index $m$:

$$\mathbf{R}_{\Theta, m}^{2d} \mathbf{x} = \begin{pmatrix} \cos m\theta & -\sin m\theta \\ \sin m\theta & \cos m\theta \end{pmatrix} \begin{pmatrix} x_1 \\ x_2 \end{pmatrix} = \begin{pmatrix} x_1 \cos m\theta - x_2 \sin m\theta \\ x_1 \sin m\theta + x_2 \cos m\theta \end{pmatrix}$$

For a high-dimensional query or key vector $\mathbf{x} \in \mathbb{R}^d$ (where $d$ is the head dimension), RoPE partitions the vector into $d/2$ independent two-dimensional blocks. It then applies a 2D rotation to each block separately. The resulting $d$-dimensional rotary transformation is represented by a sparse, block-diagonal orthogonal matrix $\mathbf{R}_{\Theta, m}^{d}$:

$$\mathbf{R}_{\Theta, m}^{d} = \begin{pmatrix} 
\cos m\theta_1 & -\sin m\theta_1 & 0 & 0 & \dots & 0 & 0 \\
\sin m\theta_1 & \cos m\theta_1 & 0 & 0 & \dots & 0 & 0 \\
0 & 0 & \cos m\theta_2 & -\sin m\theta_2 & \dots & 0 & 0 \\
0 & 0 & \sin m\theta_2 & \cos m\theta_2 & \dots & 0 & 0 \\
\vdots & \vdots & \vdots & \vdots & \ddots & \vdots & \vdots \\
0 & 0 & 0 & 0 & \dots & \cos m\theta_{d/2} & -\sin m\theta_{d/2} \\
0 & 0 & 0 & 0 & \dots & \sin m\theta_{d/2} & \cos m\theta_{d/2}
\end{pmatrix}$$

Where the frequency scheduling parameter $\theta_i$ for each coordinate pair is defined as:

$$\theta_i = 10000^{-\frac{2(i-1)}{d}}, \quad i \in \left\{1, 2, \dots, \frac{d}{2}\right\}$$

### Proof of Relative Distance Preservation

Because $\mathbf{R}_{\Theta, m}^{d}$ is an orthogonal matrix, its transpose is its inverse: $(\mathbf{R}_{\Theta, m}^{d})^T = (\mathbf{R}_{\Theta, m}^{d})^{-1} = \mathbf{R}_{\Theta, -m}^{d}$. 

When computing self-attention, we take the dot product between the rotated query at position $m$ ($\mathbf{q}_m$) and the rotated key at position $n$ ($\mathbf{k}_n$):

$$\langle \mathbf{R}_{\Theta, m}^{d} \mathbf{q}_m, \, \mathbf{R}_{\Theta, n}^{d} \mathbf{k}_n \rangle = \left( \mathbf{R}_{\Theta, m}^{d} \mathbf{q}_m \right)^T \left( \mathbf{R}_{\Theta, n}^{d} \mathbf{k}_n \right)$$
$$= \mathbf{q}_m^T \left( \mathbf{R}_{\Theta, m}^{d} \right)^T \mathbf{R}_{\Theta, n}^{d} \mathbf{k}_n$$
$$= \mathbf{q}_m^T \mathbf{R}_{\Theta, -m}^{d} \mathbf{R}_{\Theta, n}^{d} \mathbf{k}_n$$
$$= \mathbf{q}_m^T \mathbf{R}_{\Theta, n-m}^{d} \mathbf{k}_n$$

This shows that the dot product depends only on the relative positional distance $n-m$ rather than their absolute positions. This mathematical properties allow the model to generalize relative distances during inference, even for sequences longer than the context sizes used during training.

### PyTorch Implementation

```python
import torch

def precompute_theta_pos_frequencies(dim: int, seq_len: int, theta_base: float = 10000.0) -> torch.Tensor:
    # dim must be even (split into d/2 groups)
    assert dim % 2 == 0
    # Theta frequencies: 10000^(-2(i-1)/d)
    theta = 1.0 / (theta_base ** (torch.arange(0, dim, 2)[: (dim // 2)].float() / dim))
    # Positions: 0, 1, 2, ..., seq_len - 1
    m = torch.arange(seq_len, dtype=torch.float32)
    # Outer product to get grid of m * theta
    freqs = torch.outer(m, theta)  # Shape: (seq_len, dim // 2)
    # Convert to polar coordinates / complex numbers: e^(i * theta)
    freqs_cis = torch.polar(torch.ones_like(freqs), freqs)
    return freqs_cis

def apply_rotary_emb(x: torch.Tensor, freqs_cis: torch.Tensor) -> torch.Tensor:
    # Reshape input x: (batch, seq, heads, dim) -> complex tensor of shape (batch, seq, heads, dim // 2)
    x_complex = torch.view_as_complex(x.float().reshape(*x.shape[:-1], -1, 2))
    # Align frequencies shape: (seq, dim // 2) -> (1, seq, 1, dim // 2)
    freqs_cis = freqs_cis.view(1, x.shape[1], 1, -1)
    # Multiply element-wise in complex space
    x_rotated = x_complex * freqs_cis
    # Convert back to real coordinates
    x_out = torch.view_as_real(x_rotated).flatten(-2)
    return x_out.type_as(x)
```

---

## 9.1.2.2.4 SwiGLU Activation

Traditional Transformers use GeLU or ReLU activation functions in the Feed-Forward Network:
$$\text{FFN}_{\text{GeLU}}(x) = \text{GeLU}(x W_1) W_2$$

LLaMA replaces this with a Gated Linear Unit (GLU) variant called **SwiGLU**. SwiGLU introduces a gating mechanism where the output is the element-wise multiplication of two linear projections of the input, one of which is processed by the Swish activation function:

$$\text{Swish}(x) = x \cdot \sigma(\beta x)$$
$$\text{SwiGLU}(x) = \left( \text{Swish}(x W_{\text{gate}}) \odot (x W_{\text{up}}) \right) W_{\text{down}}$$

Where $W_{\text{gate}}, W_{\text{up}} \in \mathbb{R}^{d \times d_{ff}}$ and $W_{\text{down}} \in \mathbb{R}^{d_{ff} \times d}$. In LLaMA, to match the parameter count and computational footprint of standard setups, the hidden dimension of the intermediate layer $d_{ff}$ is typically scaled to $\approx \frac{8}{3}d$ instead of the traditional $4d$.

### PyTorch Implementation

```python
import torch.nn as nn
import torch.nn.functional as F

class SwiGLUFFN(nn.Module):
    def __init__(self, dim: int, hidden_dim: int):
        super().__init__()
        self.w_gate = nn.Linear(dim, hidden_dim, bias=False)
        self.w_up = nn.Linear(dim, hidden_dim, bias=False)
        self.w_down = nn.Linear(hidden_dim, dim, bias=False)

    def forward(self, x):
        # Swish(x * W_gate) * (x * W_up) projected down by W_down
        return self.w_down(F.silu(self.w_gate(x)) * self.w_up(x))
```

---

## 9.1.2.2.5 No Bias in Attention/FFN

To improve training throughput and stability at massive scales, LLaMA removes all additive bias terms ($b$) from the linear layers within the Attention blocks and the Feed-Forward Network blocks:
*   Attention queries/keys/values: $X W_Q$ instead of $X W_Q + b_Q$.
*   FFN layers: $x W$ instead of $x W + b$.

Removing bias parameters simplifies the backpropagation operations and helps prevent gradient drift across hundreds of layers.

---

## 9.1.2.2.6 Grouped Query Attention (GQA)

As sequence length increases, the size of the KV cache can exceed GPU VRAM boundaries. GQA is a optimization that sits between Multi-Head Attention (MHA) and Multi-Query Attention (MQA).

*   **Multi-Head Attention (MHA)**: Every query head has its own key and value head. ($h_Q = h_{KV}$).
*   **Multi-Query Attention (MQA)**: All query heads share a single key and value head ($h_{KV} = 1$). This saves VRAM but degrades model reasoning performance.
*   **Grouped Query Attention (GQA)**: Query heads are split into groups, and query heads in each group share a single Key and Value head ($h_{KV} = h_Q / g$).

```
   Multi-Head Attention (MHA)        Grouped Query Attention (GQA)       Multi-Query Attention (MQA)
     Query Heads   KV Heads            Query Heads   KV Heads            Query Heads    KV Head
     ┌───┐         ┌───┐               ┌───┐ ┌───┐                       ┌───┐ ┌───┐ 
     │ Q1├────────►│ K1│               │ Q1│ │ Q2├───────┐               │ Q1│ │ Q2│
     ├───┤         ├───┤               └───┘ └───┘       ▼               └───┘ └───┘ 
     │ Q2├────────►│ K2│                              ┌───┐                          
     ├───┤         ├───┤               ┌───┐ ┌───┐    │KV1│                          
     │ Q3├────────►│ K3│               │ Q3│ │ Q4├────►───┤              ┌───┐ ┌───┐    ┌───┐
     ├───┤         ├───┤               └───┘ └───┘    │   │              │ Q3│ │ Q4├─►─┤KV1│
     │ Q4├────────►│ K4│                              └───┘              └───┘ └───┘    └───┘
     └───┘         └───┘               Group size (g) = 2
```

For example, in LLaMA-3 8B, there are $32$ Query heads and $8$ Key-Value heads, meaning a group size of $4$. GQA reduces the size of the KV cache by **80%** compared to MHA while maintaining nearly identical generation quality, allowing for significantly higher batch sizes and longer context windows.
