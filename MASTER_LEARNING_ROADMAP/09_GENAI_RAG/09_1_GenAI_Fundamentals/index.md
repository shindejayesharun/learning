# 9.1 GenAI Fundamentals

## 9.1.1 What_is_GenAI

### 9.1.1.1 Definition of Generative AI

Generative AI refers to artificial intelligence systems capable of creating new content (text, images, audio, code, etc.) rather than simply analyzing or classifying existing data. These systems learn patterns from training data and use this knowledge to generate novel outputs that resemble the training data but aren't direct copies.

Key characteristics of Generative AI:
- Creates new content rather than just analyzing existing content
- Learns underlying patterns and structures from training data
- Can produce diverse outputs from the same input
- Often operates probabilistically rather than deterministically

### 9.1.1.2 Generative vs Discriminative Models

**Generative Models:**
- Learn the joint probability distribution P(X, Y)
- Can generate new samples from the learned distribution
- Examples: GPT, DALL-E, Midjourney, Stable Diffusion
- More complex to train but more versatile

**Discriminative Models:**
- Learn the conditional probability P(Y|X)
- Focus on classifying or predicting based on input
- Examples: BERT (for classification), traditional CNNs for image classification
- Typically simpler to train and more efficient for specific tasks

**Comparison:**
| Aspect | Generative | Discriminative |
|--------|------------|----------------|
| Goal | Model how data is generated | Model decision boundary |
| Output | New data samples | Class labels or predictions |
| Training | Often more complex | Typically simpler |
| Use Cases | Content creation, data augmentation | Classification, regression |

### 9.1.1.3 History and Evolution

**Early Foundations (1950s-1980s):**
- 1950s: Turing's "Computing Machinery and Intelligence" paper
- 1960s-70s: Early rule-based systems and ELIZA
- 1980s: Connectionism and neural networks gain attention

**Statistical and Neural Approaches (1990s-2000s):**
- 1990s: Hidden Markov Models and statistical approaches
- 1998: LSTM networks introduced
- Early 2000s: Neural language models begin to emerge

**Deep Learning Revolution (2010s):**
- 2014: Generative Adversarial Networks (GANs) introduced
- 2017: Transformer architecture published in "Attention is All You Need"
- 2018: GPT-1 and BERT released, demonstrating transformer capabilities

**Modern Era (2020s):**
- 2020: GPT-3 demonstrates impressive few-shot learning
- 2022: DALL-E 2, Midjourney, and Stable Diffusion revolutionize image generation
- 2022-2023: ChatGPT brings conversational AI to the mainstream
- 2023-2024: GPT-4, Claude, Gemini, and open-source models like LLaMA advance capabilities

### 9.1.1.4 Current State of GenAI

The current GenAI landscape is characterized by:

**Capabilities:**
- High-quality text generation that can mimic human writing styles
- Sophisticated image generation with detailed control
- Multi-modal models that can process and generate text, images, and audio
- Specialized models for code generation, scientific reasoning, and more

**Challenges:**
- Hallucinations and factual inaccuracies
- Bias and fairness issues
- High computational requirements
- Regulatory and ethical concerns
- Data privacy considerations

**Trends:**
- Increasing model sizes and capabilities
- More efficient training and inference techniques
- Specialized models for specific domains
- Improved alignment with human values and instructions
- Growing open-source ecosystem

### 9.1.1.5 GenAI Landscape Overview

**Major Players:**
- **OpenAI:** GPT series, DALL-E, Whisper
- **Google:** Gemini, PaLM, Imagen
- **Anthropic:** Claude series
- **Meta:** LLaMA series
- **Mistral AI:** Mistral models
- **Stability AI:** Stable Diffusion

**Open Source Ecosystem:**
- Hugging Face: Model hub and transformers library
- EleutherAI: GPT-Neo, GPT-J
- BigScience: BLOOM
- Databricks: Dolly
- LMSYS: Vicuna

**Application Areas:**
- Content creation (writing, art, music)
- Code generation and assistance
- Customer service and chatbots
- Search and information retrieval
- Education and tutoring
- Scientific research and analysis

## 9.1.2 LLM_Architecture_Deep_Dive

### 9.1.2.1 GPT_Architecture

#### 9.1.2.1.1 Decoder-Only Transformer

GPT (Generative Pre-trained Transformer) uses a decoder-only transformer architecture, which means:

- It consists only of the decoder portion of the original transformer
- It uses masked self-attention to prevent attending to future tokens
- It's optimized for autoregressive generation (predicting the next token)

The decoder-only design was chosen because:
- It naturally fits the next-token prediction task
- It's more efficient than encoder-decoder for generation
- It allows for simpler training objectives

#### 9.1.2.1.2 Autoregressive Generation

GPT generates text autoregressively, meaning:

- It produces one token at a time
- Each new token is conditioned on all previously generated tokens
- The generation process continues until a stopping condition is met (e.g., special end token, maximum length)

The probability of generating a sequence is:
P(x₁, x₂, ..., xₙ) = P(x₁) × P(x₂|x₁) × P(x₃|x₁,x₂) × ... × P(xₙ|x₁,...,xₙ₋₁)

During training, the model learns to predict the next token given all previous tokens, and during inference, it uses these learned probabilities to generate text.

#### 9.1.2.1.3 Token Embedding + Positional Encoding

**Token Embedding:**
- Converts discrete token IDs to continuous vectors
- Learned during training
- Dimension typically ranges from 768 to 12,288 depending on model size
- Vocabulary size typically around 50,000 to 100,000 tokens

**Positional Encoding:**
- Adds position information to token embeddings
- In original GPT, learned positional embeddings are used
- Position embeddings have the same dimension as token embeddings
- Added element-wise to token embeddings

The combined embedding for a token at position i is:
e_i = token_embedding(token_i) + position_embedding(i)

#### 9.1.2.1.4 Layer Stack (N Layers)

GPT consists of N identical transformer layers stacked on top of each other. Each layer contains:

1. **Masked Multi-Head Self-Attention:**
   - Allows each position to attend to all previous positions
   - Uses multiple attention heads to capture different types of relationships
   - Implements causal masking to prevent information flow from future tokens

2. **Position-wise Feed-Forward Network:**
   - Applied independently to each position
   - Typically consists of two linear transformations with a non-linearity in between
   - Often expands the dimension by 4x then projects back

3. **Layer Normalization:**
   - Applied before each sub-layer (pre-norm) or after (post-norm)
   - Modern GPT models typically use pre-norm for better training stability

4. **Residual Connections:**
   - Skip connections around each sub-layer
   - Helps with gradient flow during training

The number of layers N varies by model size:
- GPT-2 Small: 12 layers
- GPT-3 175B: 96 layers
- GPT-4: Estimated 120 layers

#### 9.1.2.1.5 Final Layer Norm + Linear + Softmax

After the final transformer layer, the output goes through:

1. **Final Layer Normalization:**
   - Normalizes the output of the last transformer layer
   - Stabilizes the final predictions

2. **Linear Projection:**
   - Projects the hidden state to the vocabulary dimension
   - Often shares weights with the token embedding matrix (weight tying)
   - Produces logits for each token in the vocabulary

3. **Softmax:**
   - Converts logits to probabilities
   - During training, used with cross-entropy loss
   - During inference, can be modified with temperature, top-k, top-p, etc.

#### 9.1.2.1.6 Parameter Count Breakdown

The parameters in a GPT model are distributed across:

1. **Token Embeddings:** vocab_size × hidden_dim
2. **Position Embeddings:** max_seq_len × hidden_dim
3. **Transformer Layers:**
   - Attention: 4 × hidden_dim² (Q, K, V projections + output projection)
   - Feed-Forward: 2 × hidden_dim × 4×hidden_dim (expansion and projection)
   - Layer Norms: 2 × 2 × hidden_dim (pre-norm and post-norm)
4. **Final Layer Norm:** 2 × hidden_dim
5. **Output Projection:** vocab_size × hidden_dim (if not weight-tied)

For a GPT-3 175B model:
- 96 layers
- 12,288 hidden dimension
- 96 attention heads
- 175 billion parameters in total

#### 9.1.2.1.7 Compute Requirements

Training large GPT models requires significant computational resources:

**GPT-3 175B:**
- Training data: ~300 billion tokens
- Training compute: ~3.14×10²³ FLOPS
- Hardware: Thousands of GPUs (estimated)
- Training time: Weeks to months
- Estimated cost: $4-12 million

**Inference Compute:**
- Proportional to parameter count and sequence length
- Can be optimized with techniques like KV caching, quantization, etc.
- Cost scales with usage (tokens processed)

**Scaling Laws:**
- Performance improves predictably with more parameters, data, and compute
- Chinchilla scaling laws suggest optimal data-to-parameter ratio
- Led to more efficient training of smaller models on more data

### 9.1.2.2 LLaMA_Architecture

#### 9.1.2.2.1 Differences from GPT

LLaMA (Large Language Model Meta AI) introduces several key architectural improvements over the original GPT design:

1. Uses RMSNorm instead of LayerNorm
2. Implements Rotary Position Embedding (RoPE) instead of learned positional embeddings
3. Uses SwiGLU activation function instead of ReLU/GELU
4. Removes bias terms in attention and feed-forward layers
5. Implements Grouped Query Attention (GQA) in larger variants

These changes result in:
- Better training stability
- More efficient inference
- Improved performance at smaller model sizes
- Better handling of longer sequences

#### 9.1.2.2.2 RMSNorm vs LayerNorm

**LayerNorm (used in GPT):**
- Normalizes across the hidden dimension
- Computes mean and variance
- Applies learned scale and shift parameters
- Computationally more expensive

**RMSNorm (used in LLaMA):**
- Root Mean Square Normalization
- Only computes the root mean square (no mean subtraction)
- Simpler and faster computation
- Comparable performance with better efficiency

Mathematical comparison:
- LayerNorm: x_norm = (x - μ) / √(σ² + ε) × γ + β
- RMSNorm: x_norm = x / √(mean(x²) + ε) × γ

RMSNorm removes the mean subtraction and the β parameter, reducing computation while maintaining similar performance.

#### 9.1.2.2.3 RoPE Positional Encoding

**Rotary Position Embedding (RoPE):**
- Encodes position information by rotating the embedding vectors
- Applied to query and key vectors in attention
- Has relative position encoding properties
- Better generalization to longer sequences than learned embeddings

**How RoPE works:**
1. For each position, create a rotation matrix based on the position index
2. Apply this rotation to query and key vectors
3. The dot product between rotated queries and keys naturally incorporates relative position information

**Advantages:**
- More efficient than learned positional embeddings
- Better extrapolation to longer sequences
- Encodes relative positions naturally
- No additional parameters needed

#### 9.1.2.2.4 SwiGLU Activation

**SwiGLU Activation Function:**
- Combines Swish (SiLU) activation with a gating mechanism
- Used in the feed-forward network instead of ReLU or GELU
- Formula: SwiGLU(x, W, V, b, c, W₂) = (xW + b) ⊗ σ(xV + c) W₂

**Components:**
1. A gated linear unit with Swish activation
2. Element-wise multiplication with another linear transformation
3. Final projection to the original dimension

**Advantages:**
- Better performance than standard activations
- More expressive than simple ReLU/GELU
- Used in many modern LLMs (LLaMA, PaLM, etc.)

#### 9.1.2.2.5 No Bias in Attention/FFN

LLaMA removes bias terms in:
- Query, Key, Value projections in attention
- Output projection in attention
- Feed-forward network layers

**Reasons:**
- Modern transformers often use LayerNorm/RMSNorm before these layers
- The normalization already centers the data, making bias less useful
- Slight reduction in parameters and computation
- No significant performance impact

This is a small but efficient optimization that has become common in newer architectures.

#### 9.1.2.2.6 Rotary Embedding Details

**Mathematical Formulation:**
For a d-dimensional embedding, RoPE divides it into d/2 pairs:
- For each pair (x_{2i}, x_{2i+1}) at position m:
  - Apply rotation by angle mθ_i
  - Where θ_i = 10000^{-2i/d}

**Implementation:**
```python
def apply_rotary_emb(x, cos, sin):
    # x: [batch, seq_len, n_heads, head_dim]
    # cos, sin: [seq_len, head_dim/2]
    x1, x2 = x[..., :x.shape[-1]//2], x[..., x.shape[-1]//2:]
    # Rotate
    rotated = torch.cat((-x2, x1), dim=-1)
    # Apply rotation
    return x * cos + rotated * sin
```

**Properties:**
- Relative position encoding: dot(q_m, k_n) depends on m-n
- Decaying attention for distant positions (with appropriate θ_i values)
- No maximum sequence length in the encoding itself (though practical limits exist)

#### 9.1.2.2.7 Grouped Query Attention (GQA)

**Grouped Query Attention:**
- Reduces the number of key-value head groups compared to query heads
- Compromise between Multi-Head Attention (MHA) and Multi-Query Attention (MQA)
- Improves inference efficiency with minimal quality loss

**How it works:**
- Group Q heads and share K,V heads within each group
- For example, with 32 query heads and 8 KV heads, each KV head serves 4 query heads
- Reduces KV cache size and memory bandwidth requirements

**Advantages:**
- Faster inference due to smaller KV cache
- Better quality than Multi-Query Attention
- Particularly beneficial for larger models

**Implementation in LLaMA:**
- LLaMA 7B, 13B: Standard Multi-Head Attention
- LLaMA 34B, 65B: Grouped Query Attention with GQA groups

### 9.1.2.3 Mistral_Architecture

#### 9.1.2.3.1 Sliding Window Attention

**Sliding Window Attention (SWA):**
- Limits attention to a fixed window of previous tokens
- Reduces computational complexity from O(n²) to O(n×w) where w is window size
- Allows for efficient processing of very long sequences

**How it works:**
- Each token can only attend to the previous w tokens
- The window slides as we process the sequence
- Still maintains causality (no looking ahead)

**Advantages:**
- Constant memory usage regardless of sequence length
- Faster inference for long sequences
- Enables processing of sequences longer than the training window length

**In Mistral models:**
- Window size typically set to 4096 tokens
- Allows for efficient handling of long documents

#### 9.1.2.3.2 GQA Details

Mistral uses Grouped Query Attention similar to LLaMA:

- Mistral 7B: 32 query heads, 8 KV heads (4:1 ratio)
- Mistral 8x7B (Mixtral): Same GQA configuration in each expert

**Benefits in Mistral:**
- Reduced KV cache size (important for long sequences with SWA)
- Faster inference without significant quality degradation
- Better utilization of GPU memory bandwidth

#### 9.1.2.3.3 SWA Implementation

**Technical Implementation:**
```python
def sliding_window_attention(query, key, value, window_size):
    # query, key, value: [batch, n_heads, seq_len, head_dim]
    seq_len = query.shape[2]
    
    # Create attention mask for sliding window
    mask = torch.zeros(seq_len, seq_len)
    for i in range(seq_len):
        for j in range(max(0, i - window_size), i + 1):
            mask[i, j] = 1
    
    # Apply mask to attention scores
    scores = torch.matmul(query, key.transpose(-2, -1)) / math.sqrt(head_dim)
    scores = scores.masked_fill(mask == 0, float('-inf'))
    
    # Compute attention weights and apply to values
    attn_weights = F.softmax(scores, dim=-1)
    output = torch.matmul(attn_weights, value)
    
    return output
```

**Optimizations:**
- Efficient implementation avoids materializing the full attention matrix
- Uses rolling buffer for KV cache
- Custom CUDA kernels for performance

#### 9.1.2.3.4 Cache Optimization

**KV Cache with SWA:**
- Only needs to store the last window_size KV pairs
- Older entries can be discarded or moved to slower memory
- Significant memory savings for long sequences

**Cache Management Strategies:**
1. **Simple Rolling Buffer:**
   - Overwrite oldest entries when buffer is full
   - Simple but loses information from outside window

2. **Attention Sinks:**
   - Keep a few tokens from the beginning of the sequence
   - Helps maintain coherence with earlier context

3. **Hierarchical Cache:**
   - Keep recent tokens in fast memory
   - Store older tokens in slower but larger memory
   - Retrieve relevant older tokens when needed

**Impact on Performance:**
- Reduces memory usage by up to 90% for very long sequences
- Enables processing of documents with 100K+ tokens
- Minimal quality impact for most tasks

### 9.1.2.4 Model_Size_Comparison

#### 9.1.2.4.1 Parameter Counts (7B, 13B, 34B, 70B, 8x7B, 8x22B)

**Common Model Sizes:**

| Model | Parameters | Hidden Dim | Layers | Heads | Context |
|-------|------------|------------|--------|-------|---------|
| LLaMA 7B | 6.7B | 4096 | 32 | 32 | 2048 |
| LLaMA 13B | 13B | 5120 | 40 | 40 | 2048 |
| LLaMA 34B | 34B | 6656 | 48 | 52 | 2048 |
| LLaMA 70B | 70B | 8192 | 80 | 64 | 2048 |
| Mistral 7B | 7.3B | 4096 | 32 | 32 | 8192 |
| Mixtral 8x7B | 46.7B | 4096 | 32 | 32 | 32768 |
| Mixtral 8x22B | 141B | 6144 | 56 | 48 | 65536 |

**Mixture of Experts (MoE) Models:**
- Mixtral 8x7B: 8 expert networks, 2 active per token
- Effective parameter count: ~12.9B per token
- Total parameter count: 46.7B
- Offers performance comparable to larger dense models with less compute

#### 9.1.2.4.2 Context Window Sizes

**Context Window Evolution:**
- Original GPT-3: 2048 tokens
- GPT-4: 8K, 32K, and 128K variants
- LLaMA 1: 2048 tokens
- LLaMA 2: 4096 tokens
- LLaMA 3: 8192 tokens
- Mistral 7B: 8192 tokens
- Mixtral: 32768 tokens
- Gemini 1.5: Up to 1M tokens

**Implications:**
- Larger context windows allow processing longer documents
- Enables few-shot learning with more examples
- Supports multi-turn conversations with more history
- Challenges with attention computation and memory usage

**Techniques for Long Context:**
- Sliding Window Attention (Mistral)
- Ring Attention
- Flash Attention
- Sparse attention patterns
- Hierarchical attention

#### 9.1.2.4.3 Training Data Size

**Training Data for Popular Models:**

| Model | Training Tokens | Data Sources |
|-------|-----------------|--------------|
| GPT-3 175B | ~300B | Web text, books, Wikipedia, code |
| LLaMA 1 65B | 1.4T | Web text, books, Wikipedia, code, GitHub |
| LLaMA 2 70B | 2T | Web text, books, Wikipedia, code, GitHub |
| LLaMA 3 70B | 15T+ | Web text, books, Wikipedia, code, GitHub |
| Mistral 7B | ~8T | Web text, books, code |
| Mixtral 8x7B | ~8T | Web text, books, code |

**Data Scaling:**
- More data generally leads to better performance
- Chinchilla scaling laws suggest optimal data-to-parameter ratios
- Recent models use significantly more data than earlier ones
- Data quality is as important as quantity

#### 9.1.2.4.4 Training Compute

**Compute Requirements:**

| Model | Estimated FLOPs | Training Hardware | Training Time |
|-------|-----------------|-------------------|---------------|
| GPT-3 175B | 3.14×10²³ | Thousands of GPUs | Weeks to months |
| LLaMA 1 65B | 1.4×10²³ | 2048 A100 GPUs | ~21 days |
| LLaMA 2 70B | 3.3×10²³ | 4096 A100 GPUs | ~25 days |
| LLaMA 3 70B | 6×10²³ | 16384 H100 GPUs | ~30 days |
| Mistral 7B | ~7×10²² | Unknown | Unknown |
| Mixtral 8x7B | ~1×10²³ | Unknown | Unknown |

**Compute Trends:**
- Training compute is doubling approximately every 3-4 months
- Efficiency improvements help offset some of these increases
- Distributed training techniques are crucial for large models
- Cost of training frontier models is in the tens of millions of dollars

#### 9.1.2.4.5 Benchmark Comparisons

**Common Benchmarks:**
- MMLU (Massive Multitask Language Understanding)
- HumanEval (Code generation)
- GSM8K (Math reasoning)
- HellaSwag (Common sense reasoning)
- TruthfulQA (Factuality)
- Winogrande (Coreference resolution)

**Performance Trends:**
- Larger models generally perform better on benchmarks
- Newer architectures often outperform older ones at the same size
- Fine-tuning significantly improves instruction following
- Mixture of experts can match larger dense models

**Example Comparisons:**
- LLaMA 3 70B outperforms GPT-3.5 on many benchmarks
- Mistral 7B outperforms LLaMA 1 13B on many tasks
- Mixtral 8x7B matches or exceeds LLaMA 2 70B on many benchmarks
- GPT-4 still leads on most benchmarks but the gap is narrowing

#### 9.1.2.4.6 Cost Comparison

**Training Costs:**
- GPT-3 175B: Estimated $4-12 million
- LLaMA 2 70B: Estimated $2-4 million
- LLaMA 3 70B: Estimated $5-10 million
- Mistral 7B: Estimated $100-300K
- Mixtral 8x7B: Estimated $500K-1M

**Inference Costs (per 1M tokens):**
- GPT-4: ~$30 (input) / $60 (output)
- GPT-3.5: ~$0.5 (input) / $1.5 (output)
- Claude 3 Opus: ~$15 (input) / $75 (output)
- Claude 3 Haiku: ~$0.25 (input) / $1.25 (output)
- LLaMA 3 70B (self-hosted): ~$0.10-0.30 (depending on hardware)
- Mistral 7B (self-hosted): ~$0.02-0.05 (depending on hardware)

**Cost Considerations:**
- Open-source models can be much cheaper to run at scale
- Hardware costs and utilization significantly impact per-token costs
- Specialized hardware (TPUs, custom chips) can change cost dynamics
- Multi-tenant cloud services often have premium pricing

## 9.1.3 Tokenization

### 9.1.3.1 BPE

#### 9.1.3.1.1 Byte-Pair Encoding Algorithm

Byte-Pair Encoding (BPE) is a subword tokenization algorithm that:

- Starts with a vocabulary of individual characters
- Iteratively merges the most frequent pair of tokens
- Builds a vocabulary of common subwords and words
- Balances between character-level and word-level tokenization

**Algorithm Steps:**
1. Initialize vocabulary with all individual characters in the training data
2. Count the frequency of all adjacent token pairs
3. Merge the most frequent pair into a new token
4. Add the new token to the vocabulary
5. Repeat steps 2-4 until desired vocabulary size is reached

**Advantages:**
- Handles out-of-vocabulary words by breaking them into subwords
- Adapts to the specific training data
- Balances vocabulary size and sequence length
- Works well for morphologically rich languages

#### 9.1.3.1.2 Merge Rules

**Merge Rules:**
- During training, BPE learns a list of merge operations
- Each merge operation combines two tokens into a new one
- Merge operations are applied in order of priority (most frequent first)

**Example Merge Sequence:**
1. ('t', 'h') → 'th'
2. ('th', 'e') → 'the'
3. ('a', 'n') → 'an'
4. ('an', 'd') → 'and'
5. ('i', 'n') → 'in'
6. ('in', 'g') → 'ing'
7. ...

**Application:**
- When encoding new text, apply merges in the same order as learned
- If a merge doesn't apply, move to the next one
- Continue until no more merges can be applied

#### 9.1.3.1.3 Vocabulary Building

**Vocabulary Construction:**
- Start with all individual bytes/characters (256 for UTF-8)
- Add special tokens (e.g., <unk>, <pad>, <bos>, <eos>)
- Add merge results until reaching target vocabulary size
- Typical vocabulary sizes: 32K, 50K, 100K tokens

**Vocabulary Composition:**
- Common words: "the", "and", "is"
- Common subwords: "ing", "tion", "ment"
- Rare subwords: "xyz", "qrt"
- Individual characters: "a", "b", "c"
- Special tokens: "<unk>", "<pad>", etc.

**Optimizing Vocabulary:**
- Larger vocabulary: fewer tokens per word but more parameters
- Smaller vocabulary: more tokens per word but fewer parameters
- Optimal size depends on model size and training data

#### 9.1.3.1.4 Encoding Process

**Encoding Text with BPE:**
1. Pre-process text (lowercasing, punctuation handling, etc.)
2. Split text into words (using whitespace/punctuation as delimiters)
3. For each word:
   a. Initialize as sequence of characters
   b. Apply merge operations in order of priority
   c. Continue until no more merges apply
4. Convert resulting tokens to IDs

**Example:**
```
Text: "unbelievable"
Initial: ['u', 'n', 'b', 'e', 'l', 'i', 'e', 'v', 'a', 'b', 'l', 'e']
After merges: ['un', 'believ', 'able']
Token IDs: [142, 3857, 294]
```

**Handling Unknown Characters:**
- BPE can handle any text since it starts with individual characters
- No true "unknown" tokens needed
- Rare characters are represented as individual bytes

#### 9.1.3.1.5 Decoding Process

**Decoding Token IDs with BPE:**
1. Convert token IDs back to token strings
2. Concatenate all token strings
3. Post-process if needed (e.g., remove special characters)

**Example:**
```
Token IDs: [142, 3857, 294]
Token strings: ['un', 'believ', 'able']
Concatenated: "unbelievable"
```

**Challenges:**
- Some tokens may include special characters or formatting
- Need to handle special tokens differently
- May need to reverse pre-processing steps

### 9.1.3.2 WordPiece

#### 9.1.3.2.1 Algorithm

WordPiece is another subword tokenization algorithm similar to BPE but with a different merging strategy:

- Used in BERT and many models derived from it
- Merges tokens based on language model likelihood rather than frequency
- Uses a "##" prefix to denote continuations of words

**Algorithm Steps:**
1. Initialize vocabulary with all individual characters
2. For each word in training data:
   a. Try all possible ways to split the word into subwords
   b. Score each split using the language model
   c. Choose the split with highest score
3. Add new subword tokens to vocabulary
4. Repeat until desired vocabulary size

#### 9.1.3.2.2 ## Prefix for Subwords

**Special Prefix:**
- WordPiece uses "##" prefix to indicate subword tokens that continue a word
- The first subword of a word has no prefix
- Subsequent subwords have the "##" prefix

**Example:**
```
Word: "unbelievable"
Subwords: ["un", "##believ", "##able"]
```

**Purpose:**
- Helps the model understand which tokens belong to the same word
- Useful for tasks like named entity recognition
- Distinguishes between "play" and "##ing" (which is part of "playing")

#### 9.1.3.2.3 vs BPE

**WordPiece vs BPE:**
- Merging criteria: WordPiece uses likelihood, BPE uses frequency
- Prefix marking: WordPiece uses "##" for continuations, BPE doesn't
- Vocabulary construction: Different algorithms but similar results
- Performance: Generally comparable in practice

**When to Use Which:**
- WordPiece: Common in BERT-style models
- BPE: Common in GPT-style models
- Choice often depends on the model architecture rather than clear superiority

### 9.1.3.3 SentencePiece

#### 9.1.3.3.1 Language-Independent

SentencePiece is a language-independent tokenization approach:

- Treats text as a sequence of Unicode characters
- Doesn't rely on language-specific preprocessing
- Works well for languages without clear word boundaries (e.g., Chinese, Japanese)
- Used in many multilingual models

**Key Features:**
- Language-agnostic preprocessing
- Consistent tokenization across languages
- Handles whitespace as a special token
- Works with any Unicode text

#### 9.1.3.3.2 Treats Input as Raw Text

**Raw Text Processing:**
- Doesn't pre-tokenize using whitespace or punctuation
- Treats the entire input as a sequence of characters
- Learns to represent spaces as part of tokens
- More consistent handling of different writing systems

**Example:**
```
Text: "Hello world"
With pre-tokenization: ["Hello", " world"]
Without pre-tokenization: "Hello world" (treated as raw characters)
```

**Advantages:**
- More consistent tokenization
- Better for languages without clear word boundaries
- Simpler preprocessing pipeline

#### 9.1.3.3.3 Training BPE/Unigram

SentencePiece can train either BPE or Unigram models:

**BPE Mode:**
- Similar to standard BPE but on raw text
- Learns merge operations from character sequences
- Handles spaces as regular characters

**Unigram Mode:**
- Probabilistic model of token sequences
- Starts with a large vocabulary and prunes it
- Often produces slightly better tokenization

**Training Process:**
1. Convert text to character sequences
2. Run BPE or Unigram algorithm
3. Save vocabulary and tokenization rules
4. Create a model file for efficient encoding/decoding

#### 9.1.3.3.4 Used by LLaMA, Mistral

**LLaMA Tokenization:**
- Uses SentencePiece with BPE
- Vocabulary size: 32,000 tokens
- Trained on a large corpus of text
- Handles multiple languages

**Mistral Tokenization:**
- Also uses SentencePiece with BPE
- Similar vocabulary size to LLaMA
- Optimized for European languages
- Efficient handling of code

**Implementation:**
```python
from sentencepiece import SentencePieceProcessor

# Load tokenizer
sp = SentencePieceProcessor()
sp.load("llama.model")

# Encode
token_ids = sp.encode("Hello world")

# Decode
text = sp.decode(token_ids)
```

### 9.1.3.4 Unigram

#### 9.1.3.4.1 Probabilistic Model

Unigram is a probabilistic subword tokenization model:

- Models the probability of each subword appearing in text
- Assumes each subword is generated independently
- Uses the log-likelihood of the training data to evaluate tokenization

**Mathematical Formulation:**
- For a word w split into subwords (x₁, x₂, ..., xₙ):
- P(w) = P(x₁) × P(x₂) × ... × P(xₙ)
- Where P(xᵢ) is the probability of subword xᵢ

**Key Difference from BPE:**
- BPE builds vocabulary bottom-up (starting with characters)
- Unigram starts with a large vocabulary and prunes it

#### 9.1.3.4.2 Loss Calculation

**Loss Function:**
- Negative log-likelihood of the training data
- For each word, find the tokenization that maximizes probability
- Sum the negative log-probabilities across all words

**Optimization:**
- Use the Viterbi algorithm to find the best tokenization
- Update subword probabilities based on expected counts
- Iteratively improve the model

**Formula:**
```
Loss = -Σ log P(w) for all words w in training data
```

#### 9.1.3.4.3 Pruning Vocabulary

**Pruning Process:**
1. Start with a large vocabulary (e.g., all substrings up to length 16)
2. Calculate the loss reduction if each token were removed
3. Remove tokens with the smallest impact on the loss
4. Keep removing tokens until reaching the target vocabulary size

**Advantages:**
- More principled approach to vocabulary selection
- Often results in better tokenization than BPE
- Better handling of rare words

**When to Use:**
- When tokenization quality is critical
- For multilingual applications
- When training data is limited

### 9.1.3.5 Tiktoken (OpenAI)

#### 9.1.3.5.1 BPE Implementation in Rust

**Tiktoken:**
- OpenAI's BPE tokenizer implementation
- Written in Rust for performance
- Python bindings for easy integration
- Used by GPT-3.5, GPT-4, and other OpenAI models

**Performance Benefits:**
- 10-20x faster than Python implementations
- Efficient memory usage
- Optimized for batch processing

#### 9.1.3.5.2 Encoding Models (cl100k_base, p50k_base)

**Available Encoding Models:**
- `cl100k_base`: Used by GPT-4, GPT-3.5-turbo (100K vocabulary)
- `p50k_base`: Used by code-focused models (50K vocabulary)
- `r50k_base`: Used by original GPT-3 (50K vocabulary)

**Model Selection:**
```python
import tiktoken

# For GPT-4 and GPT-3.5-turbo
enc = tiktoken.get_encoding("cl100k_base")

# For code models
enc = tiktoken.get_encoding("p50k_base")
```

#### 9.1.3.5.3 Token Counting

**Counting Tokens:**
```python
import tiktoken

enc = tiktoken.get_encoding("cl100k_base")
text = "Hello, world!"
token_count = len(enc.encode(text))
print(f"Token count: {token_count}")
```

**Use Cases:**
- Estimating API costs before making requests
- Ensuring text fits within context windows
- Monitoring token usage in applications

#### 9.1.3.5.4 Special Tokens

**Special Tokens in OpenAI Models:**
- <|endoftext|>
- <|fim_prefix|>
- <|fim_suffix|>
- <|fim_middle|>
- <|left_paren_bracket|>
- <|right_paren_bracket|>
- <|startofthink|>
- <|endofthink|>
- <|assistant|>
- <|user|>  

