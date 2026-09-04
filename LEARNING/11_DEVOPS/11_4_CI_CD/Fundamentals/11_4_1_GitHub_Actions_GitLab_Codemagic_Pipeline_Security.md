# CI/CD Pipelines: GitHub Actions, GitLab CI, Codemagic & Security Scanning

---

## 1. Production CI/CD Pipeline Architecture

```
+-----------------------------------------------------------------------------------+
| Continuous Integration (CI) Trigger: Git Push / PR                                |
+-----------------------------------------------------------------------------------+
|  1. Code Lint & Format Verification (Flake8 / Black / ESLint)                      |
|  2. Static Application Security Testing (SAST - Semgrep / SonarQube)              |
|  3. Automated Unit & Integration Tests (pytest / Jest)                             |
|  4. Container Vulnerability Scan (Trivy)                                          |
|  5. Build & Push Docker Image to Registry (ECR / Artifact Registry)               |
+-----------------------------------------------------------------------------------+
                                         |
                                         v (Main Branch Merge)
+-----------------------------------------------------------------------------------+
| Continuous Delivery / Deployment (CD) Stage                                       |
+-----------------------------------------------------------------------------------+
|  6. Deploy to Staging Cluster (Kubernetes / Cloud Run)                            |
|  7. Run End-to-End Integration Tests                                              |
|  8. Deploy to Production via Rolling Update / Canary Strategy                     |
+-----------------------------------------------------------------------------------+
```

---

## 2. Production GitHub Actions Workflow (`.github/workflows/ci-cd.yml`)

```yaml
name: Production Microservice CI/CD Pipeline

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  lint-and-test:
    name: Lint, Test & Security Audit
    runs-on: ubuntu-latest
    steps:
      - name: Checkout Code
        uses: actions/checkout@v4

      - name: Set up Python
        uses: actions/setup-python@v5
        with:
          python-version: '3.11'
          cache: 'pip'

      - name: Install Dependencies
        run: |
          python -m pip install --upgrade pip
          pip install flake8 pytest pytest-cov trivy

      - name: Run Linter
        run: flake8 . --max-line-length=120

      - name: Run Unit Tests with Coverage
        run: pytest --cov=app --cov-report=xml

      - name: Run Trivy Vulnerability Scanner on Filesystem
        uses: aquasecurity/trivy-action@master
        with:
          scan-type: 'fs'
          ignore-unfixed: true
          severity: 'CRITICAL,HIGH'

  build-and-deploy:
    name: Build Docker Image & Deploy to EKS
    needs: lint-and-test
    if: github.ref == 'refs/heads/main' && github.event_name == 'push'
    runs-on: ubuntu-latest
    steps:
      - name: Checkout Code
        uses: actions/checkout@v4

      - name: Configure AWS Credentials (OIDC - Keyless Auth)
        uses: aws-actions/configure-aws-credentials@v4
        with:
          role-to-assume: arn:aws:iam::123456789012:role/GitHubActionsECRRole
          aws-region: us-east-1

      - name: Log in to Amazon ECR
        id: login-ecr
        uses: aws-actions/amazon-ecr-login@v2

      - name: Build, Tag, and Push Image to ECR
        env:
          ECR_REGISTRY: ${{ steps.login-ecr.outputs.registry }}
          ECR_REPOSITORY: payment-api
          IMAGE_TAG: ${{ github.sha }}
        run: |
          docker build -t $ECR_REGISTRY/$ECR_REPOSITORY:$IMAGE_TAG .
          docker tag $ECR_REGISTRY/$ECR_REPOSITORY:$IMAGE_TAG $ECR_REGISTRY/$ECR_REPOSITORY:latest
          docker push $ECR_REGISTRY/$ECR_REPOSITORY:$IMAGE_TAG
          docker push $ECR_REGISTRY/$ECR_REPOSITORY:latest

      - name: Update Kubernetes Deployment (Kubeconfig & Helm)
        run: |
          aws eks update-kubeconfig --name prod-eks-cluster --region us-east-1
          helm upgrade --install payment-api ./helm-chart \
            --namespace production \
            --set image.tag=${{ github.sha }}
```

---

## 3. Codemagic Configuration for Flutter CI/CD (`codemagic.yaml`)

```yaml
workflows:
  flutter-android-ios-build:
    name: Flutter Mobile CI/CD
    instance_type: mac_mini_m1
    environment:
      flutter: stable
      xcode: latest
      cocoapods: default
    scripts:
      - name: Get Flutter Packages
        script: flutter pub get

      - name: Run Flutter Analyzer & Tests
        script: |
          flutter analyze
          flutter test --coverage

      - name: Build Android Release Bundle (AAB)
        script: flutter build appbundle --release

      - name: Build iOS IPA
        script: flutter build ipa --release --export-options-plist=/Users/builder/export_options.plist
    artifacts:
      - build/app/outputs/bundle/release/*.aab
      - build/ios/ipa/*.ipa
```
