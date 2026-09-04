# Classical Machine Learning: Regression, Logistic & Decision Trees

Linear Regression (Ordinary Least Squares, Ridge, Lasso), Logistic Regression (Sigmoid, Log Loss), and Decision Trees (Gini, Entropy).

---

## 1. Linear & Regularized Regression

$$y = \beta_0 + \beta_1 x_1 + \dots + \beta_p x_p + \epsilon$$

- **Ridge Regression (L2 Regularization)**: Adds squared weight penalty to loss function to prevent overfitting:
  $$\text{Loss}_{\text{Ridge}} = \text{MSE} + \alpha \sum \beta_j^2$$
- **Lasso Regression (L1 Regularization)**: Adds absolute weight penalty; enforces **feature sparsity** by setting uninformative weights to zero:
  $$\text{Loss}_{\text{Lasso}} = \text{MSE} + \alpha \sum |\beta_j|$$

---

## 2. Logistic Regression & Sigmoid Function

For binary classification ($y \in \{0, 1\}$), Logistic Regression maps linear outputs to probabilities via Sigmoid:

$$\sigma(z) = \frac{1}{1 + e^{-z}}$$

```python
from sklearn.linear_model import LogisticRegression

# L2 Regularized Logistic Regression
clf = LogisticRegression(C=1.0, penalty='l2', solver='lbfgs')
clf.fit(X_train, y_train)
probabilities = clf.predict_proba(X_test)
```

---

## 3. Decision Trees & Splitting Criteria

- **Gini Impurity**:
  $$G = 1 - \sum_{i=1}^{K} p_i^2$$
- **Entropy & Information Gain**:
  $$H = -\sum_{i=1}^{K} p_i \log_2(p_i)$$

```python
from sklearn.tree import DecisionTreeClassifier, export_text

tree = DecisionTreeClassifier(max_depth=5, min_samples_split=10, criterion='gini')
tree.fit(X_train, y_train)
print(export_text(tree, feature_names=list(X.columns)))
```
