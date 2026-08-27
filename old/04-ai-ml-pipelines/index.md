# 🤖 AI/ML Pipelines & MLOps

> **Status:** 🔴 Not Started | 🟡 In Progress | 🟢 Mastered  
> **Last Reviewed:** YYYY-MM-DD  
> **Readiness Score:** 0%

---

## 📌 Overview
Building, orchestrating, deploying, and monitoring machine learning pipelines at scale. As a Lead Python Developer, you must bridge the gap between Data Science models and scalable production software, focusing on performance, data drift, GPU utilization, and MLOps lifecycle maturity.

---

## 🎯 Lead-Level Core Focus Areas
- [ ] **Model Serving Optimization:** Dynamic batching, CPU/GPU memory management, TensorRT/ONNX compilation, and serving engines (Triton, vLLM, BentoML).
- [ ] **Pipeline Orchestration:** Building DAGs (Directed Acyclic Graphs), dependency management, scheduling, data flow structures (Airflow, Prefect, Kubeflow).
- [ ] **Feature Stores & Data Lineage:** Centralized feature registries (Feast, Tecton), online vs. offline stores, and data tracking (DVC, MLflow).
- [ ] **Production Monitoring & Drift:** Data quality checks, concept/data drift detection (Evidently, Great Expectations), and tracing inference latency bottlenecks.

---

## 🛠️ Subtopic Deep-Dives
*Create subfolders and add links here as you expand your preparation. For example:*
- [ ] [Inference Optimization](./inference-opt/index.md) — *ONNX conversion, batching requests, and model quantization.*
- [ ] [MLflow Tracking & Deployments](./mlflow-deploy/index.md) — *Managing artifacts, model registries, and zero-downtime serving.*

---

## 📝 Key Concepts & Architectural Notes
*Use this space for core snippets or deep-dive summaries.*

### Example: Validation with Great Expectations
```python
import pandas as pd
import great_expectations as ge

# Simulating data ingestion validation pipeline
def validate_ingested_data(csv_path: str) -> bool:
    df = ge.from_pandas(pd.read_csv(csv_path))
    
    # Define expectations for model input validation
    result_age = df.expect_column_values_to_be_between("age", min_value=0, max_value=120)
    result_nulls = df.expect_column_values_to_not_be_null("user_id")
    
    # Return overall success
    return result_age.success and result_nulls.success

# Usage in orchestration DAG (e.g. Prefect/Airflow task)
# success = validate_ingested_data("new_batch.csv")
```

---

## ❓ Lead-Level Interview Scenarios & Questions
- **Scenario:** A newly deployed LLM service experiences high latency and GPU under-utilization during traffic spikes.
  - **Diagnosis & Approach:** Check if dynamic batching is enabled on Triton/vLLM. Use `nvidia-smi` to profile memory and execution load. Compile the model to TensorRT or ONNX Runtime to bypass Python runtime overhead and optimize memory layout.
- **Scenario:** The ML model accuracy degrades in production over time, but the code and API have no bugs.
  - **Diagnosis & Approach:** Establish data drift monitoring. Compare production input data distributions with training data baseline statistics using tools like Evidently AI or Kolmogorov-Smirnov statistical tests. Implement automated retraining pipelines when drift threshold triggers.

---

## 🔗 Resources & References
- 📖 [Triton Inference Server Documentation](https://github.com/triton-inference-server/server)
- 📖 [MLflow Guide — Tracking & Registries](https://mlflow.org/docs/latest/index.html)
- 💡 [Designing Machine Learning Systems (Chip Huyen)](https://www.oreilly.com/library/view/designing-machine-learning/9781098107956/)
