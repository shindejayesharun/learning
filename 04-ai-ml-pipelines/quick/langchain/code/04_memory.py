from config import get_llm
from langchain.chains import ConversationChain
from langchain.memory import ConversationBufferMemory
from langchain_core.prompts import ChatPromptTemplate, MessagesPlaceholder
from langchain_core.runnables import RunnableWithMessageHistory
from langchain_community.chat_message_histories import ChatMessageHistory

def main():
    llm = get_llm(temperature=0.7)
    
    print("--- 1. Memory using ConversationChain (Standard/Classic Approach) ---")
    # ConversationBufferMemory stores all the messages in the conversation
    memory = ConversationBufferMemory()
    
    # ConversationChain wraps the LLM and the memory together automatically
    conversation = ConversationChain(
        llm=llm,
        memory=memory,
        verbose=True  # Prints the prompt containing history behind the scenes
    )
    
    print("\n[Turn 1]")
    resp1 = conversation.predict(input="Hi! My name is Jayesh.")
    print("AI Response:", resp1)
    
    print("\n[Turn 2]")
    resp2 = conversation.predict(input="I live in India. Do you remember my name?")
    print("AI Response:", resp2)
    
    print("\n[Turn 3]")
    resp3 = conversation.predict(input="What is my name and where do I live?")
    print("AI Response:", resp3)
    
    print("-" * 40)
    
    print("\n--- 2. Modern LCEL Memory (Using ChatMessageHistory & Runnables) ---")
    
    # 1. Define prompt with a placeholder for the history
    prompt = ChatPromptTemplate.from_messages([
        ("system", "You are a helpful assistant."),
        MessagesPlaceholder(variable_name="history"),
        ("human", "{input}")
    ])
    
    # 2. Build the chain
    chain = prompt | llm
    
    # 3. Create a message history store
    history_store = ChatMessageHistory()
    
    # 4. Wrap the chain to inject history automatically
    chain_with_history = RunnableWithMessageHistory(
        chain,
        lambda session_id: history_store,
        input_messages_key="input",
        history_messages_key="history"
    )
    
    print("\n[Turn 1 (LCEL)]")
    resp_lcel1 = chain_with_history.invoke(
        {"input": "Hi, I am learning LangChain today!"},
        config={"configurable": {"session_id": "test_session"}}
    )
    print("AI Response:", resp_lcel1.content)
    
    print("\n[Turn 2 (LCEL)]")
    resp_lcel2 = chain_with_history.invoke(
        {"input": "What subject am I learning?"},
        config={"configurable": {"session_id": "test_session"}}
    )
    print("AI Response:", resp_lcel2.content)

if __name__ == "__main__":
    main()
