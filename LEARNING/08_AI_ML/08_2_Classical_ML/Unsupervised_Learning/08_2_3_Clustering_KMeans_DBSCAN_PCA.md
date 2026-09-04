# Classical Machine Learning: Unsupervised Learning (K-Means, DBSCAN & PCA)

Clustering algorithms (K-Means++, DBSCAN), Silhouette score, and Dimensionality Reduction using Principal Component Analysis (PCA).

---

## 1. K-Means vs DBSCAN Clustering

- **K-Means++**: Partitioning algorithm. Requires $K$ specification. Assumes spherical clusters. Sensitive to outliers.
- **DBSCAN (Density-Based Spatial Clustering)**: Density-based algorithm. Auto-detects number of clusters. Finds arbitrary-shaped clusters and identifies noise/outliers.

```python
from sklearn.cluster import KMeans, DBSCAN
from sklearn.metrics import silhouette_score

# 1. K-Means++
kmeans = KMeans(n_clusters=4, init='k-means++', random_state=42)
cluster_labels = kmeans.fit_predict(X_scaled)
print("Silhouette Score:", silhouette_score(X_scaled, cluster_labels))

# 2. DBSCAN
dbscan = DBSCAN(eps=0.5, min_samples=5)
db_labels = dbscan.fit_predict(X_scaled)
```

---

## 2. Principal Component Analysis (PCA)

PCA transforms correlated features into orthogonal uncorrelated principal components ordered by variance explained.

```python
from sklearn.decomposition import PCA

# Reduce dimensions while preserving 95% variance
pca = PCA(n_components=0.95)
X_pca = pca.fit_transform(X_scaled)

print("Original shape:", X_scaled.shape)
print("Reduced shape:", X_pca.shape)
print("Explained Variance Ratio:", pca.explained_variance_ratio_)
```
