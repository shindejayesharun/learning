from typing import TypedDict, Annotated
import operator
from langgraph.graph import StateGraph, START, END
from langgraph.checkpoint.memory import MemorySaver

print("-" * 50)
print("MODULE 7 - MEMORY & CHECKPOINTING")
print("LangGraph allows you to 'checkpoint' the state at every step.")
print("This means you can pause execution, wait for user input, or remember past conversations.")
print("-" * 50)

class AgentState(TypedDict):
    messages: Annotated[list, operator.add]

def echo_node(state: AgentState):
    print(f"Agent received: {state['messages'][-1]}")
    return {"messages": [f"Echo: {state['messages'][-1]}"]}

workflow = StateGraph(AgentState)
workflow.add_node("echo", echo_node)
workflow.add_edge(START, "echo")
workflow.add_edge("echo", END)

# Checkpointer saves the state to memory (you can use SQLite/Postgres in prod)
checkpointer = MemorySaver()

# Pass the checkpointer when compiling
app = workflow.compile(checkpointer=checkpointer)

print("\n1. Starting Thread 1 (Conversation 1)")
config1 = {"configurable": {"thread_id": "thread_1"}}

# Invoke with thread 1 config
res = app.invoke({"messages": ["Hello Agent!"]}, config=config1)
print(f"Final State Thread 1: {res['messages']}")

print("\n2. Sending another message on Thread 1")
# It Remembers the past message!
res = app.invoke({"messages": ["How are you?"]}, config=config1)
print(f"Final State Thread 1: {res['messages']}")

print("\n3. Starting Thread 2 (New Conversation)")
config2 = {"configurable": {"thread_id": "thread_2"}}
res = app.invoke({"messages": ["Different thread here."]}, config=config2)
print(f"Final State Thread 2: {res['messages']}")

print("\nSummary: The Checkpointer automatically isolates states by thread_id. This is how you build ChatGPT-style memory!")
