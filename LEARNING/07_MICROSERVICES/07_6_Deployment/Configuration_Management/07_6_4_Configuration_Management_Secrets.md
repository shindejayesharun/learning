# Microservices: Centralized Configuration & Secrets Management

Externalized configurations (12-Factor App), Kubernetes ConfigMaps & Secrets, HashiCorp Vault, and Sealed Secrets.

---

## 1. 12-Factor Config Separation Principle

Never store credentials or configuration parameters inside container images or source code. Store configuration in environment variables or externalized secret stores.

---

## 2. Kubernetes ConfigMap & Secret Injection

```yaml
apiVersion: v1
kind: ConfigMap
metadata:
  name: order-service-config
data:
  LOG_LEVEL: "INFO"
  ENABLE_FEATURE_X: "true"
---
apiVersion: v1
kind: Secret
metadata:
  name: order-service-secrets
type: Opaque
stringData:
  DATABASE_URL: "postgresql://appuser:supersecretpass@db.internal:5432/orderdb"
```

### Injecting into Pod Deployment
```yaml
envFrom:
  - configMapRef:
      name: order-service-config
  - secretRef:
      name: order-service-secrets
```
