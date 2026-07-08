# 4.1 LLM Fundamentals

*   **4.1.1 Transformer Architecture:** Attention mechanism, positional encoding, encoder-decoder.
*   **4.1.2 Prompt Engineering:** Zero-shot, few-shot, chain-of-thought, ReAct, structured output.
*   **4.1.3 Context Windows:** Token counting, context compression, long-context strategies.
*   **4.1.4 API Mastery:** OpenAI, Anthropic, Google — multi-provider abstraction.

# LLM Fundamentals — Complete Learning Index

Here's a detailed, structured index. We'll go topic-by-topic, and you can tell me **"let's start with Topic 1"** or **"jump to Topic 4"** whenever you're ready.

---

## **Module 4.1: Foundations**
1. **What is a Language Model?**
   - Statistical language models vs. neural language models
   - N-grams, Markov chains, and their limitations
2. **The Deep Learning Primer (for LLMs)**
   - Neural networks, backpropagation, activation functions
   - Embeddings: word2vec, GloVe, fastText
   - Recurrent Neural Networks (RNNs, LSTMs, GRUs) and why they fell short
3. **The Transformer Revolution**
   - The "Attention Is All You Need" paper (2017)
   - Self-attention mechanism: Query, Key, Value (Q, K, V)
   - Multi-head attention
   - Positional encodings
   - Encoder-decoder vs. decoder-only architectures

---

## **Module 4.2: Architecture Deep Dive**
4. **The GPT Architecture (Decoder-Only)**
   - Causal (autoregressive) masking
   - Layer normalization (Pre-LN vs. Post-LN)
   - Feed-forward networks (FFN) and activation functions (GELU, SwiGLU)
   - Tokenization and the embedding layer
5. **The BERT Architecture (Encoder-Only)**
   - Bidirectional attention and masked language modeling (MLM)
   - Next Sentence Prediction (NSP)
   - Use cases: classification, NER, QA
6. **T5, BART, and Encoder-Decoder Models**
   - Span corruption, denoising objectives
   - When to use encoder-decoder vs. decoder-only

---

## **Module 4.3: Training LLMs**
7. **Pre-Training**
   - Objective functions: next-token prediction, masked modeling
   - Training data: Common Crawl, C4, The Pile, deduplication, filtering
   - Scaling laws (Chinchilla, Kaplan, etc.)
   - Compute requirements and distributed training (data/model/pipeline parallelism)
8. **Tokenization**
   - Byte-Pair Encoding (BPE)
   - WordPiece, SentencePiece, Unigram
   - Byte-level BPE (BBPE) and the "Unicode problem"
   - Vocabulary size trade-offs
9. **Optimization & Training Tricks**
   - AdamW, learning rate schedules (warmup, cosine decay)
   - Gradient clipping, mixed precision training (FP16/BF16)
   - Gradient checkpointing, ZeRO (DeepSpeed), FSDP
   - FlashAttention and memory-efficient attention

---

## **Module 4.4: Alignment & Post-Training**
10. **Fine-Tuning (Supervised Fine-Tuning — SFT)**
    - Full fine-tuning vs. parameter-efficient fine-tuning (PEFT)
    - Instruction tuning and dataset formats (Alpaca, ShareGPT, etc.)
11. **Parameter-Efficient Fine-Tuning (PEFT)**
    - LoRA (Low-Rank Adaptation) and QLoRA
    - Prefix tuning, Prompt tuning, P-tuning
    - Adapter layers and IA³
12. **Reinforcement Learning from Human Feedback (RLHF)**
    - Reward modeling
    - PPO (Proximal Policy Optimization) for LLMs
    - DPO (Direct Preference Optimization) — the modern alternative
13. **Constitutional AI & Self-Alignment**
    - RL from AI Feedback (RLAIF)
    - Self-critique and revision

---

## **Module 4.5: Inference & Generation**
14. **Text Generation Strategies**
    - Greedy decoding, beam search
    - Sampling: temperature, top-k, top-p (nucleus sampling)
    - Contrastive search, MCTS for text generation
15. **KV-Cache & Inference Optimization**
    - What is KV-cache and why it matters
    - Quantization: INT8, INT4, GPTQ, AWQ, GGUF
    - Speculative decoding, vLLM (PagedAttention)

---

## **Module 4.6: Evaluation & Safety**
16. **Benchmarks & Metrics**
    - Perplexity, BLEU, ROUGE
    - MMLU, HellaSwag, TruthfulQA, HumanEval, GSM8K
    - LLM-as-a-Judge and MT-bench
17. **Hallucinations & Factual Accuracy**
    - Types of hallucinations
    - Retrieval-Augmented Generation (RAG) basics
18. **Safety, Bias, and Red-Teaming**
    - Jailbreaking, prompt injection
    - Alignment tax and over-refusal
    - Guardrails and content moderation

---

## **Module 4.7: Modern LLM Ecosystem**
19. **Mixture of Experts (MoE)**
    - Sparse vs. dense models
    - Switch Transformer, Mixtral 8x7B
20. **Multimodal LLMs**
    - Vision encoders (CLIP, ViT) + LLM fusion
    - Audio, video, and unified architectures
21. **Long Context & Memory**
    - Rotary Positional Embeddings (RoPE)
    - ALiBi, xPos, YaRN, LongLoRA
    - Hierarchical attention and memory mechanisms
22. **Agentic AI & Tool Use**
    - Function calling, ReAct pattern
    - Multi-agent systems

---

## **Module 4.8: Building & Deploying**
23. **The LLM Stack**
    - Frameworks: Hugging Face Transformers, LangChain, LlamaIndex
    - Serving: vLLM, TensorRT-LLM, TGI
    - Vector DBs for RAG: Pinecone, Weaviate, Chroma, FAISS
24. **Cost, Latency, and Trade-offs**
    - Model distillation (e.g., Llama 3.1 → distilled versions)
    - Edge deployment and on-device LLMs

---

