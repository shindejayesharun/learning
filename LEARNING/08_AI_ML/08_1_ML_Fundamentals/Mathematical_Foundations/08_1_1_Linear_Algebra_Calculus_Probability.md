# Machine Learning Fundamentals: Linear Algebra, Calculus & Probability

Vectors, Matrices, SVD, Gradients, Jacobian/Hessian matrices, Bayes' Theorem, MLE, and NumPy implementations.

---

## 1. Linear Algebra Core Concepts

```python
import numpy as np

# 1. Vectors & Dot Product
v1 = np.array([1, 2, 3])
v2 = np.array([4, 5, 6])
dot_product = np.dot(v1, v2)  # 1*4 + 2*5 + 3*6 = 32

# 2. Vector Norms (L1 & L2 Norms)
l1_norm = np.linalg.norm(v1, ord=1)  # 1 + 2 + 3 = 6
l2_norm = np.linalg.norm(v1, ord=2)  # sqrt(1^2 + 2^2 + 3^2) = 3.7416

# 3. Matrix Multiplication (A @ B)
A = np.array([[1, 2], [3, 4]])
B = np.array([[5, 6], [7, 8]])
C = A @ B  # Matrix product

# 4. Eigenvalues & Eigenvectors
eigenvalues, eigenvectors = np.linalg.eig(A)

# 5. Singular Value Decomposition (SVD)
U, S, Vt = np.linalg.svd(A)
```

---

## 2. Calculus & Optimization Gradients

- **Gradient Vector ($\nabla f$)**: Vector of partial derivatives pointing in direction of steepest ascent:
$$\nabla f(x, y) = \begin{bmatrix} \frac{\partial f}{\partial x} \\ \frac{\partial f}{\partial y} \end{bmatrix}$$

- **Jacobian Matrix ($J$)**: Matrix of first-order partial derivatives for vector-valued functions.
- **Hessian Matrix ($H$)**: Matrix of second-order partial derivatives for curvature analysis:
$$H_{i, j} = \frac{\partial^2 f}{\partial x_i \partial x_j}$$

---

## 3. Probability & Maximum Likelihood Estimation (MLE)

### Bayes' Theorem
$$P(A|B) = \frac{P(B|A) \cdot P(A)}{P(B)}$$

- **Maximum Likelihood Estimation (MLE)**: Parameter estimation method that maximizes the likelihood of observing sample data:
$$\hat{\theta}_{\text{MLE}} = \arg\max_{\theta} \sum_{i=1}^{N} \log P(x_i | \theta)$$
