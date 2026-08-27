
# 🚀 Comprehensive Google Cloud Platform (GCP) Learning Roadmap
## Deep-Dive Guide for Cloud Professionals

---

## 📋 Table of Contents
1. [Phase 1: GCP Fundamentals & Account Setup](#phase-1)
2. [Phase 2: Core Compute Services](#phase-2)
3. [Phase 3: Storage & Database Services](#phase-3)
4. [Phase 4: Networking & Content Delivery](#phase-4)
5. [Phase 5: Security, Identity & Compliance](#phase-5)
6. [Phase 6: Serverless & Containerization](#phase-6)
7. [Phase 7: DevOps & CI/CD](#phase-7)
8. [Phase 8: Monitoring, Logging & Observability](#phase-8)
9. [Phase 9: Data Analytics & Big Data](#phase-9)
10. [Phase 10: AI & Machine Learning](#phase-10)
11. [Phase 11: Advanced Topics](#phase-11)
12. [Phase 12: Certification Path](#phase-12)

---

## Phase 1: GCP Fundamentals & Account Setup (Week 1-2)

### 1.1 GCP Account Setup & Management
- **Creating GCP Account**: Free Tier ($300 credit for 90 days), Always Free tier
- **Google Cloud Console**: Web-based interface, Cloud Shell (browser-based terminal)
- **Cloud SDK (gcloud CLI)**: Installation, configuration (`gcloud init`, `gcloud config`), projects, zones, regions
- **Resource Hierarchy**: Organization > Folders > Projects > Resources
- **Billing & Cost Management**: Billing accounts, budgets, alerts, cost export to BigQuery
- **Quotas & Limits**: Project quotas, quota increase requests
- **Cloud APIs**: Enabling APIs, API keys, OAuth 2.0 credentials

### 1.2 GCP Global Infrastructure
- **Regions & Zones**: 37+ regions, 100+ zones worldwide
- **Multi-Region Services**: Cloud Storage multi-regions, BigQuery multi-region, Cloud Spanner multi-region
- **Network Edge Points**: Google's private global fiber network, edge caching
- **Network Service Tiers**: Premium Tier (Google's private network) vs Standard Tier (public internet)
- **Sustainability**: Carbon-free energy, carbon footprint reporting

### 1.3 GCP Resource Management
- **Projects**: Project ID, project number, project name, labels
- **Folders**: Organizational grouping, policy inheritance
- **Organizations**: Cloud Identity/Workspace integration, organization policies
- **Resource Manager API**: Programmatic resource management
- **Cloud Asset Inventory**: Real-time asset tracking, resource search
- **Tag Manager**: Resource tagging for cost allocation and management

### 1.4 Cloud IAM (Identity and Access Management) - Basics
- **Principals**: Users, service accounts, groups, domains, allAuthenticatedUsers, allUsers
- **Roles**: 
  - Basic roles: Owner, Editor, Viewer, Billing Admin
  - Predefined roles: Service-specific granular roles
  - Custom roles: User-defined role combinations
- **Policies**: IAM policy structure (bindings, members, roles, conditions)
- **Service Accounts**: 
  - Default service accounts, user-managed service accounts
  - Service account keys, key rotation best practices
  - Workload Identity Federation (access without service account keys)
  - Impersonation
- **IAM Conditions**: Attribute-based access control (time, resource tags, request attributes)
- **Policy Analyzer**: IAM policy analysis and troubleshooting
- **Recommender**: IAM role recommendations based on usage

### 1.5 Google Cloud Architecture Framework
- **Four Pillars**: Operational Excellence, Security, Reliability, Performance, Cost Optimization, Sustainability
- **Architecture Diagramming**: Cloud Architecture Diagramming Tool
- **Reference Architectures**: Solutions catalog, architecture center
- **Design Patterns**: Microservices, event-driven, batch processing, streaming

### AWS Comparison:
| GCP | AWS |
|-----|-----|
| Google Cloud Console | AWS Management Console |
| Cloud Shell | CloudShell |
| gcloud CLI | AWS CLI |
| Resource Hierarchy (Org > Folders > Projects) | AWS Organizations > OUs > Accounts |
| Cloud IAM | AWS IAM |
| Service Accounts | IAM Roles/Users |
| Workload Identity Federation | IAM Roles with External ID |
| Cloud Asset Inventory | AWS Config / Resource Explorer |
| Network Service Tiers | N/A (AWS uses single network tier) |

---

## Phase 2: Core Compute Services (Week 3-5)

### 2.1 Compute Engine (IaaS)
- **Machine Types**:
  - General-purpose: E2 (cost-optimized), N2, N2D, N1
  - Compute-optimized: C2, C2D, C3
  - Memory-optimized: M1, M2, M3
  - Accelerator-optimized: A2 (NVIDIA A100), A3 (NVIDIA H100), G2 (NVIDIA L4)
  - Confidential Computing: N2D, C2D with AMD SEV
- **Disks**:
  - Boot disks: Standard persistent, Balanced persistent, SSD persistent, Extreme persistent
  - Local SSDs: High-performance ephemeral storage
  - Hyperdisk: Next-gen block storage (Extreme, Balanced, Throughput)
  - Disk encryption: Google-managed keys, Customer-managed keys (CMEK), Customer-supplied keys (CSEK)
- **Instance Templates & Instance Groups**:
  - Managed Instance Groups (MIGs): Autohealing, autoscaling, rolling updates
  - Unmanaged Instance Groups
  - Regional MIGs: Multi-zone distribution
  - Stateful MIGs: Persistent state across recreations
- **Sole-Tenant Nodes**: Dedicated physical servers
- **Preemptible VMs & Spot VMs**: Cost-saving options (60-91% discount)
- **Committed Use Discounts (CUDs)**: 1-year and 3-year commitments
- **Sustained Use Discounts**: Automatic discounts for running instances
- **Live Migration**: Zero-downtime maintenance
- **Instance Schedules**: Start/stop automation
- **OS Login**: SSH key management via IAM
- **Serial Console**: Troubleshooting access
- **Guest Attributes & Metadata**: Instance metadata service

### 2.2 App Engine (PaaS)
- **Standard Environment**: 
  - Runtimes: Python, Java, Node.js, PHP, Ruby, Go
  - Sandbox constraints, automatic scaling, free daily quota
  - Instance classes: F1, F2, F4, F4_1G, B1, B2, B4, B4_1G, B8
- **Flexible Environment**: 
  - Custom runtimes via Docker
  - Manual and automatic scaling
  - Health checks, deployment strategies
- **Services & Versions**: Microservices architecture, traffic splitting
- **Cron Jobs**: Scheduled tasks via cron.yaml
- **Task Queues**: Push queues, pull queues
- **Memcache**: Shared in-memory cache
- **Firebase Hosting Integration**: Static content delivery

### 2.3 Cloud Functions (Serverless Compute)
- **Generations**: 
  - 1st Gen: Original Cloud Functions
  - 2nd Gen: Cloud Run-based, longer timeouts, larger instances, traffic splitting
- **Triggers**: HTTP, Cloud Storage, Pub/Sub, Firestore, Firebase, Eventarc
- **Runtime Environments**: Node.js, Python, Go, Java, Ruby, PHP, .NET
- **Concurrency**: 1st Gen (1 per instance) vs 2nd Gen (up to 1000 per instance)
- **VPC Connector**: Private network access
- **Environment Variables & Secrets**: Integration with Secret Manager
- **Cloud Functions Framework**: Local development and testing

### 2.4 Cloud Run (Serverless Containers)
- **Fully Managed**: Stateless containers, auto-scaling to zero
- **Cloud Run for Anthos**: On-premises and multi-cloud deployment
- **Container Requirements**: Stateless, listen on PORT, handle concurrent requests
- **Services & Jobs**: 
  - Services: HTTP endpoints, continuous running
  - Jobs: One-time tasks, batch processing
- **Revisions & Traffic Splitting**: Canary deployments, blue-green
- **VPC Access**: Direct VPC egress, VPC connector
- **Custom Domains & TLS**: Automatic certificate management
- **Integrations**: Cloud Build, Eventarc, Cloud Monitoring
- **CPU Allocation**: CPU always allocated vs request-based
- **Min/Max Instances**: Scale boundaries
- **Execution Environment**: First generation vs Second generation

### 2.5 Google Kubernetes Engine (GKE)
- **Cluster Modes**:
  - Standard: Manual node management
  - Autopilot: Fully managed nodes, pay per pod
- **Cluster Types**: Zonal, regional, private, public
- **Node Pools**: Multiple machine types, auto-scaling, auto-repair, auto-upgrade
- **Networking**:
  - VPC-native clusters (Alias IP)
  - Private clusters (master authorized networks)
  - Network policies (Calico)
- **Security**:
  - Workload Identity: Kubernetes service accounts to GCP service accounts
  - Binary Authorization: Deploy-time policy enforcement
  - Shielded GKE Nodes: Secure Boot, Integrity Monitoring
  - Confidential GKE Nodes: Memory encryption
- **Autoscaling**:
  - Cluster Autoscaler: Node pool scaling
  - Horizontal Pod Autoscaler (HPA): Pod scaling
  - Vertical Pod Autoscaler (VPA): Resource recommendation
  - Node Auto-Provisioning: Automatic node pool creation
- **Addons**: 
  - HTTP Load Balancing (Ingress)
  - Managed Service for Prometheus
  - GKE Backup for DR
  - Config Connector (Kubernetes to GCP resources)
- **Advanced Features**:
  - Multi-cluster Ingress
  - Config Sync (GitOps)
  - Policy Controller (OPA/Gatekeeper)
  - GKE Enterprise (Anthos)
  - Cluster Director (HPC/AI cluster management)

### 2.6 Batch & HPC
- **Batch**: Fully managed batch job scheduling
- **Cloud HPC Toolkit**: High-performance computing deployment
- **Parallelstore**: High-performance parallel file storage
- **Cluster Director**: AI/HPC cluster lifecycle management (GA 2026)

### AWS Comparison:
| GCP | AWS |
|-----|-----|
| Compute Engine | EC2 |
| Persistent Disk | EBS |
| Local SSD | Instance Store |
| Filestore | EFS |
| MIGs | Auto Scaling Groups |
| App Engine | Elastic Beanstalk |
| Cloud Functions | Lambda |
| Cloud Run | App Runner / Fargate |
| GKE | EKS |
| Batch | AWS Batch |

---

## Phase 3: Storage & Database Services (Week 6-8)

### 3.1 Cloud Storage (Object Storage)
- **Storage Classes**:
  - Standard: Frequently accessed data
  - Nearline: Infrequently accessed (30+ days minimum)
  - Coldline: Rarely accessed (90+ days minimum)
  - Archive: Long-term archival (365+ days minimum)
  - Autoclass: Automatic class transitions
- **Buckets**: 
  - Naming, locations (region, dual-region, multi-region)
  - Uniform vs Fine-grained access control
  - Object Versioning, Object Retention, Object Holds (eventual/ temporary)
  - Lifecycle Management: Transition and delete rules
  - Bucket Lock: WORM (Write Once Read Many)
  - Requester Pays: Charge download to requester
- **Objects**: 
  - Metadata, content types, cache control
  - Composite objects, parallel uploads
  - Object Composition
- **Access Control**: 
  - IAM policies, ACLs (legacy), Signed URLs, Signed Policy Documents
  - Bucket Policy Only, Uniform bucket-level access
- **Features**:
  - Cloud Storage FUSE: Mount buckets as filesystems
  - Storage Transfer Service: Data migration from S3, Azure, on-premises
  - Transfer Appliance: Physical data transfer
  - Object Composition: Large file assembly
  - Pub/Sub Notifications: Event-driven workflows
  - Cloud CDN Integration: Edge caching
  - Dual-Region Buckets: High availability across two regions
  - Turbo Replication: Fast replication for dual-region buckets

### 3.2 Cloud SQL (Managed Relational Databases)
- **Supported Engines**: MySQL, PostgreSQL, SQL Server
- **Instance Types**: Shared-core, Standard, High-memory, High-core
- **Storage**: SSD and HDD, automatic storage increase
- **High Availability**: Regional instances with automatic failover
- **Read Replicas**: Cross-region, same-region read replicas
- **Backup & Recovery**: Automated backups, point-in-time recovery, on-demand backups
- **Maintenance**: Maintenance windows, deny maintenance periods
- **Private IP & Public IP**: VPC peering for private access
- **Cloud SQL Auth Proxy**: Secure connection without whitelisting IPs
- **Database Migration Service (DMS)**: Homogeneous and heterogeneous migrations
- **Cloud SQL Insights**: Query performance monitoring
- **AlloyDB**: PostgreSQL-compatible, high-performance (separate service)

### 3.3 Cloud Spanner (Globally Distributed SQL)
- **Architecture**: True horizontal scaling, strong consistency, synchronous replication
- **Instance Configuration**: Regional vs multi-region
- **Database Features**: 
  - Interleaved tables, secondary indexes, foreign keys
  - Generated columns, check constraints
  - Partition tokens for large reads
- **Performance**: 
  - Processing units (PUs) and nodes
  - Query optimizer, query execution plans
- **Backup & Recovery**: Backup schedules, point-in-time recovery
- **Spanner Omni**: Multi-cloud Spanner (on-prem, AWS, Azure) - announced 2026
- **Use Cases**: Financial trading, gaming leaderboards, global inventory

### 3.4 Firestore (NoSQL Document Database)
- **Modes**:
  - Native Mode: Document collections, real-time sync, mobile/web SDKs
  - Datastore Mode: Entity groups, ancestor queries, legacy compatibility
- **Data Model**: Documents, collections, subcollections
- **Queries**: Compound queries, range filters, array membership
- **Indexes**: Single-field, composite, array, vector search indexes
- **Security Rules**: Firebase-style security rules
- **Transactions**: Atomic operations, batched writes
- **Real-time Listeners**: Live data synchronization
- **Data Bundles**: Offline data packaging
- **Use Cases**: Mobile apps, real-time collaboration, user sessions

### 3.5 Cloud Bigtable (Wide-Column NoSQL)
- **Architecture**: HBase-compatible, petabyte-scale, low-latency
- **Instances, Clusters, Nodes**: Scaling and replication
- **Tables & Column Families**: Data organization
- **Performance**: SSD vs HDD nodes, replication for read throughput
- **Dataflow Integration**: Batch reads/writes
- **Use Cases**: IoT time-series, financial data, ad tech, graph data

### 3.6 Cloud Memorystore (Managed Redis/Memcached)
- **Redis**: 
  - Standard (single node) and Basic tiers
  - High Availability (replica node, automatic failover)
  - Read replicas for scale-out
  - Redis versions, persistence (RDB, AOF)
  - Redis Cluster: Sharded clusters for higher performance
- **Memcached**: Multithreaded, high-performance caching
- **Use Cases**: Session storage, real-time analytics, caching layer

### 3.7 Filestore (Managed NFS)
- **Tiers**: Basic, Basic HDD, High Scale, Enterprise
- **Performance**: Sequential and random IOPS, throughput
- **Snapshots**: Point-in-time backups
- **Use Cases**: Media rendering, genomics, analytics, home directories

### 3.8 Cloud BigQuery (Data Warehouse)
- **Serverless Architecture**: No infrastructure management, automatic scaling
- **Storage & Compute Separation**: Independent scaling
- **Data Types**: Standard SQL types, nested/repeated fields, GEOGRAPHY, JSON, VECTOR
- **Query Features**:
  - Standard SQL, legacy SQL (deprecated)
  - Partitioning: Time-unit, integer range, ingestion-time
  - Clustering: Column-based sorting for cost/performance
  - Materialized Views: Pre-computed query results
  - Search Indexes: Full-text search
  - Vector Search: Similarity search for AI/ML
- **BigQuery ML**: Train models with SQL (linear regression, logistic regression, K-means, DNN, XGBoost, etc.)
- **BigQuery BI Engine**: In-memory analysis for dashboards
- **BigQuery Omni**: Query data in AWS S3 and Azure Blob without moving it
- **BigQuery Connected Sheets**: Spreadsheet integration
- **Data Transfer Service**: Automated data ingestion
- **Streaming Inserts**: Real-time data ingestion
- **Storage API**: High-throughput reads for Spark, Dataflow
- **Editions**: Standard, Enterprise, Enterprise Plus
- **Slot Reservations**: Dedicated query processing capacity
- **Cost Controls**: Flat-rate pricing, on-demand pricing, maximum bytes billed
- **Agentic Features (2026)**: Natural language to SQL, "Show Reasoning"

### 3.9 AlloyDB (PostgreSQL-Compatible)
- **Architecture**: Columnar engine, 4x faster than standard PostgreSQL
- **High Availability**: 99.99% SLA, automatic failover
- **Read Pools**: Horizontal read scaling
- **Storage**: Auto-scaling, intelligent storage tiering
- **Migration**: DMS from PostgreSQL, Oracle
- **Use Cases**: Transactional and analytical workloads

### AWS Comparison:
| GCP | AWS |
|-----|-----|
| Cloud Storage | S3 |
| Cloud SQL | RDS |
| Cloud Spanner | N/A (closest: Aurora Global / DynamoDB) |
| Firestore | DynamoDB / DocumentDB |
| Cloud Bigtable | DynamoDB |
| Memorystore | ElastiCache |
| Filestore | EFS |
| BigQuery | Redshift |
| AlloyDB | Aurora PostgreSQL |

---

## Phase 4: Networking & Content Delivery (Week 9-10)

### 4.1 Virtual Private Cloud (VPC)
- **VPC Networks**: 
  - Auto mode (one subnet per region) vs Custom mode (user-defined subnets)
  - Global scope, subnet regional scope
  - VPC peering (same/different organization)
  - Shared VPC: Centralized network administration
- **Subnets**: 
  - IP range allocation, expand IP ranges
  - Private Google Access, Private Service Connect
  - Subnet flow logs
- **Routes**: 
  - System-generated, custom static routes
  - Dynamic routes (Cloud Router + BGP)
- **Firewall Rules**: 
  - Ingress and egress rules
  - Implied rules, priority (0-65535), tags, service accounts
  - Firewall Policies (hierarchical)
  - Firewall Insights: Rule optimization recommendations
- **Private Connectivity**:
  - Private Google Access: VMs without public IPs access Google APIs
  - Private Service Connect: Private access to Google services and third-party services
  - VPC Service Controls: Security perimeters for data exfiltration prevention

### 4.2 Cloud Load Balancing
- **Global Load Balancers**:
  - Global External HTTP(S) LB: Layer 7, URL maps, SSL termination
  - Global External TCP/SSL Proxy LB: Layer 4 for non-HTTP traffic
- **Regional Load Balancers**:
  - Regional External HTTP(S) LB
  - Regional External TCP/UDP Network LB
  - Regional Internal HTTP(S) LB
  - Regional Internal TCP/UDP Network LB
- **Features**:
  - Anycast IP (single global VIP)
  - Autoscaling backends (MIGs, Cloud Run, GKE)
  - Cloud CDN integration
  - SSL policies, managed certificates
  - Traffic splitting, affinity
  - Health checks
  - Backend services, backend buckets

### 4.3 Cloud CDN (Content Delivery Network)
- **Edge Caching**: 140+ edge locations globally
- **Cache Modes**: Cache all static, force cache all, use origin headers
- **Signed URLs & Signed Cookies**: Content protection
- **Cache Keys**: Custom cache key configuration
- **Negative Caching**: Cache error responses
- **Brotli & Gzip Compression**: Automatic compression

### 4.4 Cloud Interconnect
- **Dedicated Interconnect**: 10 Gbps or 100 Gbps direct physical connection
- **Partner Interconnect**: Through service providers (50 Mbps - 10 Gbps)
- **Cross-Cloud Interconnect**: Direct connection to other cloud providers
- **VLAN Attachments**: VLANs for different VPCs
- **Cloud Router**: Dynamic routing with BGP
- **HA VPN**: High availability VPN over public internet
- **Classic VPN**: Legacy VPN (being deprecated)

### 4.5 Cloud DNS
- **Managed DNS**: Authoritative DNS hosting
- **Public & Private Zones**: Internet-facing vs internal DNS
- **DNSSEC**: Domain Name System Security Extensions
- **Cloud DNS Policies**: DNS forwarding, alternative name servers
- **Traffic Director**: Global traffic management
- **DNS Peering**: Cross-VPC DNS resolution

### 4.6 Cloud NAT (Network Address Translation)
- **Managed NAT**: Outbound internet access for private instances
- **NAT Gateways**: Regional, high availability
- **Port Allocation**: Manual and automatic
- **Logging**: NAT logging to Cloud Logging

### 4.7 Cloud Armor (WAF & DDoS Protection)
- **WAF Rules**: OWASP Core Rule Set, custom rules
- **Bot Management**: Bot detection and mitigation
- **Adaptive Protection**: ML-based threat detection
- **DDoS Protection**: Always-on, volumetric attack mitigation
- **Edge Policies**: Rate limiting, geo-based access control
- **Integration**: Global HTTP(S) Load Balancer

### 4.8 Network Intelligence Center
- **Connectivity Tests**: Network path analysis
- **Performance Dashboard**: Latency and packet loss monitoring
- **Firewall Insights**: Rule optimization
- **Network Topology**: Visual network mapping
- **Flow Logs Analyzer**: Traffic analysis

### 4.9 Service Directory
- **Service Discovery**: Managed service registry
- **Namespace Hierarchy**: Organized service lookup
- **Integration**: GKE, Cloud Run, Compute Engine

### 4.10 Private Service Connect
- **Private Service Access**: Access Google APIs privately
- **Published Services**: Expose services to other VPCs
- **Service Attachments**: Consumer-producer model

### AWS Comparison:
| GCP | AWS |
|-----|-----|
| VPC | VPC |
| Cloud Load Balancing | ALB / NLB / CLB |
| Cloud CDN | CloudFront |
| Cloud Interconnect | Direct Connect |
| HA VPN | Site-to-Site VPN |
| Cloud NAT | NAT Gateway |
| Cloud Armor | WAF + Shield |
| Cloud DNS | Route 53 |
| Network Intelligence Center | VPC Flow Logs + Network Manager |
| Service Directory | Cloud Map |
| Private Service Connect | VPC Endpoints (PrivateLink) |

---

## Phase 5: Security, Identity & Compliance (Week 11-12)

### 5.1 Cloud IAM - Advanced
- **Policy Hierarchy**: Organization policies > Folder policies > Project policies > Resource policies
- **IAM Conditions**: Attribute-based access (time, resource tags, access levels)
- **Policy Simulator**: Test policy changes before applying
- **Access Context Manager**: BeyondCorp Enterprise context-aware access
- **VPC Service Controls**: Security perimeters, ingress/egress rules
- **Organization Policies**: Centralized constraints (resource locations, service restrictions)
- **Resource Manager Tags**: Tag-based IAM and billing
- **IAM Recommender**: Least-privilege recommendations
- **Policy Analyzer**: Cross-project permission analysis

### 5.2 Cloud KMS (Key Management Service)
- **Key Rings & Keys**: Hierarchical key organization
- **Key Types**: Symmetric, asymmetric (RSA, EC), HSM-backed
- **Key Rotation**: Automatic rotation schedules
- **Key Versions**: Multiple versions for rotation
- **Envelope Encryption**: Data encryption keys (DEKs) vs key encryption keys (KEKs)
- **Integration**: Cloud Storage, Compute Engine, BigQuery, Cloud SQL, etc.
- **External Key Manager (EKM)**: Keys managed outside GCP
- **Cloud HSM**: FIPS 140-2 Level 3 hardware security modules

### 5.3 Secret Manager
- **Secrets & Versions**: Versioned secret storage
- **Replication**: Automatic, user-managed
- **Access Control**: IAM policies, secret-level permissions
- **Rotation**: Automatic rotation with Cloud Functions
- **Integration**: Cloud Build, Cloud Run, Compute Engine, GKE
- **Audit Logging**: Access logging for compliance

### 5.4 Certificate Manager
- **SSL/TLS Certificates**: Managed certificates for Load Balancers
- **Google-managed vs Self-managed**: Automatic renewal vs custom certs
- **Certificate Maps**: Multiple certificates per domain
- **Integration**: Global HTTP(S) LB, Regional HTTP(S) LB

### 5.5 Cloud Armor (Security)
- **WAF Rules**: OWASP protection, custom rules
- **Bot Management**: ML-based bot detection
- **Adaptive Protection**: Behavioral threat detection
- **Rate Limiting**: Request throttling
- **Geo-fencing**: Geographic access control

### 5.6 Security Command Center (SCC)
- **Security Insights**: Asset inventory, vulnerability findings
- **Security Health Analytics**: Configuration vulnerability detection
- **Container Threat Detection**: GKE runtime threat detection
- **Event Threat Detection**: Log-based threat detection
- **Virtual Machine Threat Detection**: VM runtime threat detection
- **Risk Findings**: Prioritized security risks
- **Integration**: SIEM, SOAR, Pub/Sub

### 5.7 Chronicle (Security Operations)
- **SIEM**: Security information and event management
- **Threat Intelligence**: Google threat intelligence integration
- **Investigation**: UDM (Unified Data Model) for log analysis
- **Detection Rules**: YARA-L detection language
- **Integration**: Cloud Logging, third-party sources

### 5.8 Cloud DLP (Data Loss Prevention)
- **Sensitive Data Discovery**: Automated scanning
- **De-identification**: Masking, tokenization, bucketing
- **InfoTypes**: Pre-built and custom detectors
- **Integration**: Cloud Storage, BigQuery, Cloud SQL, Dataflow
- **Risk Analysis**: Re-identification risk measurement

### 5.9 Binary Authorization
- **Deploy-time Security**: Container image policy enforcement
- **Attestors**: Signers and verifiers
- **Attestations**: Provenance metadata
- **Integration**: GKE, Cloud Run, Cloud Build
- **Breakglass**: Emergency deployment override

### 5.10 Cloud Audit Logs
- **Admin Activity Logs**: Administrative actions
- **Data Access Logs**: Resource access (BigQuery, Cloud Storage)
- **System Event Logs**: Automated Google Cloud actions
- **Policy Denied Logs**: Access denied events
- **Log Retention**: 400 days default, configurable
- **Export**: Cloud Storage, BigQuery, Pub/Sub

### 5.11 Assured Workloads
- **Compliance Controls**: Data residency, encryption, personnel access
- **Supported Regimes**: FedRAMP, PCI DSS, HIPAA, etc.
- **Organization Policies**: Enforced compliance constraints

### 5.12 Access Transparency
- **Near-real-time Logs**: Google admin access to your data
- **Approval Workflows**: Justification for Google access

### 5.13 Mandiant Threat Intelligence
- **Threat Intelligence**: Adversary tracking, IOCs
- **Integration**: Security Command Center, Chronicle

### AWS Comparison:
| GCP | AWS |
|-----|-----|
| Cloud IAM | AWS IAM |
| Cloud KMS | AWS KMS |
| Secret Manager | AWS Secrets Manager |
| Certificate Manager | AWS ACM |
| Cloud Armor | AWS WAF + Shield |
| Security Command Center | AWS Security Hub + GuardDuty |
| Chronicle | Amazon Security Lake / OpenSearch |
| Cloud DLP | Macie |
| Binary Authorization | Notary / Signer |
| Cloud Audit Logs | CloudTrail |
| Assured Workloads | N/A |
| Access Transparency | N/A |

---

## Phase 6: Serverless & Event-Driven Architecture (Week 13-14)

### 6.1 Cloud Functions - Deep Dive
- **Cold Start Optimization**: 2nd Gen improvements, minimum instances
- **Eventarc Triggers**: 100+ event sources
- **VPC Connector**: Private resource access
- **Environment Configuration**: Variables, secrets, network settings
- **Testing**: Local emulator, unit testing frameworks
- **Monitoring**: Cloud Monitoring integration, execution graphs
- **Error Reporting**: Cloud Error Reporting integration
- **Concurrency**: 2nd Gen concurrent request handling

### 6.2 Cloud Run - Advanced
- **Custom Domains**: Domain mapping, TLS certificates
- **Traffic Splitting**: Percentage-based routing
- **VPC Connectivity**: Direct VPC egress, serverless VPC access
- **Cloud Run Jobs**: Batch processing, one-off tasks
- **Anthos Integration**: On-premises Cloud Run
- **Service Mesh**: Anthos Service Mesh integration
- **Multi-region Deployment**: Global load balancing across Cloud Run services
- **GPU Support**: NVIDIA L4 GPUs for inference workloads

### 6.3 Eventarc
- **Event Routing**: 100+ Google Cloud sources
- **Event Filtering**: Attribute-based filtering
- **Destinations**: Cloud Run, Cloud Functions, Workflows, GKE
- **Custom Events**: Pub/Sub as custom event bus
- **Eventarc Triggers**: Audit logs, Cloud Storage, Firebase, etc.
- **Eventarc for GKE**: Kubernetes event routing

### 6.4 Cloud Tasks
- **Task Queues**: Asynchronous task execution
- **Rate Limiting**: Max dispatches per second
- **Retry Configuration**: Exponential backoff, max attempts
- **Task Routing**: HTTP targets, App Engine targets
- **Scheduling**: Delayed task execution
- **Dead Letter Handling**: Failed task management

### 6.5 Pub/Sub (Messaging)
- **Topics & Subscriptions**: Publisher-subscriber model
- **Subscription Types**: 
  - Pull subscriptions
  - Push subscriptions (HTTP endpoints)
  - BigQuery subscriptions (direct ingestion)
  - Cloud Storage subscriptions
  - Dead letter topics
- **Message Ordering**: Ordered delivery with ordering keys
- **Exactly-Once Delivery**: Guaranteed single delivery
- **Schema Validation**: Avro and Protocol Buffer schemas
- **Message Retention**: 7-day default, configurable
- **Flow Control**: Max outstanding messages/bytes
- **Seek**: Replay messages from a specific timestamp
- **Snapshots**: Subscription state snapshots
- **Lite**: Zonal Pub/Sub for cost-sensitive workloads
- **Geo-replication**: Multi-region topics

### 6.6 Workflows
- **Orchestration**: Serverless workflow orchestration
- **Connectors**: 20+ Google Cloud service connectors
- **Standard Workflows**: Long-running, durable
- **Express Workflows**: Short-lived, high-throughput
- **Error Handling**: Retry policies, exception handling
- **Subworkflows**: Modular workflow design
- **Callbacks**: External system integration
- **Scheduling**: Cloud Scheduler integration

### 6.7 Cloud Scheduler
- **Cron Jobs**: Unix-cron format scheduling
- **Targets**: HTTP/S, Pub/Sub, App Engine
- **Time Zones**: Global timezone support
- **Retry Configuration**: Failed job handling
- **Monitoring**: Execution history, success/failure metrics

### AWS Comparison:
| GCP | AWS |
|-----|-----|
| Cloud Functions | Lambda |
| Cloud Run | App Runner / Fargate |
| Eventarc | EventBridge |
| Cloud Tasks | N/A (similar to SQS with delayed delivery) |
| Pub/Sub | SNS + SQS |
| Workflows | Step Functions |
| Cloud Scheduler | EventBridge Scheduler |

---

## Phase 7: DevOps & CI/CD (Week 15-16)

### 7.1 Cloud Source Repositories
- **Git Hosting**: Private Git repositories
- **Integration**: Cloud Build, Cloud Debugger, Cloud IDE
- **Mirroring**: Automatic sync from GitHub/Bitbucket
- **Source Browser**: Web-based code browsing
- **Note**: Being deprecated, migrate to GitHub/Cloud Build

### 7.2 Cloud Build
- **Serverless CI/CD**: YAML-defined build pipelines (cloudbuild.yaml)
- **Build Triggers**: Git push, pull requests, manual triggers
- **Builders**: Docker, language-specific (Maven, npm, etc.), custom builders
- **Steps**: Sequential and parallel execution
- **Artifacts**: Container images, Maven artifacts, npm packages
- **Caching**: Build artifact caching for faster builds
- **Private Pools**: Dedicated worker pools
- **Vulnerability Scanning**: Container Analysis integration
- **Integration**: GitHub, GitLab, Cloud Source Repositories
- **Build Notifications**: Pub/Sub, Slack, email

### 7.3 Cloud Deploy
- **Managed CD**: Continuous delivery for GKE, Cloud Run, Anthos
- **Delivery Pipelines**: Multi-stage promotion (dev → staging → prod)
- **Targets**: GKE clusters, Cloud Run services
- **Strategies**: Canary, blue-green, rolling update
- **Approvals**: Manual approval gates
- **Rollbacks**: Automated and manual rollback
- **Skaffold Integration**: Local development parity
- **Pipeline Visualization**: Delivery pipeline dashboard

### 7.4 Cloud Deployment Manager
- **Infrastructure as Code**: YAML-based GCP resource deployment
- **Templates**: Jinja2 and Python templates
- **Type Providers**: Custom resource types
- **Note**: Being deprecated in favor of Terraform

### 7.5 Terraform on GCP
- **Google Cloud Provider**: Official Terraform provider
- **State Management**: Cloud Storage backend, state locking
- **Modules**: Reusable infrastructure modules
- **Workspaces**: Environment isolation
- **Validation**: Plan and apply workflows
- **Policy as Code**: Open Policy Agent (OPA), Sentinel
- **Cloud Build Integration**: Terraform in CI/CD pipelines

### 7.6 Config Connector
- **Kubernetes-Native IaC**: GCP resources as Kubernetes objects
- **CRDs**: Custom Resource Definitions for GCP services
- **GitOps Integration**: Config Sync for declarative infrastructure
- **Use Cases**: Kubernetes-centric teams managing GCP infrastructure

### 7.7 Cloud Operations Suite (formerly Stackdriver)
- **Cloud Monitoring**: Metrics, dashboards, alerting
- **Cloud Logging**: Log ingestion, storage, analysis
- **Cloud Trace**: Distributed tracing
- **Cloud Profiler**: CPU and heap profiling
- **Cloud Debugger**: Production debugging (snapshots, logpoints)
- **Error Reporting**: Automatic error grouping and alerting
- **SLO Monitoring**: Service level objective tracking
- **Uptime Checks**: Global endpoint monitoring

### 7.8 Artifact Registry
- **Multi-Format Support**: Docker, Maven, npm, Python, APT, YUM, Go
- **Regional & Remote Repositories**: Geo-replication
- **Vulnerability Scanning**: Automatic container scanning
- **Cleanup Policies**: Automatic artifact cleanup
- **IAM Integration**: Fine-grained access control
- **Integration**: Cloud Build, GKE, Cloud Run

### 7.9 Cloud Code
- **IDE Extensions**: VS Code, IntelliJ, Cloud Shell Editor
- **Local Development**: Minikube, Cloud Run emulator, Cloud Functions emulator
- **Deployment**: One-click deploy to GKE, Cloud Run, App Engine
- **Debugging**: Cloud Debugger integration

### 7.10 Cloud Shell
- **Browser-Based Shell**: Pre-configured environment
- **Persistent Storage**: 5GB home directory
- **Cloud Shell Editor**: Web-based IDE (based on Eclipse Theia)
- **Integration**: gcloud, kubectl, Terraform pre-installed

### AWS Comparison:
| GCP | AWS |
|-----|-----|
| Cloud Source Repositories | CodeCommit |
| Cloud Build | CodeBuild |
| Cloud Deploy | CodeDeploy |
| Cloud Deployment Manager | CloudFormation |
| Terraform | Terraform (cloud-agnostic) |
| Config Connector | AWS Controllers for Kubernetes (ACK) |
| Cloud Operations Suite | CloudWatch / X-Ray |
| Artifact Registry | ECR + CodeArtifact |
| Cloud Code | Cloud9 / Toolkit for VS Code |
| Cloud Shell | CloudShell |

---

## Phase 8: Monitoring, Logging & Observability (Week 17-18)

### 8.1 Cloud Monitoring
- **Metrics**: 
  - Built-in metrics (500+ GCP service metrics)
  - Custom metrics (OpenTelemetry, Monitoring API)
  - Log-based metrics
- **Dashboards**: 
  - Pre-built dashboards
  - Custom dashboards (line, bar, heatmap, scorecard)
  - JSON dashboard definitions
- **Alerting**: 
  - Alerting policies (metric-based, log-based, uptime-check-based)
  - Notification channels (Email, SMS, PagerDuty, Slack, Webhooks)
  - Alerting strategies (MWS, multi-window multi-burn-rate)
- **SLOs**: 
  - Service Level Objectives definition
  - Burn rate alerts
  - Error budgets
- **Uptime Checks**: 
  - HTTP/HTTPS/TCP/ICMP checks
  - Global check locations
  - Content matching
- **Synthetic Monitoring**: Cloud Monitoring synthetic monitors
- **Groups**: Resource grouping for organized monitoring

### 8.2 Cloud Logging
- **Log Types**: 
  - Audit logs (Admin Activity, Data Access, System Event, Policy Denied)
  - Service logs (application, infrastructure)
  - Custom logs
- **Log Routing**: 
  - Sinks: Cloud Storage, BigQuery, Pub/Sub, Logging buckets
  - Inclusion and exclusion filters
  - Log sinks across projects
- **Log Storage**: 
  - _Default bucket (30 days)
  - Custom buckets with custom retention
  - Log Analytics: SQL-like queries on logs
- **Log Explorer**: 
  - Search and filter
  - Logging query language
  - Saved queries
- **Error Reporting**: 
  - Automatic error grouping
  - Error notification integration
- **Log-Based Metrics**: Counter and distribution metrics from logs

### 8.3 Cloud Trace
- **Distributed Tracing**: End-to-end latency analysis
- **Automatic Instrumentation**: App Engine, Cloud Run, GKE
- **Manual Instrumentation**: OpenTelemetry, Cloud Trace API
- **Trace Analysis**: Waterfall view, latency distribution
- **Integration**: Cloud Monitoring, Cloud Logging

### 8.4 Cloud Profiler
- **Continuous Profiling**: CPU and heap profiling
- **Low Overhead**: Production-safe profiling
- **Language Support**: Go, Java, Node.js, Python, Ruby
- **Flame Graphs**: Visual performance analysis
- **Comparison**: Profile comparison across versions

### 8.5 Cloud Debugger
- **Production Debugging**: Snapshot and logpoint capture
- **Zero Impact**: No performance degradation
- **Language Support**: Java, Python, Go, Node.js, Ruby, PHP
- **Source Context**: Git commit association
- **Note**: Being deprecated, migrate to Snapshot Debugger

### 8.6 Cloud Error Reporting
- **Error Aggregation**: Automatic grouping of similar errors
- **Error Tracking**: Counts, timestamps, affected versions
- **Notifications**: Integration with alerting
- **Resolution Tracking**: Error status management

### 8.7 Cloud Monitoring Agent & Ops Agent
- **Ops Agent**: Unified logging and metrics agent
- **Legacy Agents**: Monitoring agent, Logging agent (deprecated)
- **Custom Metrics**: Application-specific metrics
- **Windows/Linux Support**: Cross-platform

### 8.8 OpenTelemetry on GCP
- **Managed Collectors**: OpenTelemetry Collector on GKE
- **Auto-Instrumentation**: Zero-code instrumentation for Java, Python, Node.js
- **Export**: Cloud Monitoring, Cloud Trace, Cloud Logging
- **Correlation**: Metrics, traces, logs correlation

### AWS Comparison:
| GCP | AWS |
|-----|-----|
| Cloud Monitoring | CloudWatch Metrics |
| Cloud Logging | CloudWatch Logs |
| Cloud Trace | X-Ray |
| Cloud Profiler | CodeGuru Profiler |
| Cloud Debugger | N/A |
| Cloud Error Reporting | N/A (CloudWatch Alarms) |
| Ops Agent | CloudWatch Agent |
| OpenTelemetry | OpenTelemetry (cloud-agnostic) |

---

## Phase 9: Data Analytics & Big Data (Week 19-20)

### 9.1 BigQuery - Deep Dive
- **Storage Architecture**: Columnar storage, Capacitor format, Dremel execution engine
- **Query Optimization**: 
  - Partition pruning, cluster pruning
  - Materialized views, BI Engine
  - Query cache, slot reservations
- **BigQuery ML**: 
  - Built-in models: Linear regression, logistic regression, K-means, PCA, DNN, XGBoost, ARIMA
  - Model creation with SQL: `CREATE MODEL`
  - Feature engineering, model evaluation, prediction
  - Integration with Vertex AI
- **BigQuery Omni**: Query AWS S3 and Azure Blob without data movement
- **BigQuery Connected Sheets**: Google Sheets integration
- **BigQuery Data Transfer Service**: Automated data ingestion from SaaS apps
- **BigQuery Storage API**: High-throughput reads for Spark, Dataflow
- **Vector Search**: Similarity search for embeddings
- **Data Sharing**: Analytics Hub, authorized datasets, data clean rooms
- **Cost Management**: On-demand vs flat-rate, editions (Standard, Enterprise, Enterprise Plus), slot reservations
- **Data Governance**: Column-level security, row-level security, data masking, tag-based access control
- **Agentic Features (2026)**: Natural language to SQL, "Show Reasoning", BigQuery comments to SQL

### 9.2 Dataflow (Stream & Batch Processing)
- **Apache Beam**: Unified batch and streaming model
- **Runner**: Managed Apache Beam on GCP
- **Pipeline Features**: 
  - Windowing (fixed, sliding, session, global)
  - Triggers, watermarks, late data handling
  - Side inputs, stateful processing
  - SQL transforms
- **I/O Connectors**: BigQuery, Cloud Storage, Pub/Sub, JDBC, Kafka, etc.
- **Autoscaling**: Horizontal autoscaling based on backlog
- **FlexRS**: Flexible Resource Scheduling for batch (cost savings)
- **Streaming Engine**: Separate data plane for streaming
- **Dataflow Prime**: Next-generation runner with right-fitting
- **Dataflow ML**: ML inference in pipelines
- **Monitoring**: Dataflow monitoring interface, Cloud Monitoring integration

### 9.3 Dataproc (Managed Hadoop/Spark)
- **Cluster Types**: Standard, single node, high availability
- **Autoscaling**: Cluster autoscaling policies
- **Jobs**: Spark, Hadoop, Hive, Pig, SparkR, Presto
- **Workflow Templates**: Reusable job sequences
- **Component Gateway**: Web UIs for Spark, Jupyter
- **Serverless Spark**: Dataproc Serverless (batch and interactive)
- **Integration**: BigQuery, Cloud Storage, Jupyter notebooks
- **Custom Images**: Pre-installed libraries and configurations

### 9.4 Cloud Composer (Managed Apache Airflow)
- **Apache Airflow**: Managed workflow orchestration
- **Environment Types**: Composer 1 (legacy), Composer 2 (recommended), Composer 3 (latest)
- **Features**: 
  - Auto-scaling, auto-upgrades
  - Private IP environments
  - Data lineage integration
  - Workflows as DAGs (Python)
- **Integration**: BigQuery, Dataflow, Cloud Storage, GKE
- **Monitoring**: Airflow UI, Cloud Monitoring, Cloud Logging
- **Note**: Rebranded as "Managed Service for Apache Airflow" in 2026

### 9.5 Data Fusion (Managed ETL)
- **Visual ETL**: Drag-and-drop data integration
- **Pipelines**: Batch and real-time pipelines
- **Wrangler**: Interactive data preparation
- **Metadata**: Lineage tracking, metadata search
- **Integration**: BigQuery, Cloud Storage, databases, SaaS

### 9.6 Datastream (Change Data Capture)
- **CDC Service**: Oracle and MySQL to BigQuery/Cloud Storage
- **Serverless**: No infrastructure management
- **Exactly-Once Delivery**: Guaranteed data consistency
- **Schema Mapping**: Automatic schema conversion

### 9.7 Looker / Looker Studio (BI & Visualization)
- **Looker**: Enterprise BI platform
  - Semantic layer (LookML)
  - Embedded analytics
  - Data modeling
  - Git integration
- **Looker Studio** (formerly Data Studio): 
  - Free dashboarding tool
  - Connectors: BigQuery, Cloud SQL, Sheets, etc.
  - Custom visualizations
  - Report sharing and embedding
- **Looker Studio Pro**: Enterprise features, team workspaces

### 9.8 Analytics Hub
- **Data Exchange**: Share and subscribe to datasets
- **Data Clean Rooms**: Privacy-safe data collaboration
- **Commercial Marketplace**: Monetize data assets
- **Integration**: BigQuery, Cloud Storage

### 9.9 Data Catalog (now Knowledge Catalog)
- **Metadata Management**: Technical and business metadata
- **Data Discovery**: Search and discovery across data assets
- **Tag Templates**: Business glossary, data classification
- **Lineage**: Data lineage tracking
- **Integration**: BigQuery, Cloud Storage, Dataplex

### 9.10 Dataplex (Data Fabric)
- **Unified Data Management**: Data lakes, data warehouses, data marts
- **Data Quality**: Automated data quality rules
- **Governance**: Centralized policies across data sources
- **Integration**: BigQuery, Cloud Storage, Spark

### AWS Comparison:
| GCP | AWS |
|-----|-----|
| BigQuery | Redshift |
| Dataflow | Kinesis Data Analytics / EMR (Spark Streaming) |
| Dataproc | EMR |
| Cloud Composer | MWAA (Managed Workflows for Apache Airflow) |
| Data Fusion | Glue (Visual ETL) |
| Datastream | DMS (CDC) |
| Looker | QuickSight |
| Analytics Hub | Data Exchange (AWS Data Exchange) |
| Data Catalog | Glue Data Catalog |
| Dataplex | Lake Formation |

---

## Phase 10: AI & Machine Learning (Week 21-22)

### 10.1 Vertex AI (Unified ML Platform)
- **Model Development**:
  - Vertex AI Workbench: Managed Jupyter notebooks
  - Vertex AI Training: Custom model training (distributed, hyperparameter tuning)
  - Vertex AI Pipelines: Kubeflow Pipelines (ML workflow orchestration)
- **Model Registry**: Centralized model versioning and metadata
- **Model Deployment**:
  - Vertex AI Prediction: Online and batch prediction
  - Endpoints: Model serving with traffic splitting
  - Feature Store: Centralized feature management (online and offline stores)
- **MLOps**:
  - Vertex AI Experiments: Experiment tracking
  - Vertex AI TensorBoard: Visualization
  - Vertex AI Monitoring: Model drift and skew detection
- **AutoML**: 
  - AutoML Tables, AutoML Vision, AutoML Video, AutoML Natural Language, AutoML Translation
  - No-code model training
- **Generative AI on Vertex AI**:
  - Foundation models: Gemini, PaLM, Codey, Imagen, Chirp
  - Model Garden: Pre-trained and fine-tunable models
  - Tuning: Parameter-efficient fine-tuning (PEFT)
  - RLHF: Reinforcement Learning from Human Feedback

### 10.2 Gemini on GCP (2026 Updates)
- **Gemini Models**: Gemini 1.5 Pro, Gemini 1.5 Flash, Gemini 3 Flash
  - Multimodal (text, image, video, audio)
  - Long context window (up to 2M tokens)
  - Function calling, code execution
- **Gemini Enterprise**: Workspace and Microsoft 365 integration
- **Vertex AI Agent Builder**: 
  - Agent Development Kit (ADK): Open-source framework for multi-agent systems
  - Agent Engine: Host and run agents (GA 2026)
  - Agent Garden: Pre-built connectors and tools
  - Agent2Agent (A2A) Protocol: Open standard for agent communication
- **Gemini CLI**: Command-line AI assistant
- **MCP Support**: Model Context Protocol for tool integration

### 10.3 Vision AI
- **Pre-trained Models**: Object detection, image classification, OCR (Text Detection)
- **AutoML Vision**: Custom model training
- **Face Detection**: Facial attributes, sentiment
- **Product Search**: Visual product matching
- **Document AI**: Form parsing, document understanding

### 10.4 Natural Language AI
- **Pre-trained Models**: Entity analysis, sentiment analysis, syntax analysis, content classification
- **AutoML Natural Language**: Custom text classification, entity extraction
- **Healthcare Natural Language AI**: Medical entity recognition

### 10.5 Speech-to-Text & Text-to-Speech
- **Speech-to-Text**: 
  - Pre-trained models, custom models
  - Speaker diarization, word-level timestamps
  - Streaming recognition, batch processing
  - Multi-channel recognition
- **Text-to-Speech**: 
  - WaveNet, Neural2 voices
  - Custom voices, voice cloning
  - SSML support

### 10.6 Translation AI
- **Neural Machine Translation**: 100+ language pairs
- **AutoML Translation**: Custom model training
- **Document Translation**: Batch document translation
- **Media Translation**: Real-time audio translation

### 10.7 Dialogflow (Conversational AI)
- **Dialogflow CX**: Advanced conversational AI for complex flows
- **Dialogflow ES**: Standard edition for simple bots
- **Features**: 
  - Intent detection, entity extraction
  - Fulfillment (webhooks)
  - Integrations: Phone Gateway, Web Demo, Messenger, etc.
  - Knowledge Connectors: FAQ-based responses
- **Integration**: Contact Center AI, Vertex AI

### 10.8 Contact Center AI
- **Virtual Agent**: AI-powered customer service
- **Agent Assist**: Real-time agent coaching
- **Insights**: Conversation analytics and quality management
- **Integration**: Twilio, Genesys, Avaya, etc.

### 10.9 Recommendations AI
- **Retail Recommendations**: Product recommendations
- **Media Recommendations**: Content recommendations
- **AutoML**: Automatic model tuning
- **Integration**: Retail API, BigQuery

### 10.10 TensorFlow on GCP
- **TensorFlow Extended (TFX)**: Production ML pipelines
- **TensorFlow Enterprise**: Supported TensorFlow distribution
- **Cloud TPUs**: Tensor Processing Units for ML training
  - TPU v4, TPU v5e, TPU v5p
  - Pod configurations for massive scale
  - JAX, PyTorch support

### 10.11 Deep Learning VM Images & Containers
- **Pre-configured VMs**: TensorFlow, PyTorch, scikit-learn, R
- **Deep Learning Containers**: Docker images with ML frameworks
- **JupyterLab**: Pre-installed notebook environment

### AWS Comparison:
| GCP | AWS |
|-----|-----|
| Vertex AI | SageMaker |
| Gemini | Amazon Bedrock / Claude |
| Vision AI | Rekognition |
| Natural Language AI | Comprehend |
| Speech-to-Text | Transcribe |
| Text-to-Speech | Polly |
| Translation AI | Translate |
| Dialogflow | Lex |
| Contact Center AI | Amazon Connect + AI |
| Recommendations AI | Personalize |
| Cloud TPU | Trainium / Inferentia |
| Deep Learning VM | Deep Learning AMI |

---

## Phase 11: Advanced Topics (Week 23-26)

### 11.1 Anthos (Hybrid & Multi-Cloud)
- **Anthos GKE**: GKE on-premises and other clouds
- **Anthos Config Management**: Policy and configuration management
- **Anthos Service Mesh**: Istio-based service mesh
- **Anthos Multi-Cloud**: AWS and Azure cluster management
- **Anthos Clusters on VMware**: On-premises Kubernetes
- **Anthos Clusters on Bare Metal**: Bare-metal Kubernetes
- **Fleet Management**: Centralized multi-cluster management
- **GKE Enterprise**: Enterprise-grade GKE with Anthos features

### 11.2 Cloud IoT
- **Cloud IoT Core**: Device registry, MQTT/HTTP protocol bridge (deprecated, migrate to MQTT broker on GKE/Cloud Run)
- **Cloud IoT Edge**: Edge computing with ML (part of Anthos)
- **Edge TPU**: Coral devices for edge ML inference
- **Matter Integration**: Smart home device management

### 11.3 Cloud Migration
- **Migrate to Virtual Machines**: Lift-and-shift VM migration (formerly Velostrata)
- **Migrate to Containers**: Containerization of VMs
- **Database Migration Service (DMS)**: Homogeneous and heterogeneous database migration
- **Storage Transfer Service**: Data migration from S3, Azure, on-premises
- **Transfer Appliance**: Physical data transfer device
- **BigQuery Data Transfer Service**: Automated SaaS data ingestion

### 11.4 API Management
- **Apigee**: Full lifecycle API management
  - API proxies, policies, flows
  - Developer portal, API products
  - Analytics, monetization
  - Hybrid deployment
- **Cloud Endpoints**: NGINX-based API proxy
  - OpenAPI integration
  - ESPv2 (Extensible Service Proxy)
- **API Gateway**: Fully managed API gateway (replaced Cloud Endpoints)
  - OpenAPI support
  - Backend integration: Cloud Run, Cloud Functions, App Engine, Compute Engine

### 11.5 Collaboration & Productivity
- **Google Workspace**: Gmail, Drive, Docs, Sheets, Meet
- **Workspace APIs**: Admin SDK, Calendar API, Drive API
- **Cloud Search**: Enterprise search across Workspace and third-party data
- **Google Meet Hardware**: Conference room hardware

### 11.6 Healthcare & Life Sciences
- **Cloud Healthcare API**: FHIR, HL7v2, DICOM data exchange
- **Healthcare Natural Language AI**: Medical entity extraction
- **Life Sciences API**: Genomics pipeline management

### 11.7 Financial Services
- **Mainframe Modernization**: Mainframe workload migration
- **Cloud Spanner**: Financial-grade database
- **BigQuery**: Risk analytics, regulatory reporting

### 11.8 Gaming
- **Game Servers**: Kubernetes-based game server hosting (Open Match)
- **Cloud Spanner**: Global game state
- **Cloud Bigtable**: Player analytics, leaderboards

### 11.9 Sustainability
- **Carbon Footprint**: Carbon emissions reporting
- **Active Assist**: Sustainability recommendations
- **Carbon-free Energy Percentage**: Region selection based on clean energy

### 11.10 Active Assist (Intelligent Recommendations)
- **Recommender**: Cost optimization, security, performance, sustainability
- **Policy Intelligence**: IAM policy analysis
- **Cloud Asset Insights**: Resource optimization

### AWS Comparison:
| GCP | AWS |
|-----|-----|
| Anthos | EKS Anywhere / Outposts |
| Cloud IoT Core | AWS IoT Core (deprecated on both) |
| Migrate to VMs | Application Migration Service |
| Database Migration Service | DMS |
| Apigee | API Gateway + API Management |
| Cloud Endpoints | API Gateway |
| Google Workspace | Microsoft 365 / WorkDocs |
| Cloud Healthcare API | HealthLake |
| Active Assist | Trusted Advisor / Compute Optimizer |

---

## Phase 12: Certification Path (Ongoing)

### 12.1 Foundational Level
- **Cloud Digital Leader**:
  - Target: Business professionals, non-technical stakeholders
  - Topics: Cloud concepts, GCP services overview, digital transformation, data and AI basics
  - Preparation: 2-4 weeks
  - Exam: 50-60 questions, 90 minutes, $99 USD
  - Validity: 3 years

- **Generative AI Leader** (New):
  - Target: AI strategy leaders, innovation teams
  - Topics: Generative AI concepts, responsible AI, AI business implementation
  - Preparation: 2-3 weeks
  - Exam: TBD, $99 USD
  - Validity: 3 years

### 12.2 Associate Level
- **Associate Cloud Engineer (ACE)**:
  - Target: Cloud engineers, system administrators, DevOps beginners
  - Topics: 
    - Setting up cloud solutions environment
    - Planning and configuring cloud solutions
    - Deploying and implementing solutions
    - Ensuring successful operation
    - Configuring access and security
  - Preparation: 6-8 weeks
  - Exam: 50-60 questions, 2 hours, $125 USD
  - Validity: 3 years
  - **Recommended as your first technical certification**

### 12.3 Professional Level
- **Professional Cloud Architect (PCA)**:
  - Target: Experienced cloud architects (1+ years GCP experience)
  - Topics:
    - Designing and planning cloud solution architecture
    - Managing and provisioning infrastructure
    - Designing for security and compliance
    - Analyzing and optimizing technical and business processes
    - Managing implementation
    - Ensuring solution and operations reliability
  - Preparation: 8-12 weeks
  - Exam: 50-60 questions, 2 hours, $200 USD + $100 practice exam
  - Validity: 2 years (recertification required)
  - Case studies: 2-3 business scenarios

- **Professional Data Engineer (PDE)**:
  - Target: Data engineers, data analysts
  - Topics:
    - Designing data processing systems
    - Building and operationalizing data processing systems
    - Operationalizing machine learning models
    - Ensuring solution quality and reliability
  - Preparation: 8-12 weeks
  - Exam: 50-60 questions, 2 hours, $200 USD
  - Validity: 2 years

- **Professional Cloud Developer (PCD)**:
  - Target: Application developers
  - Topics:
    - Designing highly scalable applications
    - Building and testing applications
    - Deploying applications
    - Integrating Google Cloud services
    - Managing application performance monitoring
  - Preparation: 6-10 weeks
  - Exam: 50-60 questions, 2 hours, $200 USD
  - Validity: 2 years

- **Professional Cloud DevOps Engineer (PCDE)**:
  - Target: DevOps engineers, SREs
  - Topics:
    - Applying site reliability engineering principles
    - Building and implementing CI/CD pipelines
    - Implementing service monitoring strategies
    - Optimizing service performance
  - Preparation: 8-12 weeks
  - Exam: 50-60 questions, 2 hours, $200 USD
  - Validity: 2 years

- **Professional Cloud Security Engineer (PCSE)**:
  - Target: Security engineers, cloud security architects
  - Topics:
    - Configuring access within a cloud solution environment
    - Configuring network security
    - Ensuring data protection
    - Managing operations in a cloud solution environment
    - Ensuring compliance
  - Preparation: 8-12 weeks
  - Exam: 50-60 questions, 2 hours, $200 USD
  - Validity: 2 years

- **Professional Cloud Network Engineer (PCNE)**:
  - Target: Network engineers
  - Topics:
    - Designing, planning, and prototyping a GCP network
    - Implementing a GCP Virtual Private Cloud (VPC)
    - Configuring network services
    - Implementing hybrid interconnectivity
    - Managing and monitoring network operations
  - Preparation: 8-10 weeks
  - Exam: 50-60 questions, 2 hours, $200 USD
  - Validity: 2 years

- **Professional Machine Learning Engineer (PMLE)**:
  - Target: ML engineers, data scientists
  - Topics:
    - Architecting low-code ML solutions
    - Collaborating within and across teams to manage models and datasets
    - Scaling ML solutions
    - Automating and orchestrating ML pipelines
    - Monitoring, optimizing, and maintaining ML solutions
  - Preparation: 10-14 weeks
  - Exam: 50-60 questions, 2 hours, $200 USD
  - Validity: 2 years

- **Professional Google Workspace Administrator**:
  - Target: Workspace administrators
  - Topics: Workspace administration, security, compliance
  - Exam: $200 USD

### 12.4 Recommended Certification Path

#### For Cloud Engineers / Architects:
```
1. Associate Cloud Engineer (ACE) → 2-3 months
   ↓
2. Professional Cloud Architect (PCA) → 3-4 months
   ↓
3. Professional Cloud Security Engineer (PCSE) → 2-3 months
   ↓
4. Professional Cloud DevOps Engineer (PCDE) → 2-3 months
```

#### For Data Engineers:
```
1. Associate Cloud Engineer (ACE) → 2-3 months
   ↓
2. Professional Data Engineer (PDE) → 3-4 months
   ↓
3. Professional Machine Learning Engineer (PMLE) → 3-4 months
```

#### For Developers:
```
1. Associate Cloud Engineer (ACE) → 2-3 months
   ↓
2. Professional Cloud Developer (PCD) → 2-3 months
   ↓
3. Professional Cloud Architect (PCA) → 3-4 months
```

### 12.5 Certification Preparation Strategy
- **Official Resources**:
  - Google Cloud Skills Boost (formerly Qwiklabs): Hands-on labs and quests
  - Google Cloud documentation: Official service documentation
  - Exam guides: Official exam outlines and sample questions
- **Practice Exams**: Official practice exams ($100-$125)
- **Study Approach**:
  - 40% hands-on labs
  - 30% official documentation
  - 20% practice exams
  - 10% video courses
- **Hands-On Projects**: Build real solutions using multiple services

---

## 🛠️ Hands-On Labs & Projects

### Beginner Projects
1. **Static Website Hosting**: Cloud Storage + Cloud Load Balancing + Cloud CDN + Cloud DNS
2. **Serverless API**: Cloud Run + Cloud SQL + Cloud Build + Cloud Deploy
3. **VM-Based Web App**: Compute Engine + MIG + Cloud Load Balancing + Cloud SQL
4. **CI/CD Pipeline**: Cloud Source Repositories + Cloud Build + Artifact Registry + Cloud Deploy

### Intermediate Projects
5. **Microservices Architecture**: GKE + Cloud Load Balancing + Cloud Endpoints + Cloud Trace
6. **Data Pipeline**: Pub/Sub + Dataflow + BigQuery + Looker Studio
7. **Event-Driven App**: Eventarc + Cloud Run + Pub/Sub + Firestore + Cloud Functions
8. **Multi-Region Setup**: Cloud Spanner + Cloud CDN + Global Load Balancer + Cloud DNS

### Advanced Projects
9. **ML Pipeline**: Vertex AI + BigQuery + Dataflow + Cloud Storage + Cloud Run
10. **Hybrid Cloud**: Anthos + GKE On-Prem + Cloud Interconnect + Cloud VPN
11. **Real-Time Analytics**: Pub/Sub + Dataflow + BigQuery + Looker + BigQuery ML
12. **Security Automation**: Security Command Center + Cloud Functions + Pub/Sub + automated remediation

---

## 📚 Recommended Learning Resources

### Official Google Resources
- **Google Cloud Skills Boost**: skillsboost.google (formerly Qwiklabs)
- **Google Cloud Documentation**: cloud.google.com/docs
- **Google Cloud Architecture Center**: Cloud architecture diagrams and patterns
- **Google Cloud Blog**: Latest announcements and deep dives
- **Google Cloud YouTube**: Official channel with tutorials
- **Cloud Code Samples**: GitHub repositories with sample code

### Practice Platforms
- **Google Cloud Skills Boost**: Hands-on labs with real GCP projects
- **Qwiklabs**: Short, focused labs (now part of Skills Boost)
- **Cloud Sandbox**: Some training providers offer sandbox environments

### Books
- **"Official Google Cloud Certified Associate Cloud Engineer Study Guide"** - Dan Sullivan
- **"Official Google Cloud Certified Professional Cloud Architect Study Guide"** - Dan Sullivan
- **"Google Cloud Platform in Action"** - John J. Geewax
- **"Data Science on the Google Cloud Platform"** - Valliappa Lakshmanan

### Video Courses
- **Coursera**: Google Cloud Professional Certificates
- **Pluralsight**: GCP courses and paths
- **A Cloud Guru**: GCP certification courses
- **Linux Academy / CloudAcademy**: Comprehensive GCP training

### Community
- **Google Cloud Community**: community.c.googlecloud.com
- **r/googlecloud**: Reddit community
- **Google Cloud User Groups**: Local meetups
- **Stack Overflow**: Tag `google-cloud-platform`

---

## ⏰ Suggested Learning Timeline

| Phase | Topic | Duration | Key Deliverable |
|-------|-------|----------|-----------------|
| 1 | Fundamentals & Account Setup | 2 weeks | GCP account with IAM setup, gcloud configured |
| 2 | Core Compute Services | 3 weeks | Multi-tier app with Compute Engine + MIG + Cloud SQL |
| 3 | Storage & Databases | 3 weeks | Cloud Storage lifecycle, Firestore app, BigQuery queries |
| 4 | Networking & CDN | 2 weeks | Custom VPC with subnets, Cloud CDN distribution |
| 5 | Security & Compliance | 2 weeks | Cloud Armor rules, SCC enabled, audit logs configured |
| 6 | Serverless & Event-Driven | 2 weeks | Cloud Run service + Eventarc + Pub/Sub pipeline |
| 7 | DevOps & CI/CD | 2 weeks | Cloud Build pipeline + Cloud Deploy + Artifact Registry |
| 8 | Monitoring & Observability | 2 weeks | Cloud Monitoring dashboards, Cloud Trace, SLOs |
| 9 | Data Analytics & Big Data | 2 weeks | Dataflow pipeline + BigQuery + Looker Studio dashboard |
| 10 | AI & Machine Learning | 2 weeks | Vertex AI model training + deployment |
| 11 | Advanced Topics | 2 weeks | Anthos/GKE Enterprise or multi-cloud project |
| 12 | Certification Prep | Ongoing | Pass ACE, then PCA |

**Total Estimated Time**: 24-26 weeks for comprehensive coverage

---

## 💡 Tips for AWS Professionals Transitioning to GCP

1. **Embrace Serverless-First**: GCP is designed with serverless as the default — Cloud Run and Cloud Functions are often the best starting points
2. **Learn BigQuery Early**: BigQuery is GCP's crown jewel — understanding it gives you a significant advantage
3. **Understand the Network Model**: GCP VPC is global by default (vs AWS VPC which is regional) — this changes architecture patterns
4. **IAM is Project-Centric**: GCP IAM binds to projects primarily, with organization/folder inheritance — different mental model from AWS accounts
5. **GKE is the Best Managed Kubernetes**: If you know EKS, GKE will feel more polished with Autopilot and better defaults
6. **Pricing is Different**: GCP's sustained use discounts and per-second billing can lead to different cost optimization strategies
7. **Cloud Shell is Powerful**: Pre-configured environment with persistent storage — use it for quick tasks
8. **Follow Google Cloud Next**: Annual conference with major announcements (Vertex AI rebrands, new services)

---

## 🔄 GCP 2026 Key Updates & Rebrands

Based on Google Cloud Next 2026 announcements:

| Old Name | New Name | Notes |
|----------|----------|-------|
| Vertex AI | Gemini Enterprise Agent Platform | Rebranded with focus on agents |
| Dataplex | Knowledge Catalog | Data governance rebrand |
| BigLake | Cross-cloud Lakehouse | Multi-cloud data lake |
| Cloud Composer | Managed Service for Apache Airflow | Clarified positioning |
| Looker Studio | Data Studio | Reverted name |
| Data Catalog | Knowledge Catalog | Unified data intelligence |

**New Services in 2026**:
- **Gemini 3 Flash**: Low-latency, high-frequency model
- **Agent Development Kit (ADK)**: Open-source multi-agent framework
- **Agent2Agent (A2A) Protocol**: Open standard for agent interoperability
- **Cluster Director**: HPC/AI cluster management (GA)
- **Spanner Omni**: Multi-cloud Spanner deployment
- **BigQuery Agentic Features**: Natural language SQL, reasoning
- **VM Extensions Manager**: Fleet-wide OS agent management
- **MCP Support**: Model Context Protocol for AI agents

---

*This roadmap is designed to take you from GCP fundamentals to advanced topics, with comprehensive coverage of 200+ GCP services. Adjust the timeline based on your availability and prior experience. Happy learning on Google Cloud! 🚀*
