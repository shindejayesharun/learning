# AWS Core Services: IAM, EC2, S3 & VPC Architecture

---

## 1. Amazon VPC Architecture (Virtual Private Cloud)

A Virtual Private Cloud (VPC) provides isolated virtual network infrastructure in the AWS Cloud.

```
+-----------------------------------------------------------------------------------+
| AWS Region (us-east-1)                                                            |
| +-------------------------------------------------------------------------------+ |
| | VPC (10.0.0.0/16)                                                             | |
| |  +-----------------------------------+   +----------------------------------+ | |
| |  | Availability Zone A (us-east-1a)   |   | Availability Zone B (us-east-1b) | | |
| |  | +-------------------------------+ |   | +------------------------------+ | | |
| |  | | Public Subnet (10.0.1.0/24)  | |   | | Public Subnet (10.0.2.0/24) | | | |
| |  | |  [ALB / Internet Gateway]     | |   | |  [NAT Gateway]               | | | |
| |  | +-------------------------------+ |   | +------------------------------+ | | |
| |  | +-------------------------------+ |   | +------------------------------+ | | |
| |  | | Private Subnet (10.0.10.0/24)| |   | | Private Subnet (10.0.20.0/24)| | | |
| |  | |  [EC2 Application Servers]    | |   | |  [RDS Multi-AZ Standby]      | | | |
| |  | +-------------------------------+ |   | +------------------------------+ | | |
| |  +-----------------------------------+   +----------------------------------+ | |
| +-------------------------------------------------------------------------------+ |
+-----------------------------------------------------------------------------------+
```

---

## 2. AWS IAM Security Patterns & Least Privilege JSON Policies

AWS IAM uses JSON policy documents to control permissions.

### 2.1 Least Privilege S3 Read/Write Policy Example

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "AllowS3BucketListing",
      "Effect": "Allow",
      "Action": [
        "s3:ListBucket"
      ],
      "Resource": "arn:aws:s3:::my-production-data-bucket"
    },
    {
      "Sid": "AllowReadWriteSpecificPrefix",
      "Effect": "Allow",
      "Action": [
        "s3:GetObject",
        "s3:PutObject",
        "s3:DeleteObject"
      ],
      "Resource": "arn:aws:s3:::my-production-data-bucket/app-logs/*"
    }
  ]
}
```

---

## 3. Amazon EC2 & Auto Scaling Group Setup

### 3.1 Python Boto3 Script: Launching Secured EC2 Instance

```python
import boto3

ec2_client = boto3.client('ec2', region_name='us-east-1')

def create_secure_ec2_instance():
    # 1. Create Security Group
    sg_response = ec2_client.create_security_group(
        GroupName='web-server-sg',
        Description='Allow HTTP inbound traffic',
        VpcId='vpc-0a1b2c3d4e5f6g7h8'
    )
    security_group_id = sg_response['GroupId']

    # 2. Add Inbound Rule (Allow Port 80 from VPC CIDR)
    ec2_client.authorize_security_group_ingress(
        GroupId=security_group_id,
        IpPermissions=[
            {
                'IpProtocol': 'tcp',
                'FromPort': 80,
                'ToPort': 80,
                'IpRanges': [{'CidrIp': '10.0.0.0/16'}]
            }
        ]
    )

    # 3. Launch EC2 Instance with IAM Role Profile & User Data
    user_data_script = """#!/bin/bash
    sudo yum update -y
    sudo yum install -y python3-pip
    pip3 install fastapi uvicorn
    """

    instance = ec2_client.run_instances(
        ImageId='ami-0c55b159cbfafe1f0',  # Amazon Linux 2023
        InstanceType='t3.micro',
        MinCount=1,
        MaxCount=1,
        KeyName='my-ec2-ssh-key',
        SecurityGroupIds=[security_group_id],
        SubnetId='subnet-0123456789abcdef0',
        UserData=user_data_script,
        IamInstanceProfile={'Name': 'EC2-S3-ReadAccess-Profile'},
        TagSpecifications=[
            {
                'ResourceType': 'instance',
                'Tags': [{'Key': 'Environment', 'Value': 'Production'}]
            }
        ]
    )
    
    print(f"Launched Instance ID: {instance['Instances'][0]['InstanceId']}")

if __name__ == "__main__":
    create_secure_ec2_instance()
```

---

## 4. Amazon S3 Bucket Security & Boto3 Operations

```python
import boto3

s3_client = boto3.client('s3')

def configure_secure_s3_bucket(bucket_name: str):
    # 1. Create S3 Bucket
    s3_client.create_bucket(Bucket=bucket_name)

    # 2. Enable Server-Side Encryption (SSE-S3 AES-256)
    s3_client.put_bucket_encryption(
        Bucket=bucket_name,
        ServerSideEncryptionConfiguration={
            'Rules': [{
                'ApplyServerSideEncryptionByDefault': {
                    'SSEAlgorithm': 'AES256'
                }
            }]
        }
    )

    # 3. Block Public Access
    s3_client.put_public_access_block(
        Bucket=bucket_name,
        PublicAccessBlockConfiguration={
            'BlockPublicAcls': True,
            'IgnorePublicAcls': True,
            'BlockPublicPolicy': True,
            'RestrictPublicBuckets': True
        }
    )

    print(f"Bucket '{bucket_name}' configured with encryption and blocked public access.")

def generate_presigned_upload_url(bucket_name: str, object_name: str, expiration=3600) -> str:
    """Generate a secure pre-signed URL for direct client S3 file uploads without AWS credentials."""
    response = s3_client.generate_presigned_url(
        'put_object',
        Params={'Bucket': bucket_name, 'Key': object_name},
        ExpiresIn=expiration
    )
    return response
```
