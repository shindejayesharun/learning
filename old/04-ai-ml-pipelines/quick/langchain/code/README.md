# LangChain Code Examples (Free & Cloud/Local Options)

This folder contains code examples corresponding to the sections of the Langchain guide in [index.md](../index.md).
All scripts are configured to run using **completely free** tools, meaning you do **not** need a paid API key.

## ⚡ Quick Start: Google Colab (Highly Recommended for Low-Spec PCs)
If your computer has low specifications (e.g. low CPU/RAM), you can run all these exercises for free in the cloud using Google Colab.
1. We have created a ready-to-run Jupyter Notebook: **[langchain_colab.ipynb](langchain_colab.ipynb)**.
2. Go to [Google Colab](https://colab.research.google.com/).
3. Click **Upload** and select the `langchain_colab.ipynb` file from this folder.
4. Follow the setup inside the notebook to start running code cell-by-cell!

---

## 1. Setup Options

You can run these scripts using either Google Gemini (Free cloud tier) or Ollama (100% local offline).

### Option A: Google Gemini API (Recommended & Easiest)
Google offers a generous free tier for developers using **Google AI Studio**.
1. Go to [Google AI Studio](https://aistudio.google.com/).
2. Log in with any Google account.
3. Click **Get API key** and create a new API key.
4. Set the API key as an environment variable in your terminal before running scripts:
   - **Command Prompt (CMD)**:
     ```cmd
     set GEMINI_API_KEY=your_actual_api_key_here
     ```
   - **PowerShell**:
     ```powershell
     $env:GEMINI_API_KEY="your_actual_api_key_here"
     ```
   - **Linux / macOS**:
     ```bash
     export GEMINI_API_KEY="your_actual_api_key_here"
     ```

### Option B: Ollama (100% Local & Private)
If you want to run everything offline on your own machine:
1. Download and install [Ollama](https://ollama.com/).
2. Start the Ollama server (it usually starts automatically after installation).
3. Download a small, fast model (like Llama 3.2 3B or Mistral) by running this in your terminal:
   ```bash
   ollama run llama3.2
   ```
4. Once downloaded, you can close the CLI window; the Ollama service will remain running in the background.

---

## 2. Installation

Install the required Python packages:

```bash
pip install -r requirements.txt
```

---

## 3. Running the Examples

All scripts are configured to first check if `GEMINI_API_KEY` is present. If it is, they use Google Gemini (`gemini-1.5-flash` or `gemini-2.0-flash`). If not, they automatically fall back to local Ollama (`llama3.2`).

### Script List:

1. **`01_models.py`**
   - Demonstrates simple chat model initialization, generic model switching, and raw text completions.
   - Run: `python 01_models.py`

2. **`02_prompts_and_parsers.py`**
   - Demonstrates how to format system and human prompts, request JSON output, and parse structured output using Pydantic.
   - Run: `python 02_prompts_and_parsers.py`

3. **`03_chains_lcel.py`**
   - Shows LangChain Expression Language (LCEL) chains, combining prompts, models, and parsers using the `|` pipe operator.
   - Run: `python 03_chains_lcel.py`

4. **`04_memory.py`**
   - Shows how to retain conversation context between turns using memory buffers.
   - Run: `python 04_memory.py`

5. **`05_rag.py`**
   - Demonstrates Retrieval-Augmented Generation (RAG) using:
     - Document Loading (loads local text files)
     - Text Splitting (Recursive character chunking)
     - **HuggingFace Embeddings** (completely local and free, runs on CPU/GPU without keys)
     - **FAISS Vector Store** (saves index locally)
     - Querying context and generating answers through the LLM.
   - Run: `python 05_rag.py`
