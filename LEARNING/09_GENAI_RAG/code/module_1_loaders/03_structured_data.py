import json
import csv
import os
from langchain_community.document_loaders import JSONLoader, CSVLoader

print("-" * 50)
print("MODULE 1 - STRUCTURED DATA FOR RAG")
print("Extracting from JSON and CSV requires mapping structured keys into textual documents.")
print("-" * 50)

# 1. Setup Dummy Data
JSON_PATH = "dummy_data.json"
CSV_PATH = "dummy_data.csv"

# Create a dummy JSON file
json_data = [
    {"id": 1, "topic": "Python", "description": "A popular programming language.", "author": "Guido"},
    {"id": 2, "topic": "Milvus", "description": "An open-source vector database built for GenAI.", "author": "Zilliz"}
]
with open(JSON_PATH, "w") as f:
    json.dump(json_data, f)

# Create a dummy CSV file
with open(CSV_PATH, "w", newline="") as f:
    writer = csv.writer(f)
    writer.writerow(["id", "topic", "description", "author"])
    writer.writerow([1, "Python", "A popular programming language.", "Guido"])
    writer.writerow([2, "Milvus", "An open-source vector database built for GenAI.", "Zilliz"])

# 2. Loading CSV Data
print("\n1. Loading CSV Data")
# CSVLoader loads each row as a single document by default.
csv_loader = CSVLoader(file_path=CSV_PATH)
csv_docs = csv_loader.load()

print(f"Loaded {len(csv_docs)} rows from CSV.")
print("Preview of row 2:")
print(csv_docs[1].page_content)
# Note how it formats it:
# id: 2
# topic: Milvus
# description: An open-source vector database built for GenAI.
# author: Zilliz


# 3. Loading JSON Data
print("\n" + "="*50)
print("2. Loading JSON Data")
print("For JSON, we use JSONLoader with jq schema to specify which fields to extract as content, and which as metadata.")
print("Note: JSONLoader requires the 'jq' python package (pip install jq).")
print("Instead of depending on jq for simple scripts, we can also manually parse JSON into LangChain Document objects.")

from langchain_core.documents import Document

# Manual JSON parsing (very common and often easier than complex jq schemas)
docs = []
with open(JSON_PATH, "r") as f:
    data = json.load(f)
    for item in data:
        # We make the 'description' the main content for the LLM to read
        content = item["description"]
        # We store the rest as metadata (useful for filtering in VectorDB later!)
        metadata = {
            "topic": item["topic"],
            "author": item["author"],
            "id": item["id"]
        }
        doc = Document(page_content=content, metadata=metadata)
        docs.append(doc)

print(f"\nManually parsed {len(docs)} documents from JSON.")
print("Preview of document 2:")
print(f"Content: {docs[1].page_content}")
print(f"Metadata: {docs[1].metadata}")

print("\nSummary: Structured data is powerful because you can use 'content' for semantic search and 'metadata' for hard filtering (e.g., 'WHERE author = Zilliz').")
