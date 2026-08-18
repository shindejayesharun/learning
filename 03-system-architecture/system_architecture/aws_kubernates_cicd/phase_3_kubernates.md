# Phase 3: Kubernetes Basics — Deploy Your First App

Now we enter the main topic:

> **Kubernetes**

In Phase 2, you learned how to build and run a container using Docker.

In Phase 3, you will learn how to run that container inside **Kubernetes**.

By the end of this phase, you will deploy your own app to a local Kubernetes cluster.

---

# 1. What is Kubernetes?

Kubernetes is a platform that manages containers across multiple machines.

If Docker helps you run one container, Kubernetes helps you run:

- Many containers
- Across many servers
- With automatic restart
- With scaling
- With load balancing
- With rolling updates
- With self-healing

---

## Simple example

Suppose you have one app container.

With Docker:

```text
You run one container manually.
```

With Kubernetes:

```text
You tell Kubernetes:
"Run 3 copies of my app and keep them alive."
```

Kubernetes will:

1. Start 3 containers
2. Restart them if they crash
3. Distribute traffic to them
4. Replace failed containers
5. Update them without downtime

---

# 2. Why Kubernetes After Docker?

Docker solves this problem:

> “How do I package and run my app anywhere?”

Kubernetes solves this problem:

> “How do I run many containers reliably in production?”

Kubernetes answers questions like:

- How many copies of my app should run?
- What happens if a container dies?
- How does traffic reach my app?
- How do I update without downtime?
- How do I roll back if something breaks?
- How do I manage configuration and secrets?
- How do I scale when traffic increases?

---

# 3. Kubernetes Architecture

You do not need to master this immediately, but you must understand the basic components.

A Kubernetes cluster has two main parts:

```text
Control Plane
Worker Nodes
```

---

## Control Plane

This is the brain of Kubernetes.

It decides what should happen.

Important control plane components:

| Component | Meaning |
|---|---|
| kube-apiserver | Main entry point for all Kubernetes commands |
| etcd | Database that stores cluster state |
| scheduler | Decides where pods should run |
| controller-manager | Watches desired state and makes changes |

---

## Worker Nodes

These are the machines that actually run your containers.

Important node components:

| Component | Meaning |
|---|---|
| kubelet | Agent on each node that manages pods |
| kube-proxy | Handles networking and traffic rules |
| Container runtime | Runs containers, for example containerd |

---

## Very simple explanation

```text
You:
"I want 3 replicas of my app."

Kubernetes Control Plane:
"Okay, I will schedule 3 pods."

Worker Nodes:
"We will run the pods."

Kubernetes:
"I will continuously check if 3 pods are running.
If one dies, I will create another one."
```

---

# 4. Important Kubernetes Objects

You must understand these core objects.

---

## 1. Pod

A Pod is the smallest deployable unit in Kubernetes.

A pod usually contains one container.

Example:

```text
Pod
└── your app container
```

You usually do not create pods directly in production.

Instead, you create a Deployment.

---

## 2. Deployment

A Deployment manages pods.

It tells Kubernetes:

- Which container image to run
- How many replicas to run
- How to update the app
- How to roll back if something fails

Example:

```text
Deployment
└── ReplicaSet
    ├── Pod 1
    ├── Pod 2
    └── Pod 3
```

---

## 3. ReplicaSet

A ReplicaSet makes sure the correct number of pods are running.

If you ask for 3 pods and one dies, ReplicaSet creates a new one.

Usually you do not manage ReplicaSets directly.

Deployments manage ReplicaSets.

---

## 4. Service

Pods can die and be recreated.

When pods are recreated, their IP addresses change.

A Service gives a stable network endpoint.

Example:

```text
Service
  ↓
Pod 1
Pod 2
Pod 3
```

Service types:

| Type | Meaning |
|---|---|
| ClusterIP | Internal cluster access only |
| NodePort | Expose on node port |
| LoadBalancer | Cloud load balancer |
| ExternalName | DNS alias |

For learning, we will use:

```text
ClusterIP + port-forward
```

Later you can learn Ingress.

---

## 5. Namespace

Namespaces divide a cluster into logical environments.

Examples:

```text
dev
staging
production
```

You can have:

```text
dev/web-app
staging/web-app
production/web-app
```

---

## 6. Label

Labels are key-value pairs attached to Kubernetes objects.

Example:

```yaml
labels:
  app: web-app
  environment: dev
```

Services use labels to find pods.

---

## 7. Selector

A selector tells Kubernetes which pods to target.

Example:

```yaml
selector:
  matchLabels:
    app: web-app
```

This means:

> Manage all pods with label `app: web-app`.

---

## 8. ConfigMap

ConfigMap stores non-sensitive configuration.

Examples:

```text
APP_ENV=dev
LOG_LEVEL=debug
```

---

## 9. Secret

Secret stores sensitive configuration.

Examples:

```text
database password
API token
TLS certificate
```

---

# 5. Kubernetes YAML Manifests

Kubernetes is declarative.

You do not say:

```text
Run this container now.
```

You say:

```text
I want this final state.
```

Kubernetes makes it happen.

You describe the desired state using YAML.

Example:

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: web-app
spec:
  replicas: 2
```

This means:

> Kubernetes, please make sure 2 replicas of web-app are running.

---

# 6. Install Local Kubernetes Tools

We will use:

- **kubectl**
- **Kind**

---

## What is kubectl?

`kubectl` is the command line tool used to talk to Kubernetes.

Examples:

```bash
kubectl get pods
kubectl apply -f deployment.yaml
kubectl logs pod-name
```

---

## What is Kind?

Kind means:

> Kubernetes in Docker

It creates a local Kubernetes cluster using Docker containers.

It is lightweight and excellent for learning.

---

# 7. Install kubectl

## macOS

```bash
brew install kubectl
```

Verify:

```bash
kubectl version --client
```

---

## Linux

```bash
curl -LO "https://dl.k8s.io/release/$(curl -L -s https://dl.k8s.io/release/stable.txt)/bin/linux/amd64/kubectl"
chmod +x kubectl
sudo mv kubectl /usr/local/bin/
```

Verify:

```bash
kubectl version --client
```

---

## Windows

Using Chocolatey:

```powershell
choco install kubernetes-cli
```

Or using winget:

```powershell
winget install Kubernetes.kubectl
```

Verify:

```powershell
kubectl version --client
```

---

# 8. Install Kind

## macOS

```bash
brew install kind
```

---

## Linux

```bash
curl -Lo ./kind https://kind.sigs.k8s.io/dl/latest/kind-linux-amd64
chmod +x kind
sudo mv kind /usr/local/bin/
```

Verify:

```bash
kind version
```

---

## Windows

Using Chocolatey:

```powershell
choco install kind
```

Or using winget:

```powershell
winget install Kubernetes.kind
```

Verify:

```powershell
kind version
```

---

# 9. Create Your First Kubernetes Cluster

Create a cluster named:

```text
learn-k8s
```

Run:

```bash
kind create cluster --name learn-k8s
```

Check cluster information:

```bash
kubectl cluster-info --context kind-learn-k8s
```

Check nodes:

```bash
kubectl get nodes
```

Expected output:

```text
NAME                        STATUS   ROLES           AGE   VERSION
learn-k8s-control-plane     Ready    control-plane   30s   v1.x.x
```

Congratulations.

You now have a local Kubernetes cluster.

---

# 10. Basic kubectl Commands

These are the commands you will use constantly.

---

## Get cluster info

```bash
kubectl cluster-info
```

---

## Get nodes

```bash
kubectl get nodes
```

---

## Get pods

```bash
kubectl get pods
```

---

## Get pods in all namespaces

```bash
kubectl get pods -A
```

---

## Get deployments

```bash
kubectl get deployments
```

---

## Get services

```bash
kubectl get svc
```

---

## Get namespaces

```bash
kubectl get namespaces
```

---

## Describe an object

```bash
kubectl describe pod pod-name
```

This is very important for debugging.

---

## View logs

```bash
kubectl logs pod-name
```

Follow logs:

```bash
kubectl logs -f pod-name
```

---

## Execute command inside pod

```bash
kubectl exec -it pod-name -- /bin/sh
```

---

# 11. Kubernetes API Basics

Every Kubernetes YAML usually has these fields:

```yaml
apiVersion:
kind:
metadata:
spec:
```

---

## apiVersion

Which Kubernetes API version you are using.

Examples:

```yaml
apiVersion: v1
apiVersion: apps/v1
```

---

## kind

What type of object you are creating.

Examples:

```yaml
kind: Pod
kind: Deployment
kind: Service
kind: Namespace
kind: ConfigMap
kind: Secret
```

---

## metadata

Information about the object.

Example:

```yaml
metadata:
  name: web-app
  namespace: dev
  labels:
    app: web-app
```

---

## spec

Desired state.

Example:

```yaml
spec:
  replicas: 2
```

---

# 12. Create a Namespace

Create a namespace called `dev`.

```bash
kubectl create namespace dev
```

Check namespaces:

```bash
kubectl get namespaces
```

You should see:

```text
dev
```

From now on, we will deploy into:

```text
namespace dev
```

---

# 13. Project Structure for Kubernetes

Inside your project folder, create a `k8s` folder.

Your project should look like this:

```text
my-k8s-cicd-project/
├── app/
│   ├── app.py
│   ├── requirements.txt
│   ├── Dockerfile
│   └── .dockerignore
└── k8s/
    ├── namespace.yaml
    ├── deployment.yaml
    └── service.yaml
```

If you are continuing from Phase 2, create:

```bash
cd docker-learning
mkdir k8s
cd k8s
```

Create files:

```bash
touch namespace.yaml deployment.yaml service.yaml
```

---

# 14. Namespace YAML

Create `namespace.yaml`:

```yaml
apiVersion: v1
kind: Namespace
metadata:
  name: dev
```

Apply it:

```bash
kubectl apply -f namespace.yaml
```

Check:

```bash
kubectl get namespaces
```

---

# 15. Deployment YAML

Now create the Deployment.

Create `deployment.yaml`:

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: web-app
  namespace: dev
  labels:
    app: web-app
spec:
  replicas: 2
  selector:
    matchLabels:
      app: web-app
  template:
    metadata:
      labels:
        app: web-app
    spec:
      containers:
        - name: web-app
          image: YOUR_USERNAME/myapp:1.0.0
          imagePullPolicy: IfNotPresent
          ports:
            - containerPort: 8080
          env:
            - name: APP_ENV
              value: dev
          resources:
            requests:
              memory: "128Mi"
              cpu: "100m"
            limits:
              memory: "256Mi"
              cpu: "300m"
          readinessProbe:
            httpGet:
              path: /
              port: 8080
            initialDelaySeconds: 5
            periodSeconds: 5
          livenessProbe:
            httpGet:
              path: /
              port: 8080
            initialDelaySeconds: 10
            periodSeconds: 10
```

Replace:

```text
YOUR_USERNAME/myapp:1.0.0
```

with your actual Docker Hub username.

Example:

```yaml
image: john/myapp:1.0.0
```

---

# 16. Understand the Deployment YAML

This is important.

---

## Metadata

```yaml
metadata:
  name: web-app
  namespace: dev
```

This creates the Deployment inside `dev` namespace.

---

## Replicas

```yaml
replicas: 2
```

This tells Kubernetes to run 2 pods.

---

## Selector

```yaml
selector:
  matchLabels:
    app: web-app
```

This Deployment manages pods with label:

```yaml
app: web-app
```

---

## Template

This is the pod template.

Every pod created by this Deployment will use this template.

---

## Container

```yaml
containers:
  - name: web-app
    image: YOUR_USERNAME/myapp:1.0.0
```

This tells Kubernetes which image to run.

---

## Ports

```yaml
ports:
  - containerPort: 8080
```

Your app listens on port 8080.

---

## Environment variable

```yaml
env:
  - name: APP_ENV
    value: dev
```

This sets:

```text
APP_ENV=dev
```

---

## Resources

```yaml
resources:
  requests:
    memory: "128Mi"
    cpu: "100m"
  limits:
    memory: "256Mi"
    cpu: "300m"
```

This prevents one app from consuming all cluster resources.

---

## Probes

```yaml
readinessProbe:
  httpGet:
    path: /
    port: 8080
```

Readiness probe checks if the pod is ready to receive traffic.

```yaml
livenessProbe:
  httpGet:
    path: /
    port: 8080
```

Liveness probe checks if the pod is alive.

If liveness probe fails, Kubernetes restarts the pod.

---

# 17. Service YAML

Now create the Service.

Create `service.yaml`:

```yaml
apiVersion: v1
kind: Service
metadata:
  name: web-app-service
  namespace: dev
  labels:
    app: web-app
spec:
  selector:
    app: web-app
  ports:
    - protocol: TCP
      port: 80
      targetPort: 8080
  type: ClusterIP
```

---

# 18. Understand the Service YAML

---

## Selector

```yaml
selector:
  app: web-app
```

This Service sends traffic to pods with label:

```yaml
app: web-app
```

---

## Ports

```yaml
port: 80
targetPort: 8080
```

This means:

```text
Service listens on port 80
Pod container listens on port 8080
```

So:

```text
Service port 80 -> Pod port 8080
```

---

## Type

```yaml
type: ClusterIP
```

This makes the Service available only inside the cluster.

For local testing, we will use:

```bash
kubectl port-forward
```

---

# 19. Apply Kubernetes Manifests

Run:

```bash
kubectl apply -f namespace.yaml
kubectl apply -f deployment.yaml
kubectl apply -f service.yaml
```

Or apply all files in the folder:

```bash
kubectl apply -f .
```

---

# 20. Verify Deployment

Check deployments:

```bash
kubectl get deployments -n dev
```

Expected:

```text
NAME      READY   UP-TO-DATE   AVAILABLE   AGE
web-app   2/2     2            2           30s
```

Check pods:

```bash
kubectl get pods -n dev
```

Expected:

```text
NAME                       READY   STATUS    RESTARTS   AGE
web-app-xxxxxxxxxx-aaaaa   1/1     Running   0          30s
web-app-xxxxxxxxxx-bbbbb   1/1     Running   0          30s
```

Check service:

```bash
kubectl get svc -n dev
```

Expected:

```text
NAME              TYPE        CLUSTER-IP      EXTERNAL-IP   PORT(S)   AGE
web-app-service   ClusterIP   10.96.x.x       <none>        80/TCP    30s
```

---

# 21. Access the App Locally

Use port forwarding:

```bash
kubectl port-forward svc/web-app-service 8080:80 -n dev
```

Now open browser:

```text
http://localhost:8080
```

You should see:

```text
Hello from Docker!
Hostname: ...
Environment: dev
```

This is a huge milestone.

You have deployed your own containerized app to Kubernetes.

---

# 22. What Just Happened?

The full flow was:

```text
Dockerfile
  ↓
Docker image
  ↓
Push image to registry
  ↓
Kubernetes Deployment pulls image
  ↓
Kubernetes creates pods
  ↓
Kubernetes Service routes traffic
  ↓
You access app using port-forward
```

---

# 23. If You Did Not Push Image to Registry

If you built the image locally but did not push it, you can load it into Kind.

Build image:

```bash
docker build -t myapp:1.0.0 ./app
```

Load image into Kind cluster:

```bash
kind load docker-image myapp:1.0.0 --name learn-k8s
```

Then in `deployment.yaml`, use:

```yaml
image: myapp:1.0.0
imagePullPolicy: IfNotPresent
```

Apply again:

```bash
kubectl apply -f deployment.yaml
```

This tells Kubernetes:

> Use the image already available inside the local cluster.

---

# 24. Debugging Kubernetes

Debugging is one of the most important Kubernetes skills.

---

## Check pods

```bash
kubectl get pods -n dev
```

---

## Check pod details

```bash
kubectl describe pod POD_NAME -n dev
```

Look at:

```text
Events
```

Events tell you why something failed.

---

## Check logs

```bash
kubectl logs POD_NAME -n dev
```

Follow logs:

```bash
kubectl logs -f POD_NAME -n dev
```

If pod has multiple containers:

```bash
kubectl logs POD_NAME -c web-app -n dev
```

---

## Enter pod shell

```bash
kubectl exec -it POD_NAME -n dev -- /bin/sh
```

Inside pod:

```bash
ls
pwd
env
curl localhost:8080
exit
```

---

## Check events in namespace

```bash
kubectl get events -n dev --sort-by=.metadata.creationTimestamp
```

---

# 25. Common Kubernetes Errors

---

## Error 1: `ImagePullBackOff`

Meaning:

Kubernetes cannot pull your image.

Possible causes:

- Wrong image name
- Wrong tag
- Private registry without credentials
- Image does not exist

Check:

```bash
kubectl describe pod POD_NAME -n dev
```

Fix:

Make sure image name is correct.

Example:

```yaml
image: YOUR_USERNAME/myapp:1.0.0
```

If using local Kind image:

```yaml
image: myapp:1.0.0
imagePullPolicy: IfNotPresent
```

---

## Error 2: `CrashLoopBackOff`

Meaning:

Your container keeps crashing.

Check logs:

```bash
kubectl logs POD_NAME -n dev
```

Common causes:

- App command is wrong
- Dependency missing
- App exits immediately
- App not listening correctly
- Missing environment variable

---

## Error 3: `Pending`

Meaning:

Pod cannot be scheduled.

Check:

```bash
kubectl describe pod POD_NAME -n dev
```

Common causes:

- Not enough CPU/memory
- Wrong resource requests
- Node issues

---

## Error 4: Service not reaching app

Check Service selector matches Pod labels.

Service:

```yaml
selector:
  app: web-app
```

Pod template:

```yaml
labels:
  app: web-app
```

They must match.

Check endpoints:

```bash
kubectl get endpoints -n dev
```

If endpoints are empty, selector is wrong or pods are not ready.

---

## Error 5: Wrong namespace

If you run:

```bash
kubectl get pods
```

and see nothing, maybe your app is in another namespace.

Use:

```bash
kubectl get pods -n dev
```

Or all namespaces:

```bash
kubectl get pods -A
```

---

# 26. Scaling Your App

Currently we have 2 replicas.

You can scale manually.

```bash
kubectl scale deployment web-app --replicas=4 -n dev
```

Check pods:

```bash
kubectl get pods -n dev
```

You should see 4 pods.

Scale back:

```bash
kubectl scale deployment web-app --replicas=2 -n dev
```

---

# 27. Self-Healing

This is one of the best Kubernetes features.

Delete one pod manually:

```bash
kubectl get pods -n dev
```

Copy one pod name.

Delete it:

```bash
kubectl delete pod POD_NAME -n dev
```

Now check pods again:

```bash
kubectl get pods -n dev
```

Kubernetes will automatically create a new pod.

This is self-healing.

---

# 28. Updating Your App

Suppose you update your app and build a new image:

```bash
docker build -t YOUR_USERNAME/myapp:1.1.0 ./app
docker push YOUR_USERNAME/myapp:1.1.0
```

Update Deployment YAML:

```yaml
image: YOUR_USERNAME/myapp:1.1.0
```

Apply:

```bash
kubectl apply -f deployment.yaml
```

Kubernetes performs a rolling update.

It updates pods gradually instead of stopping everything.

---

# 29. Rollout Status

Check rollout status:

```bash
kubectl rollout status deployment/web-app -n dev
```

Check rollout history:

```bash
kubectl rollout history deployment/web-app -n dev
```

If something breaks, rollback:

```bash
kubectl rollout undo deployment/web-app -n dev
```

---

# 30. ConfigMaps

Hardcoding environment variables in Deployment YAML is okay for learning, but in real projects we use ConfigMaps.

Create `configmap.yaml`:

```yaml
apiVersion: v1
kind: ConfigMap
metadata:
  name: web-app-config
  namespace: dev
data:
  APP_ENV: dev
  LOG_LEVEL: info
```

Apply:

```bash
kubectl apply -f configmap.yaml
```

Now update Deployment:

```yaml
envFrom:
  - configMapRef:
      name: web-app-config
```

Full container section example:

```yaml
containers:
  - name: web-app
    image: YOUR_USERNAME/myapp:1.0.0
    imagePullPolicy: IfNotPresent
    ports:
      - containerPort: 8080
    envFrom:
      - configMapRef:
          name: web-app-config
```

Apply:

```bash
kubectl apply -f deployment.yaml
```

---

# 31. Secrets

Secrets are for sensitive data.

Example:

```bash
kubectl create secret generic web-app-secret \
  --from-literal=DB_PASSWORD=supersecret \
  -n dev
```

Use in Deployment:

```yaml
envFrom:
  - secretRef:
      name: web-app-secret
```

Example:

```yaml
envFrom:
  - configMapRef:
      name: web-app-config
  - secretRef:
      name: web-app-secret
```

Important:

Secrets are not perfectly encrypted by default unless configured.

In production, use proper secret management.

---

# 32. Labels and Selectors Example

Check pod labels:

```bash
kubectl get pods -n dev --show-labels
```

Filter pods by label:

```bash
kubectl get pods -n dev -l app=web-app
```

This is how Service finds pods.

---

# 33. Delete Resources

Delete one resource:

```bash
kubectl delete -f service.yaml
kubectl delete -f deployment.yaml
```

Delete everything in folder:

```bash
kubectl delete -f .
```

Delete namespace:

```bash
kubectl delete namespace dev
```

This deletes everything inside the namespace.

---

# 34. Kubernetes Declarative vs Imperative

Imperative means you give direct commands.

Example:

```bash
kubectl create deployment web-app --image=nginx
```

Declarative means you provide desired state in YAML.

Example:

```yaml
kind: Deployment
metadata:
  name: web-app
```

Then:

```bash
kubectl apply -f deployment.yaml
```

For CI/CD and GitOps, declarative is the best approach.

---

# 35. How This Connects to CI/CD

In real CI/CD:

1. Developer pushes code to Git
2. CI pipeline builds Docker image
3. CI pipeline pushes image to registry
4. CD pipeline updates Kubernetes manifests
5. Kubernetes deploys new image

In the next phase, we will automate the build part using GitHub Actions.

---

# 36. Phase 3 Final Project

Your goal:

> Deploy your Phase 2 Docker app into Kubernetes using YAML manifests.

---

## Checklist

Complete these:

- [ ] Installed kubectl
- [ ] Installed Kind
- [ ] Created Kind cluster
- [ ] Verified cluster with `kubectl get nodes`
- [ ] Created namespace `dev`
- [ ] Created Deployment YAML
- [ ] Created Service YAML
- [ ] Applied manifests
- [ ] Checked pods
- [ ] Checked deployment
- [ ] Checked service
- [ ] Accessed app using `kubectl port-forward`
- [ ] Scaled deployment to 4 replicas
- [ ] Deleted one pod and watched Kubernetes recreate it
- [ ] Viewed logs
- [ ] Described pod for debugging

---

# 37. Expected Result

At the end of Phase 3, you should have:

```text
Local Kubernetes cluster
  ↓
Namespace dev
  ↓
Deployment web-app
  ↓
Pods running
  ↓
Service web-app-service
  ↓
App accessible on localhost:8080
```

You should be comfortable with:

```bash
kubectl apply
kubectl get
kubectl describe
kubectl logs
kubectl exec
kubectl port-forward
kubectl scale
kubectl rollout status
```

---

# 38. Phase 3 Summary

You learned:

- What Kubernetes is
- Why Kubernetes is needed after Docker
- Kubernetes architecture
- Pods
- Deployments
- ReplicaSets
- Services
- Namespaces
- Labels
- Selectors
- ConfigMaps
- Secrets
- Debugging
- Scaling
- Self-healing
- Rolling updates
- Declarative deployment using YAML

---

# 39. What Comes Next?

In Phase 4, we will start CI/CD.

You will learn:

- What is CI?
- What is CD?
- How GitHub Actions works
- How to build Docker image automatically
- How to push image to registry automatically
- How to update Kubernetes manifests automatically

This is where your manual process becomes automated.

---

When you are ready, reply:

```text
Start Phase 4
```

and I will give you **Phase 4: CI/CD with GitHub Actions in full detail**.