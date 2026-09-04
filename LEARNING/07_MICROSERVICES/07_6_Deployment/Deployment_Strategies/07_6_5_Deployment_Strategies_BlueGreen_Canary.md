# Microservices: Deployment Strategies (Blue-Green, Canary & GitOps)

Comparing Rolling Updates, Blue-Green deployments, Canary progressive rollouts, and GitOps with ArgoCD.

---

## 1. Deployment Strategies Matrix

```
   Blue-Green Deployment:
   Router ────► [ Blue Environment (v1.0 - Live) ]
            X   [ Green Environment (v2.0 - Staging) ]  (Switch Router to Green)

   Canary Deployment:
   Router ──┬─► 90% Traffic ──► [ v1.0 Production Pods ]
            └─► 10% Traffic ──► [ v2.0 Canary Pods ]  (Gradually shift 10% -> 50% -> 100%)
```

---

## 2. GitOps Continuous Delivery with ArgoCD

GitOps uses Git repositories as the **Single Source of Truth** for infrastructure and application manifests. ArgoCD monitors the Git repo and automatically synchronizes cluster state.

```yaml
# ArgoCD Application Manifest
apiVersion: argoproj.io/v1alpha1
kind: Application
metadata:
  name: order-service-app
  namespace: argocd
spec:
  project: default
  source:
    repoURL: 'https://github.com/myorg/k8s-manifests.git'
    targetRevision: HEAD
    path: production/order-service
  destination:
    server: 'https://kubernetes.default.svc'
    namespace: production
  syncPolicy:
    automated:
      prune: true
      selfHeal: true
```
