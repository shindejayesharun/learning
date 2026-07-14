 Here are the detailed interview questions for **Category 7: DevOps, CI/CD & Cloud**:

---

## 1. Google Cloud Platform (GCP)

1. What's the difference between GKE Autopilot and GKE Standard? When did you choose each for your projects?
2. How does Cloud Run work? Cold starts, concurrency, request timeout limits — how do you optimize?
3. Explain GCP's Pub/Sub architecture. Push subscriptions vs pull subscriptions — when to use each?
4. How do you configure IAM service accounts in GCP? Principle of least privilege, workload identity?
5. What's Cloud Storage? Storage classes (Standard, Nearline, Coldline, Archive) — how do you choose?
6. How does GKE ingress work? GCE ingress vs NGINX ingress vs Anthos?
7. What's GCP's Cloud Armor? How did you use it for Wildlife Eye WAF protection?
8. How do you implement private clusters in GKE? Master authorized networks, private nodes?
9. What's Cloud Monitoring and Cloud Logging? How do they integrate with Prometheus/Grafana?
10. How do you handle GCP service account key management? Avoiding long-lived keys?
11. What's Cloud Build? How does it compare to GitHub Actions for CI/CD?
12. How do you implement VPC networking in GCP? Shared VPC, VPC peering, Private Service Connect?
13. What's Anthos? When is it worth using over standard GKE?
14. How do you handle GCP cost optimization? Committed use discounts, autoscaling, resource quotas?
15. What's your experience with GCP's AI/ML services? Vertex AI, AutoML, vs self-hosted models?

---

## 2. Amazon Web Services (AWS)

16. What's the difference between EC2, ECS, and Lambda? When do you choose each?
17. How do you configure auto-scaling groups in EC2? Target tracking, step scaling, scheduled scaling?
18. What's S3? Storage classes, lifecycle policies, versioning, cross-region replication?
19. How does Lambda work? Cold starts, concurrency limits, provisioned concurrency?
20. What's RDS vs Aurora? When do you choose managed PostgreSQL vs self-hosted?
21. How do you implement VPC in AWS? Subnets, route tables, NAT gateways, security groups?
22. What's IAM in AWS? Users, roles, policies, cross-account access?
23. How do you handle secrets in AWS? Secrets Manager vs Parameter Store vs environment variables?
24. What's CloudWatch? Metrics, logs, alarms, dashboards — how do you use them?
25. How do you implement CI/CD in AWS? CodePipeline, CodeBuild, CodeDeploy vs third-party tools?
26. What's Elastic Load Balancing? ALB vs NLB vs CLB — when to use each?
27. How does AWS API Gateway work? REST API vs HTTP API vs WebSocket API?
28. What's CloudFront? CDN caching, origin shield, signed URLs?
29. How do you implement disaster recovery in AWS? Multi-region, backup strategies, RPO/RTO?
30. What's your experience with AWS cost management? Cost Explorer, budgets, reserved instances?

---

## 3. Kubernetes (K8s)

31. What's the difference between a Pod, Deployment, StatefulSet, and DaemonSet? When do you use each?
32. How do you configure resource requests and limits? CPU vs memory — what happens when exceeded?
33. What's a Kubernetes Service? ClusterIP, NodePort, LoadBalancer, ExternalName?
34. How do ConfigMaps and Secrets work? How do you mount them into pods?
35. What's an Ingress? How does it differ from a Service? NGINX vs Traefik vs HAProxy?
36. How do you implement horizontal pod autoscaling (HPA)? Metrics: CPU, memory, custom?
37. What's a PersistentVolume (PV) and PersistentVolumeClaim (PVC)? Storage classes, access modes?
38. How do you handle rolling updates and rollbacks in Kubernetes? `maxSurge`, `maxUnavailable`?
39. What's a Kubernetes Job and CronJob? How do you handle job failures and retries?
40. How do you implement network policies in Kubernetes? Pod-to-pod communication control?
41. What's a Service Mesh in Kubernetes? Istio, Linkerd — sidecar pattern, mTLS?
42. How do you debug a pod that's stuck in `CrashLoopBackOff`? Logs, events, probes?
43. What's the difference between liveness and readiness probes? How do you configure each?
44. How do you handle secrets in Kubernetes? Sealed Secrets, External Secrets Operator, Vault?
45. What's your approach to Kubernetes security? RBAC, Pod Security Standards, Falco?

---

## 4. Docker & Containerization

46. What's the difference between a Docker image and a container? Layers, copy-on-write?
47. How do you write an optimized Dockerfile? Multi-stage builds, layer caching, minimal base images?
48. What's the difference between `CMD` and `ENTRYPOINT`? When do you use each?
49. How do you handle non-root users in Docker containers? Security implications?
50. What's Docker Compose? How do you use it for local development vs production?
51. How do you manage Docker image tags? Semantic versioning, git SHA, latest — best practices?
52. What's a distroless image? When and why would you use one?
53. How do you scan Docker images for vulnerabilities? Trivy, Snyk, Clair?
54. What's the difference between Docker volumes and bind mounts? When to use each?
55. How do you handle Docker networking? Bridge, host, overlay, none?
56. What's Docker Swarm? When would you use it over Kubernetes?
57. How do you implement health checks in Docker? `HEALTHCHECK` instruction?
58. What's BuildKit? How does it improve Docker build performance?
59. How do you handle large Docker images? Slim, Alpine, scratch — trade-offs?
60. What's your approach to Docker image signing and verification? Cosign, Notary?

---

## 5. Terraform & Infrastructure as Code

61. What's Terraform? How does it work? Providers, resources, state, plan, apply?
62. What's Terraform state? Local vs remote (S3, GCS, Terraform Cloud)? State locking?
63. How do you structure Terraform code for multiple environments? Workspaces vs directories?
64. What's a Terraform module? How do you version and share modules?
65. How do you handle secrets in Terraform? `sensitive = true`, Vault, environment variables?
66. What's `terraform plan` and `terraform apply`? How do you review plans in CI/CD?
67. How do you implement Terraform drift detection? Scheduled plans, notifications?
68. What's `terraform import`? When do you need to import existing infrastructure?
69. How do you handle Terraform state conflicts? Team workflows, state locking?
70. What's your approach to testing Terraform? `terraform validate`, `tflint`, `terratest`?
71. What's the difference between Terraform and CloudFormation/Pulumi? When do you choose each?
72. How do you implement blue-green infrastructure deployments with Terraform?
73. What's `for_each` vs `count` in Terraform? When do you use each?
74. How do you handle Terraform provider version pinning? Dependency management?
75. What's your disaster recovery plan for Terraform state? Backups, versioning?

---

## 6. CI/CD Pipeline Design

76. Walk me through your GitHub Actions pipeline: lint → type-check → test → build → deploy. Why this order?
77. What's the difference between continuous integration, continuous delivery, and continuous deployment?
78. How do you implement pipeline as code? `.github/workflows` vs Jenkinsfile vs `.gitlab-ci.yml`?
79. What's a build artifact? How do you manage artifacts between pipeline stages?
80. How do you implement pipeline caching? Docker layer cache, dependency cache — strategies?
81. What's the difference between deployment strategies? Rolling, blue-green, canary, recreate?
82. How do you implement feature flags in CI/CD? Branch-based vs trunk-based development?
83. What's GitOps? ArgoCD, Flux — how does it change the deployment model?
84. How do you handle database migrations in CI/CD? Pre-deploy vs post-deploy? Backward compatibility?
85. What's your approach to pipeline security? Secrets scanning, SAST, DAST, dependency checking?
86. How do you implement rollback strategies? Automated vs manual? Database rollback considerations?
87. What's pipeline observability? How do you monitor pipeline health and performance?
88. How do you handle monorepo vs polyrepo CI/CD? Shared workflows, path filters?
89. What's your approach to CI/CD for microservices? Independent pipelines vs coordinated releases?
90. How do you implement environment promotion? Dev → Staging → Production gates?

---

## 7. GitHub Actions

91. What's the structure of a GitHub Actions workflow? Jobs, steps, actions, runners?
92. How do you use GitHub Actions matrices? Testing across Python versions, OS?
93. What's the difference between `ubuntu-latest`, `self-hosted`, and custom runners? When to use each?
94. How do you cache dependencies in GitHub Actions? `actions/cache`, `setup-python` cache?
95. What's `GITHUB_TOKEN`? How do you handle permissions and scopes?
96. How do you implement reusable workflows in GitHub Actions? Workflow calls, composite actions?
97. What's GitHub Actions artifact upload/download? Passing data between jobs?
98. How do you implement conditional steps in GitHub Actions? `if` expressions, job outputs?
99. What's your approach to GitHub Actions security? Third-party action pinning, OIDC?
100. How do you debug failing GitHub Actions workflows? Local testing with `act`, logs, SSH?

---

## 8. GitLab CI

101. What's the structure of a `.gitlab-ci.yml`? Stages, jobs, scripts, runners?
102. How does GitLab CI caching work? Cache vs artifacts — what's the difference?
103. What's a GitLab runner? Shared vs specific runners, Docker executor vs shell?
104. How do you implement pipeline triggers in GitLab CI? Cross-project pipelines, schedules?
105. What's GitLab's CI/CD variables? Protected variables, masked variables, group variables?
106. How do you implement merge request pipelines in GitLab? Only/except rules?
107. What's GitLab's CI/CD for Kubernetes? Auto DevOps, cluster integration?
108. How do you implement job dependencies and parallelization in GitLab CI? `needs` vs `dependencies`?
109. What's your experience with GitLab CI vs GitHub Actions? Feature comparison?
110. How do you implement security scanning in GitLab CI? SAST, DAST, container scanning?

---

## 9. Monitoring & Alerting

111. What's the difference between logs, metrics, and traces? When do you use each?
112. How does Prometheus work? Pull-based scraping, PromQL, exporters?
113. What's a Prometheus metric type? Counter, gauge, histogram, summary — examples?
114. How do you implement custom metrics in Python? `prometheus_client` library?
115. What's Grafana? Dashboards, alerts, data sources — how do you use it?
116. How do you implement alerting rules? Thresholds, anomaly detection, on-call rotation?
117. What's the difference between white-box and black-box monitoring? Examples of each?
118. How do you implement distributed tracing? OpenTelemetry, Jaeger, Zipkin?
119. What's a service level indicator (SLI), service level objective (SLO), and service level agreement (SLA)?
120. How do you implement error tracking? Sentry integration, error grouping, release tracking?
121. What's log aggregation? ELK stack, Loki, Fluentd — architecture and trade-offs?
122. How do you handle log retention and compliance? GDPR, audit requirements?
123. What's APM (Application Performance Monitoring)? New Relic, Datadog, Dynatrace?
124. How do you implement synthetic monitoring? Uptime checks, API monitoring?
125. What's your on-call incident response process? Detection, triage, resolution, post-mortem?

---

## 10. Security & Compliance

126. What's DevSecOps? How do you integrate security into CI/CD?
127. How do you implement container security scanning? Trivy, Clair, Snyk in pipelines?
128. What's SAST and DAST? How do you implement them in your pipelines?
129. How do you manage secrets in CI/CD? Vault, sealed secrets, OIDC?
130. What's dependency scanning? `safety`, `pip-audit`, Snyk — how do you use them?
131. How do you implement infrastructure security scanning? `tfsec`, `checkov`, `terrascan`?
132. What's the principle of least privilege? How do you apply it to cloud IAM?
133. How do you implement network segmentation in cloud? VPCs, subnets, security groups?
134. What's encryption at rest vs in transit? How do you implement both in your stack?
135. How do you handle compliance requirements? SOC 2, ISO 27001, GDPR — your experience?
136. What's a software bill of materials (SBOM)? How do you generate and maintain it?
137. How do you implement zero-trust architecture? Identity-based access, mTLS?
138. What's your approach to vulnerability management? Patching strategy, CVE tracking?
139. How do you implement audit logging? Who did what, when, from where?
140. What's your incident response plan for security breaches? Detection, containment, recovery?

---

Want me to continue with **Category 8: API Design & Security** next?