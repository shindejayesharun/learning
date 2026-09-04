# Cloud Native Concepts, Computing Models & Shared Security

---

## 1. Cloud Computing Service Models (IaaS vs PaaS vs SaaS vs Serverless)

Cloud computing abstracts infrastructure complexity across distinct architectural layers:

```
+-----------------------------------------------------------------------------------+
|                        Cloud Service Model Breakdown                              |
+-----------------------------------------------------------------------------------+
| Component / Layer      | IaaS (EC2/GCE) | PaaS (Beanstalk) | FaaS (Lambda/CloudRun)|
+------------------------+----------------+------------------+----------------------+
| Applications           | Customer       | Customer         | Customer             |
| Data & State           | Customer       | Customer         | Customer             |
| Runtime Environment    | Customer       | Cloud Provider   | Customer (Container) |
| Middleware             | Customer       | Cloud Provider   | Cloud Provider       |
| Operating System (OS)  | Customer       | Cloud Provider   | Cloud Provider       |
| Virtualization         | Cloud Provider | Cloud Provider   | Cloud Provider       |
| Physical Hardware      | Cloud Provider | Cloud Provider   | Cloud Provider       |
| Networking & Datacenter| Cloud Provider | Cloud Provider   | Cloud Provider       |
+-----------------------------------------------------------------------------------+
```

---

## 2. The 12-Factor App Methodology for Cloud-Native Microservices

Cloud-native applications conform to the 12-Factor App pattern for scalability and disposability:

1. **Codebase**: Single Git repository per microservice, tracking multiple deployments.
2. **Dependencies**: Explicitly declare and isolate dependencies (`requirements.txt`, `package.json`, Docker images).
3. **Config**: Store environment variables (`process.env`, `os.environ`) outside the code.
4. **Backing Services**: Treat databases, message brokers, and SMTP servers as attached resources.
5. **Build, Release, Run**: Strictly separate build stage (compile), release stage (combine with config), and run stage.
6. **Processes**: Execute app as one or more **stateless** processes. Session data stored in Redis/Memcached.
7. **Port Binding**: Export services via HTTP/gRPC port binding (`uvicorn main:app --port 8000`).
8. **Concurrency**: Scale out via process model (horizontal scaling via auto-scaling groups).
9. **Disposability**: Fast startup times and graceful shutdown on `SIGTERM`.
10. **Dev/Prod Parity**: Keep development, staging, and production environments as similar as possible.
11. **Logs**: Treat logs as unbuffered event streams routed to stdout/stderr.
12. **Admin Processes**: Run admin/maintenance tasks as one-off processes.

---

## 3. High Availability (HA), Disaster Recovery (DR) & RTO / RPO

### 3.1 Multi-AZ vs Multi-Region Architecture
- **Multi-AZ**: Protects against datacenter hardware/power failures within a single region (Latency < 2ms).
- **Multi-Region**: Protects against entire geographic cloud region outages (Cross-region replication).

### 3.2 RTO and RPO Metrics

```
  [Incident Occurs]
--------+--------------------------+--------------------------> Time
        |                          |
        |<------ RPO Period ------->|
        | (Data Loss Boundary)     |
        |                          |<----- RTO Period ----->|
        |                          | (Downtime Boundary)    |
   [Last Backup]              [Disaster]               [Service Restored]
```

- **Recovery Point Objective (RPO)**: Maximum acceptable duration of data loss measured in time.
- **Recovery Time Objective (RTO)**: Maximum acceptable duration of application downtime.

---

## 4. Shared Responsibility Security Model & Zero Trust

```
+-------------------------------------------------------------------------------+
|                       AWS & GCP Shared Responsibility                         |
+-------------------------------------------------------------------------------+
| CUSTOMER RESPONSIBILITY:                                                      |
|  - Customer Data Encryption (In-Transit & At-Rest)                            |
|  - IAM Policies, User Access Control, MFA Enforcement                         |
|  - OS Patches (for IaaS EC2/GCE instances)                                    |
|  - Network Firewall Rules (Security Groups, VPC Route Tables)                 |
|  - Application Source Code & Dependencies                                     |
+-------------------------------------------------------------------------------+
| CLOUD PROVIDER RESPONSIBILITY:                                                |
|  - Physical Datacenter Security & Power                                       |
|  - Storage & Compute Hardware Infrastructure                                  |
|  - Hypervisor Layer & Virtualization Software                                 |
|  - Edge Networking & Global Fiber Infrastructure                              |
+-------------------------------------------------------------------------------+
```

---

## 5. Implementation Example: Python Cloud-Native Health & Environment Validation

```python
import os
import sys
import signal
import logging
from fastapi import FastAPI, HTTPException, status

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')
logger = logging.getLogger("cloud-native-app")

app = FastAPI(title="Cloud Native Microservice")

# 12-Factor Rule 3: Config via Environment Variables
DATABASE_URL = os.getenv("DATABASE_URL")
REDIS_URL = os.getenv("REDIS_URL")

@app.on_event("startup")
async def validate_environment():
    if not DATABASE_URL or not REDIS_URL:
        logger.critical("FATAL: Missing required environment variables (DATABASE_URL or REDIS_URL)")
        sys.exit(1)
    logger.info("Environment variables validated successfully.")

# 12-Factor Rule 9: Disposability (Graceful Shutdown)
def handle_sigterm(*args):
    logger.info("SIGTERM received. Cleaning up connections & shutting down gracefully...")
    sys.exit(0)

signal.signal(signal.SIGTERM, handle_sigterm)

@app.get("/healthz", status_code=status.HTTP_200_OK)
async def health_check():
    """Liveness probe endpoint for Kubernetes / Cloud Run / ECS ALB target groups."""
    return {"status": "HEALTHY", "service": "payment-api", "version": os.getenv("APP_VERSION", "1.0.0")}

@app.get("/ready", status_code=status.HTTP_200_OK)
async def readiness_check():
    """Readiness probe endpoint ensuring backing services are reachable."""
    # Simulate DB check
    db_connected = True 
    if not db_connected:
        raise HTTPException(status_code=503, detail="Database connection unavailable")
    return {"status": "READY"}
```
