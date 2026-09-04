# 07_7_Python_Microservices - Master Book Index & Roadmap

---

## Part I: Framework Selection & Application Design (FastAPI_Microservices & Django_Microservices)

### 1. Building Microservices with FastAPI
- Why FastAPI is Ideal for Microservices (Async Native, Pydantic Type Safety, OpenAPI Specs, Low Latency)
- Microservice Layering Architecture: Routers -> Services -> Repositories -> Models
- Dependency Injection for Service Decoupling & Testability
- Integrating gRPC Services & Async Database Connections in FastAPI

### 2. Microservices with Django / Django REST Framework
- When to Use Django for Microservices (Rich Domain Logic, Complex Admin Requirements)
- Lightweight Django Microservice Blueprints (Disabling Unnecessary Middleware/Apps)
- Decoupling Django Models across Microservice Databases
- Event-Driven Django with Celery, Channels & Redis

---

## Part II: Codebase Management & Shared Code (Monorepo_vs_Polyrepo & Shared_Libraries)

### 3. Repository Strategies: Monorepo vs Polyrepo
- **Polyrepo (Multi-Repo)**
  - Service Autonomy, Independent CI/CD Pipelines, Isolated Access Controls
  - Trade-offs: Dependency Hell, Code Duplication, Cross-repo Refactoring Difficulty
- **Monorepo (Single Repo)**
  - Atomic Commits across Services, Shared Code Reusability, Unified Tooling
  - Build Tools: Pants, Bazel, Nx, uv workspaces
  - CI/CD Optimization: Affected-based Building & Parallel Testing

### 4. Shared Libraries & Internal Package Management
- Identifying Candidates for Shared Code vs Duplication (DTOs, Proto files, Auth Helpers, Logging Utilities)
- Creating Private Python Packages (`pip`, Private PyPI / Artifact Registry, Git Submodules)
- Versioning Shared Libraries (Semantic Versioning - SemVer) & Breaking Change Avoidance
- Building Contract Testing Pipelines with Pact / Postman
