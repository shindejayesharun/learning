# 9.1.2.3 Advanced Reasoning Frameworks (ToT, Self-Consistency, ReAct)

To solve complex engineering, coding, and planning tasks, standard linear prompting (including Chain-of-Thought) is often insufficient. Advanced reasoning frameworks introduce branching search patterns, consensus voting, and interactive tool-use feedback loops.

---

## 9.2.1.3.1 Tree of Thoughts (ToT)

Introduced by Yao et al. (Princeton, 2023), **Tree of Thoughts (ToT)** generalizes Chain-of-Thought by allowing the model to explore multiple reasoning paths (thoughts) simultaneously, evaluating progress toward a solution, and backtracking when a path is deemed dead-end.

```
                    [ Root: Initial Problem ]
                               │
         ┌─────────────────────┼─────────────────────┐
         ▼                     ▼                     ▼
     [Thought A]           [Thought B]           [Thought C]
      (Val: Ok)             (Val: Bad)            (Val: Ok)
         │                     │                     │
   ┌─────┴─────┐               x (Pruned)      ┌─────┴─────┐
   ▼           ▼                               ▼           ▼
[Thought A1] [Thought A2]                   [Thought C1] [Thought C2]
 (Val: Bad)   (Val: Good)                    (Val: Ok)    (Val: Bad)
   x (Prune)   │                               │           x (Prune)
               ▼                               ▼
            [Answer 1]                      [Answer 2]
```

### Core Components of ToT
1.  **Thought Decomposition**: Breaking down the overall task into discrete steps (e.g., in a math puzzle, generating the next algebraic operation).
2.  **Thought Generator**: A prompt instructing the LLM to propose 3-5 alternative thoughts at the current state.
3.  **State Evaluator**: A prompt that acts as a critic, classifying states as `Sure`, `Likely`, or `Impossible` toward reaching a correct solution.
4.  **Search Algorithms**:
    *   **Breadth-First Search (BFS)**: Generates and evaluates all thoughts at depth $d$ before proceeding to depth $d+1$. Ideal for shorter puzzles (e.g., Game of 24).
    *   **Depth-First Search (DFS)**: Follows a promising path to the end. If the state evaluator classifies a node as `Impossible`, the search backtracks to the parent node and tries the next branch. Useful for long-form planning or creative writing.

### When to Use vs. Chain-of-Thought
*   Use ToT for complex combinatorial puzzles, multi-constraint planning (e.g., schedule optimization), or symbolic reasoning where a single incorrect logical step breaks the entire path.
*   Do not use for standard writing, direct code generation, or simple calculations where the search overhead is not justified.

---

## 9.2.1.3.2 Self-Consistency

Self-Consistency (Wang et al., 2022) is an intuitive consensus mechanism. Instead of sampling a single greedy decoding path (temperature = 0), the system samples a diverse set of reasoning paths and takes a majority vote on the final answer.

```
                               ┌──► Path 1 (CoT) ──► Answer: 15
                               │
                               ├──► Path 2 (CoT) ──► Answer: 15
                               │
[ Input Query (Temp = 0.7) ] ──┼──► Path 3 (CoT) ──► Answer: 24
                               │
                               ├──► Path 4 (CoT) ──► Answer: 15
                               │
                               └──► Path 5 (CoT) ──► Answer: 10
                                          │
                                          ▼
                               ┌───────────────────────┐
                               │     Majority Vote     │
                               │  Answer 15: 3 votes   │
                               │  Answer 24: 1 vote    │
                               │  Answer 10: 1 vote    │
                               └──────────┬────────────┘
                                          │
                                          ▼
                                   Final Answer: 15
```

### The Algorithm
1.  **Temperature Setting**: Set $T \approx 0.7$ to encourage diversity in token generation across paths.
2.  **Sampling**: Call the LLM $N$ times (typically $N \in [5, 40]$) using a Chain-of-Thought prompt to generate independent reasoning traces and answers.
3.  **Voting**: Parse the final answers from the output text and select the most frequent value.

### Why it Works
Different reasoning paths can arrive at the same correct answer (marginalizing out the reasoning step). While the model might make a minor arithmetic error in one path, the aggregate probability of the correct answer across multiple independent runs is mathematically higher than any single greedy run.

---

## 9.2.1.3.3 ReAct (Reason + Act)

ReAct (Yao et al., 2022) integrates reasoning with action. Rather than generating a static explanation, ReAct structures model execution into an interactive **Thought $\rightarrow$ Action $\rightarrow$ Observation** loop, enabling the model to call external APIs (actions) and observe their returns (observations).

### The ReAct Loop Step-by-Step

```
┌─────────────────────────────────────────────────────────────────────────┐
│ User Query: "Who won the men's singles at Wimbledon in 2024?"           │
├─────────────────────────────────────────────────────────────────────────┤
│ Thought 1: I need to search for the winner of the 2024 Wimbledon men's  │
│            singles tournament.                                          │
│ Action 1: Search[Wimbledon 2024 men's singles winner]                   │
├─────────────────────────────────────────────────────────────────────────┤
│ Observation 1: "Carlos Alcaraz defeated Novak Djokovic in the final to  │
│                win the Gentlemen's Singles tennis title at the 2024     │
│                Wimbledon Championships."                                │
├─────────────────────────────────────────────────────────────────────────┤
│ Thought 2: Carlos Alcaraz won the men's singles at Wimbledon in 2024.   │
│            I now have the answer.                                       │
│ Action 2: Finish[Carlos Alcaraz]                                        │
└─────────────────────────────────────────────────────────────────────────┘
```

*   **Thought**: The model outlines its plan and explains why it needs to take a specific action.
*   **Action**: The model outputs a structured function call targeting an external tool (e.g., `Search`, `Calculator`, `DatabaseQuery`).
*   **Observation**: The execution runtime executes the tool, retrieves the result, and appends it back to the prompt context.

### ReAct vs. Static CoT
*   **Static CoT** is closed-loop: it only uses the model's internal parameters. If the model has a knowledge cutoff or makes a factual error in its reasoning, it cannot self-correct.
*   **ReAct** is open-loop: it grounds its reasoning in real-world observations. The model can observe tool errors or missing information, adjust its thoughts, and execute corrective actions.
