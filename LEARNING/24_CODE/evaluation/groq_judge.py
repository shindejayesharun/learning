import os
from pathlib import Path
from dotenv import load_dotenv
from groq import AsyncGroq, Groq

from deepeval.models import DeepEvalBaseLLM

# Load keys from evaluation/.env.local first, with fallback to agentic_ai/.env
_EVAL_DIR = Path(__file__).resolve().parent
load_dotenv(_EVAL_DIR / ".env.local", override=True)
if not os.getenv("GROQ_API_KEY"):
    load_dotenv(_EVAL_DIR.parent / "agentic_ai" / ".env")


class GroqLLM(DeepEvalBaseLLM):
    """Shared Groq judge wrapper for DeepEval metrics."""

    def __init__(self, model: str = "openai/gpt-oss-20b"):
        self.api_key = os.getenv("GROQ_API_KEY")
        if not self.api_key:
            raise ValueError(
                "GROQ_API_KEY not found. Add it to LEARNING/24_CODE/evaluation/.env.local."
            )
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
        res = self.model["sync"].chat.completions.create(
            **self._request_kwargs(prompt, schema)
        )
        return res.choices[0].message.content

    async def a_generate(self, prompt: str, schema=None) -> str:
        res = await self.model["async"].chat.completions.create(
            **self._request_kwargs(prompt, schema)
        )
        return res.choices[0].message.content

    def get_model_name(self) -> str:
        return f"Groq ({self.name})"
