# 9.3.4 Open-Source Local Inference Deep Dive

Running open-weights models locally or in a private cloud requires optimizing memory throughput, batching, and quantization. This guide covers local serving runtimes (**Ollama**, **vLLM**, and **TGI**) and the systems concepts behind **PagedAttention** and **GGUF** quantization.

---

## 9.3.4.1 Ollama

Ollama is a lightweight, packaged engine that enables running open models locally on macOS, Linux, and Windows.

### 1. Core CLI Commands
*   `ollama pull <model_name>`: Downloads model weights (e.g., `ollama pull llama3:8b`).
*   `ollama run <model_name>`: Starts an interactive REPL chat session in the terminal.
*   `ollama serve`: Starts the background server process, hosting a local REST API endpoint on port `11434`.

### 2. Modelfile Configuration
A `Modelfile` defines custom system instructions, parameters, and model templates. It behaves similarly to a Dockerfile:

```dockerfile
# Specify base model
FROM llama3:8b

# Configure generation parameters
PARAMETER temperature 0.2
PARAMETER num_ctx 8192

# Define system prompt
SYSTEM """
You are a secure coding assistant. Only respond with code blocks and minimal commentary.
"""
```

*   **Build command**: `ollama create secure-coder -f ./Modelfile`
*   **Run command**: `ollama run secure-coder`

### 3. Python SDK Integration
Ollama hosts an OpenAI-compatible endpoint, making integration simple:

```python
from ollama import Client

client = Client(host='http://localhost:11434')

response = client.chat(
    model='llama3:8b',
    messages=[
        {'role': 'user', 'content': 'Explain the difference between thread and process.'}
    ]
)
print(response['message']['content'])
```

---

## 9.3.4.2 vLLM (Virtual Large Language Model)

vLLM is a high-throughput, low-latency LLM serving engine. Its performance is powered by **PagedAttention**, an algorithm that resolves KV cache memory bottlenecks.

### 1. PagedAttention
Traditional KV caches allocate contiguous VRAM blocks for a sequence. Because context lengths are dynamic, this causes:
*   **Internal Fragmentation**: Reserving space for maximum context that is never fully filled (up to 60-80% VRAM waste).
*   **PagedAttention Solution**: Inspired by Virtual Memory page translation in operating systems, PagedAttention partitions the KV cache into non-contiguous physical memory pages. A page table maps logical tokens to physical VRAM blocks, allowing dynamic memory allocation as generation proceeds. This reduces VRAM waste to nearly 0%, enabling up to **24x higher throughput** through larger batch sizes.

```
Logical KV Cache:  [ Token 0-3 ] ──► [ Token 4-7 ] ──► [ Token 8-11 ]
                         │                  │                  │ (Mapped via Page Table)
                         ▼                  ▼                  ▼
Physical VRAM Pages:   Page 4             Page 12            Page 9  (Non-contiguous VRAM blocks)
```

### 2. Serving with OpenAI-compatible API
Start a vLLM server sharded across multiple GPUs using Tensor Parallelism:

```bash
python -m vllm.entrypoints.openai.api_server \
    --model meta-llama/Meta-Llama-3-8B-Instruct \
    --tensor-parallel-size 2 \
    --port 8000 \
    --gpu-memory-utilization 0.90 \
    --max-model-len 8192
```

*   `--tensor-parallel-size 2`: Shards the weights across 2 GPUs to handle models larger than a single GPU's VRAM.

### 3. Python Inference client calling vLLM
Because vLLM replicates the OpenAI API specification, you can reuse the standard OpenAI client:

```python
from openai import OpenAI

client = OpenAI(
    base_url="http://localhost:8000/v1",
    api_key="token-not-needed"
)

completion = client.chat.completions.create(
    model="meta-llama/Meta-Llama-3-8B-Instruct",
    messages=[{"role": "user", "content": "Explain PagedAttention in 2 sentences."}]
)
print(completion.choices[0].message.content)
```

---

## 9.3.4.3 Text Generation Inference (TGI)

TGI is Hugging Face's enterprise-grade local serving container written in Rust.
*   **Key Features**: Continuous batching (merging requests dynamically during generation), FlashAttention (optimized attention kernels), token streaming, and speculative decoding.
*   **Docker Run Configuration**:

```bash
docker run --gpus all --shm-size 1g -p 8080:80 \
    -v $PWD/data:/data ghcr.io/huggingface/text-generation-inference:latest \
    --model-id meta-llama/Meta-Llama-3-8B-Instruct
```

---

## 9.3.4.4 Quantization & GGUF

Quantization is the process of compressing neural network weights by converting them from floating-point representations (FP16/BF16 - 2 bytes per weight) to low-precision integers (INT8/INT4).

### 1. GGUF (GPT-Generated Unified Format)
GGUF is a binary file format optimized for single-file model sharing and fast loading on CPUs/GPUs using `llama.cpp`.
*   **Key Advantage**: Supports **CPU Offloading**. If a model requires 16GB of VRAM but your GPU only has 12GB, `llama.cpp` can load 30 layers to VRAM and run the remaining 10 layers on system RAM (CPU), allowing models to execute on standard consumer hardware.

### 2. Quantization Levels & Sizing
Below is the performance-to-size trade-off matrix for a standard 7B parameter model (Base size in FP16 = ~14.0 GB):

| Quantization Level | Bits per Parameter | Compressed File Size | Perplexity Loss | Use Case |
| :--- | :--- | :--- | :--- | :--- |
| **Q8_0** | 8.5 bits | ~7.7 GB | Extremely Low | High-precision inference where VRAM permits. |
| **Q5_K_M** | 5.5 bits | ~4.8 GB | Very Low | Recommended balance of speed, size, and perplexity. |
| **Q4_K_M** | 4.8 bits | ~4.3 GB | Low | Best for standard consumer hardware (16GB RAM/VRAM). |
| **Q2_K** | 2.6 bits | ~2.9 GB | Significant | Only used when memory is extremely constrained. |

### 3. Running Quantized Models with llama.cpp
Install and run GGUF models directly in terminal:

```bash
# Build llama.cpp
git clone https://github.com/ggerganov/llama.cpp
cd llama.cpp && make

# Run inference with CPU offloading (offload 30 layers to GPU)
./main -m ./models/llama3-8b-q4_k_m.gguf -p "What is the capital of France?" -n 128 -ngl 30
```

*   `-ngl 30` (Number of GPU Layers): Offloads 30 layers of the Transformer stack to GPU VRAM, running the rest on the CPU.
