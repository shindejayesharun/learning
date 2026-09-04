# Deep Learning: Sequence Models (RNN, LSTM, GRU & Self-Attention)

Recurrent Neural Networks, Long Short-Term Memory (LSTM) cell gates, Gated Recurrent Units (GRU), and Self-Attention intuition.

---

## 1. LSTM Cell Architecture & Gates

LSTMs solve vanishing gradients over long sequences using a **Cell State ($c_t$)** memory bus controlled by three gating mechanisms:

```
  Input (x_t) + Hidden (h_{t-1})
             │
             ├──► 1. Forget Gate (f_t = σ(W_f [h_{t-1}, x_t] + b_f))  ──► What to erase from Cell State
             ├──► 2. Input Gate  (i_t = σ(W_i [h_{t-1}, x_t] + b_i))  ──► What new info to store in Cell State
             └──► 3. Output Gate (o_t = σ(W_o [h_{t-1}, x_t] + b_o))  ──► What info to output as h_t
```

---

## 2. PyTorch LSTM Implementation

```python
import torch
import torch.nn as nn

class LSTMClassifier(nn.Module):
    def __init__(self, vocab_size: int, embed_dim: int, hidden_dim: int, num_classes: int):
        super().__init__()
        self.embedding = nn.Embedding(vocab_size, embed_dim)
        self.lstm = nn.LSTM(
            input_size=embed_dim,
            hidden_size=hidden_dim,
            num_layers=2,
            batch_first=True,
            bidirectional=True,
            dropout=0.2
        )
        self.fc = nn.Linear(hidden_dim * 2, num_classes)

    def forward(self, x):
        embedded = self.embedding(x)               # [batch, seq_len, embed_dim]
        output, (hn, cn) = self.lstm(embedded)      # output: [batch, seq_len, hidden*2]
        # Concatenate final forward and backward hidden states
        last_hidden = torch.cat((hn[-2,:,:], hn[-1,:,:]), dim=1)
        return self.fc(last_hidden)
```

---

## 3. Self-Attention Mechanics Intuition

Self-Attention computes alignment scores between Query ($Q$), Key ($K$), and Value ($V$) matrices to weight relationships between all sequence tokens simultaneously:

$$\text{Attention}(Q, K, V) = \text{softmax}\left(\frac{Q K^T}{\sqrt{d_k}}\right) V$$
