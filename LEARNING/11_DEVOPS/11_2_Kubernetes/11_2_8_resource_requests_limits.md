Awesome! You now have a fully routed, multi-service application running behind a single Ingress Controller. This is exactly how production clusters handle external traffic.

Let's move into **Phase 4: Production-Ready Kubernetes**, starting with **Module 12: Resource Management (Requests & Limits)**. This is non-negotiable for any production environment.

---

### 📖 Theory: The "Noisy Neighbor" Problem

**The Problem**: 
By default, a Kubernetes pod can consume **100% of the CPU and Memory** of the node it is running on. If a developer deploys a buggy application with a memory leak, or a crypto-miner sneaks into your cluster, it will starve all other applications on that node. The node will crash, taking down your frontend, API, and database with it. This is the "Noisy Neighbor" problem.

**The Solution: Requests and Limits**
You must define resource boundaries for every container in your YAML:
1. **Requests**: The *guaranteed* amount of CPU/Memory the container needs. The Kubernetes **Scheduler** uses this number to decide which Node has enough free resources to place the Pod. 
2. **Limits**: The *absolute maximum* amount of CPU/Memory the container is allowed to use. 
   - If a container exceeds its **CPU limit**, Kubernetes **throttles** it (makes it run slower), but it stays alive.
   - If a container exceeds its **Memory limit**, the Linux kernel invokes the OOM (Out Of Memory) Killer, and Kubernetes **terminates and restarts** the container with an `OOMKilled` status.

**Quality of Service (QoS) Classes** (Bonus Interview Knowledge):
- **Guaranteed**: Requests == Limits (for both CPU and Memory). *Highest priority, last to be evicted if the node runs out of resources.*
- **Burstable**: Requests < Limits. *Most common in production.*
- **BestEffort**: No requests or limits defined. *Lowest priority, first to be killed.*

---

### 🌍 Real-World Scenario
At "ShopFast", a new image processing feature was deployed. It started consuming massive amounts of memory, causing the Node to run out of memory and evict critical pods. We need to "cage" our applications so they can only use what they are allocated, protecting the rest of the cluster.

---

### 💻 Practical Exercise: Applying Resource Requests & Limits

We will update our `shopfast-frontend` deployment to have strict resource boundaries.

#### Step 1: Update the Deployment with Resources
Update your `shopfast-deployment.yaml` in the `staging` namespace. Add the `resources` block under the `nginx-web` container:

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: shopfast-frontend
  namespace: staging
  labels:
    app: shopfast
spec:
  replicas: 2
  selector:
    matchLabels:
      app: shopfast
  template:
    metadata:
      labels:
        app: shopfast
    spec:
      containers:
      - name: nginx-web
        image: nginx:latest
        ports:
        - containerPort: 80
        
        # --- NEW: Resource Management ---
        resources:
          requests:
            memory: "64Mi"   # Guaranteed 64 Megabytes of RAM
            cpu: "100m"      # Guaranteed 0.1 of a CPU core (100 millicores)
          limits:
            memory: "128Mi"  # Hard cap at 128 Megabytes of RAM
            cpu: "200m"      # Hard cap at 0.2 of a CPU core

        readinessProbe:
          httpGet:
            path: /
            port: 80
          initialDelaySeconds: 5
          periodSeconds: 10
        livenessProbe:
          httpGet:
            path: /
            port: 80
          initialDelaySeconds: 15
          periodSeconds: 20

        volumeMounts:
        - name: persistent-storage
          mountPath: "/usr/share/nginx/html/uploads"
        env:
        - name: APP_ENVIRONMENT
          valueFrom:
            configMapKeyRef:
              name: shopfast-config
              key: APP_ENV
        - name: DATABASE_PASSWORD
          valueFrom:
            secretKeyRef:
              name: shopfast-secret
              key: DB_PASSWORD
      volumes:
      - name: persistent-storage
        persistentVolumeClaim:
          claimName: shopfast-pvc
```
*(Note: `100m` means 100 millicores, which is 0.1 of a CPU core. `1` means 1 full core).*

#### Step 2: Apply the Update
```powershell
kubectl apply -f shopfast-deployment.yaml
```

#### Step 3: Verify the QoS Class and Resource Allocation
Let's prove that Kubernetes recognizes these limits.

1. Get the name of a newly created pod:
   ```powershell
   kubectl get pods -n staging
   ```
2. Describe the pod and look at the `Containers` section:
   ```powershell
   kubectl describe pod <pod-name> -n staging
   ```
3. Scroll down to the `nginx-web` container details. You will see a section like this:
   ```text
   Limits:
     cpu:     200m
     memory:  128Mi
   Requests:
     cpu:     100m
     memory:  64Mi
   ```
4. Further down in the same output, look for the **QoS Class**. Because we set both requests and limits (and they are not equal), it should say:
   ```text
   QoS Class:                   Burstable
   ```

#### Step 4: (Optional) Enforcing Cluster-Wide Rules with LimitRange
Typically, developers forget to add these limits. As a Platform Engineer, you can enforce a default `LimitRange` on a namespace. If a developer deploys a pod without limits, Kubernetes automatically injects default values.

Create `staging-limitrange.yaml`:
```yaml
apiVersion: v1
kind: LimitRange
metadata:
  name: staging-limits
  namespace: staging
spec:
  limits:
  - default:
      memory: 256Mi
      cpu: 500m
    defaultRequest:
      memory: 128Mi
      cpu: 250m
    type: Container
```
Apply it: `kubectl apply -f staging-limitrange.yaml`
*(Now, any future pod created in `staging` without resource specs will automatically get these defaults!)*

---

### ✅ Your Task
1. Update and apply the Deployment with the `resources` block.
2. Run `kubectl describe pod <pod-name> -n staging`.
3. Reply with:
   - "Done" and the `Limits`, `Requests`, and `QoS Class` output from the describe command.
   - Any questions about the difference between CPU throttling and Memory OOMKilled.

Once you confirm, we will move to **Module 14: Auto-scaling (HPA)**, where we will teach Kubernetes to automatically add more pod replicas when CPU usage spikes!