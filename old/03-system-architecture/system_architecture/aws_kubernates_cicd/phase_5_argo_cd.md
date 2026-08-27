# Phase 5: Continuous Deployment (CD) & GitOps with Argo CD

Welcome to **Phase 5**. This is where the magic happens.

In Phase 4, your CI pipeline successfully built a new Docker image (e.g., `myapp:a1b2c3d`) and pushed it to Docker Hub. 

But there is a problem: **Your Kubernetes cluster doesn't know about this new image.** 
Your `deployment.yaml` file still says `image: myapp:1.0.0`. 

How do we tell Kubernetes to use the new image? 

---

# 1. The Old Way vs. The Modern Way (GitOps)

### The Old Way (Push-based CD)
You give your GitHub Actions runner administrative access to your Kubernetes cluster. At the end of the CI pipeline, it runs `kubectl apply -f deployment.yaml` or `kubectl set image`.
*   **Why this is bad:** Your CI server now has the "keys to the kingdom." If your CI server is hacked, the hacker controls your production cluster. It also leaves no audit trail in Git.

### The Modern Way: GitOps (Pull-based CD)
**Git is the single source of truth.** 
Instead of pushing changes *into* the cluster, we put the desired state (the updated YAML) into Git. A tool running **inside** the Kubernetes cluster watches Git, sees the change, and *pulls* the new state into the cluster.

The industry standard tool for this is **Argo CD**.

---

# 2. Install Argo CD in your Local Cluster

Let's install Argo CD into the `learn-k8s` Kind cluster you created in Phase 3.

Run these commands in your terminal:

```bash
# 1. Create a namespace for Argo CD
kubectl create namespace argocd

# 2. Install Argo CD components
kubectl apply -n argocd -f https://raw.githubusercontent.com/argoproj/argo-cd/stable/manifests/install.yaml
```

Wait about 1-2 minutes for the pods to start. You can watch them start by running:
```bash
kubectl get pods -n argocd -w
```
*(Press `Ctrl+C` to stop watching once they all say `Running`)*.

---

# 3. Access the Argo CD User Interface

Argo CD has a beautiful web UI. By default, it is hidden inside the cluster. We will use `port-forward` (just like you learned in Phase 3) to access it on your laptop.

```bash
kubectl port-forward svc/argocd-server -n argocd 8080:443
```
*Note: If you are still port-forwarding your app from Phase 3 on port 8080, stop it first, or use port `8081:443` here.*

Open your browser and go to:
```text
https://localhost:8080
```

### How to Log In:
*   **Username:** `admin`
*   **Password:** Argo CD generates a random initial password. Get it by running this command in a new terminal window:

```bash
kubectl -n argocd get secret argocd-initial-admin-secret -o jsonpath="{.data.password}" | base64 -d; echo
```

Copy that output, paste it into the Argo CD login screen, and click **Sign In**.

---

# 4. Connect Argo CD to your GitHub Repository

Argo CD needs permission to read your `k8s/` folder from GitHub.

1. In the Argo CD UI, click **Settings** (the gear icon ⚙️ on the left).
2. Click **Repositories** -> **CONNECT REPO**.
3. Choose **VIA HTTPS**.
4. Fill in the details:
   * **Type:** `git`
   * **Project:** `default`
   * **Repository URL:** `https://github.com/YOUR_USERNAME/my-k8s-cicd-project.git` *(Use your actual repo URL)*
   * **Username:** Your GitHub username
   * **Password:** A GitHub Personal Access Token (PAT) with `repo` permissions. *(If you don't have one, generate it in GitHub Settings -> Developer Settings -> Personal Access Tokens).*
5. Click **CONNECT**. 

If it says **Successful**, Argo CD can now see your code!

---

# 5. Create your First Argo CD Application

Now we tell Argo CD to sync the `k8s/` folder to your cluster.

1. Go back to the **Applications** page (the grid icon on the left).
2. Click **+ NEW APP**.
3. Fill in the form:
   * **Application Name:** `my-web-app`
   * **Project Name:** `default`
   * **Sync Policy:** Choose **Automatic** (This is the magic! It will auto-deploy whenever Git changes). Check the boxes for "Prune Resources" and "Self Heal".
4. **Source** section:
   * **Repository URL:** Select your repo from the dropdown.
   * **Revision:** `HEAD` (or `main`)
   * **Path:** `k8s` *(This tells Argo CD to only look at the Kubernetes YAML files, ignoring your Python code).*
5. **Destination** section:
   * **Cluster URL:** `https://kubernetes.default.svc` *(This means "the cluster Argo CD is currently running inside").*
   * **Namespace:** `dev`
6. Click **CREATE** at the top.

### Watch the Magic!
Argo CD will immediately read your `deployment.yaml` and `service.yaml` from Git and apply them to the cluster. You will see a beautiful visual tree of your Deployment, ReplicaSet, Pods, and Service. 

If you click on a pod, you can view its logs directly in the Argo CD UI!

---

# 6. The Missing Link: Automating the YAML Update

Right now, if you push new Python code, GitHub Actions builds a new image (e.g., `myapp:abc123`). But your `deployment.yaml` in Git still says `image: myapp:1.0.0`. Argo CD won't deploy the new image because the Git file hasn't changed!

We need to update the CI pipeline to **automatically edit the YAML file and push it back to Git.**

Let's update your `.github/workflows/ci.yml` file.

Add these steps to the **very end** of your `build-and-push` job:

```yaml
      # Step E: Update the image tag in the Kubernetes YAML
      - name: Update Kubernetes Deployment YAML
        run: |
          # Use 'sed' to find the old image line and replace it with the new Git SHA tag
          sed -i "s|image: .*/myapp:.*|image: ${{ secrets.DOCKER_USERNAME }}/myapp:${{ github.sha }}|g" k8s/deployment.yaml

      # Step F: Commit and push the updated YAML back to GitHub
      - name: Commit and push manifest changes
        run: |
          git config --global user.name "github-actions[bot]"
          git config --global user.email "github-actions[bot]@users.noreply.github.com"
          git add k8s/deployment.yaml
          # We add [skip ci] so this commit doesn't trigger the CI pipeline again in an infinite loop!
          git commit -m "chore: update image tag to ${{ github.sha }} [skip ci]" || echo "No changes to commit"
          git push
```

### What did we just do?
1. We used the Linux `sed` command (from Phase 1!) to find the `image:` line in `deployment.yaml` and replace it with the new Docker image tag.
2. We used Git commands to commit that change and push it back to the `main` branch.
3. We added `[skip ci]` to the commit message so GitHub Actions ignores this automated commit (preventing an infinite loop).

---

# 7. Run the Full End-to-End Pipeline!

Let's test the entire system from scratch.

1. Open `app/app.py` and change the text:
   ```python
   return "<h1>Hello from Fully Automated GitOps CI/CD!</h1>"
   ```
2. Commit and push:
   ```bash
   git add .
   git commit -m "feat: automated gitops deployment"
   git push origin main
   ```

### Watch the Flow:
1. Go to **GitHub Actions**. Watch it build the image, push to Docker Hub, update `deployment.yaml`, and push back to Git.
2. Go to **Argo CD UI**. 
3. Within 3 minutes (Argo CD polls Git every 3 minutes by default), Argo CD will notice that `deployment.yaml` changed in Git.
4. Argo CD will show a "Syncing" status.
5. Watch the visual tree. Argo CD will gracefully terminate the old pods and spin up new pods with the new image!
6. Test it locally:
   ```bash
   kubectl port-forward svc/web-app-service 8081:80 -n dev
   ```
   Open `http://localhost:8081` and see your new text!

**Congratulations. You have just built a professional, enterprise-grade GitOps CI/CD pipeline.**

---

# 8. Phase 5 Graduation Checklist

- [ ] Installed Argo CD in your local Kind cluster.
- [ ] Accessed the Argo CD UI via port-forward.
- [ ] Connected Argo CD to your GitHub repository.
- [ ] Created an Argo CD Application with "Automatic Sync" enabled.
- [ ] Added YAML update and Git commit steps to your GitHub Actions workflow.
- [ ] Pushed a code change and watched Argo CD automatically deploy the new version without you typing a single `kubectl` command.

---

# 9. Why this is the "Best Way"

In top tech companies (Netflix, Spotify, Airbnb), engineers rarely run `kubectl apply` manually. 
1. A developer opens a Pull Request.
2. CI runs tests and builds a preview image.
3. The PR is merged.
4. CI builds the final image and updates the Git manifests.
5. Argo CD syncs the cluster.

If the cluster crashes or a node dies, Argo CD simply reads Git and recreates the exact state. **Git is your backup, your history, and your source of truth.**

---

# 10. What Comes Next?

Right now, your `k8s/` folder has raw YAML files. This is fine for one environment (`dev`). 
But what happens when you need a `staging` environment and a `production` environment? Do you copy-paste the YAML files and manually change the names and replica counts? No! That leads to errors.

In **Phase 6**, we will learn how to manage multiple environments cleanly using **Kustomize** and **Helm**. 

When you are ready, reply:

```text
Start Phase 6
```