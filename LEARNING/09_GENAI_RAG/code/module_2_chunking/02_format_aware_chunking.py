from langchain_text_splitters import MarkdownHeaderTextSplitter

print("-" * 50)
print("MODULE 2 - FORMAT-AWARE CHUNKING")
print("If your data has structure (like Markdown headers or HTML tags),")
print("you should chunk based on that structure, NOT arbitrary character limits.")
print("-" * 50)

markdown_document = """
# Introduction to RAG
Retrieval-Augmented Generation is a powerful technique.

## Why use it?
Because LLMs hallucinate. They don't know your company's private data.

## Key Components
1. Vector Database
2. Embedding Model
3. LLM

# Advanced Techniques
Once you master basic RAG, you move to advanced patterns.

## Self-RAG
The model grades its own retrieval quality.
"""

print("\nMarkdownHeaderTextSplitter")
print("We tell the splitter which headers to look for and what to map them to in metadata.")

headers_to_split_on = [
    ("#", "Header 1"),
    ("##", "Header 2"),
]

# Initialize the splitter
markdown_splitter = MarkdownHeaderTextSplitter(
    headers_to_split_on=headers_to_split_on,
    # strip_headers removes the markdown '#' from the resulting chunk text
    strip_headers=True
)

md_chunks = markdown_splitter.split_text(markdown_document)

print(f"\nCreated {len(md_chunks)} chunks.")
for i, chunk in enumerate(md_chunks):
    print(f"\n--- Chunk {i+1} ---")
    print(f"Content: {chunk.page_content.strip()}")
    print(f"Metadata: {chunk.metadata}")
    
print("\nNotice how the metadata explicitly tracks the Header hierarchy!")
print("This is incredibly useful for vector search because you can filter by metadata (e.g., 'WHERE Header 1 == Introduction to RAG').")
