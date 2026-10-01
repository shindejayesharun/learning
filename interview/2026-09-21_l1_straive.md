Here is the verbatim transcript of your interview recording:

* **Interviewer**: Hey, hi Jayesh.
* **Jayesh**: Yeah, hi.
* **Interviewer**: Okay, hope you can hear me.
* **Jayesh**: Yeah, yes, yes, your voice is audible.
* **Interviewer**: Okay, Jayesh, I am Sanjay and I am the manager and manage people and hi the team, communicate with the client and...


* **Jayesh**:


* **Interviewer**: ...scroll available products.
* **Jayesh**:


* **Interviewer**: So let's start with the introduction and Jayesh try to finish in a couple of minutes.
* **Jayesh**: Yeah, sure. So my name is Jayesh Shinde, I'm currently working with Valinge Solution. So I have near about 8 year of experience. So in that, initially I started my career as an Android developer, so I worked near about 1.5 year in Android development, then I move to the Python development. So in Python, it's near about 6.5 year experience in Python. So in that Python, I basically use Django, Fast-API based applications we developed with microservices base. So in that, we use some kind of microservices connections. So, so we use pub-sub, Kubernetes, SQL, that things we use, Redis and all these things. For databases, we use MySQL, PostgreSQL and for last one, we recently one completed one Jani AI-based project. So in that, we used vector DB. So milvus one we used for that one. So I have knowledge...


* **Interviewer**:


* **Jayesh**: ...on Python.
* **Interviewer**: Hello.
* **Jayesh**: Should I continue?
* **Interviewer**: So Jayesh, hope you are aware of both this interview process. So, we are, we are talking about, we are going to talk about the container orchestration, vector database knowledge, Python, database knowledge, and LangChain, and especially your communication and everything.
* **Jayesh**: Yeah, okay, okay, okay.
* **Interviewer**: So this interview is not going to be a traditional interview process, Jayesh, so I'm going to give you the scenario-specific questions. So the topics that you covered, you may need to repeat in other, other question as well. So, just try to cover as much as you can, and...
* **Jayesh**:


* **Interviewer**: ...and don't stick to one topic and don't explain two to three minutes on a single topic, right? That will lose my confidence on you. So, just discuss on one topic and move on to other topics, okay? Quickly. So, Jayesh, can you please share your screen?
* **Jayesh**:


* **Interviewer**: Yes. So, can you please close that Gmail and calendar tabs?
* **Jayesh**: Yeah, yeah, sure. Currently, yeah.
* **Interviewer**: Close all the background noise, close all the background processes and browsers, whatever that you want to, that you want to use, use before that. And, try to make a silent environment.
* **Jayesh**: Yeah, there is no any, this Google Drive one, Microsoft Copilot, and this app. Can you open that notification again?
* **Interviewer**: Yeah, yeah, sure. Sure. Sure. Yeah, Bluetooth, Dell Pointer, yeah, you can close that copilot as well, please.
* **Jayesh**: Copilot, okay.
* **Interviewer**: Okay. Cool.
* **Jayesh**: Now?
* **Interviewer**: Yeah, you can also close that copilot.
* **Jayesh**: Now is okay?
* **Interviewer**: Yeah.
* **Jayesh**: Yeah. So, whatever the question that I'm going to ask, you can see, you can see on the same on the screen, okay?
* **Interviewer**: Yeah, yeah.
* **Jayesh**: It is clickable, not clickable?
* **Interviewer**: No, no, I will show you, just came and don't.
* **Interviewer**: So let's talk about the orchestration.
* **Jayesh**:


* **Interviewer**: So, first of all, here is scenario is that way, we have applications, so that we deployed Fast-API based. So now we need to deployed that to the Kubernetes cluster. Okay. So, here we first of all we decide which cloud provider we want to use. So, so there is many, AWS, GCP, Azure. So, based on that, we select anyone. Then, then we create as a project or suppose, there is a client project exists, then we create as a first initial configuration such as network, VPC, and that all kind all kind of things we do, we do the setup, we do the setup for the Kubernetes cluster.
* **Interviewer**: Come near to the mic, Jayesh. You're hearing your voice very low.
* **Jayesh**: Okay. Is now better?
* **Interviewer**: A little closer.
* **Jayesh**: Yeah, okay. Is now better?
* **Interviewer**: Yeah.
* **Jayesh**: Yeah, okay. So, we do that way. So, basically, we, sorry. For this solution, what, how you going to deploy this solution? Think like you have a Fast-API application, right application that works locally using Docker-Compose, right?
* **Interviewer**:


* **Jayesh**: So, you need to deploy this solution, so how you deploy it?
* **Interviewer**: Okay, so for deployment, so in that, we deployed that applications using GitHub Actions or we create a CI/CD pipeline, also we use ArgoCD, also there is a Jenkins, we use, so there is multiple way we can deployed our applications.
* **Interviewer**: That's it?
* **Jayesh**: No.
* **Interviewer**: So, do you know the difference between readiness probe versus liveness probe?
* **Jayesh**:


* **Interviewer**: Are checked our cluster is ready and that's serve based on the ports, okay? And, liveness are basically our application is live and now we are use that one. So, whenever we create a configuration, so at that time we use, we use, in configuration like there is syntax like that way, readiness probe and there we set as a configuration.
* **Interviewer**: Fast-API, you are faster.
* **Interviewer**:


* **Interviewer**: Can you repeat once?
* **Interviewer**: So, think like your, your Fast-API container works locally as a root in Docker.
* **Jayesh**: Okay. As a root, okay.
* **Interviewer**: Right? But, but when you deploy, so OpenShift fails to start because the container expects it to write a root on directory, right? But it's not possible in the OpenShift, right?
* **Jayesh**:


* **Interviewer**: Because it has its own directory for the application developer deployment.
* **Jayesh**: Okay.
* **Interviewer**: So, now you need to understand, you need to troubleshoot, like what exactly the wrong is, so where do you check that?
* **Jayesh**: Okay, so we go to the container. So in that container, so basically we check the directory, base directory, such as, so in that, we have permission for that, we check the logs of that Docker and we get, suppose any permission issue or any some kind of issue, based on that we figured out what kind of issue and then we solve it.
* **Interviewer**: So do you still recommend to deploy in a root directory from the Docker?
* **Jayesh**: Docker root directory?
* **Interviewer**: No, basically, whenever we want to deploy, we create a custom directory or temporary user-based directory and based on that we deployed on that.
* **Interviewer**: With a specific directory, what use a specific directory?
* **Jayesh**: That means whenever we create any Docker file, those are the not runnable as a root user, right? So, we create as a any user. So based on that for that user want to access that folder and based on that they can run it.
* **Interviewer**: Okay.
* **Interviewer**: So, let's talk about the vector database.
* **Jayesh**:


* **Interviewer**: Okay, so we need to create a multi-tenant system containing 50 million user, only retriever.
* **Jayesh**: Yeah, okay. So, we do that way, whenever we add any documents, so suppose we get the documents by particular organization that you mentioned, so whenever we come any documents from that organization, so whenever we create embedding, so at that time we add as a metadata with embedding so that content belong to the organization, otherwise whenever we create in Milvus DB, we create another cluster, so for different organization we create multiple clusters and we use that one.
* **Interviewer**: But how you how you isolate that? How you know like okay, this data are related to this this enterprise, this tenant, so how you determine that?
* **Jayesh**: Yeah, yeah, yeah. So, so whenever we setup as a Milvus DB setup, so at that time, so there is collections, right? So for each organization, each organization we create as a different collection, and based on that for that organization content only we add on that. And, otherwise we can do that way, whenever we add chunks to our collection, at that time we add their metadata, so in that metadata we add their as a key organization name or organization ID, and whenever we want to get the data or filter, at that time we use our Milvus DB connection.search and based on our embeddings thing and we filter out based on that organization name or ID.
* **Interviewer**: Okay, so think like vector search returning 20 documents, but only the three documents are...
* **Interviewer**:


* **Jayesh**: So at that time, we check there that document is relevant or not. So we check based on that, based on the score, so those document we retrieved. So, we check their score, so we re-rank it. So for re-rank it, for re-ranking we use Cohere or any other re-ranking algorithm. So, based on that we get high accurate and those are the matching chunks.
* **Interviewer**: Will you, re-ranking will you consider any other factors?
* **Jayesh**: No, re-ranking.
* **Interviewer**:


* **Jayesh**: Otherwise, we directly pass or we can create there is another LLM or another agent, so based on that we validate it or based on the score. So this is main main.
* **Interviewer**: So think like you have a Fast-API, your fast...
* **Interviewer**:


* **Interviewer**: Okay, so fast API, those microservices, cluster, Milvus DB, and LangChain...
* **Jayesh**:


* **Interviewer**: So we deployed that three services as a microservice architecture, so we don't deployed those in one. So based on that, whenever we deployed those three microservices as a different different, so based on that we hit any microservices in parallelly or, so this is works fine.
* **Interviewer**: Microservices, but how you how you run the services concurrently, right? So if you do, I want to, I want to run the services in single request. So, how you would do that?
* **Jayesh**: Single request?
* **Interviewer**: So, we run that in parallelly, so first of all, first service is suppose embedding service we call it, so it take maybe one or two second, then we got the response, then we call as a second server. I want to run it as a parallelly. So parallelly, yes, but in how you do that in your application?
* **Jayesh**: Okay, in our applications. So at that time, we use async IO, so at that time we use three parallel requests we run or we use STPXY library, so based on that we call multiple APIs.
* **Interviewer**: Mm.
* **Interviewer**: Okay, what if one of these three fails? Then how you handle that?
* **Jayesh**: Okay, so suppose, so in that anyone will be failed, so at that time we check the fail response, then we add there is retry logic and we add retry logic that way, so we retrieved with maximum number. So we set as a maximum number on the top. So we try up to that maximum number, then we set as a this service is not working. So after that, we delay, we add as a delays for some particular time, then we, then again recheck that services again working or not.
* **Interviewer**: Okay, if think like you're using asyncio package. So...
* **Jayesh**:


* **Interviewer**: AsyncIO are basically not consume as a much CPU resources, those are basically work on the IO things.
* **Interviewer**: Mm.
* **Interviewer**: Okay. Do you know about the GIL concept?
* **Jayesh**: Whenever we run any Python code, so that code is locked by the GIL. So we don't run or parallel code in Python, so because of the GIL.
* **Interviewer**: Okay, so think like you're designing...
* **Interviewer**:


* **Jayesh**: Okay.
* **Jayesh**: What component would you include?
* **Jayesh**: So, so basically in that, we tried with PG vector, we get the content from PG vector, then we call, from the beginning, I think from the user request, Jayesh.
* **Interviewer**: Okay.
* **Jayesh**: Okay, suppose any user request comes, so that request comes to our, suppose goes to the API gateway or load balancer, then come to our Fast-API, so in Fast-API we check that user valid or not, then this query goes to our Fast-API endpoint, so here we validate parameter whatever parameters they passed is valid or not. Then in that API or our Fast-API service, we initialize embedding service, so we check is that embedding service, then then we call their our PG vector, PG vector those based on the PostgresSQL, and we write there as a queries based on the filter, such as, we use metadata or similarity search, and after that we get the top-k content, right? So suppose we get 20 or 50, so we re-rank it, we create their as a prompt, and we hold this chunks and this prompt we pass to the LLM, and whatever things will be come from this LLM as a stream, so whenever we call our LLM, we use there as a streamable response and we pass to our, those streamable response to the end user.
* **Interviewer**: Okay.
* **Interviewer**: So, sometimes LLM occasionally takes...
* **Interviewer**:


* **Jayesh**: Okay.
* **Jayesh**: Sometimes takes as a 30 seconds. So at that time, we add there is, so we add as a how much CPU or that RAM will be used or how much concurrent user access for that pod, and suppose that ratio will be goes high, then we create multiple pod or services, also we add there as a rate limit.
* **Interviewer**: Okay. Is it not better to configure...
* **Jayesh**:


* Whenever do async, then also it calls as a frequently, right? So, this is, I think not best.
* **Interviewer**: Okay, think, uh, think like your...
* **Jayesh**: Okay, so here we dot, uh, we do that way, for each customer, whenever we create our DB on backend, for each customer we set as a daily or weekly how much tokens we can use, so we set and the, set on the PostgreSQL DB. So, suppose any user ask any questions, so at that time we check that tokens, uh, uh, this, this, this tokens are are exits or not? Suppose that token is remaining, then we call this API, and suppose, uh, this tokens are the not exits or are the low, then, uh, we deny. So for that here we use Redis. So, in Redis we store that token counts against the user.
* **Interviewer**: Mm. That's cool.
* **Interviewer**: Okay.
* **Interviewer**: Okay, so 20 million customer transaction, API return transaction for date range and query slow.
* **Interviewer**:


* **Jayesh**: So, whenever any query will be go slow, so we analyze first, so using analyze query. So, how we can optimize that query, so so here we check all indexing will be added or not, or we check, yeah, basically we check the for that columns, whatever columns we are using for that indexing is added or not. So, this is main, and whenever we get any content, so at that time we use as a limit, also here we add as a range and amount. So, here is some kind of filter, also we can do that way, so we have 20 million, how about limiting and analyzing query, so generally what you consider when you when you wanted to optimize it?
* **Interviewer**: Okay.
* **Jayesh**: Whenever optimize, so that only things we can do, also we can otherwise we can create multiple DBs based on some particular department or year, so based on that we reduce the our content, so based on that we reduce the API time.
* **Interviewer**: When do you use SQL Alchemy ORM versus raw SQL?
* **Jayesh**: Okay, so basically SQL Alchemy use, so this is for the ORM base. So they provide as a object base. So, we call, we call directly using a we create the SQL Alchemy object and we call it, and suppose, uh, we want to use as a raw text things, so this is not best things, so suppose, uh, anyone user or some kind of things change or DB level or, so this is not best way to use directly raw queries, SQL Alchemy or any ORM, so this is best way, those also manage migrations, whatever things we change on DB, so, so this is best way.
* **Interviewer**: Okay. So, you are designing a agent for an enterprise support.
* **Jayesh**:


* **Interviewer**: Okay, so for that here we use as a LangChain. So, in LangChain, first of all, we using a PostgreSQL okay, requirement necessary.
* **Jayesh**: Okay, so in LangChain, whenever we create our things, so at that time we create our nodes, so there is a three three nodes or agent, so such as user intent, that means user ask questions, search internal documents, so at that time we create other tool as a node, and third one is query customer information. But how you decide like which which agent should you should call?
* **Interviewer**: Okay, so whenever we create any agent, so at that time we, so we add, assign as a this agent is work for this specific work, and orchestrator, agent.
* **Jayesh**: This not as a orchestrator. So, whenever we write any node, so in that node we write as a doc string, so we add there this agent is work for this specific work, and in master prompt we add is that way. So, that node we add that node name and we add as a short description for that. This node, is do this way. So, based on that we add there is three agent short description and based on that we we add prompt is that way. Based on that user query and intent, you need to decide which tool or which which tool or which agent you need to call, and we decide it, you decide you itself and call it, and after that provide result back to our main agent and pass to the end customer, is that way.
* **Interviewer**: Okay. So, why would you use LangGraph instead of simply giving all the tools to an LLM agent?
* **Interviewer**: I can't understand.
* **Jayesh**: So, basically LangGraph are work on the agent things, or node, or we create there is a multiple node belong to the edges, so here we create flow is that way, such as parent, one parent agent, such as supervisor, and here is three sub-agent. So based on that they call based on the requirement and get the content and then pass to the next. But how you prevent the agent from repeatedly calling?
* **Interviewer**:


* **Jayesh**: We need to validate it or re-validate it. So whenever any user question ask, so first of all create, create as a planning, then make action, then validate it. So based on that these three scenario they validate it, they create some scenario or validation scenario and validate it.
* **Interviewer**: Okay. So, this was the last question, Jayesh.
* **Jayesh**: Okay.
* **Interviewer**: Do you understand LLM?
* **Jayesh**: Okay, so we, so we say as simple way as possible, so manager is not understand AI things, so okay, so we, first of all, understand the things, whatever architecture we created, we said to our manager, and based on that they ask any question or some kind of things, so so based on that we simplified that some portions and we say in simple way.
* **Interviewer**: But how, how you explain this what I'm looking for? And what terminology that you want to explain to the client, or your product manager?
* **Jayesh**: So, we first of all start with where we are using this LLM, we are choosing, we show there we have multiple LLMs, so in that one we have pick up that one, we have multiple vector DBs, so we compare that one, and based on that which which is best based on our scenario, we show that one. After that, suppose they have any questions, so we take it and resolve it.
* **Interviewer**: Okay, so product manager says like, hey,
* **Jayesh**:


* **Jayesh**: Okay, so at that time, I say to the product manager, so there is a multiple scenarios, chat bot is not giving proper answer, so we need to check first of all what kind of content we added, so at that time, what kind of chunking strategy we use, so we need to check first of all that one, then we need to check our prompts, which prompts, or what kind of things or what kind of architecture we are using, we need to optimize is that way. And, whenever we get a retrieval thing, so at that time, retrieval maybe we are missing some kind of things, so that's why our answer is not getting proper. So based on that, there is two three scenario, we need to check it and based on that we resolve it.
* **Interviewer**: Okay, so I understood you know a high level, but but product manager says...
* **Jayesh**:


* **Jayesh**: Only simple LLM call and context is not work. So in simple, simple LLM call we need to only pass some kind of limitation of context, so that context, that context limitation we use here vector databases or that kind of things, so here we do that way. So, so so, suppose, whenever you use only LLM call or only pass one or two files, so at that time this is best way, and suppose we have a huge kind of data and based on that, so at that time, we need to add first of all those data into the vectorization, in vector DBs, and suppose, whenever we want to retrieve, at that time we check the vector similarities using indexing or HNSW or other thing we check it and we get the response, so this is best way.
* **Interviewer**: Okay. So, how you prevent the...
* **Jayesh**:


* **Jayesh**: First of all, we check the our prompt, prompt length, we reduce the prompt length, or we optimize our prompt, then second we check which model we are using, suppose we are using any model that takes too much token, otherwise we can do that way, suppose any agent or any task is low, low kind of things, so at that time we use any low token users model or low cost based model and high reasoning or at that time we use another model. So based on that we do that way.
* **Interviewer**: Okay, generally which LLM that you prefer, Jayesh? Is like Claude, GPT, or Gemini?
* **Jayesh**: Yeah, so actually we developed on Gemini, so so this is requirement of client, so they are contracted with Google. So, so that's why we use Gemini API. Target it about the client requirement. So if you any if anyone asking you, hey Jayesh, just...
* **Jayesh**:


* **Jayesh**: Yeah, so currently is top and best we use cloud or GPT 5.1, or Kimi, so this is best models currently right now.
* **Interviewer**: Okay.
* **Interviewer**: So, you use cloud because it's a top ranking model.
* **Jayesh**: Yeah.
* **Interviewer**: Okay.
* **Interviewer**: Okay, Jayesh, I think I'm done from my end. Thank you so much for joining and giving the answers for this.
* **Jayesh**: Yeah.
* **Interviewer**: So, I'm going to take a video recording feedback from you about the interview process and the way we ask the questions and response to you. Okay, okay. Concern suggestions or compliments, whatever you want to share. Yes.
* **Jayesh**: Yeah, this interview process is best and there is some kind of each subject based on that some kind of questions in deeply way, so so this is best and for some question, each questions we have particular time and based on that we ask an answer and question answer, so thacis is best way. Otherwise we see in other interview they ask blindly on any things, so it's best way.
* **Interviewer**: Yeah, thank you so much, Jayesh.
* **Jayesh**: Yeah.
* **Interviewer**: Yeah, thank you once again and have a great day and all the best for your career.
* **Jayesh**: Yeah, thank you so much.