Excellent! You are moving through this roadmap at a great pace. Probes are what separate a "toy" cluster from a production-ready one.

Now, let's move to **Phase 3, Module 11: Ingress Controllers**. This is how real-world web traffic enters your cluster.

---

### 📖 Theory: The "Port Explosion" Problem & The Ingress Solution

**The Problem**: 
So far, we used `NodePort` to access our app. Imagine "ShopFast" grows. You now have a Frontend Service, an API Service, a Payment Service, and an Admin Service. 
If you use `NodePort` or `LoadBalancer` for *each* of them, you will burn through cloud provider load balancers (which cost money) and have to manage dozens of random high-numbered ports (e.g., 30080, 30081, 30082). It’s messy and expensive.

**The Solution: Ingress**
An **Ingress** is a Kubernetes resource that manages *external* access to the services in a cluster, typically HTTP and HTTPS (Layer 7 of the OSI model). 
It acts as a smart reverse proxy (like NGINX or Traefik). It allows you to use a **single IP address** and route traffic to different internal services based on:
- **Hostnames** (e.g., `www.shopfast.com` goes to Frontend, `api.shopfast.com` goes to API)
- **Paths** (e.g., `/` goes to Frontend, `/api/` goes to API)

**Crucial Distinction**:
1. **Ingress Controller**: The actual software (e.g., NGINX, Traefik, HAProxy) that does the routing. It must be *installed* in the cluster.
2. **Ingress Resource**: The YAML file *you* write to define the routing rules. It does nothing unless an Ingress Controller is present to read it.

---

### 🌍 Real-World Scenario
"ShopFast" now has a Web Frontend and a Backend API. We want a single entry point. 
- Requests to `shopfast.local/` should go to the **Frontend Service**.
- Requests to `shopfast.local/api` should go to the **API Service**.

---

### 💻 Practical Exercise: Setting up NGINX Ingress

Since we are using `kind`, we will install the official NGINX Ingress Controller tailored for `kind`, and then create our routing rules.

#### Step 1: Install the NGINX Ingress Controller
Apply the official manifest designed specifically for `kind` clusters:
```powershell
kubectl apply -f https://raw.githubusercontent.com/kubernetes/ingress-nginx/main/deploy/static/provider/kind/deploy.yaml
```
*Wait about 30-60 seconds for it to be ready.* Verify it's running:
```powershell
kubectl get pods -n ingress-nginx
```
*(You should see a pod named `ingress-nginx-controller-...` with status `Running`)*

#### Step 2: Create a Backend API Service (to route to)
We already have our frontend. Let's create a simple "API" deployment and service in the `staging` namespace to route to. 

Create `shopfast-api.yaml`:
```yaml
---
apiVersion: apps/v1
kind: Deployment
metadata:
  name: shopfast-api
  namespace: staging
spec:
  replicas: 1
  selector:
    matchLabels:
      app: shopfast-api
  template:
    metadata:
      labels:
        app: shopfast-api
    spec:
      containers:
      - name: api-web
        image: nginx:latest
        ports:
        - containerPort: 80
        # We'll override the default nginx page to say "API"
        command: ["/bin/sh", "-c"]
        args: ["echo 'ShopFast API v1.0 - Running' > /usr/share/nginx/html/index.html && nginx -g 'daemon off;'"]
---
apiVersion: v1
kind: Service
metadata:
  name: shopfast-api-svc
  namespace: staging
spec:
  type: ClusterIP # No need for NodePort anymore! Ingress will handle external access.
  selector:
    app: shopfast-api
  ports:
    - port: 80
      targetPort: 80
```
Apply it:
```powershell
kubectl apply -f shopfast-api.yaml
```

#### Step 3: Create the Ingress Resource
This is the "rulebook" for the Ingress Controller. Create `shopfast-ingress.yaml`:

```yaml
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: shopfast-ingress
  namespace: staging
  annotations:
    nginx.ingress.kubernetes.io/rewrite-target: /$2 # Advanced: strips /api from the path when sending to backend
spec:
  ingressClassName: nginx # Tells K8s to use the NGINX controller we just installed
  rules:
  - host: shopfast.local # We will simulate this domain locally
    http:
      paths:
      - path: /api(/|$)(.*) # If URL has /api
        pathType: Prefix
        backend:
          service:
            name: shopfast-api-svc # Route to API service
            port:
              number: 80
      - path: / # Default route
        pathType: Prefix
        backend:
          service:
            name: shopfast-frontend-svc # Route to Frontend service (from Module 5)
            port:
              number: 80
```
Apply it:
```powershell
kubectl apply -f shopfast-ingress.yaml
```

#### Step 4: Test the Routing (The Magic Moment)
Because we are on a local `kind` cluster without host machine port 80/443 bindings, we will `port-forward` the **Ingress Controller itself** to simulate external traffic hitting the cluster's front door.

1. In a **new terminal window**, port-forward the ingress controller:
   ```powershell
   kubectl port-forward -n ingress-nginx svc/ingress-nginx-controller 8080:80
   ```
2. Now, we need to tell our local machine that `shopfast.local` points to `localhost`. 
   *(Since editing the Windows `hosts` file requires admin rights, we will just use `curl` with a custom Host header, which is exactly what a browser does when you type a URL).*

   Open another terminal and run these two commands:

   **Test 1: Hit the Frontend (default path `/`)**
   ```powershell
   curl -H "Host: shopfast.local" http://localhost:8080/
   ```
   *(You should see the "Welcome to nginx!" HTML)*

   **Test 2: Hit the API (path `/api`)**
   ```powershell
   curl -H "Host: shopfast.local" http://localhost:8080/api
   ```
   *(You should see: "ShopFast API v1.0 - Running")*

---

### ✅ Your Task
1. Apply the Ingress Controller, API Deployment/Service, and Ingress Resource.
2. Run the two `curl` commands above.
3. Reply with:
   - "Done" and the output of both `curl` commands.
   - Any questions about how `pathType: Prefix` or the `rewrite-target` annotation works.

Once you confirm, we will move to **Phase 4: Production-Ready Kubernetes**, starting with **Module 12: Resource Management (Requests & Limits)**, which is mandatory to prevent your cluster from crashing under load!