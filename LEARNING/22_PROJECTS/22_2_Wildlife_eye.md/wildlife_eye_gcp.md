# **Project 2: Wildlife Eye & Civic Eye (IoT + Computer Vision)**
## **Complete Low-Level Architecture with Latest 2026 Technologies**

---

## **1. PROBLEM STATEMENT & CONTEXT**

**Wildlife Eye:**
- Human-wildlife conflict causes ~500 deaths/year in India
- Forest departments need real-time detection of elephants, tigers, leopards near villages
- Alerts must reach officials and villagers within 2 minutes
- Cameras deployed in remote forests with poor connectivity

**Civic Eye:**
- Municipal corporations need automated detection of potholes, garbage, traffic violations
- Police need real-time monitoring of helmet violations, wrong-way driving
- Must handle 100+ cameras across a city
- Dashboard for resource dispatch

**Key Challenges:**
- Remote locations with intermittent connectivity
- Real-time processing (< 2 min alert latency)
- High accuracy (avoid false positives that cause alert fatigue)
- Cost-effective at scale (thousands of frames/day per camera)
- Multi-species detection (Wildlife) + multi-class detection (Civic)

---

## **2. FINAL ARCHITECTURE (2026 Production-Grade)**

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         EDGE LAYER (Remote Cameras)                         │
│                                                                             │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐                      │
│  │ IoT Camera   │  │ Edge Device  │  │ Local Cache  │                      │
│  │ (RTSP/ONVIF) │─▶│ (Jetson Nano │─▶│ (if offline) │                      │
│  │              │  │  / RPi 4)    │  │              │                      │
│  └──────────────┘  └──────┬───────┘  └──────────────┘                      │
│                           │                                                 │
│                           │ MQTT / RTSP                                     │
└───────────────────────────┼─────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                         INGESTION LAYER (GCP)                               │
│                                                                             │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐                      │
│  │ IoT Core /   │─▶│ Pub/Sub      │─▶│ Cloud        │                      │
│  │ MQTT Broker  │  │ (Topics per  │  │ Functions    │                      │
│  │              │  │  camera)     │  │ (Preprocess) │                      │
│  └──────────────┘  └──────────────┘  └──────┬───────┘                      │
│                                             │                               │
└─────────────────────────────────────────────┼───────────────────────────────┘
                                              │
                                              ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                         INFERENCE LAYER (GPU)                               │
│                                                                             │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐                      │
│  │ GKE (GPU     │  │ YOLOv8       │  │ Model        │                      │
│  │  Nodes:      │─▶│ Ensemble     │─▶│ Registry     │                      │
│  │  T4/A100)    │  │ (Wildlife +  │  │ (Vertex AI   │                      │
│  │              │  │  Civic)      │  │  Model       │                      │
│  │              │  │              │  │  Registry)   │                      │
│  └──────────────┘  └──────┬───────┘  └──────────────┘                      │
│                           │                                                 │
└───────────────────────────┼─────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                         EVENT PROCESSING                                    │
│                                                                             │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐                      │
│  │ Cloud        │─▶│ Firestore    │─▶│ Alert        │                      │
│  │ Functions    │  │ (Event Log)  │  │ Router       │                      │
│  │ (Post-proc)  │  │              │  │ (SMS/Push/   │                      │
│  │              │  │              │  │  Email)      │                      │
│  └──────────────┘  └──────────────┘  └──────┬───────┘                      │
│                                             │                               │
└─────────────────────────────────────────────┼───────────────────────────────┘
                                              │
                                              ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                         DASHBOARD & ANALYTICS                               │
│                                                                             │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐                      │
│  │ Real-time    │  │ BigQuery     │  │ Historical   │                      │
│  │ Dashboard    │  │ (Analytics)  │  │ Reports      │                      │
│  │ (WebSocket)  │  │              │  │              │                      │
│  └──────────────┘  └──────────────┘  └──────────────┘                      │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## **3. LAYER 1: EDGE DEVICES & CAMERAS**

### **3.1 Why This Hardware Stack?**

| Component | Choice | Why | Why Not Alternative |
|-----------|--------|-----|---------------------|
| **Camera** | Hikvision DS-2CD2T47G2-L | 4MP, IR night vision, ONVIF compliant, IP67 | Dahua (less reliable), Axis (expensive) |
| **Edge Device (Wildlife)** | NVIDIA Jetson Orin Nano | 40 TOPS AI performance, low power (15W), runs YOLOv8 at 30 FPS | Raspberry Pi 4 (too slow for real-time), Jetson Nano (older, 0.5 TFLOPS) |
| **Edge Device (Civic)** | Intel NUC i7 + eGPU | Higher throughput for multi-camera, easier maintenance | Jetson (limited ports), Custom PC (power-hungry) |
| **Connectivity** | 4G LTE + Satellite backup | Redundancy in remote areas | WiFi (unreliable in forests), Wired (impossible in remote) |

### **3.2 Edge Processing Code (Jetson Orin Nano)**

```python
# edge/wildlife_detector.py
import cv2
import numpy as np
from ultralytics import YOLO
import paho.mqtt.client as mqtt
import json
import time
from datetime import datetime
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class WildlifeEdgeDetector:
    def __init__(self, config_path: str = "config.yaml"):
        # Load config
        self.config = self._load_config(config_path)
        
        # Initialize YOLOv8 model (wildlife-specific)
        self.model = YOLO("models/wildlife_yolov8x.pt")
        
        # Species of interest (local wildlife)
        self.target_species = {
            "elephant": {"threshold": 0.75, "alert_priority": "high"},
            "tiger": {"threshold": 0.80, "alert_priority": "critical"},
            "leopard": {"threshold": 0.75, "alert_priority": "high"},
            "bear": {"threshold": 0.70, "alert_priority": "medium"},
            "wild_boar": {"threshold": 0.65, "alert_priority": "low"},
        }
        
        # MQTT client for cloud communication
        self.mqtt_client = mqtt.Client(client_id=f"wildlife_cam_{self.config['camera_id']}")
        self.mqtt_client.username_pw_set(
            self.config["mqtt_username"],
            self.config["mqtt_password"]
        )
        self.mqtt_client.connect(
            self.config["mqtt_broker"],
            port=8883,
            tls=True
        )
        
        # Local cache for offline mode
        self.offline_buffer = []
        self.max_buffer_size = 1000  # ~8 hours at 1 frame/min
        
        # Motion detection (skip frames with no movement)
        self.bg_subtractor = cv2.createBackgroundSubtractorMOG2(
            history=500,
            varThreshold=50,
            detectShadows=False
        )
        self.last_motion_time = 0
        self.motion_cooldown = 30  # seconds
        
        # Frame sampling (process every Nth frame to save compute)
        self.frame_skip = 15  # Process 1 frame every 15 frames (~2 FPS)
        self.frame_count = 0
        
        logger.info(f"Wildlife detector initialized for camera {self.config['camera_id']}")
    
    def process_stream(self, rtsp_url: str):
        """Main processing loop for RTSP stream"""
        cap = cv2.VideoCapture(rtsp_url)
        
        if not cap.isOpened():
            logger.error(f"Failed to open RTSP stream: {rtsp_url}")
            return
        
        logger.info(f"Processing stream: {rtsp_url}")
        
        while True:
            ret, frame = cap.read()
            if not ret:
                logger.warning("Frame read failed, reconnecting...")
                time.sleep(5)
                cap = cv2.VideoCapture(rtsp_url)
                continue
            
            self.frame_count += 1
            
            # Skip frames to reduce compute
            if self.frame_count % self.frame_skip != 0:
                continue
            
            # Motion detection (skip if no movement)
            if not self._detect_motion(frame):
                continue
            
            # Run YOLO inference
            detections = self._run_inference(frame)
            
            # Filter for target species
            animal_detections = self._filter_detections(detections)
            
            if animal_detections:
                # Animal detected! Send alert
                self._handle_detection(frame, animal_detections)
            
            # Periodic heartbeat (every 5 minutes)
            if int(time.time()) % 300 == 0:
                self._send_heartbeat()
    
    def _detect_motion(self, frame: np.ndarray) -> bool:
        """Detect if there's significant motion in the frame"""
        # Resize for faster processing
        small_frame = cv2.resize(frame, (640, 480))
        
        # Apply background subtraction
        fg_mask = self.bg_subtractor.apply(small_frame)
        
        # Remove noise
        kernel = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5))
        fg_mask = cv2.morphologyEx(fg_mask, cv2.MORPH_OPEN, kernel)
        
        # Calculate motion area
        motion_area = cv2.countNonZero(fg_mask)
        motion_ratio = motion_area / (640 * 480)
        
        # Threshold: at least 2% of frame must have motion
        if motion_ratio > 0.02:
            current_time = time.time()
            if current_time - self.last_motion_time > self.motion_cooldown:
                self.last_motion_time = current_time
                return True
        
        return False
    
    def _run_inference(self, frame: np.ndarray) -> list:
        """Run YOLOv8 inference on frame"""
        # Resize to model input size (640x640)
        input_frame = cv2.resize(frame, (640, 640))
        
        # Run inference
        results = self.model(
            input_frame,
            conf=0.5,  # Lower threshold for initial detection
            iou=0.45,  # NMS threshold
            imgsz=640,
            device=0,  # GPU
            verbose=False
        )
        
        # Extract detections
        detections = []
        for result in results:
            boxes = result.boxes
            for box in boxes:
                detections.append({
                    "class_id": int(box.cls[0]),
                    "class_name": self.model.names[int(box.cls[0])],
                    "confidence": float(box.conf[0]),
                    "bbox": box.xyxy[0].tolist(),  # [x1, y1, x2, y2]
                })
        
        return detections
    
    def _filter_detections(self, detections: list) -> list:
        """Filter detections for target species with confidence thresholds"""
        filtered = []
        
        for det in detections:
            species = det["class_name"].lower()
            
            if species in self.target_species:
                threshold = self.target_species[species]["threshold"]
                
                if det["confidence"] >= threshold:
                    filtered.append({
                        **det,
                        "alert_priority": self.target_species[species]["alert_priority"],
                    })
        
        return filtered
    
    def _handle_detection(self, frame: np.ndarray, detections: list):
        """Handle animal detection: save image, send alert"""
        timestamp = datetime.utcnow().isoformat()
        
        # Crop and save detection image
        for det in detections:
            x1, y1, x2, y2 = [int(coord) for coord in det["bbox"]]
            cropped = frame[y1:y2, x1:x2]
            
            # Encode as JPEG
            _, buffer = cv2.imencode(".jpg", cropped, [cv2.IMWRITE_JPEG_QUALITY, 85])
            image_bytes = buffer.tobytes()
            
            # Prepare alert payload
            alert = {
                "camera_id": self.config["camera_id"],
                "location": self.config["location"],
                "coordinates": self.config["coordinates"],  # {"lat": X, "lng": Y}
                "timestamp": timestamp,
                "species": det["class_name"],
                "confidence": det["confidence"],
                "alert_priority": det["alert_priority"],
                "image_base64": base64.b64encode(image_bytes).decode("utf-8"),
            }
            
            # Send to cloud
            self._send_alert(alert)
    
    def _send_alert(self, alert: dict):
        """Send alert to cloud via MQTT"""
        topic = f"wildlife/alerts/{self.config['camera_id']}"
        
        try:
            # Publish to MQTT
            self.mqtt_client.publish(
                topic,
                json.dumps(alert),
                qos=2,  # Guaranteed delivery
                retain=False
            )
            logger.info(f"Alert sent: {alert['species']} at {alert['timestamp']}")
        
        except Exception as e:
            logger.error(f"Failed to send alert: {e}")
            # Cache locally for retry
            self.offline_buffer.append(alert)
            
            if len(self.offline_buffer) > self.max_buffer_size:
                self.offline_buffer.pop(0)  # Remove oldest
            
            # Try to resend cached alerts
            self._retry_cached_alerts()
    
    def _retry_cached_alerts(self):
        """Retry sending cached alerts when connection restored"""
        if not self.offline_buffer:
            return
        
        if not self.mqtt_client.is_connected():
            return
        
        logger.info(f"Retrying {len(self.offline_buffer)} cached alerts")
        
        retry_buffer = []
        for alert in self.offline_buffer:
            try:
                topic = f"wildlife/alerts/{self.config['camera_id']}"
                self.mqtt_client.publish(
                    topic,
                    json.dumps(alert),
                    qos=2,
                    retain=False
                )
                logger.info(f"Retried alert: {alert['timestamp']}")
            except Exception as e:
                logger.error(f"Retry failed: {e}")
                retry_buffer.append(alert)
        
        self.offline_buffer = retry_buffer
    
    def _send_heartbeat(self):
        """Send periodic heartbeat to monitor edge device health"""
        heartbeat = {
            "camera_id": self.config["camera_id"],
            "timestamp": datetime.utcnow().isoformat(),
            "status": "online",
            "cpu_temp": self._get_cpu_temp(),
            "buffer_size": len(self.offline_buffer),
        }
        
        topic = f"wildlife/heartbeat/{self.config['camera_id']}"
        self.mqtt_client.publish(topic, json.dumps(heartbeat), qos=1)
    
    def _get_cpu_temp(self) -> float:
        """Get Jetson CPU temperature"""
        try:
            with open("/sys/devices/virtual/thermal/thermal_zone1/temp", "r") as f:
                temp = int(f.read().strip()) / 1000.0
                return temp
        except:
            return -1.0
    
    def _load_config(self, config_path: str) -> dict:
        """Load camera configuration"""
        import yaml
        with open(config_path, "r") as f:
            return yaml.safe_load(f)


if __name__ == "__main__":
    detector = WildlifeEdgeDetector("config.yaml")
    detector.process_stream("rtsp://admin:password@192.168.1.100:554/stream")
```

### **3.3 Why YOLOv8 Over Other Models?**

| Model | Speed (FPS) | Accuracy (mAP) | Size | Best For |
|-------|-------------|----------------|------|----------|
| **YOLOv8x** | 30 (Jetson Orin) | 53.9 | 68 MB | ✅ Best balance for edge |
| **YOLOv8n** | 80 (Jetson Orin) | 37.3 | 6 MB | Too low accuracy |
| **YOLOv5l** | 25 (Jetson Orin) | 49.0 | 46 MB | Older, less accurate |
| **EfficientDet** | 15 (Jetson Orin) | 51.0 | 45 MB | Slower, similar accuracy |
| **Faster R-CNN** | 5 (Jetson Orin) | 45.0 | 110 MB | Too slow for real-time |
| **RT-DETR** | 20 (Jetson Orin) | 52.0 | 50 MB | Newer, but less optimized for edge |

**Decision: YOLOv8x for best accuracy/speed tradeoff on edge devices.**

---

## **4. LAYER 2: CLOUD INGESTION (GCP IoT Core + Pub/Sub)**

### **4.1 Why This Stack?**

| Component | Choice | Why | Why Not Alternative |
|-----------|--------|-----|---------------------|
| **MQTT Broker** | GCP IoT Core | Managed, secure, scales to millions of devices | Mosquitto (self-managed), EMQX (complex) |
| **Message Queue** | Pub/Sub | Decouples edge from cloud, handles spikes, guaranteed delivery | Kafka (overkill for this scale), RabbitMQ (self-managed) |
| **Preprocessing** | Cloud Functions | Serverless, auto-scales, pay per invocation | Cloud Run (always-on cost), GKE (overkill) |

### **4.2 Pub/Sub Topic Structure**

```
wildlife/
├── alerts/
│   ├── camera_001/
│   ├── camera_002/
│   └── ...
├── heartbeat/
│   ├── camera_001/
│   └── ...
└── telemetry/
    └── camera_001/

civic/
├── frames/
│   ├── traffic_cam_001/
│   └── ...
├── events/
│   ├── pothole/
│   ├── garbage/
│   └── traffic_violation/
└── analytics/
    └── ...
```

### **4.3 Cloud Function: Preprocessing**

```python
# cloud_functions/preprocess_alert.py
import functions_framework
from cloudevents.http import CloudEvent
import base64
import json
import hashlib
from google.cloud import storage
from datetime import datetime

@functions_framework.cloud_event
def preprocess_wildlife_alert(cloud_event: CloudEvent):
    """
    Triggered by Pub/Sub message from edge device.
    Preprocesses alert: deduplication, validation, storage.
    """
    # Decode Pub/Sub message
    message = base64.b64decode(cloud_event.data["message"]["data"]).decode("utf-8")
    alert = json.loads(message)
    
    # Validate alert
    if not _validate_alert(alert):
        print(f"Invalid alert: {alert}")
        return
    
    # Deduplication (same species at same location within 5 minutes)
    if _is_duplicate(alert):
        print(f"Duplicate alert: {alert['species']} at {alert['timestamp']}")
        return
    
    # Save image to GCS
    image_url = _save_image_to_gcs(alert)
    
    # Prepare event for downstream processing
    event = {
        "event_id": hashlib.sha256(f"{alert['camera_id']}_{alert['timestamp']}".encode()).hexdigest(),
        "event_type": "wildlife_detection",
        "camera_id": alert["camera_id"],
        "location": alert["location"],
        "coordinates": alert["coordinates"],
        "timestamp": alert["timestamp"],
        "species": alert["species"],
        "confidence": alert["confidence"],
        "alert_priority": alert["alert_priority"],
        "image_url": image_url,
        "processed_at": datetime.utcnow().isoformat(),
    }
    
    # Publish to next Pub/Sub topic for inference/alerting
    _publish_to_next_stage(event)
    
    print(f"Processed alert: {event['event_id']}")

def _validate_alert(alert: dict) -> bool:
    """Validate alert structure and content"""
    required_fields = ["camera_id", "timestamp", "species", "confidence", "image_base64"]
    
    for field in required_fields:
        if field not in alert:
            return False
    
    # Confidence must be between 0 and 1
    if not (0 <= alert["confidence"] <= 1):
        return False
    
    return True

def _is_duplicate(alert: dict) -> bool:
    """Check if this is a duplicate alert (same species/location within 5 min)"""
    from google.cloud import firestore
    
    db = firestore.Client()
    
    # Query recent alerts from same camera
    recent_alerts = db.collection("wildlife_alerts") \
        .where("camera_id", "==", alert["camera_id"]) \
        .where("species", "==", alert["species"]) \
        .where("timestamp", ">=", _get_5_minutes_ago()) \
        .limit(1) \
        .stream()
    
    return len(list(recent_alerts)) > 0

def _save_image_to_gcs(alert: dict) -> str:
    """Save detection image to Google Cloud Storage"""
    storage_client = storage.Client()
    bucket = storage_client.bucket("wildlife-eye-detections")
    
    # Generate filename
    timestamp = alert["timestamp"].replace(":", "-").replace(".", "-")
    filename = f"{alert['camera_id']}/{timestamp}_{alert['species']}.jpg"
    
    # Decode and upload
    image_bytes = base64.b64decode(alert["image_base64"])
    blob = bucket.blob(filename)
    blob.upload_from_string(image_bytes, content_type="image/jpeg")
    
    # Return public URL (or signed URL for private access)
    return f"gs://wildlife-eye-detections/{filename}"

def _get_5_minutes_ago() -> str:
    """Get timestamp from 5 minutes ago"""
    from datetime import datetime, timedelta
    five_min_ago = datetime.utcnow() - timedelta(minutes=5)
    return five_min_ago.isoformat()

def _publish_to_next_stage(event: dict):
    """Publish processed event to next Pub/Sub topic"""
    from google.cloud import pubsub_v1
    
    publisher = pubsub_v1.PublisherClient()
    topic_path = publisher.topic_path("ap-gov-genai", "wildlife-events-processed")
    
    # Publish
    future = publisher.publish(
        topic_path,
        json.dumps(event).encode("utf-8"),
        event_type=event["event_type"],
        alert_priority=event["alert_priority"],
    )
    
    future.result()  # Wait for publish to complete
```

---

## **5. LAYER 3: INFERENCE ON GKE (GPU)**

### **5.1 Why GKE Over Alternatives?**

| Option | Pros | Cons | Verdict |
|--------|------|------|---------|
| **GKE (GPU nodes)** | Full control, auto-scaling, cost-effective at scale | Ops overhead | ✅ Winner for production |
| **Cloud Run (GPU)** | Serverless, easy | Limited GPU options, expensive | ⚠️ Good for dev/small scale |
| **Vertex AI Endpoints** | Managed, auto-scaling | Less flexible, expensive | ⚠️ Alternative |
| **Cloud Functions (GPU)** | Serverless | No GPU support yet | ❌ Not viable |

**Decision: GKE with T4 GPUs for cost-effectiveness at scale. Auto-scale based on queue depth.**

### **5.2 GKE Deployment (Kubernetes)**

```yaml
# k8s/inference-deployment.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: wildlife-inference
  namespace: wildlife-eye
spec:
  replicas: 3  # Start with 3, HPA will scale
  selector:
    matchLabels:
      app: wildlife-inference
  template:
    metadata:
      labels:
        app: wildlife-inference
    spec:
      nodeSelector:
        cloud.google.com/gke-accelerator: nvidia-tesla-t4
      containers:
      - name: inference
        image: gcr.io/ap-gov-genai/wildlife-inference:v1.2.3
        resources:
          limits:
            nvidia.com/gpu: 1
            memory: "8Gi"
            cpu: "4"
          requests:
            nvidia.com/gpu: 1
            memory: "4Gi"
            cpu: "2"
        env:
        - name: MODEL_PATH
          value: "gs://wildlife-eye-models/yolov8x-wildlife-v3.pt"
        - name: PUBSUB_SUBSCRIPTION
          value: "wildlife-events-processed-sub"
        - name: BATCH_SIZE
          value: "8"
        - name: CONFIDENCE_THRESHOLD
          value: "0.75"
        ports:
        - containerPort: 8080
        readinessProbe:
          httpGet:
            path: /health
            port: 8080
          initialDelaySeconds: 30
          periodSeconds: 10
        livenessProbe:
          httpGet:
            path: /health
            port: 8080
          initialDelaySeconds: 60
          periodSeconds: 30
---
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: wildlife-inference-hpa
  namespace: wildlife-eye
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: wildlife-inference
  minReplicas: 3
  maxReplicas: 20
  metrics:
  - type: Pods
    pods:
      metric:
        name: pubsub_pull_request_count  # Custom metric from Pub/Sub
      target:
        type: AverageValue
        averageValue: "100"  # Scale when avg queue depth > 100
```

### **5.3 Inference Service Code**

```python
# inference/wildlife_inference_service.py
from fastapi import FastAPI, BackgroundTasks
from pydantic import BaseModel
from ultralytics import YOLO
from google.cloud import storage, pubsub_v1
import cv2
import numpy as np
import torch
import logging
import asyncio
from typing import List
import json

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(title="Wildlife Inference Service")

class InferenceRequest(BaseModel):
    event_id: str
    image_url: str
    camera_id: str
    timestamp: str
    species: str  # Initial detection from edge
    confidence: float

class InferenceService:
    def __init__(self):
        # Load model from GCS
        self.model = self._load_model()
        
        # Species mapping (edge model classes → cloud model classes)
        self.species_map = {
            "elephant": "elephant",
            "tiger": "tiger",
            "leopard": "leopard",
            "bear": "bear",
            "wild_boar": "wild_boar",
            "deer": "deer",
            "monkey": "monkey",
        }
        
        # Secondary classifier for species verification
        self.secondary_classifier = self._load_secondary_classifier()
        
        logger.info("Inference service initialized")
    
    def _load_model(self) -> YOLO:
        """Load YOLOv8 model from GCS"""
        storage_client = storage.Client()
        bucket = storage_client.bucket("wildlife-eye-models")
        blob = bucket.blob("yolov8x-wildlife-v3.pt")
        
        # Download to local temp file
        local_path = "/tmp/yolov8x-wildlife-v3.pt"
        blob.download_to_filename(local_path)
        
        # Load model
        model = YOLO(local_path)
        
        # Move to GPU
        model.to("cuda" if torch.cuda.is_available() else "cpu")
        
        return model
    
    def _load_secondary_classifier(self):
        """Load secondary classifier for species verification"""
        # EfficientNet-B3 fine-tuned on wildlife species
        import torchvision.models as models
        model = models.efficientnet_b3(pretrained=False)
        model.classifier[1] = torch.nn.Linear(model.classifier[1].in_features, 10)
        
        # Load weights
        checkpoint = torch.load("/tmp/species_classifier.pt", map_location="cpu")
        model.load_state_dict(checkpoint)
        model.eval()
        
        return model
    
    async def verify_detection(self, request: InferenceRequest):
        """
        Secondary verification: confirm species with higher-accuracy model
        """
        # Download image from GCS
        image = self._download_image(request.image_url)
        
        # Run YOLOv8 inference (full frame)
        yolo_results = self.model(
            image,
            conf=0.6,
            iou=0.45,
            imgsz=640,
            device="cuda",
        )
        
        # Find matching species
        verified = False
        verified_confidence = 0.0
        
        for result in yolo_results:
            for box in result.boxes:
                class_name = self.model.names[int(box.cls[0])].lower()
                
                if class_name == request.species.lower():
                    verified = True
                    verified_confidence = float(box.conf[0])
                    break
        
        # If YOLO confirms, run secondary classifier on cropped region
        if verified:
            # Crop to detection bounding box
            x1, y1, x2, y2 = [int(coord) for coord in box.xyxy[0].tolist()]
            cropped = image[y1:y2, x1:x2]
            
            # Secondary classification
            secondary_conf = self._classify_species(cropped)
            
            # Final confidence: weighted average
            final_confidence = (verified_confidence * 0.6) + (secondary_conf * 0.4)
            
            return {
                "verified": True,
                "species": request.species,
                "confidence": final_confidence,
                "yolo_confidence": verified_confidence,
                "secondary_confidence": secondary_conf,
            }
        
        return {
            "verified": False,
            "species": None,
            "confidence": 0.0,
        }
    
    def _classify_species(self, cropped_image: np.ndarray) -> float:
        """Classify species using secondary classifier"""
        # Preprocess
        resized = cv2.resize(cropped_image, (224, 224))
        normalized = resized / 255.0
        tensor = torch.from_numpy(normalized).permute(2, 0, 1).unsqueeze(0).float()
        
        # Inference
        with torch.no_grad():
            output = self.secondary_classifier(tensor)
            probs = torch.softmax(output, dim=1)
        
        # Return confidence for detected species
        return float(probs.max())
    
    def _download_image(self, gs_url: str) -> np.ndarray:
        """Download image from GCS"""
        storage_client = storage.Client()
        
        # Parse gs://bucket/path
        parts = gs_url.replace("gs://", "").split("/", 1)
        bucket_name = parts[0]
        blob_path = parts[1]
        
        bucket = storage_client.bucket(bucket_name)
        blob = bucket.blob(blob_path)
        
        # Download
        image_bytes = blob.download_as_bytes()
        
        # Decode
        nparr = np.frombuffer(image_bytes, np.uint8)
        image = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
        
        return image

# Initialize service
inference_service = InferenceService()

@app.post("/verify")
async def verify_endpoint(request: InferenceRequest, background_tasks: BackgroundTasks):
    """Verify detection endpoint"""
    result = await inference_service.verify_detection(request)
    
    # If verified, trigger alert workflow
    if result["verified"] and result["confidence"] > 0.75:
        background_tasks.add_task(trigger_alert_workflow, request, result)
    
    return result

async def trigger_alert_workflow(request: InferenceRequest, verification: dict):
    """Trigger alert workflow (SMS, push notifications, dashboard update)"""
    from google.cloud import pubsub_v1
    
    publisher = pubsub_v1.PublisherClient()
    topic_path = publisher.topic_path("ap-gov-genai", "wildlife-alerts-final")
    
    alert_payload = {
        "event_id": request.event_id,
        "camera_id": request.camera_id,
        "timestamp": request.timestamp,
        "species": verification["species"],
        "confidence": verification["confidence"],
        "image_url": request.image_url,
        "alert_priority": "high" if verification["confidence"] > 0.85 else "medium",
    }
    
    publisher.publish(
        topic_path,
        json.dumps(alert_payload).encode("utf-8"),
    )
    
    logger.info(f"Alert triggered: {alert_payload['event_id']}")

@app.get("/health")
async def health():
    """Health check endpoint"""
    return {"status": "healthy", "model_loaded": inference_service.model is not None}
```

---

## **6. LAYER 4: ALERT ROUTING & NOTIFICATION**

### **6.1 Why This Stack?**

| Component | Choice | Why | Why Not Alternative |
|-----------|--------|-----|---------------------|
| **SMS Gateway** | Twilio + GCP SMS | Reliable, global reach, delivery receipts | AWS SNS (less reliable in India), Direct carrier (complex) |
| **Push Notifications** | Firebase Cloud Messaging (FCM) | Free, reliable, Android/iOS support | OneSignal (paid), APNS directly (complex) |
| **Email** | SendGrid | High deliverability, templates | GCP SMTP (low deliverability), AWS SES (similar) |
| **Alert Routing** | Cloud Functions | Serverless, integrates with all services | Custom service (overhead) |

### **6.2 Alert Routing Logic**

```python
# cloud_functions/alert_router.py
import functions_framework
from cloudevents.http import CloudEvent
import base64
import json
from google.cloud import firestore, pubsub_v1
import requests
from datetime import datetime

@functions_framework.cloud_event
def route_wildlife_alert(cloud_event: CloudEvent):
    """
    Route wildlife alert to appropriate recipients based on location and priority
    """
    # Decode message
    message = base64.b64decode(cloud_event.data["message"]["data"]).decode("utf-8")
    alert = json.loads(message)
    
    # Get nearby recipients (within 5km radius)
    recipients = get_nearby_recipients(alert["coordinates"], radius_km=5)
    
    # Route based on priority
    if alert["alert_priority"] == "critical":
        # Tiger/leopard: immediate SMS + push + email to all
        send_immediate_alert(alert, recipients)
    elif alert["alert_priority"] == "high":
        # Elephant/bear: SMS + push to forest officials, email to villagers
        send_high_priority_alert(alert, recipients)
    else:
        # Wild boar/deer: push notification only
        send_low_priority_alert(alert, recipients)
    
    # Log to Firestore
    log_alert(alert, recipients)

def get_nearby_recipients(coordinates: dict, radius_km: float) -> list:
    """Get recipients within radius using geospatial query"""
    db = firestore.Client()
    
    # Firestore geospatial query (requires geospatial index)
    # Note: Firestore doesn't natively support geospatial queries,
    # so we use a workaround with latitude/longitude ranges
    
    lat = coordinates["lat"]
    lng = coordinates["lng"]
    
    # Approximate degrees per km (rough calculation)
    lat_offset = radius_km / 111.0
    lng_offset = radius_km / (111.0 * abs(__import__('math').cos(__import__('math').radians(lat))))
    
    recipients_ref = db.collection("recipients") \
        .where("lat", ">=", lat - lat_offset) \
        .where("lat", "<=", lat + lat_offset) \
        .where("lng", ">=", lng - lng_offset) \
        .where("lng", "<=", lng + lng_offset) \
        .stream()
    
    recipients = []
    for doc in recipients_ref:
        recipient = doc.to_dict()
        # Calculate actual distance
        distance = calculate_distance(lat, lng, recipient["lat"], recipient["lng"])
        
        if distance <= radius_km:
            recipients.append({
                **recipient,
                "distance_km": distance,
            })
    
    return recipients

def calculate_distance(lat1, lng1, lat2, lng2) -> float:
    """Calculate distance between two coordinates using Haversine formula"""
    import math
    
    R = 6371  # Earth radius in km
    
    dlat = math.radians(lat2 - lat1)
    dlng = math.radians(lng2 - lng1)
    
    a = (math.sin(dlat / 2) ** 2 +
         math.cos(math.radians(lat1)) * math.cos(math.radians(lat2)) *
         math.sin(dlng / 2) ** 2)
    
    c = 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))
    
    return R * c

def send_immediate_alert(alert: dict, recipients: list):
    """Send immediate alert (SMS + push + email)"""
    message = f"🚨 URGENT: {alert['species'].capitalize()} detected near {alert['camera_id']}. Stay alert and contact forest department immediately. Image: {alert['image_url']}"
    
    for recipient in recipients:
        # SMS
        if recipient.get("phone"):
            send_sms(recipient["phone"], message)
        
        # Push notification
        if recipient.get("fcm_token"):
            send_push_notification(recipient["fcm_token"], alert)
        
        # Email (for officials only)
        if recipient.get("role") == "forest_official" and recipient.get("email"):
            send_email(recipient["email"], alert)

def send_high_priority_alert(alert: dict, recipients: list):
    """Send high priority alert (SMS + push to officials, email to villagers)"""
    for recipient in recipients:
        if recipient.get("role") == "forest_official":
            # SMS + push
            if recipient.get("phone"):
                send_sms(recipient["phone"], f"⚠️ {alert['species'].capitalize()} detected near {alert['camera_id']}")
            if recipient.get("fcm_token"):
                send_push_notification(recipient["fcm_token"], alert)
        else:
            # Email only for villagers
            if recipient.get("email"):
                send_email(recipient["email"], alert)

def send_low_priority_alert(alert: dict, recipients: list):
    """Send low priority alert (push only)"""
    for recipient in recipients:
        if recipient.get("fcm_token"):
            send_push_notification(recipient["fcm_token"], alert)

def send_sms(phone: str, message: str):
    """Send SMS via Twilio"""
    import os
    from twilio.rest import Client
    
    account_sid = os.environ["TWILIO_ACCOUNT_SID"]
    auth_token = os.environ["TWILIO_AUTH_TOKEN"]
    client = Client(account_sid, auth_token)
    
    client.messages.create(
        body=message,
        from_="+1234567890",  # Twilio number
        to=phone
    )

def send_push_notification(fcm_token: str, alert: dict):
    """Send push notification via FCM"""
    import firebase_admin
    from firebase_admin import messaging
    
    if not firebase_admin._apps:
        firebase_admin.initialize_app()
    
    message = messaging.Message(
        notification=messaging.Notification(
            title=f"{alert['species'].capitalize()} Detected",
            body=f"Near {alert['camera_id']}",
            image=alert["image_url"],
        ),
        data={
            "event_id": alert["event_id"],
            "species": alert["species"],
            "image_url": alert["image_url"],
        },
        token=fcm_token,
        android=messaging.AndroidConfig(
            priority="high",
            notification=messaging.AndroidNotification(
                channel_id="wildlife_alerts",
            ),
        ),
    )
    
    messaging.send(message)

def send_email(email: str, alert: dict):
    """Send email via SendGrid"""
    import os
    from sendgrid import SendGridAPIClient
    from sendgrid.helpers.mail import Mail
    
    message = Mail(
        from_email="alerts@wildlifeye