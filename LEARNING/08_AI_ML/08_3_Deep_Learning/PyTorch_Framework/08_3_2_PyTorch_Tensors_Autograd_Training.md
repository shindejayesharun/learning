# Deep Learning: PyTorch Framework & Training Loops

PyTorch Tensors, GPU acceleration (`cuda`/`mps`), Autograd engine, custom `nn.Module`, DataLoaders, and complete training loop blueprint.

---

## 1. PyTorch Custom Model (`nn.Module`) & Training Loop

```python
import torch
import torch.nn as nn
import torch.optim as optim
from torch.utils.data import DataLoader, TensorDataset

# Set Device (CUDA / Apple Silicon MPS / CPU)
device = torch.device("cuda" if torch.cuda.is_available() else "cpu")

# Define Multi-Layer Perceptron Model
class NeuralNetwork(nn.Module):
    def __init__(self, input_dim: int, hidden_dim: int, num_classes: int):
        super().__init__()
        self.network = nn.Sequential(
            nn.Linear(input_dim, hidden_dim),
            nn.BatchNorm1d(hidden_dim),
            nn.ReLU(),
            nn.Dropout(0.3),
            nn.Linear(hidden_dim, num_classes)
        )

    def forward(self, x):
        return self.network(x)

model = NeuralNetwork(input_dim=20, hidden_dim=64, num_classes=2).to(device)

# Loss & Optimizer (AdamW)
criterion = nn.CrossEntropyLoss()
optimizer = optim.AdamW(model.parameters(), lr=1e-3, weight_decay=1e-2)

# Training Loop Step
def train_epoch(model, dataloader, optimizer, criterion):
    model.train()
    total_loss = 0.0
    for X_batch, y_batch in dataloader:
        X_batch, y_batch = X_batch.to(device), y_batch.to(device)

        # 1. Zero Gradients
        optimizer.zero_grad()
        # 2. Forward Pass
        outputs = model(X_batch)
        loss = criterion(outputs, y_batch)
        # 3. Backward Pass
        loss.backward()
        # 4. Optimizer Step
        optimizer.step()

        total_loss += loss.item()
    return total_loss / len(dataloader)
```
