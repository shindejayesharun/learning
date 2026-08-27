**Perfect! Let's start Phase 1 right now.** 🚀

We'll go step-by-step. Follow along on your machine.

### Step 1: Install Terraform

1. Go to the official download page:  
   **[https://developer.hashicorp.com/terraform/downloads](https://developer.hashicorp.com/terraform/downloads)**

2. Download the version for your OS (Windows / macOS / Linux).

   **Latest version as of July 2026**: Terraform 1.11.x (check the site for exact latest).

3. **Installation methods** (choose one):

   - **macOS** (recommended with Homebrew):
     ```bash
     brew tap hashicorp/tap
     brew install hashicorp/tap/terraform
     ```

   - **Windows**: Download the zip, extract, and add to PATH.
   - **Linux**: Download binary, unzip, and move to `/usr/local/bin`.

4. Verify installation:
   ```bash
   terraform version
   ```

   You should see something like `Terraform v1.11.x`.

**Reply with the output of `terraform version`** so I can confirm it's working.

---

### Step 2: Set up AWS (Easiest for Beginners)

We'll use **AWS Free Tier** for hands-on practice.

1. Create a free AWS account: https://aws.amazon.com/free/
2. Create an **IAM user** with AdministratorAccess (for learning only).
3. Generate **Access Key ID** and **Secret Access Key**.

4. Configure AWS CLI (recommended):
   ```bash
   aws configure
   ```
   Paste your keys when prompted.

---

### Step 3: Your First Terraform Project

Create a new folder and first files.

```bash
mkdir terraform-intro
cd terraform-intro
```

Create these files:

#### 1. `providers.tf`
```hcl
terraform {
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
}

provider "aws" {
  region = "us-east-1"   # Change if you want
}
```

#### 2. `main.tf`
```hcl
resource "aws_instance" "example" {
  ami           = "ami-0c7217cdde317cfec"  # Amazon Linux 2023 in us-east-1
  instance_type = "t2.micro"

  tags = {
    Name = "Terraform-Demo"
  }
}
```

---

### Step 4: Run Your First Commands

Run these one by one and share the output:

```bash
terraform init
```

```bash
terraform plan
```

```bash
terraform apply
```

Type `yes` when it asks for confirmation.

---

**After you run these**, reply with:
- The output of `terraform version`
- Any errors you face
- Output of `terraform apply` (especially the resource creation summary)

I'll help you debug instantly and then we'll move to variables, outputs, and destroying resources.

**Ready? Go ahead and start installing + running the commands.** I'm right here with you!


**Got it! Switching to GCP.** Let's start Phase 1 with **Google Cloud Platform**.

---

### Step 1: Install Terraform (Same as before)

Run this and share the output:

```bash
terraform version
```

(If not installed yet, use the instructions from my previous message or the official site.)

---

### Step 2: Set up Google Cloud Account

1. Go to [https://console.cloud.google.com/](https://console.cloud.google.com/) and create/sign in to a **Google Cloud account** (Free Tier gives $300 credit for 90 days).
2. Create a new **project** (note down the **Project ID** — very important).
3. Enable billing for that project.
4. Install Google Cloud SDK (gcloud CLI):
   - Download from: https://cloud.google.com/sdk/docs/install

5. Authenticate:
   ```bash
   gcloud auth application-default login
   ```

   This opens a browser window — sign in with your Google account.

---

### Step 3: First GCP Terraform Project

Create a project folder:

```bash
mkdir terraform-gcp-intro
cd terraform-gcp-intro
```

#### File 1: `providers.tf`
```hcl
terraform {
  required_providers {
    google = {
      source  = "hashicorp/google"
      version = "~> 6.0"
    }
  }
}

provider "google" {
  project = "your-project-id-here"   # ← CHANGE THIS
  region  = "us-central1"
  zone    = "us-central1-a"
}
```

#### File 2: `main.tf`
```hcl
resource "google_compute_instance" "default" {
  name         = "terraform-gcp-demo"
  machine_type = "e2-micro"
  zone         = "us-central1-a"

  boot_disk {
    initialize_params {
      image = "debian-cloud/debian-12"
    }
  }

  network_interface {
    network = "default"
    access_config {
      // Ephemeral public IP
    }
  }

  tags = ["terraform-demo"]
}

output "instance_external_ip" {
  value = google_compute_instance.default.network_interface[0].access_config[0].nat_ip
}
```

**Important**: Replace `"your-project-id-here"` with your actual GCP Project ID.

---

### Step 4: Initialize and Deploy

Run these commands one by one:

```bash
terraform init
```

```bash
terraform plan
```

```bash
terraform apply
```

Type `yes` when prompted.

---

After running, reply with:
- Output of `terraform version`
- Any errors (especially during `init` or `apply`)
- The summary from `terraform apply` (how many resources added)

Once this works, we'll explore:
- Variables
- Destroying resources
- Adding more resources (like Cloud Storage, VPC, etc.)

**Go ahead and run the commands.** I'm here to help with any issues!