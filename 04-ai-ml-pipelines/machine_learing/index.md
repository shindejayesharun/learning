Here is your **comprehensive, modernized Machine Learning Learning Roadmap for 2026**, built with the same granular depth as your Python, Django, FastAPI, Flask, Database, and Data Science roadmaps. It incorporates scikit-learn 1.7, the XGBoost/LightGBM/CatBoost decision framework, MLOps best practices, LLMOps, and the latest production deployment patterns.

---

# 🤖 The Ultimate Machine Learning Roadmap 2026
*From First Model to Production AI Systems*

---

## Tier 0: Modern Environment & Tooling Setup
*Goal: Master the 2026 ML toolchain before training your first model.*

### 0.1 The Modern Python + ML Toolchain
*   **0.1.1 `uv` for ML Projects**
    *   `uv init --python 3.14` — pin modern Python.
    *   `uv add scikit-learn xgboost lightgbm catboost` — install core ML libraries in seconds.
    *   `uv add --dev pytest ruff mypy jupyter` — dev dependencies.
    *   `uv.lock` for deterministic, reproducible environments.
    *   **10–100x faster than pip** — written in Rust by Astral 
*   **0.1.2 `Ruff` — All-in-One Linting & Formatting**
    *   Replaces flake8, Black, isort, pyupgrade, pydocstyle.
    *   900+ rules, runs faster than Black alone 
*   **0.1.3 `ty` — Rust-Based Type Checking**
    *   From Astral (uv team), faster than mypy and pyright on large codebases 
*   **0.1.4 `Marimo` — Reactive Notebooks**
    *   Replaces Jupyter — reactive execution, pure Python `.py` files, deployable as apps 
*   **0.1.5 Experiment Tracking Setup**
    *   MLflow, Weights & Biases, or Neptune — start tracking from day one 

---

## Tier 1: ML Foundations & Theory
*Goal: Understand the mathematical and conceptual foundations of machine learning.*

### 1.1 Types of Machine Learning
*   **1.1.1 Supervised Learning:** Labeled data — regression (continuous targets) and classification (discrete labels).
*   **1.1.2 Unsupervised Learning:** Unlabeled data — clustering, dimensionality reduction, anomaly detection.
*   **1.1.3 Semi-Supervised Learning:** Small labeled + large unlabeled dataset.
*   **1.1.4 Reinforcement Learning:** Agent learns through environment interaction and reward signals.
*   **1.1.5 Self-Supervised Learning:** Pretext tasks generate labels from data itself — foundation of modern NLP/vision.

### 1.2 Core Concepts
*   **1.2.1 Bias-Variance Tradeoff:** Underfitting (high bias) vs overfitting (high variance), model complexity.
*   **1.2.2 Train/Validation/Test Split:** Typical ratios (70/15/15, 80/10/10), stratified sampling.
*   **1.2.3 Cross-Validation:** K-Fold, Stratified K-Fold, Leave-One-Out, Time Series Split.
*   **1.2.4 Evaluation Metrics:**
    *   **Regression:** MSE, RMSE, MAE, R², MAPE, RMSLE.
    *   **Classification:** Accuracy, Precision, Recall, F1, ROC-AUC, PR-AUC, Log Loss, Cohen's Kappa.
    *   **Ranking:** NDCG, MAP, MRR.
*   **1.2.5 Loss Functions:** MSE, MAE, Huber, Log Loss, Hinge Loss, Custom Losses.
*   **1.2.6 Regularization:** L1 (Lasso), L2 (Ridge), Elastic Net, Dropout, Early Stopping.

### 1.3 Feature Engineering
*   **1.3.1 Feature Scaling:** StandardScaler, MinMaxScaler, RobustScaler, Log transform.
*   **1.3.2 Encoding Categoricals:** One-hot, Label encoding, Target encoding, Ordinal encoding, Frequency encoding.
*   **1.3.3 Feature Creation:** Polynomial features, interaction terms, date extraction, binning.
*   **1.3.4 Feature Selection:** Filter methods, wrapper methods (RFE), embedded methods (Lasso, feature importance).
*   **1.3.5 Dimensionality Reduction:** PCA, t-SNE, UMAP, LDA, Autoencoders.
*   **1.3.6 Handling Imbalanced Data:** SMOTE, ADASYN, class weights, threshold tuning, focal loss.
*   **1.3.7 Feature Stores:** Centralized feature management — offline (batch training) and online (real-time serving) stores 

---

## Tier 2: Classical ML with scikit-learn
*Goal: Master the workhorse library for traditional machine learning.*

### 2.1 scikit-learn 1.7 (2026)
*   **2.1.1 Array API Support:** Native support for PyTorch, CuPy, JAX tensors — GPU acceleration without code changes 
*   **2.1.2 Metadata Routing:** Advanced parameter passing through pipelines and cross-validation 
*   **2.1.3 HTML Visualization:** Full parameter list in Jupyter, highlighting non-default values, copy button for qualified names 
*   **2.1.4 ROC from CV Results:** `RocCurveDisplay.from_cv_results()` — automatic multi-fold ROC curves 
*   **2.1.5 MLP Enhancements:** Poisson loss, sample weights for neural networks 
*   **2.1.6 Sparse Array Migration:** All estimators now accept `scipy.sparse` arrays (preparing for SciPy transition) 

### 2.2 Linear Models
*   **2.2.1 Linear Regression:** OLS, assumptions, diagnostics.
*   **2.2.2 Regularized Regression:** Ridge, Lasso, Elastic Net — cross-validated versions (`RidgeCV`, `LassoCV`).
*   **2.2.3 Logistic Regression:** Binary and multiclass, `solver` selection, `class_weight`.
*   **2.2.4 SVM:** Linear, RBF, polynomial kernels — `SVC`, `SVR`, `LinearSVC`.

### 2.3 Tree-Based Models
*   **2.3.1 Decision Trees:** `DecisionTreeClassifier`/`Regressor`, Gini vs Entropy, pruning.
*   **2.3.2 Random Forest:** Bagging, `RandomForestClassifier`/`Regressor`, out-of-bag error.
*   **2.3.3 Extra Trees:** `ExtraTreesClassifier` — more randomized, faster training.
*   **2.3.4 Gradient Boosting (sklearn):** `GradientBoostingClassifier`, `HistGradientBoostingClassifier`.

### 2.4 Ensemble Methods
*   **2.4.1 Voting:** Hard voting, soft voting — `VotingClassifier`.
*   **2.4.2 Stacking:** `StackingClassifier`/`Regressor` — meta-learner on base predictions.
*   **2.4.3 Bagging & Boosting:** `BaggingClassifier`, `AdaBoostClassifier`.

### 2.5 Unsupervised Learning
*   **2.5.1 Clustering:** K-Means, DBSCAN, Hierarchical, Gaussian Mixture, Spectral Clustering.
*   **2.5.2 Dimensionality Reduction:** PCA, Kernel PCA, t-SNE, UMAP, NMF.
*   **2.5.3 Anomaly Detection:** Isolation Forest, One-Class SVM, Local Outlier Factor.

### 2.6 Model Selection & Tuning
*   **2.6.1 Grid Search:** `GridSearchCV` — exhaustive search.
*   **2.6.2 Random Search:** `RandomizedSearchCV` — more efficient for large spaces.
*   **2.6.3 Bayesian Optimization:** `BayesSearchCV` (scikit-optimize), Optuna — smarter search.
*   **2.6.4 Halving Search:** `HalvingGridSearchCV` — successive halving for speed.
*   **2.6.5 Pipelines:** `Pipeline` — chain preprocessing + model, prevent data leakage.
*   **2.6.6 Custom Scorers:** `make_scorer` for business-metric optimization.

---

## Tier 3: Gradient Boosting — XGBoost, LightGBM, CatBoost
*Goal: Choose and optimize the right gradient boosting library for your data.*

### 3.1 The Honest Decision Framework (2026)
Each library was built to fix a specific problem the previous one didn't solve. Understanding this changes how you choose :

| Library | Problem Solved | Best For | Key Innovation |
|---------|---------------|----------|----------------|
| **XGBoost** | Scalability & regularization of classical GBM | General-purpose, competitions, maximum compatibility | Second-order optimization, native regularization, parallel processing  |
| **LightGBM** | Training speed on large, high-dimensional data | >100K rows, >50 features, speed-critical | GOSS (Gradient-based One-Side Sampling), EFB (Exclusive Feature Bundling), leaf-wise growth — **up to 20x faster**  |
| **CatBoost** | Statistical bias in ordered boosting, categorical handling | Categorical-heavy data, limited tuning time, production defaults | Ordered boosting, symmetric trees, **untuned baseline often outperforms tuned XGBoost/LightGBM**  |

### 3.2 XGBoost Deep Dive
*   **3.2.1 Core Parameters:** `max_depth`, `learning_rate`, `n_estimators`, `subsample`, `colsample_bytree`.
*   **3.2.2 Regularization:** `reg_alpha` (L1), `reg_lambda` (L2), `gamma` (min loss reduction).
*   **3.2.3 Missing Values:** Native handling — no imputation needed.
*   **3.2.4 Monotonic Constraints:** Enforce monotonic relationships.
*   **3.2.5 Custom Objectives:** Define your own loss function and evaluation metric.
*   **3.2.6 When to Use:** Maximum compatibility, edge deployment, large existing ecosystem 

### 3.3 LightGBM Deep Dive
*   **3.3.1 Core Parameters:** `num_leaves` (primary complexity control, not `max_depth`), `learning_rate`, `n_estimators`, `min_child_samples`.
*   **3.3.2 GOSS:** Keeps all large-gradient instances, samples small-gradient ones — bounded error approximation 
*   **3.3.3 EFB:** Bundles sparse, mutually exclusive features — reduces effective feature count 
*   **3.3.4 Leaf-wise Growth:** Lower training loss with fewer splits, but overfits more on small data — control with `num_leaves` 
*   **3.3.5 Categorical Features:** `categorical_feature` parameter — specify as integers.
*   **3.3.6 When to Use:** Large datasets, many features, need for speed, extensive hyperparameter search 

### 3.4 CatBoost Deep Dive
*   **3.4.1 Core Parameters:** `depth` (symmetric tree depth), `learning_rate`, `iterations`, `l2_leaf_reg`.
*   **3.4.2 Ordered Boosting:** Reduces prediction shift bias — more reliable gradient estimates from the start 
*   **3.4.3 Categorical Handling:** Automatic target encoding with ordered boosting — no manual encoding, no data leakage 
*   **3.4.4 Symmetric Trees:** All same-depth nodes use same feature/split — extremely fast inference 
*   **3.4.5 When to Use:** Categorical-rich data, limited tuning time, need strong baseline fast, production inference speed 

### 3.5 Hyperparameter Tuning for All Three
*   **3.5.1 Most Important Parameters (All):** Learning rate + n_estimators (interacting), tree complexity (`max_depth`/`num_leaves`/`depth`), regularization (`reg_lambda`/`l2_leaf_reg`), subsampling, colsample.
*   **3.5.2 Strategy:** Set low learning rate (0.01–0.05), use early stopping, then tune complexity and regularization.
*   **3.5.3 Bayesian Optimization:** TPE (Tree-structured Parzen Estimator) outperforms random search — use Optuna or scikit-optimize 
*   **3.5.4 Benchmark Reality:** After proper tuning, all three perform very similarly — **pick one and tune it properly rather than benchmarking all three** 

---

## Tier 4: Deep Learning with PyTorch
*Goal: Build and train neural networks for complex pattern recognition.*

### 4.1 PyTorch Foundations
*   **4.1.1 Tensors:** Creation, operations, GPU acceleration (`cuda`, `mps`), broadcasting, indexing.
*   **4.1.2 Autograd:** Automatic differentiation, `backward()`, `grad`, computation graphs, `no_grad()`.
*   **4.1.3 `nn.Module`:** Defining models, layers, `forward()`, parameter management.
*   **4.1.4 Optimizers:** SGD (with momentum, Nesterov), Adam, AdamW, RMSprop, Adagrad, learning rate schedulers.
*   **4.1.5 Loss Functions:** MSE, CrossEntropy, BCE, NLLLoss, custom losses.
*   **4.1.6 Data Loading:** `Dataset`, `DataLoader`, transforms, custom collate functions, `pin_memory`, `num_workers`.

### 4.2 PyTorch 2.7+ Advanced Features
*   **4.2.1 `torch.compile`:** JIT compilation for ~2x speedup — `model = torch.compile(model)` 
*   **4.2.2 Mega Cache:** Portable caching for `torch.compile` artifacts — save on one machine, load on another 
*   **4.2.3 FlexAttention:** Custom attention kernels without writing CUDA — PageAttention, GQA, PagedAttention support 
*   **4.2.4 NVIDIA Blackwell Support:** CUDA 12.8, pre-built wheels for Blackwell GPUs 
*   **4.2.5 Context Parallel:** Distributed attention for long sequences 
*   **4.2.6 `weights_only=True` Default:** Security improvement for `torch.load()` — update legacy code 
*   **4.2.7 Python 3.14 Support:** Preview available in PyTorch 2.9 

### 4.3 Neural Network Architectures
*   **4.3.1 CNNs:** Conv2d, MaxPool, BatchNorm, Dropout, ResNet blocks, EfficientNet, Vision Transformers (ViT).
*   **4.3.2 RNNs / LSTMs / GRUs:** Sequential modeling, bidirectional, attention mechanisms.
*   **4.3.3 Transformers:** Self-attention, multi-head attention, positional encoding, encoder-decoder, BERT, GPT architecture.
*   **4.3.4 GANs:** Generator, Discriminator, training dynamics, mode collapse, WGAN, StyleGAN.
*   **4.3.5 Diffusion Models:** Forward/reverse diffusion, U-Net, DDPM, Stable Diffusion, latent diffusion.
*   **4.3.6 Graph Neural Networks:** GCN, GAT, GraphSAGE for relational data.

### 4.4 Training Best Practices
*   **4.4.1 Mixed Precision:** `torch.cuda.amp` / `torch.amp` — FP16/BF16 for faster training, less memory.
*   **4.4.2 Distributed Training:** `DistributedDataParallel` (DDP), `FullyShardedDataParallel` (FSDP), DeepSpeed.
*   **4.4.3 Gradient Accumulation:** Simulate larger batch sizes on limited GPU memory.
*   **4.4.4 Checkpointing:** Save best model, early stopping, resume training.
*   **4.4.5 Experiment Tracking:** Weights & Biases, TensorBoard, MLflow — log metrics, hyperparameters, artifacts.

---

## Tier 5: Model Interpretability & Explainability
*Goal: Understand, debug, and justify model decisions — now legally required in many jurisdictions.*

### 5.1 Why Explainability Matters (2026)
The EU AI Act's August 2026 compliance deadline makes explainability a **legal obligation** for high-risk AI systems. Beyond compliance, teams that explain models debug faster, catch bias earlier, and build stakeholder trust 

### 5.2 Global Explanations
*   **5.2.1 Feature Importance:** Built-in (`feature_importances_`), permutation importance.
*   **5.2.2 Partial Dependence Plots (PDP):** `PartialDependenceDisplay` — how features affect prediction on average.
*   **5.2.3 Accumulated Local Effects (ALE):** More accurate than PDP when features are correlated.
*   **5.2.4 SHAP Summary Plots:** Beeswarm, bar plots — global feature importance with directionality.

### 5.3 Local Explanations
*   **5.3.1 SHAP (SHapley Additive exPlanations):**
    *   **TreeSHAP:** Polynomial time for tree-based models — efficient, exact.
    *   **KernelSHAP:** Model-agnostic, slower — works for any model.
    *   **DeepSHAP:** For neural networks.
    *   **SHAP 0.51.0 (March 2026):** Latest features, performance improvements 
    *   Store SHAP values alongside predictions, generate beeswarm plots for global documentation 
*   **5.3.2 LIME (Local Interpretable Model-agnostic Explanations):**
    *   Model-agnostic — treats any model as black box.
    *   Fast enough for real-time use when approximate answers suffice.
    *   Best for: any model, quick explanations, when SHAP is too slow 
*   **5.3.3 Counterfactual Explanations:** DiCE — "What would need to change for a different outcome?"
    *   Log counterfactuals for adverse decisions (loan denials, etc.) 

### 5.4 When to Use Which
*   **Tree-based models:** Start with TreeSHAP — most efficient, theoretically grounded.
*   **Neural networks / any model:** LIME for speed, DeepSHAP/KernelSHAP for accuracy.
*   **Regulatory compliance:** SHAP for documentation, DiCE for adverse action notices 

---

## Tier 6: MLOps — From Notebook to Production
*Goal: Ship models reliably and maintain them in production.*

### 6.1 MLOps Core Principles (2026)
MLOps in 2026 is no longer optional — it's the foundation for scalable, secure, compliant AI systems 

*   **6.1.1 Version Everything:** Code, data, models, environments, hyperparameters — not just code 
*   **6.1.2 Automated Gates:** Data validation before training, model evaluation before deployment 
*   **6.1.3 Monitoring & Alerting:** Model drift (PSI > 0.2 moderate, > 0.3 high), prediction distribution, accuracy on labeled samples 
*   **6.1.4 Retraining Strategy:** Weekly scheduled retraining, conditional deployment on quality threshold (e.g., accuracy > 0.85) 
*   **6.1.5 Start Simple:** Don't adopt a full platform before you have a model in production 

### 6.2 Experiment Tracking & Model Registry
*   **6.2.1 MLflow:** Dominates with 55%+ of production ML teams — experiment tracking, model registry, REST serving 
    *   Log parameters, metrics, artifacts.
    *   Model stages: Staging, Production, Archived.
    *   Integration with sklearn, PyTorch, HuggingFace.
*   **6.2.2 Weights & Biases:** Experiment tracking, collaboration, visualization.
*   **6.2.3 Neptune:** Alternative experiment tracker.
*   **6.2.4 DVC:** Data version control — version datasets alongside code 

### 6.3 CI/CD for Machine Learning
*   **6.3.1 Pipeline Structure:**
    ```
    New Code or Data Update
        → CI Trigger (GitHub Actions)
        → Run Tests + Linting + Data Validation
        → Train and Evaluate Model
        → Deploy to Staging → Promote to Production
    ```
    
*   **6.3.2 Tools:** GitHub Actions, Jenkins, GitLab CI — automate linting, tests, container builds, staging deploys 
*   **6.3.3 Critical Insight:** Version control is not just for code — version datasets, labels, hyperparameters, and models using DVC alongside Git 

### 6.4 Model Packaging & Deployment
*   **6.4.1 Containerization:** Docker — package model + dependencies + runtime.
*   **6.4.2 Model Serving:**
    *   **FastAPI:** Lightweight, async — for Python-first serving.
    *   **BentoML:** Framework-agnostic, Bento format, adaptive batching — streamlined API scaffolding 
    *   **MLflow Serving:** REST-based, directly from registry.
    *   **KServe:** Kubernetes-native, serverless model serving.
*   **6.4.3 Batch Inference:** Scheduled jobs, Spark, Dask for large-scale batch scoring.
*   **6.4.4 Edge Deployment:** ONNX, TensorRT, Core ML, TFLite for mobile/edge.

### 6.5 Monitoring & Observability
*   **6.5.1 Metrics:** Prometheus + Grafana for real-time dashboards 
*   **6.5.2 Drift Detection:** EvidentlyAI, WhyLabs, Arize — data drift, model drift, data quality 
*   **6.5.3 Performance Tracking:** Latency, throughput, error rates, prediction distribution.
*   **6.5.4 Automated Retraining:** Trigger retraining when drift detected — close the ML lifecycle loop 

### 6.6 Team Size Tooling Framework
*   **Solo / 2-3 person:** MLflow + DVC + BentoML or FastAPI. Don't adopt a platform yet 
*   **10-30 person org:** One orchestrator (Kubeflow or Prefect), MLflow/W&B, Feast, Evidently 
*   **Enterprise / regulated:** SageMaker or Vertex AI — model cards, lineage, approval workflows, audit trails 

---

## Tier 7: LLMOps — Foundation Model Operations
*Goal: Deploy and manage large language models in production.*

### 7.1 LLM Deployment Challenges (2026)
*   **7.1.1 Model Size:** 7B to 70B+ parameters — requires distributed inference infrastructure 
*   **7.1.2 Inference Cost:** Single LLM API call costs 10–100x more than traditional ML prediction 
*   **7.1.3 Non-Determinism:** Variable outputs — traditional test assertions inadequate 
*   **7.1.4 Hallucination Risk:** Plausible but factually incorrect outputs at any time 
*   **7.1.5 Prompt Sensitivity:** Small prompt changes produce dramatically different behavior 

### 7.2 Model Optimization Before Deployment
*   **7.2.1 Quantization:**
    | Technique | Size Reduction | Speed Gain | Quality Loss |
    |-----------|---------------|------------|--------------|
    | INT8 | ~50% | 1.5–2x | Minimal |
    | INT4 (GPTQ/AWQ) | ~75% | 2–3x | Moderate |
    | GGUF (CPU-friendly) | Variable | Variable | Low |
    
*   **7.2.2 Speculative Decoding:** 2–3x speedup, no quality loss 
*   **7.2.3 Pruning:** 20–40% size reduction, 1.2–1.5x speedup 

### 7.3 Inference Stack Selection
| Framework | Best For |
|-----------|----------|
| **vLLM** | High-throughput serving, Paged Attention |
| **TensorRT-LLM** | NVIDIA GPU optimization, lowest latency |
| **Ollama** | Local/edge deployment, developer use |
| **llama.cpp** | CPU inference, resource-constrained environments |
| **ONNX Runtime** | Cross-platform, multi-framework models |


### 7.4 Cost Control Strategies
*   **7.4.1 Model Routing:** Small fast model (7B) for simple queries, large model for complex ones 
*   **7.4.2 Prompt Caching:** Cache repeated system prompts and context 
*   **7.4.3 Response Streaming:** Improve perceived performance without increasing compute 
*   **7.4.4 Batch Processing:** Group non-time-sensitive requests 
*   **7.4.5 Token Budgeting:** Set `max_tokens` limits per use case, alert on overruns 

### 7.5 LLMOps-Specific Monitoring
| Metric | What It Measures | Tool |
|--------|---------------|------|
| Faithfulness | Output matches source context? | RAGAS, TruLens |
| Answer Relevance | Response relevant to query? | RAGAS |
| Toxicity Score | Harmful content? | Perspective API |
| Hallucination Rate | How often model confabulates? | Arize, LangSmith |
| Latency P95 | 95th percentile response time | Prometheus |
| Cost Per Query | Token spend per request | LangSmith, Helicone |


### 7.6 Prompt Management
*   **7.6.1 Version Control:** Store prompts in Git with semantic versioning 
*   **7.6.2 A/B Testing:** Test prompt variants before full rollout 
*   **7.6.3 Regression Tests:** Automated tests for prompt changes 
*   **7.6.4 Tools:** LangSmith, PromptFlow, Helicone, LangFuse 

---

## Tier 8: Specialized ML Domains
*Goal: Apply ML to specific problem types and industries.*

### 8.1 Computer Vision
*   **8.1.1 Image Classification:** ResNet, EfficientNet, ConvNeXt, Vision Transformers.
*   **8.1.2 Object Detection:** YOLO (v8, v9, v10), DETR, Faster R-CNN, RT-DETR.
*   **8.1.3 Segmentation:** U-Net, SAM (Segment Anything), Mask R-CNN, SAM 2.
*   **8.1.4 OCR:** Tesseract, EasyOCR, PaddleOCR, TrOCR.
*   **8.1.5 Video Analysis:** Action recognition, temporal modeling, video transformers.

### 8.2 Natural Language Processing
*   **8.2.1 Traditional NLP:** Tokenization, stemming, lemmatization, TF-IDF, Word2Vec, GloVe.
*   **8.2.2 Transformers:** BERT, RoBERTa, DeBERTa, T5, GPT architecture.
*   **8.2.3 Fine-Tuning:** Full fine-tune, LoRA, QLoRA, prefix tuning, prompt tuning.
*   **8.2.4 HuggingFace Ecosystem:** 300,000+ pretrained models, `transformers`, `datasets`, `tokenizers`, `accelerate` 
*   **8.2.5 RAG:** Retrieval-Augmented Generation — vector DB + LLM for knowledge-grounded responses.
*   **8.2.6 Agents:** LangChain, LangGraph, CrewAI — autonomous agent systems.

### 8.3 Time Series
*   **8.3.1 Forecasting:** ARIMA, SARIMA, Prophet, N-BEATS, N-HiTS, Temporal Fusion Transformer.
*   **8.3.2 Anomaly Detection:** Statistical methods, isolation forest, LSTM autoencoders.
*   **8.3.3 Libraries:** `statsmodels`, `sktime`, `darts`, `gluonts`, `neuralforecast`.

### 8.4 Recommender Systems
*   **8.4.1 Collaborative Filtering:** User-based, item-based, matrix factorization (SVD, NMF).
*   **8.4.2 Content-Based:** TF-IDF, embeddings, feature similarity.
*   **8.4.3 Deep Learning:** Neural Collaborative Filtering, Two-Tower models, Sequential recommenders.
*   **8.4.4 Libraries:** `surprise`, `lightfm`, `torchrec`, `merlin`.

### 8.5 Reinforcement Learning
*   **8.5.1 Q-Learning:** Tabular, DQN, Double DQN, Dueling DQN.
*   **8.5.2 Policy Gradients:** REINFORCE, A2C, A3C, PPO, TRPO.
*   **8.5.3 Actor-Critic:** SAC, TD3, DDPG.
*   **8.5.4 Model-Based:** MuZero, Dreamer.
*   **8.5.5 Libraries:** `stable-baselines3`, `RLlib`, `cleanrl`.

---

## Tier 9: AutoML & Advanced Techniques
*Goal: Automate model selection and explore cutting-edge methods.*

### 9.1 AutoML
*   **9.1.1 H2O AutoML:** Automated model training, leaderboard, ensemble creation.
*   **9.1.2 AutoGluon:** Multi-layer stacking, time series, NLP, computer vision.
*   **9.1.3 FLAML:** Fast, lightweight AutoML from Microsoft.
*   **9.1.4 TPOT:** Genetic programming for pipeline optimization.
*   **9.1.5 When to Use:** Baseline establishment, rapid prototyping, non-expert users.

### 9.2 Advanced Techniques
*   **9.2.1 Ensemble Methods:** Stacking, blending, snapshot ensembles.
*   **9.2.2 Neural Architecture Search (NAS):** AutoML for neural network design.
*   **9.2.3 Meta-Learning:** Learning to learn, few-shot learning, MAML.
*   **9.2.4 Causal ML:** Causal inference, uplift modeling, DoWhy, EconML.
*   **9.2.5 Probabilistic ML:** Bayesian neural networks, Gaussian processes, PyMC, NumPyro.

---

## Tier 10: Ethics, Fairness & Governance
*Goal: Build responsible AI that earns trust and complies with regulations.*

### 10.1 AI Ethics & Fairness
*   **10.1.1 Bias Detection:** Demographic parity, equalized odds, disparate impact.
*   **10.1.2 Fairness Libraries:** `fairlearn`, `aif360`, `aequitas`.
*   **10.1.3 Explainability:** SHAP, LIME, counterfactuals — now legally required (EU AI Act, August 2026) 
*   **10.1.4 Privacy:** Differential privacy, federated learning, data anonymization, k-anonymity.

### 10.2 Governance & Compliance
*   **10.2.1 Model Cards:** Document model purpose, performance, limitations, intended use.
*   **10.2.2 Data Lineage:** Track data origin, transformations, usage — Databricks Unity Catalog, MLflow.
*   **10.2.3 Regulatory Compliance:**
    *   **EU AI Act (August 2026):** High-risk systems require transparency, human oversight, conformity assessments 
    *   **GDPR:** Right to explanation, data portability, consent management.
    *   **US Fair Credit Reporting Act:** Adverse action notices for automated decisions.
*   **10.2.4 Audit Trails:** Versioned experiments, reproducible pipelines, immutable logs.

---

## 🚀 Quick-Start: Your First Modern ML Project

```bash
# 1. Install uv
curl -LsSf https://astral.sh/uv/install.sh | sh

# 2. Create project
mkdir myml && cd myml
uv init --python 3.14
uv add scikit-learn xgboost lightgbm catboost
uv add --dev pytest ruff mypy jupyter mlflow

# 3. Train a gradient boosting model
cat > train.py << 'EOF'
import mlflow
import mlflow.sklearn
from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.ensemble import GradientBoostingClassifier
from sklearn.metrics import accuracy_score

# Load data
X, y = load_iris(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# Start MLflow run
mlflow.set_experiment("iris-classification")
with mlflow.start_run():
    # Train
    model = GradientBoostingClassifier(n_estimators=100, learning_rate=0.1, random_state=42)
    model.fit(X_train, y_train)
    
    # Evaluate
    y_pred = model.predict(X_test)
    accuracy = accuracy_score(y_test, y_pred)
    cv_scores = cross_val_score(model, X_train, y_train, cv=5)
    
    # Log
    mlflow.log_param("n_estimators", 100)
    mlflow.log_param("learning_rate", 0.1)
    mlflow.log_metric("accuracy", accuracy)
    mlflow.log_metric("cv_mean", cv_scores.mean())
    mlflow.sklearn.log_model(model, "model")
    
    print(f"Accuracy: {accuracy:.4f}, CV Mean: {cv_scores.mean():.4f}")

EOF

uv run python train.py
```

---

## Key Changes from Traditional ML Tutorials

| Area | Legacy (Pre-2024) | Modern 2026 |
|------|-------------------|-------------|
| **Tooling** | pip, conda, requirements.txt | **`uv`** — 10–100x faster, lockfile-based  |
| **Linting** | flake8, Black, isort | **`Ruff`** — all-in-one, 900+ rules  |
| **Type Checking** | mypy | **`ty`** — Rust-based, faster on large codebases  |
| **Notebooks** | Jupyter (hidden state, JSON) | **`Marimo`** — reactive, pure Python, deployable  |
| **scikit-learn** | 1.3, basic Array API | **1.7** — full Array API (PyTorch, CuPy, JAX), metadata routing, HTML viz  |
| **Gradient Boosting** | "Use XGBoost for everything" | **Decision framework** — LightGBM for large data, CatBoost for categoricals, XGBoost for compatibility  |
| **PyTorch** | 2.0, basic eager mode | **2.7+** — `torch.compile`, FlexAttention, Mega Cache, Blackwell support  |
| **Explainability** | "Nice to have" | **Legally required** — EU AI Act August 2026, SHAP + LIME mandatory  |
| **MLOps** | Manual deployment, limited monitoring | **Automated pipelines, drift detection, auto-retraining**  |
| **LLMOps** | Not covered | **First-class coverage** — quantization, vLLM, prompt versioning, cost control  |
| **Feature Stores** | Ad-hoc feature engineering | **Centralized feature management** — offline + online stores, point-in-time correctness  |

This roadmap positions you to build **modern, production-grade machine learning systems** — from classical tabular ML with the right gradient boosting library to LLM deployment with full MLOps/LLMOps practices — using the 2026 ecosystem's best practices. Let me know if you want me to expand any tier into a full tutorial or project-based learning path!