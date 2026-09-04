# Python Microservices: Shared Libraries & Contract Testing

Managing internal Python packages, private PyPI repositories, avoiding shared code coupling, and Contract Testing with Pact.

---

## 1. What Code Should Be Shared?

- **Share (Ok)**: Infrastructure utilities, logging formatters, custom middleware, security token validators, Protobuf schemas.
- **Do NOT Share (Avoid!)**: Domain models, business logic services, database entities (causes tight coupling across microservice release cycles).

---

## 2. Publishing Internal Private Python Packages

```bash
# Build wheel package
python -m build

# Publish to Private PyPI / AWS CodeArtifact / GCP Artifact Registry
twine upload --repository-url https://artifact.internal/pypi/private-repo/ dist/*
```

---

## 3. Consumer-Driven Contract Testing (Pact)

Contract testing verifies that Provider (Server) APIs satisfy the expectations of Consumer (Client) applications without requiring live end-to-end environment setups.

```python
# Contract definition using pact-python
from pact import Consumer, Provider

pact = Consumer('OrderService').has_pact_with(Provider('UserService'))
pact.given(
    'User 101 exists'
).upon_receiving(
    'a request for user 101'
).with_request(
    'get', '/api/v1/users/101'
).will_respond_with(200, body={'user_id': 101, 'username': 'alice'})
```
