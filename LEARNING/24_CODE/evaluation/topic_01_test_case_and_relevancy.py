"""
Topic 1: LLMTestCase & AnswerRelevancyMetric
------------------------------------------
Goal:
  Understand how DeepEval represents a test run (LLMTestCase) and how an
  LLM-as-a-judge metric (AnswerRelevancyMetric) decomposes an answer into
  statements, judges each statement against the input, and scores it.

Run:
  python LEARNING/24_CODE/evaluation/topic_01_test_case_and_relevancy.py
"""

from deepeval import evaluate
from deepeval.metrics import AnswerRelevancyMetric
from deepeval.test_case import LLMTestCase

from groq_judge import GroqLLM

judge = GroqLLM(model="openai/gpt-oss-20b")

# 1. Passing case: directly answers the user's question
passing_case = LLMTestCase(
    name="Direct Weather Answer",
    input="What's the weather like in SF?",
    actual_output="San Francisco is currently 62°F and partly cloudy with light coastal wind.",
)

# 2. Failing / noisy case: mixes relevant info with unrelated fluff
#    Notice how AnswerRelevancyMetric extracts statements and penalizes off-topic ones.
noisy_case = LLMTestCase(
    name="Noisy Off-Topic Answer",
    input="What's the weather like in SF?",
    actual_output=(
        "San Francisco is 62°F today. "
        "By the way, Python was created by Guido van Rossum in 1991. "
        "Also, the Golden Gate Bridge is painted International Orange."
    ),
)

# verbose_mode=True prints the extracted statements and verdicts in the console
metric = AnswerRelevancyMetric(
    threshold=0.7,
    model=judge,
    include_reason=True,
    verbose_mode=True,
)

evaluate(
    test_cases=[passing_case, noisy_case],
    metrics=[metric],
    hyperparameters={
        "judge_model": judge.get_model_name(),
        "topic": "01_test_case_and_relevancy",
    },
)
