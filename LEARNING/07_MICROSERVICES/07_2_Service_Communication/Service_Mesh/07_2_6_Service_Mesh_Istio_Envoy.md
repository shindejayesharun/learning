# Microservices: Service Mesh (Istio & Envoy Proxy)

Control plane vs Data plane, Envoy sidecar proxies, automatic mTLS security, traffic routing (Canary/Header-based), and telemetry ingestion.

---

## 1. Service Mesh Architecture (Istio)

```
                            Control Plane (istiod)
           ┌──────────────────────────────────────────────────────┐
           │ - Config Distribution  - Certificate Authority (CA)  │
           │ - Service Discovery    - Telemetry Aggregation       │
           └──────────────────────────┬───────────────────────────┘
                                      │ Push Configurations
           ┌──────────────────────────┴──────────────────────────┐
           ▼                                                     ▼
┌──────────────────────────────┐              ┌──────────────────────────────┐
│ Pod A (User Service)         │              │ Pod B (Order Service)        │
│ ┌──────────────┐             │              │ ┌──────────────┐             │
│ │ App Container│             │              │ │ App Container│             │
│ └──────┬───────┘             │              │ └──────▲───────┘             │
│        ▼ Local Loopback      │              │        │ Local Loopback      │
│ ┌──────────────┐             │   mTLS RPC   │ ┌──────┴───────┐             │
│ │ Envoy Proxy  │ ────────────┼──────────────┼─►│ Envoy Proxy  │             │
│ │ (Sidecar)    │             │              │ │ (Sidecar)    │             │
│ └──────────────┘             │              │ └──────────────┘             │
└──────────────────────────────┘              └──────────────────────────────┘
```

---

## 2. Istio Traffic Shifting Manifest (Canary Rollout)

```yaml
apiVersion: networking.istio.io/v1alpha3
kind: VirtualService
metadata:
  name: order-service-routing
spec:
  hosts:
    - order-service
  http:
    - route:
        - destination:
            host: order-service
            subset: v1
          weight: 90
        - destination:
            host: order-service
            subset: v2
          weight: 10
```
