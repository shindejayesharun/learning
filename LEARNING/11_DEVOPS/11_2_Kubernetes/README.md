# Kubernetes: Zero to Production

This folder is a guided course for learning Kubernetes from first principles and building up to operating production workloads. Each topic follows the same loop:

1. **Theory** — what the thing is, why it exists, and how it fits into Kubernetes.
2. **Implementation** — write manifests and run commands against a disposable learning cluster.
3. **Observation** — inspect what Kubernetes created and how it behaves.
4. **Troubleshooting** — deliberately break something, diagnose it, and repair it.
5. **Production practice** — understand the security, reliability, and operational choices.

## Course map

| Stage | Topics | Outcome |
|---|---|---|
| 0. Foundations | Containers, cluster mental model, declarative APIs, `kubectl` | Explain what Kubernetes does and safely use a learning cluster |
| 1. Core workloads | Pods, ReplicaSets, Deployments, rollouts, Jobs, CronJobs | Deploy, scale, update, and recover applications |
| 2. Networking | Services, DNS, Ingress/Gateway concepts, NetworkPolicy | Connect workloads and expose an app safely |
| 3. Configuration and storage | ConfigMaps, Secrets, volumes, PV/PVC, StorageClasses | Separate config from images and persist data appropriately |
| 4. Scheduling and resources | requests/limits, probes, affinity, taints/tolerations, autoscaling | Place workloads and keep them healthy under load |
| 5. Security | identities, ServiceAccounts, RBAC, Pod Security, image and secret safety | Apply least privilege to users and workloads |
| 6. Operations | observability, events/logs, troubleshooting, upgrades, backup/restore | Diagnose and maintain a cluster and its applications |
| 7. Delivery and platform | Helm, Kustomize, CI/CD, GitOps, policy, admission | Ship repeatable, reviewable changes |
| 8. Production design | availability, capacity, disaster recovery, cost, managed vs self-managed | Make and defend production architecture choices |
| 9. Capstone | deploy a small service with security, persistence, rollout, monitoring, and recovery | Demonstrate production-minded Kubernetes skills |

## How to use these notes

- Read a lesson's theory section before running its lab.
- Type the commands yourself; do not only copy and paste them.
- Keep the lab cluster disposable. Never use a work or production cluster for experiments.
- After each lab, answer the review questions in your own words and update the progress tracker.
- Save your own manifests and observations under `labs/` as the course grows.

## Lessons

- [00 — Learning plan and setup checklist](00-learning-plan.md)
- [01 — What Kubernetes is and how a cluster thinks](01-foundations.md)

## Progress

- [ ] Choose and prepare a local learning cluster
- [ ] Lesson 01: explain the control loop and cluster parts
- [ ] Deploy and inspect a first Pod
- [ ] Continue through the course map, adding one lesson and lab at a time

## Reference docs

- [Kubernetes concepts](https://kubernetes.io/docs/concepts/)
- [Kubernetes overview](https://kubernetes.io/docs/concepts/overview/)
- [Cluster architecture](https://kubernetes.io/docs/concepts/architecture/)
- [Production environment considerations](https://kubernetes.io/docs/setup/production-environment/)
- [Install tools](https://kubernetes.io/docs/tasks/tools/)

The official documentation is the source of truth for version-specific commands and supported APIs. Check the docs for the version of your learning cluster when a lesson calls out a version-sensitive feature.
