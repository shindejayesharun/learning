Generative AI - Applications (LLM - Large Language Model)
1. ChatGPT
2. Google Gemini
3. Microsoft Copilot
4. Claude
5. etc


Generative AI defination - Generate new content that can be text, image, code, music, video etc. on base of given prompt or data.

before GEN AI what we use and how ? drawback on them ?

Why Generative Model required?
- complex pattern
- 

Hierarchy of AI / Where Gen AI Fits:
- **Artificial Intelligence (AI)**: The broadest field focusing on creating smart, intelligent machines.
  - **Machine Learning (ML)**: A subset of AI where algorithms learn patterns from data without explicit programming.
    - **Deep Learning (DL)**: A subset of ML that uses deep multi-layer neural networks to analyze complex data.
      - **Generative AI (Gen AI)**: A subset of DL focused on creating/generating *new* content (text, images, audio, video, etc.) rather than just predicting or classifying existing data.


Discriminative Model vs Generative Model:

| Feature | Discriminative Model | Generative Model |
| :--- | :--- | :--- |
| **Core Goal** | Learns the **decision boundary** between classes (classification / prediction). | Learns the **underlying distribution** of the data to generate new samples. |
| **Mathematical Probability** | Models **$P(Y \mid X)$**: Probability of label $Y$ given input $X$. | Models **$P(X, Y)$**: Joint probability of input $X$ and label $Y$ (or just $P(X)$). |
| **Focus** | "How do I distinguish between class A and class B?" | "How does class A look? How does class B look?" |
| **Output** | A label, class, or category (e.g., "This image is a Cat"). | A new instance of data (e.g., "Here is a new generated image of a Cat"). |
| **Algorithms** | Linear/Logistic Regression, SVMs, Decision Trees, KNN, Neural Network classifiers. | Naive Bayes, GANs (Generative Adversarial Networks), LLMs, Diffusion Models, VAEs. |
| **Analogy** | **The Judge**: Learns the difference between genuine and fake currency to classify them. | **The Counterfeiter**: Learns how genuine currency is made to print new fake bills. |

Discriminative Model
- Predicts output label Y for a given input X
- Models P(Y|X) - Conditional Probability
- Learns the decision boundary between classes

Generative Model
- Generate new data samples similar to the training data
- Models P(X, Y) - Joint Probability or P(X) - Probability of input
- Learns the underlying distribution of the data

Supervised Learning vs Unsupervised Learning vs Reinforcement Learning:

| Feature | Supervised Learning | Unsupervised Learning | Reinforcement Learning |
| :--- | :--- | :--- | :--- |
| **Input Data** | Labeled data (Input X + Output Y) | Unlabeled data (Only Input X) | No predefined dataset; rewards/penalties from environment |
| **Goal** | Predict output for new inputs | Discover patterns, groupings, or structure | Maximize cumulative reward over time |
| **Learning Type** | Mapping from X to Y | Understanding data distribution | Trial and error based on feedback |
| **Feedback** | Direct (Ground truth labels) | Indirect (Data structure only) | Reward/Penalty signals from environment |
| **Key Algorithms** | Regression, Classification, Decision Trees, SVM, Neural Nets | Clustering (K-Means), Dimensionality Reduction (PCA), Association Rules |
| **Reward System** | N/A (No rewards) | N/A (No rewards) | Explicit reward function defining success |
| **Common Use Cases** | Spam detection, Image classification, Price prediction | Customer segmentation, Anomaly detection, Recommendation systems | Game playing (AlphaGo), Robotics, Autonomous driving |


Language Model (LM) vs Large Language Model (LLM):

| Feature | Language Model (LM) | Large Language Model (LLM) |
| :--- | :--- | :--- |
| **Scale (Parameters)** | Typically millions to low billions | Tens of billions to trillions |
| **Training Data** | Smaller, task-specific datasets | Massive, diverse datasets (terabytes of text) |
| **Pre-training** | May or may not be pre-trained | Always pre-trained on vast corpora |
| **Task Versatility** | Usually specialized for specific tasks | General-purpose, can handle many tasks |
| **In-Context Learning** | Limited | Strong (few-shot learning) |
| **Emergent Abilities** | Limited | Exhibits complex reasoning, coding, etc. |
| **Architecture** | Any (RNN, LSTM, small Transformers) | Primarily Transformer architecture |
| **Examples** | Early N-gram models, simple RNNs | GPT-3/4, BERT, PaLM, Llama |


Language Model
- Traditional NLP models
- Smaller scale
- Task-specific
- Limited context understanding

Large Language Model
- Modern NLP models
- Massive scale
- General-purpose
- Deep context understanding
- Emergent abilities


Gen AI Pipeline:
- Data Acquisition
- Data Preprocessing
- Model Selection
- Model Training
- Model Evaluation
- Model Deployment
- Model Monitoring

For Own Data use - Data Augmentation:
- **Synonym Replacement**: Replacing non-essential words in the training text with their synonyms to prevent the model from overfitting to specific vocabulary.
- **Noise Injection (Random Swap/Insert/Delete)**: Introducing minor typos, spelling errors, or shuffling words/sentences to make the model robust to messy real-world inputs.
- **Sentence Shuffling**: Changing the order of sentences or bullet points in your dataset prompts to avoid positional bias.
- **Paraphrasing**: Using tools or other LLMs to rewrite text prompts/examples in different tones, structures, or styles while preserving the original meaning.
- **Back-Translation**: Translating the dataset from the source language to a target language (e.g., English to French) and back to the source language to generate natural variations.
- **Synthetic Data Generation (LLM-based)**: Prompting a powerful LLM (like GPT-4 or Gemini) with a few seed examples of your data to generate hundreds of new, diverse training samples.


Biagram Flip (Bigram Swap):
- **Definition**: A text data augmentation technique in NLP where you select a pair of adjacent words (a bigram) in a sentence and swap their positions.
- **Example**:
  - *Original*: "The **quick brown** fox jumps."
  - *Flipped*: "The **brown quick** fox jumps."
- **Purpose**: It artificially increases the size of your training data and introduces grammatical noise. This helps the model generalize better and stay robust when handling sentences with typos or non-standard word order in real-world applications.

Back Translate:
- **Definition**: A text data augmentation technique where you translate a sentence from the original language (e.g., English) to an intermediate language (e.g., French, Spanish, or German) using a translation model, and then translate it back to the original language.
- **Example**:
  - *Original (English)*: "I am having a **wonderful** time learning about AI."
  - *To French*: "Je passe un moment **merveilleux** à apprendre l'IA."
  - *Back to English*: "I'm having a **great** time learning about AI." (The sentence structure and vocabulary naturally change while preserving the core meaning).
- **Purpose**: It generates highly realistic, grammatically correct paraphrases with diverse vocabulary and sentence structures. Unlike techniques that introduce noise (like Bigram Swap), Back-Translation maintains high semantic quality.


Add Additional Data/ Noise:
- **Definition**: A text data augmentation technique (also known as Noise Injection or Perturbation) where random alterations (insertions, deletions, substitutions, or character typos) are introduced to the text.
- **Common Techniques & Examples**:
  - *Random Insertion*: Adding a random synonym or filler word.
    - *Original*: "Deep learning is powerful." $\rightarrow$ *Augmented*: "Deep learning is **extremely** powerful."
  - *Random Deletion*: Randomly deleting words with a low probability (e.g., 10%) to handle incomplete input.
    - *Original*: "Translate this sentence to French." $\rightarrow$ *Augmented*: "Translate ~~this~~ sentence to French."
  - *Keyboard Typo Simulation*: Replacing characters with adjacent keys on a keyboard to simulate human typing errors.
    - *Original*: "artificial intelligence" $\rightarrow$ *Augmented*: "artifi**cisl** intel**ligwnce**"
- **Purpose**: It trains the model to be highly resilient against real-world user inputs, which frequently contain spelling errors, grammatical mistakes, OCR artifacts, or shorthand speech patterns. It acts as a regularizer to prevent the model from overfitting to perfect syntax.


Step 2- Data Preprocessing
2.1 Cleanup- remove html tag / emoji, spealling mistake char, punctuation, 
2.2 Basic Preprocesing: 
    1 Tokenization:
    2 Stop word Removal:
    3 Stemming :
    4 Lematization: 
    5 Convert to lower/Upper case
    6 Remove Extra space / Punctuation:
    7 Language detection:

2.3 Advance Preprocessing:  
    1 Parts of Speach (POS) tagging:
    2 Parsing
    3 Coreference Resolution

Step 3: Feacture Engineeing:
    1 Text Vectorization
        a TF-IDF
        b Word Embeddings
        c Bag of words
        d Word to vec
        e One Decoading
        f Transformater Models
    2 Image Vectorization:
        a Bag of Visual Words (BoVW)
        b SIFT (Scale-Invariant Feature Transform)
        c SURF (Speeded Up Robust Features)
        d HOG (Histogram of Oriented Gradients)
        e Color Histograms
        f Deep Feature Extraction (CNN-based embeddings)
    
Step 4: Modeling:
    Choose Model - > Open / Paid

Step 5: Model Evalucation:
    1 Intrensive:
    2 Extrensive:
    
