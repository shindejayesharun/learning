import numpy as np

print("-" * 50)
print("MODULE 3 - EMBEDDINGS (DENSE VS SPARSE)")
print("Embeddings convert text into arrays of numbers so computers can understand 'meaning'.")
print("-" * 50)

print("\n1. Dense Embeddings (Semantic Search)")
print("Dense embeddings are what you normally think of (e.g., OpenAI embeddings).")
print("They map text to a dense vector (mostly non-zero numbers).")
print("Great for: 'Find me something related to feeling happy' -> matches 'joyful'.")

try:
    from langchain_community.embeddings import HuggingFaceEmbeddings
    # all-MiniLM-L6-v2 outputs a 384-dimensional dense vector
    dense_model = HuggingFaceEmbeddings(model_name="all-MiniLM-L6-v2")
    
    word_1 = "happy"
    word_2 = "joyful"
    word_3 = "laptop"
    
    vec_1 = dense_model.embed_query(word_1)
    vec_2 = dense_model.embed_query(word_2)
    vec_3 = dense_model.embed_query(word_3)
    
    print(f"\nDimension of dense vector: {len(vec_1)}")
    
    # Calculate cosine similarity
    def cosine_sim(v1, v2):
        return np.dot(v1, v2) / (np.linalg.norm(v1) * np.linalg.norm(v2))
        
    print(f"Similarity ('{word_1}' vs '{word_2}'): {cosine_sim(vec_1, vec_2):.4f} (High!)")
    print(f"Similarity ('{word_1}' vs '{word_3}'): {cosine_sim(vec_1, vec_3):.4f} (Low!)")
    
except ImportError:
    print("sentence-transformers not installed. Skipping dense demo.")

print("\n" + "="*50)
print("2. Sparse Embeddings (Keyword Search - BM25)")
print("Sparse embeddings map text to a vast vector where most numbers are zero.")
print("Each dimension represents a specific word in the vocabulary.")
print("Great for: Finding exact matches (e.g., finding the exact error code 'ERR-404').")
print("Semantic search struggles with exact codes/names. BM25 is the industry standard for sparse search.")

try:
    from rank_bm25 import BM25Okapi
    
    corpus = [
        "The quick brown fox jumps over the lazy dog.",
        "To fix the engine, check error code X99-Alpha.",
        "I love building RAG applications."
    ]
    
    # Simple tokenization by whitespace
    tokenized_corpus = [doc.lower().split(" ") for doc in corpus]
    bm25 = BM25Okapi(tokenized_corpus)
    
    query = "error code X99-Alpha"
    tokenized_query = query.lower().split(" ")
    
    # BM25 returns scores for each document based on exact keyword overlap + term frequency
    doc_scores = bm25.get_scores(tokenized_query)
    
    print("\nBM25 Scores for query 'error code X99-Alpha':")
    for doc, score in zip(corpus, doc_scores):
        print(f"[{score:.2f}] {doc}")
        
    print("\nNotice how it perfectly isolates the second document.")
except ImportError:
    print("rank_bm25 not installed. Run 'pip install rank_bm25' for the sparse demo.")

print("\nSummary: The best RAG systems use HYBRID SEARCH. They combine Dense (Semantic) and Sparse (Keyword) search, then re-rank the results!")
