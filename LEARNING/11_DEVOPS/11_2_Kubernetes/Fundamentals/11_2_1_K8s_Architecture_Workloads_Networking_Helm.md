# Kubernetes Architecture, Workloads, Services, Ingress & Helm

---

## 1. Kubernetes Cluster Architecture

```
+------------------------------------------------------------------------------------+
| KUBERNETES CONTROL PLANE                                                           |
| +--------------------+  +-----------------------+  +----------------------------+  |
| | kube-apiserver     |  | kube-scheduler        |  | kube-controller-manager    |  |
| +---------+----------+  +-----------+-----------+  +-------------+--------------+  |
|           |                         |                            |                 |
|           +-------------------------+----------------------------+                 |
|           |                                                                        |
| +---------v----------+                                                             |
| | etcd (Key-Value)   |                                                             |
| +--------------------+                                                             |
+------------------------------------------+-----------------------------------------+
                                           | (HTTPS TLS)
                                           v
+------------------------------------------------------------------------------------+
| WORKER NODE                                                                        |
| +--------------------+  +-----------------------+  +----------------------------+  |
| | kubelet            |  | kube-proxy            |  | Container Runtime          |  |
| | (Node Agent)       |  | (Network Rules / IPT) |  | (containerd / CRI-O)       |  |
| +--------------------+  +-----------------------+  +----------------------------+  |
|                                                                                    |
|  [Pod: App Container + Sidecar]     [Pod: Worker Container]                       |
+------------------------------------------------------------------------------------+
```

---

## 2. Production Deployment & HorizontalPodAutoscaler Manifest

### 2.1 Kubernetes Deployment YAML (`deployment.yaml`)

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: payment-api
  namespace: production
  labels:
    app: payment-api
spec:
  replicas: 3
  selector:
    matchLabels:
      app: payment-api
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxSurge: 25%
      maxUnavailable: 0
  template:
    metadata:
      labels:
        app: payment-api
    spec:
      containers:
      - name: payment-api
        image: myregistry.com/payment-api:v1.4.0
        imagePullPolicy: IfNotPresent
        ports:
        - containerPort: 8000
        resources:
          requests:
            cpu: "250m"
            memory: "256Mi"
          limits:
            cpu: "1000m"
            memory: "512Mi"
        livenessProbe:
          httpGet:
            path: /healthz
            port: 8000
          initialDelaySeconds: 15
          periodSeconds: 10
        readinessProbe:
          httpGet:
            path: /ready
            port: 8000
          initialDelaySeconds: 5
          periodSeconds: 5
        securityContext:
          runAsNonRoot: true
          runAsUser: 10001
          allowPrivilegeEscalation: false
```

### 2.2 HorizontalPodAutoscaler YAML (`hpa.yaml`)

```yaml
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: payment-api-hpa
  namespace: production
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: payment-api
  minReplicas: 3
  maxReplicas: 20
  metrics:
  - type: Resource
    resource:
      name: cpu
      target:
        type: Utilization
        averageUtilization: 75
```

---

## 3. Kubernetes Service & NGINX Ingress Controller Configuration

```yaml
apiVersion: v1
kind: Service
metadata:
  name: payment-api-service
  namespace: production
spec:
  type: ClusterIP
  selector:
    app: payment-api
  ports:
  - port: 80
    targetPort: 8000
    protocol: TCP
---
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: payment-api-ingress
  namespace: production
  annotations:
    kubernetes.io/ingress.class: "nginx"
    cert-manager.io/cluster-issuer: "letsencrypt-prod"
    nginx.ingress.kubernetes.io/ssl-redirect: "true"
spec:
  tls:
  - hosts:
    - api.mycompany.com
    secretName: payment-api-tls-cert
  rules:
  - host: api.mycompany.com
    http:
      paths:
      - path: /
        pathType: Prefix
        backend:
          service:
            name: payment-api-service
            port:
              number: 80
```

---

## 4. Helm Chart Structure & Templating Example

A standard Helm Chart directory tree:

```
my-chart/
├── Chart.yaml
├── values.yaml
└── templates/
    ├── deployment.yaml
    ├── service.yaml
    ├── ingress.yaml
    └── _helpers.tpl
```

### Helm Template Example (`templates/deployment.yaml`)

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: {{ include "my-chart.fullname" . }}
  labels:
    app: {{ .Values.appName }}
spec:
  replicas: {{ .Values.replicaCount }}
  selector:
    matchLabels:
      app: {{ .Values.appName }}
  template:
    metadata:
      labels:
        app: {{ .Values.appName }}
    spec:
      containers:
        - name: {{ .Chart.Name }}
          image: "{{ .Values.image.repository }}:{{ .Values.image.tag }}"
          ports:
            - containerPort: {{ .Values.service.targetPort }}
```
