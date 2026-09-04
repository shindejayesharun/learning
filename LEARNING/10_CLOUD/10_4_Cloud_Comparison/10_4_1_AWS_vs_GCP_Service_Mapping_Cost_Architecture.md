# AWS vs GCP Service Mapping & Multi-Cloud Architecture Strategy

---

## 1. AWS vs GCP Service Equivalency Matrix

| Domain | AWS Service | GCP Service | Architectural Differences |
| :--- | :--- | :--- | :--- |
| **Virtual Machines** | Amazon EC2 | Google Compute Engine (GCE) | GCP supports custom machine types (exact RAM/CPU ratios). |
| **Object Storage** | Amazon S3 | Google Cloud Storage (GCS) | Single global namespace in GCS vs Regional bucket namespaces in S3. |
| **Serverless Containers**| AWS App Runner / ECS | Google Cloud Run | Cloud Run supports true scale-to-zero and Knative API compatibility. |
| **Serverless FaaS** | AWS Lambda | Google Cloud Functions | AWS Lambda provisioned concurrency reduces cold starts. |
| **Kubernetes Engine** | Amazon EKS | Google Kubernetes Engine (GKE)| GKE Autopilot offers per-Pod pricing and automatic cluster lifecycle management. |
| **Relational Database** | Amazon RDS / Aurora | Google Cloud SQL / Spanner | Cloud Spanner provides global ACID transactions across regions without manual sharding. |
| **NoSQL Database** | Amazon DynamoDB | Google Firestore / Bigtable | Bigtable is optimized for heavy time-series telemetry; DynamoDB is multi-region key-value. |
| **Message Queue** | Amazon SQS / SNS | Google Cloud Pub/Sub | GCP Pub/Sub is global by default with built-in dead letter queues. |
| **Networking** | AWS Regional VPC | GCP Global VPC | GCP VPC subnets span regions globally within a single virtual network. |

---

## 2. Multi-Cloud Architecture Pattern: Hybrid Active-Active Strategy

```
                                  +---------------------------------------+
                                  |     Global Anycast DNS / Cloudflare   |
                                  +-------------------+-------------------+
                                                      |
                                     +----------------+----------------+
                                     |                                 |
                                     v                                 v
                        +------------------------+        +------------------------+
                        |  AWS Cloud (Primary)   |        |   GCP Cloud (Secondary)|
                        |                        |        |                        |
                        |  - Route53             |        |  - Cloud DNS           |
                        |  - ALB + ECS Fargate   |        |  - Cloud Run / GKE     |
                        |  - Aurora PostgreSQL   |        |  - Cloud SQL Postgres  |
                        +-----------+------------+        +-----------+------------+
                                    |                                 |
                                    +----------------+----------------+
                                                     |
                                                     v
                                       +----------------------------+
                                       |  Logical Replication Link  |
                                       |  (PostgreSQL Bucardo / CDC)|
                                       +----------------------------+
```

---

## 3. Cloud Cost Optimization Framework (FinOps)

### 3.1 Cost Reduction Tactics
1. **Commitment Models**: AWS Savings Plans (up to 72% discount) & GCP Committed Use Discounts (CUDs).
2. **Spot / Preemptible VMs**: Use AWS Spot Instances and GCP Spot VMs for stateless batch workloads (up to 80-90% savings).
3. **Automated Resource Scheduling**: Shut down non-production development environments during non-business hours via Lambda/Cloud Scheduler scripts.
