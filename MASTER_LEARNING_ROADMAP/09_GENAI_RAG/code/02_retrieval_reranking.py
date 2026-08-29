# %% [markdown]
# # Module 2: Advanced Retrieval & Reranking (Step-by-Step)
# Simple vector search often returns redundant results or misses exact keyword terms (like part numbers).
# In this module, we implement hybrid search, rank fusion, diversity retrieval, and two-stage rerankers.

# %%
import numpy as np
from collections import defaultdict
from rank_bm25 import BM25Okapi

print("Imports completed successfully!")

# %% [markdown]
# ## 1. Dense Search vs. Sparse Search (BM25)
# Let's see how they differ:
# - **Dense Search**: Embeds sentences into vectors. Matches semantic meaning and synonyms.
#   *Example*: "ethernet error" matches "network connection issues".
#   *Weakness*: May miss exact SKU codes like "SKU-9902X" if the embedding space hasn't seen it.
# - **Sparse Search (BM25)**: Evaluates exact keyword occurrences.
#   *Example*: Matches "SKU-9902X" instantly.
#   *Weakness*: Matches nothing if the user searches for "network issue" but documents say "ethernet error".
#
# Let's implement BM25 and compare it directly with Dense Search.

# %%
# Sample documents in our corpus
documents = [
    "ASIC architectures are optimized for deep learning operations.",
    "BPE tokenization splits text into subword coordinates.",
    "To resolve connection issues on the router model SKU-9902X, reset the power input.",
    "Baidu released a new neural network chip optimized for deep learning models."
]

# 1. Prepare documents for BM25 (Tokenization)
tokenized_corpus = [doc.lower().split(" ") for doc in documents]
bm25 = BM25Okapi(tokenized_corpus)

# Query targeting exact keyword
query_keywords = "SKU-9902X"
tokenized_query = query_keywords.lower().split(" ")

# Query targeting semantic meaning
query_semantic = "hardware chips for neural networks"

# Run BM25 Keyword Search
bm25_scores = bm25.get_scores(tokenized_query)
print("BM25 Keyword Search Scores for 'SKU-9902X':")
for doc, score in zip(documents, bm25_scores):
    print(f"Score: {score:.4f} | Doc: '{doc}'")

# Run BM25 on semantic query
bm25_semantic_scores = bm25.get_scores(query_semantic.lower().split(" "))
print("\nBM25 Keyword Search Scores for semantic query 'hardware chips for neural networks':")
for doc, score in zip(documents, bm25_semantic_scores):
    print(f"Score: {score:.4f} | Doc: '{doc}'")

# %% [markdown]
# **Observation**:
# - BM25 found the exact match for "SKU-9902X" perfectly (Score > 0).
# - But for the semantic query "hardware chips for neural networks", BM25 returned very low scores because
#   none of the documents contained those exact words, even though Document 1 ("ASIC architectures") and 
#   Document 4 ("neural network chip") are semantically extremely relevant!

# %% [markdown]
# ## 2. Hybrid Search & Reciprocal Rank Fusion (RRF)
# To get the best of both worlds, we run both Dense Vector Search and Sparse Keyword Search.
# Since they return completely different scoring scales (cosine similarity is 0 to 1, BM25 can be 0 to 20+),
# we cannot simply add or average their scores.
#
# Instead, we use **Reciprocal Rank Fusion (RRF)**. RRF blends results based on their **rank position** 
# in each retrieval list:
#
# $$RRF\_Score(d) = \sum_{m \in M} \frac{1}{k + r_m(d)}$$
#
# where $r_m(d)$ is the rank of document $d$ in retrieval list $m$, and $k$ is a constant (typically 60).
# Let's write a pure Python implementation of RRF.

# %%
def reciprocal_rank_fusion(dense_ranks: list, sparse_ranks: list, k: int = 60) -> list:
    """
    Fuses two ranked lists using the Reciprocal Rank Fusion (RRF) algorithm.
    Ranks in inputs should be ordered from best to worst.
    """
    rrf_scores = defaultdict(float)
    
    # 1. Process Dense ranks (rank index starts at 1)
    for rank, doc in enumerate(dense_ranks, start=1):
        rrf_scores[doc] += 1.0 / (k + rank)
        
    # 2. Process Sparse ranks
    for rank, doc in enumerate(sparse_ranks, start=1):
        rrf_scores[doc] += 1.0 / (k + rank)
        
    # 3. Sort documents by descending RRF score
    sorted_docs = sorted(rrf_scores.items(), key=lambda x: x[1], reverse=True)
    return sorted_docs

# Mock output ranks from Dense Vector Search and Sparse Keyword Search
dense_retrieved_list = [
    "ASIC architectures are optimized for deep learning operations.", # Rank 1
    "Baidu released a new neural network chip optimized for deep learning models.", # Rank 2
    "BPE tokenization splits text into subword coordinates." # Rank 3
]

sparse_retrieved_list = [
    "To resolve connection issues on the router model SKU-9902X, reset the power input.", # Rank 1
    "ASIC architectures are optimized for deep learning operations.", # Rank 2
    "Baidu released a new neural network chip optimized for deep learning models." # Rank 3
]

fused_results = reciprocal_rank_fusion(dense_retrieved_list, sparse_retrieved_list, k=60)

print("Hybrid Search Results after RRF Fusion (Sorted by Score):")
for doc, score in fused_results:
    print(f"RRF Score: {score:.5f} | Doc: '{doc}'")

# %% [markdown]
# Notice how "ASIC architectures" (which ranked high in both lists) floated to the top,
# followed closely by "router model SKU-9902X" (which was the absolute top match in keyword search).
# This provides robust, comprehensive retrieval.

# %% [markdown]
# ## 3. Diversity Retrieval: Maximal Marginal Relevance (MMR)
# Standard similarity search retrieves the top $k$ closest vectors. However, if those documents
# are duplicate copies of the same report, we waste the context window.
# MMR selects documents by maximizing similarity to the query while **minimizing similarity to documents
# already selected**:
#
# $$\text{MMR} = \arg\max_{u \in R \setminus S} \left[ \lambda \cdot \text{Sim}(u, q) - (1 - \lambda) \cdot \max_{s} \text{Sim}(u, s) \right]$$
#
# Let's write MMR from scratch to show exactly how it works.

# %%
def cosine_sim(v1, v2):
    return np.dot(v1, v2) / (np.linalg.norm(v1) * np.linalg.norm(v2))

def run_mmr(query_vector: np.ndarray, candidate_vectors: list, candidate_texts: list, 
            k: int = 2, lambda_val: float = 0.5) -> list:
    """
    Selects k documents using Maximal Marginal Relevance.
    """
    selected_indices = []
    candidates = list(range(len(candidate_vectors)))
    
    for _ in range(k):
        best_score = -float('inf')
        best_idx = -1
        
        for idx in candidates:
            if idx in selected_indices:
                continue
            
            # Similarity to query
            sim_query = cosine_sim(candidate_vectors[idx], query_vector)
            
            # Max similarity to already selected documents
            if not selected_indices:
                max_sim_selected = 0.0
            else:
                max_sim_selected = max(cosine_sim(candidate_vectors[idx], candidate_vectors[s]) 
                                       for s in selected_indices)
                
            # MMR Score Formula
            mmr_score = lambda_val * sim_query - (1 - lambda_val) * max_sim_selected
            
            if mmr_score > best_score:
                best_score = mmr_score
                best_idx = idx
                
        if best_idx != -1:
            selected_indices.append(best_idx)
            
    return [candidate_texts[i] for i in selected_indices]

# Let's test MMR. Suppose we have 3 candidates.
# Doc A and Doc B are nearly identical text-wise. Doc C is different.
q_vec = np.array([1.0, 1.0, 0.0])
vec_a = np.array([0.9, 0.9, 0.0]) # Highly similar to query
vec_b = np.array([0.88, 0.88, 0.0]) # Highly similar to query AND Doc A (redundant!)
vec_c = np.array([0.5, 0.5, 0.7]) # Moderately similar to query, but highly diverse!

cand_vectors = [vec_a, vec_b, vec_c]
cand_texts = [
    "Doc A: Network adapter is disconnected. Plug in the network line.",
    "Doc B: Network adapter disconnected. Please reconnect your Ethernet cable.", # Redundant
    "Doc C: Error log: System temperature exceeded 85C on CPU core 1." # Diverse!
]

# Standard Similarity Search (Top 2) would select A and B
print("Standard Similarity Selection:")
sim_ranks = sorted(range(len(cand_vectors)), key=lambda idx: cosine_sim(cand_vectors[idx], q_vec), reverse=True)[:2]
print([cand_texts[i] for i in sim_ranks])

# MMR Selection (k=2, lambda=0.5) balances query relevance with diversity
print("\nMMR Selection (lambda=0.5):")
mmr_selected = run_mmr(q_vec, cand_vectors, cand_texts, k=2, lambda_val=0.5)
print(mmr_selected)

# %% [markdown]
# MMR successfully bypassed the redundant "Doc B" and retrieved "Doc C", introducing diversity
# into our context window!

# %% [markdown]
# ## 4. Context Optimization: Parent Document Retrieval
# Small chunks are excellent for embeddings (high precision, low noise). But the surrounding context
# is lost, which makes it hard for the LLM to write a comprehensive answer.
#
# **Parent Document Retrieval Pattern**:
# 1. We split documents into large **Parent Chunks** (e.g. 2000 chars).
# 2. We split those parent chunks further into small **Child Chunks** (e.g. 300 chars).
# 3. We embed and search only the Child Chunks.
# 4. When a child chunk matches, we retrieve the **Parent Chunk** and send it to the LLM.
#
# Let's write a simple in-memory simulation of this mapping database.

# %%
# Setup in-memory stores
parent_store = {}
vector_db_sim = []

# Mock Raw Document
raw_doc = (
    "PARENT SECTION 1: Database connections must use TLS 1.3. "
    "To configure TLS, set the parameter `ssl_mode=verify-full` in config. "
    "This prevents man-in-the-middle attacks. "
    "Ensure certificate authorities are updated weekly to prevent authentication loss."
)

# 1. Create Parent Chunk
parent_id = "parent_001"
parent_store[parent_id] = raw_doc

# 2. Create Child Chunks mapping back to Parent ID
child_chunks = [
    {"id": "child_a", "parent_id": parent_id, "text": "Database connections must use TLS 1.3."},
    {"id": "child_b", "parent_id": parent_id, "text": "set the parameter `ssl_mode=verify-full` in config."},
    {"id": "child_c", "parent_id": parent_id, "text": "Ensure certificate authorities are updated weekly."}
]

# Simulating a search matching 'child_b'
matched_child_id = "child_b"
matched_child = [c for c in child_chunks if c["id"] == matched_child_id][0]

# Retrieve the full Parent context
retrieved_parent_context = parent_store[matched_child["parent_id"]]

print("Matched Child Chunk Text:")
print(repr(matched_child["text"]))
print("\nRetrieved Parent Chunk Context for the LLM:")
print(repr(retrieved_parent_context))

# %% [markdown]
# ## 5. Two-Stage Retrieval: Bi-Encoder vs. Cross-Encoder Reranking
# Searching millions of vectors requires a **Bi-Encoder** (Stage 1), where embeddings are
# generated independently and compared using fast dot products.
#
# To maximize relevance, we use a **Cross-Encoder** (Stage 2) as a reranking step.
# A Cross-Encoder takes both the query and candidate document *together* into a Transformer model
# and runs full token-to-token cross-attention: `Attention(Query [SEP] Document)`.
# This is slow, but highly accurate.
#
# Let's simulate a two-stage rerank pipeline.

# %%
# Top candidates retrieved from Stage 1 Vector Search
stage_1_candidates = [
    "Tokenization splits text into subword coordinates using BPE.",
    "Hardware chips (ASIC/GPU) are heavily optimized for neural network training workloads.",
    "The input voltage rating for model X-90 power boxes is 24V DC."
]

query = "hardware acceleration for machine learning networks"

# Cross-Encoders output a direct relevance score for each Query-Doc pair.
# We simulate a cross-encoder model scoring these pairs:
def mock_cross_encoder_rerank(query: str, docs: list) -> list:
    scores = []
    for doc in docs:
        # High score for matching keywords and conceptual alignment
        score = 0.0
        if "hardware" in doc.lower() or "chip" in doc.lower():
            score += 0.5
        if "neural" in doc.lower() or "learning" in doc.lower() or "machine" in doc.lower():
            score += 0.45
        scores.append(score)
    return scores

# Run Cross-Encoder scoring
rerank_scores = mock_cross_encoder_rerank(query, stage_1_candidates)

# Sort based on Cross-Encoder relevance
reranked_results = sorted(zip(stage_1_candidates, rerank_scores), key=lambda x: x[1], reverse=True)

print("Reranked Output (Stage 2):")
for idx, (doc, score) in enumerate(reranked_results):
    print(f"Rank {idx+1} | Score: {score:.2f} | Doc: '{doc}'")
