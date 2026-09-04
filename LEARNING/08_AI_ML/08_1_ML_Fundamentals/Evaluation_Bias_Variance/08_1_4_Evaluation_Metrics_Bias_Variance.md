# Machine Learning Fundamentals: Evaluation Metrics & Bias-Variance Tradeoff

Classification metrics (Confusion Matrix, Precision, Recall, F1, ROC-AUC), Regression metrics (RMSE, MAE, R²), and Bias-Variance Tradeoff.

---

## 1. Classification Evaluation Metrics

```
                         Actual Positive (1)    Actual Negative (0)
   Predicted Positive (1)    True Positive (TP)     False Positive (FP - Type I Error)
   Predicted Negative (0)    False Negative (FN)    True Negative (TN)
```

$$\text{Accuracy} = \frac{TP + TN}{TP + TN + FP + FN}$$
$$\text{Precision} = \frac{TP}{TP + FP} \quad (\text{Quality of positive predictions})$$
$$\text{Recall} = \frac{TP}{TP + FN} \quad (\text{Coverage of actual positives})$$
$$F_1 = 2 \times \frac{\text{Precision} \times \text{Recall}}{\text{Precision} + \text{Recall}}$$

---

## 2. Bias-Variance Tradeoff

```
   High Bias (Underfitting):            High Variance (Overfitting):
   - Model is too simple                - Model is too complex / remembers noise
   - Low Training Accuracy              - High Training Accuracy
   - Low Validation Accuracy            - Low Validation Accuracy
```

$$\text{Total Error} = \text{Bias}^2 + \text{Variance} + \text{Irreducible Error}$$
