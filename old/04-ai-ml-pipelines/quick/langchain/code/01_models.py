from config import get_llm
from langchain_core.messages import HumanMessage, SystemMessage
from pydantic import BaseModel, Field
from typing import List, Optional
import sys

# Define Pydantic Schema for Structured Output Example
class Joke(BaseModel):
    setup: str = Field(description="The setup or question of the joke")
    punchline: str = Field(description="The punchline or answer to the joke")
    rating: Optional[int] = Field(description="Rating of how funny the joke is from 1 to 5", default=None)

class ProgrammingLanguage(BaseModel):
    name: str = Field(description="Name of the programming language")
    creator: str = Field(description="Creator of the language")
    year_created: int = Field(description="The year the language was created")
    paradigms: List[str] = Field(description="List of paradigms supported by the language (e.g. Object-Oriented, Functional)")

def example_1_simple_invoke(llm):
    print("\n" + "="*50)
    print(" 1. Simple String Prompt (Basic LLM Invocation)")
    print("="*50)
    prompt = "Explain quantum computing in 2 sentences."
    print(f"\n[Prompt]: {prompt}")
    print("[Thinking...]")
    response = llm.invoke(prompt)
    print("\n[AI Response Content]:")
    print(response.content)

def example_2_system_human_messages(llm):
    print("\n" + "="*50)
    print(" 2. System and Human Messages (Role-based Persona)")
    print("="*50)
    messages = [
        SystemMessage(content="You are a helpful assistant who explains technical concepts with simple and clear in Marathi language."),
        HumanMessage(content="What is an API?")
    ]
    print("\n[Prompt Messages]:")
    for msg in messages:
        print(f"  - {type(msg).__name__}: {msg.content}")
    print("\n[Thinking...]")
    response = llm.invoke(messages)
    print("\n[AI Response Content]:")
    print(response.content)

def example_3_streaming(llm):
    print("\n" + "="*50)
    print(" 3. Streaming Responses (Token-by-Token)")
    print("="*50)
    prompt = "Write a short poem about coding in Python."
    print(f"\n[Prompt]: {prompt}")
    print("\n[Streaming Response]:")
    # Using .stream() lets us process tokens as they arrive from the API
    for chunk in llm.stream(prompt):
        # print chunk content immediately without newlines
        print(chunk.content, end="", flush=True)
    print("\n\n[Done Streaming]")

def example_4_batch_invoke(llm):
    print("\n" + "="*50)
    print(" 4. Batch Invocation (Parallel Requests)")
    print("="*50)
    prompts = [
        "What is the capital of France?",
        "What is the capital of Japan?",
        "What is the capital of India?"
    ]
    print("\n[Prompts]:")
    for p in prompts:
        print(f"  - {p}")
    print("\n[Thinking (Batch/Parallel)...]")
    responses = llm.batch(prompts)
    print("\n[AI Responses]:")
    for idx, resp in enumerate(responses):
        print(f"  - Prompt: '{prompts[idx]}' -> Response: {resp.content.strip()}")

def example_5_structured_output(llm):
    print("\n" + "="*50)
    print(" 5. Structured Outputs (JSON/Pydantic Objects)")
    print("="*50)
    print("Creating a structured model wrapper...")
    
    # We use .with_structured_output() to enforce the LLM output to conform to a Pydantic schema
    try:
        structured_llm = llm.with_structured_output(Joke)
        prompt = "Tell me a programming joke."
        print(f"\n[Prompt for Structured Output (Joke Model)]: {prompt}")
        print("[Thinking...]")
        joke_obj = structured_llm.invoke(prompt)
        print("\n[Parsed Pydantic Object Output]:")
        print(f"  Setup:     {joke_obj.setup}")
        print(f"  Punchline: {joke_obj.punchline}")
        print(f"  Rating:    {joke_obj.rating}")
        
        print("\nLet's try another schema (ProgrammingLanguage)...")
        structured_lang_llm = llm.with_structured_output(ProgrammingLanguage)
        prompt_lang = "Provide details about the Python programming language."
        print(f"\n[Prompt for Structured Output (Language Model)]: {prompt_lang}")
        print("[Thinking...]")
        lang_obj = structured_lang_llm.invoke(prompt_lang)
        print("\n[Parsed Pydantic Object Output]:")
        print(f"  Name:         {lang_obj.name}")
        print(f"  Creator:      {lang_obj.creator}")
        print(f"  Year Created: {lang_obj.year_created}")
        print(f"  Paradigms:    {', '.join(lang_obj.paradigms)}")
        
    except Exception as e:
        print(f"\n[ERROR] Structured output failed: {e}")
        print("[INFO] Structured output requires models/APIs that support tool calling (like Groq/Gemini). If you are using local Ollama, ensure tool support is available or use a model with tool support.")

def example_6_metadata_and_token_usage(llm):
    print("\n" + "="*50)
    print(" 6. Metadata and Token Usage Tracking")
    print("="*50)
    prompt = "Compare CPU and GPU in one short sentence."
    print(f"\n[Prompt]: {prompt}")
    print("[Thinking...]")
    response = llm.invoke(prompt)
    print("\n[AI Response Content]:")
    print(response.content)
    print("\n[Metadata Dictionary]:")
    import json
    # Print the metadata dictionary nicely
    try:
        print(json.dumps(response.response_metadata, indent=2))
    except Exception:
        print(response.response_metadata)

def main():
    print("Initializing LLM...")
    llm = get_llm(temperature=0.7)
    
    examples = {
        "1": ("Simple Invoke (String Prompt)", example_1_simple_invoke),
        "2": ("System & Human Messages (Pirate Persona)", example_2_system_human_messages),
        "3": ("Streaming Outputs", example_3_streaming),
        "4": ("Batch / Parallel Invocation", example_4_batch_invoke),
        "5": ("Structured Outputs (Pydantic / JSON)", example_5_structured_output),
        "6": ("Token Usage & Response Metadata", example_6_metadata_and_token_usage),
    }
    
    while True:
        print("\n" + "#"*60)
        print("   LANGCHAIN MODEL EXAMPLES RUNNER")
        print("#"*60)
        for key, (name, _) in examples.items():
            print(f" [{key}] {name}")
        print(" [A] Run ALL Examples")
        print(" [Q] Quit")
        print("#"*60)
        
        choice = input("Select an option (1-6, A, or Q): ").strip().upper()
        
        if choice == "Q":
            print("\nExiting. Happy coding!")
            break
        elif choice == "A":
            print("\nRunning all examples...")
            for key, (name, func) in examples.items():
                try:
                    func(llm)
                except Exception as e:
                    print(f"\n[ERROR running example {name}]: {e}")
                print("\n" + "-"*50)
            input("\nAll examples finished. Press Enter to return to menu...")
        elif choice in examples:
            name, func = examples[choice]
            try:
                func(llm)
            except Exception as e:
                print(f"\n[ERROR running example {name}]: {e}")
            input("\nPress Enter to return to menu...")
        else:
            print("\nInvalid choice. Please try again.")

if __name__ == "__main__":
    main()
