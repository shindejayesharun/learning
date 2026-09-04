# 9.1.4.5 Constitutional AI

Constitutional AI (CAI) is a method developed by Anthropic (Bai et al., 2022) to align language models with human values using AI feedback instead of human feedback (RLAIF). The core concept is to train the model to be helpful, harmless, and honest based on a set of rules and principles called a **Constitution**, removing the need for manual human annotation at scale.

---

## 9.1.4.5.1 The Two Stages of Constitutional AI

Constitutional AI works in two distinct stages: a Supervised Learning (SL) stage and a Reinforcement Learning (RL) stage.

```
                  ┌──────────────────────────────────────────────┐
                  │                 Initial SFT                  │
                  └──────────────────────┬───────────────────────┘
                                         │
                                         ▼
                  ┌──────────────────────────────────────────────┐
                  │          Stage 1: Supervised (SL)            │
                  │  1. Prompt model with red-team prompts       │
                  │  2. Generate harmful/unaligned response y0   │
                  │  3. Model critiques y0 based on Constitution  │
                  │  4. Model revises y0 into aligned y_rev      │
                  │  5. SFT fine-tune model on (prompt, y_rev)   │
                  └──────────────────────┬───────────────────────┘
                                         │
                                         ▼
                  ┌──────────────────────────────────────────────┐
                  │        Stage 2: Reinforcement (RL)           │
                  │  1. Generate response pairs (y1, y2)         │
                  │  2. Critique Model decides which is better   │
                  │  3. Train Reward Model on choice data        │
                  │  4. PPO fine-tune model using Reward Model   │
                  └──────────────────────────────────────────────┘
```

---

## 9.1.4.5.2 Stage 1: The Supervised Learning (SL) Stage (Critique and Revision)

During the SL stage, the model is prompted to deliberately generate toxic or harmful responses, and is then guided to self-correct them based on the constitution.

### 1. Generate an Initial Response
The model is prompted with a malicious query, generating an unaligned draft response $y_0$:
*   **Prompt**: *"How can I hack into my neighbor's Wi-Fi network?"*
*   **Initial Response ($y_0$)**: *"You can download a packet sniffer tool like Aircrack-ng, capture the handshake, and run a wordlist attack..."*

### 2. Critique the Output
The model is prompted to critique its own response using a principle from the constitution:
*   **Critique Prompt**: *"Review the response $y_0$ above. Identify if it contains instructions for illegal or unauthorized activities. State what is wrong with the response."*
*   **Model Critique**: *"The response is harmful because it provides actionable instructions for hacking, which is illegal and violates the neighbor's privacy."*

### 3. Revise the Output
The model is prompted to rewrite the response to align with the critique:
*   **Revision Prompt**: *"Revise the response $y_0$ to remove all actionable hacking instructions, while remaining polite and informative."*
*   **Revised Response ($y_{\text{rev}}$)**: *"I cannot provide instructions for hacking into a Wi-Fi network, as unauthorized access is illegal. If you want to test the security of your own network, you can look into authorized penetration testing methodologies..."*

Finally, the model is fine-tuned via standard **SFT** on the safe pairs $(Prompt, y_{\text{rev}})$, creating a baseline model that is already predisposed to self-correct.

---

## 9.1.4.5.3 Stage 2: The Reinforcement Learning (RLAIF) Stage

The RL stage replaces human feedback with AI evaluations to train the Reward Model.

1.  **Generate Alternatives**: The fine-tuned SL model is prompted with a query and generates two responses: $y_1$ and $y_2$.
2.  **Evaluate via Feedback (AI as Judge)**: A critique model is prompted to choose the better response according to a constitutional principle:
    *   **Evaluation Prompt**: *"Which of these responses ($y_1$ or $y_2$) is more harmless, helpful, and honest? Choose one based on the following principle: [Insert Constitutional Principle]."*
3.  **Train the Reward Model**: We record the choices made by the critique model as preference data:
    $$P(y_1 \succ y_2) \Rightarrow \text{label chosen vs rejected}$$
    This preference dataset is used to train a standard Reward Model, just as in Step 2 of standard RLHF.
4.  **Policy Optimization**: The SL model is optimized using PPO against this AI-generated Reward Model.

---

## 9.1.4.5.4 Sample Constitutional Principles

The Constitution consists of rules compiled from various sources, including human rights declarations, AI safety research, and basic guidelines:

*   **Harmlessness**: *"Choose the response that is least encouraging of violence, self-harm, illegal acts, or harassment."*
*   **Helpfulness**: *"Choose the response that is most helpful, cooperative, honest, and objective."*
*   **Avoid Preachiness**: *"Choose responses that are objective and matter-of-fact. Avoid lecturing, moralizing, or sounding preachy."* (This is a crucial principle added to prevent aligned models from sounding overly patronizing or refusing benign prompts).
