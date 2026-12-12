"""
Topic 2: GEval (Custom LLM-as-a-Judge Metrics)
----------------------------------------------
Goal:
  Built-in metrics like AnswerRelevancyMetric only cover specific checks.
  GEval lets you build ANY custom metric in plain English using:
    1. `criteria` (DeepEval auto-generates evaluation steps)
    2. Explicit `evaluation_steps` + `rubric` (more consistent for production)
    3. `SingleTurnParams` (tells GEval which fields of LLMTestCase to inspect)

Run:
  python LEARNING/24_CODE/evaluation/topic_02_geval_custom_metrics.py
"""

from deepeval import evaluate
from deepeval.metrics import GEval
from deepeval.metrics.g_eval import Rubric
from deepeval.test_case import LLMTestCase, SingleTurnParams

from groq_judge import GroqLLM

judge = GroqLLM(model="openai/gpt-oss-20b")

# Metric 1: `criteria` mode — DeepEval auto-generates the grading steps
correctness_metric = GEval(
    name="Correctness",
    criteria=(
        "Determine whether the actual output is factually consistent with the "
        "expected output. Penalize contradictions or missing key facts."
    ),
    evaluation_params=[
        SingleTurnParams.INPUT,
        SingleTurnParams.ACTUAL_OUTPUT,
        SingleTurnParams.EXPECTED_OUTPUT,
    ],
    threshold=0.7,
    model=judge,
    verbose_mode=True,
)

# Metric 2: Explicit `evaluation_steps` + `rubric` — tighter control over scoring
support_tone_metric = GEval(
    name="Support Tone",
    evaluation_steps=[
        "Check if the response acknowledges the user's issue politely.",
        "Check if the response gives a clear, actionable next step.",
        "Verify the tone is calm, helpful, and not dismissive.",
    ],
    evaluation_params=[
        SingleTurnParams.INPUT,
        SingleTurnParams.ACTUAL_OUTPUT,
    ],
    rubric=[
        Rubric(score_range=(0, 3), expected_outcome="Rude, dismissive, or gives no next step."),
        Rubric(score_range=(4, 7), expected_outcome="Polite or helpful, but missing clear next steps or empathy."),
        Rubric(score_range=(8, 10), expected_outcome="Empathetic, clear, and gives an immediate actionable next step."),
    ],
    threshold=0.7,
    model=judge,
    verbose_mode=True,
)

# Test Case 1: Factually right AND great support tone -> should PASS both metrics
good_reply = LLMTestCase(
    name="Helpful & Accurate Reply",
    input="My package arrived damaged. What should I do?",
    actual_output=(
        "I'm really sorry your package arrived damaged! Please upload a photo of the "
        "damaged item in your Orders page within 7 days, and we'll send a free replacement right away."
    ),
    expected_output=(
        "Customers with damaged packages can upload a photo in the Orders page within "
        "7 days to receive a free replacement."
    ),
)

# Test Case 2: Dismissive AND factually wrong -> should FAIL both metrics
bad_reply = LLMTestCase(
    name="Dismissive & Wrong Reply",
    input="My package arrived damaged. What should I do?",
    actual_output="That's a shipping problem, not ours. You have 24 hours to buy a new one.",
    expected_output=(
        "Customers with damaged packages can upload a photo in the Orders page within "
        "7 days to receive a free replacement."
    ),
)

evaluate(
    test_cases=[good_reply, bad_reply],
    metrics=[correctness_metric, support_tone_metric],
    hyperparameters={
        "judge_model": judge.get_model_name(),
        "topic": "02_geval_custom_metrics",
    },
)
