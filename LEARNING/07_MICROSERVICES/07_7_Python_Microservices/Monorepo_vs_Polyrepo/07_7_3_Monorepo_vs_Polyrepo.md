# Python Microservices: Monorepo vs Polyrepo Repository Strategies

Comparing Monorepo (Single Repo) vs Polyrepo (Multiple Repos), tooling (`uv` workspaces, Pants, Nx), and CI/CD strategies.

---

## 1. Monorepo vs Polyrepo Trade-off Matrix

| Metric | Monorepo (Single Repo) | Polyrepo (Multi-Repo) |
| :--- | :--- | :--- |
| **Code Visibility** | Full cross-service visibility & atomic commits | Siloed per team, restricted access control |
| **Refactoring** | Easy cross-service refactoring in single PR | Complex breaking-change management across repos |
| **Tooling Needs** | Requires smart incremental build tools (uv workspaces, Pants, Nx) | Standard CI/CD per repository |
| **CI/CD Build Time** | Fast if using `affected` change detection; slow if naive | Independent per repository |

---

## 2. Python Workspaces with `uv` (Monorepo Layout)

```
my_enterprise_monorepo/
├── pyproject.toml               # Root uv workspace manifest
├── libs/
│   ├── common_schemas/          # Shared Pydantic DTOs
│   └── logger_utils/            # Shared Logging Helper
└── services/
    ├── user_service/            # FastAPI User Microservice
    └── order_service/           # FastAPI Order Microservice
```

### Root `pyproject.toml`
```toml
[tool.uv.workspace]
members = ["libs/*", "services/*"]
```
