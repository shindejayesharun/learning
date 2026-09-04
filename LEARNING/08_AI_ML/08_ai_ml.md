```markdown
# 08_AI_ML - Master Index

---

## 08_1_ML_Fundamentals

### Mathematical_Foundations

1. Linear_Algebra
   1.1. Scalars, Vectors, Matrices, Tensors
   1.2. Vector Operations (Addition, Subtraction, Scalar Multiplication)
   1.3. Dot Product and Cross Product
   1.4. Matrix Operations (Addition, Multiplication, Transpose)
   1.5. Identity Matrix and Inverse Matrix
   1.6. Determinant
   1.7. Eigenvalues and Eigenvectors
   1.8. Singular Value Decomposition (SVD)
   1.9. Vector Norms (L1, L2, L∞)
   1.10. Matrix Norms
   1.11. Linear Independence and Span
   1.12. Rank of Matrix
   1.13. Positive Definite Matrices
   1.14. Orthogonality and Orthonormality
   1.15. Projection
   1.16. NumPy Implementation for All Above

2. Calculus
   2.1. Functions and Graphs
   2.2. Limits and Continuity
   2.3. Derivatives (Definition and Rules)
   2.4. Chain Rule
   2.5. Partial Derivatives
   2.6. Gradient Vector
   2.7. Directional Derivative
   2.8. Jacobian Matrix
   2.9. Hessian Matrix
   2.10. Taylor Series
   2.11. Integration Basics
   2.12. Gradient Descent Intuition from Calculus
   2.13. Computational Graphs and Backpropagation Intuition

3. Probability
   3.1. Sample Space, Events, Outcomes
   3.2. Probability Axioms
   3.3. Conditional Probability
   3.4. Bayes' Theorem
   3.5. Independence
   3.6. Random Variables (Discrete, Continuous)
   3.7. Probability Mass Function (PMF)
   3.8. Probability Density Function (PDF)
   3.9. Cumulative Distribution Function (CDF)
   3.10. Expected Value (Mean)
   3.11. Variance and Standard Deviation
   3.12. Covariance
   3.13. Correlation Coefficient
   3.14. Common Distributions
       3.14.1. Bernoulli
       3.14.2. Binomial
       3.14.3. Poisson
       3.14.4. Uniform (Discrete and Continuous)
       3.14.5. Normal (Gaussian)
       3.14.6. Exponential
       3.14.7. Log-Normal
       3.14.8. Multinomial
   3.15. Law of Large Numbers
   3.16. Central Limit Theorem
   3.17. Maximum Likelihood Estimation (MLE)

4. Statistics
   4.1. Descriptive Statistics
       4.1.1. Mean, Median, Mode
       4.1.2. Range, IQR
       4.1.3. Variance, Standard Deviation
       4.1.4. Skewness
       4.1.5. Kurtosis
       4.1.6. Percentiles and Quantiles
   4.2. Data Visualization
       4.2.1. Histogram
       4.2.2. Box Plot
       4.2.3. Scatter Plot
       4.2.4. Pair Plot
       4.2.5. Heatmap
       4.2.6. Violin Plot
   4.3. Inferential Statistics
       4.3.1. Population vs Sample
       4.3.2. Sampling Methods
       4.3.3. Point Estimation
       4.3.4. Confidence Intervals
       4.3.5. Hypothesis Testing
       4.3.6. p-value
       4.3.7. Type I and Type II Errors
       4.3.8. t-test
       4.3.9. Chi-square Test
       4.3.10. ANOVA
   4.4. Correlation vs Causation
   4.5. A/B Testing Basics

5. Optimization
   5.1. What is Optimization
   5.2. Objective Function (Loss, Cost, Error)
   5.3. Local vs Global Minima
   5.4. Convex vs Non-Convex Functions
   5.5. Gradient Descent
       5.5.1. Batch Gradient Descent
       5.5.2. Stochastic Gradient Descent (SGD)
       5.5.3. Mini-batch Gradient Descent
   5.6. Learning Rate
       5.7. Learning Rate Schedules
       5.8. Momentum
   5.9. Nesterov Accelerated Gradient (NAG)
   5.10. Adagrad
   5.11. RMSprop
   5.12. Adam
   5.13. AdamW
   5.14. AdaMax
   5.15. Second-Order Methods (Newton's Method, L-BFGS)
   5.16. Gradient Clipping
   5.17. Convergence Analysis
   5.18. Numerical Gradient vs Analytical Gradient

### ML_Paradigms

6. Supervised_Learning
   6.1. Definition
   6.2. Labeled Data
   6.3. Classification vs Regression
   6.4. Training Process
   6.5. Prediction Process
   6.6. Common Algorithms Overview
   6.7. When to Use Supervised Learning
   6.8. Limitations

7. Unsupervised_Learning
   7.1. Definition
   7.2. Unlabeled Data
   7.3. Clustering
   7.4. Dimensionality Reduction
   7.5. Anomaly Detection
   7.6. Association Rules
   7.7. Common Algorithms Overview
   7.8. When to Use Unsupervised Learning
   7.9. Challenges (Evaluation)

8. Reinforcement_Learning
   8.1. Definition
   8.2. Agent, Environment, State, Action, Reward
   8.3. Policy
   8.4. Value Function
   8.5. Q-Learning
   8.6. Deep Q-Network (DQN)
   8.7. Policy Gradient Methods
   8.8. Exploration vs Exploitation
   8.9. Discount Factor
   8.10. Markov Decision Process (MDP)
   8.11. Common Applications
   8.12. When to Use RL

9. Semi_Supervised
   9.1. Definition
   9.2. Small Labeled + Large Unlabeled
   9.3. Self-Training
   9.4. Co-Training
   9.5. Graph-Based Methods
   9.6. When to Use Semi-Supervised

### ML_Workflow

10. Data_Collection
    10.1. Data Sources
    10.2. APIs
    10.3. Web Scraping
    10.4. Databases
    10.5. Synthetic Data
    10.6. Data Quality Considerations
    10.7. Data Privacy and Ethics
    10.8. Sampling Strategies

11. Data_Preprocessing
    11.1. Handling Missing Values
         11.1.1. Deletion
         11.1.2. Mean/Median/Mode Imputation
         11.1.3. KNN Imputation
         11.1.4. MICE
         11.1.5. Interpolation
    11.2. Handling Outliers
         11.2.1. Detection (IQR, Z-score, Isolation Forest)
         11.2.2. Removal
         11.2.3. Capping/Flooring
         11.2.4. Transformation
    11.3. Data Cleaning
         11.3.1. Duplicate Removal
         11.3.2. Type Conversion
         11.3.3. Inconsistent Values
    11.4. Feature Scaling
         11.4.1. Standardization (Z-score)
         11.4.2. Normalization (Min-Max)
         11.4.3. Robust Scaler
         11.4.4. When to Scale
         11.4.5. Effect on Different Algorithms
    11.5. Encoding Categorical Variables
         11.5.1. Label Encoding
         11.5.2. One-Hot Encoding
         11.5.3. Ordinal Encoding
         11.5.4. Target Encoding
         11.5.5. Frequency Encoding
         11.5.6. Binary Encoding
         11.5.7. Embedding Encoding (Deep Learning)
         11.5.8. When to Use Which
    11.6. Data Splitting
         11.6.1. Train/Validation/Test Split
         11.6.2. Stratified Split
         11.6.3. K-Fold Cross Validation
         11.6.4. Stratified K-Fold
         11.6.5. Leave-One-Out
         11.6.6. Time Series Split
    11.7. Class Imbalance Handling
         11.7.1. Oversampling (SMOTE, ADASYN)
         11.7.2. Undersampling
         11.7.3. Class Weights
         11.7.4. Focal Loss
    11.8. Sklearn Preprocessing Module
         11.8.1. Pipeline Integration
         11.8.2. Fit vs Fit Transform vs Transform
         11.8.3. Inverse Transform

12. Feature_Engineering
    12.1. What is Feature Engineering
    12.2. Domain Knowledge
    12.3. Numerical Feature Transformations
         12.3.1. Log Transform
         12.3.2. Square Root Transform
         12.3.3. Box-Cox Transform
         12.3.4. Yeo-Johnson Transform
    12.4. Binning/Discretization
         12.4.1. Equal Width Binning
         12.4.2. Equal Frequency Binning
         12.4.3. Custom Binning
         12.4.4. Decision Tree Binning
    12.5. Polynomial Features
    12.6. Interaction Features
    12.7. Date/Time Features
         12.7.1. Year, Month, Day
         12.7.2. Day of Week
         12.7.3. Hour, Minute
         12.7.4. Is Weekend
         12.7.5. Lag Features
         12.7.6. Rolling Features
         12.7.7. Cyclical Encoding (sin/cos)
    12.8. Text Features
         12.8.1. Bag of Words
         12.8.2. TF-IDF
         12.8.3. N-grams
         12.8.4. Word Embeddings
    12.9. Aggregation Features
         12.9.1. Group By Aggregations
         12.9.2. Rolling Aggregations
         12.9.3. Expanding Aggregations
    12.10. Feature Selection
         12.10.1. Filter Methods (Correlation, Chi-square, Mutual Info)
         12.10.2. Wrapper Methods (RFE, Forward/Backward)
         12.10.3. Embedded Methods (L1, Tree Importance)
         12.10.4. Dimensionality Reduction (PCA)
    12.11. Feature Importance Analysis
    12.12. Automated Feature Engineering
         12.12.1. Featuretools
         12.12.2. AutoFeat

13. Model_Selection
    13.1. No Free Lunch Theorem
    13.2. Model Complexity Spectrum
    13.3. Bias-Variance Consideration
    13.4. Data Size Consideration
    13.5. Interpretability vs Performance
    13.6. Feature Type Consideration
    13.7. Baseline Model First
    13.8. Multiple Models Comparison
    13.9. Ensemble of Different Models
    13.10. Algorithm Selection Cheat Sheet

14. Training_Validation
    14.1. Training Set Purpose
    14.2. Validation Set Purpose
    14.3. Test Set Purpose
    14.4. Why Not Use Test for Tuning
    14.5. Cross Validation for Small Data
    14.6. Validation Curves
    14.7. Learning Curves
         14.7.1. Underfitting Curve
         14.7.2. Overfitting Curve
         14.7.3. Good Fit Curve
         14.7.4. More Data Would Help?
    14.8. Early Stopping
    14.9. Checkpointing

15. Hyperparameter_Tuning
    15.1. What are Hyperparameters
    15.2. Hyperparameters vs Parameters
    15.3. Grid Search
         15.3.1. Exhaustive
         15.3.2. Combinatorial Explosion
    15.4. Random Search
         15.4.1. More Efficient
         15.4.2. Why Random Can Be Better
    15.5. Bayesian Optimization
         15.5.1. Surrogate Model
         15.5.2. Acquisition Function
         15.5.3. Optuna
         15.5.4. Hyperopt
    15.6. Successive Halving
    15.7. Hyperband
    15.8. Sklearn GridSearchCV / RandomizedSearchCV
    15.9. Nested Cross Validation
    15.10. Common Hyperparameters by Algorithm

16. Evaluation_Metrics
    16.1. Classification Metrics
         16.1.1. Confusion Matrix
         16.1.2. True Positive, False Positive, True Negative, False Negative
         16.1.3. Accuracy
         16.1.4. Precision
         16.1.5. Recall (Sensitivity, True Positive Rate)
         16.1.6. F1 Score
         16.1.7. F-beta Score
         16.1.8. Specificity (True Negative Rate)
         16.1.9. False Positive Rate
         16.1.10. ROC Curve
         16.1.11. AUC-ROC
         16.1.12. Precision-Recall Curve
         16.1.13. AUC-PR
         16.1.14. Log Loss (Cross-Entropy Loss)
         16.1.15. Cohen's Kappa
         16.1.16. Matthews Correlation Coefficient
         16.1.17. Multi-class Metrics (Macro, Micro, Weighted)
         16.1.18. When to Use Which Metric
    16.2. Regression Metrics
         16.2.1. Mean Absolute Error (MAE)
         16.2.2. Mean Squared Error (MSE)
         16.2.3. Root Mean Squared Error (RMSE)
         16.2.4. R-squared (R²)
         16.2.5. Adjusted R-squared
         16.2.6. Mean Absolute Percentage Error (MAPE)
         16.2.7. Symmetric MAPE
         16.2.8. Huber Loss
         16.2.9. When to Use Which Metric
    16.3. Clustering Metrics
         16.3.1. Silhouette Score
         16.3.2. Davies-Bouldin Index
         16.3.3. Calinski-Harabasz Index
         16.3.4. Dunn Index
         16.3.5. Adjusted Rand Index
         16.3.6. Normalized Mutual Information
    16.4. Ranking Metrics
         16.4.1. NDCG
         16.4.2. MRR
         16.4.3. MAP

### Bias_Variance_Tradeoff

17. Bias_Variance_Tradeoff
    17.1. What is Bias
    17.2. What is Variance
    17.3. Irreducible Error
    17.4. Total Error Decomposition
    17.5. High Bias (Underfitting)
         17.5.1. Symptoms
         17.5.2. Solutions
    17.6. High Variance (Overfitting)
         17.6.1. Symptoms
         17.6.2. Solutions
    17.7. Bias-Variance Tradeoff Curve
    17.8. Model Complexity vs Error
    17.9. Effect of More Data
    17.10. Practical Diagnostic Approach

---

## 08_2_Classical_ML

### Supervised

18. Linear_Regression
    18.1. Problem Formulation
    18.2. Hypothesis Function
    18.3. Cost Function (MSE)
    18.4. Gradient Descent Solution
    18.5. Normal Equation (Closed Form)
    18.6. Assumptions
         18.6.1. Linearity
         18.6.2. Independence
         18.6.3. Homoscedasticity
         18.6.4. Normality of Residuals
         18.6.5. No Multicollinearity
    18.7. Regularization
         18.7.1. Ridge (L2)
         18.7.2. Lasso (L1)
         18.7.3. Elastic Net
    18.8. Polynomial Regression
    18.9. Feature Importance
    18.10. Diagnostics (Residual Plots, Q-Q Plots)
    18.11. Sklearn Implementation
    18.12. Interpretation of Coefficients

19. Logistic_Regression
    19.1. Problem Formulation (Classification)
    19.2. Sigmoid Function
    19.3. Hypothesis Function
    19.4. Cost Function (Log Loss / Binary Cross-Entropy)
    19.5. Gradient Descent Solution
    19.6. Decision Boundary
    19.7. Multi-class (One-vs-Rest, Multinomial)
    19.8. Regularization (L1, L2)
    19.9. Assumptions
    19.10. Pros and Cons
    19.11. Sklearn Implementation
    19.12. Probability Calibration

20. Decision_Trees
    20.1. What is Decision Tree
    20.2. Tree Structure (Root, Internal, Leaf)
    20.3. Splitting Criteria
         20.3.1. Gini Impurity
         20.3.2. Entropy / Information Gain
         20.3.3. Chi-Square
         20.3.4. Reduction in Variance (Regression)
    20.4. Splitting Process
    20.5. Stopping Criteria
         20.5.1. Max Depth
         20.5.2. Min Samples Split
         20.5.3. Min Samples Leaf
         20.5.4. Min Impurity Decrease
    20.6. Pruning
         20.6.1. Pre-pruning
         20.6.2. Post-pruning (Cost Complexity)
    20.7. Handling Categorical Features
    20.8. Handling Missing Values
    20.9. Feature Importance
    20.10. Advantages
    20.11. Disadvantages (Overfitting)
    20.12. Sklearn Implementation (DecisionTreeClassifier, DecisionTreeRegressor)
    20.13. Visualization (plot_tree, export_graphviz)
    20.14. Decision Rules Extraction

21. Random_Forest
    21.1. Ensemble Learning Concept
    21.2. Bagging (Bootstrap Aggregating)
    21.3. Random Forest Algorithm
         21.3.1. Bootstrap Samples
         21.3.2. Random Feature Subset
         21.3.3. Build Trees Independently
         21.3.4. Aggregate (Majority Vote / Average)
    21.4. Why Random Forest Works
    21.5. Out-of-Bag (OOB) Error
    21.6. Feature Importance
         21.6.1. Mean Decrease Impurity
         21.6.2. Permutation Importance
    21.7. Hyperparameters
         21.7.1. n_estimators
         21.7.2. max_depth
         21.7.3. min_samples_split
         21.7.4. min_samples_leaf
         21.7.5. max_features
         21.7.6. bootstrap
    21.8. Pros and Cons
    21.9. When to Use
    21.10. Sklearn Implementation
    21.11. Random Forest vs Gradient Boosting

22. SVM
    22.1. What is SVM
    22.2. Linear SVM
         22.2.1. Maximum Margin Classifier
         22.2.2. Support Vectors
         22.2.3. Margin
         22.2.4. Hard Margin vs Soft Margin
    22.3. Optimization Problem
         22.3.1. Primal Form
         22.3.2. Dual Form
         22.3.3. Lagrange Multipliers
    22.4. Kernel Trick
         22.4.1. Why Kernels
         22.4.2. Linear Kernel
         22.4.3. Polynomial Kernel
         22.4.4. RBF (Gaussian) Kernel
         22.4.5. Sigmoid Kernel
         22.4.6. Choosing Kernel
    22.5. Soft Margin (C Parameter)
    22.6. Gamma Parameter (RBF)
    22.7. Multi-class SVM (One-vs-One, One-vs-Rest)
    22.8. SVM for Regression (SVR)
    22.9. Pros and Cons
    22.10. When to Use
    22.11. Sklearn Implementation
    22.12. Scaling Importance
    22.13. Computational Complexity

23. KNN
    23.1. What is KNN
    23.2. Lazy Learning (Instance-based)
    23.3. KNN Algorithm Steps
    23.4. Distance Metrics
         23.4.1. Euclidean Distance
         23.4.2. Manhattan Distance
         23.4.3. Minkowski Distance
         23.4.4. Cosine Similarity
         23.4.5. Hamming Distance
    23.5. Choosing K
         23.5.1. Odd K for Binary
         23.5.2. Cross Validation
         23.5.3. Effect of K
    23.6. KNN Classification (Majority Vote)
    23.7. KNN Regression (Average / Weighted Average)
    23.8. Weighted KNN
    23.9. KD-Tree for Efficient Search
    23.10. Ball Tree
    23.11. Curse of Dimensionality
    23.12. Feature Scaling Importance
    23.13. Pros and Cons
    23.14. When to Use
    23.15. Sklearn Implementation

24. Naive_Bayes
    24.1. Bayes' Theorem Review
    24.2. Naive Assumption (Feature Independence)
    24.3. Gaussian Naive Bayes
         24.3.1. Continuous Features
         24.3.2. Gaussian Distribution Assumption
    24.4. Multinomial Naive Bayes
         24.4.1. Discrete Features (Word Counts)
         24.4.2. Text Classification
    24.5. Bernoulli Naive Bayes
         24.5.1. Binary Features
         24.5.2. Presence/Absence
    24.6. Laplace Smoothing
    24.7. Log Probabilities (Numerical Stability)
    24.8. Pros and Cons
    24.9. When to Use
    24.10. Sklearn Implementation
    24.11. Text Classification Example

25. Ensemble_Methods
    25.1. What is Ensemble Learning
    25.2. Why Ensembles Work
    25.3. Types of Ensembles
         25.3.1. Bagging
         25.3.2. Boosting
         25.3.3. Stacking
         25.3.4. Voting
    25.4. Voting Classifier
         25.4.1. Hard Voting
         25.4.2. Soft Voting
         25.4.3. Different Base Models
    25.5. Bagging
         25.5.1. Bootstrap Aggregating
         25.5.2. Parallel Training
         25.5.3. Variance Reduction
    25.6. Boosting
         25.6.1. Sequential Training
         25.6.2. Focus on Mistakes
         25.6.3. Bias Reduction
         25.6.4. AdaBoost
         25.6.5. Gradient Boosting
         25.6.6. XGBoost
         25.6.7. LightGBM
         25.6.8. CatBoost
    25.7. Stacking
         25.7.1. Level-0 Models
         25.7.2. Level-1 Meta-Model
         25.7.3. Cross-Validation for Stacking
    25.8. When to Use Which Ensemble
    25.9. Sklearn Implementation

### Unsupervised

26. K_Means_Clustering
    26.1. What is Clustering
    26.2. K-Means Objective
    26.3. Algorithm Steps
         26.3.1. Initialize Centroids
         26.3.2. Assign Clusters
         26.3.3. Update Centroids
         26.3.4. Repeat Until Convergence
    26.4. Initialization Methods
         26.4.1. Random
         26.4.2. K-Means++ (Recommended)
    26.5. Choosing K
         26.5.1. Elbow Method
         26.5.2. Silhouette Analysis
         26.5.3. Gap Statistic
    26.6. Convergence Criteria
    26.7. K-Means Variants
         26.7.1. Mini-Batch K-Means
         26.7.2. K-Medoids
    26.8. Limitations
         26.8.1. Spherical Clusters
         26.8.2. Different Sizes
         26.8.3. Outliers
         26.8.4. Non-convex Shapes
    26.9. Sklearn Implementation
    26.10. Visualization

27. Hierarchical_Clustering
    27.1. What is Hierarchical Clustering
    27.2. Agglomerative (Bottom-Up)
    27.3. Divisive (Top-Down)
    27.4. Linkage Criteria
         27.4.1. Single Linkage (Minimum)
         27.4.2. Complete Linkage (Maximum)
         27.4.3. Average Linkage
         27.4.4. Ward's Linkage
    27.5. Dendrogram
         27.5.1. Reading Dendrogram
         27.5.2. Cutting at Level
    27.6. Distance Metrics
    27.7. Pros and Cons
    27.8. When to Use
    27.9. Sklearn Implementation

28. DBSCAN
    28.1. What is DBSCAN
    28.2. Density-Based Clustering
    28.3. Core Points
    28.4. Border Points
    28.5. Noise Points
    28.6. Parameters
         28.6.1. eps (Epsilon)
         28.6.2. min_samples
    28.7. Algorithm Steps
    28.8. Handling Different Densities
    28.9. Advantages over K-Means
         28.9.1. No K Required
         28.9.2. Arbitrary Shapes
         28.9.3. Outlier Detection
    28.10. Disadvantages
         28.10.1. Parameter Sensitivity
         28.10.2. Different Densities
         28.10.3. High Dimensional
    28.11. HDBSCAN (Hierarchical DBSCAN)
    28.12. OPTICS
    28.13. Sklearn Implementation

29. PCA
    29.1. What is PCA
    29.2. Dimensionality Reduction
    29.3. Variance Maximization
    29.4. Eigenvectors and Eigenvalues
    29.5. Algorithm Steps
         29.5.1. Standardize Data
         29.5.2. Compute Covariance Matrix
         29.5.3. Eigen Decomposition
         29.5.4. Select Top k Components
         29.5.5. Project Data
    29.6. Explained Variance Ratio
    29.7. Choosing Number of Components
         29.7.1. Scree Plot
         29.7.2. Cumulative Variance Threshold
    29.8. PCA for Visualization (2D, 3D)
    29.9. Kernel PCA (Non-linear)
    29.10. Incremental PCA (Large Data)
    29.11. Sparse PCA
    29.12. When to Use PCA
    29.13. When NOT to Use PCA
    29.14. Sklearn Implementation

30. Autoencoders
    30.1. What is Autoencoder
    30.2. Architecture
         30.2.1. Encoder
         30.2.2. Bottleneck (Latent Space)
         30.2.3. Decoder
    30.3. Training Objective (Reconstruction)
    30.4. Types
         30.4.1. Undercomplete
         30.4.2. Sparse
         30.4.3. Denoising
         30.4.4. Contractive
         30.4.5. Variational (VAE)
    30.5. For Dimensionality Reduction
    30.6. For Anomaly Detection
    30.7. For Feature Learning
    30.8. For Data Generation (VAE)
    30.9. Implementation (PyTorch)

### Scikit_Learn

31. Sklearn_Pipeline
    31.1. What is Pipeline
    31.2. Why Use Pipeline
    31.3. Pipeline Syntax
    31.4. Steps in Pipeline
    31.5. fit(), transform(), predict()
    31.6. Pipeline with GridSearchCV
    31.7. ColumnTransformer
         31.7.1. Different Transformers for Different Columns
         31.7.2. Numerical Pipeline
         31.7.3. Categorical Pipeline
         31.7.4. Combining with ColumnTransformer
    31.8. FeatureUnion
    31.9. Custom Transformers
         31.9.1. FunctionTransformer
         31.9.2. Custom Class (fit, transform)
    31.10. Pipeline Persistence (joblib, pickle)

32. Cross_Validation
    32.1. Why Cross Validation
    32.2. KFold
    32.3. StratifiedKFold
    32.4. LeaveOneOut
    32.5. GroupKFold
    32.6. TimeSeriesSplit
    32.7. RepeatedKFold
    32.8. cross_val_score()
    32.9. cross_validate()
    32.10. cross_val_predict()

33. GridSearch_RandomSearch
    33.1. GridSearchCV
         33.1.1. Param Grid
         33.1.2. Scoring
         33.1.3. CV Strategy
         33.1.4. Refit
         33.1.5. verbose, n_jobs
    33.2. RandomizedSearchCV
         33.2.1. Param Distributions
         33.2.2. n_iter
         33.2.3. Random State
    33.3. Results Analysis
         33.3.1. cv_results_
         33.3.2. best_params_
         33.3.3. best_score_
         33.3.4. best_estimator_
    33.4. HalvingGridSearchCV
    33.5. HalvingRandomSearchCV

34. Model_Persistence
    34.1. pickle
    34.2. joblib (Preferred for Sklearn)
    34.3. Saving Pipeline
    34.4. Loading and Predicting
    34.5. Version Compatibility
    34.6. Security Concerns
    34.7. ONNX Export
    34.8. PMML Export

---

## 08_3_Deep_Learning

35. Neural_Networks_Basics
    35.1. Biological Neuron Inspiration
    35.2. Artificial Neuron (Perceptron)
    35.3. Multi-Layer Perceptron (MLP)
    35.4. Layers
         35.4.1. Input Layer
         35.4.2. Hidden Layers
         35.4.3. Output Layer
    35.5. Weights and Biases
    35.6. Forward Pass
    35.7. Output Computation
    35.8. Network Capacity
    35.9. Universal Approximation Theorem
    35.10. Why Depth Matters

36. Backpropagation
    36.1. What is Backpropagation
    36.2. Chain Rule
    36.3. Computational Graph
    36.4. Forward Pass (Compute Output)
    36.5. Loss Computation
    36.6. Backward Pass (Compute Gradients)
         36.6.1. Output Layer Gradients
         36.6.2. Hidden Layer Gradients
         36.6.3. Propagating Backward
    36.7. Weight Update
    36.8. Gradient Flow
    36.9. Vanishing Gradients
    36.10. Exploding Gradients
    36.11. Gradient Clipping

37. Activation_Functions
    37.1. Why Activation Functions
    37.2. Linear (No Activation)
    37.3. Sigmoid
         37.3.1. Formula
         37.3.2. Output Range (0, 1)
         37.3.3. Vanishing Gradient Problem
         37.3.4. Not Zero-Centered
         37.3.5. When to Use
    37.4. Tanh
         37.4.1. Formula
         37.4.2. Output Range (-1, 1)
         37.4.3. Zero-Centered
         37.4.4. Still Vanishing Gradient
         37.4.5. When to Use
    37.5. ReLU
         37.5.1. Formula (max(0, x))
         37.5.2. Solves Vanishing Gradient (Partially)
         37.5.3. Computational Efficiency
         37.5.4. Dying ReLU Problem
         37.5.5. Not Zero-Centered
         37.5.6. Most Common Choice
    37.6. Leaky ReLU
         37.6.1. Formula
         37.6.2. Solves Dying ReLU
         37.6.3. Hyperparameter (alpha)
    37.7. Parametric ReLU (PReLU)
    37.8. ELU
    37.9. GELU
         37.9.1. Used in Transformers
         37.9.2. Smooth Approximation of ReLU
    37.10. Swish
         37.10.1. x * sigmoid(x)
         37.10.2. Used in Modern Models
    37.11. Softmax
         37.11.1. Multi-class Output
         37.11.2. Probability Distribution
         37.11.3. Numerical Stability (Log-Sum-Exp)
    37.12. Log Softmax
    37.13. Choosing Activation Function
    37.14. Activation Function Summary Table

38. Loss_Functions
    38.1. What is Loss Function
    38.2. Loss vs Cost
    38.3. Regression Losses
         38.3.1. MSE (L2 Loss)
         38.3.2. MAE (L1 Loss)
         38.3.3. Huber Loss
         38.3.4. Log-Cosh Loss
    38.4. Classification Losses
         38.4.1. Binary Cross-Entropy
         38.4.2. Categorical Cross-Entropy
         38.4.3. Sparse Categorical Cross-Entropy
         38.4.4. Focal Loss
         38.4.5. Hinge Loss (SVM)
         38.4.6. KL Divergence
    38.5. When to Use Which
    38.6. Custom Loss Functions

39. Optimizers
    39.1. SGD
         39.1.1. Basic SGD
         39.1.2. SGD with Momentum
         39.1.3. SGD with Nesterov
    39.2. Adagrad
         39.2.1. Per-Parameter Learning Rate
         39.2.2. Accumulated Squared Gradient
         39.2.3. Learning Rate Decay Problem
    39.3. RMSprop
         39.3.1. Moving Average of Squared Gradient
         39.3.2. Solves Adagrad Decay
    39.4. Adam
         39.4.1. Adaptive Moment Estimation
         39.4.2. First Moment (Mean)
         39.4.3. Second Moment (Uncentered Variance)
         39.4.4. Bias Correction
         39.4.5. Default Choice
         39.4.6. Hyperparameters (lr, beta1, beta2, eps)
    39.5. AdamW
         39.5.1. Decoupled Weight Decay
         39.5.2. vs L2 Regularization in Adam
         39.5.3. Used in Transformers
    39.6. AdaMax
    39.7. Nadam
    39.8. LAMB
    39.9. LION
    39.10. Optimizer Comparison
    39.11. When to Use Which
    39.12. Learning Rate Schedule
         39.12.1. Step Decay
         39.12.2. Exponential Decay
         39.12.3. Cosine Annealing
         39.12.4. Warmup
         39.12.5. Warm Restarts
         39.12.6. One Cycle Policy
         39.12.7. Linear Warmup with Cosine Decay (Transformers)

40. Regularization
    40.1. Why Regularization
    40.2. L1 Regularization (Lasso)
         40.2.1. Weight Penalty
         40.2.2. Sparsity
         40.2.3. Feature Selection
    40.3. L2 Regularization (Ridge)
         40.3.1. Weight Penalty
         40.3.2. Weight Decay
         40.3.3. Common in Neural Networks
    40.4. Elastic Net
    40.5. Dropout
         40.5.1. Randomly Zero Activations
         40.5.2. Training vs Inference
         40.5.3. Dropout Rate
         40.5.4. Why Dropout Works
         40.5.5. Spatial Dropout (CNN)
         40.5.6. DropConnect
    40.6. Batch Normalization
         40.6.1. Normalize Activations
         40.6.2. Learnable Scale and Shift
         40.6.3. Training vs Inference
         40.6.4. Acts as Regularizer
         40.6.5. Position in Network
         40.6.6. Issues with Small Batch
    40.7. Layer Normalization
         40.7.1. Normalize Across Features
         40.7.2. Used in Transformers
         40.7.3. vs Batch Normalization
    40.8. Weight Normalization
    40.9. Early Stopping
         40.9.1. Monitor Validation Loss
         40.9.2. Patience
         40.9.3. Restore Best Weights
    40.10. Data Augmentation (as Regularization)
    40.11. Label Smoothing
    40.12. Max Norm Constraints

41. CNNs
    41.1. Why CNNs for Images
    41.2. Convolution Operation
         41.2.1. Filter/Kernel
         41.2.2. Stride
         41.2.3. Padding (Valid, Same)
         41.2.4. Output Size Formula
         41.2.5. Parameter Sharing
         41.2.6. Local Connectivity
    41.3. Pooling Layers
         41.3.1. Max Pooling
         41.3.2. Average Pooling
         41.3.3. Global Average Pooling
         41.3.4. Purpose (Spatial Reduction)
    41.4. 1x1 Convolutions
         41.4.1. Dimensionality Reduction
         41.4.2. Cross-channel Interaction
    41.5. Dilated Convolutions
    41.6. Transposed Convolutions (Deconvolution)
    41.7. Fully Connected Layers After CNN
    41.8. Typical CNN Architecture
         41.8.1. Conv → BN → ReLU → Pool → ... → FC
    41.9. Popular Architectures
         41.9.1. LeNet-5
         41.9.2. AlexNet
         41.9.3. VGGNet
         41.9.4. GoogLeNet (Inception)
         41.9.5. ResNet
              41.9.5.1. Residual Connection
              41.9.5.2. Skip Connection
              41.9.5.3. Solving Vanishing Gradient
         41.9.6. DenseNet
         41.9.7. EfficientNet
         41.9.8. MobileNet
              41.9.8.1. Depthwise Separable Convolution
              41.9.8.2. Mobile Deployment
         41.9.9. Vision Transformer (ViT)
    41.10. Transfer Learning
         41.10.1. Feature Extraction
         41.10.2. Fine-tuning
         41.10.3. Frozen vs Trainable Layers
         41.10.4. Learning Rate for Fine-tuning
    41.11. Data Augmentation for Images
         41.11.1. Random Crop
         41.11.2. Random Flip
         41.11.3. Color Jitter
         41.11.4. Rotation
         41.11.5. Cutout
         41.11.6. Mixup
         41.11.7. CutMix
         41.11.8. AutoAugment
         41.11.9. RandAugment
    41.12. Object Detection CNN Use
    41.13. Image Segmentation CNN Use

42. RNNs_LSTMs
    42.1. Sequential Data
    42.2. Why Not Feedforward
    42.3. Vanilla RNN
         42.3.1. Hidden State
         42.3.2. Recurrent Connection
         42.3.3. Unrolling in Time
         42.3.4. BPTT (Backprop Through Time)
         42.3.5. Vanishing Gradient in RNN
         42.3.6. Exploding Gradient in RNN
    42.4. LSTM
         42.4.1. Cell State
         42.4.2. Forget Gate
         42.4.3. Input Gate
         42.4.4. Output Gate
         42.4.5. Candidate Cell State
         42.4.6. Solving Vanishing Gradient
         42.4.7. When to Use
    42.5. GRU
         42.5.1. Reset Gate
         42.5.2. Update Gate
         42.5.3. vs LSTM (Fewer Parameters)
         42.5.4. When to Use
    42.6. Bidirectional RNN/LSTM/GRU
         42.6.1. Forward and Backward
         42.6.2. Concatenated Output
         42.6.3. When to Use
    42.7. Stacked RNN/LSTM/GRU
         42.7.1. Multiple Layers
         42.7.2. Dropout Between Layers
    42.8. Sequence Modeling Tasks
         42.8.1. One-to-One
         42.8.2. One-to-Many
         42.8.3. Many-to-One
         42.8.4. Many-to-Many
         42.8.5. Seq2Seq
    42.9. Attention Mechanism (Preview)
         42.9.1. Problem with Fixed-length Context
         42.9.2. Attention Weights
         42.9.3. Bahdanau Attention
         42.9.4. Luong Attention
    42.10. Limitations of RNNs
    42.11. When to Use RNN vs Transformer

43. Transformers
    43.1. Attention_Is_All_You_Need
    43.2. Problems with RNNs
         43.2.1. Sequential Processing
         43.2.2. Long-range Dependencies
         43.2.3. No Parallelization
    43.3. Self_Attention
         43.3.1. Query, Key, Value
         43.3.2. Attention Score (QK^T)
         43.3.3. Scale by √d_k
         43.3.4. Softmax
         43.3.5. Multiply by V
         43.3.6. Formula
         43.3.7. Intuition
    43.4. Multi_Head_Attention
         43.4.1. Multiple Attention Heads
         43.4.2. Concatenation and Linear Projection
         43.4.3. Why Multiple Heads
         43.4.4. Parallel Computation
    43.5. Positional_Encoding
         43.5.1. Why Needed (No Recurrence)
         43.5.2. Sinusoidal Encoding
         43.5.3. Learned Positional Encoding
         43.5.4. Relative Position Encoding
         43.5.5. RoPE (Rotary Position Embedding)
         43.5.6. ALiBi
    43.6. Transformer_Architecture
         43.6.1. Encoder
              43.6.1.1. Multi-Head Self-Attention
              43.6.1.2. Add & Norm (Residual + LayerNorm)
              43.6.1.3. Feed-Forward Network
              43.6.1.4. Add & Norm
              43.6.1.5. N Layers Stacked
         43.6.2. Decoder
              43.6.2.1. Masked Multi-Head Self-Attention
              43.6.2.2. Add & Norm
              43.6.2.3. Cross-Attention (Encoder-Decoder)
              43.6.2.4. Add & Norm
              43.6.2.5. Feed-Forward Network
              43.6.2.6. Add & Norm
              43.6.2.7. N Layers Stacked
         43.6.3. Output Projection + Softmax
    43.7. Masked_Attention
         43.7.1. Causal Mask (Lower Triangular)
         43.7.2. Prevent Seeing Future
         43.7.3. -inf Before Softmax
    43.8. Feed_Forward_Network
         43.8.1. Two Linear Layers
         43.8.2. ReLU/GELU Activation
         43.8.3. Expansion Factor (4x)
    43.9. Layer Normalization
         43.9.1. Post-LN (Original)
         43.9.2. Pre-LN (Modern)
    43.10. Residual Connections
    43.11. Encoder-Only Models (BERT family)
    43.12. Decoder-Only Models (GPT family)
    43.13. Encoder-Decoder Models (T5, BART)
    43.14. Scaling Laws
         43.14.1. Chinchilla
         43.14.2. Compute-Optimal Training
    43.15. Efficient Variants
         43.15.1. Flash Attention
         43.15.2. Grouped Query Attention (GQA)
         43.15.3. Multi-Query Attention (MQA)
         43.15.4. Sliding Window Attention
         43.15.5. Sparse Attention

44. PyTorch_Basics
    44.1. Tensors
         44.1.1. Creating Tensors
         44.1.2. Tensor Types
         44.1.3. Tensor Operations
         44.1.4. Indexing and Slicing
         44.1.5. Reshaping (view, reshape)
         44.1.6. Broadcasting
         44.1.7. GPU Tensors (cuda)
         44.1.8. NumPy Interop
         44.1.9. In-place Operations
         44.1.10. Tensor Attributes (shape, dtype, device)
    44.2. Autograd
         44.2.1. requires_grad
         44.2.2. Computation Graph
         44.2.3. backward()
         44.2.4. grad
         44.2.5. grad_fn
         44.2.6. Detach from Graph
         44.2.7. no_grad() Context
         44.2.8. retain_graph
         44.2.9. Gradient Accumulation
    44.3. NN_Module
         44.3.1. Defining a Module
         44.3.2. __init__ (Layers)
         44.3.3. forward() Method
         44.3.4. parameters()
         44.3.5. named_parameters()
         44.3.6. to(device)
         44.3.7. train() / eval()
         44.3.8. state_dict()
         44.3.9. load_state_dict()
    44.4. DataLoaders
         44.4.1. Dataset Class
         44.4.2. __len__ and __getitem__
         44.4.3. TensorDataset
         44.4.4. DataLoader
         44.4.5. batch_size
         44.4.6. shuffle
         44.4.7. num_workers
         44.4.8. pin_memory
         44.4.9. collate_fn
         44.4.10. Custom Sampler
    44.5. Training_Loop
         44.5.1. Standard Training Loop Template
         44.5.2. Zero Gradients
         44.5.3. Forward Pass
         44.5.4. Compute Loss
         44.5.5. Backward Pass
         44.5.6. Optimizer Step
         44.5.7. Validation Loop
         44.5.8. Epoch Loop
         44.5.9. Training with Gradient Accumulation
         44.5.10. Mixed Precision Training (AMP)
         44.5.11. Distributed Training (DDP)
         44.5.12. Gradient Clipping

---

## 08_4_NLP

### Text_Preprocessing

45. Tokenization
    45.1. What is Tokenization
    45.2. Word Tokenization
    45.3. Subword Tokenization
         45.3.1. BPE (Byte-Pair Encoding)
         45.3.2. WordPiece
         45.3.3. Unigram
         45.3.4. SentencePiece
    45.4. Character Tokenization
    45.5. Byte Tokenization
    45.6. Tokenizers Library (HuggingFace)
    45.7. Special Tokens ([CLS], [SEP], [PAD], [UNK])
    45.8. Vocabulary Size
    45.9. Tokenizer Training

46. Stemming_Lemmatization
    46.1. Stemming
         46.1.1. What is Stemming
         46.1.2. Porter Stemmer
         46.1.3. Snowball Stemmer
         46.1.4. Lancaster Stemmer
         46.1.5. Issues (Over-stemming, Under-stemming)
    46.2. Lemmatization
         46.2.1. What is Lemmatization
         46.2.2. WordNet Lemmatizer
         46.2.3. spaCy Lemmatization
         46.2.4. Requires POS Tag
    46.3. Stemming vs Lemmatization
    46.4. When to Use Which
    46.5. Modern NLP (Often Skipped with Subword Tokens)

47. Stop_Words
    47.1. What are Stop Words
    47.2. Common Stop Word Lists
    47.3. NLTK Stop Words
    47.4. spaCy Stop Words
    47.5. When to Remove
    47.6. When NOT to Remove
    47.7. Custom Stop Words

48. Text_Cleaning
    48.1. Lowercasing
    48.2. Remove HTML Tags
    48.3. Remove URLs
    48.4. Remove Email Addresses
    48.5. Remove Numbers (or Replace)
    48.6. Remove Punctuation
    48.7. Remove Extra Whitespace
    48.8. Remove Special Characters
    48.9. Remove Emojis
    48.10. Unicode Normalization
    48.11. Regex Patterns for Cleaning

### Word_Embeddings

49. Word2Vec
    49.1. Distributional Hypothesis
    49.2. CBOW (Continuous Bag of Words)
         49.2.1. Predict Center Word from Context
         49.2.2. Architecture
    49.3. Skip-gram
         49.3.1. Predict Context from Center Word
         49.3.2. Architecture
         49.3.3. Negative Sampling
    49.4. Training Process
    49.5. Hyperparameters
         49.5.1. Window Size
         49.5.2. Embedding Dimension
         49.5.3. Negative Samples
         49.5.4. Epochs
    49.6. Word Analogies (king - man + woman = queen)
    49.7. Similarity (Cosine)
    49.8. Pre-trained Word2Vec
    49.9. Gensim Implementation
    49.10. Limitations
         49.10.1. One Vector per Word
         49.10.2. No Context Dependence
         49.10.3. OOV Words

50. GloVe
    50.1. Global Vectors
    50.2. Co-occurrence Matrix
    50.3. Weighting Function
    50.4. Training Objective
    50.5. vs Word2Vec
    50.6. Pre-trained GloVe
    50.7. When to Use

51. FastText
    51.1. Subword Embeddings
    51.2. Character N-grams
    51.3. Handling OOV Words
    51.4. vs Word2Vec
    51.5. Pre-trained FastText
    51.6. When to Use

### Contextual_Embeddings

52. BERT
    52.1. Bidirectional Encoder
    52.2. Pre-training Tasks
         52.2.1. Masked Language Model (MLM)
         52.2.2. Next Sentence Prediction (NSP)
    52.3. Tokenizer (WordPiece)
    52.4. Architecture Details
         52.4.1. Number of Layers
         52.4.2. Hidden Size
         52.4.3. Attention Heads
    52.5. BERT Variants
         52.5.1. BERT-base
         52.5.2. BERT-large
         52.5.3. BERT-wwm
         52.5.4. DistilBERT
         52.5.5. ALBERT
         52.5.6. RoBERTa
         52.5.7. DeBERTa
    52.6. Fine-tuning BERT
         52.6.1. Classification Head
         52.6.2. Token Classification (NER)
         52.6.3. Question Answering
         52.6.4. Multiple Choice
    52.7. Feature Extraction (No Fine-tuning)

53. GPT
    53.1. Generative Pre-trained Transformer
    53.2. Decoder-Only Architecture
    53.3. Autoregressive Language Modeling
    53.4. Pre-training (Next Token Prediction)
    53.5. GPT-2
    53.6. GPT-3
    53.7. GPT-3.5 (ChatGPT)
    53.8. GPT-4
    53.9. GPT-4o
    53.10. In-Context Learning
    53.11. Few-Shot Learning

54. T5
    54.1. Text-to-Text Transfer Transformer
    54.2. Encoder-Decoder Architecture
    54.3. All Tasks as Text-to-Text
    54.4. Pre-training (Span Corruption)
    54.5. Variants (T5-small, base, large, xl, xxl)
    54.6. When to Use

55. RoBERTa
    55.1. Robustly Optimized BERT
    55.2. Changes from BERT
         55.2.1. Removed NSP
         55.2.2. Dynamic Masking
         55.2.3. Larger Batch
         55.2.4. More Data
         55.2.5. Longer Training
    55.3. When to Use vs BERT

### Sentence_Embeddings

56. Sentence_Transformers
    56.1. What are Sentence Embeddings
    56.2. Problem with Pooling BERT
    56.3. Siamese Network Architecture
    56.4. Training Objective
         56.4.1. Contrastive Loss
         56.4.2. Triplet Loss
         56.4.3. Multiple Negatives Ranking Loss
    56.5. Pooling Strategies
         56.5.1. Mean Pooling
         56.5.2. Max Pooling
         56.5.3. CLS Token
    56.6. Popular Models
         56.6.1. all-MiniLM-L6-v2
         56.6.2. all-mpnet-base-v2
         56.6.3. bge-large-en-v1.5
         56.6.4. E5 Models
         56.6.5. GTE Models
    56.7. Usage
         56.7.1. encode()
         56.7.2. encode_multi_process()
         56.7.3. Batch Encoding
    56.8. Similarity Search
    56.9. Clustering Sentences
    56.10. Semantic Search
    56.11. Evaluation (MTEB Benchmark)
    56.12. Fine-tuning Sentence Transformers

### HuggingFace

57. Transformers_Library
    57.1. Installation
    57.2. Pipeline API
         57.2.1. text-classification
         57.2.2. token-classification (NER)
         57.2.3. question-answering
         57.2.4. text-generation
         57.2.5. summarization
         57.2.6. translation
         57.2.7. feature-extraction
         57.2.8. fill-mask
         57.2.9. text2text-generation
         57.2.10. zero-shot-classification
    57.3. AutoClasses
         57.3.1. AutoTokenizer
         57.3.2. AutoModel
         57.3.3. AutoModelForSequenceClassification
         57.3.4. AutoModelForTokenClassification
         57.3.5. AutoModelForQuestionAnswering
         57.3.6. AutoModelForCausalLM
         57.3.7. AutoModelForSeq2SeqLM
    57.4. Tokenizer Usage
         57.4.1. from_pretrained()
         57.4.2. encode() / __call__()
         57.4.3. decode()
         57.4.4. padding
         57.4.5. truncation
         57.4.6. max_length
         57.4.7. return_tensors
    57.5. Model Usage
         57.5.1. from_pretrained()
         57.5.2. Forward Pass
         57.5.3. Output Object
         57.5.4. logits
         57.5.5. last_hidden_state
         57.5.6. to(device)
    57.6. Trainer API
         57.6.1. TrainingArguments
         57.6.2. Trainer Class
         57.6.3. train()
         57.6.4. evaluate()
         57.6.5. predict()
         57.6.6. save_model()
         57.6.7. Callbacks
              57.6.7.1. EarlyStoppingCallback
              57.6.7.2. ModelCheckpoint

58. Pipeline_API
    58.1. Quick Start
    58.2. Custom Models
    58.3. Custom Tokenizer
    58.4. Batch Processing
    58.5. Device Selection
    58.6. Limitations

59. Model_Hub
    59.1. Browsing Models
    59.2. Model Cards
    59.3. Filtering Models
    59.4. Downloading Models
    59.5. Uploading Models
    59.6. Model Versions
    59.7. Spaces (Demo)

60. Fine_Tuning
    60.1. Full Fine-tuning
         60.1.1. All Parameters Trainable
         60.1.2. High Memory
         60.1.3. Catastrophic Forgetting Risk
    60.2. Parameter-Efficient Fine-Tuning (PEFT)
         60.2.1. LoRA
              60.2.1.1. Low-Rank Adaptation
              60.2.1.2. Rank (r)
              60.2.1.3. Alpha
              60.2.1.4. Target Modules
              60.2.1.5. Memory Savings
         60.2.2. QLoRA
              60.2.2.1. Quantized LoRA
              60.2.2.2. 4-bit NormalFloat
              60.2.2.3. Double Quantization
              60.2.2.4. Paged Optimizers
         60.2.3. Adapters
         60.2.4. Prefix Tuning
         60.2.5. Prompt Tuning
         60.2.6. P-Tuning v2
    60.3. Supervised Fine-Tuning (SFT)
         60.3.1. Instruction Dataset
         60.3.2. Chat Template
         60.3.3. Training Script
    60.4. RLHF
         60.4.1. Reward Model Training
         60.4.2. PPO Training
         60.4.3. KL Penalty
    60.5. DPO
         60.5.1. Direct Preference Optimization
         60.5.2. No Reward Model
         60.5.3. Simpler than RLHF
    60.6. Fine-tuning with PEFT Library
    60.7. Fine-tuning with TRL Library
    60.8. Fine-tuning with Unsloth

61. Inference_Optimization
    61.1. Quantization
         61.1.1. Post-Training Quantization (PTQ)
         61.1.2. Quantization-Aware Training (QAT)
         61.1.3. INT8 Quantization
         61.1.4. INT4 Quantization
         61.1.5. GPTQ
         61.1.6. AWQ
         61.1.7. bitsandbytes
    61.2. Pruning
    61.3. Knowledge Distillation
    61.4. Speculative Decoding
    61.5. KV Cache
    61.6. Continuous Batching
    61.7. Flash Attention
    61.8. vLLM
    61.9. TensorRT-LLM
    61.10. ONNX Runtime
    61.11. CTranslate2
    61.12. llama.cpp
         61.12.1. GGUF Format
         61.12.2. CPU Inference
         61.12.3. Quantization Levels (Q2, Q4, Q5, Q8)
         61.12.4. Ollama Integration

---

## 08_5_Computer_Vision

### Preprocessing

62. Image_Preprocessing
    62.1. Image Representation
         62.1.1. Pixels
         62.1.2. Channels (RGB, Grayscale, RGBA)
         62.1.3. Data Type (uint8, float32)
         62.1.4. Shape (H, W, C)
    62.2. Reading Images
         62.2.1. PIL/Pillow
         62.2.2. OpenCV
         62.2.3. torchvision
    62.3. Resizing
         62.3.1. Bilinear Interpolation
         62.3.2. Bicubic Interpolation
         62.3.3. Nearest Neighbor
         62.3.4. Maintain Aspect Ratio
    62.4. Normalization
         62.4.1. Mean Subtraction
         62.4.2. Std Division
         62.4.3. ImageNet Normalization
         62.4.4. Min-Max Normalization
    62.5. Color Space Conversion
         62.5.1. RGB to Grayscale
         62.5.2. RGB to HSV
         62.5.3. RGB to LAB
    62.6. Histogram Equalization
    62.7. CLAHE
    62.8. Noise Reduction
         62.8.1. Gaussian Blur
         62.8.2. Median Filter
         62.8.3. Bilateral Filter
    62.9. Edge Detection
         62.9.1. Sobel
         62.9.2. Canny
         62.9.3. Laplacian
    62.10. Thresholding
         62.10.1. Global Threshold
         62.10.2. Adaptive Threshold
         62.10.3. Otsu's Method
    62.11. Morphological Operations
         62.11.1. Erosion
         62.11.2. Dilation
         62.11.3. Opening
         62.11.4. Closing

### Object_Detection

63. YOLO
    63.1. What is YOLO
    63.2. YOLO Approach (Single Shot)
    63.3. Grid Division
    63.4. Anchor Boxes
    63.5. Bounding Box Encoding (tx, ty, tw, th)
    63.6. Objectness Score
    63.7. Class Prediction
    63.8. Non-Maximum Suppression (NMS)
    63.9. IoU (Intersection over Union)
    63.10. YOLO Versions
         63.10.1. YOLOv1
         63.10.2. YOLOv2 (YOLO9000)
         63.10.3. YOLOv3
         63.10.4. YOLOv4
         63.10.5. YOLOv5 (Ultralytics)
         63.10.6. YOLOv6
         63.10.7. YOLOv7
         63.10.8. YOLOv8 (Ultralytics)
         63.10.9. YOLOv9
         63.10.10. YOLOv10
         63.10.11. YOLOv11
    63.11. YOLOv8 Details
         63.11.1. Architecture
         63.11.2. Anchor-Free
         63.11.3. C2f Module
         63.11.4. Detection Head
         63.11.5. Loss Function
    63.12. Training YOLO
         63.12.1. Dataset Format (YOLO)
         63.12.2. data.yaml
         63.12.3. Ultralytics CLI
         63.12.4. Hyperparameters
         63.12.5. Transfer Learning
    63.13. Evaluation Metrics
         63.13.1. mAP@0.5
         63.13.2. mAP@0.5:0.95
         63.13.3. Precision-Recall Curve
         63.13.4. F1-Confidence Curve
    63.14. Inference
         63.14.1. Ultralytics Inference
         63.14.2. Confidence Threshold
         63.14.3. IoU Threshold
         63.14.4. Image/Video/Stream

64. SSD
    64.1. Single Shot MultiBox Detector
    64.2. Multi-scale Feature Maps
    64.3. Default Boxes
    64.4. vs YOLO

65. Faster_RCNN
    65.1. Two-Stage Detector
    65.2. Region Proposal Network (RPN)
    65.3. ROI Pooling
    65.4. Classification and Regression Head
    65.5. vs YOLO (Speed vs Accuracy)

66. Real_Time_Inference
    66.1. ONNX_Runtime
         66.1.1. Export to ONNX
         66.1.2. ONNX Runtime Python
         66.1.3. ONNX Runtime for Mobile
         66.1.4. GPU Acceleration
    66.2. TensorRT
         66.2.1. What is TensorRT
         66.2.2. Optimization Pipeline
         66.2.3. Building Engine
         66.2.4. Inference
         66.2.5. NVIDIA GPU Required
    66.3. OpenVINO
         66.3.1. Intel Optimization
         66.3.2. CPU/GPU/NPU
         66.3.3. Model Conversion
         66.3.4. Inference
    66.4. TFLite
         66.4.1. Conversion
         66.4.2. Mobile Deployment
         66.4.3. Flutter TFLite Plugin
    66.5. MediaPipe
         66.5.1. On-Device ML
         66.5.2. Pre-built Solutions
         66.5.3. Face Detection
         66.5.4. Object Detection
         66.5.5. Pose Estimation
    66.6. Flutter Integration for Real-time
         66.6.1. CameraX → Platform Channel
         66.6.2. Frame Processing Pipeline
         66.6.3. Isolate for Inference
         66.6.4. Bounding Box Overlay

---

## 08_6_MLOps

### Pipeline_Design

67. ML_Pipeline_Design
    67.1. What is ML Pipeline
    67.2. Pipeline Stages
         67.2.1. Data Ingestion
         67.2.2. Data Validation
         67.2.3. Data Preprocessing
         67.2.4. Feature Engineering
         67.2.5. Model Training
         67.2.6. Model Evaluation
         67.2.7. Model Validation
         67.2.8. Model Registration
         67.2.9. Model Deployment
    67.3. Pipeline Orchestrators
         67.3.1. Apache Airflow
         67.3.2. Kubeflow Pipelines
         67.3.3. ZenML
         67.3.4. Prefect
         67.3.5. Dagster
    67.4. Pipeline as Code
    67.5. Pipeline Versioning
    67.6. Pipeline Caching
    67.7. Pipeline Monitoring

### Model_Versioning

68. Model_Versioning
    68.1. Why Version Models
    68.2. What to Version
         68.2.1. Model Weights
         68.2.2. Model Architecture Code
         68.2.3. Training Code
         68.2.4. Data Version
         68.2.5. Configuration
         68.2.6. Environment
    68.3. MLflow
         68.3.1. MLflow Tracking
              68.3.1.1. Log Parameters
              68.3.1.2. Log Metrics
              68.3.1.3. Log Artifacts
              68.3.1.4. Log Model
         68.3.2. MLflow Model Registry
              68.3.2.1. Register Model
              68.3.2.2. Model Stages (None, Staging, Production, Archived)
              68.3.2.3. Model Versioning
              68.3.2.4. Model Aliases
              68.3.2.5. Transitions
         68.3.3. MLflow Models
              68.3.3.1. Flavor (sklearn, pytorch, tensorflow)
              68.3.3.2. conda.yaml
              68.3.3.3. MLmodel File
         68.3.4. MLflow Projects
         68.3.5. MLflow UI
    68.4. DVC
         68.4.1. Data Version Control
         68.4.2. .dvc Files
         68.4.3. dvc push / pull
         68.4.4. dvc repro
         68.4.5. Data Pipeline (dvc.yaml)
         68.4.6. Remote Storage (S3, GCS, Azure)
         68.4.7. DVC vs Git LFS

### Experiment_Tracking

69. Experiment_Tracking
    69.1. Why Track Experiments
    69.2. What to Track
         69.2.1. Hyperparameters
         69.2.2. Metrics
         69.2.3. Artifacts (Model, Plots, Files)
         69.2.4. Code Version (Git Commit)
         69.2.5. Environment (Requirements)
         69.2.6. Start/End Time
         69.2.7. Status (Running, Finished, Failed)
    69.3. MLflow Tracking (Details)
    69.4. Weights & Biases
         69.4.1. wandb.init()
         69.4.2. wandb.log()
         69.4.3. wandb.config
         69.4.4. wandb.watch()
         69.4.5. Artifacts
         69.4.6. Tables
         69.4.7. Reports
         69.4.8. Sweeps (Hyperparameter Search)
    69.5. TensorBoard
         69.5.1. Scalar Logging
         69.5.2. Histogram Logging
         69.5.3. Image Logging
         69.5.4. Graph Logging
         69.5.5. Embedding Projector
         69.5.6. HParams Plugin
    69.6. Neptune.ai
    69.7. Comet ML
    69.8. ClearML
    69.9. Comparison of Tools

### Model_Serving

70. Model_Serving
    70.1. What is Model Serving
    70.2. Serving Patterns
         70.2.1. REST API
         70.2.2. gRPC
         70.2.3. Batch Prediction
         70.2.4. Streaming
    70.3. FastAPI_Serving
         70.3.1. Load Model at Startup
         70.3.2. Request Validation (Pydantic)
         70.3.3. Prediction Endpoint
         70.3.4. Health Check
         70.3.5. Async Inference
         70.3.6. Concurrency Handling
         70.3.7. Error Handling
    70.4. TorchServe
         70.4.1. What is TorchServe
         70.4.2. Model Archive (.mar)
         70.4.3. Handler
         70.4.4. Start Server
         70.4.5. Management API
         70.4.6. Inference API
         70.4.7. Scaling
    70.5. TensorFlow_Serving
         70.5.1. SavedModel Format
         70.5.2. gRPC API
         70.5.3. REST API
         70.5.4. Model Versioning
         70.5.5. Warmup
    70.6. Triton_Inference_Server
         70.6.1. NVIDIA Triton
         70.6.2. Multiple Frameworks
         70.6.3. Dynamic Batching
         70.6.4. Model Repository
         70.6.5. Ensemble Models
         70.6.6. Backend Optimization
    70.7. BentoML
         70.7.1. Bento (Packaged Model)
         70.7.2. Service Definition
         70.7.3. CLI Tools
         70.7.4. Yatai (Model Registry)
    70.8. Serving LLMs
         70.8.1. vLLM Server
         70.8.2. Text Generation Inference (TGI)
         70.8.3. Ollama Server
         70.8.4. llama.cpp Server
         70.8.5. LiteLLM Proxy
         70.8.6. OpenAI-compatible API

### Model_Monitoring

71. Model_Monitoring
    71.1. Why Monitor Models
    71.2. What to Monitor
    71.3. Data_Drift
         71.3.1. What is Data Drift
         71.3.2. Detection Methods
              71.3.2.1. Statistical Tests (KS, PSI, Chi-square)
              71.3.2.2. Distance Measures (Wasserstein, KL Divergence)
              71.3.2.3. Feature Distribution Comparison
              71.3.2.4. PCA-based Detection
         71.3.3. Tools (Evidently AI, NannyML)
    71.4. Concept_Drift
         71.4.1. What is Concept Drift
         71.4.2. Types (Sudden, Gradual, Incremental, Recurring)
         71.4.3. Detection Methods
              71.4.3.1. Performance Monitoring
              71.4.3.2. Prediction Distribution
              71.4.3.3. Reference vs Current
         71.4.4. Handling Concept Drift
    71.5. Performance_Degradation
         71.5.1. Monitoring Key Metrics
         71.5.2. Alerting on Thresholds
         71.5.3. Comparison with Baseline
    71.6. Prediction Monitoring
         71.6.1. Prediction Distribution
         71.6.2. Confidence Scores
         71.6.3. Outlier Predictions
    71.7. Infrastructure Monitoring
         71.7.1. Latency
         71.7.2. Throughput
         71.7.3. Error Rate
         71.7.4. Resource Usage
    71.8. Monitoring Tools
         71.8.1. Evidently AI
         71.8.2. NannyML
         71.8.3. Whylogs
         71.8.4. Fiddler AI
         71.8.5. Arize
         71.8.6. Prometheus + Grafana (Custom)
    71.9. Alerting and Incident Response
    71.10. Model Retraining Triggers

### Feature_Store

72. Feature_Store
    72.1. What is Feature Store
    72.2. Why Feature Store
         72.2.1. Consistency (Training-Serving)
         72.2.2. Feature Reuse
         72.2.3. Feature Discovery
         72.2.4. Point-in-Time Correctness
    72.3. Feature Store Components
         72.3.1. Feature Registry
         72.3.2. Offline Store (Training)
         72.3.3. Online Store (Serving)
         72.3.4. Feature Transformation
    72.4. Feast
         72.4.1. Feature Definitions
         72.4.2. Entity Definitions
         72.4.3. Feature Views
         72.4.4. Offline Retrieval (Historical)
         72.4.5. Online Retrieval (Real-time)
         72.4.6. Materialization
         72.4.7. Feature Services
         72.4.8. Infrastructure (Redis, BigQuery, etc.)
    72.5. Tecton
    72.6. Hopsworks
    72.7. When to Use Feature Store
    72.8. When NOT to Use
```