"""
=============================================================================
Lesson 1.1: State Schemas, Channels & Reducers in LangGraph
=============================================================================
Repository: LEARNING/24_CODE/langgrah/langgraph_learn
Directory: 01_foundations/01_state_definition.py

Key Concepts Covered:
1. What is "State" in LangGraph?
2. TypedDict vs. Pydantic BaseModel for State.
3. Channels & Reducer Mechanics:
   - Default Overwrite (Last-write-wins)
   - Append Reducer (operator.add)
   - LangGraph's built-in `add_messages` reducer
4. Custom Reducers (e.g., deduplicating sets, running totals)
5. A working StateGraph verifying each reducer type.
=============================================================================
"""

import operator
from typing import Annotated, Sequence, TypedDict
from pydantic import BaseModel, Field
from langchain_core.messages import AIMessage, HumanMessage, RemoveMessage, BaseMessage
from langgraph.graph import StateGraph, START, END
from langgraph.graph.message import add_messages


# =============================================================================
# PART 1: The Core Mental Model of LangGraph State
# =============================================================================
# In LangGraph, state is the central "blackboard" or memory of your application.
# - The Graph maintains this central State.
# - Nodes read the current state snapshot and return updates (deltas).
# - Channels define HOW individual keys in the state are updated when a node returns a value:
#     * By default: Overwrite (new value replaces old value).
#     * With `Annotated[Type, reducer_func]`: The reducer determines how the new
#       value merges into the existing value.
# =============================================================================


# =============================================================================
# PART 2: Custom Reducer Example
# =============================================================================
def merge_unique_tags(existing: list[str], new: list[str] | str) -> list[str]:
    """Custom reducer: Merges two lists of tags while preserving order and removing duplicates."""
    if isinstance(new, str):
        new = [new]
    combined = list(existing)
    for item in new:
        if item not in combined:
            combined.append(item)
    return combined


def running_counter(current: int, delta: int) -> int:
    """Custom reducer: Accumulates a count instead of overwriting."""
    return current + delta


# =============================================================================
# PART 3: Defining the State Schema (TypedDict vs Pydantic)
# =============================================================================

# Approach A: TypedDict (Standard & Recommended for most LangGraph workflows)
# Lightweight, zero serialization overhead at runtime.
class AgentState(TypedDict):
    # 1. Overwrite channel (Default): Node return value REPLACES previous value
    current_task: str
    
    # 2. Append channel: Appends new elements to an existing list
    # operator.add([1, 2], [3]) -> [1, 2, 3]
    logs: Annotated[list[str], operator.add]
    
    # 3. Built-in Message Reducer:
    # Handles HumanMessage, AIMessage, ToolMessage.
    # Automatically merges by message `id`, and supports `RemoveMessage`.
    messages: Annotated[list[BaseMessage], add_messages]
    
    # 4. Custom Reducer:
    tags: Annotated[list[str], merge_unique_tags]
    step_count: Annotated[int, running_counter]


# Approach B: Pydantic BaseModel (Alternative when you need strict runtime validation)
class StrictAgentState(BaseModel):
    user_id: str
    retry_count: int = Field(default=0, ge=0, le=5)
    query: str


# =============================================================================
# PART 4: Demonstrating the Reducers in a Working StateGraph
# =============================================================================

def node_init(state: AgentState) -> dict:
    """First node: initializes task and adds initial messages and tags."""
    print("-> [node_init] executing...")
    return {
        "current_task": "Analyze User Request",
        "logs": ["Init node started"],
        "messages": [HumanMessage(content="Hello! Can you help me plan my trip?", id="msg_1")],
        "tags": ["travel", "inquiry"],
        "step_count": 1,
    }


def node_process(state: AgentState) -> dict:
    """Second node: updates task, appends log, adds AI message, updates tags."""
    print("-> [node_process] executing...")
    return {
        # 'current_task' OVERWRITES the previous value
        "current_task": "Generate Travel Itinerary",
        # 'logs' APPENDS to existing logs via operator.add
        "logs": ["Processing user request", "Calling travel API"],
        # 'messages' uses add_messages (appends new message)
        "messages": [AIMessage(content="I'd love to help! Where are you traveling?", id="msg_2")],
        # 'tags' uses custom reducer (deduplicates 'travel', adds 'planning')
        "tags": ["travel", "planning"],
        # 'step_count' accumulates 1 + 1 = 2
        "step_count": 1,
    }


def node_modify_messages(state: AgentState) -> dict:
    """Third node: demonstrates in-place message replacement."""
    print("-> [node_modify_messages] executing...")
    return {
        # Update msg_2 in-place by passing the same ID with new content!
        "messages": [
            AIMessage(
                content="I'd love to help! Where are you traveling? (Updated: Please include dates)",
                id="msg_2"
            )
        ],
        "logs": ["Updated msg_2 in-place"],
        "step_count": 1,
    }


def node_cleanup_messages(state: AgentState) -> dict:
    """Fourth node: demonstrates deleting a message from state using RemoveMessage."""
    print("-> [node_cleanup_messages] executing...")
    return {
        # Remove msg_1 by emitting a RemoveMessage with its ID
        "messages": [RemoveMessage(id="msg_1")],
        "logs": ["Removed msg_1 from conversation history"],
        "step_count": 1,
    }


# =============================================================================
# PART 5: Build, Compile, and Run the Graph
# =============================================================================
def main():
    print("=" * 70)
    print("LANGGRAPH LESSON 1.1: STATE DEFINITION & REDUCER MECHANICS")
    print("=" * 70)

    # 1. Initialize StateGraph with our TypedDict schema
    builder = StateGraph(AgentState)

    # 2. Add nodes
    builder.add_node("init", node_init)
    builder.add_node("process", node_process)
    builder.add_node("modify_messages", node_modify_messages)
    builder.add_node("cleanup_messages", node_cleanup_messages)

    # 3. Add edges: START -> init -> process -> modify_messages -> cleanup_messages -> END
    builder.add_edge(START, "init")
    builder.add_edge("init", "process")
    builder.add_edge("process", "modify_messages")
    builder.add_edge("modify_messages", "cleanup_messages")
    builder.add_edge("cleanup_messages", END)

    # 4. Compile the graph
    app = builder.compile()

    # 5. Execute with initial empty/default state
    initial_input = {
        "current_task": "Not started",
        "logs": ["Graph created"],
        "messages": [],
        "tags": ["session_start"],
        "step_count": 0,
    }

    final_state = app.invoke(initial_input)

    # =============================================================================
    # PART 6: Inspect Results and Verify Reducer Behavior
    # =============================================================================
    print("\n" + "=" * 70)
    print("FINAL COMPILED STATE INSPECTION:")
    print("=" * 70)

    print("\n1. Overwrite Channel ('current_task'):")
    print(f"   Value: {final_state['current_task']}")
    print("   -> Notice: Changed from 'Not started' -> 'Analyze User Request' -> 'Generate Travel Itinerary'")

    print("\n2. Append Channel with operator.add ('logs'):")
    for i, log in enumerate(final_state["logs"], 1):
        print(f"   [{i}] {log}")
    print("   -> Notice: All logs preserved and concatenated in order!")

    print("\n3. Custom Reducer ('tags'):")
    print(f"   Tags: {final_state['tags']}")
    print("   -> Notice: 'travel' appeared twice across nodes, but was deduplicated!")

    print("\n4. Custom Counter Reducer ('step_count'):")
    print(f"   Total Steps: {final_state['step_count']}")
    print("   -> Notice: 0 (init) + 1 + 1 + 1 + 1 = 4")

    print("\n5. Built-in Message Reducer ('messages' via add_messages):")
    for msg in final_state["messages"]:
        print(f"   - [{msg.id}] {msg.__class__.__name__}: {msg.content}")
    print("   -> Notice:")
    print("      a) msg_2 was modified in-place because it shared id='msg_2'!")
    print("      b) msg_1 is gone because node_cleanup_messages emitted RemoveMessage(id='msg_1')!")

    print("\n" + "=" * 70)
    print("SUCCESS: Lesson 1.1 Complete! All state channels verified.")
    print("=" * 70)


if __name__ == "__main__":
    main()
