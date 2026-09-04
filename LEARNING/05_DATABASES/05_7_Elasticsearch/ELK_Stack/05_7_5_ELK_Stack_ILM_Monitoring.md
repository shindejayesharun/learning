# Elasticsearch: ELK Stack, Index Lifecycle (ILM) & Monitoring

Logstash pipelines, Beats shippers, Kibana dashboards, and Index Lifecycle Management (ILM) policies.

---

## 1. The ELK Stack Ecosystem

```
  Log Sources  ──►  Filebeat / Metricbeat  ──►  Logstash  ──►  Elasticsearch  ──►  Kibana
```

- **Filebeat**: Lightweight shipper for logs.
- **Logstash**: Server-side data processing pipeline (Extract, Transform, Load).
- **Elasticsearch**: Distributed search and analytical storage engine.
- **Kibana**: Interactive visualization and administration dashboard.

---

## 2. Index Lifecycle Management (ILM) Phases

1. **Hot Phase**: Actively indexing and querying data. High SSD performance.
2. **Warm Phase**: Index is read-only, shrinking shards, merging segments.
3. **Cold Phase**: Infrequently queried, moving to cheaper storage nodes.
4. **Frozen Phase**: Mounted directly from blob storage (AWS S3 / GCP Storage).
5. **Delete Phase**: Automatically purging index after retention policy (e.g., 90 days).
