from typing import TypedDict, Annotated
import operator
from langgraph.graph import StateGraph, START, END

print("-" * 50)
print("MODULE 7 - LANGGRAPH FUNDAMENTALS")
print("LangChain chains are linear (A -> B -> C).")
print("LangGraph allows loops and dynamic routing (A -> B, if True -> C, else -> B again).")
print("It is built on 3 concepts:")
print("1. State: A dictionary that is passed between every step.")
print("2. Nodes: Python functions that do work and UPDATE the state.")
print("3. Edges: Logic that decides which Node to go to next.")
print("-" * 50)

# 1. Define the STATE
# This defines the data structure that will be passed from node to node.
# Annotated[list, operator.add] means "when a node returns a list, append it to the existing list instead of overwriting it."
class AgentState(TypedDict):
    messages: Annotated[list, operator.add]
    counter: int

# 2. Define the NODES (Functions)
def node_a(state: AgentState):
    print("Executing Node A")
    current_counter = state.get("counter", 0)
    # Return a dictionary with the updates to the state
    return {"messages": ["Node A says hello"], "counter": current_counter + 1}

def node_b(state: AgentState):
    print("Executing Node B")
    current_counter = state.get("counter", 0)
    return {"messages": ["Node B says hello"], "counter": current_counter + 1}

# 3. Define the CONDITIONAL EDGE (Routing Logic)
def should_continue(state: AgentState):
    # This is a router function. It looks at the state and returns a string
    # representing the next node to go to.
    if state["counter"] >= 3:
        print("-> Condition met (counter >= 3). Routing to END.")
        return END
    print(f"-> Condition not met (counter is {state['counter']}). Routing back to Node B.")
    return "node_b"

# 4. Build the GRAPH
print("\nBuilding the Graph...")
workflow = StateGraph(AgentState)

# Add the nodes
workflow.add_node("node_a", node_a)
workflow.add_node("node_b", node_b)

# Add the edges
workflow.add_edge(START, "node_a") # Start always goes to A
workflow.add_edge("node_a", "node_b") # A always goes to B
# Add a conditional edge from B. It uses the `should_continue` function.
workflow.add_conditional_edges("node_b", should_continue)

# Compile the graph into a runnable application
app = workflow.compile()

# 5. Run the GRAPH
print("\nRunning the Graph!")
print("Watch how it loops over Node B multiple times until the counter hits 3.")
print("-" * 30)

initial_state = {"messages": [], "counter": 0}

# invoke() runs the graph until it hits END
final_state = app.invoke(initial_state)

print("-" * 30)
print("\nExecution Finished!")
print("Final State Messages:")
for msg in final_state["messages"]:
    print(f"- {msg}")
print(f"Final Counter: {final_state['counter']}")

print("\nSummary: LangGraph gives you absolute control over workflow logic, allowing for retries, conditional checks, and human-in-the-loop approvals.")
