# Phase 4: CI/CD with GitHub Actions

Welcome to **Phase 4**. 

In Phase 2 and Phase 3, you did everything **manually**:
1. You typed `docker build` on your laptop.
2. You typed `docker push` from your laptop.
3. You typed `kubectl apply` from your laptop.

In the real world, **developers do not do this**. 
If 50 developers are working on an app, you cannot rely on their individual laptops to build and deploy code. It is insecure and prone to human error.

This is where **CI/CD** comes in.

---

# 1. What is CI/CD?

**CI (Continuous Integration):**
Every time a developer pushes code to GitHub, an automated server:
1. Downloads the code.
2. Runs automated tests.
3. Builds the Docker image.
4. Pushes the image to a Registry (like Docker Hub).

**CD (Continuous Delivery / Deployment):**
The automated server (or a GitOps tool like Argo CD) updates the Kubernetes cluster to use the newly built Docker image.

In **Phase 4**, we will master the **CI part** using **GitHub Actions**.

---

# 2. Why GitHub Actions?

GitHub Actions is GitHub’s built-in CI/CD tool.
- **No extra servers needed:** GitHub provides the runners (computers) to run your pipeline.
- **YAML-based:** Just like Kubernetes, you configure it using YAML.
- **Integrated:** It lives right inside your GitHub repository.
- **Marketplace:** Thousands of pre-built "Actions" (plugins) exist to do common tasks.

---

# 3. GitHub Actions Core Concepts

Before writing the file, you must understand the vocabulary:

| Term | Meaning |
|---|---|
| **Workflow** | The entire automated pipeline (a `.yml` file). |
| **Event** | What triggers the pipeline? (e.g., `push` to `main` branch, or a Pull Request). |
| **Job** | A set of steps that run on the same machine. (e.g., "Build Job", "Test Job"). |
| **Step** | An individual task inside a job (e.g., "Checkout code", "Run script"). |
| **Action** | A pre-written reusable step (e.g., `actions/checkout@v4`). |
| **Runner** | The virtual machine (usually Ubuntu Linux) that executes your job. |

---

# 4. Setup: Create Docker Hub Access Token

**CRITICAL SECURITY STEP:**
Never put your actual Docker Hub password in GitHub. Docker Hub now blocks password logins for automated scripts. You must use an **Access Token**.

1. Go to [Docker Hub](https://hub.docker.com/) and log in.
2. Click your profile picture (top right) -> **Account Settings**.
3. Click **Security** on the left menu.
4. Click **New Access Token**.
5. Name it `github-actions-cicd`.
6. Set permissions to **Read, Write, Delete**.
7. Click **Generate** and **COPY THE TOKEN**. (You will never see it again!).

---

# 5. Setup: Add Secrets to GitHub

Now, give GitHub Actions the keys it needs to log in to Docker Hub.

1. Go to your GitHub repository (`my-k8s-cicd-project`).
2. Click **Settings** (top menu).
3. On the left sidebar, click **Secrets and variables** -> **Actions**.
4. Click **New repository secret**.
   - **Name:** `DOCKER_USERNAME`
   - **Secret:** *(Your actual Docker Hub username)*
   - Click **Add secret**.
5. Click **New repository secret** again.
   - **Name:** `DOCKER_TOKEN`
   - **Secret:** *(Paste the Access Token you copied in Step 4)*
   - Click **Add secret**.

Now your pipeline can securely log in without exposing credentials in your code!

---

# 6. Create the GitHub Actions Workflow

In your local project folder, create the directory structure for GitHub Actions:

```bash
mkdir -p .github/workflows
cd .github/workflows
touch ci.yml
```

Your project structure now looks like this:
```text
my-k8s-cicd-project/
├── .github/
│   └── workflows/
│       └── ci.yml        <-- NEW FILE
├── app/
│   ├── app.py
│   ├── requirements.txt
│   └── Dockerfile
└── k8s/
    ├── deployment.yaml
    └── service.yaml
```

---

# 7. Write the `ci.yml` Pipeline

Open `ci.yml` and paste this exact code. 
*(Read the comments `#` to understand what each line does).*

```yaml
name: CI Pipeline - Build and Push Docker Image

# 1. EVENT: When does this run?
on:
  push:
    branches:
      - main   # Only run when code is pushed to the 'main' branch
  pull_request:
    branches:
      - main   # Also run when someone opens a Pull Request to 'main'

# 2. JOBS: What are we doing?
jobs:
  build-and-push:
    name: Build and Push to Docker Hub
    runs-on: ubuntu-latest  # Use a standard Linux virtual machine
    
    steps:
      # Step A: Download our code from GitHub into the runner
      - name: Checkout repository
        uses: actions/checkout@v4

      # Step B: Set up Docker Buildx (makes building faster and better)
      - name: Set up Docker Buildx
        uses: docker/setup-buildx-action@v3

      # Step C: Log in to Docker Hub using our Secrets
      - name: Log in to Docker Hub
        uses: docker/login-action@v3
        with:
          username: ${{ secrets.DOCKER_USERNAME }}
          password: ${{ secrets.DOCKER_TOKEN }}

      # Step D: Build the Docker image and Push it to Docker Hub
      - name: Build and push Docker image
        uses: docker/build-push-action@v5
        with:
          context: ./app           # IMPORTANT: Tells Docker where the Dockerfile is
          push: true               # Actually push it to the registry
          tags: |
            ${{ secrets.DOCKER_USERNAME }}/myapp:latest
            ${{ secrets.DOCKER_USERNAME }}/myapp:${{ github.sha }}
```

---

# 8. Deep Dive: Crucial Concepts in this YAML

### A. The `context: ./app` line
This is the **#1 mistake beginners make**. 
Because your `Dockerfile` is inside the `app/` folder, you must tell the GitHub Action to look inside `./app`. If you don't, it will look in the root folder, fail to find the Dockerfile, and crash.

### B. The `tags: |` line (Multi-line string)
Notice we are tagging the image **twice**:
1. `myapp:latest` (Easy to read, always points to the newest build).
2. `myapp:${{ github.sha }}` (Tags it with the exact Git Commit Hash, e.g., `myapp:a1b2c3d4`).

**Why the Git SHA?**
In Kubernetes, if you deploy `myapp:latest` and it breaks, it is very hard to roll back because "latest" keeps changing. If you deploy `myapp:a1b2c3d4`, you know exactly which code is running, and you can easily roll back to the previous SHA. This is a professional best practice!

---

# 9. Run the Pipeline!

Now, let's trigger the automation.

1. Make a small change to your code. Open `app/app.py` and change the text slightly.
2. Commit and push to GitHub:

```bash
git add .
git commit -m "feat: setup github actions ci pipeline"
git push origin main
```

3. Go to your GitHub Repository in your browser.
4. Click the **Actions** tab at the top.
5. You will see your workflow running! It will have a yellow spinning circle 🟡.
6. Click on the workflow run. You will see the steps executing in real-time:
   - ✅ Checkout repository
   - ✅ Set up Docker Buildx
   - ✅ Log in to Docker Hub
   - 🟡 Build and push Docker image

Wait 1-2 minutes. Once it turns green ✅, go to Docker Hub in your browser. Refresh your `myapp` repository page. 

**You will see the new image tags (`latest` and your commit hash) sitting there, built entirely by GitHub's servers, not your laptop!**

---

# 10. Debugging GitHub Actions (When it turns Red ❌)

Pipelines fail. It is normal. Here is how you fix them:

1. Click on the **Actions** tab.
2. Click on the failed workflow run (it will have a red X ❌).
3. Click on the **Job** name on the left (`Build and Push to Docker Hub`).
4. Expand the **Step** that failed (it will have a red X).
5. Read the logs.

**Common Errors:**
*   **"failed to solve: failed to read dockerfile"**: You forgot `context: ./app` in the YAML.
*   **"denied: requested access to the resource is denied"**: Your Docker Hub username is wrong, or you used your account password instead of an Access Token.
*   **"unauthorized: incorrect username or password"**: You didn't save the Secrets correctly in GitHub Settings.

---

# 11. Adding Tests (The "Integration" in CI)

Right now, our pipeline just builds. But what if the Python code has a syntax error? We shouldn't build a Docker image for broken code!

Let's add a testing step **before** the Docker build. Update your `ci.yml` to look like this:

```yaml
    steps:
      - name: Checkout repository
        uses: actions/checkout@v4

      # --- NEW: PYTHON TESTING STEPS ---
      - name: Set up Python
        uses: actions/setup-python@v5
        with:
          python-version: '3.12'

      - name: Install dependencies
        run: |
          cd app
          python -m pip install --upgrade pip
          pip install -r requirements.txt
          
      - name: Run basic syntax check
        run: |
          cd app
          python -m py_compile app.py
          echo "Code syntax is valid!"
      # ---------------------------------

      - name: Set up Docker Buildx
        uses: docker/setup-buildx-action@v3
```

**What did we just do?**
We added `run:` blocks. `run` allows you to execute standard Linux terminal commands (just like you learned in Phase 1!). 
Now, if your Python code is broken, the pipeline will fail at the "Run basic syntax check" step, saving time and preventing bad Docker images from being built.

---

# 12. Branch Protection Rules (Professional Workflow)

In a real company, developers are **not allowed** to push directly to the `main` branch. 

1. They create a branch: `git checkout -b feature/login-page`
2. They push the branch.
3. They open a **Pull Request (PR)** to merge into `main`.
4. GitHub Actions runs the CI pipeline on the PR.
5. If the pipeline turns Green ✅, the PR can be merged.
6. Upon merging, the pipeline runs again and pushes the final image to Docker Hub.

To enforce this in GitHub:
1. Go to Repo **Settings** -> **Branches**.
2. Click **Add branch protection rule**.
3. Branch name pattern: `main`
4. Check **Require status checks to pass before merging**.
5. Search for your job name (`Build and Push to Docker Hub`) and select it.
6. Save!

Now, nobody can break the `main` branch without the CI pipeline passing first.

---

# 13. Phase 4 Final Project & Graduation Checklist

You have successfully automated the creation and storage of your application!

## Checklist
- [ ] Generated a Docker Hub Access Token.
- [ ] Added `DOCKER_USERNAME` and `DOCKER_TOKEN` to GitHub Secrets.
- [ ] Created `.github/workflows/ci.yml`.
- [ ] Successfully triggered a pipeline by pushing to `main`.
- [ ] Verified the new image (with Git SHA tag) exists on Docker Hub.
- [ ] Intentionally broke your Python code, pushed it, and watched the pipeline fail (and learned how to read the error logs).
- [ ] Fixed the code, pushed again, and watched it turn green.

---

# 14. How this connects to the next phase

Right now, your pipeline creates a new Docker image (e.g., `myapp:a1b2c3d4`).
But your Kubernetes cluster in Phase 3 is still running the old image (`myapp:1.0.0`).

Kubernetes doesn't magically know a new image was built. Someone (or something) needs to update the `deployment.yaml` file to say:
`image: myapp:a1b2c3d4`

In **Phase 5**, we will bridge the gap between CI and CD. We will learn how to make GitHub Actions automatically update your Kubernetes YAML files, setting the stage for the ultimate modern deployment strategy: **GitOps**.

---

When you have your green checkmarks and your image on Docker Hub, reply:

```text
Start Phase 5
```

and we will automate the deployment side!