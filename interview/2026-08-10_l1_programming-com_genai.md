Here is the full transcript of your interview recording:

---

## Interview Transcript

**Interviewer:** Hi Jayesh, how are you?

**Jayesh:** Yeah, hi. I'm fine.

**Interviewer:** So please tell me about yourself and your experience in Generative AI.

**Jayesh:** Yeah, okay. So my name is Jayesh. I'm currently working as a Senior Software Engineer as a Python Lead in Valiance. So I worked with backend services, Python, Flask, Django-based applications. I also built microservices for communication between the services. We deployed our services in AWS, GCP, and multiple places. Also, we recently developed an application based on Generative AI. So I worked in Generative AI, where we developed that application using techniques like LangChain, LangGraph, and LangSmith. So based on that, we built that.

**Interviewer:** So can you tell me what sort of Generative AI project that you have worked on?

**Jayesh:** Sorry?

**Interviewer:** Can you tell me what sort of project, GenAI-related project, that you have worked on till now?

**Jayesh:** Ah yes, sure. So basically we developed one project for the Government of Andhra Pradesh. So that project has two scenarios. One is for the end customer, and the second one is for government officers. For end customers, such as citizens, they provide us near about 450 AP government private and public websites, which we scrape daily, and some weekly. So based on that, we get data.

And for the government officers scenario, they provide some data center access to us. So based on that, they add data such as GOs, curriculums, memos—those internal documents they add on their data center. We pull it using a VPC tunnel to our GCP bucket. So based on that, we extract content, we chunk it, we add that data to the Milvus DB, and based on that, we check the LangChain query, and show the result to the end customer.

**Interviewer:** So can you repeat again... you were getting the data from like government employees, right? And after that, what have you implemented? Have you implemented a chatbot system or an agent system that helps the user to query something from those related documents, or what exactly is the project?

**Jayesh:** Yeah, okay. So here the scenario is that we developed a chatbot. So based on that, if any citizen comes to the AP government website, they ask their query, and based on that, we check that query content in Milvus DB...

**Interviewer:** Okay. Okay, so you have built a chatbot system. So is it a RAG-based system?

**Jayesh:** Yeah, yes, yes.

**Interviewer:** Okay. So for this, how do you process documents that you have used to build this RAG system?

**Jayesh:** Okay. In a RAG system, basically we do multiple steps. First of all, we need data. So depending on which type of data we are getting, we check if that data is processed properly. Suppose we are getting PDF, Excel, and text content. First of all, we extract the file based on the content. For extracting content, we used our own deployed services. Actually, the issue we were getting was that some documents were handwritten in Telugu and Tamil, so some models were not getting proper accuracy. So we deployed an open-source library, and based on that, we extracted the content.

Whenever we extract content, we add that content to chunks. We use semantic chunking here, with a chunk size of 756 and an overlap of 100. Based on that, we generate those chunks and add them to Milvus DB. Here, we vectorize them and also attach metadata with each chunk—such as which file or department that chunk belongs to. We do the embedding model and put that content into our vector DB (Milvus), which is scalable and can be custom-modified.

Whenever we want to retrieve, if any user asks a query, we vectorize that query and find similar vector content in Milvus DB. For that, we use HNSW indexing, and we also tried a hybrid search. We search that content in Milvus DB, verify it, re-rank the query, re-check the content, and then show the result to the end user. We make an LLM call using Gemini, passing the retrieved chunks and the user prompt to the LLM to generate the final response.

**Interviewer:** Can you tell me how semantic chunking works?

**Jayesh:** Yeah, okay. In semantic chunking, we ensure we are not losing content context. In chunking, there are options like fixed-size chunking or hierarchical parent chunking, but in semantic chunking, we bridge the context between chunks so that value/meaning from the previous chunk carries over to the next chunk, preventing content loss.

**Interviewer:** Okay. What was the embedding model that you used to embed all the chunks?

**Jayesh:** We chose Google's text embedding model.

**Interviewer:** Okay. And can you tell me about your searching technique? You mentioned that you have used hybrid search, right? What exactly is hybrid search and what were your searching techniques within it?

**Jayesh:** Sure. We do hybrid search because we have two scenarios: one for citizens and one for government officers. In Milvus DB, we created two sections based on these user roles to route queries to the correct section first.

Also, we created a "truth dataset." Since scraped data or added documents can sometimes contain misleading or unverified information, we built a verified truth dataset where all information is trusted from official sources. We first check against that truth dataset, and then verify/search within our Milvus vector DB. For searching and indexing, we evaluate using BM25 alongside HNSW to calculate indexing, ranking, and similarity scores.

**Interviewer:** Do you know what re-ranking is?

**Jayesh:** Yes, re-ranking.

**Interviewer:** Can you explain what re-ranking is?

**Jayesh:** When we query in a hybrid search, we retrieve results through both vector similarity and keyword/index matching (like BM25/HNSW). This might return around 20 to 50 initial results. Re-ranking filters and re-orders these candidates to pull out only the top 5 most relevant results, which are then passed to the LLM to generate the response.

**Interviewer:** In your current RAG project, have you used any re-ranking methods?

**Jayesh:** Yes.

**Interviewer:** Which method did you use?

**Jayesh:** As mentioned, we get initial results from both the truth dataset and vector DB. We then pass those retrieved candidate chunks to an LLM call to evaluate and re-verify relevancy.

**Interviewer:** Okay, so you have used an LLM as a re-ranker, right? You pass the retrieved document chunks to the LLM to arrange them in order of relevance?

**Jayesh:** Yes, exactly.

**Interviewer:** Okay. What evaluation metrics have you considered to check your model's performance?

**Jayesh:** We check similarity scores to evaluate if returned contexts match the query. For tracing and evaluation, we use LangSmith to monitor which documents are retrieved for a given query and whether the content aligns properly. Additionally, we incorporate Human-in-the-Loop (HITL) evaluation to have human reviewers validate whether generated answers are correct.

**Interviewer:** Okay, so you used LangSmith. Now, as you mentioned, using an LLM for re-ranking adds an extra LLM call before generating the final response. For every query, it embeds, searches the vector DB, calls an LLM to re-rank the retrieved chunks, and then makes another LLM call to generate the response. What was the response time in this process? Have you faced any latency issues, and how did you measure API latency?

**Jayesh:** For tracking internal latency, we broke down our API steps and measured each component individually—evaluating how much time embedding takes, how long vector retrieval takes, and how much time re-ranking takes. This allowed us to pinpoint exactly which stage was causing slowness and optimize the API response accordingly.

**Interviewer:** Can you tell me what hallucination is?

**Jayesh:** Hallucination is when the LLM model provides an incorrect or factually wrong answer. We resolve that primarily through prompt engineering/adjustments or by ensuring high-quality, accurate source data is ingested into the system.

**Interviewer:** Hallucination is a common issue in RAG and GenAI systems. What specific techniques can be used to mitigate hallucination in a context-based system?

**Jayesh:** To prevent hallucination caused by poor document quality or low-relevance retrieval, we adjust our prompt instructions (strictly grounding the LLM to only answer from context) and refine our retrieval/search techniques to ensure higher quality chunks are provided.

**Interviewer:** What is temperature?

**Jayesh:** When we set temperature to a low value (closer to 0), the model yields more deterministic and standard answers. When set to a high value, the responses become more creative and varied.

**Interviewer:** Have you worked with LangGraph?

**Jayesh:** Yes.

**Interviewer:** What was your project or use case where you used LangGraph?

**Jayesh:** In the same AP Government project. We initially built a simple RAG pipeline, and then modified and scaled our workflow logic using LangChain and LangGraph.

**Interviewer:** Can you explain what context management is in conversational systems / LangGraph?

**Jayesh:** Context management deals with managing limited token context windows. Each user query and LLM response consumes tokens. When a user asks a follow-up question, we pass the previous context (prior question-answer pairs) along with the new question. Since passing full conversation history increases token usage exponentially, context management involves selectively summarizing or managing past context to stay within token bounds.

**Interviewer:** Is your chatbot system capable of handling multi-turn follow-up questions from users?

**Jayesh:** Yes. Initially with simple RAG, we stored conversational history in a NoSQL database and retrieved the last 5 to 6 Q&A turns to pass as context for follow-up queries. When migrating to LangChain, we utilized built-in conversational chat memory modules to automatically manage and maintain conversation context.

**Interviewer:** That's all from my side. Out of your total years of experience, how much relevant experience do you have specifically in Generative AI?

**Jayesh:** I have a total of 8 years of experience, with around 2 years specifically in Generative AI.

**Interviewer:** Apart from GenAI, have you worked with traditional Machine Learning or Deep Learning?

**Jayesh:** My primary background is as a Senior Backend Engineer, focusing on API development, microservices architecture, and cloud infrastructure management.

**Interviewer:** Great. Thank you for joining the call, Jayesh. I will share your feedback with HR. Do you have any questions for me before we conclude?

**Jayesh:** No questions. Thank you.

**Interviewer:** Thank you for your time. Have a great day!