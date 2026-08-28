# 9.4.1 Vector Database Concepts & Similarity Math

Vector databases are specialized storage and retrieval systems designed to index, query, and manage high-dimensional vector representations (embeddings). Unlike relational databases that query structured rows using exact-match indices, vector databases query unstructured semantic representations using similarity metrics and approximate nearest neighbor (ANN) search algorithms.

---

## 9.4.1.1 Embeddings & Vector Spaces

An **Embedding Vector** is a dense, continuous numerical representation of an unstructured data object (such as text, images, or audio) in a high-dimensional vector space $\mathbb{R}^d$.
*   **Dimensionality ($d$)**: Modern embedding models project data into vectors of dimensions ranging from $384$ (e.g., MiniLM) to $1536$ (e.g., text-embedding-3-small) or $3072$ (e.g., text-embedding-3-large).
*   **Semantic Mapping**: The embedding model is trained (usually via contrastive representation learning) to place semantically similar objects closer together in the vector space, while pushing dissimilar objects far apart. 
*   **Distance as Dissimilarity**: In this space, the physical distance between two vectors is a direct measure of their semantic dissimilarity.

---

## 9.4.1.2 Similarity Search Distance Metrics

To retrieve the nearest neighbors to a query vector $\mathbf{q} \in \mathbb{R}^d$, we must measure the distance between $\mathbf{q}$ and database vectors $\mathbf{u} \in \mathbb{R}^d$. Four primary metrics are utilized:

### 1. Cosine Similarity (and Cosine Distance)
Measures the cosine of the angle between two vectors, focusing purely on direction while ignoring magnitude.
*   **Formula**:
    $$\text{Cosine Similarity}(\mathbf{q}, \mathbf{u}) = \frac{\mathbf{q} \cdot \mathbf{u}}{\|\mathbf{q}\| \|\mathbf{u}\|} = \frac{\sum_{i=1}^d q_i u_i}{\sqrt{\sum_{i=1}^d q_i^2} \sqrt{\sum_{i=1}^d u_i^2}}$$
    $$\text{Cosine Distance}(\mathbf{q}, \mathbf{u}) = 1 - \text{Cosine Similarity}(\mathbf{q}, \mathbf{u})$$
*   **Use Case**: Preferred when the length or magnitude of the text/data varies significantly but the semantic direction must remain identical. Normalized inputs (magnitude $=1.0$) make Cosine similarity mathematically equivalent to Dot Product.

### 2. Dot Product (Inner Product - IP)
Calculates the sum of the products of corresponding elements.
*   **Formula**:
    $$\text{Dot Product}(\mathbf{q}, \mathbf{u}) = \mathbf{q} \cdot \mathbf{u} = \sum_{i=1}^d q_i u_i$$
*   **Use Case**: Extremely fast to calculate on modern hardware (GPUs and CPU SIMD registers). Best when embeddings are normalized (magnitude $=1.0$) during generation, which bounds the output range to $[-1, 1]$.

### 3. Euclidean Distance ($L_2$ Distance)
Measures the straight-line distance between two points in Euclidean space.
*   **Formula**:
    $$D_{L2}(\mathbf{q}, \mathbf{u}) = \|\mathbf{q} - \mathbf{u}\| = \sqrt{\sum_{i=1}^d (q_i - u_i)^2}$$
*   **Use Case**: Best when data magnitude carries semantic meaning. Highly sensitive to differences in vector lengths.

### 4. Manhattan Distance ($L_1$ Distance)
Measures the sum of absolute differences along each dimension (grid-like distance).
*   **Formula**:
    $$D_{L1}(\mathbf{q}, \mathbf{u}) = \sum_{i=1}^d |q_i - u_i|$$
*   **Use Case**: Primarily used in sparse representations or specific high-dimensional distributions where $L_2$ distance suffers from the "curse of dimensionality."

---

## 9.4.1.3 Approximate Nearest Neighbor (ANN) Algorithms

Calculating exact $k$-Nearest Neighbors (k-NN) using brute-force comparisons requires computing the distance from query $\mathbf{q}$ to every vector in the database $N$. The search complexity is $\mathcal{O}(N \cdot d)$. At scale ($N > 10^7$), exact search becomes too slow.

**Approximate Nearest Neighbor (ANN)** algorithms trade off a small fraction of search accuracy (**recall**) for logarithmic search speed $\mathcal{O}(\log N)$ by structuring the vector space.

### 1. HNSW (Hierarchical Navigable Small World)
HNSW structures vectors in a multi-layered graph based on probabilistic skip lists.

```
Layer 2 (Sparse Graph):     o ──────────────────────────► o
                             │                             │
Layer 1 (Medium Graph):     o ──────► o ────────────────► o ──────► o
                             │         │                   │         │
Layer 0 (Dense - All Data):  o ─► o ─► o ─► o ─► o ─► o ─► o ─► o ─► o
```

*   **Layer 0** contains all vectors in the database. Each higher layer contains a subset of vectors, forming a sparser graph.
*   **Search Process**:
    1.  The search starts at the entry point of the top layer (Layer 2).
    2.  It traverses the sparse graph, greedily moving closer to query $\mathbf{q}$.
    3.  When it reaches a local minimum (no closer neighbors in the current layer), it drops down to the corresponding node in the next layer (Layer 1) and resumes searching.
    4.  This continues down to Layer 0, where it performs local clustering to retrieve the final top-$k$.
*   **Key Parameters**:
    *   $M$: The maximum number of outgoing links per node in the graph (typically $8$ to $64$). Higher $M$ improves recall on high-dimensional data but increases memory usage.
    *   $ef\_construction$: The size of the dynamic candidate list evaluated during index building. Higher values increase index creation time but improve graph connectivity.
    *   $ef\_search$: The size of the dynamic candidate list evaluated during query execution. Higher values improve query recall but increase latency.

### 2. IVF (Inverted File Index)
IVF partitions the vector space using $K$-Means clustering to group similar vectors into Voronoi cells.

```
                       ┌─────────────────────────┐
                       │    IVF Voronoi Cells    │
                       │   ┌───┐  * q  ┌───┐     │
                       │   │ C1│ ──►   │ C2│     │
                       │   └───┘       └───┘     │
                       │   * u1, u2    * u3, u4  │
                       │   ┌───┐                 │
                       │   │ C3│                 │
                       │   └───┘                 │
                       └─────────────────────────┘
```

*   **Mechanism**:
    1.  During training, the index learns $K$ centroids ($C_1, \dots, C_K$) using $K$-Means clustering.
    2.  Every vector in the database is assigned to its nearest centroid.
    3.  An **Inverted File** maps each centroid to the list of vectors assigned to it.
*   **Querying ($n\_probe$)**:
    1.  The search computes distances between query $\mathbf{q}$ and the $K$ centroids.
    2.  It selects the top-$n$ nearest centroids (determined by the $n\_probe$ parameter).
    3.  It only performs distance comparisons within the inverted lists of those $n\_probe$ centroids, ignoring all other vectors in the database.
*   **Trade-off**: Higher $n\_probe$ increases query recall but increases latency.

### 3. Product Quantization (PQ)
PQ is a lossy compression algorithm that reduces the VRAM footprint of vector databases by up to **95%**.
*   **Mechanism**:
    1.  Split a $d$-dimensional vector into $m$ independent sub-vectors of dimension $d/m$.
    2.  For each sub-vector space, run $K$-Means to learn a codebook of centroids (typically $256$ centroids, represented by $1$ byte).
    3.  Replace each sub-vector in the database with the $1$-byte ID of its nearest sub-centroid.
    4.  An original $1536$-dimension FP32 vector ($6144$ bytes) can be compressed to $256$ bytes, allowing the index to reside entirely in fast GPU VRAM.

### 4. LSH (Locality Sensitive Hashing)
Uses random projections to hash similar vectors into the same buckets.
*   **Mechanism**: Project vectors onto multiple random hyperplanes. The side of the plane the vector falls on determines a bit ($0$ or $1$) in its hash code. If two vectors are close in space, they are highly likely to share the same hash value.
*   **Use Case**: Primarily used in very large scale offline document retrieval, though generally replaced by HNSW/IVF in modern RAG vector DBs due to accuracy limits.

---

## 9.4.1.4 Vector Index Comparison Matrix

| Index Type | Search Complexity | Recall | VRAM Memory Usage | Optimal Use Case |
| :--- | :--- | :--- | :--- | :--- |
| **Flat** | $\mathcal{O}(N)$ | **100%** (Exact) | Low (no graph overhead) | Small databases ($<50$k vectors) or when 100% recall is required. |
| **HNSW** | $\mathcal{O}(\log N)$ | Very High (95-99%) | **Very High** (graph link memory overhead) | Low-latency applications requiring high recall. |
| **IVF-Flat**| $\mathcal{O}(\frac{N}{K})$ | High (configurable) | Low | Large datasets where VRAM is constrained. |
| **IVF-PQ** | $\mathcal{O}(\frac{N}{K})$ | Moderate (lossy) | **Extremely Low** | Massive scale (millions of vectors) on single server hardware. |
| **Disk-based**| $\mathcal{O}(\log N)$ | High | Low (loads from SSD) | Massive datasets exceeding RAM limit, sacrificing latency. |
| **GPU-IVF** | $\mathcal{O}(\frac{N}{K})$ | High | High (GPU bounded) | High-throughput batch queries. |
