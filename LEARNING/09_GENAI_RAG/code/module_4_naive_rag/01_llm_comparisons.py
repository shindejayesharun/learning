import os

print("-" * 50)
print("MODULE 4 - LLM INTEGRATIONS")
print("LangChain abstracts away the differences between LLM providers.")
print("You write the prompt once, and can swap the model out with a single line of code.")
print("-" * 50)

# We will set dummy keys to show how initialization looks.
# In a real environment, load these from a .env file!
os.environ["GROQ_API_KEY"] = os.environ.get("GROQ_API_KEY", "your-groq-key")
os.environ["OPENAI_API_KEY"] = os.environ.get("OPENAI_API_KEY", "your-openai-key")
os.environ["GOOGLE_API_KEY"] = os.environ.get("GOOGLE_API_KEY", "your-gemini-key")

test_prompt = "Explain RAG in one short sentence."

print("\n1. Groq (Your Choice - Blazing Fast Llama 3)")
print("Pros: Incredibly fast tokens-per-second, open-source models, free tier available.")
try:
    from langchain_groq import ChatGroq
    llm_groq = ChatGroq(
        model="llama3-8b-8192",
        temperature=0.0
    )
    # We use invoke() in LangChain to call the model
    # print(llm_groq.invoke(test_prompt).content)
    print("-> Successfully initialized ChatGroq!")
except Exception as e:
    print(f"Error initializing Groq: {e}")

print("\n" + "="*50)

print("\n2. OpenAI (Industry Standard)")
print("Pros: State of the art reasoning (GPT-4o), extremely reliable, best tool-calling.")
try:
    from langchain_openai import ChatOpenAI
    llm_openai = ChatOpenAI(
        model="gpt-4o-mini", # Cost effective choice
        temperature=0.0
    )
    # print(llm_openai.invoke(test_prompt).content)
    print("-> Successfully initialized ChatOpenAI!")
except Exception as e:
    print(f"Error initializing OpenAI: {e}")

print("\n" + "="*50)

print("\n3. Google Gemini (Massive Context Windows)")
print("Pros: 1 to 2 million token context window. Excellent at multimodal (images/video).")
try:
    from langchain_google_genai import ChatGoogleGenerativeAI
    llm_gemini = ChatGoogleGenerativeAI(
        model="gemini-1.5-flash", 
        temperature=0.0
    )
    # print(llm_gemini.invoke(test_prompt).content)
    print("-> Successfully initialized ChatGoogleGenerativeAI!")
except Exception as e:
    print(f"Error initializing Gemini: {e}")

print("\nSummary: Thanks to LangChain's standardized interface (Chat models), you can swap these out effortlessly in your RAG pipeline based on cost, speed, or reasoning requirements.")
