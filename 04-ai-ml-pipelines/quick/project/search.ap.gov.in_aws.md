Now here's the complete AWS-native architecture for your massive-scale use case (450 websites + government datacenter, 1.5-2 lakh files daily, mixed formats, Milvus on AWS).

---

🏗️ Complete AWS Architecture Flow

Phase 1: Data Ingestion Layer

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                           DATA SOURCES                                       │
├─────────────────────────────┬───────────────────────────────────────────────┤
│  450 Websites               │  Government Datacenter                        │
│  (Web scraping)             │  (VPN/Direct Connect → AWS)                   │
└──────────────┬──────────────┴────────────────────┬──────────────────────────┘
               │                                  │
               ▼                                  ▼
        ┌──────────────┐                 ┌──────────────┐
        │  AWS Lambda  │                 │  AWS Direct  │
        │  + EventBridge│                 │  Connect /   │
        │  (Scheduled) │                 │  VPN Tunnel  │
        │              │                 │              │
        │  • Firecrawl │                 │  • Secure    │
        │    API call  │                 │    file      │
        │  • Scrapy on │                 │    transfer  │
        │    ECS Fargate│                 │              │
        └──────┬───────┘                 └──────┬───────┘
               │                                  │
               └──────────────┬───────────────────┘
                              ▼
                    ┌─────────────────┐
                    │   Amazon S3     │  ← Raw files land here (staging)
                    │  (s3://bucket)  │
                    │                 │
                    │  ├── raw/       │
                    │  │   ├── images/│
                    │  │   ├── docs/  │
                    │  │   ├── excel/ │
                    │  │   ├── text/  │
                    │  │   └── pdf/   │
                    │  └── processed/ │
                    └────────┬────────┘
                             │
                             ▼
```

---

Phase 2: Event-Driven Processing Trigger

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                    S3 EVENT NOTIFICATIONS                                    │
└─────────────────────────────────┬───────────────────────────────────────────┘
                                  │
                    ┌─────────────▼─────────────┐
                    │   Amazon S3 Event           │
                    │   Notification              │
                    │                             │
                    │  Event: s3:ObjectCreated:*  │
                    │  Filter: *.pdf, *.jpg, etc  │
                    └─────────────┬─────────────┘
                                  │
                    ┌─────────────▼─────────────┐
                    │   Amazon SQS                │
                    │   (Dead Letter Queue)       │
                    │                             │
                    │  • Buffer for bursts        │
                    │  • DLQ for failed messages  │
                    │  • Message retention: 14d   │
                    └─────────────┬─────────────┘
                                  │
                    ┌─────────────▼─────────────┐
                    │   AWS Lambda (Classifier)   │
                    │   (Trigger: SQS message)    │
                    │                             │
                    │  • Detect file format       │
                    │  • Check if scanned/native  │
                    │  • Route to correct queue   │
                    │  • Log metadata to DynamoDB │
                    └─────────────┬─────────────┘
                                  │
              ┌───────────────────┼───────────────────┐
              │                   │                   │
              ▼                   ▼                   ▼
        ┌──────────┐      ┌──────────┐      ┌──────────┐
        │ SQS: OCR │      │ SQS: Text│      │ SQS: Office│
        │ Queue    │      │ Queue    │      │ Queue      │
        │(Images/  │      │(TXT/JSON/│      │(DOC/XLS/  │
        │Scanned)  │      │Native PDF│      │PPTX)      │
        └────┬─────┘      └────┬─────┘      └────┬─────┘
             │                 │                 │
```

---

Phase 3: Document Processing Engine (Format-Specific)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                    DOCUMENT PROCESSING ENGINE                                │
├─────────────────┬─────────────────┬─────────────────┬─────────────────────┤
│   IMAGES        │   OFFICE FILES  │   TEXT FILES    │   PDFs              │
│   (JPG/PNG/TIFF)│   (DOC/XLS/PPT) │   (TXT/JSON/XML)│   (Native/Scanned)  │
│                 │                 │                 │                     │
│ ┌─────────────┐ │ ┌─────────────┐ │ ┌─────────────┐ │ ┌─────────────────┐ │
│ │ AWS         │ │ │ AWS Lambda  │ │ │ AWS Lambda  │ │ │ AWS Lambda      │ │
│ │ Textract    │ │ │ + LibreOffice│ │ │ (Direct     │ │ │ (Classifier)    │ │
│ │             │ │ │ (Headless)  │ │ │  Read)      │ │ │                 │ │
│ │ • OCR text  │ │ │             │ │ │             │ │ │ • Detect if     │ │
│ │ • Tables    │ │ │ Convert to  │ │ │ • No OCR    │ │ │   native/scanned│ │
│ │ • Forms     │ │ │ text/markdown│ │ │   needed    │ │ │ • Native → Text │ │
│ │ • Handwriting│ │ │             │ │ │ • Fast path │ │ │   extraction    │ │
│ │ • 99%+ acc  │ │ │ • DOCX→text │ │ │             │ │ │ • Scanned →     │ │
│ └─────────────┘ │ │ • XLSX→CSV  │ │ └─────────────┘ │ │   Textract OCR  │ │
│                 │ │ • PPTX→text │ │                 │ └─────────────────┘ │
│ For >1000 pages │ │             │ │                 │                     │
│ → Split first   │ │ For complex │ │                 │ For large PDFs:     │
│                 │ │   layouts   │ │                 │ • Textract async    │
│                 │ │ → Use       │ │                 │   (StartDocument    │
│                 │ │   Textract  │ │                 │   Analysis)         │
│                 │ │   Queries   │ │                 │ • SNS callback      │
│                 │ │   for forms │ │                 │   when done         │
└─────────────────┴─────────────────┴─────────────────┴─────────────────────┘
         │                  │                  │                  │
         └──────────────────┴──────────────────┴──────────────────┘
                              │
                              ▼
                    ┌─────────────────┐
                    │  Cleaned Text   │
                    │  + Rich Metadata│
                    │                 │
                    │  • source_url   │
                    │  • file_name    │
                    │  • file_type    │
                    │  • website_id   │
                    │  • upload_date  │
                    │  • ocr_confidence│
                    │  • page_count   │
                    │  • textract_job_id│
                    └────────┬────────┘
                             │
```

---

Phase 4: Smart Chunking & Metadata Enrichment

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                    CHUNKING & EMBEDDING PIPELINE                             │
└─────────────────────────────────┬───────────────────────────────────────────┘
                                  │
                    ┌─────────────▼─────────────┐
                    │   AWS Lambda (Chunker)      │
                    │   (LangChain TextSplitter)  │
                    │                             │
                    │  Format-specific config:    │
                    │  ┌─────────────────────────┐│
                    │  │ Images/OCR:  500 chars  ││
                    │  │ Docs:       1000 chars  ││
                    │  │ Excel:      Per-row     ││
                    │  │ PDFs:       1000 chars  ││
                    │  │ Overlap:    200 chars   ││
                    │  └─────────────────────────┘│
                    └─────────────┬─────────────┘
                                  │
                    ┌─────────────▼─────────────┐
                    │   Metadata Enrichment       │
                    │   (DynamoDB lookup)         │
                    │                             │
                    │  chunk_metadata = {         │
                    │    "source_url": "...",     │
                    │    "file_name": "...",      │
                    │    "file_type": "pdf",      │
                    │    "website_id": "gov_123", │
                    │    "upload_date": "2026-07-09",│
                    │    "chunk_index": 0,        │
                    │    "total_chunks": 15,      │
                    │    "ocr_confidence": 0.98,  │
                    │    "textract_job_id": "...",│
                    │    "partition_key": "gov"   │
                    │  }                          │
                    └─────────────┬─────────────┘
                                  │
                    ┌─────────────▼─────────────┐
                    │   AWS Bedrock Embeddings    │
                    │   (Titan Embed Text v2)     │
                    │                             │
                    │  • 1024-dim vectors         │
                    │  • Batch: 96 per call       │
                    │  • Multi-language support   │
                    │  • Cost: ~$0.0001/1K tokens │
                    └─────────────┬─────────────┘
                                  │
```

---

Phase 5: Milvus on AWS (The Vector Store)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                    MILVUS CLUSTER ON AWS                                     │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  Deployment Option A: Zilliz Cloud (Managed) ★ RECOMMENDED                  │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │  • Fully managed Milvus on AWS                                       │   │
│  │  • Auto-scaling, backups, monitoring                                 │   │
│  │  • VPC peering for secure connectivity                               │   │
│  │  • No EKS/etcd management overhead                                   │   │
│  │  • Pricing: ~$0.10/hour for small, scales with CU                    │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
│  Deployment Option B: Self-Hosted on Amazon EKS                             │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │  Amazon EKS Cluster                                                  │   │
│  │  ├── Milvus Proxy (LoadBalancer)                                     │   │
│  │  ├── Milvus Root Coordinator (HA: 2 replicas)                        │   │
│  │  ├── Milvus Query Coordinator + Query Nodes                          │   │
│  │  ├── Milvus Index Coordinator + Index Nodes                          │   │
│  │  ├── Milvus Data Coordinator + Data Nodes                            │   │
│  │  ├── etcd cluster (3 nodes, Raft consensus)                          │   │
│  │  ├── MinIO / Amazon S3 (Object storage)                              │   │
│  │  └── Apache Kafka / Amazon MSK (Message queue)                       │   │
│  │                                                                      │   │
│  │  S3: Stores raw vectors & index files                                │   │
│  │  MSK: Handles data ingestion streaming                               │   │
│  │  NLB: Exposes Milvus endpoint securely                               │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
│  COLLECTION SCHEMA: "government_docs"                                       │
│  ┌──────────────┬────────────┬─────────────────────────────────────┐      │
│  │ id           │ INT64 (PK) │ Auto-generated                      │      │
│  │ vector       │ FLOAT_VECTOR│ 1024 dims (Titan embedding)        │      │
│  │ text         │ VARCHAR    │ Chunk text content (max 65535)      │      │
│  │ source_url   │ VARCHAR    │ Original source                     │      │
│  │ file_name    │ VARCHAR    │ Original filename                   │      │
│  │ file_type    │ VARCHAR    │ pdf, docx, xlsx, jpg, txt          │      │
│  │ website_id   │ VARCHAR    │ Which of 450 websites               │      │
│  │ upload_date  │ VARCHAR    │ YYYY-MM-DD                          │      │
│  │ chunk_index  │ INT64      │ Position in document                │      │
│  │ total_chunks │ INT64      │ Total chunks in doc                 │      │
│  │ ocr_conf     │ FLOAT      │ OCR confidence (0-1)                │      │
│  │ partition_key│ VARCHAR    │ For multi-tenancy (gov/web)         │      │
│  └──────────────┴────────────┴─────────────────────────────────────┘      │
│                                                                             │
│  INDEX: HNSW (for 100M+ vectors)                                            │
│  • M: 16, efConstruction: 128                                               │
│  • Metric: COSINE                                                           │
│                                                                             │
│  PARTITIONS (by date for efficient TTL):                                    │
│  ├── partition_2026_07_09                                                   │
│  ├── partition_2026_07_08                                                   │
│  └── ... (auto-created daily)                                               │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

> Recommendation: For your scale (1.5-2 lakh files/day → potentially 10M+ chunks), use Zilliz Cloud (managed Milvus on AWS) to avoid EKS/etcd operational overhead. Self-hosted EKS is viable if you have a dedicated DevOps team. 

---

Phase 6: Daily Batch Processing (1.5-2 Lakh Files)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                    DAILY BATCH PROCESSING ORCHESTRATION                      │
│                    (AWS Step Functions Distributed Map)                      │
└─────────────────────────────────────────────────────────────────────────────┘

  00:00 ──► Files arrive from datacenter via VPN/Direct Connect
              │
              ▼
  00:30 ──► S3 Event Notifications → SQS (buffer)
              │
              ▼
  01:00 ──► Step Functions State Machine STARTS
              │
              ┌─────────────────────────────────────────┐
              │  Step Functions Distributed Map         │
              │                                         │
              │  • Reads S3 manifest (list of files)    │
              │  • Concurrency: 10,000 parallel workers │
              │  • Batch size: 100 files per Lambda     │
              │  • Max: 10,000 × 100 = 1M files/run!    │
              │                                         │
              │  [Map] → Lambda (Process Batch)         │
              │    ├─> Textract OCR (if image/scanned)  │
              │    ├─> LibreOffice convert (if office)  │
              │    ├─> Text extraction (if native)      │
              │    ├─> Chunking (LangChain splitter)    │
              │    ├─> Embedding (Bedrock Titan)        │
              │    └─> Upsert to Milvus                 │
              │                                         │
              │  Failure tolerance: 0.1% (skip bad files)│
              └─────────────────────────────────────────┘
              │
              ▼
  05:00 ──► All files processed, vectors in Milvus
              │
              ▼
  05:30 ──► Validation Lambda: spot-check search quality
              │
              ▼
  06:00 ──► Archive raw files to S3 Glacier
              │
              ▼
  06:30 ──► Cleanup: delete temp files, update DynamoDB audit
              │
              ▼
  07:00 ──► ✅ Daily ingestion COMPLETE

  SLA: ~7 hours for 2 lakh files (parallel processing)
```

> AWS Step Functions Distributed Map can process millions of S3 objects in parallel with built-in error handling, batching, and result aggregation. It scales to 10,000 concurrent child workflows. 

---

Phase 7: Query/Retrieval Layer (RAG)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                    QUERY LAYER (RAG Application)                            │
└─────────────────────────────────────────────────────────────────────────────┘

  User Query
      │
      ▼
┌─────────────┐     ┌─────────────────┐     ┌─────────────────────────┐
│  API Gateway│────►│  AWS Lambda     │────►│  AWS Bedrock            │
│  (REST/WS)  │     │  (Query Handler)│     │  (Titan Embed)          │
└─────────────┘     └─────────────────┘     └─────────────────────────┘
                                                  │
                              ┌───────────────────┼───────────────────┐
                              │                   │                   │
                              ▼                   ▼                   ▼
                        ┌─────────┐        ┌─────────┐        ┌─────────┐
                        │ Milvus  │        │ Milvus  │        │ Milvus  │
                        │ Filter  │        │ Hybrid  │        │ Filter  │
                        │ by date │        │ Search  │        │ by      │
                        │ (today) │        │ (dense+ │        │ website │
                        │         │        │  BM25)  │        │         │
                        └────┬────┘        └────┬────┘        └────┬────┘
                             │                   │                   │
                             └───────────────────┴───────────────────┘
                                                  │
                                                  ▼
                                        ┌─────────────────┐
                                        │  Top-K Results  │
                                        │  (k=10)         │
                                        │  + Metadata     │
                                        └────────┬────────┘
                                                  │
                                                  ▼
                                        ┌─────────────────┐
                                        │  Re-ranking     │
                                        │  (Cross-encoder │
                                        │   or Cohere     │
                                        │   via Bedrock)  │
                                        └────────┬────────┘
                                                  │
                                                  ▼
                                        ┌─────────────────┐
                                        │  Context Builder│
                                        │  (assemble      │
                                        │   chunks into    │
                                        │   prompt)        │
                                        └────────┬────────┘
                                                  │
                                                  ▼
                                        ┌─────────────────┐
                                        │  AWS Bedrock    │
                                        │  (Claude 3.5    │
                                        │   Sonnet /      │
                                        │   Nova Pro)     │
                                        │                  │
                                        │  "Answer based   │
                                        │   on context..." │
                                        └────────┬────────┘
                                                  │
                                                  ▼
                                        ┌─────────────────┐
                                        │  Response +     │
                                        │  Citations      │
                                        │  [Source: file,  │
                                        │   page, URL]    │
                                        └─────────────────┘
```

---

Phase 8: Monitoring & Governance

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                    MONITORING & GOVERNANCE                                   │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────────────┐   │
│  │ CloudWatch  │  │ AWS X-Ray   │  │ LangSmith   │  │ DynamoDB        │   │
│  │ Dashboards  │  │ (Tracing)   │  │ (LLM Ops)   │  │ (Audit Log)     │   │
│  │             │  │             │  │             │  │                 │   │
│  │ • Lambda    │  │ • End-to-end│  │ • Query     │  │ • File processed│   │
│  │   duration  │  │   trace     │  │   latency   │  │ • Chunks created│   │
│  │ • Textract  │  │ • Bottleneck│  │ • Token     │  │ • Embeddings    │   │
│  │   queue depth│ │   detection │  │   usage     │  │ • Query history │   │
│  │ • Milvus    │  │ • Error     │  │ • Cost per  │  │ • User actions  │   │
│  │   latency   │  │   analysis  │  │   query     │  │                 │   │
│  └─────────────┘  └─────────────┘  └─────────────┘  └─────────────────┘   │
│                                                                             │
│  Data Retention Policy:                                                     │
│  ├── Raw files: 30 days S3 Standard → S3 Glacier after                     │
│  ├── Embeddings in Milvus: 90 days active → archive partition               │
│  ├── Audit logs: 7 years (government compliance)                            │
│  └── Textract output JSON: 30 days in S3                                   │
│                                                                             │
│  Alerts:                                                                    │
│  ├── SNS → Email/Slack if daily processing > 8 hours                       │
│  ├── SNS if Milvus search latency > 500ms                                  │
│  └── SNS if error rate > 0.5%                                              │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

🎯 Recommended AWS Architecture

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                           AWS ACCOUNT                                        │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │  Amazon S3                                                           │   │
│  │  ├── s3://gov-docs-staging/     (incoming files)                     │   │
│  │  ├── s3://gov-docs-processed/   (extracted text, Textract JSON)    │   │
│  │  ├── s3://gov-docs-archive/     (Glacier, 7yr retention)           │   │
│  │  └── s3://gov-docs-manifests/   (Step Functions input manifests)   │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
│  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────────────┐   │
│  │ Amazon SQS      │  │ AWS Lambda      │  │ AWS Step Functions      │   │
│  │ (Event Queues)  │  │ (Micro-services)│  │ (Orchestration)         │   │
│  │                 │  │                 │  │                         │   │
│  │ • Classifier    │  │ • Classifier    │  │ • Daily ingestion       │   │
│  │ • OCR jobs      │  │ • OCR trigger   │  │   workflow              │   │
│  │ • Text jobs     │  │ • Chunker       │  │ • Distributed Map       │   │
│  │ • Office jobs   │  │ • Embedder      │  │ • Error handling        │   │
│  │ • DLQ           │  │ • Validator     │  │ • Result aggregation    │   │
│  └─────────────────┘  └─────────────────┘  └─────────────────────────┘   │
│                                                                             │
│  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────────────┐   │
│  │ Amazon Textract │  │ AWS Bedrock     │  │ Amazon DynamoDB         │   │
│  │ (OCR Engine)    │  │ (LLM + Embed)   │  │ (Metadata + Audit)      │   │
│  │                 │  │                 │  │                         │   │
│  │ • DetectText    │  │ • Titan Embed   │  │ • File registry         │   │
│  │ • AnalyzeDoc    │  │ • Claude 3.5    │  │ • Processing status     │   │
│  │ • Tables/Forms  │  │ • Nova Pro      │  │ • User queries          │   │
│  │ • Async API     │  │ • Cohere Embed  │  │ • Audit trail           │   │
│  └─────────────────┘  └─────────────────┘  └─────────────────────────┘   │
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │  Zilliz Cloud / Self-Hosted Milvus on EKS                           │   │
│  │  ├── Collection: government_docs                                     │   │
│  │  ├── HNSW index (COSINE)                                           │   │
│  │  ├── Daily partitions (TTL auto-cleanup)                           │   │
│  │  └── Hybrid search (dense + BM25)                                  │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
│  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────────────┐   │
│  │ API Gateway     │  │ Amazon Cognito  │  │ CloudWatch + X-Ray      │   │
│  │ (Query API)     │  │ (Auth)          │  │ (Observability)         │   │
│  │                 │  │                 │  │                         │   │
│  │ • REST endpoints│  │ • JWT tokens    │  │ • Dashboards            │   │
│  │ • WebSocket     │  │ • IAM roles     │  │ • Alarms                │   │
│  │ • Rate limiting │  │ • MFA           │  │ • Logs                  │   │
│  └─────────────────┘  └─────────────────┘  └─────────────────────────┘   │
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │  VPC (Private Subnets)                                               │   │
│  │  ├── NAT Gateway (for outbound)                                      │   │
│  │  ├── VPC Endpoints (S3, DynamoDB, Bedrock, Textract)               │   │
│  │  └── Security Groups (least privilege)                              │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

📊 Key AWS Service Decisions

Decision	Options	Recommendation	
Milvus Hosting	Zilliz Cloud vs Self-hosted EKS	Zilliz Cloud (managed, no etcd ops)	
OCR Engine	Amazon Textract vs Tesseract	Amazon Textract (99%+ accuracy, tables/forms, scales)	
Embedding Model	Bedrock Titan vs OpenAI vs Local	Bedrock Titan Embed v2 (stays in AWS, cheaper)	
LLM	Claude 3.5 Sonnet vs Nova Pro vs GPT-4	Claude 3.5 Sonnet (best reasoning, via Bedrock)	
Orchestration	Step Functions vs ECS vs Glue	Step Functions Distributed Map (built for scale)	
File Storage	S3 Standard vs Intelligent-Tiering	S3 Intelligent-Tiering (auto cost optimize)	
Queue	SQS vs SNS vs EventBridge	SQS (buffering + DLQ for resilience)	

---

💻 Key Code Snippets

1. Textract Async Processing (for large PDFs/images)

```python
import boto3
import time

textract = boto3.client('textract')
s3 = boto3.client('s3')

def start_textract_ocr(bucket, key):
    """Start async Textract job for large documents"""
    response = textract.start_document_analysis(
        DocumentLocation={'S3Object': {'Bucket': bucket, 'Name': key}},
        FeatureTypes=['TABLES', 'FORMS', 'LAYOUT'],
        NotificationChannel={
            'SNSTopicArn': 'arn:aws:sns:us-east-1:123456789:textract-done',
            'RoleArn': 'arn:aws:iam::123456789:role/TextractSNSRole'
        }
    )
    return response['JobId']

def get_textract_results(job_id):
    """Poll for results (or use SNS trigger Lambda)"""
    while True:
        response = textract.get_document_analysis(JobId=job_id)
        status = response['JobStatus']
        if status in ['SUCCEEDED', 'FAILED']:
            break
        time.sleep(5)
    
    # Extract text from blocks
    text = []
    for block in response['Blocks']:
        if block['BlockType'] == 'LINE':
            text.append(block['Text'])
    return '\n'.join(text)
```

2. Step Functions Distributed Map (for batch processing)

```python
# state_machine_definition.json (ASL)
{
  "Comment": "Daily Document Processing",
  "StartAt": "ListFiles",
  "States": {
    "ListFiles": {
      "Type": "Map",
      "ItemReader": {
        "Resource": "arn:aws:states:::s3:listObjectsV2",
        "Parameters": {
          "Bucket": "gov-docs-staging",
          "Prefix": "2026/07/09/"
        }
      },
      "ItemBatcher": {
        "MaxItemsPerBatch": 100
      },
      "MaxConcurrency": 10000,
      "ToleratedFailurePercentage": 0.1,
      "Iterator": {
        "StartAt": "ProcessBatch",
        "States": {
          "ProcessBatch": {
            "Type": "Task",
            "Resource": "arn:aws:lambda:...:function:process-document-batch",
            "End": true
          }
        }
      },
      "End": true
    }
  }
}
```

3. Milvus Connection (Zilliz Cloud)

```python
from langchain_milvus import Milvus
from langchain_aws import BedrockEmbeddings

# Bedrock embeddings (stays in AWS)
embeddings = BedrockEmbeddings(
    model_id="amazon.titan-embed-text-v2:0",
    region_name="us-east-1"
)

# Zilliz Cloud connection
vector_store = Milvus(
    embedding_function=embeddings,
    connection_args={
        "uri": "https://your-cluster.zillizcloud.com",
        "token": "your-api-key"
    },
    collection_name="government_docs",
    index_params={"index_type": "HNSW", "metric_type": "COSINE"}
)

# Add documents
from langchain_core.documents import Document
docs = [Document(page_content="extracted text", metadata={"source": "file.pdf"})]
vector_store.add_documents(docs)
```

4. RAG Query Chain (Bedrock + Milvus)

```python
from langchain_aws import ChatBedrock
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser
from langchain_core.runnables import RunnablePassthrough

# Bedrock LLM
llm = ChatBedrock(
    model_id="anthropic.claude-3-5-sonnet-20241022-v2:0",
    region_name="us-east-1",
    model_kwargs={"max_tokens": 2048, "temperature": 0.3}
)

# Retriever with filters
retriever = vector_store.as_retriever(
    search_kwargs={
        "k": 10,
        "expr": "upload_date == '2026-07-09' and file_type == 'pdf'"
    }
)

# RAG prompt
prompt = ChatPromptTemplate.from_messages([
    ("system", "Answer based ONLY on the context. Cite sources with [1], [2].\n\nContext: {context}"),
    ("human", "{question}")
])

def format_docs(docs):
    return "\n\n".join(f"[{i+1}] {d.page_content}" for i, d in enumerate(docs))

# Chain
rag_chain = (
    {"context": retriever | format_docs, "question": RunnablePassthrough()}
    | prompt
    | llm
    | StrOutputParser()
)

# Query
response = rag_chain.invoke("What are the latest policy changes?")
```

---

📦 AWS Service Installation

```bash
# Core LangChain + AWS
pip install langchain langchain-core langchain-aws boto3

# Milvus
pip install langchain-milvus

# Textract helper
pip install amazon-textract-caller amazon-textract-response-parser

# Document processing
pip install pypdf python-docx openpyxl
```

---

🚀 Next Steps

1. Confirm Milvus hosting — Zilliz Cloud (managed) or self-hosted EKS?
2. Validate file volume — Is 1.5-2 lakh/day average or peak? Any burst patterns?
3. SLA requirements — How quickly must new files be searchable? (Real-time vs T+1 day?)
4. Budget range — Serverless (pay-per-use) vs reserved capacity?
5. Compliance needs — Any specific government data classification (IL4, etc.)?

Let me know which phase you want to dive deeper into, and I'll provide the full Terraform/CDK infrastructure code or detailed Lambda implementations! 🚀