**Great!** Assuming you've successfully run `terraform apply` on GCP (or let me know if you faced any issues), let's continue **Phase 1 in full detail**.

### Phase 1 Complete Roadmap (Hands-on)

#### 1. Core Terraform Commands Mastery

Run and understand these:

| Command                  | Purpose                              | Try It Now |
|-------------------------|--------------------------------------|----------|
| `terraform init`        | Initialize project & download providers | Done |
| `terraform plan`        | Dry-run, see what will change        | Done |
| `terraform apply`       | Create/update resources              | Done |
| `terraform destroy`     | Delete all resources                 | **Do this now** |
| `terraform show`        | See current state                    | After apply |
| `terraform validate`    | Check configuration syntax           | - |
| `terraform fmt`         | Format code nicely                   | - |

**Action**: After your current instance is running, run:
```bash
terraform destroy
```
Then recreate it with `terraform apply` again.

---

#### 2. Add Variables (Best Practice)

Create `variables.tf`:

```hcl
variable "project_id" {
  description = "GCP Project ID"
  type        = string
}

variable "region" {
  default = "us-central1"
}

variable "instance_name" {
  default = "terraform-demo"
}
```

Update `providers.tf`:

```hcl
provider "google" {
  project = var.project_id
  region  = var.region
}
```

Update `main.tf` to use variables:

```hcl
resource "google_compute_instance" "default" {
  name         = var.instance_name
  machine_type = "e2-micro"
  zone         = "${var.region}-a"

  # ... rest same
}
```

Create `terraform.tfvars`:

```hcl
project_id = "your-actual-project-id"
```

Now run:
```bash
terraform apply
```

---

#### 3. Outputs & Data Sources

Add more outputs in `main.tf`:

```hcl
output "instance_name" {
  value = google_compute_instance.default.name
}

output "external_ip" {
  value = google_compute_instance.default.network_interface[0].access_config[0].nat_ip
}

output "ssh_command" {
  value = "ssh -i ~/.ssh/id_rsa ${google_compute_instance.default.name}"
}
```

---

#### 4. Important Concepts to Understand

- **Declarative vs Imperative** — You declare *desired state*, Terraform figures out how to reach it.
- **State File** (`terraform.tfstate`) — Never commit this to Git!
- **Providers** — Plugins that talk to GCP, AWS, etc.
- **Resources** — The actual things you create (compute instance, bucket, etc.).
- **Idempotency** — Running `apply` multiple times gives same result.

---

### Next Mini Project (End of Phase 1)

Let's build something more useful:

Add a **Cloud Storage Bucket** + **VPC Network** to your configuration.

Would you like me to:
1. Give you the full updated code for this improved project?
2. Explain how to use **modules** early?
3. Move to **Phase 2 (Intermediate)** now?

**Reply with what you want next**, and paste any output/errors from your current setup so I can guide precisely.  

Keep going — you're doing well! 💪