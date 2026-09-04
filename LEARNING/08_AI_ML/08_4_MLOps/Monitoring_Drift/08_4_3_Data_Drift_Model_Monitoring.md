# Data Drift, Concept Drift & Production Model Monitoring

---

## 1. Monitoring Machine Learning in Production

Deploying an ML model to production is not the final step; it is the beginning of continuous monitoring. Unlike traditional software, machine learning systems fail **silently**. The code executes without errors, return status is HTTP `200 OK`, latency is low, but predictions degrade due to changing real-world data patterns.

```
       +-------------------+       +-------------------+       +--------------------+
       |  Reference Data   |       |   Current Data    |       |   Ground Truth     |
       | (Train/Validation)|       | (Production Logs) |       | (Delayed Labels)   |
       +---------+---------+       +---------+---------+       +---------+----------+
                 |                           |                           |
                 v                           v                           |
       +-----------------------------------------------+                 |
       |           Statistical Drift Tests             |                 |
       |  - Kolmogorov-Smirnov (KS) Test               |                 |
       |  - Population Stability Index (PSI)           |                 |
       |  - Wasserstein (Earth Mover's) Distance       |                 |
       |  - Chi-Square / Fisher Exact Test             |                 |
       +-----------------------+-----------------------+                 |
                               |                                         |
                               v                                         v
                      +------------------+                     +-------------------+
                      |   Data Drift     |                     |    Performance    |
                      |   Alert Flag     |                     |    Degradation    |
                      +--------+---------+                     +---------+---------+
                               |                                         |
                               +-------------------+---------------------+
                                                   |
                                                   v
                                     +---------------------------+
                                     |  Retraining Trigger /     |
                                     |  Fallback Model Service   |
                                     +---------------------------+
```

---

## 2. Statistical Definitions of Drift

### 2.1 Covariate Shift (Data Drift)
Covariate shift occurs when the distribution of inputs \( P(X) \) changes over time, but the conditional distribution of outputs given inputs \( P(Y|X) \) remains unchanged.

\[
P_{ref}(X) \neq P_{curr}(X) \quad \text{and} \quad P_{ref}(Y|X) = P_{curr}(Y|X)
\]

### 2.2 Concept Shift (Concept Drift)
Concept shift occurs when the relationship between input features and target labels changes, even if feature distributions remain constant.

\[
P_{ref}(Y|X) \neq P_{curr}(Y|X) \quad \text{and} \quad P_{ref}(X) = P_{curr}(X)
\]

### 2.3 Prior Probability Shift (Label Drift)
Prior probability shift occurs when the output label distribution \( P(Y) \) changes, while \( P(X|Y) \) remains constant.

\[
P_{ref}(Y) \neq P_{curr}(Y) \quad \text{and} \quad P_{ref}(X|Y) = P_{curr}(X|Y)
\]

---

## 3. Drift Detection Algorithms & Metrics

### 3.1 Kolmogorov-Smirnov (KS) Test
The 2-sample KS test compares continuous cumulative distribution functions (CDFs) \( F_1(x) \) and \( F_2(x) \):

\[
D = \sup_{x} |F_1(x) - F_2(x)|
\]

- **Null Hypothesis (\(H_0\))**: Both samples originate from the exact same continuous distribution.
- **Rule**: If \(p\text{-value} < \alpha\) (typically 0.05), reject \(H_0 \implies \text{Drift Detected}\).

### 3.2 Population Stability Index (PSI)
PSI quantifies how much a variable distribution has shifted between reference and current populations across \(k\) bins:

\[
\text{PSI} = \sum_{i=1}^{k} \left( P_i - Q_i \right) \times \ln\left(\frac{P_i}{Q_i}\right)
\]

Where:
- \(P_i\): Actual percentage of current data in bin \(i\)
- \(Q_i\): Expected percentage of reference data in bin \(i\)

| PSI Value Range | Interpretation | Action Required |
| :--- | :--- | :--- |
| **PSI < 0.10** | No Significant Shift | No action required |
| **0.10 \le PSI < 0.25** | Moderate Shift | Warning flag; monitor closely |
| **PSI \ge 0.25** | Significant Drift | Critical alert; trigger retraining |

---

## 4. Production Drift Detection Pipeline using Evidently AI

The following implementation builds an end-to-end monitoring service using `Evidently AI`, `Pandas`, `Scikit-Learn`, and `Prometheus`.

```python
import pandas as pd
import numpy as np
from sklearn.datasets import make_classification
from sklearn.ensemble import RandomForestClassifier

from evidently.report import Report
from evidently.metric_preset import DataDriftPreset, TargetDriftPreset, DataQualityPreset
from evidently.metrics import ColumnDriftMetric, DatasetDriftMetric
from evidently.test_suite import TestSuite
from evidently.tests import TestNumberOfDriftedColumns, TestShareOfDriftedColumns

def generate_synthetic_data():
    """Simulate training baseline data and production inference batches with drift."""
    np.random.seed(42)
    X, y = make_classification(n_samples=5000, n_features=6, n_informative=4, random_state=42)
    columns = [f"feature_{i}" for i in range(6)]
    
    ref_df = pd.DataFrame(X[:2500], columns=columns)
    ref_df["target"] = y[:2500]
    
    # Introduce synthetic covariate shift in production batch
    curr_df = pd.DataFrame(X[2500:], columns=columns)
    curr_df["target"] = y[2500:]
    curr_df["feature_0"] += np.random.normal(loc=1.8, scale=0.5, size=len(curr_df))  # Data drift
    curr_df["feature_1"] *= 2.5                                                      # Variance shift
    
    return ref_df, curr_df

def run_evidently_drift_report(ref_df: pd.DataFrame, curr_df: pd.DataFrame):
    """Generate HTML Report for Data Drift and Quality Analysis."""
    report = Report(metrics=[
        DataDriftPreset(num_stattest="ks", threshold=0.05),
        DataQualityPreset(),
        TargetDriftPreset()
    ])
    
    report.run(reference_data=ref_df, current_data=curr_df)
    report.save_html("data_drift_report.html")
    print("Report saved to data_drift_report.html")

def run_evidently_test_suite(ref_df: pd.DataFrame, curr_df: pd.DataFrame) -> bool:
    """Run automated CI/CD assertion test suite for model deployment gate."""
    suite = TestSuite(tests=[
        TestNumberOfDriftedColumns(max_linear_regression=1),
        TestShareOfDriftedColumns(lt=0.3)
    ])
    
    suite.run(reference_data=ref_df, current_data=curr_df)
    suite.save_html("drift_test_suite.html")
    
    summary = suite.as_dict()
    passed = summary["summary"]["all_passed"]
    print(f"Drift Test Suite Passed: {passed}")
    return passed

if __name__ == "__main__":
    ref, curr = generate_synthetic_data()
    run_evidently_drift_report(ref, curr)
    is_safe = run_evidently_test_suite(ref, curr)
    if not is_safe:
        print("CRITICAL ALERT: Data drift threshold breached! Triggering Airflow DAG for Model Retraining...")
```

---

## 5. Integrating Monitoring with Prometheus & Grafana

```python
from prometheus_client import start_http_server, Gauge
import time
from scipy.stats import ks_2samp

# Prometheus Gauge Metrics
FEATURE_DRIFT_KS_PVALUE = Gauge("model_feature_drift_ks_pvalue", "KS-Test p-value for feature drift", ["feature_name"])
DATASET_DRIFT_SCORE = Gauge("model_dataset_drift_score", "Percentage of features experiencing significant drift")

def calculate_and_export_drift_metrics(reference_data: pd.DataFrame, current_batch: pd.DataFrame, features: list):
    drift_count = 0
    for feat in features:
        stat, p_val = ks_2samp(reference_data[feat], current_batch[feat])
        FEATURE_DRIFT_KS_PVALUE.labels(feature_name=feat).set(p_val)
        if p_val < 0.05:
            drift_count += 1
            
    drift_ratio = drift_count / len(features)
    DATASET_DRIFT_SCORE.set(drift_ratio)
    print(f"Exported metrics to Prometheus. Drifted Features Ratio: {drift_ratio:.2%}")

if __name__ == "__main__":
    start_http_server(8000)
    print("Prometheus monitoring server running on http://localhost:8000/metrics")
    
    ref_df, curr_df = generate_synthetic_data()
    features = [f"feature_{i}" for i in range(6)]
    
    while True:
        calculate_and_export_drift_metrics(ref_df, curr_df, features)
        time.sleep(30)
```

---

## 6. Model Retraining Strategy Matrix

```
                          +-----------------------------------+
                          |     Is Ground Truth Available?    |
                          +-----------------+-----------------+
                                            |
                       +--------------------+--------------------+
                       |                                         |
                       YES                                       NO
                       v                                         v
     +-----------------------------------+     +-----------------------------------+
     | Compare Model Predictions with    |     | Monitor Input Covariate Shift     |
     | Actual Labels (Accuracy/F1 Drop)  |     | (KS-test / PSI / Wasserstein)     |
     +-----------------+-----------------+     +-----------------+-----------------+
                       |                                         |
                       v                                         v
         Performance < Baseline?                     Drift Score > Threshold?
                       |                                         |
            +----------+----------+                   +----------+----------+
            |                     |                   |                     |
           YES                    NO                 YES                    NO
            v                     v                   v                     v
     +--------------+     +---------------+    +--------------+     +---------------+
     | Retrain &    |     | Maintain      |    | Retrain on   |     | Continue      |
     | Redeploy     |     | Current Model |    | Recent Batch |     | Monitoring    |
     +--------------+     +---------------+    +--------------+     +---------------+
```

---

## 7. Key Takeaways & Best Practices

1. **Monitor Inputs and Outputs Continuously**: Always set up input data drift monitoring even if true outcomes (labels) are delayed by weeks or months.
2. **Set Statistical Thresholds Carefully**: Avoid false positive alerts by combining KS-test ($p < 0.05$) with effect size metrics like PSI or Wasserstein distance.
3. **Automate Retraining & Deployment Gating**: Integrate drift test suites into your CI/CD pipeline so corrupted or drifted training batches never reach production.
