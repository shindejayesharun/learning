# Machine Learning Fundamentals: Paradigms (Supervised, Unsupervised & Reinforcement Learning)

Taxonomy of machine learning paradigms, algorithms, Markov Decision Processes (MDP), and Q-Learning.

---

## 1. Machine Learning Paradigms Overview

```
                                  Machine Learning
                                         │
        ┌────────────────────────────────┼────────────────────────────────┐
        ▼                                ▼                                ▼
Supervised Learning            Unsupervised Learning            Reinforcement Learning
(Labeled Data: X -> y)         (Unlabeled Data: X)              (Agent, Environment, Reward)
├── Classification             ├── Clustering                   ├── Q-Learning
└── Regression                 └── Dimensionality Reduction     └── Policy Gradients
```

---

## 2. Reinforcement Learning (RL) Framework

```
                 ┌──────────────────────────────────────────┐
                 │               Environment                │
                 └───────────────┬──────────▲───────────────┘
                                 │          │
                     State (S)   │          │  Action (A)
                     Reward (R)  │          │
                                 ▼          │
                 ┌──────────────────────────┴───────────────┐
                 │                  Agent                   │
                 └──────────────────────────────────────────┘
```

### Bellman Equation for Q-Learning
$$Q(s, a) \leftarrow Q(s, a) + \alpha \left[ r + \gamma \max_{a'} Q(s', a') - Q(s, a) \right]$$
