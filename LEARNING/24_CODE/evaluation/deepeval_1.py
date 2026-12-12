# # export CONFIDENT_API_KEY="confident_us_proj_azfSCZ0qNuqK/pBSudre1qNbgpGKx+2yDT9pb98NzU4="
# from deepeval.dataset import EvaluationDataset, Golden
# # goldens are what makes up your dataset
# goldens = [Golden(input="What's the weather like in SF?")]
# # create dataset
# dataset = EvaluationDataset(goldens=goldens)
# # save to Confident AI
# # dataset.push(alias="YOUR-DATASET-ALIAS")



import os
from pathlib import Path
from dotenv import load_dotenv
from groq import AsyncGroq, Groq

from deepeval import evaluate
from deepeval.metrics import AnswerRelevancyMetric
from deepeval.models import DeepEvalBaseLLM
from deepeval.test_case import LLMTestCase

# Load GROQ_API_KEY from evaluation/.env.local first, or fallback to agentic_ai/.env
eval_dir = Path(__file__).resolve().parent
load_dotenv(eval_dir / ".env.local", override=True)
if not os.getenv("GROQ_API_KEY"):
    load_dotenv(eval_dir.parent / "agentic_ai" / ".env")


class GroqLLM(DeepEvalBaseLLM):
    """Custom DeepEval judge wrapper using Groq."""

    def __init__(self, model: str = "llama-3.3-70b-versatile"):
        self.api_key = os.getenv("GROQ_API_KEY")
        if not self.api_key:
            raise ValueError("GROQ_API_KEY not found. Add it to .env.local or your environment.")
        super().__init__(model)

    def load_model(self):
        return {
            "sync": Groq(api_key=self.api_key),
            "async": AsyncGroq(api_key=self.api_key),
        }

    def _request_kwargs(self, prompt: str, schema=None) -> dict:
        kwargs = {
            "model": self.name,
            "messages": [{"role": "user", "content": prompt}],
            "temperature": 0,
        }
        if schema is not None:
            kwargs["response_format"] = {"type": "json_object"}
        return kwargs

    def generate(self, prompt: str, schema=None) -> str:
        res = self.model["sync"].chat.completions.create(**self._request_kwargs(prompt, schema))
        return res.choices[0].message.content

    async def a_generate(self, prompt: str, schema=None) -> str:
        res = await self.model["async"].chat.completions.create(**self._request_kwargs(prompt, schema))
        return res.choices[0].message.content

    def get_model_name(self) -> str:
        return f"Groq ({self.name})"


groq_judge = GroqLLM(model="openai/gpt-oss-20b")

test_case = LLMTestCase(
    input="What's the weather like in SF?",
    actual_output="San Francisco is currently 62°F and partly cloudy.",
)

metric = AnswerRelevancyMetric(threshold=0.7, model=groq_judge)
evaluate(test_cases=[test_case], metrics=[metric])