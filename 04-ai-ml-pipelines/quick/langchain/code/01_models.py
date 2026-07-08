from config import get_llm
from langchain_core.messages import HumanMessage, SystemMessage

def main():
    print("--- 1. Initializing Model ---")
    # Retrieve the model (Gemini or Ollama depending on API key availability)
    llm = get_llm(temperature=0.7)
    
    print("\n--- 2. Invoking with a Simple String Prompt ---")
    # Option A: Simple invoke with string
    prompt = "Explain quantum computing in 2 sentences."
    print(f"User Query: '{prompt}'")
    
    # LangChain Chat Models accept strings, ChatMessages, or lists of messages.
    response = llm.invoke(prompt)
    
    # The output from Chat Models is a BaseMessage (typically AIMessage)
    print("\nResponse Content:")
    print(response.content)
    print("\nResponse Metadata (e.g., tokens, model info):")
    print(response.response_metadata)
    
    print("\n--- 3. Invoking with Message Objects (System & Human) ---")
    # Option B: Chat messages format
    messages = [
        SystemMessage(content="You are a funny assistant who explains technical concepts with pirate slang."),
        HumanMessage(content="What is an API?")
    ]
    
    response_pirate = llm.invoke(messages)
    print("\nPirate Assistant Response:")
    print(response_pirate.content)

if __name__ == "__main__":
    main()
