"""
Tools Module
Defines LangChain / LangGraph compatible tools (@tool decorator).
"""

import math
from langchain_core.tools import tool
from rag_pipeline import format_docs

def create_tools(retriever):
    """
    Creates tool instances bound to the specific retriever.
    """
    @tool
    def calculator(expression: str) -> str:
        """
        Evaluates mathematical expressions safely.
        Input should be a mathematical expression string, e.g. '25 * 4' or 'math.sqrt(144)'.
        """
        try:
            allowed_names = {"math": math, "abs": abs, "round": round}
            result = eval(expression, {"__builtins__": None}, allowed_names)
            return f"Calculation Result: {result}"
        except Exception as e:
            return f"Error evaluating math expression: {e}"

    @tool
    def search_knowledge_base(query: str) -> str:
        """
        Searches the ingested document/knowledge base for answers to questions.
        Use this tool whenever you need facts from the document.
        """
        docs = retriever.invoke(query)
        if not docs:
            return "No relevant information found in the knowledge base."
        return format_docs(docs)

    return [calculator, search_knowledge_base]
