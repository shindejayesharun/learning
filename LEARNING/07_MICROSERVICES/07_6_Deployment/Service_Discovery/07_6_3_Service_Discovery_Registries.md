# Microservices: Service Discovery & Registration

Client-side vs Server-side Service Discovery, Kubernetes CoreDNS resolution, and HashiCorp Consul Service Registry.

---

## 1. Client-Side vs Server-Side Service Discovery

```
Client-Side Service Discovery:
Client App ──► Query Service Registry (Consul) ──► Get Pod IPs ──► Direct RPC Call

Server-Side Service Discovery (Kubernetes Default):
Client App ──► Virtual Service IP (ClusterIP) ──► Kube-Proxy / Envoy ──► Pod Target
```

---

## 2. Kubernetes Native CoreDNS Resolution

In Kubernetes, services are automatically assigned internal DNS names:

```
<service-name>.<namespace>.svc.cluster.local
```

Example: `order-service.production.svc.cluster.local:80`
