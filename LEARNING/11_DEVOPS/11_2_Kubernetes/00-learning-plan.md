# 00 — Learning plan and setup checklist

## Goal

Build a working mental model of Kubernetes, then practice the same decisions an application and platform team make in production. The target is not memorizing every `kubectl` flag. The target is being able to explain the system, deploy safely, observe it, debug failures, and make sound tradeoffs.

## Learning loop

For every lesson, follow this sequence:

1. **Predict:** Before applying a manifest, write down what you expect to happen.
2. **Learn:** Read the theory and draw the object relationships in your notes.
3. **Build:** Create the smallest working example.
4. **Inspect:** Use `kubectl get`, `describe`, `logs`, `events`, and YAML output to compare reality with your prediction.
5. **Break and repair:** Cause one safe failure and use evidence to diagnose it.
6. **Explain:** Summarize the behavior without relying on the command history.
7. **Production lens:** Ask what changes when this runs for customers, with multiple users and real data.

## Course sequence

### Stage 0 — Foundations

- Containers and images (review Docker/container basics if needed)
- What Kubernetes orchestrates and what it does not do for you
- Cluster, control plane, nodes, API objects, reconciliation loops
- `kubectl`, contexts, namespaces, YAML, labels, selectors

### Stage 1 — Workloads

- Pod lifecycle and why Pods are usually not created directly
- ReplicaSets and Deployments
- Declarative apply, rollout history, rollout undo, scaling
- Jobs and CronJobs for finite work
- StatefulSets and DaemonSets, including when not to choose them

### Stage 2 — Networking

- Pod networking model and why Pod IPs are not stable identities
- Services: ClusterIP, NodePort, LoadBalancer, headless
- Cluster DNS and service discovery
- Ingress and Gateway API concepts; controller responsibilities
- NetworkPolicy and the need for a compatible network plugin

### Stage 3 — Configuration and storage

- ConfigMaps and Secrets, update behavior, and limitations of base64 encoding
- Environment variables vs mounted configuration
- Volumes, PersistentVolumes, PersistentVolumeClaims, StorageClasses
- Stateful workloads, backup, restore, and data lifecycle

### Stage 4 — Scheduling, health, and scale

- Requests, limits, QoS, throttling, and eviction
- Readiness, liveness, and startup probes
- Scheduling constraints, affinity, taints, tolerations, topology spread
- Horizontal Pod Autoscaler and Cluster Autoscaler concepts
- Disruption budgets and graceful shutdown

### Stage 5 — Security

- Authentication, authorization, admission, and audit concepts
- RBAC and least privilege for people and ServiceAccounts
- Pod Security Standards and security contexts
- Image provenance, vulnerability scanning, and registry access
- Secret management, encryption at rest, and external secret systems
- Network boundaries and supply-chain controls

### Stage 6 — Operations

- Events, logs, metrics, traces, and useful health signals
- A repeatable troubleshooting flow for Pending, CrashLoopBackOff, ImagePullBackOff, and networking issues
- Node and control-plane health
- Version upgrades, maintenance, capacity, and change management
- etcd backup/restore concepts for self-managed control planes; managed control-plane responsibilities

### Stage 7 — Delivery and platform engineering

- Helm and Kustomize: packaging and environment overlays
- CI/CD and immutable image promotion
- GitOps reconciliation and drift management
- Policy-as-code, admission controls, and platform guardrails
- Multi-tenancy, namespaces, quotas, and developer self-service

### Stage 8 — Production design and capstone

- Requirements: availability, recovery objectives, latency, security, compliance, cost
- Managed Kubernetes vs self-managed control plane and nodes
- Multi-zone design, capacity planning, backups, restore drills, and incident response
- Capstone: deploy a small web service with configuration, secret handling, health checks, resource budgets, persistent data only if justified, RBAC, network boundaries, rollout, observability, and a recovery exercise

## Lab safety rules

- Use a local, disposable cluster for early exercises. Confirm your current context before changing anything: `kubectl config current-context`.
- Do not paste credentials, tokens, kubeconfig contents, or real Secret values into notes or chat.
- Avoid cluster-wide and destructive commands unless a lesson explains the scope and you have verified the context.
- Prefer namespaced examples. Learn what namespace a command targets before applying it.
- A local cluster is for learning. It does not demonstrate high availability, cloud load balancing, production security, or production capacity.

## Setup checklist

We will choose a local cluster based on your computer and existing tools. Typical prerequisites are:

- A terminal where you can run shell commands.
- `kubectl`, the Kubernetes command-line client.
- A local cluster runtime such as kind, Minikube, or another suitable option.
- A container runtime if required by the selected option.
- Enough free CPU, memory, and disk for a small local cluster.

Installation steps differ by Windows/macOS/Linux and by whether virtualization or Docker is already configured. Before installing anything, identify your OS environment and available runtime. See the official [Kubernetes tools page](https://kubernetes.io/docs/tasks/tools/) and follow the chosen cluster tool's current installation guide. Keep the client and cluster versions compatible; Kubernetes documents a supported `kubectl` version skew.

## Progress tracker

- [ ] Foundations: containers, cluster, API, reconciliation
- [ ] `kubectl`, contexts, namespaces, YAML
- [ ] Pods, Deployments, and rollouts
- [ ] Jobs and CronJobs
- [ ] Services and DNS
- [ ] Configuration and Secrets
- [ ] Persistent storage
- [ ] Probes, resources, scheduling, autoscaling
- [ ] Security and RBAC
- [ ] Observability and troubleshooting
- [ ] Packaging and delivery
- [ ] Production architecture and operations
- [ ] Capstone deployed and recovery exercise completed

## Readiness standard

For each subject, consider it learned when you can:

- Explain the purpose and limitations in plain language.
- Write a small manifest without copying a complete solution.
- Inspect the resulting objects and explain their status.
- Diagnose at least one intentionally introduced failure.
- State at least one production risk and how you would reduce it.
