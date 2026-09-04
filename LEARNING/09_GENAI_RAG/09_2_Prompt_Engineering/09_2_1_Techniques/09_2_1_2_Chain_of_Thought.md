# 9.2.1.2 Chain-of-Thought (CoT) Prompting

Chain-of-Thought (CoT) prompting, introduced by Wei et al. (Google, 2022), is a prompting methodology that guides Large Language Models to decompose multi-step reasoning problems into intermediate steps before generating the final answer.

---

## 9.2.1.2.1 The "Let's Think Step by Step" Heuristic

In Zero-Shot configurations, Kojima et al. (2022) discovered that simply appending the magic phrase **"Let's think step by step"** to the end of a prompt significantly boosts performance on mathematical and logical benchmarks.

```
┌────────────────────────────────────────────────────────┐
│                   Standard Prompt                      │
│ Q: A juggler can juggle 16 balls. Half of the balls    │
│    are golf balls, and half of the golf balls are blue.│
│    How many blue golf balls are there?                 │
│ A: [Direct Answer] ──► Model outputs: 8 (Incorrect)    │
└────────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────────┐
│                  Zero-Shot CoT Prompt                  │
│ Q: A juggler can juggle 16 balls. Half of the balls    │
│    are golf balls, and half of the golf balls are blue.│
│    How many blue golf balls are there?                 │
│ A: Let's think step by step.                           │
│ ──► Model outputs:                                     │
│ 1. The total number of balls is 16.                    │
│ 2. Half of them are golf balls, so 16 / 2 = 8 golf     │
│    balls.                                              │
│ 3. Half of the golf balls are blue, so 8 / 2 = 4 blue  │
│    golf balls.                                         │
│ Therefore, the answer is 4. (Correct)                  │
└────────────────────────────────────────────────────────┘
```

---

## 9.2.1.2.2 Why Chain-of-Thought Works

From an architectural and computational perspective, CoT works because:

1.  **Computational Path Length**: Decoder-only Transformers allocate a fixed amount of computation (floating-point operations) per token generated (determined by layer count $N$ and hidden size $d$). If a model is forced to output a direct answer immediately, it only has a single forward pass over its final layer weights to solve the entire problem. By forcing the model to generate intermediate tokens, it performs multiple sequential forward passes, allocating significantly more computational steps (FLOPs) to the problem before arriving at the final output token.
2.  **KV Cache Working Memory**: Generating intermediate steps allows the model to write its thoughts to its KV cache. In future steps, self-attention queries can attend directly to these verified intermediate values in its active "working memory" rather than attempting to calculate everything in parallel latent states.

---

## 9.2.1.2.3 Zero-Shot vs. Few-Shot CoT

### Zero-Shot CoT
Instructs the model to write out steps using natural language directives:
*   *"Explain your reasoning step by step before outputting the final number."*

### Few-Shot CoT
Provides the model with examples of problem-solving paths. This is highly effective because it demonstrates the level of detail and formatting required for the reasoning:

```
Prompt:
Q: Roger has 5 tennis balls. He buys 2 more cans of tennis balls. Each can has 3 tennis balls. How many tennis balls does Roger have now?
A: Roger started with 5 balls. 2 cans of 3 balls each is 6 balls. 5 + 6 = 11. The answer is 11.

Q: The cafeteria had 23 apples. If they used 20 to make lunch and bought 6 more, how many apples do they have?
A: The cafeteria started with 23 apples. They used 20, so they had 23 - 20 = 3 apples. They bought 6 more, so they have 3 + 6 = 9. The answer is 9.

Q: [Target math query]
A:
```

---

## 9.2.1.2.4 Domain-Specific Worked Examples

### 1. Mathematical Reasoning (Arithmetic & Algebra)
*   **Prompt**: *"A farmer has 15 chickens and some cows. The animals have a total of 46 legs. How many cows does the farmer have? Let's think step by step."*
*   **CoT Completion**:
    1.  Let $C$ be the number of chickens and $V$ be the number of cows.
    2.  We are given that the number of chickens $C = 15$.
    3.  Each chicken has 2 legs, so the total legs from chickens is $15 \times 2 = 30$ legs.
    4.  The total number of legs is 46.
    5.  Therefore, the legs from cows must be $\text{Total legs} - \text{Chicken legs} = 46 - 30 = 16$ legs.
    6.  Each cow has 4 legs.
    7.  So, the number of cows is $16 / 4 = 4$ cows.
    8.  The answer is 4.

### 2. Propositional Logic Reasoning
*   **Prompt**: 
    ```
    Evaluate the following logical argument:
    Premise 1: If it rains, the ground is wet.
    Premise 2: The ground is wet.
    Conclusion: Therefore, it rained.
    Let's think step by step.
    ```
*   **CoT Completion**:
    1.  Let $P$ represent "It rains" and $Q$ represent "The ground is wet".
    2.  Premise 1 states: $P \implies Q$ (If $P$, then $Q$).
    3.  Premise 2 states: $Q$ is True (The ground is wet).
    4.  The conclusion states: $P$ is True (Therefore, it rained).
    5.  This argument form is: $((P \implies Q) \land Q) \implies P$.
    6.  In formal logic, this is a fallacy known as **affirming the consequent**. Just because the ground is wet ($Q$) does not guarantee it rained ($P$); the ground could be wet due to a sprinkler or a broken pipe.
    7.  Therefore, the argument is logically **invalid**.

### 3. Multi-Step Deduction
*   **Prompt**: *"John is taller than Alice. Alice is taller than Bob. Bob is shorter than Claire. Claire is shorter than Alice. Who is the shortest person? Let's think step by step."*
*   **CoT Completion**:
    1.  We have the relations:
        *   John > Alice
        *   Alice > Bob
        *   Bob < Claire (which means Claire > Bob)
        *   Claire < Alice (which means Alice > Claire)
    2.  Let's order them relative to Bob:
        *   Bob is shorter than Alice (since Alice > Bob).
        *   Bob is shorter than Claire (since Claire > Bob).
        *   So Bob is shorter than both Alice and Claire.
    3.  Let's check John:
        *   John is taller than Alice, so John is taller than Bob.
    4.  Comparing the heights:
        *   John > Alice > Claire > Bob
    5.  Bob is shorter than everyone in this list.
    6.  The shortest person is Bob.
