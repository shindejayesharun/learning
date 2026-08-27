
# 🚀 Comprehensive AWS Learning Roadmap
## For GCP Professionals Transitioning to AWS

---

## 📋 Table of Contents
1. [Phase 1: AWS Fundamentals & Account Setup](#phase-1)
2. [Phase 2: Core Compute Services](#phase-2)
3. [Phase 3: Storage & Database Services](#phase-3)
4. [Phase 4: Networking & Content Delivery](#phase-4)
5. [Phase 5: Security, Identity & Compliance](#phase-5)
6. [Phase 6: Serverless & Containerization](#phase-6)
7. [Phase 7: DevOps & CI/CD](#phase-7)
8. [Phase 8: Monitoring, Logging & Observability](#phase-8)
9. [Phase 9: Advanced Topics](#phase-9)
10. [Phase 10: Certification Path](#phase-10)

---

## [Phase 1: AWS Fundamentals & Account Setup (Week 1-2)](./phase-01/index.md)

### 1.1 AWS Account Setup & Management
- **Creating AWS Account**: Free Tier eligibility, root account security, MFA setup
- **AWS Organizations**: Multi-account strategy, consolidated billing, SCPs (Service Control Policies)
- **AWS Billing & Cost Management**: Cost Explorer, Budgets, Cost Allocation Tags, AWS Pricing Calculator
- **AWS Support Plans**: Basic, Developer, Business, Enterprise tiers

### 1.2 AWS Global Infrastructure
- **Regions**: Geographic distribution, latency considerations, data sovereignty
- **Availability Zones (AZs)**: Fault tolerance, high availability architecture
- **Edge Locations**: CloudFront Points of Presence, Route 53 edge locations
- **Local Zones & Wavelength**: Low-latency applications, 5G edge computing

### 1.3 AWS Management Console & CLI
- **AWS Management Console**: Web-based interface, service navigation, resource groups
- **AWS CLI**: Installation, configuration (`aws configure`), profiles, output formats
- **AWS CloudShell**: Browser-based shell, pre-installed tools
- **AWS SDKs**: Boto3 (Python), AWS SDK for JavaScript, Java, Go, etc.

### 1.4 IAM (Identity and Access Management) - Basics
- **Users**: Console access vs programmatic access, access keys
- **Groups**: Logical grouping of users with shared permissions
- **Roles**: Cross-account access, service roles, temporary credentials
- **Policies**: JSON policy structure, managed vs inline policies, policy evaluation logic
- **MFA**: Virtual MFA devices, hardware MFA, U2F security keys

### 1.5 AWS Well-Architected Framework
- **Five Pillars**: Operational Excellence, Security, Reliability, Performance Efficiency, Cost Optimization
- **Well-Architected Tool**: Review workloads, identify risks, best practices
- **AWS Architecture Center**: Reference architectures, solution patterns

### GCP Comparison:
| AWS | GCP |
|-----|-----|
| AWS Organizations | Google Cloud Organization |
| IAM Users/Roles | Google Cloud IAM |
| Availability Zones | Zones |
| AWS CLI | gcloud CLI |

---

## [Phase 2: Core Compute Services (Week 3-5)](./phase-02/index.md)

### 2.1 Amazon EC2 (Elastic Compute Cloud)
- **Instance Types**: 
  - General Purpose (T3, T4g, M5, M6g)
  - Compute Optimized (C5, C6g, C6i)
  - Memory Optimized (R5, R6g, X2idn)
  - Accelerated Computing (P4, G5, Inf1)
  - Storage Optimized (I4i, D3, H1)
- **Launch Templates & Launch Configurations**: Reusable instance configurations
- **User Data & Metadata**: Bootstrap scripts, instance metadata service (IMDSv2)
- **Key Pairs**: SSH access, AWS Systems Manager Session Manager (keyless access)
- **Placement Groups**: Cluster, Spread, Partition strategies
- **Dedicated Hosts vs Dedicated Instances**: Compliance, BYOL licensing

### 2.2 EC2 Storage Options
- **EBS (Elastic Block Store)**: 
  - Volume types: gp3, gp2, io2, io1, st1, sc1
  - Snapshots, AMIs, encryption
  - Multi-Attach (io1/io2)
- **Instance Store**: Ephemeral storage, high IOPS, data persistence considerations
- **EFS (Elastic File System)**: Managed NFS, shared file storage, performance modes
- **FSx**: Windows File Server, Lustre, NetApp ONTAP, OpenZFS

### 2.3 Auto Scaling & Load Balancing
- **Auto Scaling Groups (ASG)**:
  - Launch templates, scaling policies (target tracking, step scaling, scheduled)
  - Health checks, instance refresh, warm pools
  - Lifecycle hooks, termination policies
- **Elastic Load Balancing (ELB)**:
  - ALB (Application Load Balancer): Layer 7, path-based routing, host-based routing
  - NLB (Network Load Balancer): Layer 4, ultra-low latency, static IP
  - GWLB (Gateway Load Balancer): Third-party virtual appliances
  - CLB (Classic Load Balancer): Legacy, Layer 4/7 combined
  - Target groups, health checks, sticky sessions, SSL/TLS termination

### 2.4 AWS Lambda (Serverless Compute)
- **Function Configuration**: Runtime environments, memory, timeout, concurrency
- **Triggers**: API Gateway, S3, SNS, SQS, EventBridge, DynamoDB Streams
- **Deployment**: Versions, aliases, weighted routing
- **Lambda Layers**: Shared code libraries
- **Container Images**: Lambda with Docker containers
- **Provisioned Concurrency**: Cold start mitigation
- **Lambda@Edge**: CloudFront edge computing

### 2.5 AWS Batch
- **Compute Environments**: Managed vs unmanaged, EC2 vs Fargate
- **Job Definitions**: Container properties, parameters
- **Job Queues**: Priority-based scheduling
- **Array Jobs & Multi-Node Parallel Jobs**

### 2.6 AWS Elastic Beanstalk
- **Platforms**: Pre-configured environments (Java, Python, Node.js, etc.)
- **Deployment Strategies**: All at once, rolling, rolling with additional batch, immutable
- **Environment Tiers**: Web server vs worker environment
- **Custom Platforms**: Docker, custom AMIs

### 2.7 AWS Lightsail
- **Simplified VPS**: Pre-configured instances, databases, load balancers
- **Use Cases**: Simple web apps, dev/test environments, small projects

### GCP Comparison:
| AWS | GCP |
|-----|-----|
| EC2 | Compute Engine |
| EBS | Persistent Disk |
| EFS | Filestore |
| ALB/NLB | Cloud Load Balancing |
| Auto Scaling | Managed Instance Groups |
| Lambda | Cloud Functions |
| AWS Batch | Cloud Batch |
| Elastic Beanstalk | App Engine |

---

## [Phase 3: Storage & Database Services (Week 6-8)](./phase-03/index.md)

### 3.1 Amazon S3 (Simple Storage Service)
- **Storage Classes**: 
  - S3 Standard: Frequently accessed data
  - S3 Intelligent-Tiering: Automatic cost optimization
  - S3 Standard-IA: Infrequently accessed
  - S3 One Zone-IA: Single AZ, lower cost
  - S3 Glacier Instant Retrieval: Archive with millisecond access
  - S3 Glacier Flexible Retrieval: Minutes to hours retrieval
  - S3 Glacier Deep Archive: Lowest cost, 12-48 hours retrieval
- **Buckets & Objects**: Naming conventions, object metadata, object tagging
- **Versioning**: Object versioning, MFA Delete
- **Lifecycle Policies**: Transition actions, expiration actions
- **Replication**: Cross-Region Replication (CRR), Same-Region Replication (SRR)
- **Event Notifications**: S3 Event Notifications, EventBridge integration
- **Static Website Hosting**: Bucket policies, error documents, redirects
- **S3 Object Lock**: WORM (Write Once Read Many), compliance mode, governance mode
- **S3 Access Points**: Simplified access management for shared datasets
- **S3 Multi-Region Access Points**: Global endpoints for multi-region applications
- **S3 Select & Glacier Select**: Server-side filtering
- **S3 Batch Operations**: Large-scale object operations

### 3.2 Amazon DynamoDB
- **Data Model**: Tables, items, attributes, primary keys (partition key, composite key)
- **Capacity Modes**: On-demand vs provisioned (RCUs/WCUs), auto-scaling
- **Secondary Indexes**: Global Secondary Indexes (GSI), Local Secondary Indexes (LSI)
- **DAX (DynamoDB Accelerator)**: In-memory caching, microsecond latency
- **Streams**: CDC (Change Data Capture), Lambda triggers
- **Transactions**: ACID transactions, TransactWriteItems, TransactGetItems
- **TTL (Time to Live)**: Automatic item expiration
- **Global Tables**: Multi-region, multi-active replication
- **PartiQL**: SQL-compatible query language
- **DynamoDB Local**: Local development and testing

### 3.3 Amazon RDS (Relational Database Service)
- **Supported Engines**: MySQL, PostgreSQL, MariaDB, Oracle, SQL Server, Amazon Aurora
- **Aurora**: 
  - Aurora MySQL-Compatible & PostgreSQL-Compatible
  - Storage architecture (6 copies across 3 AZs)
  - Aurora Serverless v1 & v2
  - Aurora Global Database: Cross-region disaster recovery
  - Aurora Multi-Master: Write scaling
  - Babelfish: SQL Server compatibility for Aurora PostgreSQL
- **Instance Classes**: db.t3, db.m5, db.r5, db.x2g families
- **Multi-AZ Deployment**: Synchronous standby for high availability
- **Read Replicas**: Asynchronous replication, cross-region read replicas
- **Backup & Recovery**: Automated backups, manual snapshots, point-in-time recovery
- **RDS Proxy**: Connection pooling, failover handling
- **Performance Insights**: Database performance monitoring

### 3.4 Amazon ElastiCache
- **Redis**: Cluster mode enabled/disabled, data structures, pub/sub, Lua scripting
- **Memcached**: Simple caching, multithreaded architecture
- **Use Cases**: Session storage, real-time analytics, leaderboards, full-page caching

### 3.5 Amazon DocumentDB
- **MongoDB Compatibility**: 3.6/4.0/5.0 compatibility
- **Cluster Architecture**: Replica sets, read replicas
- **Use Cases**: Content management, catalogs, user profiles

### 3.6 Amazon Keyspaces (for Apache Cassandra)
- **Serverless Cassandra**: Managed Cassandra-compatible service
- **Use Cases**: IoT, time-series data, messaging

### 3.7 Amazon Neptune
- **Graph Database**: Property graph and RDF support
- **Use Cases**: Social networks, fraud detection, recommendation engines, knowledge graphs

### 3.8 Amazon Timestream
- **Time-Series Database**: Serverless, auto-scaling
- **Use Cases**: IoT sensors, DevOps monitoring, financial trading

### 3.9 Amazon QLDB (Quantum Ledger Database)
- **Immutable Ledger**: Cryptographically verifiable transaction log
- **Use Cases**: Supply chain, financial transactions, compliance

### 3.10 Amazon Redshift
- **Data Warehouse**: Columnar storage, MPP (Massively Parallel Processing)
- **Redshift Spectrum**: Query S3 data without loading
- **Redshift Serverless**: On-demand data warehouse
- **Concurrency Scaling**: Automatic scaling for concurrent queries
- **RA3 Nodes**: Managed storage, compute-storage separation
- **Data Sharing**: Cross-account, cross-region data sharing
- **Redshift ML**: ML model creation with SQL

### GCP Comparison:
| AWS | GCP |
|-----|-----|
| S3 | Cloud Storage |
| DynamoDB | Firestore / Bigtable |
| RDS/Aurora | Cloud SQL / Cloud Spanner |
| ElastiCache | Memorystore |
| DocumentDB | Firestore |
| Neptune | N/A (use third-party or BigQuery) |
| Redshift | BigQuery |
| Keyspaces | N/A |
| Timestream | BigQuery (time-series) |
| QLDB | N/A |

---

## [Phase 4: Networking & Content Delivery (Week 9-10)](./phase-04/index.md)

### 4.1 Amazon VPC (Virtual Private Cloud)
- **VPC Components**: 
  - CIDR blocks, subnets (public/private), route tables
  - Internet Gateway (IGW), NAT Gateway, NAT Instance
  - Egress-only Internet Gateway (IPv6)
  - VPC Endpoints: Gateway endpoints (S3, DynamoDB), Interface endpoints (PrivateLink)
  - VPC Peering: Cross-account, cross-region connectivity
  - VPC Flow Logs: Network traffic monitoring
  - VPC Traffic Mirroring: Packet capture for security analysis
- **IP Addressing**: 
  - Elastic IPs, BYOIP (Bring Your Own IP)
  - IPv6 support, dual-stack configurations
- **Network ACLs vs Security Groups**: Stateless vs stateful, allow vs deny rules

### 4.2 AWS Transit Gateway
- **Hub-and-Spoke Model**: Centralized connectivity
- **Transit Gateway Peering**: Inter-region connectivity
- **Multicast**: One-to-many communication
- **Network Manager**: Centralized network monitoring

### 4.3 AWS Direct Connect
- **Dedicated Network Connection**: 1 Gbps to 100 Gbps
- **Virtual Interfaces**: Public VIF, Private VIF, Transit VIF
- **Direct Connect Gateway**: Global access to VPCs
- **Link Aggregation Groups (LAG)**: Redundancy and bandwidth aggregation
- **Hosted Connections**: Partner-provided connections

### 4.4 AWS VPN
- **Site-to-Site VPN**: IPSec VPN between on-premises and AWS
- **Client VPN**: OpenVPN-based remote access
- **VPN CloudHub**: Hub-and-spoke VPN model
- **Acceleration**: AWS Global Accelerator for VPN traffic

### 4.5 Amazon CloudFront
- **CDN Service**: Global edge network, low latency content delivery
- **Origins**: S3, EC2, ELB, MediaStore, custom origins
- **Cache Behaviors**: Path patterns, TTL settings, query string forwarding
- **Edge Functions**: Lambda@Edge, CloudFront Functions
- **Security**: Field-level encryption, signed URLs/cookies, AWS WAF integration
- **Origin Access Identity (OAI) / Origin Access Control (OAC)**: Secure S3 origins
- **Real-Time Logs**: Real-time request logging
- **Cache Policies & Origin Request Policies**: Fine-grained cache control

### 4.6 AWS Global Accelerator
- **Static IP Anycast**: Two static IPs, global traffic routing
- **Accelerator Types**: Standard, Custom Routing
- **Use Cases**: Gaming, IoT, VoIP, global applications
- **Health Checks**: Automatic failover

### 4.7 AWS App Mesh
- **Service Mesh**: Microservices communication management
- **Envoy Proxy**: Sidecar proxy injection
- **Use Cases**: Traffic routing, circuit breaking, retries, observability

### 4.8 AWS Cloud WAN
- **Global Network**: Unified WAN across regions and on-premises
- **Core Network**: Centralized policy management
- **Segmentation**: Network isolation

### 4.9 Route 53
- **DNS Service**: Domain registration, DNS routing
- **Routing Policies**: 
  - Simple, Weighted, Latency-based, Failover
  - Geolocation, Geoproximity, Multivalue Answer
- **Health Checks**: Endpoint monitoring, alarm integration
- **Alias Records**: AWS resource mapping (ELB, CloudFront, S3)
- **Private Hosted Zones**: VPC-specific DNS
- **Resolver**: Hybrid DNS (on-premises to AWS and vice versa)
- **Traffic Flow**: Visual traffic policy builder

### GCP Comparison:
| AWS | GCP |
|-----|-----|
| VPC | VPC |
| Transit Gateway | N/A (use VPC peering/Cloud Router) |
| Direct Connect | Cloud Interconnect |
| Site-to-Site VPN | Cloud VPN |
| CloudFront | Cloud CDN |
| Global Accelerator | Global External HTTP(S) LB |
| Route 53 | Cloud DNS |
| App Mesh | Anthos Service Mesh |

---

## [Phase 5: Security, Identity & Compliance (Week 11-12)](./phase-05/index.md)

### 5.1 AWS IAM - Advanced
- **Policy Types**: Identity-based, resource-based, permissions boundaries
- **Policy Conditions**: IP restrictions, VPC endpoint restrictions, time-based access
- **Cross-Account Access**: IAM roles, trust policies, external ID
- **Service-Linked Roles**: Pre-defined roles for AWS services
- **IAM Access Analyzer**: External access analysis, unused access findings
- **IAM Identity Center (SSO)**: Single sign-on, AWS Organizations integration
- **Temporary Credentials**: STS (Security Token Service), AssumeRole, AssumeRoleWithSAML, AssumeRoleWithWebIdentity
- **Credential Reports & Access Advisor**: Audit and compliance

### 5.2 AWS KMS (Key Management Service)
- **Customer Master Keys (CMKs)**: Symmetric and asymmetric keys
- **Key Policies**: Resource-based policies for key access
- **Key Rotation**: Automatic annual rotation
- **Envelope Encryption**: Data encryption keys (DEKs) vs key encryption keys (KEKs)
- **Multi-Region Keys**: Replicate keys across regions
- **Custom Key Stores**: CloudHSM-backed keys
- **Key Grants**: Delegated permissions
- **Integration**: S3, EBS, RDS, Lambda, Secrets Manager, etc.

### 5.3 AWS Secrets Manager
- **Secret Rotation**: Automatic rotation for RDS, DocumentDB, Redshift
- **Secret Versions**: Staging labels (AWSCURRENT, AWSPENDING)
- **Cross-Account Access**: Resource policies
- **Replication**: Multi-region secrets

### 5.4 AWS Certificate Manager (ACM)
- **SSL/TLS Certificates**: Free public certificates
- **Private CA**: Private certificate authority
- **Integration**: ELB, CloudFront, API Gateway
- **Auto-Renewal**: Managed certificate lifecycle

### 5.5 AWS WAF (Web Application Firewall)
- **Web ACLs**: Rules for ALB, CloudFront, API Gateway, AppSync
- **Managed Rules**: AWS Managed Rules, Marketplace rules
- **Custom Rules**: IP sets, rate limiting, regex patterns
- **Bot Control**: Managed rule group for bot management
- **CAPTCHA & Challenge**: Bot mitigation actions

### 5.6 AWS Shield
- **Shield Standard**: Free DDoS protection for all AWS customers
- **Shield Advanced**: Enhanced DDoS protection, cost protection, 24/7 DRT (DDoS Response Team)
- **Integration**: CloudFront, Route 53, Global Accelerator, ELB

### 5.7 AWS Firewall Manager
- **Centralized Rule Management**: Cross-account, cross-region WAF rules
- **Security Policies**: VPC security groups, Network Firewall, Shield Advanced
- **Compliance Monitoring**: Automated policy enforcement

### 5.8 AWS Network Firewall
- **Stateful Firewall**: VPC-level traffic filtering
- **Suricata Rules**: Open-source IPS/IDS rules
- **TLS Inspection**: Encrypted traffic inspection
- **Integration**: Firewall Manager, VPC Flow Logs

### 5.9 AWS GuardDuty
- **Threat Detection**: ML-powered intelligent threat detection
- **Data Sources**: CloudTrail, VPC Flow Logs, DNS logs, EKS audit logs, S3 data events
- **Findings**: Automated threat intelligence, severity levels
- **Integration**: Security Hub, Lambda, SNS
- **Malware Protection**: S3 malware scanning

### 5.10 AWS Security Hub
- **Centralized Security View**: Aggregated findings from GuardDuty, Inspector, Macie, etc.
- **Security Standards**: CIS AWS Foundations, PCI DSS, AWS Foundational Security Best Practices
- **Automated Response**: Security Hub + EventBridge + Lambda
- **Cross-Region Aggregation**: Centralized security monitoring

### 5.11 AWS Inspector
- **Vulnerability Assessment**: EC2, ECR container images, Lambda functions
- **Agent-based & Agentless**: Deep inspection capabilities
- **Findings**: CVE database, CIS benchmarks
- **Integration**: Security Hub, EventBridge

### 5.12 AWS Macie
- **Data Discovery & Classification**: ML-powered PII detection
- **S3 Integration**: Automated sensitive data discovery
- **Findings**: Policy findings, sensitive data findings
- **Integration**: Security Hub, EventBridge

### 5.13 AWS CloudTrail
- **Audit Logging**: API activity logging across AWS services
- **Event Types**: Management events, data events, insight events
- **Trail Configuration**: Multi-region trails, organization trails
- **Log File Validation**: Integrity verification
- **Integration**: CloudWatch Logs, S3, Athena
- **Lake**: Managed security data lake for CloudTrail

### 5.14 AWS Config
- **Resource Inventory**: Configuration history, configuration snapshots
- **Config Rules**: Managed rules, custom rules (Lambda-backed)
- **Conformance Packs**: Pre-built compliance packs
- **Remediation**: Automated remediation via SSM Automation
- **Aggregator**: Multi-account, multi-region compliance view

### 5.15 AWS Artifact
- **Compliance Reports**: SOC, PCI DSS, ISO certifications
- **Agreement Management**: BAA, NDA management

### 5.16 AWS Audit Manager
- **Continuous Audit**: Automated evidence collection
- **Frameworks**: Pre-built compliance frameworks
- **Evidence Collection**: Multi-service evidence aggregation

### GCP Comparison:
| AWS | GCP |
|-----|-----|
| IAM | Cloud IAM |
| KMS | Cloud KMS |
| Secrets Manager | Secret Manager |
| ACM | Managed Certificates |
| WAF | Cloud Armor |
| Shield | Cloud Armor (DDoS) |
| GuardDuty | Security Command Center / Chronicle |
| Security Hub | Security Command Center |
| Inspector | Container Analysis / OS Login |
| Macie | Sensitive Data Protection |
| CloudTrail | Cloud Audit Logs |
| Config | Cloud Asset Inventory |

---

## [Phase 6: Serverless & Containerization (Week 13-14)](./phase-06/index.md)

### [6.1 AWS Lambda - Deep Dive](./phase-06/6.1_aws_lambda.md)
- **Cold Start Optimization**: Provisioned concurrency, SnapStart (Java)
- **Lambda Extensions**: External tools integration (monitoring, security)
- **Event Source Mapping**: SQS, Kinesis, DynamoDB Streams polling
- **Destinations**: Success/failure routing (SQS, SNS, Lambda, EventBridge)
- **Asynchronous Invocation**: Event queue, dead letter queues
- **Function URL**: Built-in HTTP(S) endpoint
- **Runtime API**: Custom runtimes (Rust, Dart, etc.)

### [6.2 Amazon API Gateway](./phase-06/6.2_api_gateway.md)
- **API Types**: REST API, HTTP API, WebSocket API
- **REST API Features**: 
  - Resource methods, integration types (Lambda, HTTP, AWS services, Mock)
  - Request/response transformations, mapping templates
  - Usage plans, API keys, throttling
  - Caching, Canary releases
- **HTTP API**: Lower latency, lower cost, JWT authorizers, CORS
- **WebSocket API**: Real-time bidirectional communication
- **Private APIs**: VPC endpoint integration
- **Custom Domain Names**: TLS certificate mapping

### 6.3 AWS AppSync
- **Managed GraphQL**: Real-time subscriptions, offline support
- **Data Sources**: DynamoDB, Lambda, RDS, HTTP, None
- **Resolvers**: VTL (Velocity Template Language) and JavaScript resolvers
- **Pipeline Resolvers**: Multi-step operations
- **Caching**: Per-resolver caching
- **Authorization**: API key, IAM, Cognito User Pools, OIDC

### 6.4 Amazon EventBridge
- **Event Bus**: Default, custom, partner event buses
- **Rules**: Event pattern matching, scheduled events (cron/rate)
- **Targets**: Lambda, SQS, SNS, Step Functions, API destinations, etc.
- **Schema Registry**: Event schema discovery and validation
- **EventBridge Pipes**: Point-to-point integrations with filtering and enrichment
- **EventBridge Scheduler**: Serverless task scheduling

### 6.5 AWS Step Functions
- **Workflow Types**: Standard (exactly-once, up to 1 year) vs Express (at-least-once, 5 minutes)
- **State Types**: Task, Choice, Wait, Pass, Succeed, Fail, Parallel, Map
- **Service Integrations**: Direct AWS service integration (Optimized integrations)
- **Error Handling**: Retry policies, catch blocks, dead letter queues
- **Express Workflows**: High-volume, short-duration workflows
- **Sync vs Async**: Synchronous and asynchronous execution
- **Step Functions Express**: Low-latency, high-throughput workflows
- **Callback Patterns**: Wait for external events

### 6.6 Amazon ECS (Elastic Container Service)
- **Launch Types**: EC2, Fargate (serverless), External (on-premises)
- **Components**: Clusters, task definitions, services, tasks
- **Task Definitions**: Container definitions, volumes, networking mode
- **Service Auto Scaling**: Target tracking, step scaling, scheduled scaling
- **Service Discovery**: CloudMap integration
- **ECS Anywhere**: Run ECS on-premises
- **Blue/Green Deployment**: CodeDeploy integration
- **Capacity Providers**: Mix EC2 and Fargate

### 6.7 Amazon EKS (Elastic Kubernetes Service)
- **Managed Kubernetes**: Control plane management, automatic upgrades
- **Node Groups**: Managed node groups, self-managed nodes, Fargate profiles
- **Add-ons**: CoreDNS, kube-proxy, VPC CNI, AWS Load Balancer Controller
- **EKS Anywhere**: On-premises Kubernetes
- **EKS Distro**: Open-source Kubernetes distribution
- **EKS Blueprints**: Infrastructure as Code patterns
- **Karpenter**: Dynamic node provisioning
- **Service Mesh Integration**: App Mesh, Istio

### 6.8 AWS Fargate
- **Serverless Containers**: No server management for ECS and EKS
- **Task Size**: vCPU and memory configuration
- **Networking**: awsvpc mode, security groups per task
- **Spot Integration**: Fargate Spot for cost savings
- **Platform Versions**: Latest features and patches

### 6.9 Amazon ECR (Elastic Container Registry)
- **Repositories**: Public and private repositories
- **Image Scanning**: Basic scanning (Clair), enhanced scanning (Amazon Inspector)
- **Lifecycle Policies**: Automated image cleanup
- **Replication**: Cross-region, cross-account replication
- **Pull-Through Cache**: Cache upstream registries

### 6.10 AWS App Runner
- **Quick Deployment**: Source code or container image
- **Auto Scaling**: Traffic-based scaling
- **CI/CD**: Automatic deployment from GitHub
- **Custom Domains**: TLS certificate management

### GCP Comparison:
| AWS | GCP |
|-----|-----|
| API Gateway | API Gateway / Cloud Endpoints |
| AppSync | N/A (use Firebase / custom GraphQL) |
| EventBridge | Eventarc |
| Step Functions | Workflows |
| ECS | Cloud Run / GKE |
| EKS | GKE |
| Fargate | Cloud Run |
| ECR | Artifact Registry |
| App Runner | Cloud Run |

---

## [Phase 7: DevOps & CI/CD (Week 15-16)](./phase-07/index.md)

### 7.1 AWS CodeCommit
- **Managed Source Control**: Git-based repositories
- **Authentication**: HTTPS (Git credentials), SSH (IAM keys)
- **Triggers**: Lambda, SNS, SQS integration
- **Migration**: Git repository migration tools

### 7.2 AWS CodeBuild
- **Build Service**: Compiles source code, runs tests, produces artifacts
- **Buildspec**: buildspec.yml configuration
- **Environments**: Managed images, custom images, Docker
- **Artifacts**: S3, ECR, CodePipeline integration
- **Cache**: Local caching, S3 caching
- **Reports**: Test reports (JUnit, Cucumber, etc.)
- **Batch builds**: Parallel and coordinated builds

### 7.3 AWS CodeDeploy
- **Deployment Service**: Automates application deployments
- **Compute Platforms**: EC2/On-premises, Lambda, ECS
- **Deployment Configurations**: 
  - In-place: One at a time, Half at a time, All at once
  - Blue/Green: For EC2 and ECS
- **AppSpec File**: Application specification
- **Hooks**: BeforeInstall, AfterInstall, ApplicationStart, etc.
- **Rollback**: Automatic rollback on failure
- **Deployment Groups**: Target sets for deployment

### 7.4 AWS CodePipeline
- **CI/CD Orchestration**: Visual pipeline builder
- **Pipeline Structure**: Source, Build, Test, Deploy, Approval stages
- **Actions**: Source (CodeCommit, GitHub, S3, ECR), Build (CodeBuild), Deploy (CodeDeploy, ECS, S3, CloudFormation)
- **Triggers**: Webhook, CloudWatch Events, manual
- **Artifacts**: S3 artifact store
- **Cross-Region Actions**: Multi-region deployment
- **Pipeline as Code**: CloudFormation, CDK

### 7.5 AWS CloudFormation
- **Infrastructure as Code**: JSON/YAML templates
- **Template Components**: Resources, Parameters, Mappings, Conditions, Outputs, Rules
- **Intrinsic Functions**: Ref, Fn::GetAtt, Fn::Join, Fn::Sub, Fn::If, etc.
- **Stack Operations**: Create, Update, Delete, Drift Detection
- **StackSets**: Cross-account, cross-region deployments
- **Change Sets**: Preview changes before applying
- **Nested Stacks**: Modular template design
- **Custom Resources**: Lambda-backed custom logic
- **Stack Policies**: Prevent resource updates/deletion
- **Deletion Policy**: Retain, Snapshot, Delete

### 7.6 AWS CDK (Cloud Development Kit)
- **Infrastructure as Code**: TypeScript, Python, Java, C#, Go
- **Constructs**: L1 (CFN resources), L2 (AWS constructs), L3 (patterns)
- **Stacks**: CloudFormation stack abstraction
- **App**: CDK application structure
- **Synthesis**: CDK to CloudFormation template
- **Testing**: Unit tests with assertions
- **Aspects**: Cross-cutting concerns
- **Migration**: From CloudFormation to CDK

### 7.7 AWS Cloud Development Kit for Terraform (CDKTF)
- **Terraform with CDK**: Use familiar programming languages
- **Providers**: Terraform provider support

### 7.8 AWS Systems Manager (SSM)
- **Parameter Store**: Hierarchical parameters, SecureString (KMS encryption)
- **Session Manager**: Secure shell access without SSH keys
- **Run Command**: Remote command execution across instances
- **Patch Manager**: Automated OS patching
- **Automation**: Simplified common maintenance tasks
- **Inventory**: Managed instance metadata
- **State Manager**: Desired state configuration
- **OpsCenter**: IT operations management
- **Incident Manager**: Incident response automation

### 7.9 AWS Cloud9
- **Cloud IDE**: Browser-based development environment
- **Integration**: Lambda, CodeCommit, CodePipeline
- **Collaboration**: Real-time pair programming

### 7.10 AWS Amplify
- **Full-Stack Development**: Frontend + Backend
- **Frontend**: React, Vue, Angular, iOS, Android, Flutter
- **Backend**: Auth, API, Storage, Functions, Analytics
- **Hosting**: CI/CD, custom domains, branch-based deployments
- **Studio**: Visual development environment

### GCP Comparison:
| AWS | GCP |
|-----|-----|
| CodeCommit | Cloud Source Repositories |
| CodeBuild | Cloud Build |
| CodeDeploy | Cloud Deploy |
| CodePipeline | Cloud Build (pipelines) |
| CloudFormation | Cloud Deployment Manager |
| CDK | Config Connector / Terraform |
| Systems Manager | Cloud Operations Suite |
| Cloud9 | Cloud Shell / Cloud Code |
| Amplify | Firebase |

---

## [Phase 8: Monitoring, Logging & Observability (Week 17-18)](./phase-08/index.md)

### 8.1 Amazon CloudWatch
- **Metrics**: Namespace, dimensions, statistics, percentiles
- **Logs**: Log groups, log streams, log retention, log classes
- **Log Insights**: Query language for log analysis
- **Alarms**: Metric alarms, composite alarms, anomaly detection
- **Dashboards**: Custom dashboards, cross-account dashboards
- **Events (EventBridge)**: Rule-based event routing
- **Synthetics Canaries**: Endpoint monitoring, visual monitoring
- **Container Insights**: ECS/EKS container monitoring
- **Lambda Insights**: Lambda function monitoring
- **Application Insights**: Application monitoring with automatic discovery
- **Evidently**: A/B testing and feature flags
- **RUM (Real User Monitoring)**: Client-side performance monitoring
- **Cross-Account Observability**: Centralized monitoring

### 8.2 AWS X-Ray
- **Distributed Tracing**: End-to-end request tracing
- **Service Map**: Visual service dependency map
- **Segments & Subsegments**: Trace structure
- **Annotations & Metadata**: Custom trace data
- **Sampling**: Trace sampling rules
- **Integration**: Lambda, ECS, EKS, API Gateway, SDK
- **X-Ray Insights**: Automated issue detection

### 8.3 AWS CloudTrail - Advanced
- **Lake**: Managed data lake for CloudTrail logs
- **Insights**: Unusual API activity detection
- **Event Data Store**: Query CloudTrail events with SQL

### 8.4 AWS Trusted Advisor
- **Checks**: Cost optimization, performance, security, fault tolerance, service limits
- **Categories**: Core checks (free), Full checks (Business/Enterprise support)
- **Recommendations**: Actionable best practices

### 8.5 AWS Service Health Dashboard
- **Global Service Status**: AWS service availability
- **Personal Health Dashboard**: Account-specific service events

### 8.6 Amazon Managed Grafana
- **Managed Grafana**: Fully managed Grafana service
- **Data Sources**: CloudWatch, Prometheus, X-Ray, etc.
- **Alerting**: Grafana alerting

### 8.7 Amazon Managed Service for Prometheus
- **Managed Prometheus**: Serverless container monitoring
- **Remote Write**: Prometheus remote write
- **Integration**: EKS, ECS, self-managed Kubernetes

### 8.8 AWS Distro for OpenTelemetry
- **OpenTelemetry**: Vendor-neutral observability
- **Collectors**: Metrics, traces, logs collection
- **Integration**: CloudWatch, X-Ray, Prometheus

### GCP Comparison:
| AWS | GCP |
|-----|-----|
| CloudWatch | Cloud Monitoring / Cloud Logging |
| X-Ray | Cloud Trace |
| CloudTrail | Cloud Audit Logs |
| Trusted Advisor | Recommender / Active Assist |
| Personal Health Dashboard | Cloud Status Dashboard |
| Managed Grafana | Cloud Monitoring (Dashboards) |
| Managed Prometheus | Cloud Monitoring (Prometheus) |

---

## [Phase 9: Advanced Topics (Week 19-22)](./phase-09/index.md)

### 9.1 Messaging & Integration
- **Amazon SQS (Simple Queue Service)**:
  - Standard queues: At-least-once delivery, high throughput
  - FIFO queues: Exactly-once processing, ordering guarantees
  - Visibility timeout, dead letter queues (DLQ), delay queues
  - Server-side encryption, SSE-SQS, SSE-KMS
  - Message attributes, message system attributes
  - SQS Extended Client Library: Large message handling
- **Amazon SNS (Simple Notification Service)**:
  - Topics: Standard and FIFO topics
  - Subscriptions: Email, SMS, Lambda, SQS, HTTP/S, application endpoints
  - Message filtering: Subscription filter policies
  - Message attributes, message structure
  - Mobile push notifications: APNS, FCM, ADM
  - Topic policies, SSE
- **Amazon MQ**: Managed Apache ActiveMQ and RabbitMQ
- **Amazon MSK (Managed Streaming for Apache Kafka)**:
  - Apache Kafka clusters: Provisioned and serverless
  - MSK Connect: Kafka Connect managed connectors
  - MSK Serverless: Auto-scaling Kafka
  - Integration: Lambda, Kinesis Data Analytics
- **Amazon Kinesis**:
  - Kinesis Data Streams: Real-time data streaming, shards, enhanced fan-out
  - Kinesis Data Firehose: Load streaming data to S3, Redshift, Elasticsearch, Splunk
  - Kinesis Data Analytics: Real-time stream processing (Apache Flink)
  - Kinesis Video Streams: Video streaming and analytics

### 9.2 Big Data & Analytics
- **Amazon EMR (Elastic MapReduce)**:
  - Hadoop, Spark, Hive, Presto, Flink ecosystems
  - EMR on EC2, EMR on EKS, EMR Serverless
  - Instance fleets, managed scaling, spot instances
  - Notebooks: EMR Studio, Jupyter integration
  - Step execution: Job orchestration
- **AWS Glue**:
  - Data Catalog: Centralized metadata repository
  - ETL Jobs: Spark-based serverless ETL
  - Glue Studio: Visual ETL authoring
  - DataBrew: Visual data preparation
  - Crawlers: Automatic schema discovery
  - Triggers: Event-based, schedule-based, conditional
  - Workflows: Multi-job orchestration
  - Glue Streaming ETL: Real-time data processing
- **Amazon Athena**:
  - Serverless SQL queries on S3
  - Athena Federated Query: Query across multiple data sources
  - Athena for Apache Spark: Interactive Spark sessions
  - Workgroups: Query isolation and cost control
  - Data Source Connectors: DynamoDB, JDBC, CloudWatch Logs
- **Amazon QuickSight**:
  - BI Dashboards: Interactive visualizations
  - SPICE: In-memory calculation engine
  - ML Insights: Anomaly detection, forecasting
  - Q: Natural language querying
  - Embedded Analytics: Dashboard embedding
  - Paginated Reports: Formatted report generation
- **AWS Data Pipeline**: Legacy orchestration service
- **AWS Lake Formation**:
  - Data Lake: Centralized data repository
  - Blueprints: Automated data ingestion
  - Governance: Fine-grained access control
  - Transactions: ACID transactions on S3 (Iceberg, Hudi, Delta Lake)

### 9.3 Machine Learning & AI
- **Amazon SageMaker**:
  - Studio: Integrated ML development environment
  - Notebooks: Jupyter notebooks with ML optimized instances
  - Training: Distributed training, spot training, automatic model tuning (Hyperparameter Optimization)
  - Processing: Data preprocessing and postprocessing
  - Endpoints: Real-time inference, multi-model endpoints, inference pipelines
  - Batch Transform: Large-scale batch inference
  - Model Monitor: Drift detection
  - Clarify: Bias detection and explainability
  - Pipelines: ML workflow orchestration
  - Feature Store: Centralized feature management
  - Canvas: No-code ML model building
  - Ground Truth: Data labeling service
- **Amazon Bedrock**:
  - Foundation Models: Access to leading FMs (Claude, Llama, Stable Diffusion, etc.)
  - Agents: Build AI agents with reasoning capabilities
  - Knowledge Bases: RAG (Retrieval Augmented Generation)
  - Guardrails: Content filtering and safety
  - Custom Models: Fine-tune foundation models
- **Amazon Rekognition**:
  - Image/Video Analysis: Object detection, facial recognition, text detection
  - Custom Labels: Train custom vision models
  - Content Moderation: Automated content filtering
- **Amazon Polly**: Text-to-speech service
- **Amazon Transcribe**: Speech-to-text, real-time and batch
- **Amazon Translate**: Neural machine translation
- **Amazon Comprehend**: NLP service (sentiment, entities, key phrases)
- **Amazon Lex**: Build conversational interfaces (chatbots)
- **Amazon Personalize**: Real-time personalization and recommendations
- **Amazon Forecast**: Time-series forecasting
- **Amazon Kendra**: Intelligent enterprise search
- **Amazon CodeWhisperer**: AI-powered code completion
- **Amazon Q**: Generative AI-powered assistant for AWS

### 9.4 IoT & Edge Computing
- **AWS IoT Core**:
  - MQTT broker: Device communication
  - Device Shadows: Device state management
  - Rules Engine: Message routing and transformation
  - Device Defender: Security monitoring
  - Fleet Provisioning: Automated device onboarding
- **AWS IoT Greengrass**:
  - Edge runtime: Local compute, messaging, data caching
  - Components: Deployable software modules
  - ML at the edge: Local inference
- **Amazon FreeRTOS**: Open-source RTOS for microcontrollers
- **AWS IoT Analytics**: IoT data analytics pipeline
- **AWS IoT Events**: IoT event detection and response
- **AWS IoT TwinMaker**: Digital twin creation
- **AWS IoT FleetWise**: Vehicle data collection

### 9.5 Migration & Transfer
- **AWS Migration Hub**: Centralized migration tracking
- **AWS Application Discovery Service**: On-premises application inventory
- **AWS Application Migration Service (MGN)**: Lift-and-shift migration (formerly CloudEndure)
- **AWS Database Migration Service (DMS)**:
  - Homogeneous migrations: Same database engine
  - Heterogeneous migrations: Schema conversion (SCT)
  - Continuous replication: CDC (Change Data Capture)
  - Endpoints: Source and target database connections
- **AWS Server Migration Service (SMS)**: Legacy, replaced by MGN
- **AWS Snow Family**:
  - Snowcone: Small, portable edge computing
  - Snowball: Petabyte-scale data transfer
  - Snowball Edge: Compute + storage
  - Snowmobile: Exabyte-scale data transfer
- **AWS DataSync**: Online data transfer to AWS
- **AWS Transfer Family**: Managed SFTP, FTPS, FTP

### 9.6 Media Services
- **Amazon Elastic Transcoder**: Legacy media transcoding
- **AWS Elemental MediaConvert**: File-based video transcoding
- **AWS Elemental MediaLive**: Live video processing
- **AWS Elemental MediaPackage**: Video packaging and origination
- **AWS Elemental MediaStore**: Media-optimized storage
- **AWS Elemental MediaTailor**: Server-side ad insertion
- **Amazon Interactive Video Service (IVS)**: Live streaming

### 9.7 Game Development
- **Amazon GameLift**: Managed game server hosting
- **Amazon Lumberyard**: Game engine (now Open 3D Engine)
- **AWS GameKit**: Game backend integration

### 9.8 Blockchain
- **Amazon Managed Blockchain**: Managed Hyperledger Fabric and Ethereum
- **Amazon Quantum Ledger Database (QLDB)**: Immutable ledger

### 9.9 Quantum Computing
- **Amazon Braket**: Quantum computing platform
- **Quantum Solutions Lab**: Consulting for quantum applications

### 9.10 Satellite & Ground Station
- **AWS Ground Station**: Managed satellite ground station service

### GCP Comparison:
| AWS | GCP |
|-----|-----|
| SQS/SNS | Pub/Sub |
| MSK | Pub/Sub / Dataflow |
| Kinesis | Dataflow / Pub/Sub |
| EMR | Dataproc |
| Glue | Dataflow / Dataprep |
| Athena | BigQuery |
| QuickSight | Looker / Data Studio |
| Lake Formation | BigLake |
| SageMaker | Vertex AI |
| Bedrock | Vertex AI (Model Garden) |
| Rekognition | Vision AI |
| IoT Core | Cloud IoT Core |
| DMS | Database Migration Service |
| Snow Family | Transfer Appliance |

---

## [Phase 10: Certification Path (Ongoing)](./phase-10/index.md)

### 10.1 Foundational Level
- **AWS Certified Cloud Practitioner**:
  - Target: Business roles, sales, non-technical
  - Topics: Cloud concepts, security, technology, billing
  - Preparation: 2-4 weeks
  - Exam: 65 questions, 90 minutes, $100

### 10.2 Associate Level
- **AWS Certified Solutions Architect - Associate (SAA-C03)**:
  - Target: Solutions architects, developers with 1+ year experience
  - Topics: Resilient architectures, high-performing architectures, secure applications, cost-optimized architectures
  - Preparation: 6-8 weeks
  - Exam: 65 questions, 130 minutes, $150
  - **Recommended as your first technical certification**

- **AWS Certified Developer - Associate (DVA-C02)**:
  - Target: Developers with 1+ year experience
  - Topics: AWS SDKs, CI/CD, serverless, security, deployment
  - Preparation: 6-8 weeks
  - Exam: 65 questions, 130 minutes, $150

- **AWS Certified SysOps Administrator - Associate (SOA-C02)**:
  - Target: System administrators with 1+ year experience
  - Topics: Monitoring, deployment, security, networking, automation
  - Preparation: 6-8 weeks
  - Exam: 65 questions, 130 minutes, $150

### 10.3 Professional Level
- **AWS Certified Solutions Architect - Professional (SAP-C02)**:
  - Target: Experienced solutions architects (2+ years)
  - Topics: Complex multi-tier applications, hybrid architectures, migration, cost optimization
  - Prerequisites: SAA-C03 recommended
  - Preparation: 8-12 weeks
  - Exam: 75 questions, 180 minutes, $300

- **AWS Certified DevOps Engineer - Professional (DOP-C02)**:
  - Target: DevOps engineers (2+ years)
  - Topics: CI/CD, infrastructure as code, monitoring, security, automation
  - Prerequisites: DVA-C02 or SOA-C02 recommended
  - Preparation: 8-12 weeks
  - Exam: 75 questions, 180 minutes, $300

### 10.4 Specialty Certifications
- **AWS Certified Security - Specialty (SCS-C02)**:
  - Topics: Incident response, logging/monitoring, infrastructure security, identity/access, data protection
  - Preparation: 8-10 weeks
  - Exam: 65 questions, 170 minutes, $300

- **AWS Certified Advanced Networking - Specialty (ANS-C01)**:
  - Topics: VPC, hybrid connectivity, network security, automation, optimization
  - Preparation: 8-10 weeks
  - Exam: 65 questions, 170 minutes, $300

- **AWS Certified Database - Specialty (DBS-C01)**:
  - Topics: RDS, DynamoDB, Redshift, migration, optimization
  - Preparation: 8-10 weeks
  - Exam: 65 questions, 180 minutes, $300

- **AWS Certified Machine Learning - Specialty (MLS-C01)**:
  - Topics: SageMaker, data engineering, exploratory data analysis, modeling, MLOps
  - Preparation: 10-12 weeks
  - Exam: 65 questions, 180 minutes, $300

- **Other Specialties**: Data Analytics, SAP on AWS, Alexa Skill Builder, Game Tech

### 10.5 Recommended Certification Path for You
```
1. AWS Certified Solutions Architect - Associate (Start Here)
   ↓
2. AWS Certified Developer - Associate
   ↓
3. AWS Certified SysOps Administrator - Associate
   ↓
4. AWS Certified Solutions Architect - Professional
   ↓
5. AWS Certified DevOps Engineer - Professional
   ↓
6. Specialty (Choose based on career focus):
   - Security Specialty (Recommended)
   - Advanced Networking Specialty
   - Database Specialty
```

---

## 🛠️ Hands-On Labs & Projects

### Beginner Projects
1. **Static Website Hosting**: S3 + CloudFront + Route 53 + ACM
2. **Serverless API**: API Gateway + Lambda + DynamoDB
3. **EC2 Web Server**: VPC + EC2 + ALB + Auto Scaling + RDS
4. **CI/CD Pipeline**: CodeCommit + CodeBuild + CodeDeploy + CodePipeline

### Intermediate Projects
5. **Microservices Architecture**: ECS/EKS + ALB + Service Discovery + X-Ray
6. **Data Pipeline**: Kinesis + Lambda + S3 + Athena + QuickSight
7. **Multi-Tier Application**: VPC + ALB + Auto Scaling + RDS Multi-AZ + ElastiCache + CloudFront
8. **Serverless Event-Driven App**: EventBridge + Step Functions + Lambda + SQS + SNS

### Advanced Projects
9. **Hybrid Cloud Setup**: Direct Connect/VPN + Transit Gateway + On-premises integration
10. **Machine Learning Pipeline**: SageMaker + Step Functions + API Gateway + Lambda
11. **Multi-Region Disaster Recovery**: Route 53 + Aurora Global Database + S3 CRR + DynamoDB Global Tables
12. **Security Automation**: GuardDuty + Security Hub + Lambda + SNS + automated remediation

---

## 📚 Recommended Learning Resources

### Official AWS Resources
- **AWS Documentation**: docs.aws.amazon.com
- **AWS Free Tier**: 12 months free + always free services
- **AWS Skill Builder**: Free and paid digital training (skillbuilder.aws)
- **AWS Workshops**: Hands-on workshops (workshops.aws)
- **AWS re:Invent Videos**: YouTube channel with deep-dive sessions
- **AWS Well-Architected Labs**: wellarchitectedlabs.com
- **AWS Samples GitHub**: github.com/aws-samples

### Practice Exams
- **AWS Official Practice Exams**: Available on AWS Training website
- **Tutorials Dojo**: High-quality practice exams (tutorialsdojo.com)
- **Whizlabs**: Practice tests and labs (whizlabs.com)
- **A Cloud Guru**: Courses and hands-on labs (acloudguru.com)
- **Linux Academy / CloudAcademy**: Comprehensive AWS training

### Books
- **"AWS Certified Solutions Architect Official Study Guide"** - Joe Baron et al.
- **"AWS Certified Developer Official Study Guide"** - Nick Alteen et al.
- **"Amazon Web Services in Action"** - Andreas Wittig & Michael Wittig
- **"The Good Parts of AWS"** - Daniel Vassallo
- **"AWS for Solutions Architects"** - Saurabh Shrivastava et al.

### Hands-On Platforms
- **AWS Free Tier**: Real AWS environment
- **CloudAcademy / A Cloud Guru**: Sandbox environments
- **Qwiklabs**: Short, focused labs
- **CloudFormation/Terraform**: Infrastructure as Code practice

---

## ⏰ Suggested Learning Timeline

| Phase | Topic | Duration | Key Deliverable |
|-------|-------|----------|-----------------|
| 1 | Fundamentals & Account Setup | 2 weeks | AWS account with MFA, CLI configured, basic IAM setup |
| 2 | Core Compute Services | 3 weeks | Multi-tier EC2 app with ALB, Auto Scaling, Lambda function |
| 3 | Storage & Databases | 3 weeks | S3 static site, DynamoDB app, RDS multi-AZ setup |
| 4 | Networking & CDN | 2 weeks | Custom VPC with subnets, CloudFront distribution |
| 5 | Security & Compliance | 2 weeks | WAF rules, GuardDuty enabled, CloudTrail configured |
| 6 | Serverless & Containers | 2 weeks | ECS/EKS cluster, API Gateway + Lambda app |
| 7 | DevOps & CI/CD | 2 weeks | Full CI/CD pipeline, CloudFormation/CDK templates |
| 8 | Monitoring & Observability | 2 weeks | CloudWatch dashboards, X-Ray tracing, alarms |
| 9 | Advanced Topics | 4 weeks | Big data pipeline, ML model, IoT prototype |
| 10 | Certification Prep | Ongoing | Pass SAA-C03, then professional certs |

**Total Estimated Time**: 22-24 weeks for comprehensive coverage

---

## 💡 Tips for GCP Professionals

1. **Leverage Your Cloud Knowledge**: Core concepts (regions, zones, IAM, networking) are similar - focus on AWS-specific implementations
2. **Service Mapping**: Use the comparison tables to quickly find AWS equivalents of GCP services you know
3. **Hands-On First**: AWS Free Tier is generous - build real projects rather than just reading
4. **Console + CLI + IaC**: Learn all three approaches; start with Console, then CLI, then CloudFormation/CDK
5. **Well-Architected Reviews**: Regularly review your architectures against AWS best practices
6. **Cost Awareness**: Set up billing alerts immediately - AWS costs can escalate quickly
7. **Join Communities**: AWS User Groups, r/aws, AWS re:Post forums
8. **Follow AWS Blogs**: AWS News Blog, AWS Compute Blog, AWS Security Blog

---

*This roadmap is designed to take you from AWS fundamentals to advanced topics, with a focus on practical, hands-on learning. Adjust the timeline based on your availability and prior experience. Good luck with your AWS journey! 🚀*
