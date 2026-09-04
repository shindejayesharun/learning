# Microservices: API Gateway Pattern

The API Gateway pattern, routing, SSL termination, rate limiting, authentication offloading, and gateway solutions (Kong, Traefik, Envoy).

---

## 1. API Gateway Responsibilities

```
                                External Clients
                                       │
                                       ▼
                       ┌───────────────────────────────┐
                       │          API Gateway          │
                       │ - SSL/TLS Termination         │
                       │ - Authentication Verification │
                       │ - Rate Limiting & Throttling  │
                       │ - Request Routing & Headers   │
                       └───────────────┬───────────────┘
                                       │
           ┌───────────────────────────┼───────────────────────────┐
           ▼                           ▼                           ▼
┌─────────────────────┐     ┌─────────────────────┐     ┌─────────────────────┐
│  User Microservice  │     │ Order Microservice  │     │ Billing Microservice│
└─────────────────────┘     └─────────────────────┘     └─────────────────────┘
```

---

## 2. API Gateway Comparison

- **Kong**: High performance Nginx + Lua gateway with rich plugin ecosystem (OAuth2, Rate Limiting, Logging).
- **Traefik**: Cloud-native edge router designed for Docker and Kubernetes dynamic discovery.
- **Envoy**: High performance C++ proxy widely used as API Gateway & Service Mesh sidecar.

---

## 3. Example Traefik Routing Configuration (`traefik.yml`)

```yaml
http:
  routers:
    user-service-router:
      rule: "Host(`api.myapp.com`) && PathPrefix(`/api/v1/users`)"
      service: user-service
      middlewares:
        - rate-limit-middleware
        - auth-middleware

  services:
    user-service:
      loadBalancer:
        servers:
          - url: "http://user-service-internal:8000"
```
