# 01 — What Kubernetes is and how a cluster thinks

## Learning objectives

By the end of this lesson, you should be able to:

- Explain what Kubernetes does and what it does not do.
- Name the main control-plane and worker-node components.
- Describe the path from a YAML manifest to a running container.
- Explain desired state, observed state, and reconciliation.
- Describe the difference between a container, a Pod, and a Deployment.

## 1. Start with the problem

An application may consist of multiple containerized processes. In a real environment, machines fail, processes crash, traffic changes, and application versions need to be updated. Starting a container is easy; continuously keeping the intended number of copies running, routing traffic to healthy copies, and coordinating changes across machines is harder.

Kubernetes is a platform for declaring and coordinating containerized workloads. You describe the outcome you want, and Kubernetes controllers continually compare that desired outcome with the current cluster state and take actions to reduce the difference.

Kubernetes does **not** automatically make application code correct, secure, observable, or highly available. It supplies APIs and control loops; people still design resource limits, permissions, backups, rollout strategy, networking, and recovery.

## 2. The cluster mental model

A **cluster** is a collection of machines (physical or virtual) managed through a Kubernetes API.

- The **control plane** exposes the API and makes decisions about the cluster.
- **Worker nodes** provide compute where Pods run.
- The **API server** is the front door for Kubernetes API requests.
- **etcd** stores the cluster's API data in a self-managed control plane.
- The **scheduler** assigns unscheduled Pods to nodes that satisfy their requirements.
- **Controllers** watch API objects and work to make actual state match desired state.
- The **kubelet** on each node makes sure the Pods assigned to that node are running through the configured container runtime.
- The **container runtime** starts and manages containers.
- **kubectl** is a client that sends requests to the API server; it is not the cluster itself.

The exact components you operate depend on the cluster type. A managed Kubernetes service may operate some or all control-plane components for you, but you remain responsible for the workload configuration and many operational decisions.

## 3. Desired state and reconciliation

Suppose you declare: "I want three copies of this web application." That declaration becomes an API object. A controller notices the object and compares the requested replica count with the number it observes. If only two are running, it creates another. If one is deleted, it replaces it. This repeated process is a **reconciliation loop**.

Important consequences:

- Kubernetes is not a one-time script runner. Controllers keep observing and acting.
- You normally change the desired state, then let controllers converge toward it.
- A successful API request does not guarantee the application is ready. Creation, scheduling, image pulls, startup, and health checks happen afterward.
- Controllers can only act on information and capabilities available to the cluster. They cannot fix an invalid image or an application that never becomes healthy.

## 4. Container, Pod, Deployment

These are different layers:

| Thing | What it means | Typical use |
|---|---|---|
| Container | A running process packaged with its filesystem and dependencies | Run one application process |
| Pod | Kubernetes' smallest schedulable unit; one or more tightly coupled containers share network identity and can share volumes | Run a single app container, or a small set of containers that must live together |
| Deployment | A higher-level controller that manages ReplicaSets and keeps a desired number of interchangeable Pods running | Run and update stateless application replicas |

A Pod is relatively temporary. When a Pod is replaced, its new instance can have a different IP and be placed on a different node. For most long-running stateless applications, create a **Deployment** and let it manage Pods instead of creating a bare Pod directly.

## 5. Declarative configuration and YAML

A Kubernetes manifest is a document describing an API object. A common shape is:

```yaml
apiVersion: v1
kind: Pod
metadata:
  name: hello
  labels:
    app: hello
spec:
  containers:
    - name: web
      image: nginx:1.27
```

- `apiVersion` identifies the API version for the object kind.
- `kind` says what kind of object this is.
- `metadata` gives it identity and labels/annotations.
- `spec` describes the desired configuration. The schema depends on the kind.

Kubernetes also records status for many objects. In practice, `spec` is mainly the requested configuration and `status` is the system's report about what it observes. Do not treat YAML as arbitrary text: the API validates it against schemas and admission rules.

`kubectl apply -f file.yaml` asks the API server to create or update the object described by the file. It does not directly start a process on a machine. The controllers and node agents react to the API object afterward.

## 6. Labels and selectors preview

Labels are key-value metadata used to organize objects and let other objects select groups of them. A Deployment commonly creates Pods with labels, and a Service later selects Pods using matching labels. The relationship is based on labels/selectors, not on a hard-coded Pod IP.

For example, `app: hello` can label all copies of a workload. Labels are not unique IDs; many objects can share a label.

## 7. First lab: inspect a Pod

### Safety check

Only do this after you have a **disposable local learning cluster**. First inspect the active context:

```sh
kubectl config current-context
kubectl cluster-info
```

If the context is not your local learning cluster, stop here. Do not apply the lab manifest to a shared or production cluster.

### Inspect the manifest

The starter manifest is already saved as `labs/01-hello-pod.yaml`. Read it and identify the API version, object kind, name, label, container image, and declared port before applying it:

```yaml
apiVersion: v1
kind: Pod
metadata:
  name: hello-pod
  labels:
    app: hello
spec:
  containers:
    - name: web
      image: nginx:1.27
      ports:
        - name: http
          containerPort: 80
```

### Apply and observe

Run each command and explain the result in your notes:

```sh
kubectl apply -f labs/01-hello-pod.yaml
kubectl get pods
kubectl get pod hello-pod -o wide
kubectl describe pod hello-pod
kubectl get pod hello-pod -o yaml
kubectl logs hello-pod
```

The Pod may take time to move through states while the image is downloaded and the container starts. `kubectl get` gives a compact view; `describe` adds events and details; `-o yaml` shows the object's configuration and reported status; `logs` shows the container's standard output/error.

### Test an intentional failure

Change the image to a tag that does not exist, apply the change, and inspect the Pod's events. Record the visible status and the event that explains why startup failed. Then restore the valid image and apply again.

Use this exercise only on the lab Pod. It illustrates that Kubernetes can retry pulling an image but cannot invent a missing image. Inspect:

```sh
kubectl describe pod hello-pod
kubectl get events --sort-by=.metadata.creationTimestamp
```

### Clean up

```sh
kubectl delete -f labs/01-hello-pod.yaml
```

Confirm it is gone with `kubectl get pods`.

## 8. Reflection questions

Write short answers in your own words:

1. What is the difference between asking the API server to accept a Pod and having a ready application?
2. Which component decides what node should run an unscheduled Pod?
3. Which component on a node makes sure assigned Pods are running?
4. If a bare Pod is deleted, what does Kubernetes do? What would a Deployment add?
5. Why should a Service select Pods by labels instead of storing their IP addresses?
6. Name one responsibility Kubernetes does not automatically solve for your application.

## 9. Troubleshooting habit

For a workload that is not working, begin with evidence:

1. `kubectl get` — what state is reported?
2. `kubectl describe` — what conditions and events explain the state?
3. `kubectl logs` — what did the process report?
4. Inspect the manifest and the active context/namespace.
5. Form one hypothesis, change one thing, then observe again.

Avoid guessing from a status word alone. For example, `Pending` can have several causes; the events and Pod details help distinguish them.

## 10. Production lens

This first Pod is intentionally incomplete for production. A real application should usually be managed by a Deployment, use an intentional image version and trusted image source, define resource requests/limits, expose health through appropriate probes, run with appropriate permissions, and be observed. If it serves traffic, it needs a stable Service endpoint and a deployment/rollback plan. Persisted data requires a deliberate storage and backup design.

These are not all prerequisites for starting a toy Pod. They are design decisions to learn in later lessons.

## Completion checklist

- [ ] I can draw the control plane, worker node, Pod, and container relationships.
- [ ] I can describe desired state and reconciliation without reading this lesson.
- [ ] I applied, inspected, broke, repaired, and deleted the lab Pod.
- [ ] I recorded answers to the reflection questions.
- [ ] I know which cluster context is safe for future labs.

## Official references

- [Kubernetes overview](https://kubernetes.io/docs/concepts/overview/)
- [Kubernetes components](https://kubernetes.io/docs/concepts/overview/components/)
- [Cluster architecture](https://kubernetes.io/docs/concepts/architecture/)
- [Pods](https://kubernetes.io/docs/concepts/workloads/pods/)
- [Deployments](https://kubernetes.io/docs/concepts/workloads/controllers/deployment/)
- [kubectl tools](https://kubernetes.io/docs/tasks/tools/)
