import os
from config import get_llm, get_embeddings
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_community.vectorstores import FAISS
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.runnables import RunnablePassthrough
from langchain_core.output_parsers import StrOutputParser

# Create a sample text document for the RAG pipeline to search through
def create_sample_document():
    doc_path = "sample_data.txt"
    if not os.path.exists(doc_path):
        print(f"[INFO] Creating a sample data file: {doc_path}")
        content = """
        Project Aetherius is a next-generation exploration initiative launched by Nova Aerospace in 2025.
        The project is led by Chief Scientist Dr. Elara Vance.
        The goal of Project Aetherius is to develop high-altitude atmospheric drones that can sail on solar winds.
        These drones are called 'SolaWing-1' and they feature advanced carbon-graphene solar sails.
        SolaWing-1 drones operate at an altitude of 30,000 meters above sea level and collect thermal, pressure, and chemical data.
        The primary telemetry station is located in Svalbard, Norway, which receives real-time feeds using satellite relays.
        The project is scheduled to complete its initial phase in December 2027.
        """
        with open(doc_path, "w", encoding="utf-8") as f:
            f.write(content.strip())
    return doc_path

def main():
    # 1. Create and Load the document
    doc_path = create_sample_document()
    print(f"\n--- 1. Reading Document: {doc_path} ---")
    with open(doc_path, "r", encoding="utf-8") as f:
        document_text = f.read()
    print("Document Content Preview:")
    print(document_text[:300] + "...")
    
    # 2. Text Splitting (Chunking)
    print("\n--- 2. Chunking Document into Smaller Segments ---")
    splitter = RecursiveCharacterTextSplitter(
        chunk_size=150,      # Small chunk sizes for demo purposes
        chunk_overlap=30,
        length_function=len
    )
    # split the text into raw document blocks
    chunks = splitter.create_documents([document_text])
    print(f"Split document into {len(chunks)} chunks.")
    for i, chunk in enumerate(chunks[:3]):
        print(f"  Chunk {i+1}: {repr(chunk.page_content)}")
        
    # 3. Load free local embeddings and construct FAISS Vector Store
    print("\n--- 3. Creating Vector Store using Local HuggingFace Embeddings ---")
    embeddings = get_embeddings()
    
    # Create the FAISS index in memory
    print("Generating embeddings and building FAISS index...")
    vectorstore = FAISS.from_documents(chunks, embeddings)
    print("FAISS vector store successfully created.")
    
    # 4. Create Retriever
    # Search for top 2 matches
    retriever = vectorstore.as_retriever(search_kwargs={"k": 2})
    
    # 5. Define RAG Prompt
    # We define a custom prompt instead of using langchain hub to avoid external network errors
    rag_prompt = ChatPromptTemplate.from_template(
        "You are a helpful assistant. Use the following pieces of context to answer the user's question.\n"
        "If you don't know the answer, just say that you don't know.\n\n"
        "Context:\n{context}\n\n"
        "Question: {question}\n\n"
        "Answer:"
    )
    
    # 6. Build the RAG Chain using LCEL
    llm = get_llm(temperature=0.2) # lower temperature for factual QA tasks
    
    def format_docs(docs):
        return "\n\n".join(doc.page_content for doc in docs)
    
    # Context comes from the retriever and is formatted as a single string
    # Question is passed straight through
    rag_chain = (
        {
            "context": retriever | format_docs,
            "question": RunnablePassthrough()
        }
        | rag_prompt
        | llm
        | StrOutputParser()
    )
    
    # 7. Ask Questions
    questions = [
        "Who is leading Project Aetherius?",
        "What are the high-altitude drones called and what technology do they use?",
        "Where is the telemetry station located?"
    ]
    
    print("\n--- 4. Running RAG Queries ---")
    for question in questions:
        print(f"\nUser: {question}")
        answer = rag_chain.invoke(question)
        print(f"AI: {answer}")

if __name__ == "__main__":
    main()
