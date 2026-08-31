from typing import TypedDict, Annotated
import operator
from langgraph.graph import StateGraph, START, END

print("-" * 50)
print("MODULE 9 - MULTI-AGENT ORCHESTRATION (SUPERVISOR)")
print("Complex tasks require multiple specialized agents.")
print("A Supervisor agent reads the user's task and decides which worker agent to call next.")
print("-" * 50)

class AgentState(TypedDict):
    task: str
    messages: Annotated[list, operator.add]
    next_worker: str # Who does the supervisor want to run next?

def researcher_agent(state: AgentState):
    print("[Researcher Agent] Doing web research...")
    return {"messages": ["Researcher found: Apples grow on trees."]}

def writer_agent(state: AgentState):
    print("[Writer Agent] Writing the final report...")
    return {"messages": ["Writer drafted: Here is a beautiful report about how apples grow on trees."]}

def supervisor_agent(state: AgentState):
    print("\n[Supervisor Agent] Analyzing state...")
    messages = state.get("messages", [])
    
    # Simple logic: If no messages, we need research. If research done, we need writing. If writing done, we finish.
    if len(messages) == 0:
        print("   -> Delegating to Researcher.")
        return {"next_worker": "researcher"}
    elif len(messages) == 1:
        print("   -> Delegating to Writer.")
        return {"next_worker": "writer"}
    else:
        print("   -> Task complete. Ending process.")
        return {"next_worker": "FINISH"}

def router(state: AgentState):
    worker = state["next_worker"]
    if worker == "FINISH":
        return END
    return worker

# Build the Graph
workflow = StateGraph(AgentState)
workflow.add_node("supervisor", supervisor_agent)
workflow.add_node("researcher", researcher_agent)
workflow.add_node("writer", writer_agent)

workflow.add_edge(START, "supervisor")
workflow.add_edge("researcher", "supervisor") # Workers always report back to supervisor
workflow.add_edge("writer", "supervisor")
workflow.add_conditional_edges("supervisor", router) # Supervisor decides who runs

app = workflow.compile()

print("\nStarting Multi-Agent Workflow:")
app.invoke({"task": "Write a report about apples."})

print("\nSummary: The Supervisor pattern allows you to build a dynamic organization of AI agents. The supervisor orchestrates, and the workers execute specific RAG or tool pipelines.")
