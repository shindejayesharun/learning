import os

print("-" * 50)
print("MODULE 6 - EVALUATION & METRICS (RAGAS)")
print("You cannot improve a system if you cannot measure it.")
print("RAGAS uses 'LLM-as-a-Judge' to automatically score your RAG pipeline without needing humans.")
print("It measures 4 things:")
print("1. Context Precision: Did you retrieve the right documents?")
print("2. Context Recall: Did you retrieve ALL the right documents?")
print("3. Faithfulness: Did the LLM hallucinate or stick to the facts in the context?")
print("4. Answer Relevance: Did the LLM actually answer the user's question?")
print("-" * 50)

print("\n(Note: RAGAS requires the 'ragas' and 'datasets' libraries to be installed via pip)")

try:
    from datasets import Dataset
    from ragas import evaluate
    from ragas.metrics import faithfulness, answer_relevancy, context_precision, context_recall
    from langchain_groq import ChatGroq
    from langchain_openai import OpenAIEmbeddings # Ragas usually prefers OpenAI embeddings for evaluation, but can be configured
    
    # Setup dummy keys (Ragas needs an LLM to act as the judge)
    os.environ["OPENAI_API_KEY"] = os.environ.get("OPENAI_API_KEY", "dummy_key")
    
    # 1. Prepare your Evaluation Dataset
    # To evaluate, you need a dataset of past interactions.
    # Usually, you run your RAG pipeline 50 times, log the outputs, and pass them to Ragas.
    data = {
        "question": ["What is the capital of France?"],
        "contexts": [["Paris is the capital and most populous city of France."]], # What your retriever fetched
        "answer": ["Paris is the capital of France."], # What your LLM generated
        "ground_truth": ["Paris"] # The actual correct answer (optional, but needed for Context Recall)
    }
    
    dataset = Dataset.from_dict(data)
    
    print("\nStarting evaluation (This sends data to the LLM to be graded)...")
    
    # 2. Run the evaluation
    # We won't actually run it here because it requires a valid API key and makes several LLM calls.
    print("""
    # Code to execute the evaluation:
    result = evaluate(
        dataset,
        metrics=[
            context_precision,
            context_recall,
            faithfulness,
            answer_relevancy,
        ],
    )
    print(result)
    
    # Example Output:
    # {'context_precision': 0.99, 'context_recall': 1.0, 'faithfulness': 1.0, 'answer_relevancy': 0.95}
    """)
    
except ImportError as e:
    print(f"Missing dependency: {e}. Run 'pip install ragas datasets'.")

print("\nSummary: Always set up RAGAS (or a similar framework like TruLens) BEFORE you try advanced techniques like Re-ranking. Otherwise, you won't know if the advanced technique actually improved your pipeline or made it worse!")
