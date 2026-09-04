# AWS Serverless & Container Services: Lambda, ECS, EKS & CloudWatch

---

## 1. AWS Lambda Architecture & Lifecycle

Lambda executes event-driven code in isolated MicroVM containers (Firecracker).

```
+-----------------------------------------------------------------------------------+
|                              AWS Lambda Lifecycle                                 |
+-----------------------------------------------------------------------------------+
|  Cold Start:                                                                      |
|  1. Download Code / Image -> 2. Start MicroVM -> 3. Run Init Code (Outside Handler)|
+-----------------------------------------------------------------------------------+
|  Warm Start (Reused Container):                                                   |
|  4. Execute Handler Code -> 5. Freeze Container (Wait for Next Event)             |
+-----------------------------------------------------------------------------------+
```

---

## 2. Serverless Lambda Handler with DynamoDB Integration (Python)

```python
import os
import json
import boto3
from botocore.exceptions import ClientError

# Global initialization (Runs during Cold Start init phase)
dynamodb = boto3.resource('dynamodb')
TABLE_NAME = os.getenv("DYNAMODB_TABLE", "user-orders")
table = dynamodb.Table(TABLE_NAME)

def lambda_handler(event, context):
    """
    AWS Lambda entry point for API Gateway HTTP Proxy event.
    """
    print(f"Request ID: {context.aws_request_id}")
    print(f"Remaining Time (ms): {context.get_remaining_time_in_millis()}")

    try:
        body = json.loads(event.get('body', '{}'))
        order_id = body.get('order_id')
        user_id = body.get('user_id')
        amount = body.get('amount')

        if not order_id or not user_id:
            return {
                "statusCode": 400,
                "body": json.dumps({"error": "Missing required fields: order_id, user_id"})
            }

        # Put item into DynamoDB
        table.put_item(
            Item={
                'order_id': order_id,
                'user_id': user_id,
                'amount': str(amount),
                'status': 'PENDING'
            }
        )

        return {
            "statusCode": 201,
            "headers": {"Content-Type": "application/json"},
            "body": json.dumps({"message": "Order created successfully", "order_id": order_id})
        }

    except ClientError as e:
        print(f"DynamoDB Error: {e.response['Error']['Message']}")
        return {
            "statusCode": 500,
            "body": json.dumps({"error": "Internal Server Error"})
        }
```

---

## 3. Container Orchestration: ECS vs EKS Comparison

```
+------------------------------------------------------------------------------------+
|                         Amazon ECS vs Amazon EKS                                   |
+------------------------------------------------------------------------------------+
| Feature                | Amazon ECS                      | Amazon EKS              |
+------------------------+---------------------------------+-------------------------+
| Architecture           | AWS Proprietary Orchestrator    | Upstream Kubernetes     |
| Complexity             | Low (Native AWS integration)    | Moderate / High         |
| Compute Launch Types   | AWS Fargate & EC2               | AWS Fargate & EC2       |
| Configuration Unit     | Task Definitions (JSON)         | Kubernetes Manifests    |
| Portability            | Locked to AWS                   | High (Any K8s cluster)  |
+------------------------------------------------------------------------------------+
```

---

## 4. Amazon ECS Task Definition JSON (Fargate Launch Type)

```json
{
  "family": "payment-api-task",
  "networkMode": "awsvpc",
  "requiresCompatibilities": ["FARGATE"],
  "cpu": "512",
  "memory": "1024",
  "executionRoleArn": "arn:aws:iam::123456789012:role/ecsTaskExecutionRole",
  "taskRoleArn": "arn:aws:iam::123456789012:role/paymentApiTaskRole",
  "containerDefinitions": [
    {
      "name": "payment-api",
      "image": "123456789012.dkr.ecr.us-east-1.amazonaws.com/payment-api:v1.2.0",
      "essential": true,
      "portMappings": [
        {
          "containerPort": 8000,
          "hostPort": 8000,
          "protocol": "tcp"
        }
      ],
      "environment": [
        { "name": "ENV", "value": "production" }
      ],
      "logConfiguration": {
        "logDriver": "awslogs",
        "options": {
          "awslogs-group": "/ecs/payment-api",
          "awslogs-region": "us-east-1",
          "awslogs-stream-prefix": "ecs"
        }
      }
    }
  ]
}
```
