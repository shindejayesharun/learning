# 10_CLOUD - Master Index

---

## 10_1_Cloud_Fundamentals

### Computing_Models
1. **IaaS (Infrastructure as a Service)**
   - EC2, Compute Engine, Virtual Machines
   - Hypervisors & Hardware Virtualization
   - Shared Responsibility Model (Infrastructure vs App layer)
2. **PaaS (Platform as a Service)**
   - Elastic Beanstalk, App Engine, Cloud Run
   - Managed Runtimes & Container Orchestration
   - Scaling Policies & Reduced Operational Overhead
3. **SaaS (Software as a Service)**
   - Google Workspace, Office 365, Salesforce
   - Fully Managed Applications
4. **FaaS / Serverless Computing**
   - AWS Lambda, Cloud Functions
   - Event-driven Triggers & Scale-to-Zero

### Cloud_Native_Concepts
5. **12-Factor App Methodology**
   - Codebase, Dependencies, Config, Backing services, Build/Run/Release, Stateless Processes, Port binding, Concurrency, Disposability, Dev/prod parity, Logs, Admin processes
6. **Stateless vs Stateful Architectures**
   - Decoupling Compute from Storage
   - Session Externalization (Redis, Memcached)
7. **High Availability (HA) & Fault Tolerance**
   - Multi-AZ vs Multi-Region Architectures
   - Active-Active vs Active-Passive Deployments
   - RTO (Recovery Time Objective) & RPO (Recovery Point Objective)

### Cloud_Security_Basics
8. **Shared Responsibility Model**
   - Cloud Provider (Security OF the Cloud) vs Customer (Security IN the Cloud)
9. **IAM (Identity and Access Management) Principles**
   - Least Privilege Principle (PoLP)
   - Zero Trust Architecture (ZTA)
   - Role-Based Access Control (RBAC) & Attribute-Based Access Control (ABAC)
10. **Data Encryption**
    - Encryption at Rest (KMS, Customer-Managed Keys)
    - Encryption in Transit (TLS 1.3, Mutual TLS)

---

## 10_2_AWS

### Fundamentals & IAM
11. **AWS Global Infrastructure**
    - Regions, Availability Zones (AZs), Local Zones, Edge Locations (CloudFront POPs)
12. **AWS IAM (Identity and Access Management)**
    - Users, Groups, Roles, Policies (JSON format)
    - Identity Federation & AWS IAM Identity Center (Single Sign-On)
    - Service Linked Roles & AssumeRole Security Pattern

### Compute & Serverless
13. **Amazon EC2 (Elastic Compute Cloud)**
    - Instance Types (General, Compute, Memory, Storage, GPU)
    - Purchasing Options (On-Demand, Reserved, Savings Plans, Spot)
    - AMI (Amazon Machine Image) & User Data Scripts
    - Auto Scaling Groups (ASG) & Target Tracking Policies
14. **AWS Lambda**
    - Serverless Execution Engine & Micro-billing
    - Execution Environments, Cold Starts, Provisioned Concurrency
    - VPC Peering & Lambda Layer Dependency Management
15. **Amazon ECS & EKS (Containers)**
    - ECS: Tasks, Services, Task Definitions, Fargate vs EC2 Launch Types
    - EKS: Managed Kubernetes Control Plane & Worker Nodes

### Networking
16. **Amazon VPC (Virtual Private Cloud)**
    - Subnets (Public vs Private), Internet Gateways (IGW), NAT Gateways
    - Route Tables & CIDR Block IP Design
    - Security Groups (Stateful) vs Network ACLs (NACLs - Stateless)
    - VPC Peering, Transit Gateway, VPC Endpoints (Interface vs Gateway)
17. **AWS Elastic Load Balancing (ELB)**
    - ALB (Application Load Balancer - Layer 7) vs NLB (Network Load Balancer - Layer 4)
    - Target Groups, Health Checks, Path-Based Routing

### Storage & Database
18. **Amazon S3 (Simple Storage Service)**
    - Bucket Policies, Lifecycle Rules, Storage Classes (Standard, IA, Glacier)
    - S3 Versioning, Pre-signed URLs, CORS
19. **Amazon EBS & EFS**
    - EBS (Elastic Block Store) - gp3, io2, Volume Snapshots
    - EFS (Elastic File System) - Shared NFS
20. **Amazon RDS & Aurora**
    - Relational Databases (PostgreSQL, MySQL) Multi-AZ Replication
    - Aurora Serverless v2, Global Databases, Read Replicas
21. **Amazon DynamoDB**
    - NoSQL Key-Value Store, Partition Key, Sort Key
    - Global Secondary Indexes (GSI) & DynamoDB Streams

### Monitoring & Infrastructure as Code (IaC)
22. **Amazon CloudWatch & CloudTrail**
    - CloudWatch Metrics, Alarms, Logs Insights
    - CloudTrail API Audit Logs
23. **AWS CloudFormation & CDK**
    - Declarative Infrastructure Templates & AWS CDK TypeScript/Python Constructs

---

## 10_3_GCP

### Fundamentals & IAM
24. **GCP Resource Hierarchy**
    - Organization -> Folders -> Projects -> Resources
25. **Google Cloud IAM**
    - Google Accounts, Service Accounts, Workload Identity
    - Primitive Roles, Predefined Roles, Custom Roles
    - IAM Recommender & Least Privilege Enforcement

### Compute & Serverless
26. **Google Compute Engine (GCE)**
    - VM Instances, Machine Families (N2, C2, M2, A100)
    - Spot VMs & Instance Groups (MIGs - Managed Instance Groups)
27. **Google Cloud Run**
    - Fully Managed Serverless Container Platform (Knative-based)
    - Scale to zero, concurrency per instance, CPU allocation rules
28. **Google Cloud Functions**
    - Event-Driven FaaS (2nd Gen built on Cloud Run)
29. **Google Kubernetes Engine (GKE)**
    - GKE Standard vs GKE Autopilot (Fully Managed Nodes & Control Plane)

### Networking
30. **GCP VPC (Virtual Private Cloud)**
    - Global VPC Architecture & Subnets
    - Cloud NAT, Firewall Rules, Private Google Access
    - Shared VPC & VPC Network Peering
31. **Cloud Load Balancing**
    - Global External HTTP(S) Load Balancer (Anycast IP)
    - Regional Internal HTTP(S) & Network Load Balancers

### Storage & Database
32. **Google Cloud Storage (GCS)**
    - Buckets, Storage Classes (Standard, Nearline, Coldline, Archive)
    - IAM Conditions, Signed URLs, Object Lifecycle Management
33. **Cloud SQL & Spanner**
    - Managed PostgreSQL/MySQL with High Availability Failover
    - Cloud Spanner: Globally Distributed Relational Database (Strong Consistency)
34. **Cloud Bigtable & Firestore**
    - Bigtable: NoSQL Wide-column database for high-throughput time-series
    - Firestore: Document-oriented NoSQL database for web/mobile

### Monitoring & Pub/Sub
35. **Cloud Pub/Sub**
    - Global Messaging System, Topics, Subscriptions, Dead-Letter Queues
36. **Google Cloud Operations Suite (formerly Stackdriver)**
    - Cloud Logging, Cloud Monitoring, Cloud Trace, Error Reporting

---

## 10_4_Cloud_Comparison

### Service Mapping Matrix
37. **AWS vs GCP Equivalent Services**
    - Compute: EC2 vs GCE | Lambda vs Cloud Functions | ECS/EKS vs GKE | Cloud Run
    - Storage: S3 vs GCS | EBS vs Persistent Disk | EFS vs Filestore
    - Databases: RDS vs Cloud SQL | DynamoDB vs Firestore/Bigtable | Aurora vs Cloud Spanner
    - Networking: AWS VPC vs GCP Global VPC | ALB vs Global HTTP(S) LB
    - IAM: AWS IAM vs GCP IAM | AWS Security Groups vs GCP Firewall Rules

### Architecture & Cost Strategy
38. **Multi-Cloud Architecture Patterns**
    - Multi-Cloud Redundancy & Hybrid Cloud (AWS Outposts, Anthos/GKE Enterprise)
    - Cloud Cost Optimization (FinOps, Reserved Instances, Committed Use Discounts)
