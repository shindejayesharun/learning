Awesome! Your `staging` environment is set up and the pods are running. 

*(Quick pro-tip: Before we move on, I highly recommend running that `kubectl exec -it <pod-name> -n staging -- env | findstr "APP_ENVIRONMENT"` command just once. Seeing those variables printed from *inside* the container is a massive "Aha!" moment that solidifies how ConfigMaps and Secrets work!)*

Now, let's tackle one of the most important concepts in Kubernetes: **Storage**.

---

### 📖 Theory: The Ephemeral Storage Problem & The PV/PVC Solution

**The Problem**: 
By default, a container's filesystem is temporary. If your Nginx pod crashes and the Deployment creates a new one, **any files created or modified inside that pod are permanently lost**. This is fine for stateless web servers, but disastrous for databases or file-upload features.

**The Solution: Persistent Storage**
Kubernetes decouples storage from the Pod using three main concepts:
1. **PersistentVolume (PV)**: A piece of physical storage in the cluster (like an AWS EBS volume, a GCP Persistent Disk, or a local folder). It is a **cluster-level** resource.
2. **PersistentVolumeClaim (PVC)**: A *request* for storage by a developer. It specifies how much storage is needed and what access mode (e.g., Read/Write). It is a **namespace-level** resource. 
3. **The Binding**: Kubernetes automatically matches a PVC to a suitable PV. The Pod then mounts the *PVC*, not the PV directly. This abstraction allows developers to request storage without knowing the underlying infrastructure details.

*(Bonus: **StorageClass** allows "Dynamic Provisioning", where the cluster automatically creates a PV the moment a PVC is requested, but we will use manual PVs for this learning exercise to keep it simple).*

---

### 🌍 Real-World Scenario
"ShopFast" is adding a feature where users can upload a small text file (e.g., a custom configuration). We need to ensure that if the pod handling the upload crashes and restarts, that uploaded file is **not lost**. We will simulate this by having our Nginx pod write a file to a mounted persistent volume.

---

### 💻 Practical Exercise: PV, PVC, and Volume Mounts

#### Step 1: Create the PersistentVolume (PV)
Create a file named `shopfast-pv.yaml`. Since we are using `kind`, we will use a `hostPath`, which maps to a directory *inside* the Kind Docker container acting as our node.

```yaml
apiVersion: v1
kind: PersistentVolume
metadata:
  name: shopfast-pv
  labels:
    type: local
spec:
  capacity:
    storage: 1Gi
  accessModes:
    - ReadWriteOnce # Can be mounted as read-write by a single node
  persistentVolumeReclaimPolicy: Retain # Keep the data even if the PVC is deleted
  hostPath:
    path: "/mnt/data" # Path inside the Kind node
```
Apply it:
```powershell
kubectl apply -f shopfast-pv.yaml
```

#### Step 2: Create the PersistentVolumeClaim (PVC)
Create a file named `shopfast-pvc.yaml` in the `staging` namespace.

```yaml
apiVersion: v1
kind: PersistentVolumeClaim
metadata:
  name: shopfast-pvc
  namespace: staging
spec:
  accessModes:
    - ReadWriteOnce
  resources:
    requests:
      storage: 1Gi
```
Apply it:
```powershell
kubectl apply -f shopfast-pvc.yaml
```
*Verify they are bound:* Run `kubectl get pv,pvc -n staging`. You should see the `STATUS` of both as `Bound`.

#### Step 3: Update the Deployment to Mount the Volume
Update your `shopfast-deployment.yaml` to include `volumeMounts` (where the container sees it) and `volumes` (what the pod actually attaches).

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
        # --- NEW: Mount the volume inside the container ---
        volumeMounts:
        - name: persistent-storage
          mountPath: "/usr/share/nginx/html/uploads" # Where the app writes files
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
      # --- NEW: Define the volume source ---
      volumes:
      - name: persistent-storage
        persistentVolumeClaim:
          claimName: shopfast-pvc # Links to our PVC
```
Apply the update:
```powershell
kubectl apply -f shopfast-deployment.yaml
```

#### Step 4: The "Survival" Test (Proving Persistence)
1. Get the name of one of your running pods:
   ```powershell
   kubectl get pods -n staging
   ```
2. Exec into that pod and create a file in the mounted directory:
   ```powershell
   kubectl exec -it <pod-name> -n staging -- bash
   # Inside the pod, run:
   echo "This data survives pod death!" > /usr/share/nginx/html/uploads/test.txt
   cat /usr/share/nginx/html/uploads/test.txt
   exit # Exit the pod shell
   ```
3. **Now, destroy the pod** (just like we did in Module 4):
   ```powershell
   kubectl delete pod <pod-name> -n staging
   ```
4. Wait a few seconds for the new pod to be `Running`, get the *new* pod's name, and exec into it:
   ```powershell
   kubectl get pods -n staging # Get the NEW pod name
   kubectl exec -it <new-pod-name> -n staging -- cat /usr/share/nginx/html/uploads/test.txt
   ```

---

### ✅ Your Task
1. Apply the PV, PVC, and updated Deployment.
2. Run the "Survival Test" (Steps 4.2 to 4.4).
3. Reply with:
   - "Done" and the output of the `cat` command on the *new* pod.
   - Any questions about how the PV and PVC "bind" together.

Once you confirm, we will move to **Module 9: Probes & Health Checks**, which is absolutely critical for production traffic routing!