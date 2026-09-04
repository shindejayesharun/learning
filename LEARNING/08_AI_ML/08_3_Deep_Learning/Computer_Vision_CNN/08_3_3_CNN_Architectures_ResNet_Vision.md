# Deep Learning: Convolutional Neural Networks (CNNs) & ResNet Architecture

Convolutions, Padding, Stride, Pooling (Max/Average), Receptive Fields, ResNet Residual Blocks, and Transfer Learning.

---

## 1. Convolution & Pooling Mechanics

```
   Input Matrix (5x5)        3x3 Kernel         Feature Map (3x3)
   ┌───┬───┬───┬───┬───┐     ┌───┬───┬───┐      ┌───┬───┬───┐
   │ 1 │ 0 │ 1 │ 0 │ 0 │  *  │ 1 │ 0 │ 1 │  =>  │ 4 │ 3 │ 2 │
   │ 0 │ 1 │ 1 │ 1 │ 0 │     │ 0 │ 1 │ 0 │      │ 3 │ 5 │ 1 │
   │ 1 │ 1 │ 1 │ 0 │ 0 │     │ 1 │ 0 │ 1 │      │ 2 │ 4 │ 3 │
   └───┴───┴───┴───┴───┘     └───┴───┴───┘      └───┴───┴───┘
```

- **Convolution**: Element-wise multiplication & summation extracting local spatial patterns.
- **Padding (`same`/`valid`)**: Preserves spatial dimensions at border edges.
- **Max Pooling**: Reduces spatial dimensions while preserving dominant feature activations.

---

## 2. ResNet Residual Block & Skip Connections

ResNet introduces **Skip Connections (Shortcut Connections)** to solve vanishing gradients in ultra-deep networks (50-152 layers):

$$\mathcal{H}(x) = \mathcal{F}(x) + x$$

```python
import torch
import torch.nn as nn

class ResidualBlock(nn.Module):
    def __init__(self, channels: int):
        super().__init__()
        self.conv1 = nn.Conv2d(channels, channels, kernel_size=3, padding=1, bias=False)
        self.bn1 = nn.BatchNorm2d(channels)
        self.relu = nn.ReLU(inplace=True)
        self.conv2 = nn.Conv2d(channels, channels, kernel_size=3, padding=1, bias=False)
        self.bn2 = nn.BatchNorm2d(channels)

    def forward(self, x):
        identity = x  # Residual Skip Connection
        out = self.conv1(x)
        out = self.bn1(out)
        out = self.relu(out)
        out = self.conv2(out)
        out = self.bn2(out)
        out += identity  # Add Identity Input
        return self.relu(out)
```
