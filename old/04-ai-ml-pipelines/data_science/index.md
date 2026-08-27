Here is your **comprehensive, modernized Data Science Learning Roadmap for 2026**, built with the same granular depth as your Python, Django, FastAPI, Flask, and Database roadmaps. It incorporates the latest tooling revolution (Polars, DuckDB, uv, Ruff), PyTorch 2.9, HuggingFace ecosystem, MLOps best practices, and the RAG vs Fine-Tuning decision framework.

---

# 📊 The Ultimate Data Science Roadmap 2026
*From First Dataset to Production AI Systems*

---

## Tier 0: Modern Environment & Tooling Setup
*Goal: Master the 2026 data science toolchain before loading your first dataset.*

### 0.1 The Modern Python Data Stack
*   **0.1.1 `uv` — Unified Package Management**
    *   `uv init --python 3.14` — pin modern Python.
    *   `uv add polars duckdb scikit-learn matplotlib` — install core dependencies in seconds.
    *   `uv add --dev pytest ruff jupyter` — dev dependencies.
    *   `uv.lock` for deterministic, reproducible environments.
    *   **10–100x faster than pip** — written in Rust by Astral 
*   **0.1.2 `Ruff` — All-in-One Linting & Formatting**
    *   Replaces flake8, Black, isort, pyupgrade, pydocstyle.
    *   900+ rules, runs faster than Black alone.
    *   `uv run ruff format .` + `uv run ruff check --fix .` 
*   **0.1.3 `ty` — Rust-Based Type Checking**
    *   From Astral (uv team), faster than mypy and pyright on large codebases.
    *   `ty check --watch` for real-time type checking 
*   **0.1.4 `Marimo` — Reactive Notebooks**
    *   Replaces Jupyter — reactive execution, pure Python `.py` files, deployable as apps.
    *   No hidden state, deterministic execution 
*   **0.1.5 `Positron` — Data-First IDE**
    *   Purpose-built for data science — Data Explorer, Variables Pane, native uv support.
    *   Alternative to VS Code + extensions 

### 0.2 Legacy Tool Awareness
*   **0.2.1 Pandas:** Still relevant for small data (<1GB), ecosystem compatibility, quick EDA.
*   **0.2.2 Conda:** For packages not available on PyPI (rare in 2026).
*   **0.2.3 Jupyter:** Legacy notebooks — migrate to Marimo for new projects.

---

## Tier 1: Mathematics & Statistics Foundations
*Goal: Build the mathematical intuition behind every algorithm.*

### 1.1 Linear Algebra
*   **1.1.1 Vectors & Matrices:** Addition, scalar multiplication, dot product, cross product.
*   **1.1.2 Matrix Operations:** Transpose, inverse, determinant, eigenvalues, eigenvectors.
*   **1.1.3 Matrix Decompositions:** SVD, LU, QR, Cholesky.
*   **1.1.4 Tensors:** Multi-dimensional arrays, tensor operations (PyTorch/NumPy).
*   **1.1.5 Applications:** PCA, recommendation systems, neural network weights.

### 1.2 Calculus
*   **1.2.1 Differential Calculus:** Limits, derivatives, chain rule, partial derivatives.
*   **1.2.2 Gradient & Gradient Descent:** Direction of steepest ascent, learning rate, convergence.
*   **1.2.3 Integral Calculus:** Definite/indefinite integrals, area under curves.
*   **1.2.4 Multivariable Calculus:** Jacobians, Hessians, Lagrange multipliers.
*   **1.2.5 Applications:** Backpropagation, optimization, loss function landscapes.

### 1.3 Probability & Statistics
*   **1.3.1 Probability Basics:** Events, sample spaces, conditional probability, Bayes' theorem.
*   **1.3.2 Distributions:** Normal, binomial, Poisson, exponential, uniform, t-distribution, chi-square.
*   **1.3.3 Descriptive Statistics:** Mean, median, mode, variance, standard deviation, percentiles, IQR.
*   **1.3.4 Inferential Statistics:** Confidence intervals, hypothesis testing (t-test, z-test, chi-square), p-values, Type I/II errors.
*   **1.3.5 Correlation & Regression:** Pearson, Spearman, linear regression assumptions, R².
*   **1.3.6 Bayesian Statistics:** Prior, likelihood, posterior, MAP estimation, MCMC basics.

---

## Tier 2: Data Manipulation & Processing
*Goal: Handle data at any scale with the right tool for the job.*

### 2.1 The Hybrid Data Stack (2026 Standard)
*   **2.1.1 Decision Framework:**
    | Situation | Tool | Why |
    |-----------|------|-----|
    | Quick EDA, small data (<1GB) | Pandas | Fastest to write, best ecosystem |
    | Production data pipeline | Polars | Type-safe, lazy execution, testable |
    | SQL-heavy analytics | DuckDB | Native SQL, zero infrastructure |
    | Data larger than RAM | DuckDB or Polars (streaming) | Both handle it; DuckDB is simpler |
    | ML preprocessing | Pandas (last mile) + Polars/DuckDB | sklearn expects pandas |
    | Ad-hoc file queries | DuckDB | `SELECT * FROM 'file.parquet'` |
    | Complex window functions | Polars | Expression API is more composable |
    

### 2.2 Polars — DataFrames at the Speed of Rust
*   **2.2.1 Core Concepts:** `DataFrame` (eager), `LazyFrame` (lazy), `Expr` (expressions).
*   **2.2.2 Lazy Evaluation:** `scan_parquet()`, `scan_csv()` — build query plan, optimize, then execute with `.collect()`.
    *   Filter pushdown, projection pushdown, predicate pushdown — automatic optimization.
*   **2.2.3 Expression API:** `pl.col("revenue").sum()`, `.filter()`, `.group_by()`, `.agg()`, `.with_columns()`.
*   **2.2.4 Streaming:** `collect(engine="streaming")` for datasets larger than RAM.
*   **2.2.5 Joins:** `join()`, `join_asof()` (temporal joins), cross joins.
*   **2.2.6 Window Functions:** `over()`, `rolling()`, `group_by_dynamic()`.
*   **2.2.7 Type Safety:** Strict schema validation at query plan time, not runtime.
*   **2.2.8 Arrow-Native:** Zero-copy interop with Parquet, DuckDB, PyArrow.
    *   **5–20x faster than Pandas, 8x more energy efficient** 

### 2.3 DuckDB — SQLite for Analytics
*   **2.3.1 Zero Setup:** `pip install duckdb` — no server, no config.
*   **2.3.2 Direct File Queries:** `SELECT * FROM 'data.parquet'` — treat files as tables.
*   **2.3.3 DataFrame Integration:** Query Pandas, Polars, Arrow DataFrames directly via Apache Arrow.
*   **2.3.4 SQL Dialect:** Window functions, CTEs, `EXCLUDE`/`REPLACE`, friendly extensions.
*   **2.3.5 Larger-than-Memory:** Streaming execution, spill-to-disk.
*   **2.3.6 Integration with Polars:** `duckdb.sql("...").pl()` returns Polars DataFrame.
    *   **10–100x faster than SQLite for analytics** 

### 2.4 Pandas — The Integration Layer
*   **2.4.1 When to Use:** Small data, sklearn integration, visualization libraries, quick prototyping.
*   **2.4.2 Pandas 3.0+:** Copy-on-write (no more `SettingWithCopyWarning`), Arrow string backend.
*   **2.4.3 Arrow PyCapsule Interface:** Zero-copy conversion to/from Polars and DuckDB.
*   **2.4.4 Migration Path:** Start with Polars, convert to Pandas at the boundary when needed.
    *   **Pandas is not dead — it's the wrong default for new projects** 

### 2.5 Data Cleaning & Preprocessing
*   **2.5.1 Missing Data:** Detection, imputation (mean, median, mode, KNN, iterative).
*   **2.5.2 Outliers:** Z-score, IQR, isolation forest, DBSCAN.
*   **2.5.3 Scaling & Normalization:** StandardScaler, MinMaxScaler, RobustScaler, Log transform.
*   **2.5.4 Encoding:** One-hot, label encoding, target encoding, ordinal encoding.
*   **2.5.5 Feature Engineering:** Polynomial features, binning, date extraction, text features.
*   **2.5.6 Data Validation:** `pandera`, `great_expectations`, Pydantic models for schema enforcement.

---

## Tier 3: Data Visualization & Exploration
*Goal: Tell compelling stories with data.*

### 3.1 Static Visualization
*   **3.1.1 Matplotlib:** Low-level control, subplots, customization, publication-quality plots.
*   **3.1.2 Seaborn:** Statistical plots, heatmaps, pair plots, regression plots, built on Matplotlib.
*   **3.1.3 Plotnine:** Grammar of Graphics (ggplot2 for Python).

### 3.2 Interactive Visualization
*   **3.2.1 Plotly:** Interactive charts, dashboards, 3D plots, map visualizations.
*   **3.2.2 Altair:** Declarative visualization (Vega-Lite), excellent for exploratory analysis.
*   **3.2.3 Bokeh:** Server-side interactive visualizations, streaming data.
*   **3.2.4 Holoviews:** High-level declarative plotting, integrates with Datashader for big data.

### 3.3 Specialized Visualization
*   **3.3.1 Geospatial:** `geopandas`, `folium`, `kepler.gl` for maps.
*   **3.3.2 Network Graphs:** `networkx`, `pyvis`, `cytoscape`.
*   **3.3.3 Big Data Rendering:** `datashader` — render billions of points interactively.

### 3.4 Dashboards & Reporting
*   **3.4.1 Streamlit:** Rapid prototyping, simple apps, ML model demos.
*   **3.4.2 Dash (Plotly):** Production dashboards, callbacks, multi-page apps.
*   **3.4.3 Gradio:** ML model interfaces, HuggingFace integration.
*   **3.4.4 Evidence:** Code-driven BI dashboards — SQL + Markdown → interactive reports.
*   **3.4.5 Quarto:** Reproducible reports, notebooks → HTML/PDF/Word/books 

---

## Tier 4: Machine Learning with scikit-learn
*Goal: Build robust, interpretable ML models.*

### 4.1 scikit-learn Foundations
*   **4.1.1 Estimator API:** `fit()`, `predict()`, `transform()`, `fit_transform()`.
*   **4.1.2 Pipelines:** `Pipeline` — chain preprocessing + model, prevent data leakage.
*   **4.1.3 Cross-Validation:** `KFold`, `StratifiedKFold`, `TimeSeriesSplit`, `cross_val_score`.
*   **4.1.4 Hyperparameter Tuning:** `GridSearchCV`, `RandomizedSearchCV`, `BayesSearchCV`.
*   **4.1.5 Model Persistence:** `joblib`, `pickle` — save and load trained models.
*   **4.1.6 New in 2026:** Array API support (beyond NumPy), native Pandas DataFrame support, smarter meta-estimators for missing data, sparse array format transition 

### 4.2 Supervised Learning
*   **4.2.1 Regression:** Linear Regression, Ridge, Lasso, Elastic Net, Polynomial Regression, SVR, Decision Trees, Random Forest, Gradient Boosting (XGBoost, LightGBM, CatBoost).
*   **4.2.2 Classification:** Logistic Regression, SVM, Naive Bayes, KNN, Decision Trees, Random Forest, Gradient Boosting.
*   **4.2.3 Evaluation Metrics:** MSE, RMSE, MAE, R² (regression); Accuracy, Precision, Recall, F1, ROC-AUC, Log Loss (classification).
*   **4.2.4 Imbalanced Data:** SMOTE, class weights, threshold tuning, cost-sensitive learning.

### 4.3 Unsupervised Learning
*   **4.3.1 Clustering:** K-Means, DBSCAN, Hierarchical, Gaussian Mixture, Spectral Clustering.
*   **4.3.2 Dimensionality Reduction:** PCA, t-SNE, UMAP, LDA, Autoencoders.
*   **4.3.3 Anomaly Detection:** Isolation Forest, One-Class SVM, Local Outlier Factor.
*   **4.3.4 Association Rules:** Apriori, FP-Growth.

### 4.4 Model Interpretability
*   **4.4.1 SHAP:** `shap` library — global and local feature importance.
*   **4.4.2 LIME:** Local interpretable model-agnostic explanations.
*   **4.4.3 Permutation Importance:** `permutation_importance` from sklearn.
*   **4.4.4 Partial Dependence Plots:** `PartialDependenceDisplay`.

---

## Tier 5: Deep Learning with PyTorch
*Goal: Build and train neural networks from scratch to production.*

### 5.1 PyTorch Foundations
*   **5.1.1 Tensors:** Creation, operations, GPU acceleration (`cuda`, `mps`), broadcasting.
*   **5.1.2 Autograd:** Automatic differentiation, `backward()`, `grad`, computation graphs.
*   **5.1.3 `nn.Module`:** Defining models, layers, forward pass.
*   **5.1.4 Optimizers:** SGD, Adam, AdamW, RMSprop, learning rate schedulers.
*   **5.1.5 Loss Functions:** MSE, CrossEntropy, BCE, custom losses.
*   **5.1.6 Data Loading:** `Dataset`, `DataLoader`, transforms, custom collate functions.

### 5.2 PyTorch 2.7+ Advanced Features
*   **5.2.1 `torch.compile`:** JIT compilation for 2x speedup — `model = torch.compile(model)`.
*   **5.2.2 Mega Cache:** Portable caching for `torch.compile` artifacts — save on one machine, load on another 
*   **5.2.3 FlexAttention:** Custom attention kernels without writing CUDA — PageAttention, GQA, PagedAttention support 
*   **5.2.4 NVIDIA Blackwell Support:** CUDA 12.8, pre-built wheels for Blackwell GPUs 
*   **5.2.5 Context Parallel:** Distributed attention for long sequences 
*   **5.2.6 `weights_only=True` Default:** Security improvement for `torch.load()` — backward compatibility break, update legacy code 
*   **5.2.7 Python 3.14 Support:** Preview available in PyTorch 2.9 

### 5.3 Neural Network Architectures
*   **5.3.1 CNNs:** Conv2d, MaxPool, BatchNorm, ResNet, EfficientNet, Vision Transformers (ViT).
*   **5.3.2 RNNs / LSTMs / GRUs:** Sequential modeling, bidirectional, attention mechanisms.
*   **5.3.3 Transformers:** Self-attention, multi-head attention, positional encoding, BERT, GPT architecture.
*   **5.3.4 GANs:** Generator, Discriminator, training dynamics, mode collapse.
*   **5.3.5 Diffusion Models:** Forward/reverse diffusion, U-Net, DDPM, Stable Diffusion.
*   **5.3.6 Graph Neural Networks:** GCN, GAT, GraphSAGE for relational data.

### 5.4 Training Best Practices
*   **5.4.1 Mixed Precision:** `torch.cuda.amp` / `torch.amp` — FP16/BF16 for faster training.
*   **5.4.2 Distributed Training:** `DistributedDataParallel` (DDP), `FullyShardedDataParallel` (FSDP).
*   **5.4.3 Gradient Accumulation:** Simulate larger batch sizes on limited GPU memory.
*   **5.4.4 Checkpointing:** Save best model, early stopping, resume training.
*   **5.4.5 Experiment Tracking:** Weights & Biases, TensorBoard, MLflow.

---

## Tier 6: Natural Language Processing (NLP)
*Goal: Process, understand, and generate human language.*

### 6.1 Traditional NLP
*   **6.1.1 Text Preprocessing:** Tokenization, stemming, lemmatization, stop words, regex.
*   **6.1.2 Feature Extraction:** Bag of Words, TF-IDF, N-grams, Word2Vec, GloVe.
*   **6.1.3 Sequence Models:** RNNs, LSTMs, BiLSTMs for text classification, NER.

### 6.2 Transformers & HuggingFace Ecosystem
*   **6.2.1 HuggingFace Transformers:** `AutoModel`, `AutoTokenizer`, `AutoConfig` — 300,000+ pretrained models 
*   **6.2.2 Tokenization:** BPE, WordPiece, SentencePiece, `tokenizers` library.
*   **6.2.3 Fine-Tuning with Trainer API:** `TrainingArguments`, `Trainer`, callbacks, evaluation 
*   **6.2.4 PEFT (Parameter-Efficient Fine-Tuning):**
    *   **LoRA:** Train 0.1–1% of parameters — `LoraConfig`, `get_peft_model()`.
    *   **QLoRA:** 4-bit quantization + LoRA — fine-tune 33B models on 24GB GPU 
    *   **Prefix-Tuning / IA3:** Alternative PEFT methods.
*   **6.2.5 TRL (Transformer Reinforcement Learning):** SFT, DPO, PPO for alignment.
*   **6.2.6 Model Deployment:** `pipeline()`, ONNX export, `optimum` for quantization, Inference Endpoints 

### 6.3 LLM Applications
*   **6.3.1 Prompt Engineering:** Zero-shot, few-shot, chain-of-thought, ReAct.
*   **6.3.2 Structured Output:** `instructor` library — Pydantic schemas for LLM responses.
*   **6.3.3 Agents:** LangChain, LangGraph, CrewAI, smolagents — autonomous agent systems.
*   **6.3.4 Guardrails:** Input/output validation, content filtering, safety checks.

---

## Tier 7: RAG vs Fine-Tuning — The 2026 Decision Framework
*Goal: Choose the right LLM customization strategy for your use case.*

### 7.1 Decision Tree (Stop at First "Yes")
1. **Does the answer depend on data that changes?** → **RAG** (policies, prices, product specs) 
2. **Do you need to cite sources or pass an audit?** → **RAG** (provenance, citations) 
3. **Is the problem a fixed output schema and prompting alone is unreliable?** → **Fine-Tune** (strict JSON, regulatory forms) 
4. **Do you need consistent tone, persona, or domain terminology?** → **Fine-Tune** (style is behavior, not fact) 
5. **Do you need a small model to match a larger one for cost/latency?** → **Fine-Tune** (distillation) 
6. **Otherwise** → **RAG**, then revisit fine-tuning for residual behaviors 

### 7.2 RAG Implementation
*   **7.2.1 Document Chunking:** Semantic chunking, hierarchical chunking, contextual retrieval (prepend summary per chunk) — **avoid naive fixed-size chunking** 
*   **7.2.2 Hybrid Retrieval:** Vector similarity + BM25 lexical search — **vector-only top-k is the largest preventable quality cap** 
*   **7.2.3 Reranking:** Cross-encoder reranker over top 20–50 candidates — watch for 512 token truncation limits 
*   **7.2.4 Vector Databases:** pgvector (<50M vectors), Pinecone (managed), Weaviate (hybrid search), Qdrant (filtering), Milvus (billion-scale) 
*   **7.2.5 Evaluation:** Ragas for metrics, DeepEval for CI/CD quality gates — **set up eval harness in week one** 

### 7.3 Fine-Tuning Implementation
*   **7.3.1 When to Fine-Tune:** Form, not facts. Style, tone, schema compliance, structured output — **never fine-tune to fix knowledge gaps** 
*   **7.3.2 LoRA/QLoRA Only:** Full fine-tunes are slower, more expensive, harder to roll back — **start with LoRA** 
*   **7.3.3 Data Requirements:** 200–500 curated examples often enough with LoRA — quality beats quantity 
*   **7.3.4 Fine-Tune Checklist:** All five must be "yes" before starting:
    1. Eval exists and prompt + RAG baseline fails it
    2. Failure is about behavior, not missing knowledge
    3. Few hundred high-quality examples available
    4. Owner for adapter lifecycle for 12+ months
    5. Ongoing ops cost justified by performance gain 

### 7.4 The Winning Pattern: Hybrid (Fine-Tune + RAG)
*   **7.4.1 Fine-Tune the Interface:** Query rewriter, grounded-answer format, refusal behavior, reranker.
*   **7.4.2 Retrieve the Content:** Everything that changes, everything customer-specific, everything that needs citation.
*   **7.4.3 Example:** LoRA adapter for tone + structured citations; RAG pipeline for knowledge base. Adapter updates quarterly; index updates continuously 

---

## Tier 8: MLOps & Production ML
*Goal: Ship models reliably and maintain them in production.*

### 8.1 MLOps Best Practices (2026)
*   **8.1.1 Version Everything:** Code, data, models, environments, hyperparameters — not just code 
*   **8.1.2 Automated Gates:** Data validation gates before training, model evaluation gates before deployment 
*   **8.1.3 Monitoring & Alerting:** Model drift (PSI > 0.2 moderate, > 0.3 high), prediction distribution, accuracy on labeled samples 
*   **8.1.4 Retraining Strategy:** Weekly scheduled retraining, conditional deployment on quality threshold (e.g., accuracy > 0.85) 
*   **8.1.5 Start Simple:** Don't adopt a full platform before you have a model in production 

### 8.2 MLOps Tools
*   **8.2.1 Experiment Tracking:** MLflow, Weights & Biases, Neptune.
*   **8.2.2 Model Registry:** MLflow Model Registry, DVC.
*   **8.2.3 Feature Store:** Feast, Tecton — share features across models.
*   **8.2.4 Model Serving:** BentoML (framework-agnostic, Bento format, adaptive batching), KServe (K8s-native, serverless), FastAPI + Docker 
*   **8.2.5 Monitoring:** Evidently, WhyLabs, Arize — data drift, model drift, performance degradation.
*   **8.2.6 CI/CD for ML:** GitHub Actions, GitLab CI — data validation, model tests, deployment pipelines.

### 8.3 LLMOps (LLM Operations)
*   **8.3.1 Prompt Management:** Versioning, A/B testing, prompt registries.
*   **8.3.2 RAG Observability:** LangSmith, Langfuse — trace queries, retrieval, generation.
*   **8.3.3 Cost Optimization:** Token usage tracking, model routing (small vs large), caching.
*   **8.3.4 Evaluation:** LLM-as-a-judge, human evaluation, automated benchmarks.

### 8.4 Team Size Tooling Framework
*   **Solo / 2-3 person:** MLflow + DVC + BentoML or FastAPI. Don't adopt a platform yet 
*   **10-30 person org:** One orchestrator (Kubeflow or Prefect), MLflow/W&B, Feast, Evidently 
*   **Enterprise / regulated:** SageMaker or Vertex AI — model cards, lineage, approval workflows, audit trails 
*   **LLM products:** Add LangSmith/Langfuse on top of classical MLOps 

---

## Tier 9: Specialized Domains
*Goal: Apply data science to specific industries and problem types.*

### 9.1 Computer Vision
*   **9.1.1 Image Classification:** ResNet, EfficientNet, ConvNeXt, ViT.
*   **9.1.2 Object Detection:** YOLO, DETR, Faster R-CNN.
*   **9.1.3 Segmentation:** U-Net, SAM (Segment Anything), Mask R-CNN.
*   **9.1.4 OCR:** Tesseract, EasyOCR, PaddleOCR.
*   **9.1.5 Video Analysis:** Action recognition, temporal modeling.

### 9.2 Time Series
*   **9.2.1 Forecasting:** ARIMA, SARIMA, Prophet, N-BEATS, N-HiTS, Temporal Fusion Transformer.
*   **9.2.2 Anomaly Detection:** Statistical methods, isolation forest, LSTM autoencoders.
*   **9.2.3 Libraries:** `statsmodels`, `sktime`, `darts`, `gluonts`.

### 9.3 Recommender Systems
*   **9.3.1 Collaborative Filtering:** User-based, item-based, matrix factorization (SVD, NMF).
*   **9.3.2 Content-Based:** TF-IDF, embeddings, feature similarity.
*   **9.3.3 Deep Learning:** Neural Collaborative Filtering, Two-Tower models, Sequential recommenders.
*   **9.3.4 Libraries:** `surprise`, `lightfm`, `torchrec`.

### 9.4 Geospatial Data Science
*   **9.4.1 GIS Tools:** GeoPandas, Rasterio, Xarray.
*   **9.4.2 Spatial Analysis:** Buffering, intersection, spatial joins.
*   **9.4.3 Visualization:** Folium, Kepler.gl, Deck.gl.

---

## Tier 10: Cloud, Scaling & Big Data
*Goal: Handle data at enterprise scale.*

### 10.1 Cloud Platforms
*   **10.1.1 AWS:** SageMaker (training, deployment, pipelines), EC2, S3, Athena, EMR, Glue.
*   **10.1.2 GCP:** Vertex AI, BigQuery, Dataflow, Cloud Storage, AutoML.
*   **10.1.3 Azure:** Azure ML, Databricks, Synapse Analytics, Blob Storage.

### 10.2 Big Data Processing
*   **10.2.1 Spark:** PySpark, Spark SQL, MLlib, Structured Streaming.
*   **10.2.2 Dask:** Parallel computing, distributed DataFrames, delayed computations.
*   **10.2.3 Ray:** Distributed training, hyperparameter tuning, reinforcement learning, serve.
*   **10.2.4 Polars + Lazy:** Single-machine parallel processing, streaming for out-of-core.

### 10.3 Data Pipelines
*   **10.3.1 Orchestration:** Apache Airflow, Prefect, Dagster, Mage.
*   **10.3.2 ETL/ELT:** dbt, Fivetran, Airbyte.
*   **10.3.3 Streaming:** Kafka, Flink, Spark Streaming, Redpanda.

---

## Tier 11: Ethics, Governance & Communication
*Goal: Build responsible AI and communicate effectively.*

### 11.1 AI Ethics & Fairness
*   **11.1.1 Bias Detection:** Demographic parity, equalized odds, disparate impact.
*   **11.1.2 Fairness Libraries:** `fairlearn`, `aif360`, `aequitas`.
*   **11.1.3 Explainability:** SHAP, LIME, counterfactual explanations.
*   **11.1.4 Privacy:** Differential privacy, federated learning, data anonymization.

### 11.2 Governance & Compliance
*   **11.2.1 Model Cards:** Document model purpose, performance, limitations.
*   **11.2.2 Data Lineage:** Track data origin, transformations, usage.
*   **11.2.3 Regulatory Compliance:** GDPR (right to explanation), HIPAA, EU AI Act.
*   **11.2.4 Audit Trails:** Versioned experiments, reproducible pipelines.

### 11.3 Communication & Storytelling
*   **11.3.1 Data Storytelling:** Narrative structure, audience awareness, visual hierarchy.
*   **11.3.2 Stakeholder Communication:** Translate technical results to business impact.
*   **11.3.3 Documentation:** READMEs, model documentation, architecture decision records.
*   **11.3.4 Presentation Skills:** Jupyter → slides, interactive dashboards, Quarto reports.

---

## 🚀 Quick-Start: Your First Modern Data Science Project

```bash
# 1. Install uv
curl -LsSf https://astral.sh/uv/install.sh | sh

# 2. Create project
mkdir mydatascience && cd mydatascience
uv init --python 3.14
uv add polars duckdb scikit-learn matplotlib seaborn
uv add --dev pytest ruff jupyter marimo

# 3. Explore with Marimo
uv run marimo edit

# 4. Hybrid workflow example
cat > analysis.py << 'EOF'
import polars as pl
import duckdb

# DuckDB for heavy SQL lifting
result = duckdb.sql("""
    SELECT region, SUM(revenue) as total
    FROM 'sales_data/*.parquet'
    GROUP BY region
    ORDER BY total DESC
""").pl()

# Polars for transformations
df = (
    result
    .filter(pl.col("total") > 100000)
    .with_columns((pl.col("total") / 1000).alias("total_k"))
)

print(df)
EOF

uv run python analysis.py
```

---

## Key Changes from Traditional Data Science Tutorials

| Area | Legacy (Pre-2024) | Modern 2026 |
|------|-------------------|-------------|
| **Package Management** | pip, conda, requirements.txt | **`uv`** — 10–100x faster, lockfiles  |
| **Linting** | flake8, Black, isort | **`Ruff`** — all-in-one, faster than Black alone  |
| **Type Checking** | mypy | **`ty`** — Rust-based, faster on large codebases  |
| **Notebooks** | Jupyter (hidden state, JSON) | **`Marimo`** — reactive, pure Python, deployable  |
| **DataFrames** | Pandas (single-thread) | **`Polars`** — 5–20x faster, multi-core, lazy  |
| **SQL Analytics** | SQLite, PostgreSQL | **`DuckDB`** — embedded, queries files directly  |
| **Hybrid Stack** | Pandas-only | **DuckDB → Polars → Pandas** — each tool's sweet spot  |
| **PyTorch** | 2.0, basic eager mode | **2.7+** — `torch.compile`, FlexAttention, Mega Cache  |
| **Fine-Tuning** | Full fine-tunes, thousands of examples | **LoRA/QLoRA** — 0.1% params, 200–500 examples  |
| **LLM Strategy** | Fine-tune everything | **RAG default, fine-tune for behavior** — hybrid wins  |
| **MLOps** | Manual deployment | **MLflow + BentoML + monitoring from day one**  |
| **Reports** | Jupyter exports, PowerPoint | **`Quarto`** — reproducible, code-driven docs  |
| **Dashboards** | Tableau, Power BI | **`Evidence`** — code-driven, Git-versioned BI  |

This roadmap positions you to build **modern, high-performance data science workflows** — from exploratory analysis with the hybrid Polars/DuckDB stack to production LLM systems with RAG + fine-tuning — using the 2026 ecosystem's best practices. Let me know if you want me to expand any tier into a full tutorial or project-based learning path!