# Machine Learning — Categories & Subcategories

For interviews, the easiest way to understand Machine Learning is:

```text
Machine Learning
│
├── 1. Supervised Learning
│   ├── Regression
│   └── Classification
│       ├── Binary Classification
│       ├── Multiclass Classification
│       └── Multilabel Classification
│
├── 2. Unsupervised Learning
│   ├── Clustering
│   ├── Dimensionality Reduction
│   └── Association Rule Learning
│
├── 3. Semi-Supervised Learning
│
├── 4. Self-Supervised Learning
│
└── 5. Reinforcement Learning
    ├── Value-Based
    ├── Policy-Based
    └── Actor-Critic
```

There are also **ensemble methods** and **deep learning** techniques, but those are better understood as algorithm/model families rather than top-level learning categories.

---

# 1. Supervised Learning

### Definition

In **supervised learning**, we train the model using **labeled data**.

That means we provide:

```text
Input X  →  Expected Output Y
```

The model learns the relationship:

```text
X → Y
```

### Example

Suppose we have house data:

|       Area | Bedrooms | Location |  Price |
| ---------: | -------: | -------- | -----: |
| 1000 sq.ft |        2 | Pune     |   ₹50L |
| 1500 sq.ft |        3 | Pune     |   ₹75L |
| 2000 sq.ft |        3 | Mumbai   | ₹1.5Cr |

Here:

```text
Input  = Area, Bedrooms, Location
Output = Price
```

The model learns from historical examples and predicts the price of a new house.

### Main supervised-learning categories

```text
Supervised Learning
│
├── Regression
└── Classification
```

---

# 1.1 Regression

Regression is used when the output is a **continuous numerical value**.

Examples:

* House price → ₹75.5 lakh
* Temperature → 32.5°C
* Salary → ₹18.7 lakh
* Sales → ₹5,43,000
* Delivery time → 35.5 minutes

### Example

```text
Area = 1500 sq.ft
Bedrooms = 3
Location = Pune

             ↓

Regression Model

             ↓

Predicted Price = ₹82 lakh
```

### Common regression algorithms

* Linear Regression
* Multiple Linear Regression
* Polynomial Regression
* Decision Tree Regression
* Random Forest Regression
* Gradient Boosting
* XGBoost
* LightGBM
* Support Vector Regression

### Real-world example

An e-commerce company wants to predict:

> "How many products will we sell tomorrow?"

Input:

```text
Previous sales
Price
Discount
Festival
Advertising
Season
```

Output:

```text
Expected sales = 12,500 units
```

That's a **regression problem**.

---

# 1.2 Classification

Classification is used when the output belongs to a **category/class**.

Example:

```text
Email → Spam / Not Spam
```

or:

```text
Transaction → Fraud / Genuine
```

Classification has several important subcategories.

---

## 1.2.1 Binary Classification

Only **two possible classes**.

Examples:

```text
Spam / Not Spam
Fraud / Genuine
Pass / Fail
Disease / No Disease
Customer will churn / Won't churn
```

Example:

```text
Transaction details
       ↓
Classification Model
       ↓
Fraud
```

Common algorithms:

* Logistic Regression
* Decision Tree
* Random Forest
* SVM
* XGBoost
* Neural Networks

---

# 1.2.2 Multiclass Classification

There are **more than two classes**, but each input normally belongs to **one class**.

Example:

```text
Image
 ↓
Cat
Dog
Horse
Bird
```

Another example:

```text
Customer complaint
        ↓
Billing
Technical
Account
Delivery
Refund
```

The model chooses one class.

### Example

```text
Input:
"I cannot log into my account"

             ↓

Model

             ↓

Class = Account/Login
```

---

# 1.2.3 Multilabel Classification

One input can belong to **multiple classes simultaneously**.

For example, an image can contain:

```text
Car + Person + Dog + Traffic Light
```

The model doesn't have to choose only one.

Output:

```text
[Car, Person, Dog, Traffic Light]
```

Another example is document classification.

A document could be:

```text
Finance
Government
Legal
Confidential
```

at the same time.

### Important interview difference

```text
Binary       → 2 classes
Multiclass   → many classes, usually one output class
Multilabel   → many classes can be true simultaneously
```

---

# 2. Unsupervised Learning

### Definition

In **unsupervised learning**, we don't provide the correct output labels.

We give the model data and ask it to discover **patterns, structures, or relationships**.

```text
Input Data
    ↓
ML Model
    ↓
Patterns / Groups / Structure
```

Example:

An e-commerce company has customer data:

```text
Customer
Age
Income
Purchases
Frequency
```

There is no label saying:

```text
Premium Customer
Normal Customer
Occasional Customer
```

The algorithm can discover these groups itself.

### Main categories

```text
Unsupervised Learning
│
├── Clustering
├── Dimensionality Reduction
└── Association Rule Learning
```

---

# 2.1 Clustering

Clustering means **grouping similar data points together**.

The model doesn't know the groups beforehand.

### Example

Suppose we have customers:

```text
Customer A → high income, high spending
Customer B → high income, high spending
Customer C → low income, low spending
Customer D → medium income, medium spending
```

A clustering algorithm might discover:

```text
Cluster 1 → High-value customers
Cluster 2 → Medium-value customers
Cluster 3 → Low-value customers
```

### Common algorithms

* K-Means
* Hierarchical Clustering
* DBSCAN
* Gaussian Mixture Models

### Real-world applications

**E-commerce**

Customer segmentation.

**Cybersecurity**

Group similar network behavior.

**Healthcare**

Group patients with similar characteristics.

**Geography**

Group locations based on characteristics.

---

# 2.2 Dimensionality Reduction

Suppose your dataset has:

```text
500 features
```

Working with 500 dimensions can be expensive and sometimes unnecessary.

Dimensionality reduction converts:

```text
500 dimensions
       ↓
50 dimensions
```

while trying to preserve important information.

### Common algorithms

* PCA — Principal Component Analysis
* t-SNE
* UMAP
* Autoencoders

### Why use it?

1. Reduce computation
2. Reduce storage
3. Remove redundant information
4. Visualization
5. Sometimes reduce noise
6. Help downstream ML models

### Example

Suppose customer data has:

```text
Age
Income
Salary
Monthly spending
Annual spending
Number of purchases
...
100 features
```

PCA may reduce this to:

```text
100 features → 10 principal components
```

The resulting components can then be used for modeling or visualization.

---

# 2.3 Association Rule Learning

This discovers **relationships between items/events**.

The classic example is:

> Customers who buy X often buy Y.

Example:

```text
Bread → Butter
Laptop → Laptop Bag
Phone → Phone Cover
```

### Famous algorithm

**Apriori**

Another:

**FP-Growth**

### E-commerce example

Suppose transaction data shows:

```text
1000 customers bought:
Milk + Bread

700 customers bought:
Milk + Bread + Butter
```

The system can discover:

```text
Milk + Bread → Butter
```

This can be used for:

* Recommendation systems
* Cross-selling
* Market basket analysis

---

# 3. Semi-Supervised Learning

This is a combination of:

```text
Small amount of labeled data
+
Large amount of unlabeled data
```

Example:

Suppose you have:

```text
1,000 labeled images
+
100,000 unlabeled images
```

Labeling 100,000 images manually is expensive.

Semi-supervised learning tries to use the unlabeled data along with the smaller labeled dataset.

### Typical flow

```text
Labeled Data
     +
Unlabeled Data
     ↓
Semi-Supervised Model
     ↓
Improved Learning
```

### Real-world example

Medical image classification.

You may have:

```text
5,000 X-rays labeled by doctors
500,000 X-rays without labels
```

Doctors don't have to manually label every image.

### Common approaches

* Pseudo-labeling
* Consistency regularization
* Label propagation

---

# 4. Self-Supervised Learning

This is extremely important in modern **AI/LLM systems**.

In self-supervised learning, the system creates a learning signal **from the data itself**.

There isn't necessarily a human-provided label.

### Example — language model

Consider:

```text
"The capital of France is ____."
```

The model learns to predict:

```text
Paris
```

The training data itself provides the target.

Another example:

```text
The cat is sitting on the ___.
```

Model predicts:

```text
mat
```

This is one of the fundamental ideas behind modern language-model pretraining.

### Computer vision example

Take an image and hide part of it:

```text
Original image
      ↓
Hide part
      ↓
Model predicts missing information
```

### Important distinction

```text
Supervised:
Human provides labels

Self-supervised:
Data itself creates the training signal
```

---

# 5. Reinforcement Learning

Reinforcement Learning (RL) is based on **learning through interaction and feedback**.

An **agent** interacts with an **environment**.

```text
        Environment
             ↑
             │
          Action
             │
           Agent
             ↑
             │
          Reward
```

The agent takes an action and receives a reward or penalty.

### Example — game

Suppose an AI plays chess.

```text
Agent → Move
         ↓
      Chess Game
         ↓
Reward / Penalty
         ↓
Agent learns
```

If it wins:

```text
+1
```

If it loses:

```text
-1
```

Over many games, it learns better strategies.

---

# RL terminology

These terms are very important for interviews:

### Agent

The learner/decision maker.

Example:

```text
Robot
Game AI
Trading system
```

### Environment

The world in which the agent operates.

```text
Chess board
Road
Game
Robot environment
```

### State

Current situation.

```text
Current chess board
Robot's current position
Current traffic condition
```

### Action

What the agent does.

```text
Move chess piece
Turn left
Accelerate
Stop
```

### Reward

Feedback from the environment.

```text
Win → +1
Lose → -1
```

### Policy

Strategy used by the agent to choose an action.

```text
State → Policy → Action
```

---

# RL Subcategories

## 5.1 Value-Based Learning

The model learns the **value of actions/states**.

A famous algorithm:

**Q-Learning**

Another:

**Deep Q-Network — DQN**

Example:

```text
State = Chess position

Action A → Value 0.8
Action B → Value 0.2
Action C → Value 0.6

Choose Action A
```

---

# 5.2 Policy-Based Learning

Instead of primarily learning action values, the model directly learns a **policy**.

The policy determines:

```text
Given state → which action should I take?
```

Examples:

* Policy Gradient
* REINFORCE

Useful when the action space is continuous.

---

# 5.3 Actor-Critic

Actor-Critic combines ideas from both.

```text
Actor
 ↓
Chooses action

Critic
 ↓
Evaluates action
```

So:

```text
Environment
     ↓
   State
     ↓
   Actor
     ↓
   Action
     ↓
Environment
     ↓
 Reward
     ↓
  Critic
     ↓
Feedback to Actor
```

Examples:

* A2C
* A3C
* PPO
* DDPG
* SAC

---

# 6. Ensemble Learning

This is slightly different from the previous categories.

Instead of relying on one model, **ensemble learning combines multiple models**.

```text
Model 1 ─┐
Model 2 ─┼──→ Combined Prediction
Model 3 ─┘
```

The idea is:

> Multiple weaker or diverse models can collectively produce a stronger prediction.

### Main types

```text
Ensemble Learning
│
├── Bagging
├── Boosting
└── Stacking
```

---

## 6.1 Bagging

Train multiple models independently and combine their predictions.

Famous example:

**Random Forest**

```text
Decision Tree 1 ─┐
Decision Tree 2 ─┤
Decision Tree 3 ─┼→ Final prediction
Decision Tree 4 ─┤
Decision Tree 5 ─┘
```

---

## 6.2 Boosting

Models are trained **sequentially**, with later models focusing on errors made by earlier models.

Examples:

* AdaBoost
* Gradient Boosting
* XGBoost
* LightGBM
* CatBoost

Very common in practical tabular-data problems.

---

## 6.3 Stacking

Different types of models make predictions, and another model learns how to combine them.

```text
Random Forest ──┐
XGBoost ────────┼→ Meta Model → Final Prediction
SVM ────────────┘
```

---

# 7. Deep Learning — Where Does It Fit?

This is important because people often mix up **ML categories** and **DL categories**.

Deep Learning is a **subfield of Machine Learning**.

```text
Artificial Intelligence
        │
        ↓
Machine Learning
        │
        ↓
Deep Learning
```

Deep learning uses **neural networks with multiple layers**.

Major deep-learning architectures include:

```text
Deep Learning
│
├── ANN / DNN
├── CNN
├── RNN
├── LSTM
├── GRU
├── Transformer
├── Autoencoder
└── GAN
```

### Examples

**CNN**

Used heavily for:

```text
Image classification
Object detection
Face recognition
```

**RNN/LSTM/GRU**

Historically used for:

```text
Time series
Speech
Sequential data
Text
```

**Transformer**

Used extensively for:

```text
LLMs
Machine translation
Text generation
Multimodal AI
```

Examples include architectures behind modern language models.

---

# Complete Interview-Friendly Hierarchy

You can remember it like this:

```text
AI
│
└── Machine Learning
    │
    ├── Supervised Learning
    │   │
    │   ├── Regression
    │   │
    │   └── Classification
    │       ├── Binary
    │       ├── Multiclass
    │       └── Multilabel
    │
    ├── Unsupervised Learning
    │   │
    │   ├── Clustering
    │   ├── Dimensionality Reduction
    │   └── Association Rules
    │
    ├── Semi-Supervised Learning
    │
    ├── Self-Supervised Learning
    │
    ├── Reinforcement Learning
    │   ├── Value-Based
    │   ├── Policy-Based
    │   └── Actor-Critic
    │
    └── Deep Learning
        ├── ANN / DNN
        ├── CNN
        ├── RNN
        ├── LSTM
        ├── GRU
        ├── Transformer
        ├── Autoencoder
        └── GAN
```

## Quick Interview Answer

> **Machine Learning can broadly be categorized into supervised, unsupervised, semi-supervised, self-supervised, and reinforcement learning.**
>
> In **supervised learning**, the model learns from labeled data and the main tasks are regression and classification. Regression predicts continuous values, while classification predicts categories.
>
> In **unsupervised learning**, there are no predefined labels, and the model discovers patterns using techniques such as clustering, dimensionality reduction, and association rules.
>
> **Semi-supervised learning** combines a small amount of labeled data with a large amount of unlabeled data.
>
> **Self-supervised learning** generates the learning signal from the data itself and is widely used for pretraining modern language and vision models.
>
> **Reinforcement learning** involves an agent interacting with an environment and learning from rewards and penalties. Its major approaches include value-based, policy-based, and actor-critic methods.

### One-line memory trick

**Supervised = Learn from answers**
**Unsupervised = Find hidden patterns**
**Semi-supervised = Few answers + lots of data**
**Self-supervised = Data creates its own answers**
**Reinforcement = Learn through rewards**
