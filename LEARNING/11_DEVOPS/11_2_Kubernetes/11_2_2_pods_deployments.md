Excellent! 🎉 Your Kubernetes cluster is up and running perfectly. 

Take a moment to appreciate what you just did: those `coredns`, `etcd`, `kube-apiserver`, and `kube-scheduler` pods you see are the **Control Plane** components we discussed, all running inside your single `kind` node. You now have a fully functional Kubernetes cluster on your Windows machine.

Let's move to **Phase 2, Module 4: Pods & Deployments**.

---

### 📖 Theory: Pods & Deployments

1. **The Pod**: 
   - The **smallest deployable unit** in Kubernetes. 
   - You rarely create Pods directly. A Pod is essentially a "wrapper" around one or more containers (usually just one). 
   - Containers inside the same Pod share the same network IP address and storage volumes.
   - *Rule of thumb*: Pods are ephemeral (temporary). They can die and be recreated at any time.

2. **The Deployment**: 
   - The **manager** of Pods. 
   - You tell the Deployment: *"I want 3 copies (replicas) of this Pod running at all times."*
   - If a Pod crashes or is deleted, the Deployment notices the actual state (2 pods) doesn't match the desired state (3 pods), and it **automatically creates a new one**. This is called **Self-Healing**.
   - It also enables **Zero-Downtime Rollouts** (updating the app version without dropping traffic).

---

### 🌍 Real-World Scenario
At "ShopFast", we need to deploy our web frontend. For this exercise, we will use a public `nginx` image to simulate our Node.js web application. We want **2 copies** running so that if one server/node fails, the other can still serve customers.

---

### 💻 Practical Exercise: Your First Deployment & Self-Healing

In production, we **always** use declarative YAML files (Infrastructure as Code) rather than typing long commands. 

#### Step 1: Create the Deployment YAML
Create a new file named `shopfast-deployment.yaml` in your current directory (`C:\Users\Dell\`) and paste this content into it:

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: shopfast-frontend
  labels:
    app: shopfast
spec:
  replicas: 2 # We want 2 copies of our pod
  selector:
    matchLabels:
      app: shopfast # This tells the deployment which pods to manage
  template: # This is the Pod template
    metadata:
      labels:
        app: shopfast # This label must match the selector above
    spec:
      containers:
      - name: nginx-web
        image: nginx:latest
        ports:
        - containerPort: 80
```

#### Step 2: Apply the Deployment
Tell Kubernetes to create this resources:
```powershell
kubectl apply -f shopfast-deployment.yaml
```

#### Step 3: Verify the Deployment and Pods
Check if the Deployment is ready:
```powershell
kubectl get deployments
```
Check the Pods it created:
```powershell
kubectl get pods
```
*(You should see 2 pods with names like `shopfast-frontend-xxxxx-xxxxx` with a `Running` status and `2/2` READY).*

#### Step 4: Experience the "Self-Healing" Magic (Crucial!)
Kubernetes's superpower is keeping the desired state. Let's break something and watch it fix itself.

1. Copy the name of **one** of your running pods (e.g., `shopfast-frontend-7d9f8b6c5-abcde`).
2. Delete it forcefully:
   ```powershell
   kubectl delete pod <paste-your-pod-name-here>
   ```
3. Immediately run this command a few times in rapid succession:
   ```powershell
   kubectl get pods
   ```

**What you will see**: The pod you deleted will show `Terminating`, and almost instantly, a **brand new pod** with a different random suffix will appear and transition to `Running`. The Deployment ensured that exactly 2 pods are always running!

---

### ✅ Your Task
1. Create the YAML file and run the commands above.
2. Perform the "Self-Healing" test (Step 4).
3. Reply with:
   - "Done" and the output of `kubectl get pods` after you deleted one.
   - Any questions about *why* the YAML is structured this way (e.g., `selector`, `template`, `labels`).

Once you confirm, we will move to **Module 5: Services & Networking**, where we will figure out how to actually *access* this Nginx web page from your Windows browser!

```
# kubectl apply -f shopfast-deployment.yaml
deployment.apps/shopfast-frontend created
PS C:\Users\Dell\Documents\Jayesh\learning\LEARNING\11_DEVOPS\11_2_Kubernetes> kubectl get deployments
NAME                READY   UP-TO-DATE   AVAILABLE   AGE
shopfast-frontend   2/2     2            2           34s
PS C:\Users\Dell\Documents\Jayesh\learning\LEARNING\11_DEVOPS\11_2_Kubernetes> kubectl get pods
NAME                                 READY   STATUS    RESTARTS   AGE
shopfast-frontend-67cc6489c9-8v5gz   1/1     Running   0          51s
shopfast-frontend-67cc6489c9-swvls   1/1     Running   0          51s
PS C:\Users\Dell\Documents\Jayesh\learning\LEARNING\11_DEVOPS\11_2_Kubernetes> kubectl delete pod shopfast-frontend-67cc6489c9-swvls
pod "shopfast-frontend-67cc6489c9-swvls" deleted from default namespace
PS C:\Users\Dell\Documents\Jayesh\learning\LEARNING\11_DEVOPS\11_2_Kubernetes> kubectl get pods
NAME                                 READY   STATUS    RESTARTS   AGE
shopfast-frontend-67cc6489c9-6hfcp   1/1     Running   0          2s
shopfast-frontend-67cc6489c9-8v5gz   1/1     Running   0          87s
```