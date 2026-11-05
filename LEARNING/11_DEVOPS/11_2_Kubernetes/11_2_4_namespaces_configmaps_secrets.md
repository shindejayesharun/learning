Fantastic! 🎉 The "Handling connection for 8080" message is the sound of success. It means your browser's request successfully traveled through your Windows machine, into the `kind` cluster, hit the Service, and was load-balanced to one of your Nginx pods. 

You have now mastered the absolute core of Kubernetes: **Deployments (compute) + Services (networking)**.

Let's move to **Phase 2, Module 6: Namespaces, ConfigMaps & Secrets**.

---

### 📖 Theory: Organizing and Configuring

1. **Namespaces**: 
   - Think of them as "virtual clusters" within your physical cluster. 
   - They provide a scope for names. You can have a `frontend` pod in the `dev` namespace and another `frontend` pod in the `prod` namespace without naming conflicts.
   - *Best Practice*: Always use namespaces to separate environments (e.g., `development`, `staging`, `production`) or teams.

2. **ConfigMaps**: 
   - Used to store **non-confidential** configuration data in key-value pairs (e.g., `APP_ENV=staging`, `LOG_LEVEL=debug`).
   - *Why?* It decouples configuration from the container image. You can use the *exact same* Docker image in Dev, Staging, and Prod, just by attaching a different ConfigMap.

3. **Secrets**: 
   - Used to store **confidential** data (e.g., database passwords, API keys, TLS certificates).
   - *Note*: By default, Kubernetes stores Secrets base64-encoded, **not encrypted**. In a real production cluster, you would enable encryption at rest or use external secret managers (like HashiCorp Vault or AWS Secrets Manager), but Secrets are the foundational K8s way to handle this.

---

### 🌍 Real-World Scenario
At "ShopFast", we are ready to deploy our app to a `staging` environment for QA testing. The application needs to know it's running in `staging` (so it doesn't send real emails), and it needs a `DB_PASSWORD` to connect to the database. 

We will **not** hardcode these into the Deployment YAML. Instead, we will create a Namespace, a ConfigMap, and a Secret, and inject them into our pods as environment variables.

---

### 💻 Practical Exercise: Namespaces, ConfigMaps, and Secrets

#### Step 1: Create a Namespace
Create a file named `staging-namespace.yaml`:
```yaml
apiVersion: v1
kind: Namespace
metadata:
  name: staging
```
Apply it:
```powershell
kubectl apply -f staging-namespace.yaml
```

#### Step 2: Create a ConfigMap and a Secret
Create a file named `shopfast-config.yaml`. 
*(Pro-tip: We use `stringData` for Secrets in YAML files. Kubernetes will automatically base64-encode it for us, making it much easier to read and write than raw base64 strings).*

```yaml
---
apiVersion: v1
kind: ConfigMap
metadata:
  name: shopfast-config
  namespace: staging # Notice we specify the namespace here!
data:
  APP_ENV: "staging"
  LOG_LEVEL: "info"
---
apiVersion: v1
kind: Secret
metadata:
  name: shopfast-secret
  namespace: staging
stringData: # Kubernetes will encode this automatically
  DB_PASSWORD: "super-secret-staging-password-123"
```
Apply it:
```powershell
kubectl apply -f shopfast-config.yaml
```

#### Step 3: Update the Deployment to Use Them
Now, we modify our original deployment to live in the `staging` namespace and inject these values as environment variables. 

Update your `shopfast-deployment.yaml` to look exactly like this:

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: shopfast-frontend
  namespace: staging # 1. Put the deployment in the staging namespace
  labels:
    app: shopfast
spec:
  replicas: 2
  selector:
    matchLabels:
      app: shopfast
  template:
    metadata:
      labels:
        app: shopfast
    spec:
      containers:
      - name: nginx-web
        image: nginx:latest
        ports:
        - containerPort: 80
        # 2. Inject ConfigMap and Secret as Environment Variables
        env:
        - name: APP_ENVIRONMENT
          valueFrom:
            configMapKeyRef:
              name: shopfast-config
              key: APP_ENV
        - name: DATABASE_PASSWORD
          valueFrom:
            secretKeyRef:
              name: shopfast-secret
              key: DB_PASSWORD
```
Apply the updated deployment:
```powershell
kubectl apply -f shopfast-deployment.yaml
```

#### Step 4: Verify the Injection
Let's prove that the pod actually received these environment variables. 

1. Find the name of one of your new pods in the `staging` namespace:
   ```powershell
   kubectl get pods -n staging
   ```
2. Pick one pod name and run this command to check its environment variables (we use `grep` or `findstr` to filter):
   ```powershell
   # If using PowerShell:
   kubectl exec -it <pod-name> -n staging -- env | findstr "APP_ENVIRONMENT DATABASE_PASSWORD"
   
   # If using Git Bash / WSL:
   kubectl exec -it <pod-name> -n staging -- env | grep -E "APP_ENVIRONMENT|DATABASE_PASSWORD"
   ```

---

### ✅ Your Task
1. Create and apply the Namespace, ConfigMap, Secret, and updated Deployment.
2. Run the `kubectl exec ... env` command to verify the variables are inside the container.
3. Reply with:
   - "Done" and the output of the `env` check.
   - Any questions about how `valueFrom` works or why we use namespaces.

Once you confirm, we will move to **Phase 3, Module 7: Storage in K8s (PV, PVC, StorageClasses)**, where we will learn how to give our applications persistent data that survives even if the pod is completely destroyed!

```
 kubectl apply -f staging-namespace.yaml
namespace/staging created
PS C:\Users\Dell\Documents\Jayesh\learning\LEARNING\11_DEVOPS\11_2_Kubernetes> kubectl apply -f shopfast-config.yaml
configmap/shopfast-config created
secret/shopfast-secret created
PS C:\Users\Dell\Documents\Jayesh\learning\LEARNING\11_DEVOPS\11_2_Kubernetes> kubectl apply -f shopfast-deployment.yaml
deployment.apps/shopfast-frontend created
PS C:\Users\Dell\Documents\Jayesh\learning\LEARNING\11_DEVOPS\11_2_Kubernetes>    kubectl get pods -n staging
NAME                                 READY   STATUS    RESTARTS   AGE
shopfast-frontend-599d76b58f-bsksv   1/1     Running   0          35s
shopfast-frontend-599d76b58f-q6x6h   1/1     Running   0          35s
```