# Classical Machine Learning: Ensemble Methods (Random Forest, XGBoost & LightGBM)

Bagging vs Boosting, Random Forest, XGBoost, LightGBM, and CatBoost implementations.

---

## 1. Bagging vs Boosting

- **Bagging (Bootstrap Aggregating)**: Builds independent decision trees in parallel on random bootstrap samples. Reduces **Variance**. (Random Forest).
- **Boosting**: Builds sequential decision trees where each subsequent tree focuses on errors/residuals of previous trees. Reduces **Bias**. (XGBoost, LightGBM).

---

## 2. Gradient Boosting Frameworks Implementation

```python
import xgboost as xgb
import lightgbm as lgb
from sklearn.ensemble import RandomForestClassifier

# 1. Random Forest (Bagging)
rf = RandomForestClassifier(n_estimators=100, max_depth=10, n_jobs=-1)
rf.fit(X_train, y_train)

# 2. XGBoost (Extreme Gradient Boosting)
xgb_model = xgb.XGBClassifier(
    n_estimators=200,
    learning_rate=0.05,
    max_depth=6,
    subsample=0.8,
    colsample_bytree=0.8,
    tree_method='hist'
)
xgb_model.fit(X_train, y_train)

# 3. LightGBM (Leaf-wise Growth for High Speed)
lgb_model = lgb.LGBMClassifier(
    n_estimators=200,
    learning_rate=0.05,
    num_leaves=31
)
lgb_model.fit(X_train, y_train)
```
