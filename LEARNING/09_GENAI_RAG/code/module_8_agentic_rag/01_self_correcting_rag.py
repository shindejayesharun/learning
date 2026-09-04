from typing import TypedDict
from langgraph.graph import StateGraph, START, END

print("-" * 50)
print("MODULE 8 - AGENTIC RAG (SELF-RAG)")
print("Self-RAG is a paper that introduces a 'Critic'.")
print("Instead of blindly returning the LLM's answer, we grade it.")
print("If the answer is a hallucination or doesn't answer the question, we loop back and try again.")
print("-" * 50)

# State holds the query, the generated answer, and the grade
class RagState(TypedDict):
    query: str
    context: str
    answer: str
    is_hallucination: bool

def retrieve_node(state: RagState):
    print("-> 1. Retrieving context...")
    # Mock retrieval
    return {"context": "The capital of France is Paris."}

def generate_node(state: RagState):
    print("-> 2. Generating answer...")
    # Mock LLM generation. (Let's pretend it hallucinates the first time!)
    if "try again" in state.get("answer", ""):
        return {"answer": "Paris is the capital of France."}
    return {"answer": "London is the capital of France (try again)."}

def grade_node(state: RagState):
    print("-> 3. Grading the answer against context (Critic)...")
    answer = state["answer"]
    context = state["context"]
    
    # Mock LLM grading logic
    if "London" in answer:
        print("   [CRITIC] Hallucination detected! Answer contradicts context.")
        return {"is_hallucination": True}
    print("   [CRITIC] Answer is grounded in context.")
    return {"is_hallucination": False}

def route_based_on_grade(state: RagState):
    if state["is_hallucination"]:
        print("-> Routing back to Generator to try again...")
        return "generate"
    print("-> Routing to END.")
    return END

# Build the Graph
workflow = StateGraph(RagState)
workflow.add_node("retrieve", retrieve_node)
workflow.add_node("generate", generate_node)
workflow.add_node("grade", grade_node)

workflow.add_edge(START, "retrieve")
workflow.add_edge("retrieve", "generate")
workflow.add_edge("generate", "grade")
workflow.add_conditional_edges("grade", route_based_on_grade)

app = workflow.compile()

print("\nExecuting Self-RAG Flow:")
app.invoke({"query": "What is the capital of France?"})

print("\nSummary: Standard RAG is a straight line. Agentic RAG uses graph loops to self-correct before the user ever sees the output.")
