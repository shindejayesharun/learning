# Phase 2: Tooling, ToolNode & Dynamic ReAct Loops

## 🎯 Learning Objectives
- Design production-grade tools with LangChain `@tool` and Pydantic v2 `args_schema`.
- Use hidden tool context: `InjectedState`, `InjectedToolArg`, and `RunnableConfig`.
- Bind tools to Chat Models (`model.bind_tools()`) and handle parallel tool calling.
- Implement `langgraph.prebuilt.ToolNode` with automatic exception handling (`handle_tool_errors`).
- Compare prebuilt `create_react_agent` vs building a custom ReAct agent loop from scratch.

## 📂 Target Structure
- `01_tool_design_and_validation.py`: Defining robust tools with type constraints and runtime context.
- `02_chat_model_tool_binding.py`: Model integration, `tool_choice`, and multi-tool parsing.
- `03_tool_node_error_handling.py`: Handling tool failures, custom error messages, and retry prompts.
- `04_react_loop_from_scratch.py`: Pure custom `StateGraph` implementation of the ReAct paradigm.
- `05_prebuilt_create_react_agent.py`: Using `create_react_agent` with customization hooks.
- `README.md`: This guide.

