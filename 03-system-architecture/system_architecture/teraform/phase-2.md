**Excellent!** You've completed **Phase 1**. Now let's move to **Phase 2: Intermediate**.

---

### Phase 2: Intermediate Terraform (2–4 weeks)

**Goal**: Write clean, reusable, production-ready Terraform code.

#### Key Topics We'll Cover

1. **Modules** (Most Important in this phase)
2. **for_each** & **count**
3. **Dynamic Blocks**
4. **State Management** (Remote backend)
5. **Environment Separation** (dev/staging/prod)
6. **Best Practices** (naming, structure, etc.)

---

### Step-by-Step: Let's Build a Better Project with Modules

Create a new clean project:

```bash
mkdir terraform-gcp-intermediate
cd terraform-gcp-intermediate
```

#### Recommended Folder Structure (Start Using This)

```
terraform-gcp-intermediate/
├── main.tf
├── variables.tf
├── outputs.tf
├── providers.tf
├── terraform.tfvars
└── modules/
    ├── vpc/
    ├── compute/
    └── storage/
```

---

### 1. Create Modules

#### Module 1: `modules/vpc/main.tf`
```hcl
resource "google_compute_network" "vpc" {
  name                    = "${var.name}-vpc"
  auto_create_subnetworks = false
}

resource "google_compute_subnetwork" "subnet" {
  name          = "${var.name}-subnet"
  ip_cidr_range = var.cidr
  network       = google_compute_network.vpc.id
  region        = var.region
}

output "network_id" {
  value = google_compute_network.vpc.id
}

output "subnet_id" {
  value = google_compute_subnetwork.subnet.id
}
```

`modules/vpc/variables.tf`:
```hcl
variable "name" {}
variable "region" {}
variable "cidr" {}
```

---

#### Module 2: `modules/compute/main.tf`
```hcl
resource "google_compute_instance" "vm" {
  name         = var.name
  machine_type = var.machine_type
  zone         = var.zone

  boot_disk {
    initialize_params {
      image = var.image
    }
  }

  network_interface {
    subnetwork = var.subnet_id
    access_config {}
  }

  tags = var.tags
}

output "external_ip" {
  value = google_compute_instance.vm.network_interface[0].access_config[0].nat_ip
}
```

`modules/compute/variables.tf`:
```hcl
variable "name" {}
variable "machine_type" { default = "e2-micro" }
variable "zone" {}
variable "image" { default = "debian-cloud/debian-12" }
variable "subnet_id" {}
variable "tags" { default = [] }
```

---

### Root `main.tf`

```hcl
module "vpc" {
  source = "./modules/vpc"

  name   = "intermediate"
  region = var.region
  cidr   = "10.0.0.0/24"
}

module "vm" {
  source = "./modules/compute"

  name       = "intermediate-vm"
  zone       = "${var.region}-a"
  subnet_id  = module.vpc.subnet_id
  tags       = ["intermediate"]
}
```

---

### Next Actions for You

1. Create all the files above (copy-paste carefully).
2. Update `providers.tf`, `variables.tf`, and `terraform.tfvars` (same as before).
3. Run:
   ```bash
   terraform init
   terraform plan
   terraform apply
   ```

**Reply with the result** of `terraform plan` or any errors.

Once this works, we’ll cover:
- Remote state backend on GCP
- `for_each` for multiple instances
- Environment separation

**Ready when you are** — go create the files and run the commands! Let me know how it goes.