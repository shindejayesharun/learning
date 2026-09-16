"""
LLM Factory Module
Provides a modern init_chat_model wrapper to seamlessly switch between:
- Development (Grok / Groq / Local)
- Production (OpenAI / Anthropic / Gemini)
"""

import os
from typing import Optional

try:
    from dotenv import load_dotenv
    load_dotenv()
except ImportError:
    pass

from langchain.chat_models import init_chat_model
from langchain_core.language_models.chat_models import BaseChatModel

def get_llm(environment: Optional[str] = None, model_name: Optional[str] = None) -> BaseChatModel:
    """
    Initializes and returns a LangChain Chat Model dynamically.
    
    :param environment: 'dev' or 'prod' (defaults to ENVIRONMENT env var or 'dev')
    :param model_name: Optional explicit model override
    :return: BaseChatModel instance
    """
    env = (environment or os.getenv("ENVIRONMENT", "dev")).lower()
    
    if env == "dev":
        # Dev choice 1: Grok (xAI) - OpenAI compatible format
        xai_key = os.getenv("XAI_API_KEY")
        if xai_key:
            selected_model = model_name or "openai/gpt-oss-120b"
            print(f"[LLM Factory] Initializing Dev LLM: xAI Grok ({selected_model})")
            return init_chat_model(
                model=selected_model,
                model_provider="openai",
                api_key=xai_key,
                base_url="https://api.x.ai/v1"
            )
            
        # Dev choice 2: Groq (Fast & Free Tier available)
        groq_key = os.getenv("GROQ_API_KEY")
        if groq_key:
            selected_model = model_name or "openai/gpt-oss-120b"
            print(f"[LLM Factory] Initializing Dev LLM: Groq ({selected_model})")
            return init_chat_model(
                model=selected_model,
                model_provider="groq",
                api_key=groq_key
            )
            
        # Dev choice 3: Fallback to OpenAI if key exists
        openai_key = os.getenv("OPENAI_API_KEY")
        if openai_key:
            selected_model = model_name or "gpt-4o-mini"
            print(f"[LLM Factory] Initializing Dev LLM: OpenAI ({selected_model})")
            return init_chat_model(
                model=selected_model,
                model_provider="openai",
                api_key=openai_key
            )

        raise ValueError(
            "No valid Dev API key found! Please set XAI_API_KEY, GROQ_API_KEY, or OPENAI_API_KEY in your .env file."
        )

    else:
        # Production LLM (OpenAI / Anthropic)
        openai_key = os.getenv("OPENAI_API_KEY")
        selected_model = model_name or "gpt-4o"
        print(f"[LLM Factory] Initializing Prod LLM: OpenAI ({selected_model})")
        return init_chat_model(
            model=selected_model,
            model_provider="openai",
            api_key=openai_key
        )

if __name__ == "__main__":
    # Test script standalone
    try:
        model = get_llm()
        res = model.invoke("Say 'System Online' in 3 words.")
        print(f"Response: {res.content}")
    except Exception as e:
        print(f"Initialization Error: {e}")
