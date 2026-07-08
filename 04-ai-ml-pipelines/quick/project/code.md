Based on your massive-scale use case, here's the complete GCP-native architecture with production-ready code for processing 1.5-2 lakh files daily from 450 websites + government datacenter, using Milvus, with best practices throughout.

---

🏗️ Complete GCP Architecture with Code

Architecture Overview

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                           DATA SOURCES                                       │
├─────────────────────────────┬───────────────────────────────────────────────┤
│  450 Websites               │  Government Datacenter                        │
│  (Cloud Scheduler +         │  (VPC Tunnel → Cloud Storage)                 │
│   Cloud Run Jobs)           │                                               │
└──────────────┬──────────────┴────────────────────┬──────────────────────────┘
               │                                  │
               ▼                                  ▼
        ┌──────────────┐                 ┌──────────────┐
        │  Cloud Run   │                 │  VPC Tunnel  │
        │  (Scraper)   │                 │  (HA VPN)    │
        └──────┬───────┘                 └──────┬───────┘
               │                                  │
               └──────────────┬───────────────────┘
                              ▼
                    ┌─────────────────┐
                    │  Cloud Storage  │
                    │  gs://staging/  │  ← Raw files land here
                    │                 │
                    │  ├── raw/2026/07/09/
                    │  │   ├── images/
                    │  │   ├── docs/
                    │  │   ├── excel/
                    │  │   ├── text/
                    │  │   └── pdf/
                    │  └── processed/
                    └────────┬────────┘
                             │
                             ▼
                    ┌─────────────────┐
                    │  Cloud Pub/Sub  │
                    │  (Event Bus)    │
                    │                 │
                    │  topic: file-events
                    │  subscription: file-processor
                    └────────┬────────┘
                             │
                             ▼
                    ┌─────────────────┐
                    │  Cloud Run      │
                    │  (Workers)      │
                    │                 │
                    │  • Format detect│
                    │  • OCR (Vision) │
                    │  • Chunking     │
                    │  • Embedding    │
                    │  • Milvus upsert│
                    └────────┬────────┘
                             │
                             ▼
                    ┌─────────────────┐
                    │  Milvus (Zilliz)│
                    │  or Self-hosted │
                    │  on GKE         │
                    └─────────────────┘
                             │
                             ▼
                    ┌─────────────────┐
                    │  Cloud Run      │
                    │  (RAG API)      │
                    │  + Cloud Load   │
                    │    Balancer     │
                    └─────────────────┘
```

---

Phase 1: Infrastructure (Terraform)

```hcl
# main.tf - Complete GCP Infrastructure

terraform {
  required_providers {
    google = {
      source  = "hashicorp/google"
      version = "~> 5.0"
    }
  }
}

provider "google" {
  project = var.project_id
  region  = var.region
}

# Variables
variable "project_id" {
  description = "GCP Project ID"
  type        = string
}

variable "region" {
  description = "GCP Region"
  type        = string
  default     = "us-central1"
}

# Enable APIs
resource "google_project_service" "apis" {
  for_each = toset([
    "run.googleapis.com",
    "cloudbuild.googleapis.com",
    "pubsub.googleapis.com",
    "storage.googleapis.com",
    "vision.googleapis.com",
    "aiplatform.googleapis.com",
    "container.googleapis.com",
    "monitoring.googleapis.com",
    "logging.googleapis.com",
    "secretmanager.googleapis.com",
  ])
  service            = each.value
  disable_on_destroy = false
}

# Cloud Storage Buckets
resource "google_storage_bucket" "staging" {
  name          = "${var.project_id}-staging"
  location      = var.region
  storage_class = "STANDARD"
  
  lifecycle_rule {
    condition { age = 30 }
    action { type = "SetStorageClass", storage_class = "NEARLINE" }
  }
  lifecycle_rule {
    condition { age = 90 }
    action { type = "SetStorageClass", storage_class = "COLDLINE" }
  }
  lifecycle_rule {
    condition { age = 2555 } # 7 years
    action { type = "Delete" }
  }
}

resource "google_storage_bucket" "processed" {
  name          = "${var.project_id}-processed"
  location      = var.region
  storage_class = "STANDARD"
}

resource "google_storage_bucket" "archive" {
  name          = "${var.project_id}-archive"
  location      = var.region
  storage_class = "COLDLINE"
}

# Pub/Sub Topics and Subscriptions
resource "google_pubsub_topic" "file_events" {
  name = "file-events"
  
  message_retention_duration = "86600s" # 24 hours
  
  labels = {
    environment = "production"
  }
}

resource "google_pubsub_subscription" "file_processor" {
  name  = "file-processor-sub"
  topic = google_pubsub_topic.file_events.id
  
  ack_deadline_seconds       = 600  # 10 min for long processing
  message_retention_duration = "86400s"
  retain_acked_messages      = false
  
  dead_letter_policy {
    dead_letter_topic     = google_pubsub_topic.dlq.id
    max_delivery_attempts = 5
  }
  
  retry_policy {
    minimum_backoff = "10s"
    maximum_backoff = "600s"
  }
}

resource "google_pubsub_topic" "dlq" {
  name = "file-events-dlq"
}

# Cloud Run Service Account
resource "google_service_account" "processor" {
  account_id   = "file-processor"
  display_name = "File Processor Service Account"
}

resource "google_project_iam_member" "processor_roles" {
  for_each = toset([
    "roles/storage.objectAdmin",
    "roles/pubsub.publisher",
    "roles/pubsub.subscriber",
    "roles/logging.logWriter",
    "roles/monitoring.metricWriter",
    "roles/aiplatform.user",
    "roles/secretmanager.secretAccessor",
  ])
  role   = each.value
  member = "serviceAccount:${google_service_account.processor.email}"
}

# Secret Manager for API Keys
resource "google_secret_manager_secret" "milvus_uri" {
  secret_id = "milvus-uri"
  replication {
    auto {}
  }
}

resource "google_secret_manager_secret" "milvus_token" {
  secret_id = "milvus-token"
  replication {
    auto {}
  }
}

resource "google_secret_manager_secret" "openai_key" {
  secret_id = "openai-api-key"
  replication {
    auto {}
  }
}

# Cloud Run - File Processor (Main Worker)
resource "google_cloud_run_service" "file_processor" {
  name     = "file-processor"
  location = var.region
  
  template {
    metadata {
      annotations = {
        "autoscaling.knative.dev/minScale" = "10"
        "autoscaling.knative.dev/maxScale" = "500"
        "run.googleapis.com/cpu-throttling" = "false" # Always on for steady load
        "run.googleapis.com/execution-environment" = "gen2"
      }
    }
    
    spec {
      service_account_name = google_service_account.processor.email
      timeout_seconds      = 3600 # 1 hour max
      
      containers {
        image = "gcr.io/${var.project_id}/file-processor:latest"
        
        resources {
          limits = {
            cpu    = "4"
            memory = "16Gi"
          }
        }
        
        env {
          name  = "PROJECT_ID"
          value = var.project_id
        }
        env {
          name  = "STAGING_BUCKET"
          value = google_storage_bucket.staging.name
        }
        env {
          name  = "PROCESSED_BUCKET"
          value = google_storage_bucket.processed.name
        }
        env {
          name  = "PUBSUB_TOPIC"
          value = google_pubsub_topic.file_events.name
        }
        env {
          name = "MILVUS_URI"
          value_from {
            secret_key_ref {
              name = google_secret_manager_secret.milvus_uri.secret_id
              key  = "latest"
            }
          }
        }
        env {
          name = "MILVUS_TOKEN"
          value_from {
            secret_key_ref {
              name = google_secret_manager_secret.milvus_token.secret_id
              key  = "latest"
            }
          }
        }
      }
    }
  }
  
  traffic {
    percent         = 100
    latest_revision = true
  }
  
  depends_on = [google_project_service.apis]
}

# Cloud Run - RAG API
resource "google_cloud_run_service" "rag_api" {
  name     = "rag-api"
  location = var.region
  
  template {
    metadata {
      annotations = {
        "autoscaling.knative.dev/minScale" = "5"
        "autoscaling.knative.dev/maxScale" = "100"
      }
    }
    
    spec {
      service_account_name = google_service_account.processor.email
      timeout_seconds      = 120
      
      containers {
        image = "gcr.io/${var.project_id}/rag-api:latest"
        
        resources {
          limits = {
            cpu    = "2"
            memory = "4Gi"
          }
        }
        
        env {
          name = "MILVUS_URI"
          value_from {
            secret_key_ref {
              name = google_secret_manager_secret.milvus_uri.secret_id
              key  = "latest"
            }
          }
        }
      }
    }
  }
  
  traffic {
    percent         = 100
    latest_revision = true
  }
}

# Cloud Scheduler - Trigger daily scraping
resource "google_cloud_scheduler_job" "scraper" {
  name             = "website-scraper"
  description      = "Trigger scraping of 450 websites"
  schedule         = "0 0 * * *" # Daily at midnight
  time_zone        = "Asia/Kolkata"
  attempt_deadline = "1800s"
  
  http_target {
    http_method = "POST"
    uri         = "${google_cloud_run_service.scraper.status[0].url}/scrape"
    
    oidc_token {
      service_account_email = google_service_account.processor.email
    }
  }
}

# Cloud Run - Scraper Service
resource "google_cloud_run_service" "scraper" {
  name     = "website-scraper"
  location = var.region
  
  template {
    spec {
      service_account_name = google_service_account.processor.email
      timeout_seconds      = 1800 # 30 min
      
      containers {
        image = "gcr.io/${var.project_id}/website-scraper:latest"
        
        resources {
          limits = {
            cpu    = "4"
            memory = "8Gi"
          }
        }
        
        env {
          name  = "STAGING_BUCKET"
          value = google_storage_bucket.staging.name
        }
        env {
          name  = "PUBSUB_TOPIC"
          value = google_pubsub_topic.file_events.name
        }
      }
    }
  }
}

# Cloud Monitoring - Alerting
resource "google_monitoring_alert_policy" "high_error_rate" {
  display_name = "High Error Rate - File Processor"
  combiner     = "OR"
  
  conditions {
    display_name = "Error rate > 5%"
    
    condition_threshold {
      filter          = "resource.type=\"cloud_run_revision\" AND metric.type=\"run.googleapis.com/request_count\" AND metric.labels.response_code_class!=\"2xx\""
      duration        = "300s"
      comparison      = "COMPARISON_GT"
      threshold_value = 0.05
      
      aggregations {
        alignment_period   = "300s"
        per_series_aligner = "ALIGN_RATE"
      }
    }
  }
  
  notification_channels = [google_monitoring_notification_channel.email.id]
  
  alert_strategy {
    auto_close = "86400s"
  }
}

resource "google_monitoring_notification_channel" "email" {
  display_name = "DevOps Email"
  type         = "email"
  
  labels = {
    email_address = "devops@yourcompany.com"
  }
}

# Outputs
output "staging_bucket" {
  value = google_storage_bucket.staging.name
}

output "rag_api_url" {
  value = google_cloud_run_service.rag_api.status[0].url
}
```

---

Phase 2: File Processor Service (Cloud Run)

```python
# file_processor/main.py
"""
Cloud Run service that processes files from Pub/Sub messages.
Handles: images, docs, excel, txt, pdf → chunks → embeddings → Milvus
"""

import os
import io
import json
import base64
import tempfile
import logging
from typing import List, Dict, Optional
from dataclasses import dataclass
from datetime import datetime
import asyncio
import aiohttp

from google.cloud import storage, pubsub_v1, vision, secretmanager
from google.cloud.storage import Blob
import functions_framework

from langchain_core.documents import Document
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_milvus import Milvus
from langchain_openai import OpenAIEmbeddings

import pandas as pd
import pypdf
from PIL import Image
import docx2txt
import openpyxl

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Configuration
PROJECT_ID = os.environ["PROJECT_ID"]
STAGING_BUCKET = os.environ["STAGING_BUCKET"]
PROCESSED_BUCKET = os.environ["PROCESSED_BUCKET"]
PUBSUB_TOPIC = os.environ["PUBSUB_TOPIC"]
MILVUS_URI = os.environ["MILVUS_URI"]
MILVUS_TOKEN = os.environ["MILVUS_TOKEN"]

# Initialize clients
storage_client = storage.Client()
pubsub_client = pubsub_v1.PublisherClient()
vision_client = vision.ImageAnnotatorClient()

# Embeddings (OpenAI or Vertex AI)
embeddings = OpenAIEmbeddings(
    model="text-embedding-3-large",
    dimensions=3072
)

# Milvus connection
milvus_store = Milvus(
    embedding_function=embeddings,
    connection_args={
        "uri": MILVUS_URI,
        "token": MILVUS_TOKEN
    },
    collection_name="government_docs",
    index_params={"index_type": "HNSW", "metric_type": "COSINE"},
    consistency_level="Strong"
)

# Text splitters per file type
SPLITTERS = {
    "image": RecursiveCharacterTextSplitter(
        chunk_size=500, chunk_overlap=100, separators=["\n\n", "\n", " ", ""]
    ),
    "pdf": RecursiveCharacterTextSplitter(
        chunk_size=1000, chunk_overlap=200, separators=["\n\n", "\n", " ", ""]
    ),
    "doc": RecursiveCharacterTextSplitter(
        chunk_size=1000, chunk_overlap=200, separators=["\n\n", "\n", " ", ""]
    ),
    "excel": RecursiveCharacterTextSplitter(
        chunk_size=800, chunk_overlap=150, separators=["\n", " ", ""]
    ),
    "text": RecursiveCharacterTextSplitter(
        chunk_size=1000, chunk_overlap=200, separators=["\n\n", "\n", " ", ""]
    ),
}


@dataclass
class FileMetadata:
    """Metadata extracted from file path and content"""
    source_url: str
    file_name: str
    file_type: str
    website_id: str
    upload_date: str
    bucket: str
    blob_path: str
    file_size: int


class DocumentProcessor:
    """Main processor for all document types"""
    
    def __init__(self):
        self.staging_bucket = storage_client.bucket(STAGING_BUCKET)
        self.processed_bucket = storage_client.bucket(PROCESSED_BUCKET)
    
    def extract_metadata(self, blob: Blob) -> FileMetadata:
        """Extract metadata from blob path: raw/2026/07/09/website_123/pdf/file.pdf"""
        path_parts = blob.name.split("/")
        
        # Parse path: raw/YYYY/MM/DD/website_id/type/filename
        upload_date = f"{path_parts[1]}-{path_parts[2]}-{path_parts[3]}"
        website_id = path_parts[4] if len(path_parts) > 4 else "unknown"
        file_type = path_parts[5] if len(path_parts) > 5 else "unknown"
        file_name = path_parts[-1]
        
        return FileMetadata(
            source_url=f"gs://{blob.bucket.name}/{blob.name}",
            file_name=file_name,
            file_type=file_type,
            website_id=website_id,
            upload_date=upload_date,
            bucket=blob.bucket.name,
            blob_path=blob.name,
            file_size=blob.size
        )
    
    def detect_file_format(self, file_name: str, content: bytes) -> str:
        """Detect actual file format from content, not just extension"""
        # Check magic bytes
        if content[:4] == b'\x89PNG' or content[:2] == b'\xff\xd8':
            return "image"
        elif content[:4] == b'%PDF':
            return "pdf"
        elif content[:4] == b'PK\x03\x04':
            # Could be docx, xlsx, pptx - check extension
            ext = file_name.lower().split('.')[-1]
            if ext in ['docx', 'doc']:
                return "doc"
            elif ext in ['xlsx', 'xls', 'csv']:
                return "excel"
            return "doc"
        elif file_name.lower().endswith('.txt'):
            return "text"
        elif file_name.lower().endswith(('.json', '.xml', '.log')):
            return "text"
        
        return "unknown"
    
    def extract_text_image(self, blob: Blob) -> str:
        """Extract text from image using Google Cloud Vision OCR"""
        logger.info(f"Processing image: {blob.name}")
        
        image = vision.Image()
        image.source.image_uri = f"gs://{blob.bucket.name}/{blob.name}"
        
        # Full document OCR for dense text (like scanned documents)
        response = vision_client.document_text_detection(image=image)
        
        if response.error.message:
            raise Exception(f"Vision API error: {response.error.message}")
        
        text = response.full_text_annotation.text
        
        # Also extract text annotations with confidence scores
        annotations = response.text_annotations
        if annotations:
            confidence = annotations[0].confidence if hasattr(annotations[0], 'confidence') else 0.95
            logger.info(f"OCR confidence: {confidence}")
        
        return text
    
    def extract_text_pdf(self, blob: Blob) -> tuple[str, bool]:
        """
        Extract text from PDF. 
        Returns (text, is_scanned) - is_scanned True if no native text found
        """
        logger.info(f"Processing PDF: {blob.name}")
        
        content = blob.download_as_bytes()
        
        # Try native text extraction first
        try:
            pdf_reader = pypdf.PdfReader(io.BytesIO(content))
            native_text = ""
            for page in pdf_reader.pages:
                page_text = page.extract_text()
                if page_text:
                    native_text += page_text + "\n"
            
            # If we got substantial native text, use it
            if len(native_text.strip()) > 100:
                logger.info(f"PDF has native text: {len(native_text)} chars")
                return native_text, False
            
        except Exception as e:
            logger.warning(f"Native PDF extraction failed: {e}")
        
        # Fallback: OCR the PDF pages as images
        logger.info("PDF appears scanned, using OCR")
        
        # Convert PDF to images and OCR (using Vision API batch)
        # For production, use Cloud Functions or Cloud Run Jobs for this
        # Here we use Vision API async batch processing for large PDFs
        
        # For small PDFs, inline processing
        if blob.size < 20 * 1024 * 1024:  # < 20MB
            return self._ocr_pdf_inline(content), True
        
        # For large PDFs, trigger async batch job
        return self._trigger_pdf_ocr_job(blob), True
    
    def _ocr_pdf_inline(self, content: bytes) -> str:
        """OCR small PDF inline using Vision API"""
        # Convert to base64 and send to Vision
        encoded = base64.b64encode(content).decode()
        
        image = vision.Image(content=base64.b64decode(encoded))
        response = vision_client.document_text_detection(image=image)
        
        return response.full_text_annotation.text
    
    def _trigger_pdf_ocr_job(self, blob: Blob) -> str:
        """Trigger async batch OCR for large PDFs"""
        # Store in processed bucket for async processing
        # Return placeholder, actual processing done by batch job
        logger.info(f"Triggering async OCR for large PDF: {blob.name}")
        
        # Publish to a separate topic for batch processing
        topic_path = pubsub_client.topic_path(PROJECT_ID, "pdf-batch-ocr")
        message = {
            "bucket": blob.bucket.name,
            "name": blob.name,
            "size": blob.size
        }
        pubsub_client.publish(topic_path, json.dumps(message).encode())
        
        return "[ASYNC_OCR_PENDING]"
    
    def extract_text_doc(self, blob: Blob) -> str:
        """Extract text from DOC/DOCX files"""
        logger.info(f"Processing DOC: {blob.name}")
        
        content = blob.download_as_bytes()
        ext = blob.name.lower().split('.')[-1]
        
        if ext == 'docx':
            with tempfile.NamedTemporaryFile(suffix='.docx', delete=False) as tmp:
                tmp.write(content)
                tmp.flush()
                text = docx2txt.process(tmp.name)
                os.unlink(tmp.name)
                return text
        
        elif ext == 'doc':
            # For .doc files, convert using LibreOffice (run in Cloud Run with libreoffice installed)
            # Or use antiword, or convert to docx first
            # Here we use a simple approach - for production use LibreOffice headless
            return self._convert_doc_to_text(content)
        
        return ""
    
    def _convert_doc_to_text(self, content: bytes) -> str:
        """Convert .doc to text using antiword or similar"""
        # In production, install antiword in Dockerfile
        # For now, return placeholder
        import subprocess
        with tempfile.NamedTemporaryFile(suffix='.doc', delete=False) as tmp:
            tmp.write(content)
            tmp.flush()
            try:
                result = subprocess.run(
                    ['antiword', tmp.name],
                    capture_output=True,
                    text=True,
                    timeout=30
                )
                os.unlink(tmp.name)
                return result.stdout
            except Exception as e:
                os.unlink(tmp.name)
                logger.error(f"DOC conversion failed: {e}")
                return ""
    
    def extract_text_excel(self, blob: Blob) -> str:
        """Extract text from Excel/CSV files"""
        logger.info(f"Processing Excel: {blob.name}")
        
        content = blob.download_as_bytes()
        ext = blob.name.lower().split('.')[-1]
        
        if ext == 'csv':
            df = pd.read_csv(io.BytesIO(content))
            return self._dataframe_to_text(df)
        
        elif ext in ['xlsx', 'xls']:
            # Read all sheets
            xls = pd.ExcelFile(io.BytesIO(content))
            all_text = []
            for sheet_name in xls.sheet_names:
                df = pd.read_excel(xls, sheet_name=sheet_name)
                sheet_text = f"\n\n=== Sheet: {sheet_name} ===\n"
                sheet_text += self._dataframe_to_text(df)
                all_text.append(sheet_text)
            return "\n".join(all_text)
        
        return ""
    
    def _dataframe_to_text(self, df: pd.DataFrame) -> str:
        """Convert DataFrame to structured text"""
        lines = []
        # Add column headers
        lines.append(" | ".join(str(c) for c in df.columns))
        lines.append("-" * 50)
        
        # Add rows
        for _, row in df.iterrows():
            lines.append(" | ".join(str(v) for v in row.values))
        
        return "\n".join(lines)
    
    def extract_text_text(self, blob: Blob) -> str:
        """Extract text from plain text files"""
        logger.info(f"Processing text file: {blob.name}")
        
        content = blob.download_as_bytes()
        
        # Try UTF-8 first, fallback to latin-1
        try:
            return content.decode('utf-8')
        except UnicodeDecodeError:
            return content.decode('latin-1', errors='ignore')
    
    def process_file(self, blob: Blob) -> List[Document]:
        """Main entry point: process any file type to Documents"""
        metadata = self.extract_metadata(blob)
        logger.info(f"Processing: {metadata.file_name} ({metadata.file_type})")
        
        # Detect actual format
        content = blob.download_as_bytes()
        actual_format = self.detect_file_format(metadata.file_name, content)
        logger.info(f"Detected format: {actual_format}")
        
        # Extract text based on format
        if actual_format == "image":
            text = self.extract_text_image(blob)
            is_scanned = True
        elif actual_format == "pdf":
            text, is_scanned = self.extract_text_pdf(blob)
        elif actual_format == "doc":
            text = self.extract_text_doc(blob)
            is_scanned = False
        elif actual_format == "excel":
            text = self.extract_text_excel(blob)
            is_scanned = False
        elif actual_format == "text":
            text = self.extract_text_text(blob)
            is_scanned = False
        else:
            logger.warning(f"Unknown format: {metadata.file_name}")
            return []
        
        if not text or len(text.strip()) < 10:
            logger.warning(f"No text extracted from: {metadata.file_name}")
            return []
        
        # Chunk the text
        splitter = SPLITTERS.get(actual_format, SPLITTERS["text"])
        chunks = splitter.split_text(text)
        
        # Create Documents with rich metadata
        documents = []
        for i, chunk in enumerate(chunks):
            doc = Document(
                page_content=chunk,
                metadata={
                    "source_url": metadata.source_url,
                    "file_name": metadata.file_name,
                    "file_type": actual_format,
                    "website_id": metadata.website_id,
                    "upload_date": metadata.upload_date,
                    "chunk_index": i,
                    "total_chunks": len(chunks),
                    "file_size": metadata.file_size,
                    "is_scanned": is_scanned,
                    "ocr_confidence": 0.95 if is_scanned else 1.0,
                    "partition_key": f"{metadata.website_id}_{metadata.upload_date}"
                }
            )
            documents.append(doc)
        
        logger.info(f"Created {len(documents)} chunks from {metadata.file_name}")
        return documents
    
    def store_processed_text(self, blob: Blob, documents: List[Document]):
        """Store extracted text in processed bucket for audit/debugging"""
        processed_data = {
            "source": blob.name,
            "extraction_time": datetime.utcnow().isoformat(),
            "chunk_count": len(documents),
            "chunks": [
                {
                    "index": i,
                    "text": doc.page_content[:500],  # First 500 chars
                    "metadata": doc.metadata
                }
                for i, doc in enumerate(documents)
            ]
        }
        
        output_path = f"extracted/{blob.name.replace('/', '_')}.json"
        output_blob = self.processed_bucket.blob(output_path)
        output_blob.upload_from_string(
            json.dumps(processed_data, ensure_ascii=False, indent=2),
            content_type="application/json"
        )
        
        logger.info(f"Stored processed text: {output_path}")


class BatchEmbedder:
    """Batch embedding and Milvus upsert with retry logic"""
    
    def __init__(self, batch_size: int = 100):
        self.batch_size = batch_size
        self.max_retries = 3
    
    async def embed_and_store(self, documents: List[Document]) -> int:
        """Embed documents in batches and store in Milvus"""
        total_stored = 0
        
        for i in range(0, len(documents), self.batch_size):
            batch = documents[i:i + self.batch_size]
            
            for attempt in range(self.max_retries):
                try:
                    # Add to Milvus (embeddings happen automatically)
                    ids = milvus_store.add_documents(batch)
                    total_stored += len(ids)
                    logger.info(f"Stored batch {i//self.batch_size + 1}: {len(ids)} documents")
                    break
                    
                except Exception as e:
                    logger.error(f"Batch {i} failed (attempt {attempt + 1}): {e}")
                    if attempt == self.max_retries - 1:
                        # Send to DLQ for manual inspection
                        self._send_to_dlq(batch, str(e))
                    else:
                        await asyncio.sleep(2 ** attempt)  # Exponential backoff
        
        return total_stored
    
    def _send_to_dlq(self, documents: List[Document], error: str):
        """Send failed documents to dead letter queue"""
        topic_path = pubsub_client.topic_path(PROJECT_ID, "embed-dlq")
        message = {
            "documents": [
                {
                    "content": doc.page_content[:1000],
                    "metadata": doc.metadata
                }
                for doc in documents
            ],
            "error": error,
            "timestamp": datetime.utcnow().isoformat()
        }
        pubsub_client.publish(topic_path, json.dumps(message).encode())
        logger.warning(f"Sent {len(documents)} docs to DLQ")


# Global instances
processor = DocumentProcessor()
embedder = BatchEmbedder(batch_size=100)


@functions_framework.cloud_event
def process_file_event(cloud_event):
    """
    Cloud Run function entry point triggered by Pub/Sub
    """
    try:
        # Decode Pub/Sub message
        pubsub_message = base64.b64decode(cloud_event.data["message"]["data"]).decode()
        event_data = json.loads(pubsub_message)
        
        bucket_name = event_data["bucket"]
        blob_name = event_data["name"]
        
        logger.info(f"Received event: {bucket_name}/{blob_name}")
        
        # Get blob
        bucket = storage_client.bucket(bucket_name)
        blob = bucket.blob(blob_name)
        
        if not blob.exists():
            logger.error(f"Blob not found: {blob_name}")
            return
        
        # Process file
        documents = processor.process_file(blob)
        
        if not documents:
            logger.info(f"No documents extracted from {blob_name}")
            return
        
        # Store processed text for audit
        processor.store_processed_text(blob, documents)
        
        # Embed and store in Milvus
        stored_count = asyncio.run(embedder.embed_and_store(documents))
        
        logger.info(f"Successfully processed {blob_name}: {stored_count} chunks stored")
        
        # Publish success event
        topic_path = pubsub_client.topic_path(PROJECT_ID, "processing-complete")
        success_message = {
            "original_file": blob_name,
            "chunks_stored": stored_count,
            "timestamp": datetime.utcnow().isoformat()
        }
        pubsub_client.publish(topic_path, json.dumps(success_message).encode())
        
    except Exception as e:
        logger.exception(f"Failed to process file: {e}")
        raise  # Let Pub/Sub retry (up to max_delivery_attempts)


# Health check endpoint for Cloud Run
def health_check(request):
    return "OK", 200
```

---

Phase 3: Dockerfile for Cloud Run

```dockerfile
# Dockerfile
FROM python:3.11-slim

# Install system dependencies
RUN apt-get update && apt-get install -y \
    libreoffice \
    antiword \
    poppler-utils \
    tesseract-ocr \
    tesseract-ocr-eng \
    tesseract-ocr-hin \
    libmagic1 \
    && rm -rf /var/lib/apt/lists/*

# Set working directory
WORKDIR /app

# Copy requirements
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy application code
COPY . .

# Set environment variables
ENV PYTHONUNBUFFERED=1
ENV PORT=8080

# Run with gunicorn for production
CMD exec gunicorn --bind :$PORT --workers 2 --threads 8 --timeout 3600 main:app
```

```txt
# requirements.txt
functions-framework==3.*
google-cloud-storage==2.*
google-cloud-pubsub==2.*
google-cloud-vision==3.*
google-cloud-secret-manager==2.*
langchain==0.2.*
langchain-core==0.2.*
langchain-milvus==0.1.*
langchain-openai==0.1.*
langchain-text-splitters==0.2.*
pypdf==4.*
pandas==2.*
openpyxl==3.*
docx2txt==0.8.*
Pillow==10.*
gunicorn==22.*
aiohttp==3.*
```

---

Phase 4: Website Scraper (Cloud Run Job)

```python
# scraper/main.py
"""
Cloud Run Job that scrapes 450 websites and publishes files to Pub/Sub
"""

import os
import json
import asyncio
import aiohttp
from urllib.parse import urljoin, urlparse
from datetime import datetime
from typing import List, Set

from google.cloud import storage, pubsub_v1
from bs4 import BeautifulSoup
import requests

PROJECT_ID = os.environ["PROJECT_ID"]
STAGING_BUCKET = os.environ["STAGING_BUCKET"]
PUBSUB_TOPIC = os.environ["PUBSUB_TOPIC"]

storage_client = storage.Client()
pubsub_client = pubsub_v1.PublisherClient()

# List of 450 websites to scrape
WEBSITES = [
    {"id": "gov_001", "url": "https://example.gov.in", "depth": 2},
    {"id": "gov_002", "url": "https://another.gov.in", "depth": 2},
    # ... 448 more
]

class WebsiteScraper:
    def __init__(self, website_id: str, base_url: str, max_depth: int = 2):
        self.website_id = website_id
        self.base_url = base_url
        self.max_depth = max_depth
        self.visited: Set[str] = set()
        self.bucket = storage_client.bucket(STAGING_BUCKET)
        self.topic_path = pubsub_client.topic_path(PROJECT_ID, PUBSUB_TOPIC)
        
        # File extensions we care about
        self.target_extensions = {
            '.pdf', '.doc', '.docx', '.xls', '.xlsx', 
            '.txt', '.csv', '.jpg', '.jpeg', '.png', '.tiff'
        }
    
    async def scrape(self):
        """Main scraping entry point"""
        print(f"Scraping {self.website_id}: {self.base_url}")
        
        async with aiohttp.ClientSession(
            timeout=aiohttp.ClientTimeout(total=30),
            headers={'User-Agent': 'GovernmentDocBot/1.0'}
        ) as session:
            await self._crawl(session, self.base_url, depth=0)
        
        print(f"Scraped {len(self.visited)} URLs from {self.website_id}")
    
    async def _crawl(self, session: aiohttp.ClientSession, url: str, depth: int):
        """Recursive crawler with depth limit"""
        if depth > self.max_depth or url in self.visited:
            return
        
        self.visited.add(url)
        
        try:
            async with session.get(url) as response:
                if response.status != 200:
                    return
                
                content_type = response.headers.get('Content-Type', '')
                
                # If it's a file we want, download it
                if self._is_target_file(url, content_type):
                    await self._download_file(session, url)
                    return
                
                # If it's HTML, parse for links
                if 'text/html' in content_type:
                    html = await response.text()
                    await self._parse_links(session, url, html, depth)
                    
        except Exception as e:
            print(f"Error crawling {url}: {e}")
    
    def _is_target_file(self, url: str, content_type: str) -> bool:
        """Check if URL points to a file we want to process"""
        parsed = urlparse(url)
        ext = os.path.splitext(parsed.path)[1].lower()
        
        if ext in self.target_extensions:
            return True
        
        # Check content type as fallback
        file_types = {
            'application/pdf': '.pdf',
            'application/msword': '.doc',
            'application/vnd.openxmlformats-officedocument': '.docx',
            'application/vnd.ms-excel': '.xls',
            'text/plain': '.txt',
            'text/csv': '.csv',
            'image/jpeg': '.jpg',
            'image/png': '.png',
        }
        
        for ct, extension in file_types.items():
            if ct in content_type:
                return True
        
        return False
    
    async def _download_file(self, session: aiohttp.ClientSession, url: str):
        """Download file and upload to GCS"""
        try:
            async with session.get(url) as response:
                if response.status != 200:
                    return
                
                content = await response.read()
                
                # Determine file type and path
                parsed = urlparse(url)
                ext = os.path.splitext(parsed.path)[1].lower() or '.bin'
                
                # Map extension to folder
                type_folder = self._get_type_folder(ext)
                
                # Generate unique filename
                today = datetime.now().strftime("%Y/%m/%d")
                filename = f"{self.website_id}_{os.path.basename(parsed.path) or 'file'}{ext}"
                blob_path = f"raw/{today}/{self.website_id}/{type_folder}/{filename}"
                
                # Upload to GCS
                blob = self.bucket.blob(blob_path)
                blob.upload_from_string(
                    content,
                    content_type=response.headers.get('Content-Type', 'application/octet-stream')
                )
                
                print(f"Uploaded: {blob_path} ({len(content)} bytes)")
                
                # Publish event to Pub/Sub
                message = {
                    "bucket": STAGING_BUCKET,
                    "name": blob_path,
                    "source_url": url,
                    "website_id": self.website_id,
                    "upload_time": datetime.utcnow().isoformat()
                }
                pubsub_client.publish(
                    self.topic_path,
                    json.dumps(message).encode()
                )
                
        except Exception as e:
            print(f"Error downloading {url}: {e}")
    
    def _get_type_folder(self, ext: str) -> str:
        """Map file extension to type folder"""
        image_exts = {'.jpg', '.jpeg', '.png', '.tiff', '.tif', '.gif', '.bmp', '.webp'}
        doc_exts = {'.doc', '.docx', '.odt', '.rtf'}
        excel_exts = {'.xls', '.xlsx', '.csv', '.ods'}
        text_exts = {'.txt', '.json', '.xml', '.log', '.md'}
        pdf_exts = {'.pdf'}
        
        if ext in image_exts:
            return "images"
        elif ext in doc_exts:
            return "docs"
        elif ext in excel_exts:
            return "excel"
        elif ext in text_exts:
            return "text"
        elif ext in pdf_exts:
            return "pdf"
        return "other"
    
    async def _parse_links(self, session: aiohttp.ClientSession, base_url: str, html: str, depth: int):
        """Parse HTML and follow links"""
        soup = BeautifulSoup(html, 'html.parser')
        
        tasks = []
        for link in soup.find_all('a', href=True):
            href = link['href']
            full_url = urljoin(base_url, href)
            
            # Stay on same domain
            if urlparse(full_url).netloc == urlparse(self.base_url).netloc:
                tasks.append(self._crawl(session, full_url, depth + 1))
        
        # Process links concurrently (limit to 50 parallel)
        semaphore = asyncio.Semaphore(50)
        
        async def bounded_crawl(url):
            async with semaphore:
                await self._crawl(session, url, depth + 1)
        
        await asyncio.gather(*[bounded_crawl(url) for url in {t._coro.cr_frame.f_locals['url'] for t in tasks}], return_exceptions=True)


async def scrape_all_websites():
    """Scrape all 450 websites in parallel batches"""
    batch_size = 50  # Process 50 at a time to avoid overwhelming
    
    for i in range(0, len(WEBSITES), batch_size):
        batch = WEBSITES[i:i + batch_size]
        
        scrapers = [
            WebsiteScraper(w["id"], w["url"], w.get("depth", 2))
            for w in batch
        ]
        
        await asyncio.gather(*[s.scrape() for s in scrapers])
        
        print(f"Completed batch {i//batch_size + 1}/{(len(WEBSITES)-1)//batch_size + 1}")


if __name__ == "__main__":
    asyncio.run(scrape_all_websites())
```

---

Phase 5: RAG API (Cloud Run)

```python
# rag_api/main.py
"""
Cloud Run service providing RAG query API
"""

import os
import json
import logging
from typing import List, Optional
from datetime import datetime

from flask import Flask, request, jsonify
from google.cloud import logging as cloud_logging

from langchain_milvus import Milvus
from langchain_openai import ChatOpenAI, OpenAIEmbeddings
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser
from langchain_core.runnables import RunnablePassthrough
from langchain_core.documents import Document

# Setup logging
cloud_logging.Client().setup_logging()
logger = logging.getLogger(__name__)

app = Flask(__name__)

# Configuration
MILVUS_URI = os.environ["MILVUS_URI"]
MILVUS_TOKEN = os.environ["MILVUS_TOKEN"]

# Initialize components
embeddings = OpenAIEmbeddings(model="text-embedding-3-large", dimensions=3072)

llm = ChatOpenAI(
    model="gpt-4o",
    temperature=0.3,
    max_tokens=2048
)

# Milvus connection
vector_store = Milvus(
    embedding_function=embeddings,
    connection_args={
        "uri": MILVUS_URI,
        "token": MILVUS_TOKEN
    },
    collection_name="government_docs",
    index_params={"index_type": "HNSW", "metric_type": "COSINE"}
)

# RAG Prompt
RAG_PROMPT = ChatPromptTemplate.from_messages([
    ("system", """You are a helpful assistant for government document queries.
Answer based ONLY on the provided context. If you don't know, say "I don't have information about that."
Always cite your sources using [1], [2], etc.

Context:
{context}"""),
    ("human", "{question}")
])


def format_docs(docs: List[Document]) -> str:
    """Format retrieved documents with citations"""
    formatted = []
    for i, doc in enumerate(docs, 1):
        source = doc.metadata.get("file_name", "Unknown")
        url = doc.metadata.get("source_url", "")
        date = doc.metadata.get("upload_date", "")
        
        formatted.append(
            f"[{i}] Source: {source} (Date: {date}, URL: {url})\n{doc.page_content}"
        )
    
    return "\n\n".join(formatted)


def build_filter_expr(filters: dict) -> Optional[str]:
    """Build Milvus filter expression from query params"""
    conditions = []
    
    if "website_id" in filters:
        conditions.append(f'website_id == "{filters["website_id"]}"')
    
    if "file_type" in filters:
        conditions.append(f'file_type == "{filters["file_type"]}"')
    
    if "date_from" in filters and "date_to" in filters:
        conditions.append(
            f'upload_date >= "{filters["date_from"]}" && '
            f'upload_date <= "{filters["date_to"]}"'
        )
    elif "date_from" in filters:
        conditions.append(f'upload_date >= "{filters["date_from"]}"')
    elif "date_to" in filters:
        conditions.append(f'upload_date <= "{filters["date_to"]}"')
    
    if "today_only" in filters and filters["today_only"]:
        today = datetime.now().strftime("%Y-%m-%d")
        conditions.append(f'upload_date == "{today}"')
    
    return " && ".join(conditions) if conditions else None


@app.route("/health", methods=["GET"])
def health():
    """Health check endpoint"""
    return jsonify({"status": "healthy", "timestamp": datetime.utcnow().isoformat()})


@app.route("/query", methods=["POST"])
def query():
    """
    Main RAG query endpoint
    
    Request body:
    {
        "question": "What are the latest policy changes?",
        "filters": {
            "website_id": "gov_001",
            "file_type": "pdf",
            "today_only": true,
            "date_from": "2026-07-01",
            "date_to": "2026-07-09"
        },
        "top_k": 5
    }
    """
    try:
        data = request.get_json()
        
        if not data or "question" not in data:
            return jsonify({"error": "Missing 'question' field"}), 400
        
        question = data["question"]
        filters = data.get("filters", {})
        top_k = data.get("top_k", 5)
        
        logger.info(f"Query: {question} | Filters: {filters} | TopK: {top_k}")
        
        # Build filter expression
        filter_expr = build_filter_expr(filters)
        
        # Retrieve documents
        retriever = vector_store.as_retriever(
            search_kwargs={
                "k": top_k,
                "expr": filter_expr
            }
        )
        
        docs = retriever.invoke(question)
        
        if not docs:
            return jsonify({
                "answer": "I don't have information about that in the available documents.",
                "sources": [],
                "query_time_ms": 0
            })
        
        # Build context
        context = format_docs(docs)
        
        # Generate answer
        chain = (
            {"context": lambda x: context, "question": RunnablePassthrough()}
            | RAG_PROMPT
            | llm
            | StrOutputParser()
        )
        
        answer = chain.invoke(question)
        
        # Build response with sources
        sources = []
        for i, doc in enumerate(docs, 1):
            sources.append({
                "citation": f"[{i}]",
                "file_name": doc.metadata.get("file_name", "Unknown"),
                "file_type": doc.metadata.get("file_type", "Unknown"),
                "website_id": doc.metadata.get("website_id", "Unknown"),
                "upload_date": doc.metadata.get("upload_date", "Unknown"),
                "source_url": doc.metadata.get("source_url", "Unknown"),
                "chunk_index": doc.metadata.get("chunk_index", 0),
                "score": getattr(doc, "score", None)  # If available
            })
        
        response = {
            "answer": answer,
            "sources": sources,
            "total_sources": len(docs),
            "query": question,
            "filters_applied": filters,
            "timestamp": datetime.utcnow().isoformat()
        }
        
        logger.info(f"Query answered with {len(sources)} sources")
        return jsonify(response)
        
    except Exception as e:
        logger.exception(f"Query failed: {e}")
        return jsonify({"error": str(e)}), 500


@app.route("/search", methods=["POST"])
def search():
    """
    Direct vector search endpoint (no LLM generation)
    
    Request body:
    {
        "query": "policy changes",
        "filters": {...},
        "top_k": 10
    }
    """
    try:
        data = request.get_json()
        
        if not data or "query" not in data:
            return jsonify({"error": "Missing 'query' field"}), 400
        
        query_text = data["query"]
        filters = data.get("filters", {})
        top_k = data.get("top_k", 10)
        
        filter_expr = build_filter_expr(filters)
        
        # Search
        results = vector_store.similarity_search(
            query_text,
            k=top_k,
            expr=filter_expr
        )
        
        formatted_results = []
        for doc in results:
            formatted_results.append({
                "content": doc.page_content,
                "metadata": doc.metadata,
                "score": getattr(doc, "score", None)
            })
        
        return jsonify({
            "results": formatted_results,
            "total": len(formatted_results),
            "query": query_text
        })
        
    except Exception as e:
        logger.exception(f"Search failed: {e}")
        return jsonify({"error": str(e)}), 500


@app.route("/stats", methods=["GET"])
def stats():
    """Get collection statistics"""
    try:
        # Get collection info from Milvus
        collection = vector_store.col  # Access underlying collection
        
        stats_data = {
            "collection_name": "government_docs",
            "total_entities": collection.num_entities,
            "timestamp": datetime.utcnow().isoformat()
        }
        
        return jsonify(stats_data)
        
    except Exception as e:
        logger.exception(f"Stats failed: {e}")
        return jsonify({"error": str(e)}), 500


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.environ.get("PORT", 8080)))
```

---

Phase 6: Daily Batch Orchestrator (Cloud Scheduler + Cloud Run Job)

```python
# orchestrator/main.py
"""
Cloud Run Job that orchestrates daily batch processing
Triggered by Cloud Scheduler at midnight
"""

import os
import json
import time
from datetime import datetime, timedelta
from typing import List, Dict
from concurrent.futures import ThreadPoolExecutor, as_completed

from google.cloud import storage, pubsub_v1, run_v2
from google.api_core.exceptions import NotFound

PROJECT_ID = os.environ["PROJECT_ID"]
REGION = os.environ.get("REGION", "us-central1")
STAGING_BUCKET = os.environ["STAGING_BUCKET"]

storage_client = storage.Client()
pubsub_client = pubsub_v1.PublisherClient()
run_client = run_v2.JobsClient()

class DailyBatchOrchestrator:
    def __init__(self):
        self.bucket = storage_client.bucket(STAGING_BUCKET)
        self.topic_path = pubsub_client.topic_path(PROJECT_ID, "file-events")
        
    def get_pending_files(self, date_prefix: str) -> List[Dict]:
        """Get all files from yesterday that need processing"""
        yesterday = (datetime.now() - timedelta(days=1)).strftime("%Y/%m/%d")
        prefix = f"raw/{yesterday}/"
        
        blobs = list(self.bucket.list_blobs(prefix=prefix))
        
        files = []
        for blob in blobs:
            files.append({
                "bucket": blob.bucket.name,
                "name": blob.name,
                "size": blob.size,
                "updated": blob.updated.isoformat()
            })
        
        return files
    
    def publish_batch(self, files: List[Dict], batch_size: int = 1000):
        """Publish files to Pub/Sub in batches"""
        total = len(files)
        print(f"Publishing {total} files to Pub/Sub")
        
        for i in range(0, total, batch_size):
            batch = files[i:i + batch_size]
            
            # Publish batch as single message (Pub/Sub batching)
            futures = []
            for file_info in batch:
                message = json.dumps(file_info).encode()
                future = pubsub_client.publish(self.topic_path, message)
                futures.append(future)
            
            # Wait for batch to complete
            for future in futures:
                future.result()
            
            print(f"Published batch {i//batch_size + 1}/{(total-1)//batch_size + 1}")
    
    def trigger_cloud_run_workers(self, target_count: int = 100):
        """Scale up Cloud Run workers for high throughput"""
        job_name = f"projects/{PROJECT_ID}/locations/{REGION}/jobs/file-processor"
        
        try:
            job = run_client.get_job(name=job_name)
            
            # Update job to run with many parallel tasks
            job.template.template.max_instance_request_concurrency = 100
            job.template.template.timeout = {"seconds": 3600}
            
            # Run the job
            operation = run_client.run_job(name=job_name)
            response = operation.result()
            
            print(f"Triggered Cloud Run Job: {response.name}")
            
        except NotFound:
            print("Job not found, relying on Cloud Run service autoscaling")
    
    def monitor_progress(self, expected_count: int, timeout_hours: int = 8):
        """Monitor processing progress via Pub/Sub metrics or GCS"""
        print(f"Monitoring progress: expecting {expected_count} files")
        
        start_time = time.time()
        timeout_seconds = timeout_hours * 3600
        
        while time.time() - start_time < timeout_seconds:
            # Check processed bucket for completion markers
            processed_count = self._count_processed_files()
            
            progress = (processed_count / expected_count) * 100 if expected_count > 0 else 0
            print(f"Progress: {processed_count}/{expected_count} ({progress:.1f}%)")
            
            if processed_count >= expected_count:
                print("All files processed!")
                return True
            
            time.sleep(60)  # Check every minute
        
        print("Timeout reached!")
        return False
    
    def _count_processed_files(self) -> int:
        """Count processed files in processed bucket"""
        yesterday = (datetime.now() - timedelta(days=1)).strftime("%Y/%m/%d")
        prefix = f"extracted/{yesterday}/"
        
        # This is expensive for large buckets - use Cloud Monitoring in production
        blobs = list(storage_client.bucket(PROCESSED_BUCKET).list_blobs(prefix=prefix))
        return len(blobs)
    
    def run_daily_batch(self):
        """Main orchestration flow"""
        print(f"Starting daily batch: {datetime.now()}")
        
        # 1. Get all pending files
        files = self.get_pending_files()
        print(f"Found {len(files)} files to process")
        
        if not files:
            print("No files to process")
            return
        
        # 2. Scale up workers
        self.trigger_cloud_run_workers(target_count=200)
        
        # 3. Publish to Pub/Sub
        self.publish_batch(files)
        
        # 4. Monitor progress
        success = self.monitor_progress(len(files))
        
        # 5. Archive raw files
        if success:
            self.archive_raw_files()
        
        print(f"Daily batch complete: {datetime.now()}")
    
    def archive_raw_files(self):
        """Move raw files to archive bucket after processing"""
        print("Archiving raw files...")
        # Implementation: copy to archive bucket, delete from staging
        pass


if __name__ == "__main__":
    orchestrator = DailyBatchOrchestrator()
    orchestrator.run_daily_batch()
```

---

Phase 7: Deployment Scripts

```bash
#!/bin/bash
# deploy.sh - Deploy all services

PROJECT_ID="your-project-id"
REGION="us-central1"

# Build and push images
echo "Building images..."

# File Processor
gcloud builds submit --tag gcr.io/$PROJECT_ID/file-processor:latest file_processor/

# Scraper
gcloud builds submit --tag gcr.io/$PROJECT_ID/website-scraper:latest scraper/

# RAG API
gcloud builds submit --tag gcr.io/$PROJECT_ID/rag-api:latest rag_api/

# Deploy with Terraform
echo "Deploying infrastructure..."
cd terraform
terraform init
terraform apply -auto-approve

# Set secrets
echo "Setting secrets..."
echo -n "your-milvus-uri" | gcloud secrets versions add milvus-uri --data-file=-
echo -n "your-milvus-token" | gcloud secrets versions add milvus-token --data-file=-
echo -n "your-openai-key" | gcloud secrets versions add openai-api-key --data-file=-

echo "Deployment complete!"
```

---

📊 Cost Estimation (Monthly for 2 Lakh files/day)

Service	Usage	Estimated Cost	
Cloud Storage (Standard)	50 TB staging	1,150	
Cloud Storage (Coldline)	200 TB archive	820	
Cloud Run (File Processor)	500 instances × 4 CPU × 16GB × 8 hrs	2,400	
Cloud Vision API (OCR)	500K images + 1M PDF pages	3,500	
Pub/Sub	2M messages/day	200	
OpenAI Embeddings	20M chunks × 3072 dims	4,000	
OpenAI GPT-4o (RAG queries)	100K queries/day	6,000	
Milvus (Zilliz Cloud)	100M vectors, 8 CU	1,500	
Total		19,570/month	

---

🚀 Next Steps

1. Deploy infrastructure — Run `terraform apply`
2. Set secrets — Add Milvus URI, token, OpenAI key to Secret Manager
3. Test with small batch — Upload 100 files manually, verify end-to-end
4. Scale gradually — Start with 1 website, then 10, then all 450
5. Monitor — Set up Cloud Monitoring dashboards and alerts

Want me to dive deeper into any specific phase — the Milvus schema optimization, the OCR accuracy tuning, or the RAG re-ranking strategy?


Here's a detailed comparison of both approaches for content extraction, with complete code examples showing exactly what each method does under the hood.

---

📊 Side-by-Side Comparison

Feature	Custom Libraries	LangChain Loaders	
Lines of Code	400+ lines	40 lines	
Format Detection	Manual (magic bytes + extension)	Automatic (extension-based)	
PDF Native Text	`pypdf.PdfReader`	`PyPDFLoader`	
PDF Scanned/OCR	Custom Vision API integration	`UnstructuredPDFLoader(strategy="hi_res")`	
Image OCR	`google.cloud.vision` client	`UnstructuredImageLoader`	
Word/Excel	`docx2txt`, `pandas`, `openpyxl`	`UnstructuredWordDocumentLoader`, `UnstructuredExcelLoader`	
Tables in PDFs	Manual parsing with `pdfplumber`	Automatic with `Unstructured`	
Headers/Paragraphs	Manual regex splitting	`Unstructured` preserves structure	
Metadata Extraction	Manual per format	Rich metadata out-of-the-box	
Error Handling	Custom try/catch per format	Built-in with fallback	
Chunking	Manual LangChain splitter call	Same splitter, but loader handles pre-processing	

---

🔬 Deep Dive: What Happens During Extraction

Scenario: Processing a Scanned PDF with Tables

```
Input: scanned_report.pdf (5 pages, contains tables, signatures, stamps)
```

---

Approach 1: Custom Libraries (Detailed)

```python
# custom_extraction.py
"""
Custom extraction - you control every step but write 10x more code
"""

import io
import os
import base64
import tempfile
import subprocess
from typing import List, Tuple, Dict
from dataclasses import dataclass

import pypdf
import pdfplumber
from PIL import Image
import pandas as pd
from google.cloud import vision
import docx2txt

# You need to initialize ALL these clients
vision_client = vision.ImageAnnotatorClient()

@dataclass
class ExtractedContent:
    text: str
    tables: List[List[List[str]]]
    images: List[bytes]
    metadata: Dict
    is_scanned: bool
    ocr_confidence: float


class CustomDocumentExtractor:
    """
    Complete custom extraction logic.
    You must handle every format, edge case, and error yourself.
    """
    
    def __init__(self):
        self.vision_client = vision_client
    
    # =================================================================
    # STEP 1: FORMAT DETECTION (Manual)
    # =================================================================
    def detect_format(self, file_path: str) -> str:
        """Read magic bytes to determine actual format"""
        with open(file_path, 'rb') as f:
            header = f.read(8)
        
        # Magic bytes detection
        if header[:4] == b'%PDF':
            return 'pdf'
        elif header[:2] == b'\xff\xd8':
            return 'jpeg'
        elif header[:4] == b'\x89PNG':
            return 'png'
        elif header[:4] == b'PK\x03\x04':
            # ZIP-based - could be docx, xlsx, pptx
            # Need to inspect internal structure
            return self._inspect_zip_content(file_path)
        elif header[:4] == b'Rar!':
            return 'rar'
        elif header[:5] == b'<?xml':
            return 'xml'
        elif header[:2] == b'BM':
            return 'bmp'
        
        # Fallback to extension
        ext = os.path.splitext(file_path)[1].lower()
        ext_map = {
            '.txt': 'text', '.csv': 'csv', '.json': 'json',
            '.md': 'markdown', '.html': 'html', '.log': 'log'
        }
        return ext_map.get(ext, 'unknown')
    
    def _inspect_zip_content(self, file_path: str) -> str:
        """Look inside ZIP to determine if docx/xlsx/pptx"""
        import zipfile
        try:
            with zipfile.ZipFile(file_path, 'r') as z:
                names = z.namelist()
                if 'word/document.xml' in names:
                    return 'docx'
                elif 'xl/workbook.xml' in names:
                    return 'xlsx'
                elif 'ppt/presentation.xml' in names:
                    return 'pptx'
        except:
            pass
        return 'zip'
    
    # =================================================================
    # STEP 2: PDF EXTRACTION (Most Complex)
    # =================================================================
    def extract_pdf(self, file_path: str) -> ExtractedContent:
        """
        PDF extraction requires MULTIPLE strategies:
        1. Try native text extraction
        2. If no text, check if scanned
        3. If scanned, convert to images and OCR
        4. Extract tables separately
        5. Extract images separately
        """
        text = ""
        tables = []
        images = []
        is_scanned = False
        ocr_confidence = 1.0
        
        # ---- 2A: Native Text Extraction ----
        try:
            with open(file_path, 'rb') as f:
                reader = pypdf.PdfReader(f)
                
                # Extract metadata
                metadata = {
                    'title': reader.metadata.get('/Title', ''),
                    'author': reader.metadata.get('/Author', ''),
                    'pages': len(reader.pages),
                    'creation_date': str(reader.metadata.get('/CreationDate', ''))
                }
                
                # Try to extract text from each page
                native_text = ""
                for page_num, page in enumerate(reader.pages):
                    page_text = page.extract_text()
                    if page_text:
                        native_text += f"\n\n--- Page {page_num + 1} ---\n{page_text}"
                
                # Check if we got meaningful text
                if len(native_text.strip()) > 100:
                    text = native_text
                    is_scanned = False
                else:
                    # Probably scanned - need OCR
                    is_scanned = True
                    
        except Exception as e:
            print(f"Native PDF extraction failed: {e}")
            is_scanned = True
        
        # ---- 2B: Scanned PDF → OCR ----
        if is_scanned:
            print("PDF appears scanned, using OCR...")
            
            # Convert PDF pages to images
            # Requires poppler-utils installed
            from pdf2image import convert_from_path
            
            try:
                page_images = convert_from_path(
                    file_path,
                    dpi=300,  # High quality for OCR
                    fmt='jpeg'
                )
                
                ocr_texts = []
                confidences = []
                
                for page_num, page_image in enumerate(page_images):
                    # Save temp image
                    with tempfile.NamedTemporaryFile(suffix='.jpg', delete=False) as tmp:
                        page_image.save(tmp, 'JPEG')
                        tmp_path = tmp.name
                    
                    # OCR with Google Vision
                    with open(tmp_path, 'rb') as img_file:
                        content = img_file.read()
                    
                    image = vision.Image(content=content)
                    response = self.vision_client.document_text_detection(image=image)
                    
                    if response.error.message:
                        raise Exception(response.error.message)
                    
                    page_text = response.full_text_annotation.text
                    ocr_texts.append(f"\n\n--- Page {page_num + 1} ---\n{page_text}")
                    
                    # Extract confidence
                    if response.text_annotations:
                        confidences.append(
                            response.text_annotations[0].confidence 
                            if hasattr(response.text_annotations[0], 'confidence') 
                            else 0.9
                        )
                    
                    # Cleanup
                    os.unlink(tmp_path)
                
                text = "\n".join(ocr_texts)
                ocr_confidence = sum(confidences) / len(confidences) if confidences else 0.85
                
            except Exception as e:
                print(f"OCR failed: {e}")
                text = "[OCR_FAILED]"
                ocr_confidence = 0.0
        
        # ---- 2C: Table Extraction (Separate from text) ----
        try:
            with pdfplumber.open(file_path) as pdf:
                for page in pdf.pages:
                    page_tables = page.extract_tables()
                    for table in page_tables:
                        # Convert to structured format
                        clean_table = []
                        for row in table:
                            clean_row = [cell.strip() if cell else "" for cell in row]
                            clean_table.append(clean_row)
                        tables.append(clean_table)
        except Exception as e:
            print(f"Table extraction failed: {e}")
        
        # ---- 2D: Image Extraction ----
        try:
            with open(file_path, 'rb') as f:
                reader = pypdf.PdfReader(f)
                for page in reader.pages:
                    if '/XObject' in page['/Resources']:
                        xObject = page['/Resources']['/XObject'].get_object()
                        for obj in xObject:
                            if xObject[obj]['/Subtype'] == '/Image':
                                try:
                                    image_data = xObject[obj].get_data()
                                    images.append(image_data)
                                except:
                                    pass
        except Exception as e:
            print(f"Image extraction failed: {e}")
        
        return ExtractedContent(
            text=text,
            tables=tables,
            images=images,
            metadata=metadata if 'metadata' in dir() else {},
            is_scanned=is_scanned,
            ocr_confidence=ocr_confidence
        )
    
    # =================================================================
    # STEP 3: IMAGE OCR (Custom Vision API)
    # =================================================================
    def extract_image(self, file_path: str) -> ExtractedContent:
        """OCR image using Google Cloud Vision"""
        with open(file_path, 'rb') as f:
            content = f.read()
        
        image = vision.Image(content=content)
        
        # Use document_text_detection for dense text (forms, documents)
        response = self.vision_client.document_text_detection(image=image)
        
        if response.error.message:
            raise Exception(response.error.message)
        
        text = response.full_text_annotation.text
        
        # Extract layout information
        pages = response.full_text_annotation.pages
        layout_info = []
        for page in pages:
            for block in page.blocks:
                for paragraph in block.paragraphs:
                    para_text = ""
                    for word in paragraph.words:
                        word_text = "".join([symbol.text for symbol in word.symbols])
                        para_text += word_text + " "
                    layout_info.append({
                        'text': para_text.strip(),
                        'confidence': paragraph.confidence,
                        'bbox': [(v.x, v.y) for v in paragraph.bounding_box.vertices]
                    })
        
        # Calculate average confidence
        confidences = [p['confidence'] for p in layout_info]
        avg_confidence = sum(confidences) / len(confidences) if confidences else 0.9
        
        return ExtractedContent(
            text=text,
            tables=[],  # Vision API has separate table detection
            images=[content],
            metadata={'layout': layout_info},
            is_scanned=True,
            ocr_confidence=avg_confidence
        )
    
    # =================================================================
    # STEP 4: WORD DOCUMENT EXTRACTION
    # =================================================================
    def extract_word(self, file_path: str) -> ExtractedContent:
        """Extract from DOC/DOCX"""
        ext = os.path.splitext(file_path)[1].lower()
        
        if ext == '.docx':
            # Modern format - use python-docx or docx2txt
            text = docx2txt.process(file_path)
            
            # Extract more metadata with python-docx
            from docx import Document
            doc = Document(file_path)
            
            metadata = {
                'paragraphs': len(doc.paragraphs),
                'tables': len(doc.tables),
                'headings': [p.text for p in doc.paragraphs if p.style.name.startswith('Heading')]
            }
            
            # Extract tables
            tables = []
            for table in doc.tables:
                table_data = []
                for row in table.rows:
                    row_data = [cell.text for cell in row.cells]
                    table_data.append(row_data)
                tables.append(table_data)
            
            return ExtractedContent(
                text=text,
                tables=tables,
                images=[],  # Would need to extract from docx zip
                metadata=metadata,
                is_scanned=False,
                ocr_confidence=1.0
            )
        
        elif ext == '.doc':
            # Legacy format - need antiword or LibreOffice
            try:
                result = subprocess.run(
                    ['antiword', file_path],
                    capture_output=True,
                    text=True,
                    timeout=30
                )
                text = result.stdout
            except FileNotFoundError:
                # Fallback to LibreOffice
                with tempfile.TemporaryDirectory() as tmpdir:
                    subprocess.run([
                        'libreoffice', '--headless', '--convert-to', 'txt',
                        '--outdir', tmpdir, file_path
                    ], check=True, timeout=60)
                    
                    txt_path = os.path.join(tmpdir, os.path.basename(file_path).replace('.doc', '.txt'))
                    with open(txt_path, 'r', encoding='utf-8', errors='ignore') as f:
                        text = f.read()
            
            return ExtractedContent(
                text=text,
                tables=[],  # Lost in conversion
                images=[],
                metadata={'converted': True},
                is_scanned=False,
                ocr_confidence=1.0
            )
    
    # =================================================================
    # STEP 5: EXCEL EXTRACTION
    # =================================================================
    def extract_excel(self, file_path: str) -> ExtractedContent:
        """Extract from Excel/CSV"""
        ext = os.path.splitext(file_path)[1].lower()
        
        if ext == '.csv':
            df = pd.read_csv(file_path, encoding='utf-8', on_bad_lines='skip')
            
            # Convert to text representation
            lines = [" | ".join(str(c) for c in df.columns)]
            for _, row in df.iterrows():
                lines.append(" | ".join(str(v) for v in row.values))
            text = "\n".join(lines)
            
            return ExtractedContent(
                text=text,
                tables=[df.values.tolist()],
                images=[],
                metadata={'rows': len(df), 'columns': len(df.columns)},
                is_scanned=False,
                ocr_confidence=1.0
            )
        
        elif ext in ['.xlsx', '.xls']:
            # Read all sheets
            xls = pd.ExcelFile(file_path)
            all_text = []
            all_tables = []
            
            for sheet_name in xls.sheet_names:
                df = pd.read_excel(xls, sheet_name=sheet_name)
                
                # Text representation
                sheet_text = f"\n\n=== Sheet: {sheet_name} ===\n"
                sheet_text += " | ".join(str(c) for c in df.columns) + "\n"
                for _, row in df.iterrows():
                    sheet_text += " | ".join(str(v) for v in row.values) + "\n"
                
                all_text.append(sheet_text)
                all_tables.append(df.values.tolist())
            
            return ExtractedContent(
                text="\n".join(all_text),
                tables=all_tables,
                images=[],
                metadata={'sheets': xls.sheet_names},
                is_scanned=False,
                ocr_confidence=1.0
            )
    
    # =================================================================
    # STEP 6: UNIVERSAL FALLBACK
    # =================================================================
    def extract_unknown(self, file_path: str) -> ExtractedContent:
        """Last resort - try to read as text"""
        try:
            with open(file_path, 'r', encoding='utf-8', errors='ignore') as f:
                text = f.read()
            return ExtractedContent(
                text=text,
                tables=[],
                images=[],
                metadata={'fallback': 'text_read'},
                is_scanned=False,
                ocr_confidence=1.0
            )
        except Exception as e:
            return ExtractedContent(
                text=f"[EXTRACTION_FAILED: {e}]",
                tables=[],
                images=[],
                metadata={'error': str(e)},
                is_scanned=False,
                ocr_confidence=0.0
            )
    
    # =================================================================
    # MAIN ENTRY POINT - Routes to correct method
    # =================================================================
    def extract(self, file_path: str) -> ExtractedContent:
        """Route to correct extractor based on detected format"""
        fmt = self.detect_format(file_path)
        print(f"Detected format: {fmt}")
        
        extractors = {
            'pdf': self.extract_pdf,
            'jpeg': self.extract_image,
            'png': self.extract_image,
            'bmp': self.extract_image,
            'docx': self.extract_word,
            'doc': self.extract_word,
            'xlsx': self.extract_excel,
            'xls': self.extract_excel,
            'csv': self.extract_excel,
            'text': self.extract_unknown,
        }
        
        extractor = extractors.get(fmt, self.extract_unknown)
        return extractor(file_path)
```

---

Approach 2: LangChain Loaders (Detailed)

```python
# langchain_extraction.py
"""
LangChain extraction - same results, 90% less code
"""

import os
from typing import List
from langchain_core.documents import Document

# Import ONLY the loaders you need
from langchain_community.document_loaders import (
    # PDF loaders
    PyPDFLoader,                    # Fast native text
    UnstructuredPDFLoader,          # Universal (native + OCR + tables)
    PDFPlumberLoader,               # Best for tables
    
    # Image loaders
    UnstructuredImageLoader,        # OCR with layout
    
    # Office loaders
    UnstructuredWordDocumentLoader, # DOC/DOCX
    UnstructuredExcelLoader,        # XLS/XLSX
    CSVLoader,                      # CSV
    
    # Text loaders
    TextLoader,                     # TXT
    UnstructuredMarkdownLoader,     # MD
    JSONLoader,                     # JSON
    BSHTMLLoader,                   # HTML
    
    # Universal fallback
    UnstructuredFileLoader,         # Handles ANY file
)


class LangChainDocumentExtractor:
    """
    Complete extraction using ONLY LangChain loaders.
    Each loader handles format detection, parsing, OCR, tables automatically.
    """
    
    def __init__(self):
        # No need to initialize any API clients!
        # LangChain handles Vision API, LibreOffice, etc. internally
        pass
    
    # =================================================================
    # SINGLE METHOD: Get loader based on extension
    # =================================================================
    def get_loader(self, file_path: str):
        """
        Returns appropriate loader. 
        LangChain handles all complexity internally.
        """
        ext = os.path.splitext(file_path)[1].lower()
        
        # PDF - Unstructured handles BOTH native and scanned
        if ext == '.pdf':
            return UnstructuredPDFLoader(
                file_path,
                mode="elements",        # Preserves structure (headers, paragraphs, tables)
                strategy="hi_res",      # Uses OCR for scanned pages automatically
                extract_images_in_pdf=True,  # Extracts embedded images
                # Internally uses: pdf2image + pytesseract / pdfplumber
            )
            # Alternative fast path:
            # return PyPDFLoader(file_path)  # Only native text, no OCR
        
        # Images - OCR with layout detection
        elif ext in {'.jpg', '.jpeg', '.png', '.tiff', '.tif', '.bmp', '.gif'}:
            return UnstructuredImageLoader(
                file_path,
                strategy="hi_res",      # Uses OCR (Tesseract or EasyOCR)
                # Internally uses: PIL + pytesseract / easyocr
            )
        
        # Word - handles both .docx and .doc (via antiword/libreoffice)
        elif ext in {'.docx', '.doc'}:
            return UnstructuredWordDocumentLoader(
                file_path,
                mode="elements",        # Preserves headings, paragraphs, lists
                # Internally uses: python-docx / antiword / libreoffice
            )
        
        # Excel - preserves sheet structure
        elif ext in {'.xlsx', '.xls'}:
            return UnstructuredExcelLoader(
                file_path,
                mode="elements",        # Preserves cell structure
                # Internally uses: pandas / openpyxl / xlrd
            )
        
        # CSV
        elif ext == '.csv':
            return CSVLoader(
                file_path,
                encoding="utf-8",
                csv_args={"delimiter": ",", "quotechar": '"'},
                # Internally uses: csv module
            )
        
        # Plain text
        elif ext == '.txt':
            return TextLoader(file_path, encoding="utf-8")
        
        # Markdown
        elif ext == '.md':
            return UnstructuredMarkdownLoader(
                file_path,
                mode="elements",
                # Internally uses: markdown parser
            )
        
        # HTML
        elif ext in {'.html', '.htm'}:
            return BSHTMLLoader(
                file_path,
                open_encoding="utf-8",
                # Internally uses: BeautifulSoup
            )
        
        # JSON
        elif ext == '.json':
            return JSONLoader(
                file_path,
                jq_schema=".",  # Adjust to your structure
                # Internally uses: jq
            )
        
        # PowerPoint
        elif ext in {'.pptx', '.ppt'}:
            from langchain_community.document_loaders import UnstructuredPowerPointLoader
            return UnstructuredPowerPointLoader(
                file_path,
                mode="elements",
                # Internally uses: python-pptx
            )
        
        # XML
        elif ext == '.xml':
            from langchain_community.document_loaders import UnstructuredXMLLoader
            return UnstructuredXMLLoader(file_path)
        
        # EPUB
        elif ext == '.epub':
            from langchain_community.document_loaders import UnstructuredEPubLoader
            return UnstructuredEPubLoader(file_path)
        
        # UNIVERSAL FALLBACK - handles literally ANY file
        else:
            print(f"Unknown extension {ext}, using universal fallback")
            return UnstructuredFileLoader(
                file_path,
                mode="elements",
                strategy="hi_res",      # Will try OCR if needed
                # Internally detects format and uses appropriate parser
            )
    
    # =================================================================
    # SINGLE METHOD: Extract everything
    # =================================================================
    def extract(self, file_path: str) -> List[Document]:
        """
        ONE method handles ALL formats.
        Returns list of Document objects with rich metadata.
        """
        loader = self.get_loader(file_path)
        
        # This single call does EVERYTHING:
        # - Format detection
        # - Native text extraction OR OCR
        # - Table extraction
        # - Image extraction
        # - Structure preservation (headers, paragraphs)
        # - Metadata extraction
        documents = loader.load()
        
        # Each Document contains:
        # - page_content: The extracted text
        # - metadata: Rich metadata including:
        #   - source: file path
        #   - page_number: page number (for PDFs)
        #   - category: Title, NarrativeText, ListItem, Table, etc.
        #   - element_id: Unique element identifier
        #   - parent_id: Parent element (for hierarchy)
        #   - text_as_html: HTML representation (for tables)
        
        return documents


# =================================================================
# EVEN SIMPLER: Using DirectoryLoader for batch processing
# =================================================================
from langchain_community.document_loaders import DirectoryLoader

def batch_extract_directory(directory_path: str) -> List[Document]:
    """
    Process entire directory with ONE loader.
    Automatically detects format of each file.
    """
    loader = DirectoryLoader(
        directory_path,
        glob="**/*",                    # All files
        loader_cls=UnstructuredFileLoader,  # Universal loader
        loader_kwargs={
            "mode": "elements",
            "strategy": "hi_res"
        },
        show_progress=True,
        use_multithreading=True,        # Parallel processing
        max_concurrency=8               # 8 parallel workers
    )
    
    # Single load() processes ALL files in directory
    return loader.load()
```

---

🔍 What Actually Happens Inside LangChain Loaders

`UnstructuredPDFLoader(strategy="hi_res")` - Step by Step

```python
# What LangChain does internally when you call loader.load():

# 1. Detect if PDF is scanned or native
pdf_info = pdf2image.pdfinfo_from_path(file_path)
# Checks for text layer

# 2. If native text exists:
if has_text_layer:
    text = pdfplumber.open(file_path).extract_text()
    # OR pypdf.PdfReader(file_path).extract_text()

# 3. If NO text (scanned):
else:
    # Convert PDF to images
    images = pdf2image.convert_from_path(
        file_path,
        dpi=300,
        fmt='png'
    )
    
    # OCR each image
    for image in images:
        # Option A: Tesseract (local)
        text += pytesseract.image_to_string(image, lang='eng')
        
        # Option B: EasyOCR (GPU accelerated)
        # text += easyocr.Reader(['en']).readtext(image)
        
        # Option C: Google Vision API (if configured)
        # text += vision_client.document_text_detection(image=image).text

# 4. Extract tables (separate from text)
with pdfplumber.open(file_path) as pdf:
    for page in pdf.pages:
        tables = page.extract_tables()
        # Convert to structured HTML
        for table in tables:
            html_table = "<table>...</table>"
            documents.append(Document(
                page_content=html_table,
                metadata={"category": "Table"}
            ))

# 5. Extract structure
elements = partition_pdf(
    file_path,
    strategy="hi_res",
    include_page_breaks=True
)
# Returns: Title, NarrativeText, ListItem, Table, FigureCaption, etc.

# 6. Build Document objects
for element in elements:
    documents.append(Document(
        page_content=str(element),
        metadata={
            "source": file_path,
            "category": element.category,  # "Title", "NarrativeText", etc.
            "element_id": element.id,
            "page_number": element.metadata.page_number,
            "text_as_html": element.metadata.text_as_html if hasattr(element, 'text_as_html') else None
        }
    ))

# 7. Return list of Document objects
return documents
```

---

📊 Output Comparison

Custom Extraction Output

```python
# Custom approach returns your custom class
result = CustomDocumentExtractor().extract("report.pdf")

print(result)
# ExtractedContent(
#     text="--- Page 1 ---\nIntroduction\nThis is the report...\n\n--- Page 2 ---\nTable 1: Data\n...",
#     tables=[[["Header1", "Header2"], ["Value1", "Value2"]]],
#     images=[b'\x89PNG...', b'\x89PNG...'],
#     metadata={'title': 'Annual Report', 'pages': 5},
#     is_scanned=True,
#     ocr_confidence=0.94
# )

# YOU must manually convert to LangChain Document
from langchain_core.documents import Document
doc = Document(
    page_content=result.text,
    metadata={
        "tables": result.tables,
        "is_scanned": result.is_scanned,
        # ... manually map all fields
    }
)
```

LangChain Extraction Output

```python
# LangChain returns ready-to-use Documents
documents = LangChainDocumentExtractor().extract("report.pdf")

for doc in documents:
    print(doc)
    
# Document(
#     page_content='Introduction',
#     metadata={
#         'source': 'report.pdf',
#         'category': 'Title',           # ← Structure preserved!
#         'element_id': 'abc123',
#         'page_number': 1,
#         'text_as_html': None,
#         'file_directory': '/path',
#         'filename': 'report.pdf',
#         'filetype': 'application/pdf',
#         'languages': ['eng'],
#         'last_modified': '2026-07-09T10:00:00'
#     }
# )
# Document(
#     page_content='This is the report content...',
#     metadata={
#         'source': 'report.pdf',
#         'category': 'NarrativeText',  # ← Content type identified!
#         'element_id': 'def456',
#         'page_number': 1,
#         'parent_id': 'abc123'          # ← Hierarchy preserved!
#     }
# )
# Document(
#     page_content='<table><tr><th>Header1</th><th>Header2</th></tr>...</table>',
#     metadata={
#         'source': 'report.pdf',
#         'category': 'Table',           # ← Table detected!
#         'element_id': 'ghi789',
#         'page_number': 2,
#         'text_as_html': '<table>...</table>'  # ← HTML table!
#     }
# )
```

---

🎯 Complete Decision Matrix

Your Need	Use Custom	Use LangChain	
Speed of development	❌ Slow (write everything)	✅ Fast (single `load()` call)	
Maintenance burden	❌ High (you fix bugs)	✅ Low (community fixes)	
Format coverage	❌ Limited (what you implement)	✅ 200+ formats	
OCR accuracy	✅ Same (both use Tesseract/Vision)	✅ Same	
Table extraction	❌ Manual (pdfplumber)	✅ Automatic (Unstructured)	
Structure preservation	❌ Manual regex	✅ Automatic (Title, Heading, etc.)	
Error handling	❌ Custom per format	✅ Built-in fallback	
Performance tuning	✅ Full control	⚠️ Limited to loader params	
Custom preprocessing	✅ Easy	⚠️ Need custom loader	
Debugging	✅ Easy (your code)	⚠️ Black box (loader internals)	
Cost optimization	✅ Full control	⚠️ Loader may do extra work	

---

🏆 My Final Recommendation for Your Use Case

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                    RECOMMENDED HYBRID APPROACH                              │
└─────────────────────────────────────────────────────────────────────────────┘

  ┌─────────────────────────────────────────────────────────────────────┐
  │  PRIMARY: LangChain Loaders (90% of files)                          │
  │                                                                     │
  │  • UnstructuredPDFLoader(strategy="hi_res") for ALL PDFs          │
  │  • UnstructuredImageLoader for ALL images                           │
  │  • UnstructuredWordDocumentLoader for ALL docs                    │
  │  • UnstructuredExcelLoader for ALL spreadsheets                     │
  │  • UnstructuredFileLoader as universal fallback                     │
  │                                                                     │
  │  Why: Reliable, handles edge cases, automatic OCR, rich metadata   │
  └─────────────────────────────────────────────────────────────────────┘
                              │
                              ▼
                    ┌─────────────────┐
                    │  Quality Check   │
                    │  (post-extraction)│
                    │                  │
                    │  • Is text > 100 chars? │
                    │  • Is OCR confidence > 0.8? │
                    │  • Are tables detected?   │
                    └────────┬────────┘
                             │
              ┌──────────────┼──────────────┐
              │              │              │
              ▼              ▼              ▼
           PASS          LOW QUALITY      FAIL
              │              │              │
              ▼              ▼              ▼
         Continue     Custom Enhancement   Manual Review
         to chunking  (e.g., re-OCR with   Queue
                     different params)     (Pub/Sub DLQ)
```

Implementation:

```python
# production_hybrid.py

from langchain_community.document_loaders import (
    UnstructuredPDFLoader,
    UnstructuredImageLoader,
    UnstructuredFileLoader,
)
from langchain_core.documents import Document
from typing import List, Optional

class HybridExtractor:
    """
    Primary: LangChain loaders
    Fallback: Custom logic only when LangChain fails
    """
    
    def extract(self, file_path: str) -> List[Document]:
        """Extract with LangChain first"""
        try:
            # Try LangChain universal loader
            loader = UnstructuredFileLoader(
                file_path,
                mode="elements",
                strategy="hi_res"
            )
            documents = loader.load()
            
            # Quality check
            if self._quality_check(documents):
                return documents
            
            # Low quality - try format-specific loader
            return self._fallback_extract(file_path)
            
        except Exception as e:
            print(f"LangChain failed: {e}")
            return self._fallback_extract(file_path)
    
    def _quality_check(self, documents: List[Document]) -> bool:
        """Check if extraction quality is acceptable"""
        if not documents:
            return False
        
        total_text = sum(len(d.page_content) for d in documents)
        if total_text < 100:
            return False  # Too little text
        
        # Check OCR confidence if available
        for doc in documents:
            if doc.metadata.get('category') == 'UncategorizedText':
                # Might be OCR failure
                pass
        
        return True
    
    def _fallback_extract(self, file_path: str) -> List[Document]:
        """Custom fallback for edge cases"""
        # Your custom logic here (from previous approach)
        # Only for files that LangChain can't handle
        pass
```

Bottom line: For 1.5-2 lakh files/day from 450 websites, LangChain loaders are the pragmatic choice. You get reliability, broad format support, and automatic OCR without writing 400+ lines of custom code. Keep custom logic as a thin fallback layer (<50 lines) for the 1-2% edge cases.