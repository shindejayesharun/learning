from config import get_llm
from langchain_core.prompts import PromptTemplate, ChatPromptTemplate
from langchain_core.output_parsers import PydanticOutputParser, StrOutputParser
from pydantic import BaseModel, Field

# Define structured schema using Pydantic
class PersonInfo(BaseModel):
    name: str = Field(description="The full name of the person.")
    age: int = Field(description="The age of the person. Estimate if not exactly known.")
    occupation: str = Field(description="The main job, trade, or profession.")
    notable_contribution: str = Field(description="A brief description of their most famous discovery or contribution.")

def main():
    llm = get_llm(temperature=0) # Low temperature is better for structured extraction
    
    print("--- 1. Simple Prompt Template ---")
    # PromptTemplate constructs prompts from text templates with variables
    template = PromptTemplate.from_template(
        "Write a {tone} email to my boss about {topic}."
    )
    # Format the prompt
    formatted_prompt = template.format(tone="polite but firm", topic="asking for a day off next Friday")
    print("Formatted Prompt:\n", formatted_prompt)
    print("-" * 40)
    
    print("\n--- 2. Chat Prompt Template ---")
    # ChatPromptTemplate creates a sequence of messages with roles
    chat_template = ChatPromptTemplate.from_messages([
        ("system", "You are a helpful {role} assistant."),
        ("human", "Explain {concept} in 1 sentence to a {audience}."),
    ])
    formatted_messages = chat_template.format_messages(
        role="science",
        concept="black holes",
        audience="5-year-old"
    )
    print("Formatted Chat Messages:\n", formatted_messages)
    
    # Run the chat messages prompt
    response = llm.invoke(formatted_messages)
    print("\nLLM Response:\n", response.content)
    print("-" * 40)
    
    print("\n--- 3. Pydantic Output Parser (Structured Output) ---")
    # Set up parser and format instructions
    parser = PydanticOutputParser(pydantic_object=PersonInfo)
    
    extraction_template = PromptTemplate(
        template="Extract key biographical information from the text below.\n{format_instructions}\nText: {text}",
        input_variables=["text"],
        partial_variables={"format_instructions": parser.get_format_instructions()}
    )
    
    sample_text = (
        "Marie Curie was a Polish and naturalized-French physicist and chemist who conducted pioneering "
        "research on radioactivity. She was born in Warsaw in 1867 and died in 1934 at the age of 66. "
        "She was the first woman to win a Nobel Prize, the first person to win a Nobel Prize twice, "
        "and the only person to win a Nobel Prize in two scientific fields."
    )
    
    query = extraction_template.format(text=sample_text)
    print("Formatted prompt with instructions:\n", query)
    
    # Run through LLM
    print("\nExtracting structured information from text...")
    raw_response = llm.invoke(query)
    
    print("\nRaw LLM output:")
    print(raw_response.content)
    
    # Parse the output into a Pydantic object
    try:
        parsed_result = parser.parse(raw_response.content)
        print("\nParsed Pydantic Object:")
        print(f"Name: {parsed_result.name}")
        print(f"Age: {parsed_result.age}")
        print(f"Occupation: {parsed_result.occupation}")
        print(f"Contribution: {parsed_result.notable_contribution}")
    except Exception as e:
        print("\n[ERROR] Failed to parse output:", e)

if __name__ == "__main__":
    main()
