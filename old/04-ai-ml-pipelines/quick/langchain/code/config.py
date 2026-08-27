import os
import sys

def get_llm(temperature=0.7):
    """
    Returns a LangChain ChatModel instance.
    If GEMINI_API_KEY is found in the environment, it returns ChatGoogleGenerativeAI.
    Otherwise, it attempts to return local ChatOllama (llama3.2).
    """
    groq_key = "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"
    gemini_key = os.environ.get("GEMINI_API_KEY")
    
    if groq_key:
        print("[INFO] Found GROQ_API_KEY. Using Groq API (Free cloud tier).")
        try:
            from langchain_groq import ChatGroq
            return ChatGroq(
                model="llama-3.3-70b-versatile", 
                temperature=temperature,
                groq_api_key=groq_key
            )
        except ImportError:
            print("[ERROR] langchain-groq is not installed. Please run `pip install langchain-groq`", file=sys.stderr)
            sys.exit(1)
    elif gemini_key:
        print("[INFO] Found GEMINI_API_KEY. Using Google Gemini API (Free cloud tier).")
        try:
            from langchain_google_genai import ChatGoogleGenerativeAI
            # Using gemini-1.5-flash as it is highly capable and included in the free tier
            return ChatGoogleGenerativeAI(
                model="gemini-1.5-flash", 
                temperature=temperature,
                google_api_key=gemini_key
            )
        except ImportError:
            print("[ERROR] langchain-google-genai is not installed. Please run `pip install -r requirements.txt`", file=sys.stderr)
            sys.exit(1)
    else:
        print("[INFO] GEMINI_API_KEY not found in environment. Falling back to local Ollama (model='llama3.2').")
        print("[INFO] Make sure Ollama is running locally (`ollama run llama3.2`).")
        try:
            from langchain_ollama import ChatOllama
            return ChatOllama(
                model="llama3.2",
                temperature=temperature
            )
        except ImportError:
            print("[ERROR] langchain-ollama is not installed. Please run `pip install -r requirements.txt`", file=sys.stderr)
            sys.exit(1)

def get_embeddings():
    """
    Returns a free local HuggingFace embeddings model.
    This model runs entirely locally on your CPU/GPU, requiring no API keys.
    """
    print("[INFO] Loading free local HuggingFaceEmbeddings ('all-MiniLM-L6-v2')...")
    try:
        from langchain_huggingface import HuggingFaceEmbeddings
        return HuggingFaceEmbeddings(
            model_name="sentence-transformers/all-MiniLM-L6-v2"
        )
    except ImportError:
        print("[ERROR] langchain-huggingface or sentence-transformers is not installed. Please run `pip install -r requirements.txt`", file=sys.stderr)
        sys.exit(1)
