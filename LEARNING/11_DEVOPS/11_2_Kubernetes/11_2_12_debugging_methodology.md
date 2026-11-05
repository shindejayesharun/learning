Fantastic! You are now at the most valuable skill in a DevOps/SRE engineer's toolkit: **Troubleshooting**. 

Anyone can apply a working YAML file. A true professional knows exactly which commands to run when things inevitably break in production.

Let's move to **Phase 5, Module 18: Troubleshooting Kubernetes**.

---

### 📖 Theory: The 4-Step Kubernetes Debugging Methodology

When a pod or service isn't working, **do not guess**. Follow this strict hierarchy of investigation:

1. **Check the Pod Status**: `kubectl get pods -n <namespace>`
   - Look for states like `Pending`, `ImagePullBackOff`, `ErrImagePull`, `CrashLoopBackOff`, or `Error`.
2. **Inspect Pod Events**: `kubectl describe pod <pod-name> -n <namespace>`
   - Scroll to the **Events** section at the bottom. This is the kubelet's diary. It will tell you *why* it can't pull the image, *why* it can't schedule, or *why* a probe failed.
3. **Check the Container Logs**: `kubectl logs <pod-name> -n <namespace>`
   - If the pod is in `CrashLoopBackOff` or `Error`, the application inside crashed. The logs will tell you why (e.g., missing database password, syntax error in code).
   - *Pro-tip*: If the pod already restarted, use `kubectl logs <pod-name> -n <namespace> --previous` to see the logs of the *crashed* container.
4. **Verify Networking/Selectors**: `kubectl get endpoints <service-name> -n <namespace>`
   - If the pod is `Running` but the service isn't routing traffic, the Service's `selector` labels do not match the Pod's `labels`. The endpoints list will be empty.

---

### 🌍 Real-World Scenario
A junior developer at "ShopFast" just pushed three new configurations to the `staging` namespace, and everything is broken. Your job is to act as the Senior SRE, diagnose the root cause of each issue using the 4-step methodology, and fix them.

---

### 💻 Practical Exercise: Break and Fix!

We will deploy three intentionally broken resources. Your task is to debug them.

#### Challenge 1: The "ImagePullBackOff"
The developer made a typo in the Docker image name.

1. Create `broken-1.yaml`:
```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: broken-image
  namespace: staging
spec:
  replicas: 1
  selector:
    matchLabels:
      app: broken-image
  template:
    metadata:
      labels:
        app: broken-image
    spec:
      containers:
      - name: web
        image: nginxx:latest # INTENTIONAL TYPO: should be nginx
        ports:
        - containerPort: 80
```
2. Apply it: `kubectl apply -f broken-1.yaml`
3. **Your Mission**: Use the 4-step methodology to find out why it's not running, and fix the YAML.

#### Challenge 2: The "CrashLoopBackOff"
The developer added a startup script, but it has a bug that causes the application to exit immediately.

1. Create `broken-2.yaml`:
```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: broken-crash
  namespace: staging
spec:
  replicas: 1
  selector:
    matchLabels:
      app: broken-crash
  template:
    metadata:
      labels:
        app: broken-crash
    spec:
      containers:
      - name: web
        image: nginx:latest
        command: ["/bin/sh", "-c"]
        args: ["echo 'Starting ShopFast App...' && sleep 5 && exit 1"] # INTENTIONAL: Exits with error code 1
        ports:
        - containerPort: 80
```
2. Apply it: `kubectl apply -f broken-2.yaml`
3. **Your Mission**: The pod will start, then crash, then restart, then crash (CrashLoopBackOff). Find the logs proving *why* it's crashing, and fix the YAML so it stays running.

#### Challenge 3: The "Silent Killer" (Selector Mismatch)
The deployment is running perfectly, but the Service is not routing traffic to it.

1. Create `broken-3.yaml`:
```yaml
---
apiVersion: apps/v1
kind: Deployment
metadata:
  name: broken-network
  namespace: staging
spec:
  replicas: 1
  selector:
    matchLabels:
      app: broken-network
  template:
    metadata:
      labels:
        app: broken-network # Pod has this label
    spec:
      containers:
      - name: web
        image: nginx:latest
        ports:
        - containerPort: 80
---
apiVersion: v1
kind: Service
metadata:
  name: broken-network-svc
  namespace: staging
spec:
  selector:
    app: broken-netwrok # INTENTIONAL TYPO: 'netwrok' instead of 'network'
  ports:
    - port: 80
      targetPort: 80
```
2. Apply it: `kubectl apply -f broken-3.yaml`
3. **Your Mission**: The pod will say `Running`. But if you try to access it, it won't work. Use the `kubectl get endpoints` command to prove the service is disconnected, and fix the YAML.

---

### ✅ Your Task
1. Apply all three broken YAML files.
2. Use `kubectl get pods`, `kubectl describe pod`, `kubectl logs`, and `kubectl get endpoints` to diagnose each one.
3. Fix the YAML files and re-apply them until all pods are `Running` and the service has endpoints.
4. Reply with:
   - "Done"
   - For each challenge, tell me: **What command revealed the problem?** and **What was the root cause?** (e.g., "Challenge 1: `kubectl describe pod` showed 'manifest unknown', root cause was typo in image name").

This exercise will cement your debugging skills more than any theory ever could. Take your time, and let me know what you find!