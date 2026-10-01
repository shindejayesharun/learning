**Interview Transcript**

**Participants:**
*   **Deepak:** Interviewer (AI Developer, Honeywell)
*   **Jayesh:** Candidate (Software Engineer, 8 years experience)

---

**[00:00] [Connection Setup]**
*(Sound of typing and connection noises)*

**Deepak:** Hi Deepak, hi Jayesh.
**Jayesh:** Yeah, hi.
**Deepak:** Hi Samita, hi Jayesh.
**Jayesh:** Yeah.
**Deepak:** Hi, hi. Nice to meet you. So, yes, Jayesh, why can't you... yeah, yes.
**Jayesh:** Ah, yeah, I'll drop off. Thank you.
**Deepak:** Yeah, yeah, sure. Thank you.

**[00:50] [Introductions]**
**Deepak:** Hey, hi Jayesh, nice to meet you man.
**Jayesh:** Yeah, yeah, thanks.
**Deepak:** Uh, yeah, Jayesh, uh, I am a Deepak. So I'll just start with my introduction, okay? So followed by you can just quickly give an intro about yourself. I'm Deepak and I work as an AI developer for Honeywell. So where we build a multi-agent architecture and it's been almost nine plus years I've been working with IT. So why can't you just go ahead and introduce yourself, you know, highlighting educational background and how many years of experience and what are experience with AI and data science, the project you are most proud of.

**[01:27] [Candidate Introduction]**
**Jayesh:** Yeah, sure, definitely. So my name is Jayesh. I worked in software industry near about eight years. So in that initially I started my career as an Android developer. Then I moved to the Python side. So in Python, I have near about 4.5 years experience. So in that I work on Python side on specially on FastAPI, Django, Flask based applications. So in that we use microservices based communications. We use REST APIs on AWS, GCP. For databases, we use Postgres, MySQL, MongoDB, this all kind of things.

And recently we completed one GenAI based project. So this is for mostly Government of Andhra Pradesh based. So basically, so in that platform, we use RAG based pipeline. So we use in that LangChain and LangGraph based. So in that we use database as a Milvus one. So we deployed on own on GKE Kubernetes cluster. And I also GCP and AWS side of knowledge on CI/CD pipeline and all these kind of things.

**[02:46] [Project Experience & Architecture]**
**Deepak:** Okay, okay, great. And you told you have worked on... do you have you ever experienced working multi-agent AI architecture from scratch? You built any product from scratch or end-to-end? Do you have working experience building any GenAI product from scratch or agentic AI product from scratch?

**Jayesh:** Yeah, yes, yes, yes. That recently one, I already said.

**Deepak:** Okay, just explain me what is the problem statement and what you were trying to solve and how many people are, you know, getting benefited out of that and what is the top-level architecture you can just tell me.

**Jayesh:** Yeah, okay. So this is for agentic multi-level architecture. So basically we developed using LangGraph. So here is... yeah, so first of all, how this is architecture of project. So first of all I define then each thing we discuss later, okay?

So here is thing that way they provide us near about 450 websites. We crawl it daily and also they provide their data center access. Based on that we pull that data using VPN tunnel. So whenever those data come to our GCS bucket, we extract it and based on that we invoke their event-driven pipeline. So based on that we added their Kubernetes cluster on we extract the content. So there is we added as a scheduler for extracting content daily or weekly. Based on that we extract content and we chunk it.

So we use their semantic chunk in LangChain. So based on that we... so for files this is best so they not lose the content or this kind of way. But they have one drawback, so this is costly and we call LLM each way. Also we tried their parent-child chunking also. So we add small chunks of the child one and also we add there is a parent chunk. Based on that we add there. After that we chunk it, we add those data to our Milvus DB.

Okay, so here we used as a embedding model is Google's text embedding model 04. Actually we first tried with text embedding model 03, but here we facing as a issue as a multi-language issue. So there is Telugu and Tamil documents and so for that we facing too much issues. So we select their multi-language model. So based on that we solve that issue and after that we add that content to the Milvus DB.

And whenever we want to extract, we first of all tried with LangChain. So here we created as a chain. So in chain we have multiple nodes such as we have prompts. So we here has a multiple scenario, multiple department. Based on that we will create multiple chains. Or... Hello? Yeah, hello? Hello? Hello? Should I continue? Your voice is not getting.

**Deepak:** Yeah, now. How about now?
**Jayesh:** Yeah, yeah, is now getting.
**Deepak:** Yeah.
**Jayesh:** Yeah. So based on that we added multiple chains. So in chains we add as a prompt initially then we re-validate question. So based on that we create multiple questions and those question we pass to our LLM... sorry, we pass to our... so we use here hybrid search way. So we pass to our Milvus DB and using HNSW we get the content and we also use BM25. Based on that we get the content using keyword basis. And those content we collaborated or merge it and based on that we do their re-ranking.

And based on that we get their top five chunks and those chunk we pass to our LLM and we get the response. So that way we tried as a full end-to-end LangChain pipeline. And based on that we provide answer to the end customer. So here is one scenario. After that we faced there is a issue is that way. So suppose user ask a question and this is not relevant or in same question user ask multiple sub-questions. So at that time this is not work properly, okay?

So at that time we decided to move to the LangGraph and based on the loop way. So here we created LangGraph nodes and edges. Based on that here we do as... first of all we add there is four stages. Each question or suppose user ask any question, we divide those question into the sub-questions or sub-tasks and those tasks we assign to the one agent or one tool. So those agent assign task to the sub-agent and based on that get the result.

So here we follow the step that way. First of all we plan it, then we action it and then we verify that plan action is properly verified or not. And then we provide action of whatever action or this task is done or not. Based on that we verified it and we do it. So based on that we achieved it and this is mostly some cases are properly working.

**[09:00] [Retrieval Strategy]**
**Deepak:** Mhm. Okay. Which retrieval strategy you have used?
**Jayesh:** Sorry?
**Deepak:** Which retrieval strategy you have used?
**Jayesh:** Yeah, for basically we use for retrieval, I already said we use there as a two... as a hybrid chunk way. So we use HNSW and BM25. Based on that we do that.

**Deepak:** Okay. Why you went for hybrid search? We have normal semantic search, right? Why exactly you choose hybrid search? What is the advantage of that?
**Jayesh:** Yeah, suppose we are doing any... suppose any user ask some kind of questions and that questions contains any specific words such as in our scenario some have a government scheme and some have a place or some person name. So at that time our semantic search is not properly work or they not properly get the chunks or provide the result. At that time BM25 or keyword based chunk is most relevant. Suppose I want to get some particular scheme details or in that scheme how we can apply or some other thing, at that time this is best way.

**[10:27] [Top-K & Evaluation]**
**Deepak:** Okay, and what is the top K value you have used?
**Jayesh:** Yeah, so here we use top K value as a five.
**Deepak:** Only five?
**Jayesh:** Yeah.
**Deepak:** Why five?
**Jayesh:** Yeah, so five basically whenever we get the content... so suppose we are getting the chunks from Milvus or VectorDB, suppose we are getting 20 to 50, okay? So this is from semantic check, okay? And we get the keyword based for same values. Based on that we re-rank it and based on that after whenever we re-evaluate, at that time we get only top K chunks, top K as a five chunks. And based on that we evaluate it.

**Deepak:** Okay, okay. And model evaluation techniques you have worked on?
**Jayesh:** Yeah, yes.
**Deepak:** How you evaluate the RAG solution?
**Jayesh:** Yeah, so basically here we use for evaluation as use as Ragas. So in Ragas they provide... we use there is answer precision and there is a faithfulness. We check there is a metrics on Ragas metrics we check on that. So this is one thing, this is code level basis. We can also try with human in middle way. Also we can try with... we can validate that answer with LLM also. And we can check that metrics on our logs or we can use there is LangSmith. Based on that we validate it from which LLM call or which content how our answer is get.

**[12:42] [Context Precision vs Recall]**
**Deepak:** Mhm. Okay. What is the difference between context precision and context recall?
**Jayesh:** Context precision and context recall, right?
**Deepak:** Mm.
**Jayesh:** Yeah, so basically whenever we do as a precision, at that time we get as a top... top as you not say as a top, we get as accurate details based on the precision or score. And context recall are basically whenever we are doing multiple question by one by one, at that time we have a loop of questions. So previous questions context we follow to the next one. So at that time we use context recall.

**[13:41] [Hallucination Handling]**
**Deepak:** Okay. And hallucination, how did you handle?
**Jayesh:** Yeah, so basically we have hallucination we handled with... we check. So there is multiple way. Our first of all data is properly we added or not, our chunking size or this all things we first verified it. Then we check for hallucination check. Mostly we use Ragas and we check that content is properly validated or not. We check with LLM as a judge basically.

**Deepak:** Now hallucination how you will judge? Groundedness?
**Jayesh:** Yeah, we check the source and from which source they provide the answer is valid or not. And that answer is provided user asking based on that question or not.

**[14:48] [Models & Tools]**
**Deepak:** Mhm. Okay, which model you are using?
**Jayesh:** Actually we are using Gemini.
**Deepak:** Mhm. Gemini, huh? Which Gemini model?
**Jayesh:** We use the Gemini 2.5 Flash.
**Deepak:** 2.5 Flash. Why for that? Why you went for that model?
**Jayesh:** Actually we tried with 2.1 as a staging one or testing one. We tried with 2.5 Flash and for as a production we use as a Pro.

**Deepak:** Mhm. Okay. Okay, do you have experience with Databricks?
**Jayesh:** Databricks? Not as much.
**Deepak:** Mhm. Okay. And have you ever used tool calling in the project? Tool calling?
**Jayesh:** Tool calling, which way you are asking? Such as MCP tool or any kind of other?
**Deepak:** Yeah, normal tool calling. Or MCP also.
**Jayesh:** Okay, tool calling. Yeah, we use day-to-day activity as a coding. We use MCP servers or multiple tools of MCP.

**Deepak:** Which tools? Can you please explain?
**Jayesh:** Okay, so basically tool... suppose we have call any GCP service or evaluate DB connection. At that time we use as a tools. So they are used... we added in Codex. So based on that we get the values or we call their SDKs based on that MCP tools.

**[17:00] [Autonomous Agents & Closing]**
**Deepak:** Mhm. Okay. Have you ever worked with autonomous agent? Autonomous agent?
**Jayesh:** Autonomous agent? No.
**Deepak:** Okay. Have you ever worked with... this LangGraph you told, right?
**Jayesh:** Yeah, yeah, yes.
**Deepak:** Okay, multi-agentic framework which you have used?
**Jayesh:** Yeah, for multi-agentic framework we use as a parent and child. So this is as a control of that one. So in parent-child, parent control to the child and each child do task each and then provide result to the parent.

**Deepak:** Okay. Okay, okay Jayesh. Then I think I am good. I have all the answers. So if you are good then we can drop off.
**Jayesh:** Yeah.
**Deepak:** Okay, thank you so much.

**[End of Recording]**