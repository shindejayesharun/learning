# 9.1.2.3 Mistral Architecture

Mistral, released by Mistral AI in late 2023, is a highly optimized 7B parameter Transformer model that achieves state-of-the-art performance for its size. Mistral is built on the LLaMA foundation (using RMSNorm, SwiGLU, and RoPE) but introduces two major attentional optimizations: **Sliding Window Attention (SWA)** and a **Rolling Buffer KV Cache**.

---

## 9.1.2.3.1 Sliding Window Attention (SWA)

In traditional Multi-Head Attention, every token at position $i$ attends to all previous tokens from index $0$ to $i-1$. This results in a computational and memory complexity of $O(T^2)$ where $T$ is the sequence length.

**Sliding Window Attention (SWA)** limits the attention span of a token to a fixed window size $W$. A token at position $i$ only attends to tokens in the index range $[i-W, i]$:

```
Window Size W = 3
Tokens:         [ T1 ] ── [ T2 ] ── [ T3 ] ── [ T4 ] ── [ T5 ]
                  ▲         ▲         ▲         ▲         ▲
Attention span:   │         │         │         │         │
T3 attends to:   [───────────────────────]      │         │
T4 attends to:             [────────────────────────]      │
T5 attends to:                       [────────────────────────]
```

Although a single attention layer only has an attention span of $W$, stacking $N$ layers creates an **effective receptive field** of $N \times W$ tokens. The information from earlier tokens is passed forward progressively through the deeper layers of the Transformer stack:

$$\text{Receptive Field} = N_{\text{layers}} \times W$$

For Mistral 7B:
*   Window size $W = 4096$ tokens.
*   Number of layers $N_{\text{layers}} = 32$.
*   Maximum effective context span = $32 \times 4096 = 131,072$ tokens.
This design reduces the attention computation complexity to $O(W \cdot T)$, making processing extremely long context sequences linear rather than quadratic in terms of compute requirements.

---

## 9.1.2.3.2 GQA Details

Mistral 7B incorporates Grouped Query Attention (GQA) to further reduce VRAM consumption during generation.
*   Number of Query Heads ($h_Q$) = $32$.
*   Number of Key-Value Heads ($h_{KV}$) = $8$.
*   Group Size ($g$) = $4$ (meaning every 4 query heads share a single Key-Value head pair).

This GQA ratio balances the speed advantages of Multi-Query Attention with the reasoning representation capacity of full Multi-Head Attention.

---

## 9.1.2.3.3 SWA & Rolling Buffer Cache Implementation

In standard generation setups, the size of the Key-Value (KV) cache grows continuously with every generated token. With a sliding window of size $W$, keys and values for tokens older than $W$ are no longer needed. 

Mistral optimizes memory footprint by implementing a **Rolling Buffer Cache**. This cache has a fixed maximum size of $W$. Keys and values for token position $i$ are written directly to index $i \pmod W$ of the cache, overwriting tokens that have slid out of the active window.

```
Window Size W = 4
Step 1 (Tokens 0, 1, 2, 3):
Cache: [ KV0, KV1, KV2, KV3 ]

Step 2 (Token 4 generated):
4 mod 4 = 0 -> Overwrite index 0
Cache: [ KV4, KV1, KV2, KV3 ]

Step 3 (Token 5 generated):
5 mod 4 = 1 -> Overwrite index 1
Cache: [ KV4, KV5, KV2, KV3 ]
```

### PyTorch Logic Representation

```python
import torch

class RollingBufferKVCache:
    def __init__(self, num_layers: int, num_heads: int, head_dim: int, window_size: int):
        self.window_size = window_size
        self.num_layers = num_layers
        self.num_heads = num_heads
        self.head_dim = head_dim
        
        # Initialize empty KV cache of fixed window size W
        self.k_cache = torch.zeros(num_layers, window_size, num_heads, head_dim)
        self.v_cache = torch.zeros(num_layers, window_size, num_heads, head_dim)

    def update_cache(self, layer_idx: int, new_keys: torch.Tensor, new_values: torch.Tensor, current_position: int):
        # new_keys/new_values shape: (batch, seq_len_new, num_heads, head_dim)
        # Determine the sliding window index using modulo
        seq_len_new = new_keys.shape[1]
        for idx in range(seq_len_new):
            write_idx = (current_position + idx) % self.window_size
            self.k_cache[layer_idx, write_idx] = new_keys[0, idx]
            self.v_cache[layer_idx, write_idx] = new_values[0, idx]

    def get_keys_values(self, layer_idx: int, seq_len: int) -> tuple[torch.Tensor, torch.Tensor]:
        # Return only the active window's Keys and Values up to active length
        active_len = min(seq_len, self.window_size)
        return self.k_cache[layer_idx, :active_len], self.v_cache[layer_idx, :active_len]
```

---

## 9.1.2.3.4 Cache Optimization Benefits

By combining SWA, GQA, and the Rolling Buffer Cache, Mistral achieves substantial efficiency improvements:

1.  **Memory Cap**: The KV cache size is strictly bounded by the window size $W$. Regardless of whether the sequence grows to 8k, 16k, or 32k tokens, the KV cache footprint on the GPU never exceeds the memory requirements of $W = 4096$ tokens.
2.  **Throughput Boost**: Lower KV cache size allows for significantly larger batch sizes during inference, dramatically increasing throughput (tokens processed per second) on commercial GPU hardware.
3.  **Chunking and Pre-filling**: During long prompt processing (pre-fill phase), the prompt can be split into chunks of size $W$. The model processes chunks sequentially, saving keys and values only for the sliding window, which optimizes GPU memory reuse.
