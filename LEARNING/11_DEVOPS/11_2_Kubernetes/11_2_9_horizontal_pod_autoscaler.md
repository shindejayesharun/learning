Fantastic! You are now officially managing production-grade constraints. By defining Requests and Limits, you've protected your cluster from the "Noisy Neighbor" problem.

Let's move to **Phase 4, Module 14: Auto-scaling (Horizontal Pod Autoscaler - HPA)**. This is where Kubernetes truly shines as an autonomous system.

---

### 📖 Theory: The "Flash Sale" Problem & The HPA Solution

**The Problem**: 
At "ShopFast", you have 2 replicas running. Suddenly, a marketing campaign goes viral, or a "Flash Sale" starts. Traffic spikes by 500%. Your 2 pods are overwhelmed, CPU hits 100%, and users experience slow load times or timeouts. Manually running `kubectl scale` is too slow and doesn't scale back down when traffic drops (wasting money).

**The Solution: Horizontal Pod Autoscaler (HPA)**
HPA automatically scales the number of Pod replicas in a Deployment, ReplicaSet, or StatefulSet based on observed resource utilization (like CPU or Memory).

**How it works**:
1. The **Metrics Server** (a cluster add-on) continuously collects CPU and Memory usage from the `kubelet` on each node.
2. The **HPA Controller** checks the metrics every 15 seconds (by default).
3. It calculates the utilization: `(Current Usage / Requested Amount) * 100`.
4. If the average utilization exceeds the `targetCPUUtilizationPercentage`, it scales **up**. If it drops below, it scales **down**.

*Crucial Rule*: **HPA requires `resources.requests` to be set on the container.** Without a request, Kubernetes cannot calculate the percentage of CPU used! (Luckily, we just did this in Module 12).

---

### 🌍 Real-World Scenario
We need to configure the `shopfast-frontend` to automatically scale between **2 and 10 pods** whenever the average CPU utilization across all pods exceeds **50%**. When the flash sale ends, it should gracefully scale back down to 2.

---

### 💻 Practical Exercise: Setting up HPA

#### Step 1: Install the Metrics Server (Required for HPA)
`kind` clusters do not come with the Metrics Server installed by default. We must install it. Because `kind` uses self-signed certificates, we need to add a specific flag to make it work.

Run this command:
```powershell
kubectl apply -f https://github.com/kubernetes-sigs/metrics-server/releases/latest/download/components.yaml
```
Then, patch it to work with `kind`'s insecure TLS:
```powershell
kubectl patch deployment metrics-server -n kube-system --type 'json' -p '[{"op": "add", "path": "/spec/template/spec/containers/0/args/-", "value": "--kubelet-insecure-tls"}]'
```
Wait about 30 seconds, then verify it's running and collecting data:
```powershell
kubectl top nodes
```
*(If you see CPU and Memory usage for your node, it's working! If it says "Error from server (NotFound)", wait 15 more seconds and try again).*

#### Step 2: Create the HPA Resource
Create a new file named `shopfast-hpa.yaml`:

```yaml
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: shopfast-frontend-hpa
  namespace: staging
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: shopfast-frontend # The deployment we want to scale
  minReplicas: 2            # Never go below 2 pods (for high availability)
  maxReplicas: 10           # Never exceed 10 pods (to control costs)
  metrics:
  - type: Resource
    resource:
      name: cpu
      target:
        type: Utilization
        averageUtilization: 50 # Scale up if average CPU usage > 50% of the "request"
```
Apply it:
```powershell
kubectl apply -f shopfast-hpa.yaml
```

#### Step 3: Verify the HPA is Working
Check the status of the HPA:
```powershell
kubectl get hpa -n staging -w
```
*(The `-w` flag "watches" the output, updating it in real-time. Keep this terminal window open!)*

You should see an output like this:
```text
NAME                    REFERENCE                     TARGETS   MINPODS   MAXPODS   REPLICAS   AGE
shopfast-frontend-hpa   Deployment/shopfast-frontend  0%/50%    2         10        2          10s
```
Notice the `TARGETS` column: `0%/50%`. This means current usage is 0%, and the target is 50%.

#### Step 4: Simulate a Traffic Spike (The Magic Moment!)
To see the HPA in action, we need to generate CPU load. We will spin up a temporary "load generator" pod inside the cluster that continuously hammers your frontend service.

Open a **new** terminal window and run this command:
```powershell
kubectl run -i --tty load-generator --rm --image=busybox:1.28 --restart=Never -n staging -- /bin/sh -c "while sleep 0.01; do wget -q -O- http://shopfast-frontend-svc; done"
```
*(This creates a temporary pod that endlessly requests your frontend service).*

Now, look back at your **first terminal window** (the one with `kubectl get hpa -w`). 
Within 30–60 seconds, you will see:
1. The `TARGETS` percentage jump up (e.g., `45%/50%`, then `80%/50%`).
2. The `REPLICAS` count increase from `2` to `3`, then `4`, etc., as Kubernetes spins up new pods to handle the load!

To stop the load test, go to the second terminal and press `Ctrl + C`. It will ask `pod "load-generator" deleted`. 
Watch the HPA window: after a few minutes (the default cooldown period is 5 minutes to prevent rapid flapping), the replica count will gracefully scale back down to `2`.

---

### ✅ Your Task
1. Install and patch the Metrics Server, verify with `kubectl top nodes`.
2. Apply the HPA YAML.
3. Run the load generator and watch the HPA scale up the replicas.
4. Reply with:
   - "Done" and the output of `kubectl get hpa -n staging` showing the targets and replicas.
   - Any questions about how the `averageUtilization` is calculated or why the scale-down takes a few minutes.

Once you confirm, we will move to **Module 15: Package Management with Helm**, which is the absolute standard for deploying complex, multi-file applications in the real world!