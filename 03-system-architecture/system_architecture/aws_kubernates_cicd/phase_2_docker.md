# Phase 2: Docker — Learn Containers Properly

Now we move into **Phase 2: Docker**.

This is extremely important because:

> **Kubernetes does not run source code. Kubernetes runs containers.**

So before Kubernetes, you must understand:

- What is a container?
- How to build an image?
- How to run a container?
- How to expose ports?
- How to push images to a registry?
- How Docker connects to CI/CD?

By the end of this phase, you will build and push your own Docker image.

---

# 1. What is Docker?

Docker is a tool that packages your application and everything it needs into a lightweight unit called a **container**.

A container includes:

- Your application code
- Runtime, for example Python, Node.js, Java
- Dependencies
- Environment configuration
- Basic filesystem requirements

---

## Without Docker

Your app may work on your laptop, but fail on a server because:

- Different OS
- Different Python version
- Different environment variables
- Missing dependencies
- Different permissions

This is the classic problem:

> “It works on my machine.”

---

## With Docker

Your app runs the same way everywhere:

- On your laptop
- On a CI/CD runner
- On Kubernetes
- On AWS, Azure, GCP

That is why Docker is the foundation of Kubernetes.

---

# 2. Container vs Virtual Machine

This is a common beginner confusion.

## Virtual Machine

A VM includes:

- Application
- Dependencies
- Full guest operating system
- Hypervisor

VMs are heavy and slow to start.

Example:

```text
VM = App + Dependencies + Full OS
```

---

## Container

A container includes:

- Application
- Dependencies
- Minimal filesystem
- Shares the host OS kernel

Containers are lightweight and fast.

Example:

```text
Container = App + Dependencies + Minimal filesystem
```

---

## Simple explanation

A VM is like renting an entire house.

A container is like renting one room in a shared house.

Containers are faster, smaller, and easier to scale.

---

# 3. Important Docker Terms

You must understand these words before using Docker.

---

## 1. Dockerfile

A text file that tells Docker how to build your image.

Example:

```dockerfile
FROM python:3.12-slim
COPY . /app
CMD ["python", "app.py"]
```

---

## 2. Docker Image

A read-only template of your application.

It is like a snapshot.

Example:

```text
myapp:1.0.0
```

You cannot “run” source code in Kubernetes. You run an image.

---

## 3. Docker Container

A running instance of an image.

If image is a class, container is an object.

Example:

```text
Image: myapp:1.0.0
Container: running myapp:1.0.0
```

---

## 4. Docker Registry

A place where Docker images are stored.

Examples:

- Docker Hub
- GitHub Container Registry
- Amazon ECR
- Azure Container Registry
- Google Artifact Registry

Kubernetes pulls images from a registry.

---

## 5. Docker Port Mapping

Containers have their own internal network.

If your app runs inside container on port `8080`, you must map it to your machine port to access it.

Example:

```bash
docker run -p 8080:8080 myapp
```

This means:

```text
Your laptop port 8080 -> container port 8080
```

---

# 4. Install Docker

Choose your operating system.

---

## Windows

Best option:

1. Install WSL2
2. Install Docker Desktop
3. Enable Docker Desktop to use WSL2 backend

Open PowerShell as Administrator:

```powershell
wsl --install
```

Restart your computer.

Then install Docker Desktop from:

```text
https://www.docker.com/products/docker-desktop/
```

After installation, open PowerShell and verify:

```powershell
docker --version
docker run hello-world
```

---

## macOS

Install Docker Desktop from:

```text
https://www.docker.com/products/docker-desktop/
```

Then verify:

```bash
docker --version
docker run hello-world
```

---

## Linux

For Ubuntu/Debian, you can use:

```bash
curl -fsSL https://get.docker.com | sh
```

Add your user to docker group:

```bash
sudo usermod -aG docker $USER
```

Logout and login again.

Verify:

```bash
docker --version
docker run hello-world
```

---

# 5. Docker CLI Basics

Docker CLI is how you control Docker.

Check Docker version:

```bash
docker --version
```

Check Docker info:

```bash
docker info
```

Run a test container:

```bash
docker run hello-world
```

---

# 6. Lab 1: Run Your First Container

Run an Nginx web server container.

```bash
docker run -d --name my-web -p 8080:80 nginx
```

Explanation:

```text
docker run        Create and start a container
-d                Run in detached mode, meaning background
--name my-web     Give the container a name
-p 8080:80        Map laptop port 8080 to container port 80
nginx             Use the nginx image
```

Now open browser:

```text
http://localhost:8080
```

Or use terminal:

```bash
curl http://localhost:8080
```

You should see Nginx welcome page.

---

## Check running containers

```bash
docker ps
```

You should see `my-web`.

---

## See container logs

```bash
docker logs my-web
```

---

## Stop container

```bash
docker stop my-web
```

---

## Remove container

```bash
docker rm my-web
```

---

## Remove image

```bash
docker rmi nginx
```

---

# 7. Important Docker Commands

You will use these constantly.

| Command | Meaning |
|---|---|
| `docker ps` | List running containers |
| `docker ps -a` | List all containers |
| `docker images` | List images |
| `docker build` | Build image from Dockerfile |
| `docker run` | Run container |
| `docker stop` | Stop container |
| `docker rm` | Remove container |
| `docker rmi` | Remove image |
| `docker logs` | See logs |
| `docker exec` | Enter running container |
| `docker pull` | Download image |
| `docker push` | Upload image |
| `docker tag` | Tag image |
| `docker login` | Login to registry |

---

# 8. Lab 2: Create a Simple Web App

We will create a simple Python Flask app.

If you prefer Node.js, I will show the equivalent later, but for this learning path, Python is simple.

Create project folder:

```bash
mkdir docker-learning
cd docker-learning
mkdir app
cd app
```

Create files:

```bash
touch app.py requirements.txt Dockerfile .dockerignore
```

Your folder should look like this:

```text
app/
├── app.py
├── requirements.txt
├── Dockerfile
└── .dockerignore
```

---

# 9. Write the Application

Open `app.py` and add:

```python
from flask import Flask
import os
import socket

app = Flask(__name__)

@app.route("/")
def home():
    hostname = socket.gethostname()
    env = os.getenv("APP_ENV", "unknown")

    return f"""
    <h1>Hello from Docker!</h1>
    <p>Hostname: {hostname}</p>
    <p>Environment: {env}</p>
    """

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8080)
```

Important:

```python
host="0.0.0.0"
```

This allows the app to accept traffic from outside the container.

If you use:

```python
host="127.0.0.1"
```

It will only work inside the container and your browser will not be able to access it.

---

# 10. Create requirements.txt

Open `requirements.txt`:

```text
flask==3.0.3
```

This tells Python which dependency to install.

---

# 11. Create .dockerignore

Open `.dockerignore`:

```text
.git
.gitignore
__pycache__
*.pyc
.env
venv/
.vscode/
.idea/
```

This prevents unnecessary or secret files from being copied into the image.

Very important:

- Do not include `.git`
- Do not include `.env`
- Do not include virtual environments like `venv/`

---

# 12. Create Dockerfile

Open `Dockerfile`:

```dockerfile
FROM python:3.12-slim

WORKDIR /app

COPY requirements.txt .

RUN pip install --no-cache-dir -r requirements.txt

COPY . .

RUN useradd -m appuser && chown -R appuser /app

USER appuser

ENV APP_ENV=production

EXPOSE 8080

HEALTHCHECK --interval=10s --timeout=3s --retries=3 \
  CMD python -c "import urllib.request; urllib.request.urlopen('http://localhost:8080/')" || exit 1

CMD ["python", "app.py"]
```

---

# 13. Understand the Dockerfile Line by Line

This is important.

```dockerfile
FROM python:3.12-slim
```

This chooses the base image.

It already contains Python 3.12.

`slim` means smaller image.

---

```dockerfile
WORKDIR /app
```

This creates and moves into `/app` folder inside the image.

---

```dockerfile
COPY requirements.txt .
```

Copy only requirements file first.

Why?

Because Docker caches layers.

If your dependencies did not change, Docker can reuse cached layer and build faster.

---

```dockerfile
RUN pip install --no-cache-dir -r requirements.txt
```

Install dependencies.

`--no-cache-dir` makes image smaller.

---

```dockerfile
COPY . .
```

Copy the rest of your application code.

---

```dockerfile
RUN useradd -m appuser && chown -R appuser /app
```

Create a non-root user.

Best practice:

> Do not run containers as root if possible.

---

```dockerfile
USER appuser
```

Run container as non-root user.

---

```dockerfile
ENV APP_ENV=production
```

Set environment variable.

---

```dockerfile
EXPOSE 8080
```

Document that app listens on port 8080.

Important:

`EXPOSE` does not publish the port to your laptop.

You still need:

```bash
docker run -p 8080:8080
```

---

```dockerfile
HEALTHCHECK ...
```

This tells Docker how to check if the app is healthy.

Kubernetes also has health checks, so this concept is very useful.

---

```dockerfile
CMD ["python", "app.py"]
```

This is the command that starts your application.

---

# 14. Build the Docker Image

Make sure you are inside the `app` folder:

```bash
pwd
```

You should be in:

```text
docker-learning/app
```

Build image:

```bash
docker build -t myapp:1.0.0 .
```

Explanation:

```text
docker build      Build image
-t myapp:1.0.0    Tag image as myapp version 1.0.0
.                 Use current directory to find Dockerfile
```

Check image:

```bash
docker images
```

You should see:

```text
myapp    1.0.0
```

---

# 15. Run Your App Container

Run:

```bash
docker run -d --name myapp -p 8080:8080 -e APP_ENV=dev myapp:1.0.0
```

Explanation:

```text
-d                  Run in background
--name myapp        Container name
-p 8080:8080        Map port
-e APP_ENV=dev      Set environment variable
myapp:1.0.0         Image to run
```

Check running containers:

```bash
docker ps
```

Open browser:

```text
http://localhost:8080
```

Or:

```bash
curl http://localhost:8080
```

You should see:

```text
Hello from Docker!
Hostname: ...
Environment: dev
```

---

# 16. Debug Your Container

This is extremely important for Kubernetes later.

---

## View logs

```bash
docker logs myapp
```

Follow logs live:

```bash
docker logs -f myapp
```

---

## Enter the container shell

```bash
docker exec -it myapp /bin/bash
```

If bash is not available:

```bash
docker exec -it myapp /bin/sh
```

Inside container:

```bash
ls
pwd
whoami
env
exit
```

You will see you are `appuser`.

---

## Inspect container

```bash
docker inspect myapp
```

This shows low-level details like IP address, environment, ports, mounts.

---

## Stop container

```bash
docker stop myapp
```

## Start again

```bash
docker start myapp
```

## Remove container

```bash
docker rm myapp
```

If container is running and you want to force remove:

```bash
docker rm -f myapp
```

---

# 17. Understand Port Mapping Deeply

This is very important.

Your container has its own internal IP.

Your browser cannot directly access the container internal network easily.

So you publish a port.

Example:

```bash
docker run -p 9090:8080 myapp:1.0.0
```

Now:

```text
Your laptop port 9090 -> container port 8080
```

Open:

```text
http://localhost:9090
```

---

## Common mistake

If your app listens on port `8080`, but you do:

```bash
docker run -p 8080:3000 myapp
```

It will not work unless your app actually listens on port `3000`.

Correct mapping:

```text
Host port : Container port
```

---

# 18. Docker Image Tagging

In real CI/CD, image tags are very important.

Bad:

```text
myapp:latest
```

Why?

Because `latest` changes and you do not know what version is running.

Better:

```text
myapp:1.0.0
```

Even better in CI/CD:

```text
myapp:<git-commit-sha>
```

Example:

```text
myapp:a1b2c3d
```

Kubernetes deployments become traceable.

---

# 19. Push Image to Docker Hub

You need a Docker Hub account.

Go to:

```text
https://hub.docker.com/
```

Create account.

Create a repository called:

```text
myapp
```

Then login from terminal:

```bash
docker login
```

Enter username and password.

Now tag your image:

```bash
docker tag myapp:1.0.0 YOUR_DOCKER_USERNAME/myapp:1.0.0
```

Example:

```bash
docker tag myapp:1.0.0 john/myapp:1.0.0
```

Push:

```bash
docker push YOUR_DOCKER_USERNAME/myapp:1.0.0
```

Example:

```bash
docker push john/myapp:1.0.0
```

Now your image is stored in Docker Hub.

Kubernetes can later pull this image.

---

# 20. Alternative: Push to GitHub Container Registry

Later with GitHub Actions, GitHub Container Registry is very useful.

Image format:

```text
ghcr.io/YOUR_GITHUB_USERNAME/myapp:1.0.0
```

You need a GitHub Personal Access Token with `write:packages` permission.

Login:

```bash
docker login ghcr.io -u YOUR_GITHUB_USERNAME -p YOUR_GITHUB_TOKEN
```

Tag:

```bash
docker tag myapp:1.0.0 ghcr.io/YOUR_GITHUB_USERNAME/myapp:1.0.0
```

Push:

```bash
docker push ghcr.io/YOUR_GITHUB_USERNAME/myapp:1.0.0
```

For now, Docker Hub is easier.

Later, GitHub Actions can use GitHub Container Registry very cleanly.

---

# 21. Node.js Alternative

If you prefer Node.js, use this instead.

Create `package.json`:

```json
{
  "name": "docker-learning",
  "version": "1.0.0",
  "main": "server.js",
  "scripts": {
    "start": "node server.js"
  }
}
```

Create `server.js`:

```javascript
const http = require("http");
const os = require("os");

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html" });
  res.end(`
    <h1>Hello from Docker!</h1>
    <p>Hostname: ${os.hostname()}</p>
    <p>Environment: ${process.env.APP_ENV || "unknown"}</p>
  `);
});

server.listen(8080, "0.0.0.0", () => {
  console.log("Server running on port 8080");
});
```

Dockerfile:

```dockerfile
FROM node:20-slim

WORKDIR /app

COPY package.json .

RUN npm install --omit=dev

COPY . .

RUN useradd -m appuser && chown -R appuser /app

USER appuser

ENV APP_ENV=production

EXPOSE 8080

CMD ["node", "server.js"]
```

Build:

```bash
docker build -t mynodeapp:1.0.0 .
```

Run:

```bash
docker run -d --name mynodeapp -p 8080:8080 -e APP_ENV=dev mynodeapp:1.0.0
```

---

# 22. Docker Best Practices

These are very important for CI/CD and Kubernetes.

---

## 1. Use small base images

Use:

```dockerfile
python:3.12-slim
```

or:

```dockerfile
node:20-slim
```

Avoid huge images unless necessary.

---

## 2. Pin versions

Bad:

```dockerfile
FROM python:latest
```

Good:

```dockerfile
FROM python:3.12-slim
```

Bad:

```text
flask
```

Good:

```text
flask==3.0.3
```

---

## 3. Use .dockerignore

Do not copy:

```text
.git
.env
venv
node_modules
__pycache__
```

---

## 4. Do not run as root if possible

Use:

```dockerfile
RUN useradd -m appuser
USER appuser
```

---

## 5. Use CMD exec format

Good:

```dockerfile
CMD ["python", "app.py"]
```

Avoid:

```dockerfile
CMD python app.py
```

The exec format handles signals better.

---

## 6. Use environment variables for configuration

Do not hardcode:

- Database URLs
- API keys
- Secrets
- Environment names

Use:

```bash
docker run -e APP_ENV=dev myapp
```

Later Kubernetes will use ConfigMaps and Secrets.

---

## 7. Do not store secrets in images

Bad:

```dockerfile
ENV DB_PASSWORD=supersecret
```

Never do that.

Images can be inspected and pulled by others.

---

# 23. Docker Layers and Caching

Dockerfile instructions create layers.

Example:

```dockerfile
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
```

This order is important.

If your code changes often but dependencies do not, Docker can cache dependency installation.

This makes builds faster.

Bad order:

```dockerfile
COPY . .
RUN pip install -r requirements.txt
```

This copies all code first, so every code change invalidates dependency cache.

---

# 24. Docker Compose Introduction

Docker Compose is used to run multi-container applications locally.

Example:

```text
app + database
```

Kubernetes will do something similar in production, but Docker Compose is great for local development.

Create file:

```text
compose.yaml
```

Example:

```yaml
services:
  web:
    build: .
    ports:
      - "8080:8080"
    environment:
      APP_ENV: dev
```

Run:

```bash
docker compose up --build
```

Stop:

```bash
docker compose down
```

For Phase 2, this is optional but useful.

---

# 25. Common Docker Errors and Fixes

---

## Error 1: `Cannot connect to the Docker daemon`

Meaning:

Docker is not running.

Fix:

- Start Docker Desktop
- On Linux:

```bash
sudo systemctl start docker
```

---

## Error 2: `permission denied`

Meaning:

Your user cannot access Docker socket.

Fix:

```bash
sudo usermod -aG docker $USER
```

Then logout/login.

---

## Error 3: `port is already allocated`

Meaning:

Another process is using port 8080.

Fix:

Use another host port:

```bash
docker run -d -p 9090:8080 myapp:1.0.0
```

Then open:

```text
http://localhost:9090
```

---

## Error 4: Container exits immediately

Run container in foreground to see error:

```bash
docker run -it --rm myapp:1.0.0
```

Or check logs:

```bash
docker logs myapp
```

Common reasons:

- App crashed
- Wrong command
- Missing dependency
- App not listening on correct port

---

## Error 5: Image not found

Check image name:

```bash
docker images
```

Make sure tag is correct:

```bash
docker run myapp:1.0.0
```

Not:

```bash
docker run my-app:1.0.0
```

Names matter.

---

# 26. How Docker Connects to Kubernetes

This is important.

Docker helps you create the image.

Kubernetes runs the image.

Flow:

```text
Code
  ↓
Dockerfile
  ↓
Docker Image
  ↓
Registry
  ↓
Kubernetes pulls image
  ↓
Kubernetes runs container
```

Kubernetes does not build your app.

CI/CD builds your app and pushes image.

Kubernetes pulls and runs image.

---

# 27. Docker Commands You Must Remember

These are the most important:

```bash
docker build -t myapp:1.0.0 .
docker run -d --name myapp -p 8080:8080 myapp:1.0.0
docker ps
docker logs myapp
docker logs -f myapp
docker exec -it myapp /bin/sh
docker stop myapp
docker rm myapp
docker rmi myapp:1.0.0
docker images
docker login
docker tag myapp:1.0.0 username/myapp:1.0.0
docker push username/myapp:1.0.0
```

---

# 28. Phase 2 Final Project

Before moving to Kubernetes, you must complete this project.

## Project: Containerized Web App

Your goal:

1. Create a simple web app
2. Write Dockerfile
3. Build Docker image
4. Run container locally
5. Test in browser
6. Push image to Docker Hub or GitHub Container Registry

---

## Checklist

Complete these:

- [ ] Docker installed
- [ ] `docker run hello-world` works
- [ ] Created app folder
- [ ] Created `app.py` or `server.js`
- [ ] Created `Dockerfile`
- [ ] Created `.dockerignore`
- [ ] Built image with tag
- [ ] Ran container with port mapping
- [ ] Accessed app at `http://localhost:8080`
- [ ] Checked logs
- [ ] Entered container shell
- [ ] Pushed image to registry

---

# 29. Expected Result

At the end of Phase 2, you should be able to say:

> I can build a Docker image, run it locally, debug it, and push it to a registry.

You should have:

```text
myapp:1.0.0
```

stored locally and also in a registry like:

```text
docker.io/YOUR_USERNAME/myapp:1.0.0
```

or:

```text
ghcr.io/YOUR_USERNAME/myapp:1.0.0
```

---

# 30. What Comes Next?

In Phase 3, you will learn:

- Kubernetes architecture
- Pods
- Deployments
- Services
- Namespaces
- ConfigMaps
- Secrets
- How to deploy this Docker image into Kubernetes

That is where things become really interesting.

---

When you are ready, reply:

```text
Start Phase 3
```

and I will give you **Phase 3: Kubernetes basics in full detail**, including hands-on labs and commands.