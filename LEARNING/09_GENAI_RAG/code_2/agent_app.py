"""
Agentic RAG Assistant (LangGraph + LangChain)
End-to-end interactive application with:
- Grok (Dev) / OpenAI (Prod) dynamic swapping
- Modern LCEL & RAG retrieval
- LangGraph ReAct agent & tools
- In-memory conversation history (MemorySaver)
"""

import sys
import os

try:
    from dotenv import load_dotenv
    load_dotenv()
except ImportError:
    pass

from llm_factory import get_llm
from rag_pipeline import build_vectorstore, get_standard_retriever
from tools import create_tools
from langgraph.prebuilt import create_react_agent
from langgraph.checkpoint.memory import MemorySaver

def main():
    load_dotenv()
    print("=" * 60)
    print(" 🤖 Modern Agentic RAG Assistant (LangGraph)")
    print("=" * 60)

    # 1. Initialize LLM
    try:
        llm = get_llm()
    except Exception as err:
        print(f"\n❌ Error initializing LLM: {err}")
        print("💡 Quick Fix: Create a .env file with your API key:\n   XAI_API_KEY=xai-...\n   GROQ_API_KEY=gsk_...\n   OPENAI_API_KEY=sk-...")
        sys.exit(1)

    # 2. Initialize RAG VectorStore & Retriever
    doc_path = sys.argv[1] if len(sys.argv) > 1 else "test_doc.txt"
    print(f"\n📄 Loading Knowledge Base from: '{doc_path}'")
    vectorstore = build_vectorstore(source=doc_path)
    retriever = get_standard_retriever(vectorstore, k=3)

    # 3. Create Agent Tools
    tools = create_tools(retriever)

    # 4. Set up LangGraph Agent with Memory
    memory = MemorySaver()
    agent = create_react_agent(
        model=llm,
        tools=tools,
        checkpointer=memory
    )

    # 5. Interactive Chat Session Configuration
    session_config = {"configurable": {"thread_id": "session_user_001"}}
    print("\n✅ Agent ready with full chat history memory!")
    print("👉 Ask questions about your document or math formulas.")
    print("👉 Type 'exit' or 'quit' to close.\n" + "-" * 60)

    while True:
        try:
            user_input = input("\n👤 User: ").strip()
            if not user_input:
                continue
            if user_input.lower() in ["exit", "quit"]:
                print("👋 Goodbye!")
                break

            # Process prompt with agent
            response = agent.invoke(
                {"messages": [("user", user_input)]},
                config=session_config
            )

            # Retrieve final message content
            ai_message = response["messages"][-1].content
            print(f"\n🤖 AI: {ai_message}")

        except KeyboardInterrupt:
            print("\n👋 Application interrupted. Goodbye!")
            break
        except Exception as e:
            print(f"\n❌ Error handling request: {e}")

if __name__ == "__main__":
    main()
