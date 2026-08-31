from langchain_text_splitters import CharacterTextSplitter, RecursiveCharacterTextSplitter

print("-" * 50)
print("MODULE 2 - BASIC CHUNKING")
print("LLMs have context limits, and Vector DBs search better on smaller chunks.")
print("Chunking is how we break a large document into smaller pieces.")
print("-" * 50)

# Dummy text with paragraphs and sentences
sample_text = """
Artificial Intelligence is evolving rapidly. 
New models are released every week. 
This makes it hard to keep up.

However, Retrieval-Augmented Generation (RAG) is a stable pattern. 
It allows you to inject private data into the LLM context. 
This solves the hallucination problem.

LangChain and LangGraph are popular tools for building RAG.
Milvus is a highly scalable vector database often used alongside them.
"""

print("\n1. CharacterTextSplitter (The Naive Way)")
print("Splits text by a single character (e.g., newline or space) strictly by length.")
print("Problem: It can cut sentences in half, destroying meaning!")

# chunk_size: Max characters per chunk
# chunk_overlap: Characters to overlap between chunks (preserves context across boundaries)
char_splitter = CharacterTextSplitter(
    separator="\n",
    chunk_size=50,
    chunk_overlap=10
)

char_chunks = char_splitter.split_text(sample_text)
for i, chunk in enumerate(char_chunks):
    print(f"Chunk {i+1} (Length: {len(chunk)}): {chunk.strip()}")


print("\n" + "="*50)
print("\n2. RecursiveCharacterTextSplitter (The Industry Standard)")
print("It tries to split by paragraphs first ('\\n\\n'). If a paragraph is still too long,")
print("it tries to split by single newlines ('\\n'), then spaces (' '), then characters ('').")
print("This ensures that related sentences stay together as much as possible.")

rec_splitter = RecursiveCharacterTextSplitter(
    chunk_size=50,
    chunk_overlap=10,
    # The default separators are usually fine, but you can explicitly pass them:
    separators=["\n\n", "\n", " ", ""]
)

rec_chunks = rec_splitter.split_text(sample_text)
for i, chunk in enumerate(rec_chunks):
    print(f"Chunk {i+1} (Length: {len(chunk)}): {chunk.strip()}")

print("\nSummary: Almost always use RecursiveCharacterTextSplitter for plain text. It respects the natural structure of human language better than a naive character split.")
