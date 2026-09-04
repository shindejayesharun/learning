# Terraform HCL, State Management, Reusable Modules & Multi-Cloud Provisioning

---

## 1. Terraform Architecture & Remote State Locking

Terraform maintains state in `terraform.tfstate` to map declarative code to real-world infrastructure IDs.

```
                  +-----------------------------------+
                  |   Terraform Configuration (.tf)   |
                  +-----------------+-----------------+
                                    |
                                    v
                  +-----------------------------------+
                  |      terraform plan / apply       |
                  +--------+-----------------+--------+
                           |                 |
            +--------------+                 +--------------+
            | Read                           | Acquire Lock / Write
            v                                v
  +-------------------+             +-------------------+
  | S3 / GCS Backend  |             | DynamoDB Table    |
  | (State Storage)   |             | (State Lock)      |
  +-------------------+             +-------------------+
```

---

## 2. Terraform S3 + DynamoDB Remote State Configuration (`backend.tf`)

```hcl
terraform {
  required_version = ">= 1.5.0"
  
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }

  backend "s3" {
    bucket         = "mycompany-terraform-states-prod"
    key            = "production/infrastructure/terraform.tfstate"
    region         = "us-east-1"
    encrypt        = true
    dynamodb_table = "terraform-state-lock"
  }
}

provider "aws" {
  region = var.aws_region

  default_tags {
    tags = {
      Environment = var.environment
      ManagedBy   = "Terraform"
    }
  }
}
```

---

## 3. Production Modular Terraform Architecture: AWS VPC & EKS Cluster

### 3.1 Modular File Structure

```
terraform-root/
├── main.tf
├── variables.tf
├── outputs.tf
├── backend.tf
└── modules/
    └── vpc/
        ├── main.tf
        ├── variables.tf
        └── outputs.tf
```

### 3.2 Child Module (`modules/vpc/main.tf`)

```hcl
variable "vpc_cidr" {
  type        = string
  description = "CIDR block for VPC"
}

variable "public_subnet_cidrs" {
  type        = list(string)
  description = "CIDR blocks for Public Subnets"
}

resource "aws_vpc" "main" {
  cidr_block           = var.vpc_cidr
  enable_dns_hostnames = true
  enable_dns_support   = true

  tags = {
    Name = "prod-vpc"
  }
}

resource "aws_subnet" "public" {
  count                   = length(var.public_subnet_cidrs)
  vpc_id                  = aws_vpc.main.id
  cidr_block              = var.public_subnet_cidrs[count.index]
  map_public_ip_on_launch = true

  tags = {
    Name = "public-subnet-${count.index + 1}"
  }
}

output "vpc_id" {
  value       = aws_vpc.main.id
  description = "The ID of the VPC"
}
```

### 3.3 Root Module Call (`main.tf`)

```hcl
module "production_vpc" {
  source = "./modules/vpc"

  vpc_cidr            = "10.0.0.0/16"
  public_subnet_cidrs = ["10.0.1.0/24", "10.0.2.0/24"]
}

output "vpc_id" {
  value = module.production_vpc.vpc_id
}
```
