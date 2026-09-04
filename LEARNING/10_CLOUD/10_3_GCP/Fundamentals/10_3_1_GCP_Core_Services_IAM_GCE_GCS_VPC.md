# Google Cloud Platform (GCP) Core Services: IAM, GCE, GCS & Global VPC

---

## 1. GCP Global Virtual Private Cloud (VPC) Architecture

Unlike AWS regional VPCs, GCP VPCs are **Global** resources spanning all Google datacenter regions worldwide.

```
+-----------------------------------------------------------------------------------+
| GCP Global VPC (10.0.0.0/16)                                                      |
|                                                                                   |
|  +-------------------------------------+   +------------------------------------+ |
|  | Subnet: us-central1 (10.0.1.0/24)   |   | Subnet: europe-west1 (10.0.2.0/24) | |
|  | [GCE Instances / GKE Nodes]         |   | [GCE Instances / GKE Nodes]        | |
|  +------------------+------------------+   +-----------------+------------------+ |
|                     |                                        |                    |
|                     +-------------------+--------------------+                    |
|                                         |                                         |
|                          [Google Internal Backbone Fiber]                         |
|                                         |                                         |
|                        [Cloud NAT & Global Load Balancer]                         |
+-----------------------------------------------------------------------------------+
```

---

## 2. GCP IAM Resource Hierarchy & Service Account Workload Identity

Permissions cascade downward across the GCP hierarchy:

$$\text{Organization} \longrightarrow \text{Folder} \longrightarrow \text{Project} \longrightarrow \text{Resource}$$

```python
from google.cloud import resourcemanager_v3
from google.cloud import iam_admin_v1

def audit_project_iam_policy(project_id: str):
    """Fetch and print project-level IAM bindings."""
    client = resourcemanager_v3.ProjectsClient()
    request = resourcemanager_v3.GetIamPolicyRequest(resource=f"projects/{project_id}")
    policy = client.get_iam_policy(request=request)

    print(f"--- IAM Policy Audit for {project_id} ---")
    for binding in policy.bindings:
        print(f"Role: {binding.role}")
        for member in binding.members:
            print(f"  - Member: {member}")

if __name__ == "__main__":
    audit_project_iam_policy("my-gcp-prod-project")
```

---

## 3. Google Compute Engine (GCE) Instance Provisioning (Python SDK)

```python
from google.cloud import compute_v1

def create_gce_instance(project_id: str, zone: str, instance_name: str):
    instance_client = compute_v1.InstancesClient()

    # Define boot disk (Debian 12)
    disk = compute_v1.AttachedDisk()
    initialize_params = compute_v1.AttachedDiskInitializeParams()
    initialize_params.source_image = "projects/debian-cloud/global/images/family/debian-12"
    initialize_params.disk_size_gb = 50
    disk.initialize_params = initialize_params
    disk.auto_delete = True
    disk.boot = True

    # Define network interface (Default VPC with ephemeral public IP)
    network_interface = compute_v1.NetworkInterface()
    network_interface.name = "global/networks/default"
    access_config = compute_v1.AccessConfig()
    access_config.name = "External NAT"
    access_config.type_ = "ONE_TO_ONE_NAT"
    network_interface.access_configs = [access_config]

    # Service Account with minimal Cloud Storage read scope
    service_account = compute_v1.ServiceAccount()
    service_account.email = f"gce-app-sa@{project_id}.iam.gserviceaccount.com"
    service_account.scopes = ["https://www.googleapis.com/auth/devstorage.read_only"]

    # Assemble instance config
    instance = compute_v1.Instance()
    instance.name = instance_name
    instance.machine_type = f"zones/{zone}/machineTypes/n2-standard-2"
    instance.disks = [disk]
    instance.network_interfaces = [network_interface]
    instance.service_accounts = [service_account]

    operation = instance_client.insert(project_id=project_id, zone=zone, instance_resource=instance)
    print(f"Instance insertion operation initiated: {operation.name}")

if __name__ == "__main__":
    create_gce_instance("my-gcp-prod-project", "us-central1-a", "api-worker-01")
```

---

## 4. Google Cloud Storage (GCS) Operations & Lifecycle Management

```python
from google.cloud import storage

def create_secure_gcs_bucket(bucket_name: str, project_id: str):
    storage_client = storage.Client(project=project_id)
    
    # 1. Create Bucket
    bucket = storage_client.bucket(bucket_name)
    bucket.storage_class = "STANDARD"
    new_bucket = storage_client.create_bucket(bucket, location="US")

    # 2. Enforce Uniform Bucket-Level Access (Disable Legacy ACLs)
    new_bucket.iam_configuration.uniform_bucket_level_access.enabled = True
    
    # 3. Add Object Lifecycle Rule (Delete objects after 90 days)
    lifecycle_rule = {
        "action": {"type": "Delete"},
        "condition": {"age": 90}
    }
    new_bucket.lifecycle_rules = [lifecycle_rule]
    new_bucket.patch()

    print(f"GCS Bucket '{bucket_name}' created securely with Uniform Access Control.")

def generate_gcs_signed_url(bucket_name: str, blob_name: str) -> str:
    """Generate V4 Signed URL for direct GCS file download without public access."""
    storage_client = storage.Client()
    bucket = storage_client.bucket(bucket_name)
    blob = bucket.blob(blob_name)

    url = blob.generate_signed_url(
        version="v4",
        expiration=3600,  # 1 hour
        method="GET"
    )
    return url
```
