# 11_DEVOPS - Master Index

---

## 11_1_Docker

### Containerization Fundamentals
1. **Virtual Machines vs Containers**
   - OS Kernel Sharing vs Hypervisor Isolation
   - Container Image Layers & Union File System (Overlay2)
   - Namespaces (pid, net, ipc, mnt, uts, user) & Control Groups (cgroups)
2. **Dockerfile Best Practices**
   - Multi-Stage Builds for Minimal Image Size
   - Layer Caching Optimization & Order of Execution
   - Non-Root User Execution (`USER 10001`)
   - Distroless & Alpine Base Images
   - `.dockerignore` Rules
3. **Docker Networking & Storage**
   - Network Drivers (Bridge, Host, Overlay, Macvlan, None)
   - Volume Types (Named Volumes, Bind Mounts, tmpfs)
   - Data Persistence & Container Volume Drivers
4. **Docker Compose & Container Orchestration**
   - `docker-compose.yml` Specification (Version 3.8+)
   - Service Dependencies (`depends_on` with health checks)
   - Environment Files (`.env`) & Variable Expansion
   - Local Microservices Multi-container Environment

---

## 11_2_Kubernetes

### Architecture & Workloads
5. **Kubernetes Control Plane & Worker Node Components**
   - Control Plane: kube-apiserver, etcd, kube-scheduler, kube-controller-manager
   - Worker Nodes: kubelet, kube-proxy, Container Runtime (containerd/CRI-O)
6. **Workload API Objects**
   - Pods (Lifecycle, Static Pods, Sidecar Pattern)
   - Deployments (Rolling Updates, Rollbacks, Replicas)
   - StatefulSets (Persistent Identity, Ordered Deployment, PVC Templates)
   - DaemonSets (Log Collectors, CNI Plugins per Node)
   - Jobs & CronJobs (Batch Execution & Retention)
7. **Networking & Ingress**
   - Kubernetes Networking Model (Pod-to-Pod IP Communication)
   - Services (ClusterIP, NodePort, LoadBalancer, ExternalName)
   - Ingress Controllers (NGINX, Traefik) & Ingress Resources
   - NetworkPolicies (Calico, Cilium eBPF Isolation)
8. **Configuration & Storage**
   - ConfigMaps & Secrets (Environment Vars, Volume Mounts)
   - PersistentVolumes (PV), PersistentVolumeClaims (PVC), StorageClasses (CSI)
9. **Helm Package Manager & GitOps**
   - Helm Charts, Templates (`templates/`), `values.yaml`
   - Helm Release Lifecycle (Install, Upgrade, Rollback)

---

## 11_3_Terraform

### Infrastructure as Code (IaC)
10. **Terraform Architecture & Core Concepts**
    - Declarative vs Imperative IaC
    - Provider Model (AWS, GCP, Azure, Kubernetes, Helm)
    - HCL Syntax (Blocks, Arguments, Attributes)
11. **State Management & Remote Backends**
    - `terraform.tfstate` Locking & Encryption
    - Remote Backends (AWS S3 + DynamoDB Locking, GCP GCS Backend)
    - State Drift & `terraform refresh` / `terraform import`
12. **Modules & Reusability**
    - Root Module vs Child Modules
    - Input Variables, Output Values, Local Values
    - Module Registry & Source Code References
13. **Terraform Workflow & Best Practices**
    - `terraform init`, `plan`, `apply`, `destroy`
    - Workspaces (Isolated environments) vs Directory-based structure
    - Automated Testing with Terratest / tflint / tfsec

---

## 11_4_CI_CD

### Continuous Integration & Deployment Pipelines
14. **CI/CD Pipeline Design Patterns**
    - Continuous Integration (Build, Lint, Unit Test, Vulnerability Scan)
    - Continuous Delivery vs Continuous Deployment
    - Deployment Strategies (Blue-Green, Canary, Rolling Release)
15. **GitHub Actions**
    - Workflows (`.github/workflows/*.yml`), Jobs, Steps
    - Action Types (Docker container actions, JavaScript actions, Composite actions)
    - Matrix Builds, Caching, Secret Management (`${{ secrets.GITHUB_TOKEN }}`)
16. **GitLab CI/CD & Codemagic**
    - `.gitlab-ci.yml` Stages, Artifacts, Runner Registration
    - Codemagic for Flutter/Mobile iOS & Android Automated Builds
17. **Pipeline Security & Quality Gates**
    - SAST (Static Application Security Testing - SonarQube, Bandit, Semgrep)
    - DAST (Dynamic Application Security Testing)
    - Secret Scanning (TruffleHog, GitGuardian) & Dependency Vulnerability Scanning (Trivy)
