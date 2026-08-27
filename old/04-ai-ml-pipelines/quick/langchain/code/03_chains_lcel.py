from config import get_llm
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser
from langchain_core.runnables import RunnablePassthrough, RunnableLambda

def main():
    llm = get_llm(temperature=0.7)
    
    print("--- 1. Basic LCEL Chain (Prompt | Model | Parser) ---")
    
    # Define elements of the chain
    prompt = ChatPromptTemplate.from_messages([
        ("system", "You are a witty {profession} who answers questions concisely."),
        ("human", "Why is the sky blue?")
    ])
    
    # StrOutputParser extracts the .content field from the AI's response message
    parser = StrOutputParser()
    
    # Modern LCEL chain using the pipe '|' operator
    chain = prompt | llm | parser
    
    print("Invoking basic chain...")
    result = chain.invoke({"profession": "stand-up comedian"})
    print("\nResult:")
    print(result)
    print("-" * 40)
    
    print("\n--- 2. Chain with RunnablePassthrough ---")
    # RunnablePassthrough allows us to pass inputs directly through without changing them,
    # or mapping them to dictionary keys.
    prompt_topic = ChatPromptTemplate.from_template("What are 3 key facts about the technology: {topic}?")
    
    # We map the direct string input to the dictionary key expected by the prompt
    chain_with_passthrough = (
        {"topic": RunnablePassthrough()} 
        | prompt_topic 
        | llm 
        | parser
    )
    
    print("Invoking chain with a raw string ('docker'):")
    result_tech = chain_with_passthrough.invoke("Docker containers")
    print("\nResult:")
    print(result_tech)
    print("-" * 40)
    
    print("\n--- 3. Chain with RunnableLambda (Custom Functions) ---")
    # RunnableLambda allows adding custom Python functions into our chain
    
    def count_words(text: str) -> str:
        word_count = len(text.split())
        return f"{text}\n\n[Total Words: {word_count}]"
    
    custom_chain = (
        prompt 
        | llm 
        | parser 
        | RunnableLambda(count_words)
    )
    
    print("Invoking chain with custom post-processing function...")
    result_custom = custom_chain.invoke({"profession": "university professor"})
    print("\nResult with Word Count:")
    print(result_custom)

if __name__ == "__main__":
    main()
