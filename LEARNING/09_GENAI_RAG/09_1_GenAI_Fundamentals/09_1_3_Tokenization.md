# 9.1.3 Tokenization

Tokenization is the process of converting raw, continuous text into a sequence of discrete units called **tokens**, which are then mapped to integer IDs and fed into an embedding layer. Modern Large Language Models use **subword tokenization**, which strikes a balance between character-level representation (which prevents out-of-vocabulary words but results in extremely long sequences) and word-level representation (which produces short sequences but suffers from a massive vocabulary size and cannot handle unseen words).

---

## 9.1.3.1 BPE (Byte-Pair Encoding)

Byte-Pair Encoding (BPE) was originally a data compression algorithm that was adapted for subword neural language tokenization by Sennrich et al. in 2015.

### The Algorithm
BPE builds its vocabulary from the bottom up, starting with characters and iteratively merging the most frequent adjacent pairs of tokens in the corpus.

```
                  ┌────────────────────────────────────┐
                  │   Initialize Vocabulary with all   │
                  │   characters in training corpus.   │
                  └─────────────────┬──────────────────┘
                                    │
                                    ▼
                  ┌────────────────────────────────────┐
                  │ Tokenize corpus into individual    │
                  │ characters. Add end-of-word (</w>) │
                  └─────────────────┬──────────────────┘
                                    │
                                    ▼
            ┌───────────► ┌────────────────────────────────────┐
            │             │ Count all adjacent token pairs in  │
            │             │ the tokenized corpus.              │
            │             └─────────────────┬──────────────────┘
            │                               │
            │                               ▼
            │             ┌────────────────────────────────────┐
            │             │ Find the single most frequent pair │
            │             │ (e.g., ('e', 's')).                │
            │             └─────────────────┬──────────────────┘
            │                               │
            │                               ▼
    Repeat  │             ┌────────────────────────────────────┐
    M times │             │ 1. Create a new token: 'es'        │
            │             │ 2. Add 'es' to the Vocabulary      │
            │             │ 3. Replace all ('e', 's') in corpus│
            │             └─────────────────┬──────────────────┘
            │                               │
            │                               ▼
            │             ┌────────────────────────────────────┐
            │             │ Has vocabulary reached target size │
            │             │ or is max iterations reached?      │
            │             └───────┬──────────────────────┬─────┘
            │                     │ Yes                  │ No
            └─────────────────────┼──────────────────────┘
                                  │
                                  ▼
                  ┌────────────────────────────────────┐
                  │ Save Merge Rules and Vocabulary    │
                  └────────────────────────────────────┘
```

### Manual Tracing Example
Suppose our training corpus contains the following word frequencies:
*   `"low": 5`
*   `"lower": 2`
*   `"newest": 6`
*   `"widest": 3`

#### Step 1: Initialize Character Vocabulary
*   Vocab: `{"l", "o", "w", "e", "r", "n", "s", "t", "i", "d", "</w>"}`
*   Tokenized Corpus:
    *   `l o w </w>` (5 times)
    *   `l o w e r </w>` (2 times)
    *   `n e w e s t </w>` (6 times)
    *   `w i d e s t </w>` (3 times)

#### Step 2: Count Pairs & Merge
1.  Count adjacent pairs:
    *   `('e', 's')`: appears in `"newest"` ($6$) and `"widest"` ($3$) $\Rightarrow$ Total = $9$
    *   `('s', 't')`: appears in `"newest"` ($6$) and `"widest"` ($3$) $\Rightarrow$ Total = $9$
    *   `('l', 'o')`: $5 + 2 = 7$
    *   `('o', 'w')`: $5 + 2 = 7$
2.  Choose most frequent pair: `('e', 's')`.
    *   New token: `"es"`
    *   Corpus becomes:
        *   `l o w </w>` (5)
        *   `l o w e r </w>` (2)
        *   `n e w es t </w>` (6)
        *   `w i d es t </w>` (3)
3.  Next iteration: Most frequent pair is `('es', 't')` ($6 + 3 = 9$).
    *   New token: `"est"`
    *   Corpus becomes:
        *   `l o w </w>` (5)
        *   `l o w e r </w>` (2)
        *   `n e w est </w>` (6)
        *   `w i d est </w>` (3)
4.  Next iteration: Most frequent pair is `('est', '</w>')` ($6 + 3 = 9$).
    *   New token: `"est</w>"`
    *   Corpus becomes:
        *   `l o w </w>` (5)
        *   `l o w e r </w>` (2)
        *   `n e w est</w>` (6)
        *   `w i d est</w>` (3)

This process continues until the vocabulary reaches the target size. The ordered list of merges is saved as the **Merge Rules**. During encoding, a new word is split into characters and the merge rules are applied in the order they were learned.

#### 9.1.3.1.6 Python Implementation of the BPE Training Algorithm

Here is a working Python implementation demonstrating BPE training from a raw corpus, learning merge rules, and tokenizing new words:

```python
import re
from collections import defaultdict

def get_stats(corpus: dict[str, int]) -> dict[tuple[str, str], int]:
    """Count frequencies of adjacent token pairs in the corpus."""
    pairs = defaultdict(int)
    for word, freq in corpus.items():
        symbols = word.split()
        for i in range(len(symbols) - 1):
            pairs[symbols[i], symbols[i+1]] += freq
    return pairs

def merge_vocab(pair: tuple[str, str], corpus: dict[str, int]) -> dict[str, int]:
    """Merge all occurrences of the target pair in the corpus."""
    new_corpus = {}
    # Escape special regex characters in the pair
    p_first, p_second = re.escape(pair[0]), re.escape(pair[1])
    # Match pair separated by space
    pattern = re.compile(r'(?<!\S)' + p_first + r'\s+' + p_second + r'(?!\S)')
    replacement = "".join(pair)
    
    for word, freq in corpus.items():
        new_word = pattern.sub(replacement, word)
        new_corpus[new_word] = freq
    return new_corpus

# 1. Initialize Corpus with frequencies and space-separated characters + EOW symbol
raw_corpus = {
    "low": 5,
    "lower": 2,
    "newest": 6,
    "widest": 3
}

# Convert "low" to "l o w </w>"
corpus = {" ".join(list(word)) + " </w>": freq for word, freq in raw_corpus.items()}

# 2. Training Loop: Learn 10 merges
num_merges = 10
merge_rules = []
vocab = set()
# Initial vocab is all individual characters present in corpus
for word in corpus.keys():
    vocab.update(word.split())

print("Initial Vocabulary Size:", len(vocab))
print("Initial Corpus:", corpus)

for i in range(num_merges):
    pairs = get_stats(corpus)
    if not pairs:
        break
    # Find the most frequent pair
    best_pair = max(pairs, key=pairs.get)
    best_freq = pairs[best_pair]
    
    # Store merge rule and update vocabulary
    merge_rules.append(best_pair)
    new_token = "".join(best_pair)
    vocab.add(new_token)
    
    # Perform merge in the corpus
    corpus = merge_vocab(best_pair, corpus)
    print(f"\nMerge #{i+1}: {best_pair} (Frequency: {best_freq})")
    print("Updated Corpus:", corpus)

print("\nFinal Learned Vocabulary:", sorted(list(vocab)))
print("Learned Merge Rules:", merge_rules)

# 3. Tokenizing a new word using learned merge rules
def tokenize(word: str, merge_rules: list[tuple[str, str]]) -> list[str]:
    # Split new word into characters and append EOW symbol
    symbols = list(word) + ["</w>"]
    
    # Progressively apply learned merge rules in the exact order they were learned
    for pair in merge_rules:
        i = 0
        while i < len(symbols) - 1:
            if symbols[i] == pair[0] and symbols[i+1] == pair[1]:
                # Merge the tokens
                symbols[i] = symbols[i] + symbols[i+1]
                del symbols[i+1]
            else:
                i += 1
    return symbols

new_word = "loki"
print(f"\nTokenizing '{new_word}':", tokenize(new_word, merge_rules))
# Output: ['lo', 'k', 'i', '</w>'] (assuming 'lo' was a learned merge)
```

---

## 9.1.3.2 WordPiece

WordPiece is a subword tokenization algorithm developed by Schuster and Nakajima (2012) and popularized by BERT.

### The Algorithm
WordPiece is similar to BPE but differs in its pair selection criteria. Instead of merging the most *frequent* pair, WordPiece merges the pair that maximizes the likelihood of the training data according to a unigram language model.

Specifically, it evaluates candidates by looking at:

$$\text{Score}_{(A, B)} = \frac{\text{count}(AB)}{\text{count}(A) \times \text{count}(B)}$$

Merging $A$ and $B$ is favored if they appear together far more often than would be expected based on their individual frequencies (i.e., high mutual information).

### Prefix for Subwords (`##`)
To distinguish between the starting character of a word and characters that belong inside a word, WordPiece prepends a special prefix to internal subwords. In BERT's tokenizer, this is represented by `##`:
*   `"embeddings"` $\Rightarrow$ `["em", "##bed", "##ding", "##s"]`

---

## 9.1.3.3 SentencePiece

Standard BPE and WordPiece assume that the input text is pre-tokenized into words using spaces as delimiters. This works well for English but fails for languages without spaces (like Chinese, Japanese, Thai) or highly inflected languages.

**SentencePiece** (Kudo and Richardson, 2018) solves this by:
1.  **Treating the input as a raw stream of characters**, including spaces.
2.  Replacing spaces with a special character meta-symbol (usually `_` / `U+2581` Lower One Quarter Block).
    *   `"Hello World"` $\Rightarrow$ `["_Hello", "_World"]`
3.  Because space is treated as a standard character, SentencePiece is completely language-independent. The decoding process is simple: concatenate all tokens and replace `_` with a space:

$$\text{decoded\_text} = \text{join}(\text{tokens}).\text{replace}('\_', ' ')$$

SentencePiece supports both **BPE** and **Unigram** training configurations and is the core tokenizer for architectures like LLaMA, Mistral, and T5.

---

## 9.1.3.4 Unigram

Unigram is a probabilistic subword tokenization algorithm proposed by Kudo (2018).

### The Algorithm
Unlike BPE and WordPiece which build the vocabulary from characters up, Unigram works from a massive initial vocabulary *downward* by pruning.

1.  **Initialize**: Start with a massive vocabulary $V$ containing all characters, common words, and substrings in the corpus.
2.  **Estimate Probabilities**: Train a unigram language model on the corpus using the current vocabulary to find token probabilities:
    $$P(x_i) = \frac{\text{count}(x_i)}{\sum_{x \in V} \text{count}(x)}$$
3.  **Compute Loss**: For a word $W$, the optimal tokenization segment $S(W) = (x_1, \dots, x_p)$ is the one that maximizes the sequence likelihood using Viterbi decoding:
    $$\mathcal{L} = \sum_{W \in \text{corpus}} \log \left( \max_{S(W)} \prod_{x \in S(W)} P(x) \right)$$
4.  **Prune**: For each token $x \in V$, compute how much the overall corpus loss $\mathcal{L}$ would drop if $x$ were removed from the vocabulary.
5.  Remove the bottom $p\%$ (typically 10-20%) of tokens with the lowest impact on loss.
6.  Repeat steps 2–5 until the vocabulary is pruned to the target size.

---

## 9.1.3.5 Tiktoken (OpenAI)

`tiktoken` is a fast, open-source Byte-Pair Encoding (BPE) tokenizer implementation written in Rust by OpenAI, optimized for high performance.

### Tokenization Encoding Models

OpenAI uses different tokenization schemes across model generations:

*   **`cl100k_base`** (Used by GPT-4, GPT-4o, GPT-3.5-Turbo):
    *   Vocabulary size: ~100,000 tokens.
    *   Optimized for code and non-English languages (contains multi-byte UTF-8 character sequences).
*   **`p50k_base`** (Used by Codex, GPT-3 text-davinci-003):
    *   Vocabulary size: ~50,000 tokens.

### Special Tokens
Tiktoken supports configuring special control tokens during encoding. These are tokens that instruct the model during training/inference:
*   `<|endoftext|>`: Signals sequence boundaries.
*   `<|fim_prefix|>`, `<|fim_middle|>`, `<|fim_suffix|>`: Control tokens for FIM (Fill-in-the-Middle) code completion.

### Counting Tokens with Tiktoken

```python
import tiktoken

def count_tokens(text: str, encoding_name: str = "cl100k_base") -> int:
    # Load the correct encoder
    enc = tiktoken.get_encoding(encoding_name)
    # Convert string to token IDs
    token_ids = enc.encode(text)
    return len(token_ids)

text = "Generative AI is revolutionary!"
print(f"Token Count: {count_tokens(text)}")
```

---

## 9.1.3.6 SentencePiece in Practice (Python Walkthrough)

Here is how to load, encode, and decode text using the SentencePiece processor in Python:

```python
import sentencepiece as spm

# 1. Training a SentencePiece Model (conceptual example)
# spm.SentencePieceTrainer.train(input='corpus.txt', model_prefix='m', vocab_size=32000, model_type='bpe')

# 2. Loading the pre-trained SentencePiece Tokenizer
sp = spm.SentencePieceProcessor(model_file='m.model')

# 3. Encoding text
text = "The fast brown fox jumps over the lazy dog."

# Encode as pieces (tokens)
tokens = sp.encode_as_pieces(text)
print("Tokens:", tokens)
# Output might look like: ['_The', '_fast', '_brown', '_fox', '_jumps', '_over', '_the', '_lazy', '_dog', '.']

# Encode as IDs (integers)
token_ids = sp.encode_as_ids(text)
print("Token IDs:", token_ids)

# 4. Decoding back to string
decoded_text = sp.decode(token_ids)
print("Decoded:", decoded_text)

# 5. Batch Encoding
batch_texts = [
    "Hello world",
    "Deep learning is fun"
]
batch_ids = sp.encode(batch_texts)
print("Batch IDs:", batch_ids)

# 6. Handling Special Tokens
bos_id = sp.bos_id()  # Beginning of Sequence: usually 1 (<s>)
eos_id = sp.eos_id()  # End of Sequence: usually 2 (</s>)
unk_id = sp.unk_id()  # Unknown Token: usually 0 (<unk>)

print(f"BOS ID: {bos_id}, EOS ID: {eos_id}, UNK ID: {unk_id}")
```
