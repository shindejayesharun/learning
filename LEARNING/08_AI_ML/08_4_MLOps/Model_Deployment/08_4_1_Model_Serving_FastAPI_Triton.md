# MLOps: Model Serving (FastAPI, ONNX Runtime & Triton)

Deploying machine learning models for production inference using FastAPI, ONNX Runtime optimization, and NVIDIA Triton Inference Server.

---

## 1. High-Speed Inference with ONNX Runtime & FastAPI

Converting PyTorch / Scikit-Learn models to Open Neural Network Exchange (ONNX) format for cross-platform CPU/GPU inference speedups.

```python
import onnxruntime as ort
import numpy as np
from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI(title="ML Model Inference API")

# Load ONNX Session on Startup
session = ort.InferenceSession("model.onnx", providers=["CUDAExecutionProvider", "CPUExecutionProvider"])
input_name = session.get_inputs()[0].name

class PredictRequest(BaseModel):
    features: list[float]

@app.post("/predict")
async def predict(req: PredictRequest):
    input_data = np.array([req.features], dtype=np.float32)
    outputs = session.run(None, {input_name: input_data})
    prediction = outputs[0].tolist()
    return {"prediction": prediction}
```

---

## 2. NVIDIA Triton Inference Server

- Multi-framework model serving (PyTorch, TensorFlow, TensorRT, ONNX).
- Dynamic Batching & Concurrent Model Execution across GPU instances.
- High performance gRPC & HTTP/REST inference endpoints.
