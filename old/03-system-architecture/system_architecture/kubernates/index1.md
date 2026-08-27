I'll build you a comprehensive **Zero to Hero Kubernetes roadmap** tailored to your background as a Python Lead Developer with GCP experience. This will be thorough, practical, and production-grade.

---

# 🚀 Kubernetes: Zero to Hero — Complete Learning Path

---

## Phase 1: Foundations (Week 1–2)

### 1.1 What is Kubernetes & Why It Exists

**Before containers:**
- Apps ran directly on VMs/servers → "It works on my machine"
- Dependency conflicts, environment drift, scaling was manual

**Containers solved:**
- Packaging apps with dependencies (Docker)
- Consistency across dev/staging/prod

**But containers created new problems:**
- How do you run 100s of containers across 10s of servers?
- How do they discover each other?
- What happens if one dies?
- How do you roll out updates without downtime?

**Kubernetes (K8s) is:**
- An **orchestrator** for containerized applications
- Originally built by Google (Borg → Kubernetes)
- Open-source, cloud-agnostic
- Declarative: You describe *what* you want, K8s figures out *how*

---

### 1.2 Core Architecture

```
┌─────────────────────────────────────────┐
│           Control Plane (Master)        │
│  ┌─────────┐ ┌─────────┐ ┌──────────┐  │
│  │ API     │ │ etcd    │ │Scheduler │  │
│  │ Server  │ │(DB)     │ │          │  │
│  └─────────┘ └─────────┘ └──────────┘  │
│  ┌─────────────────────────────────┐    │
│  │ Controller Manager              │    │
│  │ (Replication, Deployment, etc.) │    │
│  └─────────────────────────────────┘    │
└─────────────────────────────────────────┘
                    │
    ┌───────────────┼───────────────┐
    ▼               ▼               ▼
┌───────┐     ┌───────┐     ┌───────┐
│ Node 1│     │ Node 2│     │ Node 3│
│Kubelet│     │Kubelet│     │Kubelet│
│Kube-  │     │Kube-  │     │Kube-  │
│Proxy  │     │Proxy  │     │Proxy  │
│Container│   │Container│   │Container│
│Runtime │    │Runtime │    │Runtime │
└───────┘     └───────┘     └───────┘
```

**Control Plane Components:**

| Component | Role |
|-----------|------|
| **API Server** | The front door. All requests (kubectl, controllers) go through here. Validates and processes REST requests. |
| **etcd** | Distributed key-value store. The "source of truth" for all cluster state. |
| **Scheduler** | Watches for unscheduled pods and assigns them to nodes based on resources, affinity, taints, etc. |
| **Controller Manager** | Runs controllers that regulate cluster state (e.g., Deployment controller ensures desired replicas exist). |
| **Cloud Controller Manager** | Integrates with cloud providers (GCP, AWS, Azure) for load balancers, node lifecycle, storage. |

**Node (Worker) Components:**

| Component | Role |
|-----------|------|
| **Kubelet** | Agent on each node. Ensures containers in pods are running and healthy. Reports node/pod status to API Server. |
| **Kube-Proxy** | Network proxy. Maintains network rules for pod communication and Services. |
| **Container Runtime** | Runs the containers (containerd, CRI-O, Docker via shim). |

---

### 1.3 Essential kubectl Commands

```bash
# Cluster info
kubectl cluster-info
kubectl get nodes -o wide

# Contexts (switch between clusters)
kubectl config get-contexts
kubectl config use-context <context-name>

# Basic resource operations
kubectl get <resource>              # List
kubectl get <resource> -o yaml      # Full YAML output
kubectl describe <resource> <name>  # Detailed info + events
kubectl logs <pod-name>             # View logs
kubectl logs <pod-name> -f          # Follow logs (tail -f)
kubectl exec -it <pod-name> -- /bin/sh   # Shell into pod

# Apply configurations
kubectl apply -f <file.yaml>        # Create or update
kubectl delete -f <file.yaml>       # Delete
kubectl apply -k <kustomize-dir>    # Kustomize
```

---

## Phase 2: Core Objects Deep Dive (Week 2–4)

### 2.1 Pods — The Atomic Unit

**A Pod is NOT a container.** A Pod is the smallest deployable unit that can contain **one or more containers** that share:
- Network namespace (same IP, localhost communication)
- Storage volumes
- Lifecycle (they start/stop together)

**Why multiple containers in one pod?**
- **Sidecar pattern**: Main app + logging agent
- **Adapter pattern**: Main app + metrics exporter
- **Ambassador pattern**: Main app + proxy for external service

**Pod YAML:**
```yaml
apiVersion: v1
kind: Pod
metadata:
  name: my-app
  labels:
    app: web
    tier: frontend
spec:
  containers:
    - name: nginx
      image: nginx:1.25
      ports:
        - containerPort: 80
      resources:
        requests:
          memory: "64Mi"
          cpu: "100m"        # 0.1 vCPU
        limits:
          memory: "128Mi"
      env:
        - name: ENV
          value: "production"
      volumeMounts:
        - name: config-vol
          mountPath: /etc/config
  volumes:
    - name: config-vol
      configMap:
        name: app-config
```

**Pod Lifecycle:**
```
Pending → ContainerCreating → Running → Succeeded/Failed/Unknown
         ↑___________________________|
                    (CrashLoopBackOff if failing)
```

**Key Pod Fields:**
- `restartPolicy`: Always (default), OnFailure, Never
- `nodeSelector`: Schedule on specific nodes
- `affinity`/`anti-affinity`: Advanced scheduling rules
- `tolerations`: Allow scheduling on tainted nodes

---

### 2.2 Controllers — Ensuring Desired State

You rarely create Pods directly. You use **Controllers** that manage Pods for you.

#### 2.2.1 ReplicaSet
Ensures a specified number of pod replicas are running at all times.

```yaml
apiVersion: apps/v1
kind: ReplicaSet
metadata:
  name: frontend
spec:
  replicas: 3
  selector:
    matchLabels:
      app: frontend
  template:
    metadata:
      labels:
        app: frontend
    spec:
      containers:
      - name: nginx
        image: nginx:1.25
```

> **Note:** You rarely use ReplicaSets directly. Deployments manage them.

---

#### 2.2.2 Deployment — The Workhorse

Deployments manage ReplicaSets, which manage Pods. They provide:
- **Rolling updates** (zero-downtime deployments)
- **Rollback** to previous versions
- **Scaling**
- **Pause/resume** updates

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: api-server
  labels:
    app: api
spec:
  replicas: 3
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxSurge: 1          # Can exceed desired by 1
      maxUnavailable: 0    # Never drop below desired
  selector:
    matchLabels:
      app: api
  template:
    metadata:
      labels:
        app: api
        version: v1.2.0
    spec:
      containers:
        - name: api
          image: myregistry/api:v1.2.0
          ports:
            - containerPort: 8080
          readinessProbe:
            httpGet:
              path: /health
              port: 8080
            initialDelaySeconds: 5
            periodSeconds: 10
          livenessProbe:
            httpGet:
              path: /health
              port: 8080
            initialDelaySeconds: 15
            periodSeconds: 20
          resources:
            requests:
              memory: "256Mi"
              cpu: "250m"
            limits:
              memory: "512Mi"
              cpu: "500m"
```

**Deployment Commands:**
```bash
kubectl apply -f deployment.yaml
kubectl get deployments
kubectl rollout status deployment/api-server
kubectl rollout history deployment/api-server
kubectl rollout undo deployment/api-server                    # Rollback to previous
kubectl rollout undo deployment/api-server --to-revision=2    # Rollback to specific
kubectl set image deployment/api-server api=api:v1.3.0        # Update image
kubectl scale deployment api-server --replicas=5              # Scale
```

**How RollingUpdate works:**
```
Time →
[Pod1 v1] [Pod2 v1] [Pod3 v1]     ← Initial state
[Pod1 v1] [Pod2 v1] [Pod3 v1] [Pod4 v2]  ← maxSurge: 1 creates new
[Pod1 v1] [Pod2 v1] [Pod4 v2]            ← Old pod terminated
[Pod1 v1] [Pod2 v1] [Pod4 v2] [Pod5 v2]  ← Continue...
...until all are v2
```

---

#### 2.2.3 StatefulSet — For Stateful Apps

Use for databases, message queues, anything needing:
- **Stable network identity** (predictable pod names: `db-0`, `db-1`, `db-2`)
- **Stable storage** (each pod gets its own persistent volume)
- **Ordered deployment** (0, 1, 2... not parallel)

```yaml
apiVersion: apps/v1
kind: StatefulSet
metadata:
  name: postgres
spec:
  serviceName: "postgres-headless"
  replicas: 3
  selector:
    matchLabels:
      app: postgres
  template:
    metadata:
      labels:
        app: postgres
    spec:
      containers:
      - name: postgres
        image: postgres:15
        ports:
        - containerPort: 5432
        volumeMounts:
        - name: data
          mountPath: /var/lib/postgresql/data
  volumeClaimTemplates:
  - metadata:
      name: data
    spec:
      accessModes: ["ReadWriteOnce"]
      resources:
        requests:
          storage: 10Gi
```

**Headless Service for StatefulSets:**
```yaml
apiVersion: v1
kind: Service
metadata:
  name: postgres-headless
spec:
  clusterIP: None        # Headless!
  selector:
    app: postgres
  ports:
  - port: 5432
```

> Pods are reachable at: `postgres-0.postgres-headless`, `postgres-1.postgres-headless`, etc.

---

#### 2.2.4 DaemonSet — One Per Node

Runs exactly one pod per node. Use for:
- Log collectors (Fluentd, Filebeat)
- Monitoring agents (Prometheus Node Exporter)
- Network proxies (CNI plugins)

```yaml
apiVersion: apps/v1
kind: DaemonSet
metadata:
  name: node-exporter
spec:
  selector:
    matchLabels:
      app: node-exporter
  template:
    metadata:
      labels:
        app: node-exporter
    spec:
      tolerations:
      - key: node-role.kubernetes.io/control-plane
        effect: NoSchedule
      containers:
      - name: node-exporter
        image: prom/node-exporter:latest
```

---

#### 2.2.5 Job & CronJob

**Job:** Runs a pod to completion (batch processing).

```yaml
apiVersion: batch/v1
kind: Job
metadata:
  name: data-migration
spec:
  completions: 5          # Run 5 times total
  parallelism: 2          # 2 at a time
  backoffLimit: 3         # Retry 3 times on failure
  template:
    spec:
      containers:
      - name: migrator
        image: myapp/migrator:latest
      restartPolicy: OnFailure
```

**CronJob:** Scheduled jobs (like Linux cron).

```yaml
apiVersion: batch/v1
kind: CronJob
metadata:
  name: backup
spec:
  schedule: "0 2 * * *"    # Daily at 2 AM
  jobTemplate:
    spec:
      template:
        spec:
          containers:
          - name: backup
            image: backup-tool:latest
          restartPolicy: OnFailure
  concurrencyPolicy: Forbid    # Don't start if previous is still running
  successfulJobsHistoryLimit: 3
```

---

### 2.3 Services — Networking & Discovery

Pods are ephemeral (IPs change). **Services** provide stable networking.

#### 2.3.1 ClusterIP (Default)
Internal cluster access only.

```yaml
apiVersion: v1
kind: Service
metadata:
  name: api-service
spec:
  type: ClusterIP
  selector:
    app: api
  ports:
    - port: 80          # Service port
      targetPort: 8080  # Pod port
      protocol: TCP
```

Access from within cluster: `http://api-service` or `http://api-service.default.svc.cluster.local`

---

#### 2.3.2 NodePort
Exposes service on each node's IP at a static port (30000–32767).

```yaml
spec:
  type: NodePort
  ports:
    - port: 80
      targetPort: 8080
      nodePort: 30080    # Optional; auto-assigned if omitted
```

Access: `http://<NodeIP>:30080`

---

#### 2.3.3 LoadBalancer
Cloud-provider provisioned external load balancer.

```yaml
spec:
  type: LoadBalancer
  ports:
    - port: 80
      targetPort: 8080
```

On GCP, this creates a Google Cloud Load Balancer. You get an external IP.

---

#### 2.3.4 ExternalName
Maps a service to an external DNS name (like a CNAME).

```yaml
spec:
  type: ExternalName
  externalName: database.example.com
```

---

### 2.4 Ingress — HTTP/HTTPS Routing

**Problem:** Each LoadBalancer Service gets its own cloud load balancer ($$$).

**Solution:** One Ingress controller (e.g., NGINX Ingress, Traefik) + Ingress resources route traffic based on host/path.

```yaml
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: app-ingress
  annotations:
    nginx.ingress.kubernetes.io/rewrite-target: /
    cert-manager.io/cluster-issuer: "letsencrypt"
spec:
  ingressClassName: nginx
  tls:
    - hosts:
        - api.example.com
      secretName: api-tls
  rules:
    - host: api.example.com
      http:
        paths:
          - path: /v1
            pathType: Prefix
            backend:
              service:
                name: api-v1
                port:
                  number: 80
          - path: /v2
            pathType: Prefix
            backend:
              service:
                name: api-v2
                port:
                  number: 80
    - host: blog.example.com
      http:
        paths:
          - path: /
            pathType: Prefix
            backend:
              service:
                name: blog
                port:
                  number: 80
```

**How it works:**
```
User → Cloud Load Balancer (1 for all) → Ingress Controller Pod
                                            ↓
                                    Routes by Host/Path
                                            ↓
                                    Service → Pod
```

---

## Phase 3: Configuration & Secrets (Week 4–5)

### 3.1 ConfigMap — Non-sensitive Config

```yaml
apiVersion: v1
kind: ConfigMap
metadata:
  name: app-config
data:
  database_url: "postgres://db:5432/myapp"
  log_level: "info"
  app.properties: |
    max_connections=100
    timeout=30s
```

**Using in Pods:**

```yaml
# As environment variables
env:
  - name: DATABASE_URL
    valueFrom:
      configMapKeyRef:
        name: app-config
        key: database_url

# As files (mounted volume)
volumeMounts:
  - name: config
    mountPath: /etc/app
volumes:
  - name: config
    configMap:
      name: app-config
# Creates /etc/app/app.properties
```

---

### 3.2 Secrets — Sensitive Data

Base64-encoded (not encrypted by default — use Sealed Secrets or External Secrets Operator for encryption at rest).

```bash
# Create from command line
kubectl create secret generic db-creds \
  --from-literal=username=admin \
  --from-literal=password='SuperSecret123!'
```

```yaml
apiVersion: v1
kind: Secret
metadata:
  name: db-creds
type: Opaque
data:
  username: YWRtaW4=        # base64
  password: U3VwZXJTZWNyZXQxMjMh
```

**Using Secrets:**
```yaml
env:
  - name: DB_PASSWORD
    valueFrom:
      secretKeyRef:
        name: db-creds
        key: password
```

> **Security Best Practice:** Use `external-secrets` operator to sync from AWS Secrets Manager, GCP Secret Manager, or HashiCorp Vault.

---

### 3.3 ServiceAccount & RBAC

Every pod runs with a ServiceAccount. By default, it's `default` (minimal permissions).

**Creating a ServiceAccount with specific permissions:**

```yaml
apiVersion: v1
kind: ServiceAccount
metadata:
  name: pod-reader
---
apiVersion: rbac.authorization.k8s.io/v1
kind: Role
metadata:
  name: pod-reader
  namespace: default
rules:
  - apiGroups: [""]
    resources: ["pods"]
    verbs: ["get", "list", "watch"]
---
apiVersion: rbac.authorization.k8s.io/v1
kind: RoleBinding
metadata:
  name: pod-reader
subjects:
  - kind: ServiceAccount
    name: pod-reader
    namespace: default
roleRef:
  kind: Role
  name: pod-reader
  apiGroup: rbac.authorization.k8s.io
```

**Use in Pod:**
```yaml
spec:
  serviceAccountName: pod-reader
```

**ClusterRole vs Role:**
- **Role**: Namespace-scoped
- **ClusterRole**: Cluster-wide (nodes, persistent volumes, namespaces)

---

## Phase 4: Storage (Week 5–6)

### 4.1 Volumes

**emptyDir:** Temporary pod-local storage (deleted with pod)
```yaml
volumes:
  - name: cache
    emptyDir: {}
```

**hostPath:** Mounts a directory from the host node (avoid in production — not portable)
```yaml
volumes:
  - name: logs
    hostPath:
      path: /var/log/myapp
```

---

### 4.2 Persistent Volumes (PV) & Persistent Volume Claims (PVC)

**PV:** Admin-provisioned storage (NFS, cloud disk, etc.)
**PVC:** User request for storage

```yaml
# PVC
apiVersion: v1
kind: PersistentVolumeClaim
metadata:
  name: postgres-data
spec:
  accessModes:
    - ReadWriteOnce      # Only one node can mount as RW
  resources:
    requests:
      storage: 10Gi
  storageClassName: standard-rwo   # GCP SSD
```

```yaml
# Pod using PVC
spec:
  containers:
    - name: postgres
      image: postgres:15
      volumeMounts:
        - name: data
          mountPath: /var/lib/postgresql/data
  volumes:
    - name: data
      persistentVolumeClaim:
        claimName: postgres-data
```

**Access Modes:**
| Mode | Description |
|------|-------------|
| `ReadWriteOnce` (RWO) | One node, read-write |
| `ReadOnlyMany` (ROX) | Many nodes, read-only |
| `ReadWriteMany` (RWX) | Many nodes, read-write (NFS, EFS, Filestore) |
| `ReadWriteOncePod` | Only one pod, read-write (K8s 1.27+) |

**StorageClasses (Dynamic Provisioning):**
```yaml
apiVersion: storage.k8s.io/v1
kind: StorageClass
metadata:
  name: fast-ssd
provisioner: kubernetes.io/gce-pd
parameters:
  type: pd-ssd
  replication-type: regional
volumeBindingMode: WaitForFirstConsumer   # Delay provisioning until pod is scheduled
```

---

## Phase 5: Advanced Scheduling & Node Management (Week 6–7)

### 5.1 Resource Management

**Requests vs Limits:**
- **Requests:** Guaranteed resources. Scheduler uses this to place pods.
- **Limits:** Maximum allowed. Container throttled (CPU) or killed (memory) if exceeded.

```
Node has: 4 CPU, 16GB RAM

Pod A: requests 1 CPU, limits 2 CPU
Pod B: requests 1 CPU, limits 2 CPU
Pod C: requests 1 CPU, limits 2 CPU
Pod D: requests 2 CPU → Won't schedule! (Only 1 CPU left of requests)
```

**Quality of Service (QoS) Classes:**
| Class | Criteria | Eviction Priority |
|-------|----------|-------------------|
| **Guaranteed** | Requests == Limits (all containers), only limits | Last |
| **Burstable** | Requests < Limits | Middle |
| **BestEffort** | No requests/limits set | First (killed first) |

---

### 5.2 Taints & Tolerations

**Taint** a node → Repels pods (unless they tolerate it).

```bash
# Taint a node
kubectl taint nodes node1 dedicated=gpu:NoSchedule
```

**Toleration** in pod:
```yaml
spec:
  tolerations:
    - key: "dedicated"
      operator: "Equal"
      value: "gpu"
      effect: "NoSchedule"
```

**Taint Effects:**
- `NoSchedule`: Don't schedule new pods
- `PreferNoSchedule`: Try not to schedule (soft)
- `NoExecute`: Evict existing pods that don't tolerate

**Use cases:**
- Dedicated GPU nodes
- Control plane nodes (`node-role.kubernetes.io/control-plane:NoSchedule`)
- Spot/preemptible nodes

---

### 5.3 Node Affinity & Anti-Affinity

```yaml
spec:
  affinity:
    nodeAffinity:
      requiredDuringSchedulingIgnoredDuringExecution:
        nodeSelectorTerms:
          - matchExpressions:
              - key: topology.kubernetes.io/zone
                operator: In
                values: ["us-central1-a", "us-central1-b"]
    
    podAntiAffinity:
      preferredDuringSchedulingIgnoredDuringExecution:
        - weight: 100
          podAffinityTerm:
            labelSelector:
              matchExpressions:
                - key: app
                  operator: In
                  values: ["api"]
            topologyKey: kubernetes.io/hostname
```

**This says:**
- Run in zones `us-central1-a` or `us-central1-b`
- Prefer not running on same node as other `app=api` pods (spread out)

---

### 5.4 Pod Disruption Budgets (PDB)

Ensures minimum availability during voluntary disruptions (node drains, updates).

```yaml
apiVersion: policy/v1
kind: PodDisruptionBudget
metadata:
  name: api-pdb
spec:
  minAvailable: 2          # OR maxUnavailable: 1
  selector:
    matchLabels:
      app: api
```

> Prevents `kubectl drain` from evicting too many pods at once.

---

## Phase 6: Observability (Week 7–8)

### 6.1 Probes (Health Checks)

**Startup Probe:** "Has the app started?" (Disables liveness/readiness until passed)
```yaml
startupProbe:
  httpGet:
    path: /health
    port: 8080
  failureThreshold: 30
  periodSeconds: 10        # 5 minutes max
```

**Liveness Probe:** "Is the app alive?" (Restart if failing)
```yaml
livenessProbe:
  httpGet:
    path: /health
    port: 8080
  initialDelaySeconds: 10
  periodSeconds: 15
```

**Readiness Probe:** "Is the app ready to receive traffic?" (Remove from Service endpoints if failing)
```yaml
readinessProbe:
  httpGet:
    path: /ready
    port: 8080
  initialDelaySeconds: 5
  periodSeconds: 5
```

**Probe Types:**
- `httpGet`: HTTP request
- `tcpSocket`: TCP connection attempt
- `exec`: Run command inside container
- `grpc`: GRPC health check (K8s 1.24+)

---

### 6.2 Logging Architecture

**Approach:** Collect logs from container stdout/stderr → centralized system

```
Pod stdout/stderr
    ↓
Node-level log file (/var/log/containers/*.log)
    ↓
DaemonSet: Fluentd / Fluent Bit
    ↓
Elasticsearch / Loki / Cloud Logging
    ↓
Kibana / Grafana
```

**Best Practice:** Apps log to stdout/stderr. Don't write to files inside containers.

---

### 6.3 Metrics & Monitoring

**Metrics Server:** In-cluster metrics (CPU/Memory usage) — used by HPA.

**Prometheus + Grafana (Industry Standard):**
```yaml
# ServiceMonitor for Prometheus Operator
apiVersion: monitoring.coreos.com/v1
kind: ServiceMonitor
metadata:
  name: api-metrics
spec:
  selector:
    matchLabels:
      app: api
  endpoints:
    - port: metrics
      path: /metrics
      interval: 15s
```

---

### 6.4 Horizontal Pod Autoscaler (HPA)

```yaml
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: api-hpa
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: api
  minReplicas: 3
  maxReplicas: 20
  metrics:
    - type: Resource
      resource:
        name: cpu
        target:
          type: Utilization
          averageUtilization: 70
    - type: Resource
      resource:
        name: memory
        target:
          type: Utilization
          averageUtilization: 80
  behavior:
    scaleDown:
      stabilizationWindowSeconds: 300   # Wait 5 min before scaling down
```

**Cluster Autoscaler:** Adds/removes nodes based on pending pods.

---

## Phase 7: Security (Week 8–9)

### 7.1 Pod Security Standards

```yaml
apiVersion: v1
kind: Pod
spec:
  securityContext:
    runAsNonRoot: true
    runAsUser: 1000
    fsGroup: 1000
    seccompProfile:
      type: RuntimeDefault
  containers:
    - name: app
      securityContext:
        allowPrivilegeEscalation: false
        readOnlyRootFilesystem: true
        capabilities:
          drop:
            - ALL
```

---

### 7.2 Network Policies

Firewall rules for pods (requires CNI that supports it: Calico, Cilium).

```yaml
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: api-policy
spec:
  podSelector:
    matchLabels:
      app: api
  policyTypes:
    - Ingress
    - Egress
  ingress:
    - from:
        - podSelector:
            matchLabels:
              app: frontend
      ports:
        - protocol: TCP
          port: 8080
  egress:
    - to:
        - podSelector:
            matchLabels:
              app: database
      ports:
        - protocol: TCP
          port: 5432
```

**This says:** Only `frontend` pods can talk to `api` on port 8080. `api` can only talk to `database` on port 5432.

---

### 7.3 Pod Security Admission (PSA)

Enforce security standards at namespace level:

```bash
kubectl label ns production \
  pod-security.kubernetes.io/enforce=restricted \
  pod-security.kubernetes.io/audit=restricted \
  pod-security.kubernetes.io/warn=restricted
```

---

## Phase 8: Advanced Topics (Week 9–12)

### 8.1 Helm — Package Manager

```bash
# Install Helm
curl https://raw.githubusercontent.com/helm/helm/main/scripts/get-helm-3 | bash

# Add a repo
helm repo add bitnami https://charts.bitnami.com/bitnami
helm repo update

# Install a chart
helm install my-db bitnami/postgresql \
  --set auth.postgresPassword=secret \
  --set persistence.size=20Gi

# List releases
helm list

# Upgrade
helm upgrade my-db bitnami/postgresql --set image.tag=15

# Rollback
helm rollback my-db 1

# Create your own chart
helm create mychart
```

**Chart Structure:**
```
mychart/
├── Chart.yaml          # Metadata
├── values.yaml         # Default config
├── templates/          # K8s manifests with Go templating
│   ├── deployment.yaml
│   ├── service.yaml
│   └── _helpers.tpl    # Named templates
└── charts/             # Sub-charts
```

---

### 8.2 Custom Resource Definitions (CRDs) & Operators

**Operator Pattern:** Encapsulate operational knowledge in code.

Example: PostgreSQL Operator manages:
- Deployment
- Backups
- Failover
- Upgrades

**Popular Operators:**
- **cert-manager:** TLS certificates
- **prometheus-operator:** Monitoring
- **external-dns:** DNS records
- **argo-cd:** GitOps

---

### 8.3 GitOps with ArgoCD

Declarative continuous delivery. Git = source of truth.

```
Developer pushes to Git
        ↓
ArgoCD watches repo
        ↓
Applies changes to cluster
        ↓
Cluster state == Git state
```

```yaml
apiVersion: argoproj.io/v1alpha1
kind: Application
metadata:
  name: my-app
spec:
  project: default
  source:
    repoURL: https://github.com/org/gitops.git
    targetRevision: main
    path: apps/my-app
  destination:
    server: https://kubernetes.default.svc
    namespace: production
  syncPolicy:
    automated:
      prune: true
      selfHeal: true
```

---

### 8.4 Service Mesh (Istio/Linkerd)

Adds observability, security, traffic management without code changes.

```
App Pod: [App Container] + [Sidecar Proxy (Envoy)]
                    ↓
            Intercepts all traffic
                    ↓
    mTLS, Retry, Circuit Breaker, Traffic Split
```

**Istio Traffic Split (Canary):**
```yaml
apiVersion: networking.istio.io/v1beta1
kind: VirtualService
metadata:
  name: api
spec:
  hosts:
    - api
  http:
    - route:
        - destination:
            host: api
            subset: v1
          weight: 90
        - destination:
            host: api
            subset: v2
          weight: 10
```

---

### 8.5 Kubernetes on GCP (GKE Specifics)

Since you know GCP, here's the GKE-specific layer:

| Feature | Description |
|---------|-------------|
| **Autopilot** | Google manages nodes. You just deploy pods. Pay per pod. |
| **Standard** | You manage node pools, machine types, upgrades. |
| **Workload Identity** | Map K8s ServiceAccounts to GCP IAM ServiceAccounts (no JSON keys!) |
| **Cloud Load Balancing** | Ingress/Gateway integrates with GCLB |
| **GKE Enterprise** | Multi-cluster fleet management, Config Sync, Policy Controller |
| **Backup for GKE** | Managed backup/restore |

**Workload Identity (Critical for GCP):**
```yaml
apiVersion: v1
kind: ServiceAccount
metadata:
  name: gcs-reader
  annotations:
    iam.gke.io/gcp-service-account: gcs-reader@project.iam.gserviceaccount.com
```

Then bind IAM: `gcloud iam service-accounts add-iam-policy-binding ...`

---

## Phase 9: Certification Path

### CKA (Certified Kubernetes Administrator)
- **Focus:** Cluster architecture, installation, troubleshooting
- **Duration:** 2 hours, hands-on terminal
- **Tips:** Practice `kubectl` speed, know how to use docs (`kubernetes.io/docs`)

### CKAD (Certified Kubernetes Application Developer)
- **Focus:** Deploying apps, config, observability
- **Better fit** for your profile as a developer lead

### CKS (Certified Kubernetes Security Specialist)
- Advanced security, Falco, AppArmor, network policies

---

## Your Hands-On Learning Plan

| Week | Focus | Lab/Exercise |
|------|-------|-------------|
| 1 | Docker refresh, K8s architecture | Install minikube/kind, run first pod |
| 2 | Pods, Deployments, Services | Deploy a Python FastAPI app with Deployment + Service |
| 3 | ConfigMaps, Secrets, Probes | Externalize config, add health checks |
| 4 | Ingress, TLS | Set up NGINX Ingress + cert-manager |
| 5 | Storage | Deploy PostgreSQL with PVC |
| 6 | RBAC, Network Policies | Lock down namespace |
| 7 | HPA, Monitoring | Set up Prometheus + Grafana |
| 8 | Helm | Package your app |
| 9 | StatefulSets, Operators | Deploy Redis cluster |
| 10 | GitOps | Set up ArgoCD |
| 11 | Service Mesh | Install Istio, observe traffic |
| 12 | GKE Production | Deploy to GKE Autopilot with Workload Identity |

---

## Recommended Resources

**Free:**
- [Kubernetes Official Docs](https://kubernetes.io/docs)
- [Kubernetes by Example](https://kubernetesbyexample.com)
- [Katacoda Scenarios](https://www.katacoda.com/courses/kubernetes)

**Paid (Worth It):**
- **KodeKloud:** CKA/CKAD hands-on labs
- **Udemy:** Mumshad Mannambeth's courses
- **Pluralsight:** Kubernetes path

**Practice Environments:**
- **minikube** (local VM)
- **kind** (Docker-based, great for multi-node)
- **GKE free tier** (1 autopilot cluster)
- **Killercoda** (browser-based K8s)

---

Would you like me to:
1. **Deep-dive into any specific topic** (e.g., "explain Network Policies with 5 real-world examples")?
2. **Create a hands-on lab** for deploying your Python/FastAPI stack on GKE?
3. **Build a visual widget** showing the Kubernetes object hierarchy or deployment flow?