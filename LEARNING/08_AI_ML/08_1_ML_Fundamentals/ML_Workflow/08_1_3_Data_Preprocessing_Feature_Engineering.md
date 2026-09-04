# Machine Learning Fundamentals: Preprocessing & Feature Engineering

Handling missing values, scaling (StandardScaler, MinMaxScaler), categorical encodings, feature selection, and Scikit-Learn pipelines.

---

## 1. Feature Scaling & Transformations

```python
import numpy as np
from sklearn.preprocessing import StandardScaler, MinMaxScaler, RobustScaler, OneHotEncoder

# 1. Standardization (Z-score: Mean=0, Std=1)
# Recommended for Linear/Logistic Regression, Neural Networks, SVMs
scaler = StandardScaler()
X_scaled = scaler.fit_transform(X_train)

# 2. Min-Max Normalization (Scale to range [0, 1])
# Recommended for Image pixels, Bounded ranges
minmax = MinMaxScaler()
X_norm = minmax.fit_transform(X_train)

# 3. Robust Scaler (Uses Median & IQR - Robust to Outliers)
robust = RobustScaler()
X_robust = robust.fit_transform(X_train)
```

---

## 2. Categorical Variable Encoding

```python
import pandas as pd
from sklearn.preprocessing import OneHotEncoder

df = pd.DataFrame({'color': ['red', 'blue', 'green', 'blue']})

# One-Hot Encoding (Nominal data without order)
ohe = OneHotEncoder(sparse_output=False, drop='first')
encoded = ohe.fit_transform(df[['color']])
```

---

## 3. Data Splitting & Handling Class Imbalance

```python
from sklearn.model_selection import train_test_split
from imblearn.over_sampling import SMOTE

# Stratified Train/Test Split
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)

# Handling Imbalance using SMOTE (Synthetic Minority Over-sampling Technique)
smote = SMOTE(random_state=42)
X_resampled, y_resampled = smote.fit_resample(X_train, y_train)
```
