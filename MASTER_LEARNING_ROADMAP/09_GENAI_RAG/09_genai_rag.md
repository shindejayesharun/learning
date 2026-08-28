```markdown
# 09_GENAI_RAG - Master Index

---

## 9.1 GenAI Fundamentals

9.1.1 What_is_GenAI
  9.1.1.1 Definition of Generative AI
  9.1.1.2 Generative vs Discriminative Models
  9.1.1.3 History and Evolution
  9.1.1.4 Current State of GenAI
  9.1.1.5 GenAI Landscape Overview

9.1.2 LLM_Architecture_Deep_Dive
  9.1.2.1 GPT_Architecture
    9.1.2.1.1 Decoder-Only Transformer
    9.1.2.1.2 Autoregressive Generation
    9.1.2.1.3 Token Embedding + Positional Encoding
    9.1.2.1.4 Layer Stack (N Layers)
    9.1.2.1.5 Final Layer Norm + Linear + Softmax
    9.1.2.1.6 Parameter Count Breakdown
    9.1.2.1.7 Compute Requirements
  9.1.2.2 LLaMA_Architecture
    9.1.2.2.1 Differences from GPT
    9.1.2.2.2 RMSNorm vs LayerNorm
    9.1.2.2.3 RoPE Positional Encoding
    9.1.2.2.4 SwiGLU Activation
    9.1.2.2.5 No Bias in Attention/FFN
    9.1.2.2.6 Rotary Embedding Details
    9.1.2.2.7 Grouped Query Attention (GQA)
  9.1.2.3 Mistral_Architecture
    9.1.2.3.1 Sliding Window Attention
    9.1.2.3.2 GQA Details
    9.1.2.3.3 SWA Implementation
    9.1.2.3.4 Cache Optimization
  9.1.2.4 Model_Size_Comparison
    9.1.2.4.1 Parameter Counts (7B, 13B, 34B, 70B, 8x7B, 8x22B)
    9.1.2.4.2 Context Window Sizes
    9.1.2.4.3 Training Data Size
    9.1.2.4.4 Training Compute
    9.1.2.4.5 Benchmark Comparisons
    9.1.2.4.6 Cost Comparison

9.1.3 Tokenization
  9.1.3.1 BPE
    9.1.3.1.1 Byte-Pair Encoding Algorithm
    9.1.3.1.2 Merge Rules
    9.1.3.1.3 Vocabulary Building
    9.1.3.1.4 Encoding Process
    9.1.3.1.5 Decoding Process
  9.1.3.2 WordPiece
    9.1.3.2.1 Algorithm
    9.1.3.2.2 ## Prefix for Subwords
    9.1.3.2.3 vs BPE
  9.1.3.3 SentencePiece
    9.1.3.3.1 Language-Independent
    9.1.3.3.2 Treats Input as Raw Text
    9.1.3.3.3 Training BPE/Unigram
    9.1.3.3.4 Used by LLaMA, Mistral
  9.1.3.4 Unigram
    9.1.3.4.1 Probabilistic Model
    9.1.3.4.2 Loss Calculation
    9.1.3.4.3 Pruning Vocabulary
  9.1.3.5 Tiktoken (OpenAI)
    9.1.3.5.1 BPE Implementation in Rust
    9.1.3.5.2 Encoding Models (cl100k_base, p50k_base)
    9.1.3.5.3 Token Counting
    9.1.3.5.4 Special Tokens
  9.1.3.6 SentencePiece in Practice
    9.1.3.6.1 Loading Tokenizer
    9.1.3.6.2 Encode/Decode
    9.1.3.6.3 Batch Encoding
    9.1.3.6.4 Handling Special Tokens

9.1.4 Training_Process
  9.1.4.1 Pre_training
    9.1.4.1.1 Objective (Next Token Prediction)
    9.1.4.1.2 Training Data (Common Crawl, Web, Books, Code)
    9.1.4.1.3 Data Cleaning and Filtering
    9.1.4.1.4 Data Deduplication
    9.1.4.1.5 Data Mixing Ratios
    9.1.4.1.6 Training Infrastructure (GPU Clusters)
    9.1.4.1.7 Distributed Training (FSDP, DeepSpeed ZeRO)
    9.1.4.1.8 Training Duration
    9.1.4.1.9 Training Cost Estimation
    9.1.4.1.10 Checkpointing
  9.1.4.2 Instruction_Tuning
    9.1.4.2.1 Why Instruction Tuning
    9.1.4.2.2 Instruction Dataset Formats
    9.1.4.2.3 Dataset Sources (Alpaca, Open-Orca, Dolly, ShareGPT)
    9.1.4.2.4 Dataset Quality
    9.1.4.2.5 Chat Template Formatting
    9.1.4.2.6 Training Process (SFT)
    9.1.4.2.7 Learning Rate for SFT
    9.1.4.2.8 Epochs for SFT
  9.1.4.3 RLHF
    9.1.4.3.1 Why RLHF
    9.1.4.3.2 Step 1: Supervised Fine-Tuning
    9.1.4.3.3 Step 2: Reward Model Training
      9.1.4.3.3.1 Preference Dataset (Chosen vs Rejected)
      9.1.4.3.3.2 Bradley-Terry Model
      9.1.4.3.3.3 Training the Reward Model
      9.1.4.3.3.4 Reward Model Evaluation
    9.1.4.3.4 Step 3: PPO Training
      9.1.4.3.4.1 Policy Model
      9.1.4.3.4.2 Reference Model (Frozen)
      9.1.4.3.4.3 Value Model
      9.1.4.3.4.4 KL Penalty Term
      9.1.4.3.4.5 Advantage Estimation
      9.1.4.3.4.6 PPO Clip Objective
      9.1.4.3.4.7 Training Loop
    9.1.4.3.5 RLHF Challenges
      9.1.4.3.5.1 Reward Hacking
      9.1.4.3.5.2 Reward Model Overfitting
      9.1.4.3.5.3. Training Instability
      9.1.4.3.5.4. High Compute Cost
  9.1.4.4 DPO
    9.1.4.4.1 What is DPO
    9.1.4.4.2 No Explicit Reward Model
    9.1.4.4.3 DPO Objective Function
    9.1.4.4.4 Derivation from RLHF
    9.1.4.4.5 Implementation
    9.1.4.4.6 vs RLHF (Simpler, Stable)
    9.1.4.4.7 DPO Variants (IPO, KTO, ORPO, SimPO)
  9.1.4.5 Constitutional_AI
    9.1.4.5.1 AI Self-Critique
    9.1.4.5.2 Principles
    9.1.4.5.3 SL vs RL Stages

9.1.5 LLM_Capabilities_Limitations
  9.1.5.1 Capabilities
    9.1.5.1.1 Text Generation
    9.1.5.1.2 Summarization
    9.1.5.1.3 Translation
    9.1.5.1.4 Code Generation
    9.1.5.1.5 Reasoning (Chain of Thought)
    9.1.5.1.6 Few-Shot Learning
    9.1.5.1.7 Instruction Following
    9.1.5.1.8 Tool Use / Function Calling
    9.1.5.1.9 Multimodal (Vision, Audio)
  9.1.5.2 Limitations
    9.1.5.2.1 Hallucination
    9.1.5.2.2 Knowledge Cutoff
    9.1.5.2.3 No Real-Time Knowledge
    9.1.5.2.4 Context Window Limit
    9.1.5.2.5 Math and Logic Errors
    9.1.5.2.6 Bias and Fairness
    9.1.5.2.7 Lack of Grounding
    9.1.5.2.8 Cannot Access Private Data
    9.1.5.2.9 Determinism Issues
    9.1.5.2.10 Cost at Scale

---

## 9.2 Prompt Engineering

9.2.1 Techniques
  9.2.1.1 Zero_Shot
    9.2.1.1.1 No Examples Given
    9.2.1.1.2 Relies on Pre-trained Knowledge
    9.2.1.1.3 When It Works
    9.2.1.1.4 When It Fails
  9.2.1.2 One_Shot
    9.2.1.2.1 Single Example
    9.2.1.2.2 Format Demonstration
    9.2.1.2.3 When to Use Over Zero-Shot
  9.2.1.3 Few_Shot
    9.2.1.3.1 Multiple Examples (3-5)
    9.2.1.3.2 Example Selection
    9.2.1.3.3 Example Ordering
    9.2.1.3.4 Token Cost of Examples
    9.2.1.3.5 When to Use
  9.2.1.4 Chain_of_Thought
    9.2.1.4.1 "Let's Think Step by Step"
    9.2.1.4.2 Why It Works
    9.2.1.4.3 When to Use
    9.2.1.4.4 Zero-Shot CoT
    9.2.1.4.5 Few-Shot CoT (with Worked Examples)
    9.2.1.4.6 CoT for Math
    9.2.1.4.7 CoT for Logic
    9.2.1.4.8 CoT for Multi-Step Reasoning
  9.2.1.5 Tree_of_Thought
    9.2.1.5.1 Exploring Multiple Reasoning Paths
    9.2.1.5.2 Evaluating Each Path
    9.2.1.5.3 Backtracking
    9.2.1.5.4 BFS vs DFS Exploration
    9.2.1.5.5 When to Use vs CoT
    9.2.1.5.6 Implementation Patterns
  9.2.1.6 Self_Consistency
    9.2.1.6.1 Sample Multiple CoT Outputs
    9.2.1.6.2 Take Majority Vote
    9.2.1.6.3 When to Use
    9.2.1.6.4 Temperature Setting
  9.2.1.7 ReAct
    9.2.1.7.1 Reasoning + Acting
    9.2.1.7.2 Thought → Action → Observation Loop
    9.2.1.7.3 Tool Use Pattern
    9.2.1.7.4 vs CoT

9.2.2 Templates
  9.2.2.1 Prompt_Templates
    9.2.2.1.1 What is Prompt Template
    9.2.2.1.2 Variables / Placeholders
    9.2.2.1.3 LangChain PromptTemplate
    9.2.2.1.4 ChatPromptTemplate
    9.2.2.1.5 Jinja2 Templates
    9.2.2.1.6 F-String Templates
  9.2.2.2 System_Prompts
    9.2.2.2.1 What is System Prompt
    9.2.2.2.2 Setting Behavior
    9.2.2.2.3 Setting Personality
    9.2.2.2.4 Setting Constraints
    9.2.2.2.5 Setting Output Format
    9.2.2.2.6 System Prompt Best Practices
    9.2.2.2.7 System Prompt Examples
  9.2.2.3 Output_Formatting
    9.2.2.3.1 JSON Output
    9.2.2.3.2 XML Output
    9.2.2.3.3 Markdown Output
    9.2.2.3.4 Structured Output
    9.2.2.3.5 Forced Format via Prompting
    9.2.2.3.6 Output Parsers

9.2.3 Prompt_Security
  9.2.3.1 Prompt_Injection
    9.2.3.1.1 What is Prompt Injection
    9.2.3.1.2 Direct Injection (User Input)
    9.2.3.1.3 Indirect Injection (External Data)
    9.2.3.1.4 Examples of Injection
    9.2.3.1.5 Real-World Incidents
  9.2.3.2 Mitigation_Strategies
    9.2.3.2.1 Input Sanitization
    9.2.3.2.2 Delimiter Isolation
    9.2.3.2.3 System Prompt Hardening
    9.2.3.2.4 Output Validation
    9.2.3.2.5 Separate System and User Context
    9.2.3.2.6 LLM-as-Judge for Detection
    9.2.3.2.7 Guardrails (NeMo Guardrails, Guardrails AI)
    9.2.3.2.8 Prompt Injection Detection Models

---

## 9.3 LLM APIs

9.3.1 OpenAI
  9.3.1.1 GPT_4_GPT_4o
    9.3.1.1.1 Model Names and Versions
    9.3.1.1.2 Context Window (128K)
    9.3.1.1.3 Capabilities
    9.3.1.1.4 Multimodal (Vision, Audio)
    9.3.1.1.5 When to Use Which Model
    9.3.1.1.6 Pricing
  9.3.1.2 Chat_Completions_API
    9.3.1.2.1 Endpoint
    9.3.1.2.2 Request Format
      9.3.1.2.2.1 model
      9.3.1.2.2.2 messages (role, content)
      9.3.1.2.2.3 temperature
      9.3.1.2.2.4 top_p
      9.3.1.2.2.5 n (number of completions)
      9.3.1.2.2.6 stream
      9.3.1.2.2.7 stop
      9.3.1.2.2.8 max_tokens
      9.3.1.2.2.9 presence_penalty
      9.3.1.2.2.10 frequency_penalty
      9.3.1.2.2.11 logit_bias
      9.3.1.2.2.12 response_format
      9.3.1.2.2.13 seed
      9.3.1.2.2.14 tools / tool_choice
    9.3.1.2.3 Response Format
      9.3.1.2.3.1 id
      9.3.1.2.3.2 choices (message, finish_reason)
      9.3.1.2.3.3 usage (prompt_tokens, completion_tokens, total_tokens)
    9.3.1.2.4 Streaming
      9.3.1.2.4.1 stream: true
      9.3.1.2.4.2 Server-Sent Events
      9.3.1.2.4.3 Chunk Format
      9.3.1.2.4.4 Python Streaming Implementation
      9.3.1.2.4.5 Async Streaming
    9.3.1.2.5 Python SDK (openai)
      9.3.1.2.5.1 Installation
      9.3.1.2.5.2 Client Initialization
      9.3.1.2.5.3 Synchronous Call
      9.3.1.2.5.4 Async Call
      9.3.1.2.5.5 Streaming Call
      9.3.1.2.5.6 Error Handling
      9.3.1.2.5.7 Retry Configuration
      9.3.1.2.5.8 Timeout Configuration
      9.3.1.2.5.9 Max Retries
  9.3.1.3 Function_Calling
    9.3.1.3.1 What is Function Calling
    9.3.1.3.2 Tool Definition Format
      9.3.1.3.2.1 type: "function"
      9.3.1.3.2.2 function.name
      9.3.1.3.2.3 function.description
      9.3.1.3.2.4 function.parameters (JSON Schema)
      9.3.1.3.2.5 function.strict (Structured Outputs)
    9.3.1.3.3 tool_choice Options
      9.3.1.3.3.1 "auto"
      9.3.1.3.3.2 "none"
      9.3.1.3.3.3 "required"
      9.3.1.3.3.4 Specific Function Name
    9.3.1.3.4 Response with Tool Calls
      9.3.1.3.4.1 tool_calls array
      9.3.1.3.4.2 id, type, function.name, function.arguments
    9.3.1.3.5 Execution Loop
      9.3.1.3.5.1 LLM Returns Tool Call
      9.3.1.3.5.2 Execute Function Locally
      9.3.1.3.5.3 Send Result Back to LLM
      9.3.1.3.5.4 LLM Generates Final Answer
    9.3.1.3.6 Parallel Function Calling
    9.3.1.3.7 Structured Outputs (JSON Schema Enforcement)
  9.3.1.4 Assistants_API
    9.3.1.4.1 What is Assistants API
    9.3.1.4.2 Assistant Object
    9.3.1.4.3 Thread Object
    9.3.1.4.4 Message Object
    9.3.1.4.5 Run Object
    9.3.1.4.6 Run Steps
    9.3.1.4.7 Tools (Code Interpreter, Retrieval, Function Calling)
    9.3.1.4.8 File Uploads
    9.3.1.4.9 Streaming Runs
    9.3.1.4.10 When to Use vs Chat Completions
  9.3.1.5 Embeddings_API
    9.3.1.5.1 text-embedding-3-small
    9.3.1.5.2 text-embedding-3-large
    9.3.1.5.3 Dimensions Parameter (New)
    9.3.1.5.4 Request/Response Format
    9.3.1.5.5 Batch Embeddings
    9.3.1.5.6 Pricing
  9.3.1.6 Fine_Tuning_API
    9.3.1.6.1 Supported Models
    9.3.1.6.2 Training File Format (JSONL)
    9.3.1.6.3 Upload Training File
    9.3.1.6.4 Create Fine-Tuning Job
    9.3.1.6.5 Monitor Job Status
    9.3.1.6.6 Use Fine-Tuned Model
    9.3.1.6.7 Pricing
  9.3.1.7 Rate_Limits_Costs
    9.3.1.7.1 Tokens Per Minute (TPM)
    9.3.1.7.2 Requests Per Minute (RPM)
    9.3.1.7.3 Rate Limit Headers
    9.3.1.7.4 Handling Rate Limits (429)
    9.3.1.7.5 Cost Per 1K Tokens (Input/Output)
    9.3.1.7.6 Cost Estimation
    9.3.1.7.7 Cost Optimization Strategies

9.3.2 Google_Gemini
  9.3.2.1 Gemini_Pro_Ultra
    9.3.2.1.1 Model Names (gemini-1.5-pro, gemini-1.5-flash, gemini-ultra)
    9.3.2.1.2 Context Window (1M, 2M)
    9.3.2.1.3 Multimodal (Text, Image, Video, Audio, Code)
    9.3.2.1.4 When to Use Which
    9.3.2.1.5 Pricing
  9.3.2.2 Gemini_API
    9.3.2.2.1 google-generativeai SDK
    9.3.2.2.2 Client Initialization (API Key)
    9.3.2.2.3 GenerativeModel
    9.3.2.2.4 generate_content()
    9.3.2.2.5 Response Object
    9.3.2.2.6 Streaming (generate_content_stream)
    9.3.2.2.7 Chat Session (start_chat)
    9.3.2.2.8 Multi-turn Conversation
    9.3.2.2.9 Configuration (generation_config)
    9.3.2.2.10 Safety Settings
    9.3.2.2.11 System Instruction
  9.3.2.3 Function_Calling
    9.3.2.3.1 Tool Declaration
    9.3.2.3.2 FunctionDeclaration
    9.3.2.3.3 Schema (Type, Properties)
    9.3.2.3.4 Tool Config (FunctionCallingMode)
    9.3.2.3.5 FunctionResponse
    9.3.2.3.6 Execution Loop
    9.3.2.3.7 Auto Function Calling
    9.3.2.3.8 Mode (AUTO, ANY, NONE)
  9.3.2.4 Grounding_Search
    9.3.2.4.1 google_search Tool
    9.3.2.4.2 Grounding Metadata
    9.3.2.4.3 Search Results in Response
    9.3.2.4.4 Dynamic Retrieval
  9.3.2.5 Multimodal_Capabilities
    9.3.2.5.1 Image Understanding
    9.3.2.5.2 Video Understanding
    9.3.2.5.3 Audio Understanding
    9.3.2.5.4 Document Understanding (PDF)
    9.3.2.5.5 Code Understanding
  9.3.2.6 Vertex_AI_API (Enterprise)
    9.3.2.6.1 vs AI Studio API
    9.3.2.6.2 Vertex AI SDK
    9.3.2.6.3 Enterprise Features
    9.3.2.6.4 Pricing Differences

9.3.3 Anthropic_Claude
  9.3.3.1 Claude_3.5_Sonnet
    9.3.3.1.1 Model Names and Versions
    9.3.3.1.2 Context Window (200K)
    9.3.3.1.3 Capabilities (Code, Analysis, Vision)
    9.3.3.1.4 vs Claude 3 Opus, Haiku
    9.3.3.1.5 Model Selection Guide
    9.3.3.1.6 Pricing
  9.3.3.2 Claude_API
    9.3.3.2.1 anthropic SDK
    9.3.3.2.2 Client Initialization
    9.3.3.2.3 messages.create()
    9.3.3.2.4 Request Format
      9.3.3.2.4.1 model
      9.3.3.2.4.2 max_tokens (required)
      9.3.3.2.4.3 messages (role, content)
      9.3.3.2.4.4 system
      9.3.3.2.4.5 temperature
      9.3.3.2.4.6 top_p
      9.3.3.2.4.7 top_k
      9.3.3.2.4.8 stop_sequences
      9.3.3.2.4.9 stream
      9.3.3.2.4.10 tools
    9.3.3.2.5 Response Format
    9.3.3.2.6 Streaming
    9.3.3.2.7 Async Client
  9.3.3.3 Tool_Use
    9.3.3.3.1 Tool Definition (name, description, input_schema)
    9.3.3.3.2 tool_choice (auto, any, tool)
    9.3.3.3.3 tool_result Content Block
    9.3.3.3.4 Execution Loop
    9.3.3.3.5 Agentic Tool Use (beta)
    9.3.3.3.6 Computer Use (beta)
  9.3.3.4 Extended_Thinking
    9.3.3.4.1 What is Extended Thinking
    9.3.3.4.2 When to Use
    9.3.3.4.3 Budget Tokens
    9.3.3.4.4 Thinking Blocks in Response

9.3.4 Open_Source
  9.3.4.1 LLaMA_Local_Inference
    9.3.4.1.1 Model Weights (Meta License)
    9.3.4.1.2 HuggingFace Download
    9.3.4.1.3 transformers Library Inference
    9.3.4.1.4 vLLM Inference
    9.3.4.1.5 Text Generation Inference (TGI)
  9.3.4.2 Mistral_Local
    9.3.4.2.1 Model Download
    9.3.4.2.2 Inference Options
    9.3.4.2.3 mistralai SDK
  9.3.4.3 Ollama
    9.3.4.3.1 Installation
    9.3.4.3.2 ollama pull
    9.3.4.3.3 ollama run
    9.3.4.3.4 ollama serve
    9.3.4.3.5 Ollama Python SDK
    9.3.4.3.6 Ollama REST API
    9.3.4.3.7 Modelfile
    9.3.4.3.8 Available Models
    9.3.4.3.9 Ollama in Docker
    9.3.4.3.10 Ollama in Production
  9.3.4.4 vLLM
    9.3.4.4.1 What is vLLM
    9.3.4.4.2 PagedAttention
    9.3.4.4.3 Continuous Batching
    9.3.4.4.4 Speculative Decoding
    9.3.4.4.5 Serving with OpenAI-compatible API
    9.3.4.4.6 Python Client
    9.3.4.4.7 CLI Arguments
    9.3.4.4.8 Tensor Parallel
    9.3.4.4.9 Quantization Support (AWQ, GPTQ)
    9.3.4.4.10 Multi-LoRA Serving
  9.3.4.5 Text_Generation_Inference
    9.3.4.5.1 HuggingFace TGI
    9.3.4.5.2 Docker Deployment
    9.3.4.5.3 OpenAI-compatible API
    9.3.4.5.4 Features (Quantization, LoRA, Sharding)
  9.3.4.6 Quantization_GGUF
    9.3.4.6.1 What is GGUF
    9.3.4.6.2 Quantization Levels (Q2_K, Q4_K_M, Q5_K_M, Q8_0)
    9.3.4.6.3 Quality vs Size Trade-off
    9.3.4.6.4 llama.cpp
    9.3.4.6.5 Converting to GGUF
    9.3.4.6.6 When to Use Which Level

9.3.5 Cost_Optimization
  9.3.5.1 Token_Counting
    9.3.5.1.1 Why Count Tokens
    9.3.5.1.2 tiktoken for OpenAI
    9.3.5.1.3 Tokenizer for Other Models
    9.3.5.1.4 Input vs Output Token Pricing
    9.3.5.1.5 Estimating Before API Call
  9.3.5.2 Caching_Strategies
    9.3.5.2.1 Semantic Caching
    9.3.5.2.2 Exact Match Caching
    9.3.5.2.3 Redis Cache for LLM
    9.3.5.2.4 GPTCache Library
    9.3.5.2.5 Prompt Caching (Anthropic, OpenAI)
    9.3.5.2.6 KV Cache in Inference
  9.3.5.3 Model_Selection
    9.3.5.3.1 Use Smaller Models for Simple Tasks
    9.3.5.3.2 Cascade Pattern (Small → Large)
    9.3.5.3.3 Router Pattern (Classify → Route)
    9.3.5.3.4 Open Source vs Proprietary
  9.3.5.4 Batch_API
    9.3.5.4.1 OpenAI Batch API
    9.3.5.4.2 50% Cost Reduction
    9.3.5.4.3 24-hour Turnaround
    9.3.5.4.4 When to Use

---

## 9.4 Vector Databases

9.4.1 Concepts
  9.4.1.1 Embeddings_Vectors
    9.4.1.1.1 What is Embedding Vector
    9.4.1.1.2 Dimensionality (128, 256, 768, 1024, 1536, 3072)
    9.4.1.1.3 Semantic Meaning in Vector Space
    9.4.1.1.4 Distance = Dissimilarity
  9.4.1.2 Similarity_Search
    9.4.1.2.1 Cosine Similarity
    9.4.1.2.2 Euclidean Distance (L2)
    9.4.1.2.3 Dot Product
    9.4.1.2.4 Manhattan Distance (L1)
    9.4.1.2.5 When to Use Which
  9.4.1.3 ANN_Algorithms
    9.4.1.3.1 Why ANN (Not Exact KNN)
    9.4.1.3.2 Brute Force (Baseline)
    9.4.1.3.3 HNSW
      9.4.1.3.3.1 Hierarchical Navigable Small World
      9.4.1.3.3.2 Multi-layer Graph
      9.4.1.3.3.3 Insertion Process
      9.4.1.3.3.4 Search Process
      9.4.1.3.3.5 Parameters (M, efConstruction, efSearch)
      9.4.1.3.3.6 Recall vs Latency Trade-off
      9.4.1.3.3.7 Memory Usage
    9.4.1.3.4 IVF (Inverted File)
      9.4.1.3.4.1 Clustering Vectors
      9.4.1.3.4.2 Search Only in Nearest Clusters
      9.4.1.3.4.3 nprobe Parameter
    9.4.1.3.5 LSH (Locality Sensitive Hashing)
      9.4.1.3.5.1 Hash Similar Vectors to Same Bucket
      9.4.1.3.5.2 Multiple Hash Tables
      9.4.1.3.5.3 Probability Guarantees
  9.4.1.4 Index_Types
    9.4.1.4.1 Flat Index (Brute Force)
    9.4.1.4.2 IVF Flat
    9.4.1.4.3 IVF PQ (Product Quantization)
    9.4.1.4.4 HNSW Index
    9.4.1.4.5 Disk-based Index
    9.4.1.4.6 GPU Index
    9.4.1.4.7 When to Use Which

9.4.2 Milvus
  9.4.2.1 Milvus_Setup
    9.4.2.1.1 Docker Compose (Standalone)
    9.4.2.1.2 Milvus Cluster (Helm on K8s)
    9.4.2.1.3 Zilliz Cloud (Managed)
    9.4.2.1.4 Attu (Admin UI)
    9.4.2.1.5 Connection Setup
  9.4.2.2 Collection_Schema
    9.4.2.2.1 Field Types (VARCHAR, INT64, FLOAT_VECTOR, BINARY_VECTOR, FLOAT16_VECTOR, BFLOAT16_VECTOR)
    9.4.2.2.2 Primary Key
    9.4.2.2.3 Auto ID
    9.4.2.2.4 Description
    9.4.2.2.5 enable_dynamic_field
  9.4.2.3 Index_Building
    9.4.2.3.1 create_index()
    9.4.2.3.2 Index Types (HNSW, IVF_FLAT, IVF_SQ8, IVF_PQ, GPU_IVF_FLAT, GPU_IVF_PQ, FLAT, SCANN)
    9.4.2.3.3 Index Parameters
      9.4.2.3.3.1 HNSW: M, efConstruction
      9.4.2.3.3.2 IVF: nlist, nprobe
      9.4.2.3.3.3 PQ: m, nbits
    9.4.2.3.4 Index Building Time
    9.4.2.3.5 Loading Collection to Memory
  9.4.2.4 Insert_Upsert
    9.4.2.4.1 insert() - Batch Insert
    9.4.2.4.2 upsert() - Update or Insert
    9.4.2.4.3 delete() - Delete by Filter
    9.4.2.4.4 Batch Size Recommendations
    9.4.2.4.5 Data Types Matching
  9.4.2.5 Search_Query
    9.4.2.5.1 search() - Vector Search
    9.4.2.5.2 query() - Search with Output Fields
    9.4.2.5.3 search_params (ef, nprobe)
    9.4.2.5.4 top_k (limit)
    9.4.2.5.5 Metric Type (COSINE, L2, IP)
    9.4.2.5.6 Output Fields
    9.4.2.5.7 Filter Expressions
      9.4.2.5.7.1 Boolean Operators (&&, ||, !)
      9.4.2.5.7.2 Comparison (>, <, ==, >=, <=, !=)
      9.4.2.5.7.3 Range
      9.4.2.5.7.4 IN
      9.4.2.5.7.5 Text Match
      9.4.2.5.7.6 JSON Path
    9.4.2.5.8 Hybrid Search (Vector + Filter)
    9.4.2.5.9 Multi-vector Search (Hybrid)
    9.4.2.5.10 Range Search
    9.4.2.5.11 Search Iterators (Large Results)
  9.4.2.6 Python_SDK
    9.4.2.6.1 pymilvus Installation
    9.4.2.6.2 MilvusClient (New API)
    9.4.2.6.3 connections.connect() (Legacy)
    9.4.2.6.4 Collection Operations
    9.4.2.6.5 Utility Functions
    9.4.2.6.6 Async Support
    9.4.2.6.7 Error Handling
  9.4.2.7 Production_Deployment
    9.4.2.7.1 Cluster Architecture
    9.4.2.7.2 Hardware Requirements
    9.4.2.7.3 Monitoring (Prometheus + Grafana)
    9.4.2.7.4 Backup and Restore
    9.4.2.7.5 Scaling
    9.4.2.7.6 High Availability

9.4.3 Pinecone
  9.4.3.1 Pinecone_Setup
    9.4.3.1.1 Pinecone Account
    9.4.3.1.2 API Key
    9.4.3.1.3 Python SDK
    9.4.3.1.4 Serverless vs Pod-based
  9.4.3.2 Indexes
    9.4.3.2.1 create_index()
    9.4.3.2.2 Index Name Constraints
    9.4.3.2.3 Dimension
    9.4.3.2.4 Metric (cosine, euclidean, dotproduct)
    9.4.3.2.5 Spec (serverless, pod)
    9.4.3.2.6 describe_index()
    9.4.3.2.7 list_indexes()
    9.4.3.2.8 delete_index()
  9.4.3.3 Upsert_Query
    9.4.3.3.1 upsert() - Vectors with IDs and Metadata
    9.4.3.3.2 update() - Update Metadata
    9.4.3.3.3 fetch() - Get by IDs
    9.4.3.3.4 query() - Vector Search
    9.4.3.3.5 top_k
    9.4.3.3.6 include_metadata
    9.4.3.3.7 filter (Metadata Filtering)
    9.4.3.3.8 namespace
    9.4.3.3.9 delete() - Delete by ID or Filter
  9.4.3.4 Namespaces
    9.4.3.4.1 What are Namespaces
    9.4.3.4.2 Use Cases (Multi-tenant, Categories)
    9.4.3.4.3 Search Within Namespace
    9.4.3.4.4 Delete Namespace
  9.4.3.5 Python_SDK
    9.4.3.5.1 Pinecone Client
    9.4.3.5.2 Index Object
    9.4.3.5.3 Async Operations
    9.4.3.5.4 Error Handling
  9.4.3.6 Pricing Considerations

9.4.4 pgvector
  9.4.4.1 Setup
    9.4.4.1.1 Extension Installation (CREATE EXTENSION vector)
    9.4.4.1.2 Column Type (vector(768), vector(1536))
    9.4.4.1.3 Index Creation
  9.4.4.2 Vector_Operations
    9.4.4.2.1 Insert Vectors
    9.4.4.2.2 <-> (L2 Distance)
    9.4.4.2.3 <=> (Cosine Distance)
    9.4.4.2.4 <#> (Inner Product)
    9.4.4.2.5 Vector Functions
  9.4.4.3 ANN_Indexing
    9.4.4.3.1 HNSW Index (CREATE INDEX USING hnsw)
    9.4.4.3.2 IVFFlat Index
    9.4.4.3.3 Index Parameters (m, ef_construction, ef_search)
    9.4.4.3.4 When to Build Index
    9.4.4.3.5 Exact Search (No Index)
  9.4.4.4 RAG_Integration
    9.4.4.4.1 LangChain pgvector
    9.4.4.4.2 SQL queries from Python
    9.4.4.4.3 Filtering with SQL WHERE
    9.4.4.4.4 Hybrid Search

9.4.5 Chroma
  9.4.5.1 Chroma_Setup
    9.4.5.1.1 Installation
    9.4.5.1.2 Client (Ephemeral, Persistent, HTTP)
    9.4.5.1.3 Server Mode
  9.4.5.2 Python_SDK
    9.4.5.2.1 Collection API
    9.4.5.2.2 add() - Add Documents
    9.4.5.2.3 query() - Query
    9.4.5.2.4 get() - Get by IDs
    9.4.5.2.5 update() - Update
    9.4.5.2.6 delete() - Delete
    9.4.5.2.7 peek() - Preview
    9.4.5.2.8 count()
    9.4.5.2.9 modify() - Update Collection Metadata
  9.4.5.3 Where Filters
    9.4.5.3.1 Simple Filters
    9.4.5.3.2 Operators ($eq, $ne, $gt, $gte, $lt, $lte, $in, $nin, $contains)
    9.4.5.3.3 $and, $or, $not
  9.4.5.4 Embedding Functions
    9.4.5.4.1 Default (sentence-transformers)
    9.4.5.4.2 OpenAI Embedding Function
    9.4.5.4.3 Custom Embedding Function
    9.4.5.4.4 No Embedding Function (Provide Own)

9.4.6 Weaviate
  9.4.6.1 Weaviate_Setup
    9.4.6.1.1 Docker
    9.4.6.1.2 Weaviate Cloud
    9.4.6.1.3 Python Client
  9.4.6.2 Graph_Relations
    9.4.6.2.1 Cross-References
    9.4.6.2.2 Property Graph
    9.4.6.2.3 Multi-hop Traversal
  9.4.6.3 Modules
    9.4.6.3.1 Vectorizers (OpenAI, Cohere, HuggingFace, None)
    9.4.6.3.2 Rerankers
    9.4.6.3.3 Generative Modules
  9.4.6.4 Collections (Classes)
    9.4.6.4.1 Class Definition
    9.4.6.4.2 Properties
    9.4.6.4.3 Vectorizer Config
    9.4.6.4.4 Inverted Index
  9.4.6.5 CRUD Operations
  9.4.6.5.1 data_object.create()
    9.4.6.5.2 collection.query.near_vector()
    9.4.6.5.3 collection.query.near_text()
    9.4.6.5.4 collection.query.hybrid()
    9.4.6.5.5 Filters (where)

---

## 9.5 RAG

9.5.1 Fundamentals
  9.5.1.1 What_is_RAG
    9.5.1.1.1 Retrieval-Augmented Generation
    9.5.1.1.2 LLM + External Knowledge
    9.5.1.1.3 Why RAG (vs Fine-tuning)
    9.5.1.1.4 RAG Origin Paper (Meta, 2020)
  9.5.1.2 RAG_vs_Fine_Tuning
    9.5.1.2.1 Knowledge Update (RAG: Easy, FT: Retrain)
    9.5.1.2.2 Cost (RAG: Lower, FT: Higher)
    9.5.1.2.3 Accuracy (RAG: Grounded, FT: May Hallucinate)
    9.5.1.2.4 Latency (RAG: Extra Retrieval, FT: Direct)
    9.5.1.2.5 Use Cases for Each
    9.5.1.2.6 Combined Approach
  9.5.1.3 RAG_Architecture
    9.5.1.3.1 Ingestion Pipeline
    9.5.1.3.2 Query Pipeline
    9.5.1.3.3 Components Overview
    9.5.1.3.4 Data Flow Diagram

9.5.2 Document_Processing
  9.5.2.1 Document_Loaders
    9.5.2.1.1 PDF_Loaders
      9.5.2.1.1.1 PyPDFLoader
      9.5.2.1.1.2 PyMuPDFLoader
      9.5.2.1.1.3 PDFPlumberLoader
      9.5.2.1.1.4 UnstructuredPDFLoader
      9.5.2.1.1.5 AmazonTextractPDFLoader
      9.5.2.1.1.6 PDFMinerLoader
      9.5.2.1.1.7 When to Use Which
    9.5.2.1.2 Docx_Loaders
      9.5.2.1.2.1 Docx2txtLoader
      9.5.2.1.2.2 UnstructuredWordDocumentLoader
    9.5.2.1.3 Web_Scrapers
      9.5.2.1.3.1 WebBaseLoader (BeautifulSoup)
      9.5.2.1.3.2 RecursiveUrlLoader
      9.5.2.1.3.3 SitemapLoader
      9.5.2.1.3.4 AsyncWebBaseLoader
      9.5.2.1.3.5 PlaywrightLoader (JavaScript)
      9.5.2.1.3.6 Spider Crawling
    9.5.2.1.4 Custom_Loaders
      9.5.2.1.4.1 BaseLoader Subclass
      9.5.2.1.4.2 lazy_load() Method
      9.5.2.1.4.3 Document Object
  9.5.2.2 Text_Splitters
    9.5.2.2.1 Character_Text_Splitter
      9.5.2.2.1.1 separator
      9.5.2.2.1.2 chunk_size
      9.5.2.2.1.3 chunk_overlap
      9.5.2.2.1.4 length_function
      9.5.2.2.1.5 How Overlap Works
      9.5.2.2.1.6 When to Use
    9.5.2.2.2 Recursive_Character_Text_Splitter
      9.5.2.2.2.1 separators (Default: ["\n\n", "\n", " ", ""])
      9.5.2.2.2.2 Why Recursive (Recommended Default)
      9.5.2.2.2.3 How It Works
      9.5.2.2.2.4 Custom Separators
      9.5.2.2.2.5 When to Use
    9.5.2.2.3 Token_Text_Splitter
      9.5.2.2.3.1 Split by Token Count
      9.5.2.2.3.2 tiktoken Based
      9.5.2.2.3.3 chunks_per_token
      9.5.2.2.3.4 When to Use (Strict Token Limit)
    9.5.2.2.4 Semantic_Splitter
      9.5.2.2.4.1 Split at Semantic Boundaries
      9.5.2.2.4.2 Embedding-Based Similarity
      9.5.2.2.4.3 breakpoint_threshold
      9.5.2.2.4.4 When to Use
    9.5.2.2.5 Markdown_Header_Splitter
      9.5.2.2.5.1 Split by Markdown Headers
      9.5.2.2.5.2 Metadata with Headers
      9.5.2.2.5.3 return_each_line
      9.5.2.2.5.4 When to Use
    9.5.2.2.6 Choosing Chunk Size
      9.5.2.2.6.1 Small Chunks (200-500) - Precision
      9.5.2.2.6.2 Medium Chunks (500-1000) - Balanced
      9.5.2.2.6.3 Large Chunks (1000-2000) - Context
      9.5.2.2.6.4 Factors: Model Context, Query Type, Document Type
      9.5.2.2.6.5 Overlap Strategy (10-20% of chunk_size)
    9.5.2.3 Document_Cleaning
      9.5.2.3.1 Noise_Removal
        9.5.2.3.1.1 Header/Footer Removal
        9.5.2.3.1.2 Page Numbers
        9.5.2.3.1.3 Watermarks
        9.5.2.3.1.4 Navigation Elements
        9.5.2.3.1.5 Whitespace Normalization
      9.5.2.3.2 Table_Extraction
        9.5.2.3.2.1 PDF Table Extraction (Camelot, pdfplumber)
        9.5.2.3.2.2 HTML Table Extraction
        9.5.2.3.2.3 Table to Text Conversion
        9.5.2.3.2.4 Table as Markdown
      9.5.2.3.3 Image_OCR
        9.5.2.3.3.1 Extracting Images from PDF
        9.5.2.3.3.2 OCR with Tesseract
        9.5.2.3.3.3 OCR with LLM (Vision)
        9.5.2.3.3.4 Image Description
        9.5.2.3.3.5 Including in Context

9.5.3 Embedding_Strategy
  9.5.3.1 Embedding_Model_Selection
    9.5.3.1.1 Small Models (384d) - Speed
    9.5.3.1.2 Medium Models (768d) - Balanced
    9.5.3.1.3 Large Models (1536d, 3072d) - Quality
    9.5.3.1.4 Domain-Specific Models
    9.5.3.1.5 Multilingual Models
    9.5.3.1.6 MTEB Benchmark Reference
    9.5.3.1.7 Cost Consideration
  9.5.3.2 OpenAI_Embeddings
    9.5.3.2.1 text-embedding-3-small (1536d, configurable)
    9.5.3.2.2 text-embedding-3-large (3072d, configurable)
    9.5.3.2.3 Pricing
    9.5.3.2.4 Batch Size
    9.5.3.2.5 Rate Limits
  9.5.3.3 Sentence_Transformers
    9.5.3.3.1 Local Inference
    9.5.3.3.2 No API Cost
    9.5.3.3.3 Popular Models
      9.5.3.3.3.1 all-MiniLM-L6-v2 (Fast)
      9.5.3.3.3.2 all-mpnet-base-v2 (Quality)
      9.5.3.3.3.3 bge-large-en-v1.5
      9.5.3.3.3.4 E5-large-v2
      9.5.3.3.3.5 GTE-large
    9.5.3.3.4 GPU Acceleration
    9.5.3.3.5 Batch Encoding
    9.5.3.3.6 LangChain Integration
  9.5.3.4 Cohere_Embeddings
    9.5.3.4.1 embed-english-v3.0
    9.5.3.4.2 embed-multilingual-v3.0
    9.5.3.4.3 Input Type (search_document, search_query)
    9.5.3.4.4 API Usage
  9.5.3.5 Custom_Embeddings
    9.5.3.5.1 Fine-tuning Embedding Model
    9.5.3.5.2 Training Data Pairs
    9.5.3.5.3 Sentence-Transformers Fine-tuning
    9.5.3.5.4 Matryoshka Embeddings
    9.5.3.5.5 When to Fine-tune

9.5.4 Retrieval_Strategies
  9.5.4.1 Similarity_Search
    9.5.4.1.1 Basic Vector Search
    9.5.4.1.2 Cosine Similarity
    9.5.4.1.3 Top-K Results
    9.5.4.1.4 Score Threshold
    9.5.4.1.5 When to Use (Default Choice)
  9.5.4.2 MMR
    9.5.4.2.1 Maximal Marginal Relevance
    9.5.4.2.2 Relevance + Diversity
    9.5.4.2.3 lambda Parameter (Relevance vs Diversity)
    9.5.4.2.4 When to Use (Avoid Redundant Results)
  9.5.4.3 Hybrid_Search
    9.5.4.3.1 Vector_Keyword_Hybrid
      9.5.4.3.1.1 Why Hybrid
      9.5.4.3.1.2 Vector Search (Semantic)
      9.5.4.3.1.3 Keyword Search (BM25/TF-IDF)
      9.5.4.3.1.4 Score Fusion
    9.5.4.3.2 Reciprocal_Rank_Fusion (RRF)
      9.5.4.3.2.1 RRF Formula
      9.5.4.3.2.2 k Parameter (default 60)
      9.5.4.3.2.3 Why RRF Works
      9.5.4.3.2.4 Implementation
    9.5.4.3.3 Hybrid in Vector DBs
      9.5.4.3.3.1 Weaviate Hybrid (alpha)
      9.5.4.3.3.2 Qdrant Hybrid
      9.5.4.3.3.3 Elasticsearch Hybrid (kNN + BM25)
      9.5.4.3.3.4 Pinecone Sparse Vector
  9.5.4.4 Multi_Query_Retrieval
    9.5.4.4.1 LLM Generates Multiple Queries
    9.5.4.4.2 Union of Results
    9.5.4.4.3 When to Use (Ambiguous Queries)
    9.5.4.4.4 Prompt for Query Generation
  9.5.4.5 Contextual_Compression
    9.5.4.5.1 What is Contextual Compression
    9.5.4.5.2 LLM Extracts Relevant Parts
    9.5.4.5.3 Reduces Token Usage
    9.5.4.5.4 LLMChainDocumentCompressor
    9.5.4.5.5 EmbeddingsFilter
    9.5.4.5.6 When to Use (Large Chunks)
  9.5.4.6 Parent_Document_Retriever
    9.5.4.6.1 Store Small Chunks (Child)
    9.5.4.6.2 Retrieve Small, Return Large (Parent)
    9.5.4.6.3 More Context for LLM
    9.5.4.6.4 child_splitter, parent_splitter
    9.5.4.6.5 When to Use
  9.5.4.7 Ensemble_Retriever
    9.5.4.7.1 Combine Multiple Retrievers
    9.5.4.7.2 Weighted Fusion
    9.5.4.7.3 c(Weight) Parameter
    9.5.4.7.4 When to Use
  9.5.4.8 Self_Query_Retriever
    9.5.4.8.1 LLM Parses Query into
      9.5.4.8.1.1 Semantic (Vector Search)
      9.5.4.8.1.2 Metadata (Filter)
    9.5.4.8.2 Attribute Info Description
    9.5.4.8.3 Self-Query vs Hardcoded Filters
    9.5.4.8.4 When to Use (Structured Metadata)

9.5.5 Reranking
  9.5.5.1 Cross_Encoder_Reranking
    9.5.5.1.1 What is Cross-Encoder
    9.5.5.1.2 Bi-Encoder vs Cross-Encoder
    9.5.5.1.3 Query + Document Pair Scoring
    9.5.5.1.4 More Accurate than Bi-Encoder
    9.5.5.1.5 Slower (N Queries)
    9.5.5.1.6 Use After Initial Retrieval
    9.5.5.1.7 sentence-transformers CrossEncoder
  9.5.5.2 Cohere_Rerank
    9.5.5.2.1 rerank() API
    9.5.5.2.2 top_n Parameter
    9.5.5.2.3 model Parameter
    9.5.5.2.4 rank_order
    9.5.5.2.5 return_documents
    9.5.5.2.6 Pricing
    9.5.5.2.7 LangChain CohereRerank
  9.5.5.3 FlashRank
    9.5.5.3.1 Lightweight Reranker
    9.5.5.3.2 Local Models
    9.5.5.3.3 No API Cost
    9.5.5.3.4 LangChain FlashrankRerank

9.5.6 Generation_Strategy
  9.5.6.1 Prompt_Templates_for_RAG
    9.5.6.1.1 Context Injection
    9.5.6.1.2 System Prompt Design
    9.5.6.1.3 Few-Shot Examples in RAG
    9.5.6.1.4 Citation Instruction
    9.5.6.1.5 "Answer based on context" Pattern
    9.5.6.1.6 "If not in context, say I don't know"
  9.5.6.2 Context_Window_Management
    9.5.6.2.1 Token Budget Calculation
    9.5.6.2.2 Context Tokens + Prompt Tokens + Output Tokens < Limit
    9.5.6.2.3 Truncation Strategy
    9.5.6.2.4 Dynamic Chunk Selection
    9.5.6.2.5 Summarize Context if Too Large
  9.5.6.3 Citation_Sourcing
    9.5.6.3.1 Source References in Output
    9.5.6.3.2 Document IDs in Metadata
    9.5.6.3.3 Prompt for Citation
    9.5.6.3.4 Post-processing Citations
    9.5.6.3.5 Verification of Citations
  9.5.6.4 Response_Formatting
    9.5.6.4.1 Structured Output
    9.5.6.4.2 JSON with Sources
    9.5.6.4.3 Markdown with Links
    9.5.6.4.4 Custom Output Parser

9.5.7 Advanced_RAG
  9.5.7.1 Agentic_RAG
    9.5.7.1.1 Agent Decides Retrieval Strategy
    9.5.7.1.2 Tool: Vector Search
    9.5.7.1.3 Tool: Keyword Search
    9.5.7.1.4 Tool: Web Search
    9.5.7.1.5 Agent Routes Based on Query
    9.5.7.1.6 Multi-Step Retrieval
    9.5.7.1.7 Self-Reflection and Retry
  9.5.7.2 Multi_Hop_RAG
    9.5.7.2.1 Requires Multiple Retrieval Steps
    9.5.7.2.2 Answer Needs Info from Multiple Documents
    9.5.7.2.3 Decompose into Sub-queries
    9.5.7.2.4 Sequential Retrieval
    9.5.7.2.5 Graph-based Multi-Hop
  9.5.7.3 Corrective_RAG_CRAG
    9.5.7.3.1 Retrieval Evaluation
    9.5.7.3.2 If Retrieval is Poor → Correct
    9.5.7.3.3 Grades: Correct, Incorrect, Ambiguous
    9.5.7.3.4 Rewrite Query and Retry
    9.5.7.3.5 Web Search Fallback
  9.5.7.4 Self_RAG
    9.5.7.4.1 Self-Reflection Tokens
    9.5.7.4.2 Retrieve? → Yes/No
    9.5.7.4.3 Is Relavant? → Yes/No
    9.5.7.4.4 Is Supported? → Yes/No
    9.5.7.4.5 Is Useful? → Yes/No
    9.5.7.4.6 Trained with Reflection Tokens
  9.5.7.5 Graph_RAG
    9.5.7.5.1 Build Knowledge Graph from Documents
    9.5.7.5.2 Entity Extraction
    9.5.7.5.3 Relationship Extraction
    9.5.7.5.4 Community Detection
    9.5.7.5.5 Graph Traversal for Answer
    9.5.7.5.6 Microsoft Graph RAG
    9.5.7.5.7 Neo4j + LLM
    9.5.7.5.8 When to Use (Relationship-Heavy Queries)
  9.5.7.6 Multimodal_RAG
    9.5.7.6.1 Images as Context
    9.5.7.6.2 Tables as Context
    9.5.7.6.3 Video as Context
    9.5.7.6.4 Multimodal Embeddings
    9.5.7.6.5 Multimodal LLM (GPT-4V, Gemini)
  9.5.7.7 HyDE
    9.5.7.7.1 Hypothetical Document Embeddings
    9.5.7.7.2 LLM Generates Hypothetical Answer
    9.5.7.7.3 Embed Hypothetical Answer
    9.5.7.7.4 Search with Hypothetical Embedding
    9.5.7.7.5 When to Use (Short Query Problem)

9.5.8 RAG_Evaluation
  9.5.8.1 RAGAS_Metrics
    9.5.8.1.1 Faithfulness (Answer grounded in context?)
    9.5.8.1.2 Answer Relevance (Answer relevant to question?)
    9.5.8.1.3 Context Relevance (Context relevant to question?)
    9.5.8.1.4 Context Precision
    9.5.8.1.5 Context Recall
    9.5.8.1.6 Answer Correctness (vs ground truth)
    9.5.8.1.7 RAGAS Pipeline
    9.5.8.1.8 Interpretation
  9.5.8.2 Faithfulness
    9.5.8.2.1 Definition
    9.5.8.2.2 How Measured (Statements → Verify against Context)
    9.5.8.2.3 LLM-as-Judge
    9.5.8.2.4 Score Interpretation
  9.5.8.3 Answer_Relevance
    9.5.8.3.1 Definition
    9.5.8.3.2 How Measured (Question from Answer → Compare to Original)
    9.5.8.3.3 Score Interpretation
  9.5.8.4 Context_Relevance
    9.5.8.4.1 Definition
    9.5.8.4.2 How Measured (Extract Sentences → Relevant?)
    9.5.8.4.3 Score Interpretation
  9.5.8.5 Custom_Evaluations
    9.5.8.5.1 Custom LLM-as-Judge
    9.5.8.5.2 Custom Criteria
    9.5.8.5.3 Human Evaluation
    9.5.8.5.4 A/B Testing

9.5.9 Production_RAG
  9.5.9.1 Scaling_Strategies
    9.5.9.1.1 Async Document Processing
    9.5.9.1.2 Batch Embedding
    9.5.9.1.3 Vector DB Sharding
    9.5.9.1.4 Load Balancing
  9.5.9.2 Caching_Layer
    9.5.9.2.1 Semantic Cache (Embedding Similarity)
    9.5.9.2.2 Exact Query Cache
    9.5.9.2.3 Response Cache
    9.5.9.2.4 Cache Invalidation
    9.5.9.2.5 Redis for Caching
  9.5.9.3 Async_Processing
    9.5.9.3.1 Async Document Ingestion
    9.5.9.3.2 Async Embedding
    9.5.9.3.3 Async Vector DB Operations
    9.5.9.3.4 Celery Workers for Ingestion
    9.5.9.3.5 Pub/Sub Triggers
  9.5.9.4 Error_Handling
    9.5.9.4.1 LLM API Errors (Retry, Fallback)
    9.5.9.4.2 Vector DB Errors
    9.5.9.4.3 Embedding Failures
    9.5.9.4.4 Empty Retrieval Handling
    9.5.9.4.5 Graceful Degradation
  9.5.9.5 Monitoring_Metrics
    9.5.9.5.1 Retrieval Latency (p50, p95, p99)
    9.5.9.5.2 LLM Latency
    9.5.9.5.3 End-to-End Latency
    9.5.9.5.4 Retrieval Count
    9.5.9.5.5 Cache Hit Rate
    9.5.9.5.6 Error Rate
    9.5.9.5.7 User Feedback
    9.5.9.5.8 Quality Metrics over Time

---

## 9.6 LangChain

9.6.1 Fundamentals
  9.6.1.1 Installation_Setup
    9.6.1.1.1 pip install langchain
    9.6.1.1.2 pip install langchain-openai
    9.6.1.1.3 pip install langchain-community
    9.6.1.1.4 pip install langchain-core
    9.6.1.1.5 Environment Variables
    9.6.1.1.6 Version Compatibility
  9.6.1.2 LCEL_LangChain_Expression_Language
    9.6.1.2.1 What is LCEL
    9.6.1.2.2 pipe() Operator
    9.6.1.2.3 Chain Composition
    9.6.1.2.4 Runnable Interface
    9.6.1.2.5 Why LCEL (Declarative, Streaming, Batch, Retry, Fallback)
  9.6.1.3 Runnable_Interface
    9.6.1.3.1 invoke() - Single Input
    9.6.1.3.2 batch() - Multiple Inputs
    9.6.1.3.3 stream() - Streaming Output
    9.6.1.3.4 astream() - Async Streaming
    9.6.1.3.5 ainvoke() - Async Single
    9.6.1.3.6 astream_log() - Streaming with Intermediates
    9.6.1.3.7 get_graph() - Visualization

9.6.2 Models
  9.6.2.1 ChatModels
    9.6.2.1.1 BaseChatModel
    9.6.2.1.2 ChatOpenAI
    9.6.2.1.3 ChatAnthropic
    9.6.2.1.4 ChatGoogleGenerativeAI
    9.6.2.1.5 Init Parameters (model, temperature, etc.)
    9.6.2.1.6 invoke() with HumanMessage/AIMessage/SystemMessage
    9.6.2.1.7 AIMessage Response
    9.6.2.1.8 Usage Metadata
    9.6.2.1.9 Bind Tools (function calling)
  9.6.2.2 LLMs
    9.6.2.2.1 BaseLLM
    9.6.2.2.2 OpenAI (Text Completion)
    9.6.2.2.3 When to Use LLM vs ChatModel
  9.6.2.3 Custom_Model_Wrappers
    9.6.2.3.1 Subclass BaseChatModel
    9.6.2.3.2 Implement _generate()
    9.6.2.3.3 Implement _llm_type()
    9.6.2.3.4 Properties (lc_secrets, lc_attributes)

9.6.3 Prompts
  9.6.3.1 PromptTemplate
    9.6.3.1.1 from_template()
    9.6.3.1.2 input_variables
    9.6.3.1.3 partial_variables
    9.6.3.1.4 format() / invoke()
    9.6.3.1.5 pipe() to Model
  9.6.3.2 ChatPromptTemplate
    9.6.3.2.1 from_messages()
    9.6.3.2.2 SystemMessagePromptTemplate
    9.6.3.2.3 HumanMessagePromptTemplate
    9.6.3.2.4 MessagesPlaceholder
    9.6.3.2.5 format_messages() / invoke()
  9.6.3.3 FewShotPromptTemplate
    9.6.3.3.1 examples
    9.6.3.3.2 example_prompt
    9.6.3.3.3 prefix, suffix
    9.6.3.3.4 example_selector
    9.6.3.3.5 format() / invoke()
  9.6.3.4 Output_Parsers
    9.6.3.4.1 StrOutputParser
    9.6.3.4.2 JsonOutputParser
    9.6.3.4.3 PydanticOutputParser
    9.6.3.4.4 CommaSeparatedListOutputParser
    9.6.3.4.5 StructuredOutputParser
    9.6.3.4.6 get_format_instructions()
    9.6.3.4.7 parse() / invoke()
    9.6.3.4.8 OutputFixingParser
    9.6.3.4.9 RetryWithErrorOutputParser

9.6.4 Chains
  9.6.4.1 LLMChain
    9.6.4.1.1 Legacy Chain (Still Used)
    9.6.4.1.2 prompt + llm
    9.6.4.1.3 run() / invoke()
    9.6.4.1.4 output_key
    9.6.4.1.5 return_final_only
  9.6.4.2 SequentialChain
    9.6.4.2.1 SimpleSequentialChain
    9.6.4.2.2 SequentialChain (Multiple Inputs/Outputs)
    9.6.4.2.3 output_variables
    9.6.4.2.4 input_variables
  9.6.4.3 RouterChain
    9.6.4.3.1 MultiPromptChain
    9.6.4.3.2 Router Prompt
    9.6.4.3.3 Destination Chains
    9.6.4.3.4 LLM Router
    9.6.4.3.5 LCEL Router Pattern
  9.6.4.4 Custom_Chains
    9.6.4.4.1 LCEL pipe() Pattern (Recommended)
    9.6.4.4.2 RunnablePassthrough
    9.6.4.4.3 RunnableLambda
    9.6.4.4.4 RunnableParallel
    9.6.4.4.5 RunnableBranch
    9.6.4.4.6 RunnableMap

9.6.5 Memory
  9.6.5.1 ConversationBufferMemory
    9.6.5.1.1 Stores Full Conversation
    9.6.5.1.2 memory_key
    9.6.5.1.3 return_messages
    9.6.5.1.4 human_prefix, ai_prefix
    9.6.5.1.5 save_context()
    9.6.5.1.6 load_memory_variables()
  9.6.5.2 ConversationSummaryMemory
    9.6.5.2.1 Summarizes Old Messages
    9.6.5.2.2 LLM for Summarization
    9.6.5.2.3 When to Use (Long Conversations)
  9.6.5.3 VectorStoreRetrieverMemory
    9.6.5.3.1 Stores in Vector Store
    9.6.5.3.2 Retrieves Relevant History
    9.6.5.3.3 When to Use (Very Long History)
  9.6.5.4 Custom_Memory
    9.6.5.4.1 BaseChatMemory Subclass
    9.6.5.4.2 Custom Save/Load Logic
  9.6.5.5 LCEL with Memory
    9.6.5.5.1 RunnableWithMessageHistory
    9.6.5.5.2 get_session_history
    9.6.5.5.3 session_id
    9.6.5.5.4 InMemoryHistory

9.6.6 Retrievers
  9.6.6.1 VectorStoreRetriever
    9.6.6.1.1 as_retriever()
    9.6.6.1.2 search_kwargs (k, filter)
    9.6.6.1.3 search_type (similarity, mmr)
  9.6.6.2 MultiQueryRetriever
    9.6.6.2.1 from_llm()
    9.6.6.2.2 include_original
    9.6.6.2.3 prompt
  9.6.6.3 ContextualCompressionRetriever
    9.6.6.3.1 base_compressor
    9.6.6.3.2 base_retriever
  9.6.6.4 ParentDocumentRetriever
    9.6.6.4.1 child_splitter
    9.6.6.4.2 parent_splitter
    9.6.6.4.3 vectorstore
  9.6.6.5 EnsembleRetriever
    9.6.6.5.1 retrievers (list)
    9.6.6.5.2 weights (list)
  9.6.6.6 SelfQueryRetriever
    9.6.6.6.1 from_llm()
    9.6.6.6.2 vectorstore_info
    9.6.6.6.3 attribute_info
    9.6.6.6.4 enable_limit
    9.6.6.6.5 use_original_query

9.6.7 Vector_Stores
  9.6.7.1 Milvus_Integration
    9.6.7.1.1 langchain_milvus
    9.6.7.1.2 Milvus.from_documents()
    9.6.7.1.3 Milvus.from_texts()
    9.6.7.1.4 as_retriever()
    9.6.7.1.5 similarity_search()
    9.6.7.1.6 similarity_search_with_score()
    9.6.7.1.7 max_marginal_relevance_search()
  9.6.7.2 Pinecone_Integration
    9.6.7.2.1 langchain_pinecone
    9.6.7.2.2 PineconeVectorStore.from_documents()
    9.6.7.2.3 Pinecone.from_existing_index()
    9.6.7.2.4 as_retriever()
  9.6.7.3 Chroma_Integration
    9.6.7.3.1 langchain_chroma
    9.6.7.3.2 Chroma.from_documents()
    9.6.7.3.3 Chroma(persist_directory=...)
    9.6.7.3.4 as_retriever()
  9.6.7.4 FAISS_Integration
    9.6.7.4.1 langchain_community.vectorstores.faiss
    9.6.7.4.2 FAISS.from_documents()
    9.6.7.4.3 In-Memory Only
    9.6.7.4.4 save_local() / load_local()
    9.6.7.4.5 as_retriever()
  9.6.7.5 Custom_Vector_Store
    9.6.7.5.1 VectorStore Subclass
    9.6.7.5.2 add_texts()
    9.6.7.5.3 similarity_search()
    9.6.7.5.4 from_texts() classmethod

9.6.8 Agents
  9.6.8.1 Agent_Types
    9.6.8.1.1 ReAct Agent
    9.6.8.1.2 OpenAI Functions Agent
    9.6.8.1.3 OpenAI Tools Agent
    9.6.8.1.4 Structured Chat Agent
    9.6.8.1.5 Agent Executor (Legacy)
    9.6.8.1.6 create_react_agent() (LCEL)
    9.6.8.1.7 create_tool_calling_agent() (LCEL)
  9.6.8.2 Tools
    9.6.8.2.1 Built_in_Tools
      9.6.8.2.1.1 search (DuckDuckGo)
      9.6.8.2.1.2 calculator
      9.6.8.2.1.3 wikipedia
      9.6.8.2.1.4 python_repl
      9.6.8.2.1.5 requests
      9.6.8.2.1.6 SQL Database Tools
      9.6.8.2.1.7 File System Tools
    9.6.8.2.2 Custom_Tools
      9.6.8.2.2.1 @tool Decorator
      9.6.8.2.2.2 StructuredTool Class
      9.6.8.2.2.3 Tool Function Schema
      9.6.8.2.2.4 args_schema (Pydantic)
      9.6.8.2.2.5 Tool Error Handling
      9.6.8.2.2.6 Tool with LLM Inside
    9.6.8.2.3 Tool_Callbacks
      9.6.8.2.3.1 ToolMessage
      9.6.8.2.3.2 Status (success, error)
      9.6.8.2.3.3 Artifact
  9.6.8.3 Agent_Executors
    9.6.8.3.1 AgentExecutor (Legacy)
    9.6.8.3.2 agent, tools, memory
    9.6.8.3.3 max_iterations
    9.6.8.3.4 early_stopping_method
    9.6.8.3.5 handle_parsing_errors
    9.6.8.3.6 verbose
    9.6.8.3.7 invoke() / stream()
    9.6.8.3.8 AgentFinish vs AgentAction
  9.6.8.4 LCEL_Agent (Recommended)
    9.6.8.4.1 create_react_agent()
    9.6.8.4.2 create_tool_calling_agent()
    9.6.8.4.3 AgentExecutor vs LCEL Agent
    9.6.8.4.4 agent_executor = AgentExecutor(agent=agent, tools=tools)
    9.6.8.4.5 agent.invoke({"input": "..."})
    9.6.8.4.6 agent.stream({"input": "..."})
    9.6.8.4.7 agent.astream_events()

9.6.9 Callbacks
  9.6.9.1 Callback_Handlers
    9.6.9.1.1 BaseCallbackHandler
    9.6.9.1.2 on_llm_start, on_llm_end
    9.6.9.1.3 on_chain_start, on_chain_end
    9.6.9.1.4 on_tool_start, on_tool_end
    9.6.9.1.5 on_retriever_start, on_retriever_end
    9.6.9.1.6 on_llm_new_token
  9.6.9.2 Streaming_Callbacks
    9.6.9.2.1 StreamingStdOutCallbackHandler
    9.6.9.2.2 Token-by-Token Output
    9.6.9.2.3 callbacks in invoke()
  9.6.9.3 Custom_Callbacks
    9.6.9.3.1 Logging Callback
    9.6.9.3.2 Metrics Callback
    9.6.9.3.3 Database Callback
    9.6.9.3.4 Webhook Callback

9.6.10 Document_Loaders
  9.6.10.1 Text_Loaders
    9.6.10.1.1 TextLoader
    9.6.10.1.2 CSVLoader
    9.6.10.1.3 JSONLoader
    9.6.10.1.4 UnstructuredLoader
  9.6.10.2 PDF_Loaders
    9.6.10.2.1 PyPDFLoader
    9.6.10.2.2 PyMuPDFLoader
    9.6.10.2.3 PDFPlumberLoader
    9.6.10.2.4 AmazonTextractPDFLoader
  9.6.10.3 Web_Loaders
    9.6.10.3.1 WebBaseLoader
    9.6.10.3.2 RecursiveUrlLoader
    9.6.10.3.3 SitemapLoader
    9.6.10.3.4 AsyncChromiumLoader
    9.6.10.3.5 PlaywrightLoader
  9.6.10.4 Database_Loaders
    9.6.10.4.1 PostgreSQLLoader
    9.6.10.4.2 SQLiteLoader
    9.6.10.4.3 MongoDBLoader
  9.6.10.5 Custom_Loaders
    9.6.10.5.1 BaseLoader
    9.6.10.5.2 lazy_load()
    9.6.10.5.3 Document Class

9.6.11 Text_Splitters
  9.6.11.1 RecursiveCharacterTextSplitter
  9.6.11.2 CharacterTextSplitter
  9.6.11.3 TokenTextSplitter
  9.6.11.4 MarkdownHeaderTextSplitter
  9.6.11.5 SemanticChunker
  9.6.11.6 NLTKTextSplitter
  9.6.11.7 SpacyTextSplitter
  9.6.11.8 (Detailed in 9.5.2.2)

9.6.12 Output_Parsers
  9.6.12.1 PydanticOutputParser
  9.6.12.2 JsonOutputParser
  9.6.12.3 StructuredOutputParser
  9.6.12.4 CommaSeparatedListOutputParser
  9.6.12.5 StrOutputParser
  9.6.12.6 (Detailed in 9.6.3.4)

9.6.13 LangServe
  9.6.13.1 LangServe_Setup
    9.6.13.1.1 pip install langserve
    9.6.13.1.2 FastAPI Integration
    9.6.13.1.3 add_routes()
    9.6.13.1.4 play.dev Built-in UI
  9.6.13.2 FastAPI_Integration
    9.6.13.2.1 app = FastAPI()
    9.6.13.2.2 add_routes(app, chain, path="/chain")
    9.6.13.2.3 Multiple Routes
    9.6.13.2.4 Custom Path
    9.6.13.2.5 CORS Middleware
  9.6.13.3 Custom_Routes
    9.6.13.3.1 APIHandler
    9.6.13.3.2 Custom Input/Output Types
    9.6.13.3.3 Custom Endpoints

---

## 9.7 LangGraph

9.7.1 Fundamentals
  9.7.1.1 What_is_LangGraph
    9.7.1.1.1 Extension of LangChain
    9.7.1.1.2 For Cyclic, Agent-like Workflows
    9.7.1.1.3 Stateful, Multi-Actor Applications
    9.7.1.1.4 When to Use vs Plain LangChain
  9.7.1.2 Graph_Concepts
    9.7.1.2.1 Nodes (Functions)
    9.7.1.2.2 Edges (Transitions)
    9.7.1.2.3 State (Shared Data)
    9.7.1.2.4 Directed Graph
    9.7.1.2.5 Cycles Allowed
  9.7.1.3 StateGraph
    9.7.1.3.1 StateGraph(StateSchema)
    9.7.1.3.2 add_node()
    9.7.1.3.3 add_edge()
    9.7.1.3.4 add_conditional_edges()
    9.7.1.3.5 set_entry_point()
    9.7.1.3.6 compile()
    9.7.1.3.7 invoke()
    9.7.1.3.8 stream()
  9.7.1.4 Installation_Setup
    9.7.1.4.1 pip install langgraph
    9.7.1.4.2 LangGraph Studio
    9.7.1.4.3 LangGraph Platform (Cloud)

9.7.2 State_Management
  9.7.2.1 TypedDict_State
    9.7.2.1.1 from typing import TypedDict, Annotated
    9.7.2.1.2 class State(TypedDict)
    9.7.2.1.3 Required and Optional Keys
    9.7.2.1.4 Nested TypedDict
    9.7.2.2 Pydantic_State
    9.7.2.2.1 from pydantic import BaseModel
    9.7.2.2.2 class State(BaseModel)
    9.7.2.2.3 vs TypedDict
    9.7.2.2.4 When to Use
  9.7.2.3 State_Schema
    9.7.2.3.1 Define What State Contains
    9.7.2.3.2 Keys and Types
    9.7.2.3.3 Default Values
  9.7.2.4 State_Reducers
    9.7.2.4.1 Annotated[type, reducer]
    9.7.2.4.2 operator.add (List Append)
    9.7.2.4.3 Custom Reducer Function
    9.7.2.4.4 Messages Reducer (append to list)
    9.7.2.4.5 When to Use Reducers
    9.7.2.4.6 Example: messages: Annotated[list, add]

9.7.3 Nodes
  9.7.3.1 Node_Definition
    9.7.3.1.1 def node_function(state: State) -> dict
    9.7.3.1.2 Must Return Partial State (dict)
    9.7.3.1.3 Return Only Keys to Update
    9.7.3.1.4 Can Be Async
  9.7.3.2 Node_Functions
    9.7.3.2.1 Simple Node (return dict)
    9.7.3.2.2 Node with LLM Call
    9.7.3.2.3 Node with Tool Execution
    9.7.3.2.4 Node with Conditional Logic
    9.7.3.2.5 Node with External API
  9.7.3.3 Node_Return_Values
    9.7.3.3.1 Must Be Dict
    9.7.3.3.2 Keys Must Match State Schema
    9.7.3.3.3 Partial Update (Not Full State)
    9.7.3.3.4 Return Empty Dict for No Update

9.7.4 Edges
  9.7.4.1 Normal_Edges
    9.7.4.1.1 add_edge("node_a", "node_b")
    9.7.4.1.2 Always Go from A to B
    9.7.4.1.3 Sequential Flow
  9.7.4.2 Conditional_Edges
    9.7.4.2.1 add_conditional_edges("source", router_function, mapping)
    9.7.4.2.2 router_function(state) -> str (node name)
    9.7.4.2.3 mapping = {"key": node_name, ...}
    9.7.4.2.4 Optional mapping (defaults to function return)
    9.7.4.2.5 Multiple Destinations
  9.7.4.3 Edge_Functions
    9.7.4.3.1 def router(state) -> str
    9.7.4.3.2 Read State, Decide Next Node
    9.7.4.3.3 Can Be Async
    9.7.4.3.4 Return Node Name String
  9.7.4.4 Mapping_Edges
    9.7.4.4.1 {"condition_result": "node_name"}
    9.7.4.4.2 Maps Router Output to Node
    9.7.4.4.3 Must Cover All Possible Returns
    9.7.4.4.4 "__end__" for Termination

9.7.5 Graph_Types
  9.7.5.1 StateGraph
    9.7.5.1.1 Primary Graph Type
    9.7.5.1.2 StateGraph(StateSchema)
    9.7.5.1.3 Most Flexible
  9.7.5.2 MessageGraph
    9.7.5.2.1 State is list[BaseMessage]
    9.7.5.2.2 Simpler for Chatbots
    9.7.5.2.3 Deprecated (Use StateGraph)
  9.7.5.3 Custom_Graphs
    9.7.5.3.1 Custom State Class
    9.7.5.3.2 Custom Checkpointer

9.7.6 Control_Flow
  9.7.6.1 Linear_Flow
    9.7.6.1.1 A → B → C → End
    9.7.6.1.2 add_edge() Chain
    9.7.6.1.3 When to Use
  9.7.6.2 Branching
    9.7.6.2.1 A → B or C (Conditional)
    9.7.6.2.2 add_conditional_edges()
    9.7.6.2.3 Router Function
  9.7.6.3 Loops
    9.7.6.3.1 A → B → A (Cycle)
    9.7.6.3.2 Max Iterations
    9.7.6.3.3 Termination Condition in Router
    9.7.6.3.4 Recursion Limit
  9.7.6.4 Parallel_Execution
    9.7.6.4.1 Send to Multiple Nodes
    9.7.6.4.2 Fan-out Pattern
    9.7.6.4.3 Wait for All (Join)
    9.7.6.4.4 Send() API
  9.7.6.5 Human_in_the_Loop
    9.7.6.5.1 interrupt_before
    9.7.6.5.2 interrupt_after
    9.7.6.5.3 How It Works (Suspend Graph)
    9.7.6.5.4 Resume with Command
    9.7.6.5.5 Human_Review
      9.7.6.5.5.1 Suspend Before Sensitive Action
      9.7.6.5.5.2 Human Reviews State
      9.7.6.5.5.3 Resume or Modify
      9.7.6.5.5.4 Approval_Workflows
        9.7.6.5.4.1 Suspend for Approval
        9.7.6.5.4.2 Approve → Continue
        9.7.6.5.4.3 Reject → Different Path
        9.7.6.5.4.4 Audit Trail

9.7.7 Agent_Patterns
  9.7.7.1 ReAct_Agent
    9.7.7.1.1 Nodes: agent, tools, act
    9.7.7.1.2 Conditional Edge: Should Continue?
    9.7.7.1.3 Loop Until No Tool Call
    9.7.7.1.4 prebuilt.create_react_agent()
  9.7.7.2 Tool_Calling_Agent
    9.7.7.2.1 Uses LLM Native Tool Calling
    9.7.7.2.2 Simpler than ReAct
    9.7.7.2.3 prebuilt.create_tool_calling_agent()
    9.7.7.2.4 ToolNode(tools)
    9.7.7.2.5 tools_condition (Router)
  9.7.7.3 Multi_Agent
    9.7.7.3.1 Supervisor_Pattern
      9.7.7.3.1.1 Supervisor Routes to Workers
      9.7.7.3.1.2 Workers Report Back
      9.7.7.3.1.3 Supervisor Decides Next
      9.7.7.3.1.4 Implementation
    9.7.7.3.2 Swarm_Pattern
      9.7.7.3.2.1 Agents Can Call Other Agents
      9.7.7.3.2.2 Handoff Tool
      9.7.7.3.2.3 No Central Supervisor
      9.7.7.3.2.4 Implementation
    9.7.7.3.3 Hierarchical_Agents
      9.7.7.3.3.1 Nested Supervisor
      9.7.7.3.3.2 Team Lead → Workers
      9.7.7.3.3.3 Implementation
    9.7.7.3.4 Handoff_Pattern
      9.7.7.3.4.1 transfer_to_agent Tool
      9.7.7.3.4.2 Agent Completes, Hands Off
      9.7.7.3.4.3 State Transfer
      9.7.7.3.4.4 Implementation
  9.7.7.4 Agent_with_Memory
    9.7.7.4.1 Checkpointer for Memory
    9.7.7.4.2 State Persistence
    9.7.7.4.3 Conversation History in State
    9.7.7.4.4 Thread ID for Isolation
  9.7.7.5 Agent_with_RAG
    9.7.7.5.1 Retriever as Tool
    9.7.7.5.2 Agent Decides When to Retrieve
    9.7.7.5.3 create_retriever_tool()
    9.7.7.5.4 Implementation

9.7.8 Persistence
  9.7.8.1 Checkpointer
    9.7.8.1.1 What is Checkpointer
    9.7.8.1.2 compile(checkpointer=...)
    9.7.8.1.3 thread_id for Isolation
    9.7.8.1.4 invoke({"input": ..., "config": {"configurable": {"thread_id": "1"}}})
  9.7.8.2 Memory_Saver
    9.7.8.2.1 MemorySaver() - In-Memory
    9.7.8.2.2 For Development/Testing
    9.7.8.2.3 Not Persistent Across Restarts
  9.7.8.3 SQLite_Checkpointer
    9.7.8.3.1 SqliteSaver.from_conn_string()
    9.7.8.3.2 Persistent Storage
    9.7.8.3.3 For Production (Small Scale)
  9.7.8.4 Postgres_Checkpointer
    9.7.8.4.1 PostgresSaver.from_conn_string()
    9.7.8.4.2 Production Ready
    9.7.8.4.3 Thread Management
    9.7.8.4.4 Async Support

9.7.9 Streaming
  9.7.9.1 Node_Streaming
    9.7.9.1.1 stream() Method
    9.7.9.1.2 StreamMode.values (updates, messages, events, custom)
    9.7.9.1.3 for event in graph.stream(input):
    9.7.9.2 Token_Streaming
    9.7.9.2.1 stream_mode="messages"
    9.7.9.2.2 AIMessageChunk Tokens
    9.7.9.2.3 Real-time Output
  9.7.9.3 Custom_Streaming
    9.7.9.3.1 astream_events()
    9.7.9.3.2 Event Types
    9.7.9.3.3 on_chat_model_stream
    9.7.9.3.4 Custom Stream Handler

9.7.10 Subgraphs
  9.7.10.1 Subgraph_Definition
    9.7.10.1.1 Compiled Graph as Node
    9.7.10.1.2 add_node("name", subgraph.compile())
    9.7.10.1.3 Encapsulation
  9.7.10.2 State_Mapping
    9.7.10.2.1 Subgraph Has Own State
    9.7.10.2.2 State Transformation at Boundary
    9.7.10.2.3 Input/Output Mapping
  9.7.10.3 Nested_Graphs
    9.7.10.3.1 Graph in Graph in Graph
    9.7.10.3.2 Multi-level Hierarchies
    9.7.10.3.3 Complexity Management

9.7.11 Error_Handling
  9.7.11.1 Node_Failures
    9.7.11.1.1 Exception in Node Function
    9.7.11.1.2 Graph Raises Exception
    9.7.11.1.3 Try-Except in Node
  9.7.11.2 Retry_Logic
    9.7.11.2.1 Retry Node on Failure
    9.7.11.2.2 Conditional Edge for Retry
    9.7.11.2.3 Max Retries State
  9.7.11.3 Fallback_Nodes
    9.7.11.3.1 Error → Fallback Node
    9.7.11.3.2 Graceful Degradation
    9.7.11.3.3 Conditional Edge on Exception

9.7.12 Deployment
  9.7.12.1 LangGraph_Studio
    9.7.12.1.1 Visual Graph Builder
    9.7.12.1.2 Debug and Test
    9.7.12.1.3 Local Development
  9.7.12.2 LangGraph_Platform
    9.7.12.2.1 Cloud Deployment
    9.7.12.2.2 API Endpoints
    9.7.12.2.3 Cron Jobs
    9.7.12.2.4 Human-in-the-Loop UI
    9.7.12.2.5 Streaming Support
  9.7.12.3 FastAPI_Serve
    9.7.12.3.1 LangServe + LangGraph
    9.7.12.3.2 Custom FastAPI Endpoint
    9.7.12.3.3 Websocket for Streaming
    9.7.12.3.4 Thread Management
  9.7.12.4 Docker_Deployment
    9.7.12.4.1 Dockerfile
    9.7.12.4.2 Docker Compose
    9.7.12.4.3 Environment Variables
    9.7.12.4.4 Health Check

9.7.13 Real_World_Patterns
  9.7.13.1 Customer_Support_Agent
    9.7.13.1.1 Triage → FAQ → Human Escalation
    9.7.13.1.2 Tool: Knowledge Base Search
    9.7.13.1.3 Tool: Create Ticket
    9.7.13.1.4 Human Approval for Actions
  9.7.13.2 Code_Review_Agent
    9.7.13.2.1 Read Code → Analyze → Suggest
    9.7.13.2.2 Tool: File Read
    9.7.13.2.3 Tool: Git Diff
    9.7.13.2.4 Multi-file Analysis
  9.7.13.3 Research_Agent
    9.7.13.3.1 Query → Search → Summarize → Cite
    9.7.13.3.2 Multiple Sources
    9.7.13.3.3 Synthesis Node
    9.7.13.3.4 Citation Verification
  9.7.13.4 Document_Analysis_Agent
    9.7.13.4.1 Upload → Parse → Extract → Summarize
    9.7.13.4.2 Multi-format Support
    9.7.13.4.3 Structured Output
  9.7.13.5 Multi_Turn_Conversation
    9.7.13.5.1 Checkpointer for History
    9.7.13.5.2 Context Window Management
    9.7.13.5.3 Summary of Old Messages

---

## 9.8 LlamaIndex

9.8.1 Fundamentals
  9.8.1.1 What is LlamaIndex
    9.8.1.1.1 Data Framework for LLM Apps
    9.8.1.1.2 Focus on Data Ingestion and Retrieval
    9.8.1.1.3 vs LangChain (Data-Centric vs Agentic)
    9.8.1.1.4 When to Use Which
  9.8.1.2 Installation_Setup
    9.8.1.2.1 pip install llama-index
    9.8.1.2.2 pip install llama-index-core
    9.8.1.2.3 LlamaIndex Modules

9.8.2 Data_Connectors
  9.8.2.1 SimpleDirectoryReader
  9.8.2.2 SimpleWebPageReader
  9.8.2.3 NotionPageReader
  9.8.2.4 WikipediaReader
  9.8.2.5 DatabaseReader
  9.8.2.6 Custom Readers

9.8.3 Index_Structures
  9.8.3.1 Vector_Store_Index
    9.8.3.1.1 Most Common
    9.8.3.1.2 VectorStoreIndex.from_documents()
    9.8.3.1.3 as_query_engine()
  9.8.3.2 List_Index
    9.8.3.2.1 Simple List
    9.8.3.2.2 No Embedding
    9.8.3.2.3 LLM Selects Relevant
  9.8.3.3 Tree_Index
    9.8.3.3.1 Hierarchical Summary
    9.8.3.3.2 Tree Traversal
    9.8.3.3.3 Good for Overview + Detail
  9.8.3.4 Knowledge_Graph_Index
    9.8.3.4.1 Entity-Relationship Extraction
    9.8.3.4.2 Graph-Based Retrieval
    9.8.3.4.3 Good for Relationship Queries

9.8.4 Query_Engines
  9.8.4.1 VectorIndexQueryEngine
  9.8.4.2 SubQuestionQueryEngine
  9.8.4.3 RouterQueryEngine
  9.8.4.4 RetrieverQueryEngine
  9.8.4.5 Custom Query Engine

9.8.5 Chat_Engines
  9.8.5.1 CondensePlusContextChatEngine
  9.8.5.2 ContextChatEngine
  9.8.5.3 StreamingChatEngine
  9.8.5.4 Custom Chat Engine

9.8.6 Agents
  9.8.6.1 ReActAgent
  9.8.6.2 OpenAIAgent
  9.8.6.3 Custom Tools
  9.8.6.4 Agent with RAG

9.8.7 LlamaIndex_vs_LangChain
  9.8.7.1 Data Ingestion (LlamaIndex Stronger)
  9.8.7.2 Agent Framework (LangChain Stronger)
  9.8.7.3 Index Structures (LlamaIndex Unique)
  9.8.7.4 Community (LangChain Larger)
  9.8.7.5 When to Use Which
  9.8.7.6 Using Together
```