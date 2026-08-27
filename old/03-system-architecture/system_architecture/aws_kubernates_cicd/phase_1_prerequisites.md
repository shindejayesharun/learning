This is the most critical step. If your foundation in Linux, Git, Networking, and YAML is weak, Kubernetes will feel like magic that you don't know how to fix when it breaks. 

Here is your **deep-dive into Phase 1**, designed specifically for someone who wants to master Kubernetes and CI/CD.

---

# Phase 1: The Prerequisites (Deep Dive)

Every container runs on Linux. Every CI/CD pipeline runs on Git. Every deployment relies on Networking. Every Kubernetes configuration is written in YAML. Let's master them one by one.

---

## 1. Linux Basics (The Operating System of the Cloud)
Kubernetes nodes are almost always Linux machines. When you SSH into a server or exec into a container, you are using Linux.

### A. Navigation & File System
You need to move around the system blindly.
*   `pwd` (Print Working Directory): Where am I right now?
*   `ls` (List): What is in this folder?
    *   *Pro-tip:* Use `ls -la` to see hidden files (like `.git` or `.env`) and permissions.
*   `cd` (Change Directory): Move to a folder.
    *   `cd /var/log` (Go to absolute path)
    *   `cd ..` (Go up one level)
    *   `cd ~` (Go to home directory)
*   `mkdir` (Make Directory): Create a folder. `mkdir my-app`
*   `touch`: Create an empty file. `touch app.py`
*   `cp` / `mv`: Copy or Move (rename) files.
    *   `cp file.txt backup.txt`
    *   `mv file.txt /new/location/`
*   `rm`: Delete.
    *   *Warning:* `rm -rf foldername` deletes a folder and everything inside it permanently.

### B. Viewing and Searching Files (Crucial for Debugging)
When a Kubernetes pod crashes, you will read its logs using these concepts.
*   `cat`: Prints the whole file to the screen. `cat config.yaml`
*   `tail`: Shows the last 10 lines of a file.
    *   *K8s Superpower:* `tail -f /var/log/syslog` streams the log live as it updates. This is exactly what `kubectl logs -f` does under the hood!
*   `grep`: Searches for text inside files.
    *   *K8s Superpower:* `grep "ERROR" application.log` finds only the errors in a massive log file.
*   `nano` or `vim`: Terminal text editors. Learn basic `nano` first (it's easier).
    *   `nano file.txt` -> type -> `Ctrl+O` (save) -> `Enter` -> `Ctrl+X` (exit).

### C. Permissions & Processes
*   `chmod`: Change permissions.
    *   `chmod +x script.sh` makes a file executable (you will do this for CI/CD shell scripts).
*   `ps`: Show running processes.
*   `kill`: Force quit a process. `kill -9 <PID>` (You will use this when a local port is stuck).

### 🛠️ Phase 1 Mini-Lab: Linux
Open your terminal (or WSL on Windows) and do this exactly:
```bash
mkdir k8s-learning && cd k8s-learning
touch hello.sh
echo "echo 'Hello Kubernetes'" > hello.sh
cat hello.sh
bash hello.sh # It will print Hello Kubernetes
chmod +x hello.sh
./hello.sh    # Now it runs as an executable!
```

---

## 2. Git & GitHub (The Heart of CI/CD)
In modern CI/CD (GitOps), **Git is the single source of truth**. If it's not in Git, it doesn't exist in production.

### A. The Core Concepts
*   **Repository (Repo):** The folder where your project lives.
*   **Commit:** A snapshot of your code at a specific time with a message.
*   **Branch:** A parallel universe for your code. You build new features in a branch, not in the main code.
*   **Main/Master:** The default, production-ready branch.
*   **Push/Pull:** Sending your commits to GitHub (Push) or downloading them (Pull).
*   **Pull Request (PR):** A formal request to merge your branch into `main`. This is what triggers CI/CD pipelines!

### B. The Essential Commands
*   `git init`: Turns a normal folder into a Git repository.
*   `git clone <url>`: Downloads a repo from GitHub to your machine.
*   `git status`: **(Use this constantly)** Shows what files changed.
*   `git add .`: Stages all changed files to be committed.
*   `git commit -m "message"`: Saves the snapshot.
*   `git push`: Uploads to GitHub.
*   `git branch`: Lists branches.
*   `git checkout -b new-feature`: Creates and switches to a new branch.

### 🛠️ Phase 1 Mini-Lab: Git
Let's set up your first CI/CD repo.
1. Go to GitHub.com and create a new empty repository called `my-k8s-app`.
2. Open your terminal:
```bash
git clone https://github.com/YOUR_USERNAME/my-k8s-app.git
cd my-k8s-app
echo "# My K8s App" > README.md
git add README.md
git commit -m "First commit"
git push origin main
```
*Now you have the exact foundation required for GitHub Actions in Phase 4.*

---

## 3. Networking Basics (How Apps Talk)
Kubernetes is basically a giant, automated network router. If you don't understand IP and Ports, you won't understand Kubernetes `Services` or `Ingress`.

### A. IP Addresses & Localhost
*   **IP Address:** The address of a computer on a network (e.g., `192.168.1.5`).
*   **Localhost (`127.0.0.1`):** The loopback address. It means "this exact computer I am typing on".
    *   *K8s context:* When you test a Docker container on your laptop, you will access it via `localhost`.

### B. Ports (The Apartment Numbers)
Think of an IP address as an apartment building, and a **Port** as the specific apartment number.
*   A server can run a Web Server on Port `80`, a Database on Port `5432`, and an App on Port `8080`.
*   **Standard Ports:**
    *   `22`: SSH (Secure Shell - how you log into servers)
    *   `80`: HTTP (Standard Web Traffic)
    *   `443`: HTTPS (Secure Web Traffic)
    *   `8080`: Common alternative HTTP port for apps.
*   *K8s context:* You will constantly map ports. E.g., "Map my laptop's port 8080 to the container's internal port 3000."

### C. DNS (Domain Name System)
Computers don't know what `google.com` is; they only know IPs (`142.250.190.46`). DNS is the phonebook that translates names to IPs.
*   *K8s context:* Inside a Kubernetes cluster, pods talk to each other using internal DNS names (e.g., `http://database-service.default.svc.cluster.local`).

### D. HTTP Basics
How web apps communicate.
*   **Methods:** `GET` (fetch data), `POST` (send data).
*   **Status Codes:**
    *   `200`: OK (Success)
    *   `404`: Not Found (You typed the wrong URL)
    *   `500`: Internal Server Error (Your code crashed)
*   *Tool:* `curl`. This is how you test APIs without a browser.
    *   `curl -I https://google.com` (Fetches the headers/status code).

### 🛠️ Phase 1 Mini-Lab: Networking
```bash
ping google.com          # See how DNS resolves to an IP, and check latency
curl http://example.com  # Download the raw HTML of a webpage to your terminal
netstat -ano | grep 80   # (Windows/Linux) See what app is currently using port 80
```

---

## 4. YAML (The Language of Kubernetes)
JSON is for machines; YAML is for humans. Every single configuration file in Kubernetes (Deployments, Services, ConfigMaps) is written in YAML.

### A. The 3 Rules of YAML
1.  **File Extension:** `.yaml` or `.yml`.
2.  **Indentation is EVERYTHING:** YAML uses spaces, NOT tabs, to define structure. If your spacing is off by one space, Kubernetes will reject your file. (Usually, 2 spaces per indent).
3.  **Case Sensitive:** `Name` is different from `name`.

### B. Key-Value Pairs (Dictionaries)
This represents an object with properties.
```yaml
apiVersion: v1
kind: Pod
metadata:
  name: my-app
  environment: production
```
*(Notice how `name` and `environment` are indented exactly 2 spaces under `metadata`. This means they belong to metadata).*

### C. Lists (Arrays)
Represented by a dash `-` followed by a space.
```yaml
containers:
  - name: web-server
    image: nginx
  - name: database
    image: postgres
```

### D. Multi-line Strings
Very useful for injecting bash scripts or config files into Kubernetes. Use `|`.
```yaml
startup-script: |
  #!/bin/bash
  echo "Starting app..."
  python app.py
```

### 🛠️ Phase 1 Mini-Lab: YAML
Create a file called `deployment.yaml` and paste this in. Try to read it and understand the hierarchy:
```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: my-first-deployment
  labels:
    app: web-backend
spec:
  replicas: 3
  selector:
    matchLabels:
      app: web-backend
  template:
    metadata:
      labels:
        app: web-backend
    spec:
      containers:
      - name: python-app
        image: python:3.9
        ports:
        - containerPort: 8080
```
*Tip: Install a YAML extension in VS Code. It will highlight your indentation errors in red before you even try to use them in Kubernetes.*

---

# Phase 1 Graduation Checklist

Before you move to Phase 2 (Docker), ask yourself:
- [ ] Can I navigate my terminal without a mouse?
- [ ] Do I know how to push a branch to GitHub and create a Pull Request?
- [ ] Do I understand the difference between an IP address and a Port?
- [ ] Can I read a basic YAML file and tell which properties are nested inside others?

If yes, **you are officially ready for Phase 2: Docker.** 

*Reply with **"Start Phase 2"** when you are ready, and we will containerize your first application!*