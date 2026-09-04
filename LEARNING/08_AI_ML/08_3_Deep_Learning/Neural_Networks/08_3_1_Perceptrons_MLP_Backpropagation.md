# Deep Learning: Multi-Layer Perceptrons & Backpropagation

Perceptrons, Multi-Layer Perceptrons (MLP), Activation Functions (ReLU, Sigmoid, GELU), Backpropagation calculus, and Vanishing/Exploding Gradients.

---

## 1. Multi-Layer Perceptron (MLP) & Activation Functions

```
   Input Layer (X)           Hidden Layer (h)           Output Layer (y)
   ┌──────────────┐         ┌──────────────┐           ┌──────────────┐
   │    x_1       │ ──────► │  ReLU(W1 x)  │ ────────► │ Softmax/Linear│
   │    x_2       │ ──────► │  Activations │ ────────► │ Output       │
   └──────────────┘         └──────────────┘           └──────────────┘
```

### Activation Functions
- **ReLU (Rectified Linear Unit)**: $f(x) = \max(0, x)$ — Solves vanishing gradient for positive values; computationally efficient.
- **Leaky ReLU**: $f(x) = \max(\alpha x, x)$ — Solves "Dying ReLU" problem for negative values.
- **GELU (Gaussian Error Linear Unit)**: Smooth non-linear activation used in Transformers (BERT, GPT).

---

## 2. Backpropagation & Chain Rule

Backpropagation computes gradients of loss function $L$ with respect to weights $W$ by repeatedly applying calculus **Chain Rule**:

$$\frac{\partial L}{\partial W^{(l)}} = \frac{\partial L}{\partial a^{(l)}} \cdot \frac{\partial a^{(l)}}{\partial z^{(l)}} \cdot \frac{\partial z^{(l)}}{\partial W^{(l)}}$$

- **Vanishing Gradients**: Gradients shrink exponentially toward 0 in deep networks using Sigmoid/Tanh activations. Solved using **ReLU**, **Residual Connections (ResNet)**, and **Layer Normalization**.
- **Exploding Gradients**: Gradients grow exponentially. Solved using **Gradient Clipping** (`torch.nn.utils.clip_grad_norm_`).
