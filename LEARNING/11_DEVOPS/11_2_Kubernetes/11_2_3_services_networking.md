Perfect! 🎯 You just witnessed Kubernetes' core superpower: **Self-Healing**. 

Notice how the deleted pod (`swvls`) was instantly replaced by a new one (`6hfcp`) with a fresh AGE of `2s`, while the other pod (`8v5gz`) kept running uninterrupted. The Deployment ensured the *desired state* (2 replicas) was always maintained.

Now, let's move to **Phase 2, Module 5: Services & Networking**.

---

### 📖 Theory: The "Ephemeral Pod" Problem & The Service Solution

**The Problem**: 
Right now, your 2 Nginx pods have internal IP addresses (e.g., `10.244.0.5`). But remember, Pods are ephemeral. If a pod dies and is recreated, **it gets a brand new IP address**. 
If your backend or a user tries to connect to a specific Pod IP, the connection will break the moment that pod restarts.

**The Solution: Kubernetes Services**
A Service is an abstract way to expose an application running on a set of Pods as a **network service**. It provides a **stable IP address and DNS name** that never changes, even if the underlying Pods die and are recreated. It also acts as a built-in **Load Balancer**, distributing traffic across all healthy pods matching its selector.

There are 3 main types of Services:
1. **ClusterIP** (Default): Exposes the service on an internal IP. *Only reachable from within the cluster*. (Good for backend-to-backend communication).
2. **NodePort**: Exposes the service on a static port (30000-32767) on *every* worker node's IP. *Reachable from outside the cluster*. (Good for local testing or bare-metal setups).
3. **LoadBalancer**: Provisions an external load balancer from a cloud provider (AWS, GCP, Azure) and assigns a public IP. *The standard for production external access*.

---

### 🌍 Real-World Scenario
At "ShopFast", your 2 frontend pods are running perfectly, but they are trapped inside the cluster. Your QA team needs to open a browser on their Windows machine and see the "Welcome to nginx!" page to verify the deployment. We need to expose these pods to the outside world.

---

### 💻 Practical Exercise: Creating and Accessing a Service

We will create a `NodePort` service. *(Note: Since we are using `kind` locally, the easiest and most reliable way to access a NodePort from Windows is to use `kubectl port-forward`, which simulates external access perfectly without dealing with Docker network IP routing).*

#### Step 1: Create the Service YAML
Create a new file named `shopfast-service.yaml` in the same directory and paste this content:

```yaml
apiVersion: v1
kind: Service
metadata:
  name: shopfast-frontend-svc
spec:
  type: NodePort # Exposes the service externally on a node port
  selector:
    app: shopfast # THIS IS CRUCIAL: It must match the labels on your Pods!
  ports:
    - port: 80       # The port the service listens on internally
      targetPort: 80 # The port the container (Nginx) is actually listening on
      nodePort: 30080 # (Optional) Specify a port between 30000-32767
```

#### Step 2: Apply the Service
```powershell
kubectl apply -f shopfast-service.yaml
```

#### Step 3: Verify the Service
Check that the service is running and see which port it got:
```powershell
kubectl get services
```
*You should see `shopfast-frontend-svc` with a `CLUSTER-IP` and a `PORT(S)` like `80:30080/TCP`.*

#### Step 4: Access the Application (The Moment of Truth!)
Since we are on a local `kind` cluster, we will use `port-forward` to route traffic from your Windows machine directly to the Kubernetes Service.

Open a **new** terminal window (keep your old one open) and run:
```powershell
kubectl port-forward svc/shopfast-frontend-svc 8080:80
```
*(This means: "Forward traffic from my local machine's port 8080 to the Service's port 80").*

Now, open your web browser (Chrome, Edge, etc.) and go to:
👉 **http://localhost:8080**

You should see the **"Welcome to nginx!"** page. 

*(To stop the port forwarding, press `Ctrl + C` in the terminal).*

---

### ✅ Your Task
1. Create the Service YAML and apply it.
2. Run `kubectl get services` and observe the output.
3. Use `kubectl port-forward` to access the page in your browser.
4. Reply with:
   - "Done" and the output of `kubectl get services`.
   - Confirm if you saw the Nginx page in your browser!
   - Any questions about how the `selector` connects the Service to the Pods.

Once you confirm, we will move to **Module 6: Namespaces, ConfigMaps & Secrets**, where we will learn how to organize our cluster and inject dynamic configuration (like environment variables) into our app without rebuilding the Docker image!