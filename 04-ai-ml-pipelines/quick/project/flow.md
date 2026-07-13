I'll provide the complete, granular flow with every minor point — from file arrival to final answer delivery. This is the full production blueprint.

---

📋 Complete Granular Flow: Government Document RAG System

Phase 0: Pre-Processing Setup (One-Time)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ 0.1 INFRASTRUCTURE PROVISIONING                                              │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  Step 0.1.1: GCP Project Setup                                               │
│  ├── Create project: gov-docs-rag-prod                                        │
│  ├── Enable billing account with budget alert at $800/day                     │
│  ├── Enable APIs: run, storage, pubsub, vision, aiplatform, monitoring,     │
│  │   logging, secretmanager, bigquery, cloudscheduler, container, compute    │
│  └── Set IAM: Owner (devops), Editor (data-engineers), Viewer (auditors)     │
│                                                                              │
│  Step 0.1.2: Terraform State Backend                                         │
│  ├── Create GCS bucket: tf-state-gov-docs-rag                                │
│  ├── Enable versioning on state bucket                                       │
│  └── Configure backend: backend "gcs" { bucket = "tf-state-gov-docs-rag" }   │
│                                                                              │
│  Step 0.1.3: Service Accounts                                                │
│  ├── doc-processor@project.iam.gserviceaccount.com                            │
│  │   └── Roles: storage.objectAdmin, pubsub.publisher, pubsub.subscriber,     │
│  │       logging.logWriter, monitoring.metricWriter, aiplatform.user,        │
│  │       secretmanager.secretAccessor, bigquery.dataEditor, cloudtrace.agent  │
│  ├── scraper@project.iam.gserviceaccount.com                                  │
│  │   └── Roles: storage.objectAdmin, pubsub.publisher                        │
│  └── rag-api@project.iam.gserviceaccount.com                                  │
│      └── Roles: secretmanager.secretAccessor, aiplatform.user, cloudtrace.agent│
│                                                                              │
│  Step 0.1.4: Secret Manager                                                  │
│  ├── milvus-uri → "https://your-cluster.zillizcloud.com"                      │
│  ├── milvus-token → "your-api-token"                                          │
│  ├── openai-api-key → "sk-..."                                                │
│  ├── langsmith-api-key → "ls-..."                                             │
│  ├── slack-webhook-url → "https://hooks.slack.com/..."                       │
│  └── redis-url → "redis://user:pass@host:6379"                               │
│                                                                              │
│  Step 0.1.5: Cloud Storage Buckets                                           │
│  ├── gov-docs-rag-staging (Standard, us-central1)                             │
│  │   ├── raw/YYYY/MM/DD/website_id/type/filename.ext                          │
│  │   └── datacenter/YYYY/MM/DD/filename.ext                                   │
│  ├── gov-docs-rag-processed (Standard, us-central1)                           │
│  │   ├── extracted/YYYY/MM/DD/filename.json                                   │
│  │   └── audit/YYYY/MM/DD/filename.json                                        │
│  └── gov-docs-rag-archive (Coldline, us-central1, 7-year retention)         │
│      └── archive/YYYY/MM/DD/filename.ext                                      │
│                                                                              │
│  Step 0.1.6: Pub/Sub Topics                                                  │
│  ├── file-events (push to format-router Cloud Run)                             │
│  │   ├── Subscription: file-processor-sub (ack=600s, retries=5, DLQ enabled) │
│  │   └── Dead Letter: file-events-dlq (max_delivery_attempts=5)               │
│  ├── chunks-ready (push to embedding-service Cloud Run)                      │
│  ├── processing-complete (fire-and-forget audit log)                           │
│  ├── quality-alerts (Dataflow streaming output)                                │
│  ├── handwriting-review (manual review queue)                                  │
│  └── embed-dlq (failed embedding batches)                                      │
│                                                                              │
│  Step 0.1.7: BigQuery Dataset                                                │
│  ├── Dataset: gov_docs_audit (location: US, default_expiration: never)        │
│  │   ├── Table: processing_log (partitioned by DATE(processing_start))        │
│  │   ├── Table: access_log (partitioned by DATE(timestamp))                    │
│  │   ├── Table: query_log (partitioned by DATE(timestamp))                      │
│  │   ├── Table: quality_metrics (partitioned by DATE(check_time))              │
│  │   └── Table: cost_tracking (partitioned by DATE(date))                     │
│  └── Dataset: gov_docs_analytics (location: US)                              │
│      └── Table: daily_summary (materialized view)                             │
│                                                                              │
│  Step 0.1.8: Cloud Scheduler Jobs                                              │
│  ├── website-scraper: 0 0 * * * (daily midnight IST)                         │
│  ├── quality-check: 0 6 * * * (daily 6 AM)                                   │
│  ├── cost-report: 0 7 * * * (daily 7 AM)                                       │
│  └── archive-cleanup: 0 2 * * * (daily 2 AM)                                 │
│                                                                              │
│  Step 0.1.9: Redis (Memorystore or Cloud Redis)                                │
│  ├── Instance: gov-docs-cache (M1 tier, 5GB, us-central1)                     │
│  ├── Auth: Redis AUTH with password                                           │
│  └── Persistence: AOF every 1 second                                          │
│                                                                              │
│  Step 0.1.10: Milvus (Zilliz Cloud)                                            │
│  ├── Cluster: gov-docs-prod (8 CU, us-central1)                              │
│  ├── Collection: government_docs                                              │
│  │   ├── Fields: id (INT64 PK), vector (FLOAT_VECTOR 3072),                   │
│  │   │   text (VARCHAR 65535), source_url (VARCHAR), file_name (VARCHAR),   │
│  │   │   file_type (VARCHAR), website_id (VARCHAR), upload_date (VARCHAR),    │
│  │   │   chunk_index (INT64), total_chunks (INT64), ocr_confidence (FLOAT),   │
│  │   │   detected_language (VARCHAR), has_handwriting (BOOLEAN),              │
│  │   │   partition_key (VARCHAR)                                               │
│  │   ├── Index: HNSW (M=16, efConstruction=128, metric=COSINE)                  │
│  │   └── Partition: p_YYYY_MM_DD (daily, auto-create)                          │
│  └── Backup: Daily snapshot to GCS (retention 30 days)                        │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

Phase 1: Data Ingestion (Two Sources)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ 1.1 WEBSITE SCRAPING (450 Websites)                                           │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  Trigger: Cloud Scheduler at 00:00 IST daily                                   │
│  │                                                                           │
│  Step 1.1.1: Cloud Scheduler fires HTTP POST to scraper Cloud Run Job         │
│  ├── Payload: {"date": "2026-07-09", "batch_size": 50, "max_depth": 2}       │
│  └── Headers: Authorization: Bearer {token} (OIDC from scraper SA)           │
│                                                                              │
│  Step 1.1.2: Scraper Cloud Run Job starts (timeout: 3600s, memory: 8Gi, CPU: 4)│
│  ├── Load website list from Firestore/JSON (450 entries)                       │
│  │   ├── {id: "gov_001", url: "https://example.gov.in", depth: 2, selectors: {}}│
│  │   └── ...                                                                   │
│  ├── Split into 9 batches of 50 websites each                                 │
│  │   └── batch_0: gov_001 to gov_050, batch_1: gov_051 to gov_100, ...        │
│  └── Launch parallel async workers (max 50 concurrent per batch)               │
│                                                                              │
│  Step 1.1.3: Per-website scraping loop (async with aiohttp)                    │
│  ├── Fetch robots.txt → respect crawl-delay (default: 1s)                      │
│  ├── Fetch sitemap.xml if available → extract all URLs                         │
│  ├── Crawl homepage → extract links (BeautifulSoup, lxml parser)               │
│  │   ├── Filter: same domain only                                              │
│  │   ├── Filter: exclude URLs with ?page= (pagination traps)                   │
│  │   └── Filter: max 500 URLs per website                                       │
│  ├── For each discovered URL:                                                  │
│  │   ├── HEAD request → check Content-Type                                      │
│  │   ├── If target format (pdf, doc, xls, jpg, png, txt):                      │
│  │   │   ├── GET request with timeout=30s, User-Agent="GovDocBot/1.0"           │
│  │   │   ├── Check file size: skip if > 100MB (too large)                      │
│  │   │   ├── Check if already scraped (hash of URL + last-modified)            │
│  │   │   │   └── Compare against Redis "scraped_urls" set (TTL: 7 days)        │
│  │   │   ├── If new/changed: download content                                   │
│  │   │   └── Upload to GCS: gs://staging/raw/2026/07/09/{website_id}/{type}/    │
│  │   │       {filename}                                                         │
│  │   └── If HTML page: extract links, recurse (depth + 1, max depth=2)         │
│  ├── Handle errors per URL:                                                    │
│  │   ├── HTTP 429 (rate limit) → exponential backoff, retry 3x                  │
│  │   ├── HTTP 403/404 → log, skip, continue                                      │
│  │   ├── Timeout → retry 2x, then skip                                            │
│  │   └── SSL error → log, skip                                                  │
│  └── After all URLs processed:                                                 │
│      ├── Write completion marker: gs://staging/raw/2026/07/09/{website_id}/     │
│      │   _SCRAPED_COMPLETE                                                      │
│      └── Publish to Pub/Sub: {"source": "scraper", "website_id": "gov_001",     │
│          "files_found": 45, "files_new": 12, "timestamp": "..."}                │
│                                                                              │
│  Step 1.1.4: Scraper publishes batch completion                                │
│  ├── After all 9 batches complete:                                              │
│  └── Publish to Pub/Sub: {"source": "scraper", "status": "complete",             │
│      "total_websites": 450, "total_files": 2340, "timestamp": "..."}           │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│ 1.2 DATACENTER INGESTION (Government VPN)                                     │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  Trigger: Continuous (VPN tunnel always up) + Scheduled sync at 00:30 IST      │
│  │                                                                           │
│  Step 1.2.1: HA VPN Gateway Setup (already exists)                           │
│  ├── GCP side: Cloud VPN gateway in us-central1                                │
│  ├── Government side: Physical VPN device (Cisco/Juniper)                     │
│  ├── Tunnel: ESP + AES-256-GCM, IKEv2, perfect forward secrecy                 │
│  └── Routing: BGP session advertising GCP VPC routes                           │
│                                                                              │
│  Step 1.2.2: Cloud Storage Transfer Service (scheduled job)                     │
│  ├── Source: sftp://datacenter.gov.in:22/incoming/documents/                   │
│  │   ├── Credentials: Secret Manager (SSH key)                                  │
│  │   ├── Filters: include *.pdf, *.doc, *.xls, *.jpg, *.png, *.txt            │
│  │   └── Exclude: *.tmp, *.part, _processing/                                   │
│  ├── Destination: gs://staging/datacenter/2026/07/09/                          │
│  ├── Transfer options:                                                         │
│  │   ├── Overwrite: only if source newer (check modtime)                       │
│  │   ├── Delete from source: NO (keep copy on datacenter)                      │
│  │   └── Verify: CRC32C checksum                                               │
│  └── Schedule: Every day at 00:30 IST (after website scraping starts)           │
│                                                                              │
│  Step 1.2.3: Real-time file watcher (optional, for urgent documents)           │
│  ├── SFTP polling every 5 minutes (lightweight)                                 │
│  └── On new file: immediate GCS upload + Pub/Sub publish                         │
│                                                                              │
│  Step 1.2.4: Transfer completion marker                                        │
│  ├── Write: gs://staging/datacenter/2026/07/09/_TRANSFER_COMPLETE               │
│  ├── Log to BigQuery: gov_docs_audit.processing_log                             │
│  └── Publish to Pub/Sub: {"source": "datacenter", "files_transferred": 15600,    │
│      "total_bytes": 45000000000, "timestamp": "..."}                           │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

Phase 2: File Landing & Event Generation

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ 2.1 GCS OBJECT CREATION EVENTS                                               │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  Step 2.1.1: File lands in staging bucket                                       │
│  ├── Path: gs://staging/raw/2026/07/09/gov_001/pdf/notice_1234.pdf            │
│  ├── Metadata:                                                                 │
│  │   ├── Content-Type: application/pdf (auto-detected by GCS)                   │
│  │   ├── Size: 2457600 bytes (2.4 MB)                                          │
│  │   ├── CRC32C: ABC123==                                                       │
│  │   ├── MD5: 5d41402abc4b2a76b9719d911017c592                                │
│  │   └── Custom metadata:                                                       │
│  │       ├── x-goog-meta-source: website_scraper                               │
│  │       ├── x-goog-meta-website-id: gov_001                                   │
│  │       └── x-goog-meta-scrape-timestamp: 2026-07-09T00:15:23Z                │
│  └── Storage class: STANDARD (immediate availability)                         │
│                                                                              │
│  Step 2.1.2: GCS Notification triggers Pub/Sub                                 │
│  ├── Notification configured on bucket:                                        │
│  │   ├── Event: OBJECT_FINALIZE (new object created)                           │
│  │   ├── Filter: prefix="raw/" (ignore processed/ files)                        │
│  │   └── Destination: projects/{project}/topics/file-events                     │
│  └── Pub/Sub message generated:                                                │
│      ├── messageId: "1234567890123456"                                         │
│      ├── publishTime: "2026-07-09T00:15:24.123Z"                                │
│      ├── attributes:                                                            │
│      │   ├── bucketId: "gov-docs-rag-staging"                                  │
│      │   ├── objectId: "raw/2026/07/09/gov_001/pdf/notice_1234.pdf"           │
│      │   ├── eventType: "OBJECT_FINALIZE"                                      │
│      │   └── payloadFormat: "JSON_API_V1"                                      │
│      └── data (base64):                                                         │
│          {"kind":"storage#object","id":"gov-docs-rag-staging/...","selfLink":  │
│           "...","name":"raw/2026/07/09/gov_001/pdf/notice_1234.pdf",           │
│           "bucket":"gov-docs-rag-staging","generation":"1234567890123456",      │
│           "metageneration":"1","contentType":"application/pdf","timeCreated":  │
│           "2026-07-09T00:15:24.123Z","updated":"2026-07-09T00:15:24.123Z",     │
│           "storageClass":"STANDARD","size":"2457600","md5Hash":"5d41402abc...", │
│           "crc32c":"ABC123==","etag":"Cj...","customMetadata":{...}}            │
│                                                                              │
│  Step 2.1.3: Pub/Sub subscription delivers to format-router Cloud Run          │
│  ├── Push subscription: file-processor-sub                                       │
│  ├── Endpoint: https://format-router-abc123-uc.a.run.app/                      │
│  ├── Authentication: OIDC token (format-router SA)                              │
│  ├── Retry: immediate, then 10s, 100s, 1000s, 10000s (exponential backoff)    │
│  └── Dead letter: After 5 attempts, move to file-events-dlq topic               │
│                                                                              │
│  Step 2.1.4: Message ack deadline management                                   │
│  ├── Cloud Run receives HTTP POST with Pub/Sub message envelope                │
│  ├── Has 10 minutes (600s) to process and return HTTP 200                        │
│  ├── If processing takes longer: send ack deadline extension request            │
│  └── If crash: message redelivered to another instance                          │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

Phase 3: Format Detection & Routing

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ 3.1 FORMAT ROUTER (Cloud Run Service: format-router)                           │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  Step 3.1.1: Receive Pub/Sub push message                                      │
│  ├── Decode base64 data from message.data                                      │
│  ├── Parse JSON to extract: bucket, name, contentType, size, metadata         │
│  └── Log: "Received: raw/2026/07/09/gov_001/pdf/notice_1234.pdf (2.4MB)"       │
│                                                                              │
│  Step 3.1.2: Extract metadata from file path                                   │
│  ├── Parse object path: raw/2026/07/09/gov_001/pdf/notice_1234.pdf              │
│  ├── Extract components:                                                       │
│  │   ├── date: 2026-07-09                                                      │
│  │   ├── website_id: gov_001                                                   │
│  │   ├── type_folder: pdf                                                      │
│  │   └── filename: notice_1234.pdf                                              │
│  └── Extract from GCS custom metadata: source, scrape-timestamp               │
│                                                                              │
│  Step 3.1.3: Download file header for magic bytes detection                    │
│  ├── Read first 8KB: blob.download_as_bytes(start=0, end=8192)                  │
│  ├── Magic bytes detection table:                                              │
│  │   ├── b'\x89PNG' → image/png                                                │
│  │   ├── b'\xff\xd8\xff' → image/jpeg                                          │
│  │   ├── b'%PDF' → application/pdf                                              │
│  │   ├── b'PK\x03\x04' → application/zip (needs further inspection)             │
│  │   ├── b'<?xml' → application/xml                                            │
│  │   └── b'\xd0\xcf\x11\xe0' → application/msword (old .doc)                    │
│  └── If magic bytes inconclusive: fallback to python-magic library              │
│                                                                              │
│  Step 3.1.4: Deep inspection for ZIP-based formats (docx, xlsx, pptx)          │
│  ├── If header starts with PK: open as zip, inspect internal files               │
│  ├── docx: contains word/document.xml                                          │
│  ├── xlsx: contains xl/workbook.xml                                            │
│  ├── pptx: contains ppt/presentation.xml                                        │
│  └── Fallback: UnstructuredFileLoader (universal)                              │
│                                                                              │
│  Step 3.1.5: Determine processing strategy                                       │
│  ├── If mime_type in {image/*, application/pdf, application/msword,            │
│  │   application/vnd.openxmlformats-officedocument.wordprocessingml.document,   │
│  │   application/vnd.openxmlformats-officedocument.spreadsheetml.sheet}:       │
│  │   └── Route to: content-extractor (OCR-capable)                             │
│  ├── If mime_type in {text/plain, text/csv, application/json}:                   │
│  │   └── Route to: content-extractor (text-only, fast path)                     │
│  └── If mime_type unknown:                                                       │
│      └── Route to: content-extractor with UnstructuredFileLoader fallback     │
│                                                                              │
│  Step 3.1.6: Enrich message with routing metadata                                │
│  ├── Add: detected_mime_type, expected_format, processing_strategy              │
│  ├── Add: priority (1=urgent, 2=normal, 3=batch)                                 │
│  │   └── Priority determined by: file size (small=fast), source (datacenter=urgent)│
│  └── Add: routing_timestamp                                                     │
│                                                                              │
│  Step 3.1.7: Publish to appropriate processor topic                             │
│  ├── If image or scanned PDF: publish to topic: image-processor                  │
│  ├── If native PDF: publish to topic: pdf-processor                              │
│  ├── If office doc: publish to topic: doc-processor                              │
│  ├── If spreadsheet: publish to topic: excel-processor                           │
│  └── If text: publish to topic: text-processor                                    │
│                                                                              │
│  Step 3.1.8: Log to BigQuery audit table                                          │
│  ├── Insert row into gov_docs_audit.processing_log:                              │
│  │   ├── event_id: UUID generated                                                │
│  │   ├── timestamp: CURRENT_TIMESTAMP()                                           │
│  │   ├── file_id: gs://bucket/path                                                │
│  │   ├── source: website_scraper or datacenter                                     │
│  │   ├── website_id: gov_001                                                      │
│  │   ├── file_type: application/pdf                                               │
│  │   ├── file_size: 2457600                                                       │
│  │   ├── detected_mime: application/pdf                                           │
│  │   ├── status: ROUTED                                                           │
│  │   └── processing_start: CURRENT_TIMESTAMP()                                     │
│  └── Return HTTP 200 to Pub/Sub (ack message)                                     │
│                                                                              │
│  Step 3.1.9: Error handling                                                       │
│  ├── If magic bytes detection fails: log warning, route to universal processor    │
│  ├── If GCS read fails: raise exception, Pub/Sub retries (max 5)               │
│  └── If BigQuery insert fails: log to Cloud Logging, continue (non-blocking)     │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

Phase 4: Content Extraction (The Heavy Lifting)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ 4.1 CONTENT EXTRACTOR (Cloud Run Service: content-extractor)                   │
│     Resources: 4 CPU, 16Gi RAM, timeout: 1800s, max instances: 500              │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  Step 4.1.1: Receive message from Pub/Sub (via push subscription)                │
│  ├── Decode message.data (base64 → JSON)                                         │
│  ├── Extract: bucket, name, detected_mime_type, website_id, date, priority       │
│  └── Log: "Processing: notice_1234.pdf (application/pdf, gov_001)"              │
│                                                                              │
│  Step 4.1.2: Download full file to temporary storage                             │
│  ├── Create temp file: tempfile.NamedTemporaryFile(suffix='.pdf', delete=False)  │
│  ├── Download: blob.download_to_file(tmp_file)                                   │
│  ├── Flush and close: tmp_file.flush()                                           │
│  ├── Record local path: /tmp/tmpabc123.pdf                                       │
│  └── Verify: os.path.getsize(local_path) == expected_size (corruption check)     │
│                                                                              │
│  Step 4.1.3: Select extraction strategy based on detected format                 │
│                                                                              │
│  ┌─────────────────────────────────────────────────────────────────────────┐  │
│  │  CASE A: IMAGE (jpg, jpeg, png, tiff, bmp, gif)                          │  │
│  │  ├── Strategy: OCR with layout preservation                              │  │
│  │  ├── Primary: UnstructuredImageLoader(strategy="hi_res")                 │  │
│  │  │   ├── Uses: PIL → pytesseract (Tesseract OCR)                         │  │
│  │  │   ├── Tesseract config:                                               │  │
│  │  │   │   ├── lang = "eng+hin+mar+tel" (multi-language)                   │  │
│  │  │   │   ├── psm = 6 (assume uniform block of text)                      │  │
│  │  │   │   └── oem = 3 (LSTM neural net mode)                              │  │
│  │  │   ├── Extracts: text blocks with bounding boxes                       │  │
│  │  │   └── Metadata: category (Title, NarrativeText, etc.), coordinates    │  │
│  │  ├── Fallback: Google Vision API (if Tesseract fails or confidence < 0.5) │  │
│  │  │   ├── document_text_detection (dense text)                            │  │
│  │  │   ├── language_hints: ["en", "hi", "mr", "te"]                        │  │
│  │  │   └── Returns: full_text_annotation with page → block → paragraph → word│  │
│  │  └── Final fallback: UnstructuredFileLoader (last resort)                 │  │
│  └─────────────────────────────────────────────────────────────────────────┘  │
│                                                                              │
│  ┌─────────────────────────────────────────────────────────────────────────┐  │
│  │  CASE B: PDF (application/pdf)                                           │  │
│  │  ├── Step 1: Check if native text exists                                 │  │
│  │  │   ├── Use: PyPDF2.PdfReader(local_path)                                │  │
│  │  │   ├── Iterate pages: for page in reader.pages:                         │  │
│  │  │   ├── Extract: page_text = page.extract_text()                         │  │
│  │  │   └── Aggregate: native_text += page_text + "\n\n"                     │  │
│  │  │                                                                        │  │
│  │  ├── Step 2: Determine if scanned or native                                │  │
│  │  │   ├── If len(native_text.strip()) > 100: NATIVE PDF                    │  │
│  │  │   │   └── Use: UnstructuredPDFLoader(mode="elements")                   │  │
│  │  │   │       ├── Fast path, no OCR needed                                 │  │
│  │  │   │       └── Extracts: headers, paragraphs, tables, lists              │  │
│  │  │   └── Else: SCANNED PDF                                                │  │
│  │  │       └── Use: UnstructuredPDFLoader(mode="elements", strategy="hi_res") │  │
│  │  │           ├── Converts PDF to images (pdf2image, dpi=300)               │  │
│  │  │           ├── OCR each image (Tesseract)                                │  │
│  │  │           └── Extracts: text with layout, tables as HTML                │  │
│  │  │                                                                        │  │
│  │  ├── Step 3: Extract tables separately (if needed)                         │  │
│  │  │   └── Use: pdfplumber.open(local_path) → page.extract_tables()          │  │
│  │  │                                                                        │  │
│  │  └── Step 4: Extract embedded images (optional)                              │  │
│  │      └── Use: pypdf → page['/Resources']['/XObject'] → filter /Image       │  │
│  └─────────────────────────────────────────────────────────────────────────┘  │
│                                                                              │
│  ┌─────────────────────────────────────────────────────────────────────────┐  │
│  │  CASE C: WORD DOCUMENT (docx, doc)                                       │  │
│  │  ├── docx: UnstructuredWordDocumentLoader(mode="elements")               │  │
│  │  │   ├── Uses: python-docx → iterates paragraphs, tables, headers        │  │
│  │  │   ├── Extracts: Heading 1, Heading 2, NarrativeText, Table, ListItem    │  │
│  │  │   └── Preserves: document hierarchy (parent-child relationships)         │  │
│  │  ├── doc (legacy): UnstructuredWordDocumentLoader (uses antiword)        │  │
│  │  │   └── If antiword fails: libreoffice --headless --convert-to txt         │  │
│  │  └── Fallback: UnstructuredFileLoader                                      │  │
│  └─────────────────────────────────────────────────────────────────────────┘  │
│                                                                              │
│  ┌─────────────────────────────────────────────────────────────────────────┐  │
│  │  CASE D: EXCEL (xlsx, xls, csv)                                          │  │
│  │  ├── xlsx: UnstructuredExcelLoader(mode="elements")                        │  │
│  │  │   ├── Uses: pandas + openpyxl → reads each sheet                        │  │
│  │  │   ├── Extracts: each sheet as separate document with metadata           │  │
│  │  │   │   ├── page_content: "Sheet: Sales | Col1 | Col2 | ... | Row1 | ..." │  │
│  │  │   │   └── metadata: sheet_name, row_count, column_count                  │  │
│  │  │   └── Preserves: cell values, formulas (as values), merged cells         │  │
│  │  ├── xls (legacy): UnstructuredExcelLoader (uses xlrd)                    │  │
│  │  └── csv: CSVLoader(encoding="utf-8", csv_args={"delimiter": ","})        │  │
│  │      └── Each row becomes: "col1: val1 | col2: val2 | ..."                 │  │
│  └─────────────────────────────────────────────────────────────────────────┘  │
│                                                                              │
│  ┌─────────────────────────────────────────────────────────────────────────┐  │
│  │  CASE E: TEXT (txt, json, xml, html, md)                                 │  │
│  │  ├── txt: TextLoader(encoding="utf-8")                                    │  │
│  │  ├── json: JSONLoader(jq_schema=".", text_content=False)                  │  │
│  │  ├── html: BSHTMLLoader(open_encoding="utf-8")                            │  │
│  │  ├── md: UnstructuredMarkdownLoader(mode="elements")                       │  │
│  │  └── xml: UnstructuredXMLLoader()                                          │  │
│  └─────────────────────────────────────────────────────────────────────────┘  │
│                                                                              │
│  Step 4.1.4: Post-extraction processing                                          │
│  ├── Clean text: strip whitespace, normalize newlines                          │
│  ├── Remove artifacts: page numbers, headers, footers (regex)                   │
│  ├── Detect language: langdetect.detect(text_sample[:500])                     │
│  │   ├── Returns: en, hi, mr, te, ta, bn, gu, kn, ml, pa, ur, etc.             │
│  │   └── Map to: english, hindi, marathi, telugu, etc.                         │
│  └── Detect handwriting: (if image or scanned PDF)                               │
│      ├── Use Google Vision API document_text_detection                           │
│      ├── Check: block.confidence < 0.7 for >30% of blocks                      │
│      └── Result: has_handwriting = True/False, ocr_confidence = avg score       │
│                                                                              │
│  Step 4.1.5: Quality gate                                                        │
│  ├── Check: len(text) > 100 characters (meaningful content)                     │
│  ├── Check: ocr_confidence > 0.5 (minimum viable)                               │
│  ├── Check: language in supported list (en, hi, mr, te, ta, bn, gu, kn, ml, pa, ur)│
│  ├── If ANY check fails:                                                        │
│  │   ├── Log: gov_docs_audit.processing_log with status=QUALITY_FAILED           │
│  │   ├── Publish to: quality-alerts topic                                      │
│  │   ├── If ocr_confidence < 0.3: publish to handwriting-review topic             │
│  │   └── Skip embedding (don't store bad data)                                  │
│  └── If ALL checks pass: proceed to chunking                                     │
│                                                                              │
│  Step 4.1.6: Chunking with RecursiveCharacterTextSplitter                        │
│  ├── Config: chunk_size=1000, chunk_overlap=200, separators=["\n\n", "\n", " "] │
│  ├── Split documents: splitter.split_documents(documents)                       │
│  ├── Per-chunk metadata enrichment:                                              │
│  │   ├── chunk_index: sequential number (0, 1, 2, ...)                           │
│  │   ├── total_chunks: total count                                                │
│  │   ├── source_url: gs://bucket/path                                             │
│  │   ├── file_name: notice_1234.pdf                                                │
│  │   ├── file_type: application/pdf                                                 │
│  │   ├── website_id: gov_001                                                        │
│  │   ├── upload_date: 2026-07-09                                                   │
│  │   ├── detected_language: hindi                                                   │
│  │   ├── has_handwriting: False                                                     │
│  │   ├── ocr_confidence: 0.92                                                      │
│  │   ├── extraction_method: unstructured_pdf_loader                                │
│  │   └── partition_key: gov_001_2026-07-09                                         │
│  └── Result: List[Document] with enriched metadata                                 │
│                                                                              │
│  Step 4.1.7: Store processed text for audit                                        │
│  ├── Upload to: gs://processed/extracted/2026/07/09/notice_1234.json             │
│  ├── Content:                                                                     │
│  │   ├── original_file: gs://staging/raw/...                                       │
│  │   ├── extraction_timestamp: "2026-07-09T00:45:12Z"                              │
│  │   ├── chunk_count: 15                                                          │
│  │   ├── chunks: [{index, text_preview (first 500 chars), metadata}]             │
│  │   └── full_text_hash: SHA256 of complete text (for dedup)                       │
│  └── TTL: 30 days (then auto-delete or move to Coldline)                          │
│                                                                              │
│  Step 4.1.8: Publish chunks to embedding queue                                     │
│  ├── Serialize chunks: chunk.page_content, chunk.metadata (JSON)                   │
│  ├── Publish to: chunks-ready topic (Pub/Sub)                                      │
│  ├── Batch: 100 chunks per message (reduce Pub/Sub overhead)                      │
│  └── Message: {"chunks": [...], "source_file": "...", "total": 15}                  │
│                                                                              │
│  Step 4.1.9: Cleanup                                                              │
│  ├── Delete temp file: os.unlink(local_path)                                      │
│  ├── Close any open file handles                                                  │
│  └── Return HTTP 200 to Pub/Sub (ack message)                                     │
│                                                                              │
│  Step 4.1.10: Error handling                                                       │
│  ├── If extraction fails: log exception, publish to dlq, retry count + 1            │
│  ├── If retry count >= 5: dead letter, alert via Slack                            │
│  └── If memory error: log, don't retry (needs investigation)                         │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

Phase 5: Deduplication (Before Embedding)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ 5.1 DEDUPLICATION SERVICE (Integrated in content-extractor or separate)        │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  Step 5.1.1: Calculate content hash for deduplication check                      │
│  ├── Normalize text: lowercase, strip whitespace, remove extra spaces            │
│  ├── Generate SHA-256: hashlib.sha256(normalized.encode()).hexdigest()           │
│  └── This is the "exact match" fingerprint                                        │
│                                                                              │
│  Step 5.1.2: Check Redis for exact duplicate                                      │
│  ├── Key: content_hash:{sha256_hash}                                              │
│  ├── TTL: 30 days (documents change over time)                                    │
│  ├── If exists:                                                                  │
│  │   ├── Get original_doc_id from Redis                                           │
│  │   ├── Log: gov_docs_audit.processing_log with status=DUPLICATE_SKIPPED         │
│  │   ├── Increment counter: dedup_savings_total (Redis)                          │
│  │   └── Skip embedding entirely (save $0.0001 per chunk)                        │
│  └── If not exists: proceed                                                       │
│                                                                              │
│  Step 5.1.3: Check for near-duplicate (optional, slower)                         │
│  ├── Generate MinHash signature (128 permutations)                                │
│  ├── Query Redis or local LSH index for similar signatures                         │
│  ├── Threshold: Jaccard similarity > 0.9 (90% same content)                       │
│  ├── If near-duplicate found:                                                     │
│  │   ├── Log with status=NEAR_DUPLICATE_SKIPPED                                    │
│  │   └── Skip embedding                                                           │
│  └── If unique: proceed to embedding                                               │
│                                                                              │
│  Step 5.1.4: Store hash for future deduplication                                   │
│  ├── Redis SETEX content_hash:{hash} 2592000 {doc_id} (30 days)                   │
│  └── Also store in BigQuery for long-term analytics: gov_docs_audit.dedup_log      │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

Phase 6: Embedding & Milvus Upsert

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ 6.1 EMBEDDING SERVICE (Cloud Run Service: embedder or batch job)                │
│     Resources: 2 CPU, 4Gi RAM, timeout: 600s, max instances: 100                │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  Step 6.1.1: Receive chunks from Pub/Sub (chunks-ready topic)                   │
│  ├── Decode message: chunks (list of {text, metadata})                           │
│  ├── Validate: 1-100 chunks per message (batch size)                           │
│  └── Log: "Embedding batch: 45 chunks from notice_1234.pdf"                     │
│                                                                              │
│  Step 6.1.2: Generate embeddings                                                 │
│  ├── Model: text-embedding-3-large (OpenAI) or text-embedding-005 (Vertex AI)  │
│  ├── Dimensions: 3072 (for OpenAI) or 768 (for Vertex)                           │
│  ├── Batch API: embedder.embed_documents([chunk.text for chunk in chunks])        │
│  │   ├── Input: list of strings (max 2048 tokens each, truncated if longer)       │
│  │   ├── Output: list of float vectors (3072 dims each)                           │
│  │   └── Latency: ~500ms for 100 chunks                                            │
│  ├── Cost: ~$0.13 per 1M tokens (OpenAI) or ~$0.10 per 1M tokens (Vertex)        │
│  └── Fallback: if API fails, retry 3x with exponential backoff                     │
│                                                                              │
│  Step 6.1.3: Prepare Milvus entities                                               │
│  ├── For each chunk + embedding pair:                                              │
│  │   ├── id: auto-generated (Milvus auto-id) or UUID                              │
│  │   ├── vector: embedding (list of 3072 floats)                                 │
│  │   ├── text: chunk.page_content (truncated to 65535 chars)                       │
│  │   ├── source_url: chunk.metadata["source_url"]                                  │
│  │   ├── file_name: chunk.metadata["file_name"]                                    │
│  │   ├── file_type: chunk.metadata["file_type"]                                     │
│  │   ├── website_id: chunk.metadata["website_id"]                                  │
│  │   ├── upload_date: chunk.metadata["upload_date"]                                │
│  │   ├── chunk_index: chunk.metadata["chunk_index"]                                │
│  │   ├── total_chunks: chunk.metadata["total_chunks"]                              │
│  │   ├── ocr_confidence: chunk.metadata["ocr_confidence"]                          │
│  │   ├── detected_language: chunk.metadata["detected_language"]                  │
│  │   ├── has_handwriting: chunk.metadata["has_handwriting"]                        │
│  │   └── partition_key: chunk.metadata["partition_key"]                              │
│  └── Validate: all fields within Milvus type limits                                │
│                                                                              │
│  Step 6.1.4: Upsert to Milvus (batch)                                              │
│  ├── Collection: government_docs                                                    │
│  ├── Partition: p_{upload_date} (e.g., p_2026_07_09)                                │
│  │   ├── If partition doesn't exist: create it (Milvus auto-create or manual)     │
│  │   └── Partitions enable: fast TTL (drop old partitions), query isolation          │
│  ├── Insert: collection.insert(entities)                                            │
│  │   ├── Batch size: 100-500 entities per call (optimal for Milvus)                │
│  │   ├── Flush: collection.flush() after insert (ensure persistence)                │
│  │   └── Index: auto-build or manual (HNSW index updates)                           │
│  └── Error handling:                                                                │
│      ├── Milvus timeout: retry with smaller batch                                  │
│      ├── Milvus unavailable: queue in Redis, retry later                            │
│      └── Duplicate ID: update instead of insert (upsert semantics)                 │
│                                                                              │
│  Step 6.1.5: Verify insertion                                                      │
│  ├── Query: collection.query(expr=f"file_name == '{filename}'", output_fields=["id"])│
│  ├── Count: should equal total_chunks                                               │
│  └── If mismatch: log error, trigger re-index for this file                        │
│                                                                              │
│  Step 6.1.6: Publish completion                                                     │
│  ├── Publish to: processing-complete topic                                           │
│  ├── Message: {"file": "notice_1234.pdf", "chunks_embedded": 15,                    │
│  │   "milvus_partition": "p_2026_07_09", "timestamp": "..."}                         │
│  └── Log to BigQuery: gov_docs_audit.processing_log with status=SUCCESS             │
│                                                                              │
│  Step 6.1.7: Update Redis cache for query optimization                              │
│  ├── Set: last_processed:{website_id} = timestamp (for health checks)                │
│  ├── Increment: daily_processed_count (for dashboards)                              │
│  └── Expire: 86400 seconds (1 day)                                                 │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

Phase 7: RAG Query Flow (User Request)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ 7.1 USER QUERY RECEIVED                                                        │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  Step 7.1.1: API Gateway receives request                                        │
│  ├── Endpoint: POST /query (HTTPS, Cloud Load Balancer)                          │
│  ├── Headers:                                                                    │
│  │   ├── Authorization: Bearer {JWT_token} (Firebase Auth or IAP)               │
│  │   ├── Content-Type: application/json                                           │
│  │   └── X-Request-ID: {uuid} (for tracing)                                        │
│  ├── Body:                                                                         │
│  │   {                                                                             │
│  │     "question": "What are the latest GST amendments for small businesses?",   │
│  │     "session_id": "sess_abc123",                                               │
│  │     "language": "english",  // or "auto", "hindi", "marathi", "telugu"          │
│  │     "filters": {                                                                │
│  │       "date_from": "2026-01-01",                                               │
│  │       "date_to": "2026-07-09",                                                  │
│  │       "website_id": null,  // or specific like "gov_001"                        │
│  │       "file_type": null,     // or "pdf", "doc", etc.                           │
│  │       "today_only": false,                                                      │
│  │       "exclude_handwriting": true                                              │
│  │     },                                                                          │
│  │     "top_k": 5,  // number of chunks to retrieve                                │
│  │     "stream": false  // or true for SSE streaming                              │
│  │   }                                                                             │
│  └── Validate: question length > 0, language in supported list, top_k <= 20        │
│                                                                              │
│  Step 7.1.2: Authenticate & authorize user                                         │
│  ├── Verify JWT token (Firebase Auth or Cloud IAP)                                 │
│  ├── Extract: user_id, user_email, user_role (admin/viewer/operator)              │
│  ├── Check rate limit: Redis rate_limiter:{user_id}:3600 < 100 (100 req/hour)      │
│  │   └── If exceeded: return 429 Too Many Requests with Retry-After header         │
│  └── Log: gov_docs_audit.access_log with action=QUERY, access_granted=true         │
│                                                                              │
│  Step 7.1.3: Check semantic cache (Redis)                                         │
│  ├── Generate query embedding: embedder.embed_query(question)                       │
│  ├── Cache key: semantic_cache:{sha256_of_embedding}                              │
│  ├── Check Redis: GET cache_key                                                   │
│  ├── If cache hit:                                                                 │
│  │   ├── Return cached response (latency: ~50ms)                                   │
│  │   ├── Increment: cache_hit_count (Redis)                                       │
│  │   └── Log: cache_hit=true, source=semantic_cache                                │
│  └── If cache miss: proceed to retrieval                                           │
│                                                                              │
│  Step 7.1.4: Retrieve session context (Redis)                                      │
│  ├── Key: session:{session_id}:messages                                           │
│  ├── Get last 10 messages: LRANGE session:{session_id}:messages 0 9              │
│  ├── Filter relevant: compare each message embedding to query embedding             │
│  │   └── Cosine similarity > 0.8: include in context                               │
│  └── Format: "Previous context: User asked about {topic}, you answered {answer}"  │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│ 7.2 LANGGRAPH WORKFLOW (Advanced RAG)                                          │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  NODE 1: RETRIEVE                                                                │
│  ├── Build Milvus filter expression from user filters:                           │
│  │   ├── If language != "auto": add detected_language == "{language}"             │
│  │   ├── If date_from/date_to: add upload_date >= "{date_from}" && upload_date <= "{date_to}"│
│  │   ├── If website_id: add website_id == "{website_id}"                           │
│  │   ├── If file_type: add file_type == "{file_type}"                              │
│  │   ├── If today_only: add upload_date == "2026-07-09"                           │
│  │   └── If exclude_handwriting: add has_handwriting == false                      │
│  ├── Execute vector search:                                                      │
│  │   ├── collection.search(vectors=[query_embedding], limit=top_k, expr=filter)   │
│  │   ├── Metric: COSINE (higher = more similar)                                    │
│  │   ├── Returns: List[Hit] with id, distance, entity fields                       │
│  │   └── Convert to Document objects                                               │
│  └── Output: state["documents"] = [doc1, doc2, ...] (up to top_k docs)            │
│                                                                              │
│  NODE 2: GRADE DOCUMENTS                                                         │
│  ├── For each retrieved document:                                                │
│  │   ├── Prompt LLM: "Is this document relevant to: {question}?"                    │
│  │   │   ├── Document: {doc.page_content[:500]}                                    │
│  │   │   └── Answer YES or NO only                                               │
│  │   ├── If YES: add to filtered_documents                                         │
│  │   └── If NO: skip (irrelevant)                                                  │
│  ├── Count filtered: len(filtered_documents)                                       │
│  ├── If < 3 relevant: set state["needs_web_search"] = True                         │
│  └── Output: state["filtered_documents"], state["needs_web_search"]                │
│                                                                              │
│  NODE 3: REWRITE QUERY (conditional, if needs_web_search=True)                     │
│  ├── Prompt LLM: "Rewrite this query to be more specific for document search:"      │
│  │   ├── Original: {question}                                                     │
│  │   └── Output: {rewritten_query}                                                │
│  └── Loop back to NODE 1 with rewritten query (max 3 iterations)                   │
│                                                                              │
│  NODE 4: WEB SEARCH FALLBACK (conditional, if needs_web_search=True after rewrite)   │
│  ├── Use: DuckDuckGoSearchRun or Google Custom Search API                           │
│  ├── Search: {question}                                                           │
│  ├── Extract text from top 3 results                                               │
│  └── Add as Document with metadata={"source": "web_search", "url": "..."}          │
│                                                                              │
│  NODE 5: GENERATE ANSWER                                                         │
│  ├── Build context string:                                                         │
│  │   ├── For each filtered document:                                               │
│  │   │   ├── "[{i+1}] {doc.metadata['file_name']} ({doc.metadata['upload_date']}):│
│  │   │   │    {doc.page_content}"                                                  │
│  │   │   └── Truncate to max 1000 chars per document (fit in context window)        │
│  │   └── Join with "\n\n---\n\n"                                                  │
│  ├── Build prompt:                                                                 │
│  │   ├── System: "You are a helpful government document assistant. Answer based    │
│  │   │   ONLY on the provided documents. Cite sources with [1], [2], etc.          │
│  │   │   If you don't know, say 'I don't have that information.'                   │
│  │   │   Answer in the same language as the question."                             │
│  │   ├── Context: {context_string}                                                 │
│  │   ├── Question: {question}                                                     │
│  │   └── Session context: {previous_conversation} (if any)                         │
│  ├── Call LLM: llm.invoke(prompt)                                                  │
│  │   ├── Model selection:                                                          │
│  │   │   ├── Simple query: gemini-1.5-flash ($0.0001/1K tokens)                    │
│  │   │   └── Complex query: gpt-4o ($0.005/1K tokens)                               │
│  │   ├── Temperature: 0.3 (factual, not creative)                                  │
│  │   ├── Max tokens: 2048                                                          │
│  │   └── Latency: 1-3 seconds                                                      │
│  └── Output: state["generation"] = answer_text                                     │
│                                                                              │
│  NODE 6: HALLUCINATION CHECK (optional)                                            │
│  ├── Prompt: "Does this answer contain information NOT in the documents?"          │
│  │   ├── Documents: {filtered_documents[0].page_content[:500]}                    │
│  │   ├── Answer: {generation}                                                     │
│  │   └── Say YES if hallucinated, NO if grounded.                                  │
│  ├── If YES and iterations < max: loop back to rewrite                             │
│  └── If NO or max iterations: proceed to output                                      │
│                                                                              │
│  FINAL OUTPUT:                                                                   │
│  ├── answer: generated text                                                       │
│  ├── sources: list of cited documents with metadata                                 │
│  ├── confidence: average of document relevance scores                               │
│  └── trace: full LangGraph execution path (for debugging)                           │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

Phase 8: Response Delivery & Caching

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ 8.1 RESPONSE FORMATTING & DELIVERY                                             │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  Step 8.1.1: Format response JSON                                                │
│  ├── {                                                                             │
│  │   "answer": "Based on [1] and [3], the latest GST amendments for small         │
│  │     businesses include: ...",                                                    │
│  │   "sources": [                                                                   │
│  │     {                                                                            │
│  │       "citation": "[1]",                                                         │
│  │       "file_name": "gst_circular_2026_45.pdf",                                  │
│  │       "website_id": "gov_001",                                                   │
│  │       "upload_date": "2026-07-05",                                               │
│  │       "source_url": "gs://staging/raw/2026/07/05/gov_001/pdf/gst_circular_...",
│  │       "page_number": 3,                                                          │
│  │       "confidence": 0.95                                                         │
│  │     },                                                                           │
│  │     { ... }                                                                      │
│  │   ],                                                                             │
│  │   "metadata": {                                                                  │
│  │     "model_used": "gpt-4o",                                                        │
│  │     "latency_ms": 2345,                                                            │
│  │     "total_tokens": 3420,                                                          │
│  │     "cost_usd": 0.0042,                                                           │
│  │     "cache_hit": false,                                                            │
│  │     "iterations": 1,                                                               │
│  │     "web_search_used": false                                                        │
│  │   },                                                                               │
│  │   "session_id": "sess_abc123"                                                       │
│  │ }                                                                                  │
│                                                                              │
│  Step 8.1.2: Store in semantic cache (Redis)                                       │
│  ├── If cache_hit was false:                                                        │
│  │   ├── Key: semantic_cache:{sha256_of_query_embedding}                              │
│  │   ├── Value: {answer, sources, metadata} (JSON, compressed)                        │
│  │   ├── TTL: 86400 seconds (24 hours)                                               │
│  │   └── Also store query_embedding for vector search cache                           │
│  └── If cache_hit was true: skip (already cached)                                    │
│                                                                              │
│  Step 8.1.3: Store in session memory (Redis)                                       │
│  ├── Key: session:{session_id}:messages (list)                                     │
│  ├── LPUSH: {"role": "user", "content": question, "embedding": query_embedding}   │
│  ├── LPUSH: {"role": "assistant", "content": answer, "embedding": answer_embedding}│
│  ├── LTRIM: keep only last 20 messages (prevent unbounded growth)                   │
│  └── EXPIRE: 1800 seconds (30 min inactivity)                                       │
│                                                                              │
│  Step 8.1.4: Log to BigQuery                                                       │
│  ├── Table: gov_docs_audit.query_log                                                │
│  ├── Row:                                                                           │
│  │   ├── query_id: {uuid}                                                            │
│  │   ├── timestamp: CURRENT_TIMESTAMP()                                                │
│  │   ├── user_id: {from JWT}                                                         │
│  │   ├── session_id: {session_id}                                                    │
│  │   ├── query_text: {question} (hashed for privacy)                                 │
│  │   ├── answer_summary: {first 200 chars of answer}                                 │
│  │   ├── sources_count: {len(sources)}                                               │
│  │   ├── model_used: {model}                                                         │
│  │   ├── latency_ms: {measured}                                                       │
│  │   ├── tokens_input: {count}                                                       │
│  │   ├── tokens_output: {count}                                                      │
│  │   ├── cost_usd: {calculated}                                                       │
│  │   ├── cache_hit: {boolean}                                                         │
│  │   └── user_feedback: null (to be filled later)                                     │
│                                                                              │
│  Step 8.1.5: Return HTTP response                                                  │
│  ├── Status: 200 OK                                                                  │
│  ├── Headers:                                                                        │
│  │   ├── Content-Type: application/json                                               │
│  │   ├── X-Request-ID: {uuid}                                                        │
│  │   └── X-Cache-Status: MISS (or HIT)                                               │
│  └── Body: {answer, sources, metadata} as formatted above                           │
│                                                                              │
│  Step 8.1.6: LangSmith trace finalization                                          │
│  ├── End trace with:                                                                 │
│  │   ├── run_id: {trace_id}                                                          │
│  │   ├── output: {answer}                                                            │
│  │   ├── metrics: {latency, tokens, cost}                                            │
│  │   └── feedback: null (awaiting user)                                               │
│  └── Trace visible in LangSmith dashboard with full node execution graph             │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

Phase 9: Background Operations

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ 9.1 DAILY BATCH ORCHESTRATION (Cloud Composer / Airflow)                        │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  DAG: daily_gov_document_processing                                               │
│  Schedule: 0 0 * * * (midnight IST)                                               │
│                                                                              │
│  Task 1: wait_for_datacenter_sync                                                  │
│  ├── Sensor: GCSObjectExistenceSensor                                               │
│  ├── Bucket: gov-docs-rag-staging                                                 │
│  ├── Object: datacenter/{{ ds }}/_TRANSFER_COMPLETE                               │
│  ├── Timeout: 3600 seconds (1 hour)                                                │
│  └── Poke interval: 60 seconds                                                     │
│                                                                              │
│  Task 2: scrape_websites (parallel, 9 batches)                                     │
│  ├── CloudRunExecuteJobOperator (9 tasks, one per batch)                           │
│  ├── Job: website-scraper                                                          │
│  ├── Overrides: batch_id=0..8, batch_size=50, date={{ ds }}                       │
│  └── Wait for completion: all 9 tasks                                              │
│                                                                              │
│  Task 3: trigger_format_routing                                                    │
│  ├── PubSubPublishMessageOperator                                                  │
│  ├── Topic: file-events                                                             │
│  ├── Message: {"date": "{{ ds }}", "trigger": "composer", "batch_process": true}   │
│  └── This triggers bulk processing of all pending files                            │
│                                                                              │
│  Task 4: wait_for_processing_complete                                                │
│  ├── PythonSensor (custom)                                                         │
│  ├── Check: BigQuery for pending files count == 0                                   │
│  ├── Query: SELECT COUNT(*) FROM processing_log WHERE DATE(processing_start) = {{ ds }} │
│  │            AND status = 'PENDING'                                                 │
│  ├── Timeout: 28800 seconds (8 hours)                                               │
│  └── Poke interval: 300 seconds (5 minutes)                                        │
│                                                                              │
│  Task 5: quality_validation                                                        │
│  ├── PythonOperator                                                                  │
│  ├── Check 1: AVG(ocr_confidence) > 0.7                                              │
│  ├── Check 2: COUNTIF(has_handwriting)/COUNT(*) < 0.3                                │
│  ├── Check 3: error_rate < 0.05                                                      │
│  └── If any check fails: raise AirflowException, trigger alert                      │
│                                                                              │
│  Task 6: archive_raw_files                                                           │
│  ├── CloudRunExecuteJobOperator                                                      │
│  ├── Job: archive-service                                                            │
│  ├── Action: Move gs://staging/raw/{{ ds }}/ to gs://archive/raw/{{ ds }}/          │
│  └── Storage class: COLDLINE                                                         │
│                                                                              │
│  Task 7: generate_daily_report                                                       │
│  ├── PythonOperator                                                                   │
│  ├── Query BigQuery for summary statistics                                            │
│  ├── Send Slack report: #data-ops channel                                             │
│  └── Report includes: total files, success rate, avg cost, avg latency, issues       │
│                                                                              │
│  Task 8: update_embedding_baseline (weekly, on Sundays)                              │
│  ├── PythonOperator (branch: if ds == Sunday)                                        │
│  ├── Sample 1000 random vectors from Milvus                                            │
│  ├── Store as new baseline in Redis: embedding_baseline:{{ ds }}                     │
│  └── Compare against previous baseline for drift detection                            │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│ 9.2 REAL-TIME QUALITY MONITORING (Dataflow Streaming)                            │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  Pipeline: streaming_quality_checks                                                │
│  Runner: DataflowRunner (streaming mode)                                            │
│                                                                              │
│  Source: ReadFromPubSub(topic: file-events)                                          │
│  ├── Window: FixedWindows(60 seconds)                                                │
│  ├── Trigger: AfterWatermark(early=AfterProcessingTime(10s), late=AfterCount(1))     │
│  └── Output: PCollection of file events                                             │
│                                                                              │
│  Transform: DetectQualityIssues (ParDo)                                              │
│  ├── For each file event:                                                            │
│  │   ├── Download first page (for PDFs) or full image (for images)                   │
│  │   ├── Quick OCR: Vision API or Tesseract (fast mode)                              │
│  │   ├── Check: confidence score                                                     │
│  │   └── Emit: {file, issue, confidence, action} if issue detected                     │
│  └── Output: PCollection of quality alerts                                            │
│                                                                              │
│  Sink 1: WriteToPubSub(topic: quality-alerts)                                         │
│  ├── Immediate alert for ops team                                                     │
│  └── Message: {"file": "...", "issue": "LOW_OCR_CONFIDENCE", "confidence": 0.45}     │
│                                                                              │
│  Sink 2: WriteToBigQuery(table: gov_docs_audit.quality_metrics)                      │
│  ├── Schema: file, issue, confidence, action, timestamp, window_start                  │
│  └── For historical analysis and dashboards                                          │
│                                                                              │
│  Sink 3: WriteToPubSub(topic: handwriting-review) (conditional)                        │
│  ├── If issue == "HANDWRITING_DETECTED"                                               │
│  └── Route to manual review queue                                                     │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│ 9.3 COST MONITORING & ALERTING (Cloud Monitoring + BigQuery)                     │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  Metric 1: Daily LLM Spend                                                         │
│  ├── Source: LangSmith API + BigQuery query_log                                     │
│  ├── Query: SUM(cost_usd) FROM query_log WHERE DATE(timestamp) = CURRENT_DATE()     │
│  ├── Alert: IF daily_spend > 800 THEN Slack #alerts + email devops@                 │
│  └── Dashboard: Line chart, last 30 days                                            │
│                                                                              │
│  Metric 2: Embedding Cost                                                          │
│  ├── Source: BigQuery processing_log (count * $0.0001 per chunk)                     │
│  ├── Query: SUM(chunks_created) * 0.0001 FROM processing_log WHERE ...               │
│  ├── Alert: IF daily_embedding_cost > 500 THEN alert                                 │
│  └── Dashboard: Bar chart, by file type                                               │
│                                                                              │
│  Metric 3: Cost Per Document                                                       │
│  ├── Query: SUM(cost_usd) / COUNT(DISTINCT file_id) FROM processing_log               │
│  ├── Alert: IF cost_per_doc > $0.10 THEN investigate (possible waste)                │
│  └── Dashboard: Histogram, by source (website vs datacenter)                          │
│                                                                              │
│  Metric 4: Cache Hit Rate                                                          │
│  ├── Source: Redis INFO stats + query_log cache_hit field                             │
│  ├── Query: COUNTIF(cache_hit) / COUNT(*) FROM query_log WHERE DATE(timestamp) = ... │
│  ├── Alert: IF cache_hit_rate < 0.5 THEN optimize cache (check TTL, embedding drift)   │
│  └── Dashboard: Gauge, green if > 70%, yellow if 50-70%, red if < 50%                  │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

Phase 10: Disaster Recovery & Maintenance

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ 10.1 DISASTER RECOVERY PROCEDURES                                               │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  Scenario A: Milvus Primary Cluster Down                                         │
│  ├── Detection: Health check fails (HTTP 500 or timeout > 5s)                    │
│  ├── Failover:                                                                  │
│  │   ├── Update DNS/Load Balancer to point to DR cluster (asia-south1)            │
│  │   ├── Update Cloud Run env var: MILVUS_URI=dr-cluster.zillizcloud.com          │
│  │   └── Redeploy Cloud Run services (rolling update, zero downtime)              │
│  ├── Recovery:                                                                   │
│  │   ├── Fix primary cluster (Zilliz support ticket)                               │
│  │   ├── Sync data from DR to primary (Milvus backup/restore)                     │
│  │   └── Switch back to primary once healthy                                        │
│  └── RTO: 5 minutes, RPO: 1 hour (last backup)                                    │
│                                                                              │
│  Scenario B: Pub/Sub Backlog > 100K messages                                       │
│  ├── Detection: Cloud Monitoring alert (subscription/num_undelivered_messages)    │
│  ├── Response:                                                                    │
│  │   ├── Scale up Cloud Run: max instances from 500 to 1000                        │
│  │   ├── Add temporary Cloud Run job: burst-processor (1000 instances, 1 hour)       │
│  │   └── Monitor: backlog should decrease within 30 minutes                        │
│  └── If not resolved: page on-call engineer, investigate root cause (slow OCR? Milvus down?)│
│                                                                              │
│  Scenario C: OCR Quality Degradation (>20% files with confidence < 0.7)           │
│  ├── Detection: Dataflow streaming alert + daily quality check                      │
│  ├── Response:                                                                    │
│  │   ├── Switch OCR strategy: Tesseract → Google Vision API (higher accuracy)       │
│  │   ├── Increase image resolution: dpi=300 → dpi=600                               │
│  │   └── Flag affected files for reprocessing (add to retry queue)                  │
│  └── Root cause: Tesseract model drift, new document format, image corruption       │
│                                                                              │
│  Scenario D: Cost Spike (>150% of daily budget)                                   │
│  ├── Detection: Cost Guardian alert (real-time tracking)                             │
│  ├── Response:                                                                    │
│  │   ├── Immediate: Switch all queries to gemini-1.5-flash (cheapest model)         │
│  │   ├── Reduce cache TTL: 24h → 48h (more cache hits)                            │
│  │   └── Pause non-essential processing (defer batch jobs)                         │
│  └── Investigation: query logs for abuse, DDoS, or inefficient prompts               │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

Complete Data Flow Summary

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                    END-TO-END DATA FLOW VISUALIZATION                            │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  TIME: 00:00 IST                                                               │
│  ┌─────────┐                                                                   │
│  │ Scheduler│──► Cloud Run Job: scraper ──► 450 websites ──► GCS: raw/2026/07/09│
│  └─────────┘      (9 batches, 50 each)      (crawl + download)                │
│                                                                              │
│  TIME: 00:30 IST                                                               │
│  ┌─────────┐                                                                   │
│  │ Transfer│──► SFTP datacenter.gov.in ──► GCS: datacenter/2026/07/09         │
│  └─────────┘      (15,600 files, 45GB)                                        │
│                                                                              │
│  TIME: 00:31 IST (per file)                                                    │
│  GCS ──► Pub/Sub:file-events ──► Cloud Run:format-router ──► detect mime       │
│  │                                ──► route to topic ──► Pub/Sub:image-processor│
│  │                                                                               │
│  TIME: 00:32 IST (per file)                                                    │
│  Pub/Sub ──► Cloud Run:content-extractor ──► download to /tmp                   │
│  │                                          ──► magic bytes detection           │
│  │                                          ──► UnstructuredPDFLoader            │
│  │                                          ──► OCR (Tesseract/Vision API)        │
│  │                                          ──► text cleaning                    │
│  │                                          ──► language detection (langdetect)   │
│  │                                          ──► handwriting detection             │
│  │                                          ──► quality gate (>100 chars, >0.5 conf)│
│  │                                          ──► chunking (1000 chars, 200 overlap) │
│  │                                          ──► deduplication (Redis hash check)   │
│  │                                          ──► upload extracted text to GCS       │
│  │                                          ──► publish to Pub/Sub:chunks-ready      │
│  │                                                                               │
│  TIME: 00:33 IST (per batch of 100 chunks)                                     │
│  Pub/Sub ──► Cloud Run:embedder ──► OpenAI/Vertex embeddings (3072 dims)        │
│  │                                ──► Milvus upsert (partition p_2026_07_09)       │
│  │                                ──► verify insertion                             │
│  │                                ──► publish to Pub/Sub:processing-complete       │
│  │                                                                               │
│  TIME: 00:35 IST (per file)                                                    │
│  processing-complete ──► BigQuery: processing_log (status=SUCCESS)               │
│  │                                                                               │
│  TIME: 06:00 IST                                                               │
│  Cloud Composer ──► Airflow DAG: quality_validation ──► BigQuery checks          │
│  │                                          ──► if failed: Slack alert            │
│  │                                                                               │
│  TIME: 07:00 IST                                                               │
│  Cloud Composer ──► Airflow DAG: archive_raw_files ──► GCS lifecycle to Coldline │
│  │                                                                               │
│  TIME: 09:00 IST (user query)                                                  │
│  User ──► Cloud Load Balancer ──► Cloud Run:rag-api ──► auth + rate limit        │
│  │                                          ──► Redis: semantic cache check        │
│  │                                          ──► Redis: session context           │
│  │                                          ──► Milvus: vector search (k=10)       │
│  │                                          ──► LangGraph: grade docs             │
│  │                                          ──► LangGraph: generate answer        │
│  │                                          ──► LangGraph: hallucination check     │
│  │                                          ──► Redis: cache answer (24h)          │
│  │                                          ──► Redis: store session              │
│  │                                          ──► BigQuery: query_log               │
│  │                                          ──► LangSmith: end trace              │
│  │                                          ──► HTTP 200 + JSON response         │
│  │                                                                               │
│  CONTINUOUS: Dataflow streaming ──► real-time quality checks ──► Pub/Sub alerts  │
│  CONTINUOUS: Cloud Monitoring ──► metrics + alerts ──► Slack #alerts            │
│  CONTINUOUS: LangSmith ──► trace all LLM calls ──► dashboard                    │
│  CONTINUOUS: Cost Guardian ──► per-query budget check ──► rate limit enforcement   │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘
```

This is the complete, granular blueprint. Every step, every decision point, every fallback. Ready for implementation.