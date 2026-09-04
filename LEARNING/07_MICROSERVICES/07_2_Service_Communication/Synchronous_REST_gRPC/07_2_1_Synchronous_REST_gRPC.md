# Microservices: Synchronous Communication (REST vs gRPC)

Comparing RESTful JSON HTTP APIs with high-performance gRPC Protocol Buffers over HTTP/2.

---

## 1. REST vs gRPC Comparison

| Metric | RESTful HTTP/1.1 | gRPC (HTTP/2) |
| :--- | :--- | :--- |
| **Protocol** | HTTP/1.1 (JSON Text payload) | HTTP/2 (Protobuf Binary payload) |
| **Performance** | Medium (Text parsing & overhead) | **Ultra High** (Binary serialization, multiplexing) |
| **Streaming** | Limited (SSE/WebSockets) | **Native Bi-directional Streaming** |
| **Contract Strictness** | Optional OpenAPI / Swagger | **Mandatory Strict `.proto` Contracts** |
| **Use Cases** | External Client APIs, Web Apps | High-speed Internal Microservice Communication |

---

## 2. Defining gRPC Contracts (`user_service.proto`)

```protobuf
syntax = "proto3";

package user;

service UserService {
  rpc GetUser (UserRequest) returns (UserResponse);
  rpc StreamUsers (UserRequest) returns (stream UserResponse);
}

message UserRequest {
  int32 user_id = 1;
}

message UserResponse {
  int32 user_id = 1;
  string username = 2;
  string email = 3;
}
```

---

## 3. Python gRPC Server Implementation

```python
import grpc
from concurrent import futures
import user_service_pb2
import user_service_pb2_grpc

class UserServiceServicer(user_service_pb2_grpc.UserServiceServicer):
    def GetUser(self, request, context):
        return user_service_pb2.UserResponse(
            user_id=request.user_id,
            username="alice",
            email="alice@example.com"
        )

def serve():
    server = grpc.server(futures.ThreadPoolExecutor(max_workers=10))
    user_service_pb2_grpc.add_UserServiceServicer_to_server(UserServiceServicer(), server)
    server.add_insecure_port('[::]:50051')
    server.start()
    server.wait_for_termination()

if __name__ == '__main__':
    serve()
```
