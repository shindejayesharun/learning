Got it! I'll assume the persistence test was a success and the file survived the pod restart. That is a massive milestone in understanding Kubernetes storage.

Let's move to **Phase 3, Module 9: Probes & Health Checks**. This is arguably the most critical feature for running applications in *production*.

---

### 📖 Theory: The "Zombie Container" Problem

**The Problem**: 
Kubernetes only knows if a container is running based on its main process (PID 1). But what if your application is running, yet it's frozen, deadlocked, or stuck in an infinite loop? It's not accepting traffic, but Kubernetes thinks it's "Healthy" and keeps sending users to it. This is a "Zombie Container."

**The Solution: Kubernetes Probes**
Probes are periodic health checks performed by the `kubelet` on your containers. There are two main types you must know:

1. **Liveness Probe**: 
   - *Question*: "Is the application crashed or deadlocked?"
   - *Action if it fails*: Kubernetes **restarts** the container. 
   - *Use case*: Recovering from an unrecoverable application state.

2. **Readiness Probe**: 
   - *Question*: "Is the application ready to accept traffic right now?"
   - *Action if it fails*: Kubernetes **removes the Pod's IP from the Service's endpoints**. It stops sending traffic to this pod, but *does not restart it*. Once it passes again, traffic resumes.
   - *Use case*: Temporary overloads, or waiting for a cache to warm up / database connection to establish.

*(Analogy: Liveness = "Is the chef alive?" If no, hire a new chef (restart). Readiness = "Is the food ready to serve?" If no, don't give the customer an empty plate (remove from traffic), but don't fire the chef).*

---

### 🌍 Real-World Scenario
At "ShopFast", during high traffic, the web application sometimes hangs and stops responding to HTTP requests, even though the Nginx process is technically still running. Users are getting "Connection Timed Out" errors. We need to configure Kubernetes to automatically detect this and restart the frozen container.

---

### 💻 Practical Exercise: Adding Liveness and Readiness Probes

We will update our Deployment to include HTTP-based probes. Nginx serves a `200 OK` on the root path `/`, which is perfect for a basic health check.

#### Step 1: Update the Deployment with Probes
Update your `shopfast-deployment.yaml` in the `staging` namespace. Add the `livenessProbe` and `readinessProbe` blocks under the `container` spec:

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
        
        # --- NEW: Readiness Probe ---
        readinessProbe:
          httpGet:
            path: /
            port: 80
          initialDelaySeconds: 5  # Wait 5s before first check
          periodSeconds: 10       # Check every 10s
          successThreshold: 1     # 1 success = ready
          failureThreshold: 3     # 3 failures = remove from service

        # --- NEW: Liveness Probe ---
        livenessProbe:
          httpGet:
            path: /
            port: 80
          initialDelaySeconds: 15 # Wait 15s before first check (give app time to start)
          periodSeconds: 20       # Check every 20s
          successThreshold: 1
          failureThreshold: 3     # 3 failures = RESTART the container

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

#### Step 2: Apply the Update
```powershell
kubectl apply -f shopfast-deployment.yaml
```

#### Step 3: Verify the Probes are Working
Kubernetes doesn't have a simple `get probes` command. Instead, we look at the Pod's events to see the kubelet performing the checks.

1. Get the name of a newly created pod:
   ```powershell
   kubectl get pods -n staging
   ```
2. Describe the pod to see the probe events:
   ```powershell
   kubectl describe pod <pod-name> -n staging
   ```
3. Scroll down to the **Events** section at the bottom. You should see messages like:
   - `Readiness probe succeeded`
   - `Liveness probe succeeded`

#### Step 4: (Optional) Simulate a Failure
If you want to see a liveness probe fail and trigger a restart, you can temporarily break Nginx inside the pod:
1. `kubectl exec -it <pod-name> -n staging -- bash`
2. Inside the pod, delete the default index file: `rm /usr/share/nginx/html/index.html`
3. Exit the pod.
4. Watch the pod: `kubectl get pods -n staging -w`
5. Within ~15-20 seconds, the `RESTARTS` count for that pod will increase by 1, because the liveness probe got a `404 Not Found` instead of `200 OK`, and Kubernetes restarted it to "fix" it! (Press `Ctrl + C` to stop watching).

---

### ✅ Your Task
1. Update and apply the Deployment with the probes.
2. Run `kubectl describe pod <pod-name> -n staging` and check the Events section.
3. Reply with:
   - "Done" and a snippet of the Events section showing the probe succeeding.
   - Any questions about `initialDelaySeconds` vs `periodSeconds`, or the difference between Liveness and Readiness.

Once you confirm, we will move to **Module 11: Ingress Controllers**, where we will learn how to route real-world `www.shopfast.com` traffic to our services!