# MLOps: ML Pipelines, Experiment Tracking (MLflow) & DVC

MLflow experiment tracking, Model Registry, Data Version Control (DVC), and Feature Stores (Feast).

---

## 1. Experiment Tracking with MLflow

```python
import mlflow
import mlflow.sklearn
from sklearn.ensemble import RandomForestClassifier

mlflow.set_experiment("Customer_Churn_Prediction")

with mlflow.start_run(run_name="RandomForest_v1"):
    # Log Hyperparameters
    n_estimators = 100
    max_depth = 10
    mlflow.log_param("n_estimators", n_estimators)
    mlflow.log_param("max_depth", max_depth)

    # Train Model
    model = RandomForestClassifier(n_estimators=n_estimators, max_depth=max_depth)
    model.fit(X_train, y_train)

    # Log Metrics & Model Artifact
    f1 = 0.88
    mlflow.log_metric("f1_score", f1)
    mlflow.sklearn.log_model(model, "model")
```

---

## 2. Data Version Control (DVC)

DVC tracks large datasets and model files alongside Git without bloating source control repositories.

```bash
# Initialize DVC
dvc init

# Track dataset file
dvc add data/dataset.csv

# Commit pointer file to Git
git add data/dataset.csv.dvc .gitignore
git commit -m "Track dataset v1.0 with DVC"

# Push dataset to Remote Storage (S3 / GCP / Azure)
dvc remote add -d myremote s3://my-dvc-bucket/data
dvc push
```
