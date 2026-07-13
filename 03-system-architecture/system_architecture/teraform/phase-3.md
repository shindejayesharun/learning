**Phase 3: Advanced Terraform** 🔥

Now that you have modules working (or after you finish the intermediate project), we move to **Advanced** level.

### Phase 3 Topics

1. **Remote State + Backend** (Critical for real use)
2. **State Management** (`import`, `move`, `taint`)
3. **Advanced Features** (`for_each`, dynamic blocks, locals, functions)
4. **CI/CD Integration**
5. **Security & Best Practices**
6. **Testing & Validation**

---

### 1. Remote State Backend (GCP)

**Never use local state in production.**

Add this to your `providers.tf` or create `backend.tf`:

```hcl
terraform {
  backend "gcs" {
    bucket = "your-terraform-state-bucket"  # Create this bucket first in GCP
    prefix = "terraform/state"
  }
}
```

**Steps**:
1. Create a GCS bucket in your GCP project.
2. Grant proper IAM permissions.
3. Run `terraform init` again (it will migrate state).

---

### 2. Advanced Code Patterns

Update your `main.tf` with these powerful features:

```hcl
locals {
  common_tags = {
    Environment = var.environment
    ManagedBy   = "Terraform"
    Project     = "Learning"
  }
}

variable "environment" {
  default = "dev"
}

# Create multiple VMs using for_each
module "vms" {
  for_each = toset(["app1", "app2", "db"])

  source = "./modules/compute"

  name       = "${each.key}-${var.environment}"
  zone       = "${var.region}-a"
  subnet_id  = module.vpc.subnet_id
  tags       = [each.key, var.environment]
}
```

---

### 3. Dynamic Blocks Example (Firewall Rules)

```hcl
resource "google_compute_firewall" "allow" {
  name    = "allow-${var.environment}"
  network = module.vpc.network_id

  dynamic "allow" {
    for_each = ["80", "443", "22"]
    content {
      protocol = "tcp"
      ports    = [allow.value]
    }
  }

  source_ranges = ["0.0.0.0/0"]
}
```

---

### Your Next Task (Advanced Project)

Build a **complete small environment**:
- VPC + Subnet
- Multiple Compute Instances using `for_each`
- Cloud Storage Bucket
- Firewall Rules
- Outputs for everything important

Would you like me to give you the **full code structure** for this advanced project right now?

Or do you want to focus on one specific advanced topic first (e.g., remote backend, CI/CD, or security)?

**Tell me**:
- Are you done with the modules project?
- Which topic do you want to dive deep into first?

Let’s keep the momentum going! What's your preference?