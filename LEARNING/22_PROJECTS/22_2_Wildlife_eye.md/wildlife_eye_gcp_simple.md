# **Project 2: Wildlife Eye - Simplified GCP Architecture (No EMQX/MQTT)**
## **Streamlined Flow: Edge → GCS → Cloud Function → Vertex AI → Dashboard**

---

## **1. WHY REMOVE EMQX?**

For Wildlife Eye specifically, EMQX is **over-engineering** because:

| Factor | Wildlife Eye Reality | EMQX Justification |
|--------|---------------------|---------------------|
| **Message frequency** | Low (only when animal detected) | ❌ No need for persistent connections |
| **Message volume** | ~100-500 events/day per camera | ❌ HTTP handles this easily |
| **Bidirectional control** | Not needed (edge → cloud only) | ❌ MQTT's main advantage unused |
| **Operational cost** | $300+/month for GKE cluster | ❌ Unnecessary expense |
| **Complexity** | Adds MQTT bridge, TLS certs, clustering | ❌ More moving parts to maintain |

**Decision: Use direct HTTP + GCS event triggers. Simpler, cheaper, equally reliable.**

---

## **2. SIMPLIFIED ARCHITECTURE**

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                    EDGE LAYER (Jetson Orin Nano)                            │
│                                                                             │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐                      │
│  │ IoT Camera   │  │ Custom       │  │ HTTP Client  │                      │
│  │ (RTSP)       │─▶│ YOLOv8 Model │─▶│ (GCS Upload  │                      │
│  │              │  │ (Local Infer)│  │  + Metadata) │                      │
│  └──────────────┘  └──────────────┘  └──────┬───────┘                      │
│                                             │                               │
│                                             │ HTTPS (direct)                │
└─────────────────────────────────────────────┼───────────────────────────────┘
                                              │
                    ┌─────────────────────────┴─────────────────────────┐
                    │                                                   │
                    ▼                                                   ▼
┌──────────────────────────────────┐          ┌──────────────────────────────────┐
│  GCS (Cloud Storage)             │          │  (Optional: Pub/Sub for          │
│  - Images uploaded               │          │   high-volume scenarios)         │
│  - Metadata in object metadata   │          │                                  │
│  - Triggers Cloud Function       │          │                                  │
└──────────────┬───────────────────┘          └──────────────────────────────────┘
               │
               │ GCS Event Trigger
               ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                    CLOUD FUNCTION (Preprocess + Verify)                     │
│                                                                             │
│  1. Read image + metadata from GCS                                          │
│  2. Check for duplicates (Firestore)                                        │
│  3. Call Vertex AI endpoint (custom YOLOv8) for verification                │
│  4. Store verified alert in Firestore                                       │
│  5. Trigger notifications (SNS/FCM)                                         │
└──────────────┬──────────────────────────────────────────────────────────────┘
               │
               ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                    DATA LAYER                                               │
│                                                                             │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐                      │
│  │ Firestore    │  │ Memorystore  │  │ GCS          │                      │
│  │ (Alerts)     │  │ (Redis cache)│  │ (Images)     │                      │
│  └──────┬───────┘  └──────────────┘  └──────────────┘                      │
│         │                                                                   │
│         │ Real-time sync                                                    │
│         ▼                                                                   │
└─────────────────────────────────────────────────────────────────────────────┘
               │
               ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                    BACKEND (Cloud Run - WebSocket Server)                   │
│                                                                             │
│  FastAPI WebSocket → Pushes alerts to web/mobile clients in real-time       │
└──────────────┬──────────────────────────────────────────────────────────────┘
               │
               ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                    CLIENTS                                                  │
│                                                                             │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐                      │
│  │ Next.js Web  │  │ React Native │  │ Push Notifs  │                      │
│  │ Dashboard    │  │ Mobile App   │  │ (FCM)        │                      │
│  └──────────────┘  └──────────────┘  └──────────────┘                      │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## **3. SIMPLIFIED EDGE DEVICE CODE (HTTP Only)**

```python
# edge/wildlife_simple_detector.py
"""
Simplified edge detector - NO MQTT, direct HTTP to GCP
"""
import cv2
import numpy as np
from ultralytics import YOLO
import json
import time
import base64
from datetime import datetime
import logging
import requests
from google.cloud import storage
import torch
import hashlib

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class WildlifeSimpleEdgeDetector:
    def __init__(self, config_path: str = "config.yaml"):
        self.config = self._load_config(config_path)
        
        # Load custom YOLOv8 model (runs locally on Jetson)
        self.model = YOLO("models/wildlife_yolov8x.pt")
        
        # Target species with thresholds
        self.target_species = {
            "tiger": {"threshold": 0.80, "priority": "critical"},
            "leopard": {"threshold": 0.75, "priority": "critical"},
            "bear": {"threshold": 0.70, "priority": "high"},
            "elephant": {"threshold": 0.75, "priority": "high"},
        }
        
        # GCS client (direct upload, no MQTT)
        self.gcs_client = storage.Client()
        self.bucket = self.gcs_client.bucket(self.config['gcs_bucket'])
        
        # Cloud Function endpoint (for metadata)
        self.cloud_function_url = self.config['cloud_function_url']
        self.api_key = self.config['api_key']
        
        # Motion detection (skip static frames)
        self.bg_subtractor = cv2.createBackgroundSubtractorMOG2(
            history=500, varThreshold=50, detectShadows=False
        )
        
        # Frame sampling
        self.frame_skip = 15  # Process every 15th frame (~2 FPS)
        self.frame_count = 0
        
        # Cooldown to prevent spam (same species within 5 min)
        self.last_alert_time = {}
        self.alert_cooldown = 300  # 5 minutes
        
        logger.info(f"Simple Wildlife Detector initialized for {self.config['camera_id']}")
    
    def process_stream(self, rtsp_url: str):
        """Main processing loop"""
        cap = cv2.VideoCapture(rtsp_url)
        
        if not cap.isOpened():
            logger.error(f"Failed to open RTSP stream: {rtsp_url}")
            return
        
        while True:
            ret, frame = cap.read()
            if not ret:
                logger.warning("Frame read failed, reconnecting...")
                time.sleep(5)
                cap = cv2.VideoCapture(rtsp_url)
                continue
            
            self.frame_count += 1
            
            # Skip frames
            if self.frame_count % self.frame_skip != 0:
                continue
            
            # Motion detection
            if not self._detect_motion(frame):
                continue
            
            # Run inference
            detections = self._run_inference(frame)
            
            # Filter for target species
            animal_detections = self._filter_detections(detections)
            
            if animal_detections:
                # Process each detection
                for det in animal_detections:
                    if self._should_alert(det['class_name']):
                        self._send_to_gcp(frame, det)
                        self.last_alert_time[det['class_name']] = time.time()
            
            # Heartbeat every 5 minutes (via HTTP)
            if self.frame_count % (15 * 60 * 5) == 0:
                self._send_heartbeat()
    
    def _send_to_gcp(self, frame: np.ndarray, detection: dict):
        """
        SIMPLIFIED FLOW:
        1. Crop detection from frame
        2. Upload to GCS with metadata
        3. GCS event trigger automatically calls Cloud Function
        """
        timestamp = datetime.utcnow().isoformat()
        
        # Crop detection
        x1, y1, x2, y2 = [int(coord) for coord in detection['bbox']]
        cropped = frame[y1:y2, x1:x2]
        _, buffer = cv2.imencode(".jpg", cropped, [cv2.IMWRITE_JPEG_QUALITY, 85])
        image_bytes = buffer.tobytes()
        
        # Generate unique GCS path
        species = detection['class_name']
        filename = f"{timestamp.replace(':', '-')}_{species}.jpg"
        gcs_path = f"{self.config['camera_id']}/{filename}"
        
        # Upload to GCS with metadata (this triggers Cloud Function automatically!)
        blob = self.bucket.blob(gcs_path)
        blob.upload_from_string(
            image_bytes,
            content_type='image/jpeg',
            # Metadata will be read by Cloud Function
        )
        
        # Set custom metadata (Cloud Function reads this)
        metadata = {
            "camera_id": self.config['camera_id'],
            "location": self.config['location'],
            "latitude": str(self.config['coordinates']['lat']),
            "longitude": str(self.config['coordinates']['lng']),
            "timestamp": timestamp,
            "species": species,
            "confidence": str(detection['confidence']),
            "priority": detection['priority'],
            "edge_verified": "true",  # Already detected by edge model
        }
        blob.metadata = metadata
        blob.patch()
        
        # Generate signed URL for dashboard
        image_url = blob.generate_signed_url(
            version="v4",
            expiration=604800,  # 7 days
            method="GET"
        )
        
        logger.info(f"✅ Uploaded to GCS: {gcs_path} | Species: {species} | Conf: {detection['confidence']:.2f}")
        
        # Optional: Also call Cloud Function directly for immediate processing
        # (GCS trigger has ~2s delay, direct call is instant)
        self._notify_cloud_function({
            "gcs_path": f"{self.config['gcs_bucket']}/{gcs_path}",
            "image_url": image_url,
            **metadata,
        })
    
    def _notify_cloud_function(self, payload: dict):
        """Direct HTTP call to Cloud Function for instant processing"""
        try:
            response = requests.post(
                self.cloud_function_url,
                json=payload,
                headers={"X-API-Key": self.api_key},
                timeout=10
            )
            
            if response.status_code == 200:
                logger.info(f"✅ Cloud Function notified: {payload['species']}")
            else:
                logger.warning(f"Cloud Function returned {response.status_code}")
        
        except Exception as e:
            # Not critical - GCS trigger will still process it
            logger.warning(f"Direct notification failed (GCS trigger will handle): {e}")
    
    def _should_alert(self, species: str) -> bool:
        """Check if we should send alert (cooldown per species)"""
        last_time = self.last_alert_time.get(species, 0)
        return (time.time() - last_time) >= self.alert_cooldown
    
    def _detect_motion(self, frame: np.ndarray) -> bool:
        """Detect motion to skip static frames"""
        small_frame = cv2.resize(frame, (640, 480))
        fg_mask = self.bg_subtractor.apply(small_frame)
        
        kernel = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5))
        fg_mask = cv2.morphologyEx(fg_mask, cv2.MORPH_OPEN, kernel)
        
        motion_area = cv2.countNonZero(fg_mask)
        motion_ratio = motion_area / (640 * 480)
        
        return motion_ratio > 0.02
    
    def _run_inference(self, frame: np.ndarray) -> list:
        """Run custom YOLOv8 inference locally on Jetson"""
        input_frame = cv2.resize(frame, (640, 640))
        
        results = self.model(
            input_frame,
            conf=0.5,
            iou=0.45,
            imgsz=640,
            device=0 if torch.cuda.is_available() else "cpu",
            verbose=False
        )
        
        detections = []
        for result in results:
            for box in result.boxes:
                detections.append({
                    "class_id": int(box.cls[0]),
                    "class_name": self.model.names[int(box.cls[0])],
                    "confidence": float(box.conf[0]),
                    "bbox": box.xyxy[0].tolist(),
                })
        
        return detections
    
    def _filter_detections(self, detections: list) -> list:
        """Filter for target species with confidence thresholds"""
        filtered = []
        
        for det in detections:
            species = det["class_name"].lower()
            
            if species in self.target_species:
                threshold = self.target_species[species]["threshold"]
                
                if det["confidence"] >= threshold:
                    filtered.append({
                        **det,
                        "priority": self.target_species[species]["priority"],
                    })
        
        return filtered
    
    def _send_heartbeat(self):
        """Send heartbeat via HTTP (no MQTT)"""
        try:
            requests.post(
                f"{self.cloud_function_url}/heartbeat",
                json={
                    "camera_id": self.config['camera_id'],
                    "timestamp": datetime.utcnow().isoformat(),
                    "status": "online",
                    "cpu_temp": self._get_cpu_temp(),
                },
                headers={"X-API-Key": self.api_key},
                timeout=5
            )
        except Exception as e:
            logger.warning(f"Heartbeat failed: {e}")
    
    def _get_cpu_temp(self) -> float:
        """Get Jetson CPU temperature"""
        try:
            with open("/sys/devices/virtual/thermal/thermal_zone1/temp", "r") as f:
                return int(f.read().strip()) / 1000.0
        except:
            return -1.0
    
    def _load_config(self, config_path: str) -> dict:
        """Load configuration"""
        import yaml
        with open(config_path, "r") as f:
            return yaml.safe_load(f)


if __name__ == "__main__":
    detector = WildlifeSimpleEdgeDetector("config.yaml")
    detector.process_stream("rtsp://admin:password@192.168.1.100:554/stream")
```

---

## **4. CLOUD FUNCTION (GCS-Triggered + HTTP)**

```python
# cloud_functions/process_detection.py
"""
Cloud Function triggered by:
1. GCS upload event (automatic)
2. Direct HTTP call from edge (instant)
"""
import functions_framework
from cloudevents.http import CloudEvent
from flask import Request, jsonify
import base64
import json
import hashlib
from datetime import datetime, timedelta
from google.cloud import firestore, storage
from google.cloud import aiplatform
import os

# Initialize GCP clients
db = firestore.Client()
gcs_client = storage.Client()
aiplatform.init(project='wildlife-eye-prod', location='us-central1')

# Vertex AI endpoint for verification
endpoint = aiplatform.Endpoint(
    'projects/wildlife-eye-prod/locations/us-central1/endpoints/wildlife-yolov8-endpoint'
)

# ============================================
# TRIGGER 1: GCS Upload Event (Automatic)
# ============================================
@functions_framework.cloud_event
def process_gcs_upload(cloud_event: CloudEvent):
    """
    Triggered automatically when image uploaded to GCS
    """
    # Parse GCS event
    bucket_name = cloud_event.data["bucket"]
    file_name = cloud_event.data["name"]
    
    # Get blob with metadata
    bucket = gcs_client.bucket(bucket_name)
    blob = bucket.blob(file_name)
    blob.reload()  # Fetch metadata
    
    metadata = blob.metadata or {}
    
    # Skip if not a wildlife detection
    if metadata.get('edge_verified') != 'true':
        return
    
    # Process detection
    process_detection({
        'gcs_path': f"{bucket_name}/{file_name}",
        'image_url': blob.public_url,
        **metadata,
    })


# ============================================
# TRIGGER 2: Direct HTTP Call (Instant)
# ============================================
@functions_framework.http
def process_http_detection(request: Request):
    """
    Direct HTTP endpoint for instant processing
    """
    # Validate API key
    api_key = request.headers.get('X-API-Key')
    if api_key != os.getenv('API_KEY'):
        return jsonify({'error': 'Unauthorized'}), 401
    
    # Handle heartbeat
    if request.path.endswith('/heartbeat'):
        return handle_heartbeat(request)
    
    # Process detection
    payload = request.get_json()
    result = process_detection(payload)
    
    return jsonify({'status': 'success', 'alert_id': result.get('alert_id')}), 200


# ============================================
# CORE PROCESSING LOGIC
# ============================================
def process_detection(payload: dict) -> dict:
    """
    Core processing: deduplicate, verify, store, notify
    """
    camera_id = payload.get('camera_id')
    species = payload.get('species')
    timestamp = payload.get('timestamp')
    
    # Step 1: Check for duplicates
    if is_duplicate(camera_id, species, timestamp):
        return {'status': 'duplicate', 'alert_id': None}
    
    # Step 2: Verify with Vertex AI (optional - edge already verified)
    verified_confidence = float(payload.get('confidence', 0))
    
    # Optional: Run cloud-side verification for higher confidence
    if os.getenv('ENABLE_CLOUD_VERIFICATION', 'false') == 'true':
        verified_confidence = verify_with_vertex_ai(payload['gcs_path'], species)
    
    # Step 3: Generate alert ID
    alert_id = hashlib.sha256(
        f"{camera_id}_{timestamp}".encode()
    ).hexdigest()
    
    # Step 4: Store in Firestore
    alert = {
        'alert_id': alert_id,
        'camera_id': camera_id,
        'location': payload.get('location', 'Unknown'),
        'coordinates': {
            'lat': float(payload.get('latitude', 0)),
            'lng': float(payload.get('longitude', 0)),
        },
        'timestamp': timestamp,
        'species': species,
        'confidence': verified_confidence,
        'priority': payload.get('priority', 'medium'),
        'image_url': payload.get('image_url'),
        'gcs_path': payload.get('gcs_path'),
        'processed_at': datetime.utcnow().isoformat(),
        'status': 'verified',
    }
    
    db.collection('wildlife_alerts').document(alert_id).set(alert)
    
    # Step 5: Trigger notifications (if high priority)
    if alert['priority'] in ['critical', 'high']:
        trigger_notifications(alert)
    
    return alert


def is_duplicate(camera_id: str, species: str, timestamp: str) -> bool:
    """Check if same species detected at same camera within 5 minutes"""
    five_min_ago = (datetime.utcnow() - timedelta(minutes=5)).isoformat()
    
    query = db.collection('wildlife_alerts') \
        .where('camera_id', '==', camera_id) \
        .where('species', '==', species) \
        .where('timestamp', '>=', five_min_ago) \
        .limit(1)
    
    docs = list(query.stream())
    return len(docs) > 0


def verify_with_vertex_ai(gcs_path: str, expected_species: str) -> float:
    """Optional: Cloud-side verification with Vertex AI"""
    try:
        # Download image
        bucket_name, blob_path = gcs_path.split('/', 1)
        bucket = gcs_client.bucket(bucket_name)
        blob = bucket.blob(blob_path)
        image_bytes = blob.download_as_bytes()
        
        # Encode to base64
        image_b64 = base64.b64encode(image_bytes).decode('utf-8')
        
        # Call Vertex AI endpoint
        response = endpoint.predict(instances=[{
            "image": image_b64,
            "confidence_threshold": 0.5,
        }])
        
        # Find matching species
        predictions = response.predictions[0]['predictions']
        
        for pred in predictions:
            if pred['class_name'].lower() == expected_species.lower():
                return pred['confidence']
        
        return 0.0
    
    except Exception as e:
        print(f"Cloud verification failed: {e}")
        return 0.0


def trigger_notifications(alert: dict):
    """Send SMS/Push notifications for high-priority alerts"""
    # Get nearby recipients
    recipients = get_nearby_recipients(alert['coordinates'], radius_km=5)
    
    for recipient in recipients:
        if alert['priority'] == 'critical':
            # SMS + Push + Email
            send_sms(recipient, alert)
            send_push(recipient, alert)
        elif alert['priority'] == 'high':
            # Push only
            send_push(recipient, alert)


def get_nearby_recipients(coordinates: dict, radius_km: float) -> list:
    """Get recipients within radius"""
    # Simplified - in production, use geospatial queries
    recipients_ref = db.collection('recipients') \
        .where('active', '==', True) \
        .stream()
    
    return [doc.to_dict() for doc in recipients_ref]


def send_sms(recipient: dict, alert: dict):
    """Send SMS via Twilio"""
    import os
    from twilio.rest import Client
    
    client = Client(
        os.environ['TWILIO_SID'],
        os.environ['TWILIO_TOKEN']
    )
    
    message = f"🚨 {alert['species'].upper()} detected near {alert['location']}. Contact forest dept immediately."
    
    client.messages.create(
        body=message,
        from_='+1234567890',
        to=recipient['phone']
    )


def send_push(recipient: dict, alert: dict):
    """Send push notification via FCM"""
    import firebase_admin
    from firebase_admin import messaging
    
    if not firebase_admin._apps:
        firebase_admin.initialize_app()
    
    message = messaging.Message(
        notification=messaging.Notification(
            title=f"🚨 {alert['species'].upper()} Detected!",
            body=f"Near {alert['location']}",
            image=alert['image_url'],
        ),
        token=recipient['fcm_token'],
    )
    
    messaging.send(message)


def handle_heartbeat(request: Request) -> tuple:
    """Handle heartbeat from edge device"""
    payload = request.get_json()
    
    db.collection('camera_heartbeats').document(payload['camera_id']).set({
        'camera_id': payload['camera_id'],
        'timestamp': payload['timestamp'],
        'status': payload['status'],
        'cpu_temp': payload.get('cpu_temp'),
        'updated_at': datetime.utcnow().isoformat(),
    })
    
    return jsonify({'status': 'ok'}), 200
```

---

## **5. DEPLOYMENT (Super Simple)**

```bash
#!/bin/bash
# deploy_simple.sh

echo "=== Deploying Simplified Wildlife Eye ==="

# 1. Create GCS bucket
gsutil mb -l us-central1 gs://wildlife-eye-detections-prod

# 2. Deploy Cloud Function (GCS trigger)
gcloud functions deploy process-gcs-upload \
  --runtime python311 \
  --trigger-bucket wildlife-eye-detections-prod \
  --entry-point process_gcs_upload \
  --region us-central1 \
  --memory 512MB \
  --timeout 60s \
  --set-env-vars="ENABLE_CLOUD_VERIFICATION=false"

# 3. Deploy Cloud Function (HTTP trigger)
gcloud functions deploy process-http-detection \
  --runtime python311 \
  --trigger-http \
  --entry-point process_http_detection \
  --region us-central1 \
  --memory 512MB \
  --timeout 60s \
  --allow-unauthenticated \
  --set-env-vars="API_KEY=your-secret-key,ENABLE_CLOUD_VERIFICATION=false"

# 4. Deploy backend WebSocket service (Cloud Run)
cd services/backend
gcloud builds submit --tag gcr.io/wildlife-eye-prod/backend:v1.0
gcloud run deploy backend \
  --image gcr.io/wildlife-eye-prod/backend:v1.0 \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated
cd ..

# 5. Deploy custom model to Vertex AI
python deployment/deploy_to_vertex.py

# 6. Deploy web dashboard
cd website
gcloud builds submit --tag gcr.io/wildlife-eye-prod/web-dashboard:v1.0
gcloud run deploy web-dashboard \
  --image gcr.io/wildlife-eye-prod/web-dashboard:v1.0 \
  --platform managed \
  --region us-central1
cd ..

echo "=== Deployment Complete ==="
echo "No EMQX, no GKE cluster, no MQTT bridge!"
echo "Just: Edge → GCS → Cloud Function → Vertex AI → Dashboard"
```

---

## **6. COST COMPARISON: Before vs After**

| Component | With EMQX | Without EMQX | Savings |
|-----------|-----------|--------------|---------|
| **GKE (EMQX cluster)** | $300/month | $0 | ✅ $300 |
| **MQTT-Pub/Sub Bridge** | $50/month | $0 | ✅ $50 |
| **Cloud Functions** | $20/month | $20/month | $0 |
| **Cloud Run** | $50/month | $50/month | $0 |
| **GCS** | $150/month | $150/month | $0 |
| **Firestore** | $100/month | $100/month | $0 |
| **Vertex AI** | $500/month | $500/month | $0 |
| **Memorystore** | $200/month | $200/month | $0 |
| **Total** | **~$1,370/month** | **~$1,020/month** | ✅ **$350/month (25% savings)** |

---

## **7. DATA FLOW (Simplified)**

```
STEP 1: Edge Detection (on Jetson)
├── Camera captures frame
├── Custom YOLOv8 runs locally (30ms inference)
├── If animal detected (conf > threshold):
│   ├── Crop detection
│   ├── Upload to GCS with metadata
│   └── (Optional) HTTP call to Cloud Function
│
STEP 2: Cloud Processing
├── GCS event trigger OR HTTP call
├── Cloud Function executes:
│   ├── Check for duplicates (Firestore)
│   ├── (Optional) Verify with Vertex AI
│   ├── Store alert in Firestore
│   └── Trigger notifications (SMS/Push)
│
STEP 3: Real-Time Dashboard
├── Firestore real-time listener
├── WebSocket pushes to web/mobile clients
└── Dashboard updates instantly
```

---

## **8. WHEN YOU MIGHT WANT EMQX BACK**

Consider re-adding EMQX if:

| Scenario | Why EMQX Helps |
|----------|----------------|
| **1000+ cameras** | HTTP becomes inefficient at massive scale |
| **Bidirectional control** | Need to send commands to cameras (restart, config updates) |
| **Unreliable networks** | MQTT's QoS guarantees message delivery |
| **High-frequency telemetry** | Continuous video streaming (not just events) |
| **Edge-to-edge communication** | Cameras need to talk to each other |

**For Wildlife Eye with ~100 cameras detecting events only → HTTP is perfect.**

---

## **9. KEY BENEFITS OF SIMPLIFIED ARCHITECTURE**

✅ **50% less infrastructure** - No GKE cluster, no MQTT broker, no bridge  
✅ **25% cost savings** - $350/month less  
✅ **Simpler deployment** - Just Cloud Functions + Cloud Run  
✅ **Easier debugging** - Fewer moving parts  
✅ **Faster development** - Standard HTTP APIs  
✅ **Same reliability** - GCS + Cloud Functions are highly available  
✅ **Same performance** - End-to-end latency still < 3 seconds  

---

## **10. INTERVIEW TALKING POINT**

> *"I initially architected Wildlife Eye with EMQX MQTT broker on GKE for message routing. However, after analyzing the actual workload - only ~100-500 events per camera per day, unidirectional flow, no need for bidirectional control - I realized MQTT was over-engineering. I simplified the architecture to use direct HTTP uploads to GCS with event-triggered Cloud Functions. This eliminated the entire GKE cluster ($300/month), reduced operational complexity by 50%, and maintained the same reliability and performance. The edge device now just uploads an image to GCS with metadata, and GCS automatically triggers the Cloud Function for processing. This is a great example of choosing the right tool for the job rather than defaulting to complex infrastructure."*

---

This is the **simplest, most cost-effective production architecture** for Wildlife Eye. No EMQX, no MQTT, no GKE cluster - just clean, direct HTTP + event-driven processing.