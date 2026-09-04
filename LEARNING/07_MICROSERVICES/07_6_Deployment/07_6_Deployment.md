# 07_6_Deployment - Master Book Index & Roadmap

---

## Part I: Containerization & Orchestration (Containerization_Docker & Orchestration_Kubernetes)

### 1. Containerization with Docker
- Moving from Virtual Machines to Microservice Containers
- Writing Production Dockerfiles for Python Microservices (Multi-stage builds, `.dockerignore`, Non-root security)
- Docker Compose for Local Microservices Topology Orchestration
- Optimizing Container Image Sizes & Security Vulnerability Scanning (Trivy, Grype)

### 2. Microservice Orchestration with Kubernetes (K8s)
- Kubernetes Architecture: Control Plane (API Server, Etcd, Scheduler) & Worker Nodes (Kubelet, Kube-Proxy)
- Core Workload Objects: Pods, Deployments, StatefulSets, DaemonSets, Jobs
- Service Networking: ClusterIP, NodePort, LoadBalancer, Ingress Controllers (Nginx, Traefik)
- Pod Lifecycle, Liveness Probes (`/healthz`), Readiness Probes (`/readyz`), and Startup Probes
- Resource Management: CPU & Memory Requests, Limits, Horizontal Pod Autoscaler (HPA)

---

## Part II: Service Discovery, Configuration & Deployment Strategies (Service_Discovery, Configuration_Management & Deployment_Strategies)

### 3. Service Discovery & Registration
- Client-Side Service Discovery vs Server-Side Service Discovery
- Service Registries: Consul, Eureka, Kubernetes Native DNS (`kube-dns` / `CoreDNS`)
- Dynamic Endpoint Resolution & Health Checking Integration

### 4. Centralized Configuration Management
- Separating Configuration from Code (12-Factor App Methodology)
- Environment-Based Configuration vs Externalized Config Servers (Spring Cloud Config, HashiCorp Consul)
- Kubernetes ConfigMaps & Secrets Management (HashiCorp Vault, AWS Secrets Manager, Sealed Secrets)
- Dynamic Configuration Reloading without Service Restart

### 5. Advanced Deployment Strategies
- **Recreate / Rolling Update**: Standard Zero-Downtime Deployment
- **Blue-Green Deployment**: Instant Traffic Switching between Isolated Environments
- **Canary Deployment**: Progressive Rollout to Percentage of Users (Argo Rollouts, Flagger)
- **A/B Testing & Feature Flags**: Dynamic Feature Toggles (LaunchDarkly, Unleash)
- GitOps Continuous Deployment (ArgoCD, FluxCD)
