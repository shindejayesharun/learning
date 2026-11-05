Excellent! You are now operating at a true Platform Engineering level. Helm is the backbone of modern Kubernetes deployments.

Let's move to **Phase 5: Advanced Production & Observability**, starting with **Module 17: Observability (Prometheus & Grafana)**. You cannot manage what you cannot measure!

---

### 📖 Theory: The "Blind Spot" Problem & The Observability Solution

**The Problem**: 
Your "ShopFast" application is running, but suddenly users report it's "slow." The developers say it's the network, the database team says it's the app, and you have no idea which pod is crashing or which node is running out of memory. Flying blind in production is a recipe for disaster.

**The Solution: The Prometheus + Grafana Stack**
In Kubernetes, observability is typically split into three pillars: Metrics, Logs, and Traces. For Metrics, the undisputed industry standard is:
1. **Prometheus**: A time-series database that *pulls* (scrapes) metrics from your Kubernetes components (nodes, pods, deployments) and your applications every few seconds.
2. **Grafana**: A visualization tool that connects to Prometheus and turns those raw numbers into beautiful, real-time dashboards (graphs, gauges, tables).

*Pro-Tip*: Instead of installing these manually, we use the `kube-prometheus-stack` Helm chart, which bundles Prometheus, Grafana, Alertmanager, and pre-built Kubernetes dashboards into one easy package.

---

### 🌍 Real-World Scenario
As the DevOps lead at "ShopFast", you need to set up a monitoring dashboard so the team can visually track CPU usage, memory consumption, and pod restarts across the `staging` environment before rolling out to production.

---

### 💻 Practical Exercise: Deploying the Monitoring Stack

#### Step 1: Add the Prometheus Helm Repository
```powershell
helm repo add prometheus-community https://prometheus-community.github.io/helm-charts
helm repo update
```

#### Step 2: Create a Dedicated `monitoring` Namespace
It's best practice to keep monitoring tools separate from your application namespaces.
```powershell
kubectl create namespace monitoring
```

#### Step 3: Install the `kube-prometheus-stack`
This chart will install Prometheus, Grafana, and a suite of default dashboards. 
*(Note: This installation might take 1–2 minutes as it pulls several images and creates Custom Resource Definitions (CRDs)).*
```powershell
helm install prometheus prometheus-community/kube-prometheus-stack `
  --namespace monitoring `
  --set grafana.adminPassword="shopfast-admin"
```
*(We are explicitly setting the Grafana admin password to `shopfast-admin` so you don't have to hunt for the auto-generated one).*

#### Step 4: Verify the Installation
Check that all the monitoring pods are running:
```powershell
kubectl get pods -n monitoring
```
*(You should see pods like `prometheus-grafana-...`, `prometheus-kube-prometheus-prometheus-...`, and `prometheus-kube-state-metrics-...` all in `Running` status).*

#### Step 5: Access the Grafana Dashboard
Just like we did with the Ingress and App, we will port-forward the Grafana service to your local Windows machine.

Open a **new terminal window** and run:
```powershell
kubectl port-forward svc/prometheus-grafana 8081:80 -n monitoring
```

Now, open your web browser and go to:
👉 **http://localhost:8081**

- **Username**: `admin`
- **Password**: `shopfast-admin`

#### Step 6: Explore the Pre-built Dashboards
Once logged in:
1. Click the **Hamburger menu** (four squares) in the top-left corner.
2. Click on **Dashboards**.
3. Look for the folder named **Kubernetes / Compute Resources / Cluster** or **Kubernetes / Compute Resources / Pod**.
4. Click on one of them. You will instantly see beautiful, real-time graphs of your `kind` cluster's CPU and Memory usage, including the `shopfast-frontend` pods we deployed earlier!

---

### ✅ Your Task
1. Add the repo and install the `kube-prometheus-stack` via Helm.
2. Port-forward the Grafana service to port `8081`.
3. Log in to Grafana and open at least one Kubernetes dashboard.
4. Reply with:
   - "Done" and the name of the dashboard you opened.
   - Any questions about how Prometheus "scrapes" data or how Grafana connects to it.

Once you confirm, we will move to the final, highly practical **Module 18: Troubleshooting**, where I will intentionally break things and teach you the exact step-by-step methodology to debug `CrashLoopBackOff`, `ImagePullBackOff`, and network issues like a senior SRE!