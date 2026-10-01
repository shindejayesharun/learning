**Interview Transcript: Jayesh Shinde**

**Date:** Friday, September 11, 2026
**Participants:**
*   **Ashutosh:** Technical Interviewer
*   **Soumyen:** Managerial Interviewer
*   **Jayesh:** Candidate
*   **Nisha/Ananya:** HR/Coordinator (appears briefly at the end)

---

**[02:45] Ashutosh:** Hi Jayesh. Hi Ashutosh. Hello Jayesh, hello Jayesh.
**[02:52] Jayesh:** Yeah, yeah, fine, fine.
**[02:59] Ashutosh:** Just give me a moment, I'm calling Soumyen, he'll join us in a minute.
**[03:23] Ashutosh:** Okay, Jayesh, so see, I don't have your resume. So can you please maybe start with a brief introduction of yourself, with a focus on your professional experience in AI, and especially if you have built agents that interact with other systems, and any challenges you faced while doing all of this?

**[03:47] Jayesh:** Hmm, yeah, okay. So my name is Jayesh Shinde. So I have near about 8 years of experience. So in that, I worked initially as an Android developer near about 1.5 year. Then I moved to the Python developer. So near about in Python, I have 6.5 years experience. So in that, I used Django, Flask, FastAPI based applications. Also, I worked with microservices and databases, MySQL, Postgres. And we worked with GCP and AWS based on the client requirement. And recently we completed one GenAI based project. So this is for Government of Andhra Pradesh. For one... so there we created RAG based applications using LangChain. So here is flow is that way. They provide us near about 450 websites. We scrap it daily or some weekly. So based on that, so here we created... so we deployed on GCP. So whenever any document will be come, so for document come, we established a VPN tunnel from their data center to our GCP. And any document come to our GCP bucket, at that time we invoke our Pub/Sub trigger. So based on that, we invoke our Kubernetes cluster. There we deployed our worker job for extracting content. And whenever we extract content, we chunk it. So based on that, we use here semantic chunks. And after that, those chunks, we vectorize it. So we embed it. And also along with that chunk, we add their metadata such as that chunk belong to the which department and which category. Those content we add to our Milvus DB. So here we deployed Milvus DB in GKE cluster. So we add that chunk to our Milvus DB. And whenever any user want to ask a query, so here we created flow is that way. End user query, we vectorize it and that query, we rephrase query and based on that, this query we check on our Milvus DB vector. And also we use their hybrid search workflow. So we search on the Milvus DB one and based on the BM25 search. So based on that two results we get the formation and we check there is a score, how is the score. And based on that, we hold those chunks, we pass to the for the reranker. And then we get the result using reranker and we get there is a top five chunk. And those four, based on the top five chunk, we pass to our LLM. And so here we created AI agent before that. So in LangChain, suppose we want to get answer. So suppose here is scenario, we added documents. So these all documents are not up-to-date and these things. So here we created multiple agents as a tool. So we search based on the web search or we search... they also provide some internal website or internal API. Based on that, we invoke hook and get answer on that. So there is multiple agents we created. And based on that, we combine all these results and pass to the LLM and then we provide to the end user.

**[07:46] Ashutosh:** Okay, and what was the LLM that you guys used?
**[07:49] Jayesh:** Sorry?
**[07:51] Ashutosh:** What was the LLM that you guys used?
**[07:55] Jayesh:** LLM we use... yeah, so here we use GCP as a Google Gemini Enterprise, we use as a LLM.
**[08:07] Ashutosh:** Okay, and what was the embedding model that you guys used?
**[08:10] Jayesh:** Yeah, so here we use text embedding model 003 for those embedding model we are using.
**[08:22] Ashutosh:** And why did you choose embedding model?
**[08:25] Jayesh:** Yeah, because of that, actually we are using whole GCP things and we deployed whole things in GCP. So this is the Google's Vertex AI embedding model, so that's why we use it. And there is a... in that... yeah.
**[08:50] Ashutosh:** So did you face any challenges with this agent? Any scalability issues, issues with wrong responses, accuracy, stuff like that?
**[09:02] Jayesh:** Yeah, yeah, yes, yes. We feel that so much issues. So first of all, we face issues is that way. We added content, we get content in Telugu, right? So whenever we add this content to our Milvus DB and we ask a question, so at that time Telugu content and English content are not properly checked at that time. So here we use as a language translation thing. So whenever we add metadata or chunks, at that time we add two things: Telugu content one and that English content one. So based on that we get the result. And suppose we are translating anything, suppose Telugu to English, so there is some scheme name and some that place name, so this is change, so they will be changed. So that issue we will be faced.
**[10:09] Ashutosh:** Okay, and was this deployed into production?
**[10:16] Jayesh:** Yeah, so that deployed on the GKE. So actually our Milvus DB one deployed on the GKE and backend also we deployed on GKE pod.
**[10:30] Ashutosh:** And how many users did it have?
**[10:35] Jayesh:** Yeah, so there maybe daily 5,000 to 10,000 users are there.
**[10:46] Ashutosh:** Okay. And you didn't... what was the scaling policy for this? Like say number of users increase at once, or if your traffic has decreased, so you'd scale down to save cost. So what was the scaling policy you guys used?
**[11:05] Jayesh:** Yeah, so basically we use... there is a scaling policy based on the... suppose we have multiple users will become. So for one pod, we analyze the memory usage and based on that we check their... suppose goes to CPU to the above 80% or based on that we added there is a deployment, Cloud Run deployment, we added there is multiple replicas. So based on that they scale down and scale up based on the ratios.
**[11:44] Ashutosh:** Okay. And so this is a RAG that I see. So have you done any agents? I understand this is a RAG implementation, but if you can maybe share some agentic experience with us.
**[11:58] Jayesh:** We not implemented that agentic implementation, but only we created only tools. So based on that, we tools connect and we get answer based on that.
**[12:11] Ashutosh:** Okay. And say you have to build an agent, right? I know that you have not, but if you have to build an agent, can you maybe just walk me through what you think would be the best way to build an agent? Even on GCP, you can maybe walk me through that.
**[12:30] Jayesh:** Okay, so suppose we want to create agentic way. So at that time, so we have all these things. So we create using LangGraph. So LangGraph is the most popular recently. So based on that, we create their multiple nodes and multiple edges. So based on that... so there is nodes we can act as agent or as a tool. And we define there is what kind of condition. And suppose we want to search any things on the Google or we need call any third party API, on based on that we get answer. So for that we create as a agent or we create there is a hierarchical agent, such as one agent will be parent agent and some are the child agent. So parent agent track child agent and based on that they get answer and fulfill it. And after that, whenever we get the answer, then we must check their... for the evaluation purpose. So that answer is properly correct or not. So we check their for... we check evaluation using RAGAS. So in RAGAS we check is faithfulness or not or this all things we check on that.
**[14:04] Ashutosh:** Okay, and where did you write your code to do all of this? For your RAG itself?
**[14:12] Jayesh:** Yeah, so RAG code actually whenever our agent provide answer, right? So at that time we create there is a last one as agent or whenever we get as a result, at that time before we send to the end user, we verify it and check it.
**[14:37] Ashutosh:** Yes, but you wrote your code, right, for a RAG application. So where was this code hosted?
**[14:45] Jayesh:** Yeah, it's actually deployed on GKE cluster. Or suppose you want to use as a simple... so at that time you use Cloud Run, you deploy on the Cloud Run. Also we use there is a inbuilt agent things. So suppose in GCP there is a Agent Development Kit. Based on that we create their multiple agent over and based on that we call it.
**[15:19] Ashutosh:** Yes, I understand that you can do that. But was there no version control like Git in your project?
**[15:27] Jayesh:** Yeah, version control. On which perspective you want version control?
**[15:39] Ashutosh:** See, usually in enterprises, right, you cannot go and build agents on console in production, right? So usually what we do is that we would have version control and then someone would maybe merge to some branch and then someone would test that into a non-prod environment, then deploy to production. So did you guys not have all of these processes in place?
**[16:04] Jayesh:** Yeah, yes. Actually for that we have two different environments. So suppose whenever we write our code in day-to-day life, so we have two branches. One is a dev and one is a prod. And we write our whole thing in dev branch. And suppose we write any feature, we write on other branch and then merge to the dev. And we push the code and that code will be deployed in the dev environment. So dev environment are different and prod are different. So in dev environment we check all these things is properly working or not and all these things. Then we move that code to our prod. Then so this is whole things will work.
**[16:59] Ashutosh:** Okay, so where are all of these branches hosted?
**[17:04] Jayesh:** This branches actually we are using Bitbucket. So in Bitbucket we are using branches of that.
**[17:15] Ashutosh:** Okay. And then if you're using Bitbucket for code hosting, then which tool are you using for deploying your code?
**[17:26] Jayesh:** Yeah, so here we are using GitHub Actions. So based on that we can use GitHub... sorry, we are using Bitbucket. So in Bitbucket we directly deployed using... we deployed using ArgoCD or we create there is a trigger on GCP Cloud Build. So there is a many way.
**[17:57] Ashutosh:** Interesting. See, I'll tell you, your answers are incorrect here, which would tell me that you have not had experience doing this. So you see, Jayesh, you are able to answer things correctly, but your answers are inconsistent to someone who has worked in a project. So I'll tell you, you cannot use GitHub Actions with Bitbucket. And the other options, right, where you said you'd create a hook to do it, that is not something that enterprises do. It's done in very small startups, but not in enterprises. Okay. So let's walk me through the production deployment, right? So what are the steps you would follow in a production deployment? And be specific, right? Don't give me AI-generated answers like "we do this, usually do this." What do *you* do exactly as a person? If you have to deploy something to production. So first of all, what do you deploy to production?
**[19:08] Jayesh:** Actually we deploy our codes and backend and frontend and that things we deploy on the...
**[19:16] Ashutosh:** Yeah, I understand, but at the end there is an artifact. What is that artifact when you deploy to production?
**[19:22] Jayesh:** Yeah, so actually we use that way. So we have Bitbucket repo. So in that Bitbucket repo we need to get two tokens. One is a write token, one as a read token. Those both token we need to add into the GCP. So we need to create as a host there and...
**[19:42] Ashutosh:** You see, Jayesh, this is what a CI/CD team does, not an AI team does. So look at me in the camera, don't look at any other screen at the top, right? And answer this question. How did you deploy to production? And give me the human process. Don't tell me that this is how it happens in industry. An AI would never be able to answer this question. That's why I'm asking you. How do you deploy this to production? And don't look anywhere else. Can you please do that?
**[20:11] Jayesh:** How we... sorry, can you repeat once?
**[20:15] Ashutosh:** How did *you* deploy to production? See, as a human, there is one process that every enterprise follows for production deployment. How did you do that?
**[20:29] Jayesh:** Yeah, for same thing. So in our code we have two branches. So one is dev branch and other is prod branch. So we write all this code onto the dev branch and we push it and we check on the dev environment, this all things are properly working or not. Then we push code to the prod branch, we create a PR. And based on that, there will be... Docker file will be created and that Docker file will goes to the... sorry.
**[21:13] Ashutosh:** Again you're looking... if you just look at the screen, right? Don't look up. Can you please do that? You can't, right? Is there any AI-assisted cheating that's there?
**[21:29] Jayesh:** Sorry?
**[21:30] Ashutosh:** Okay. See, I can see a screen in your eyes, maybe I'm mistaken. Are you taking this on a laptop?
**[21:38] Jayesh:** Yeah, yes.
**[21:41] Ashutosh:** Would it be possible for you to show the room to me, right? What's behind your laptop?
**[21:46] Jayesh:** Yeah, sure, sure, sure. *(Sound of movement, camera panning)*
**[21:58] Ashutosh:** Okay, this looks good. Okay, so see that answer that you gave, right, Jayesh, that is the answer I'm looking for, that you have a prod branch. Now if you have a prod branch and you deploy it into production, then you'd have to get it approval from a human, right? So how did you get that approval?
**[22:18] Jayesh:** Okay, so for that we create a PR request and some senior manager approve it and based on that that will be approved and merge will be generated and that production thing will be work.
**[22:38] Ashutosh:** Perfect. So see, this is what I was looking for, right? You need a senior manager approval to do this. So I'll get an MR on here, right? I'm good with you. Let me just give me one minute. The MR is actually in a workshop. I'll just call him, he'll join it in a couple of minutes. Just give me one minute.
*(Pause while Ashutosh calls Soumyen)*
**[23:14] Ashutosh:** Okay, he's joining. So meanwhile, Jayesh, right, are you in Pune?
**[23:18] Jayesh:** Yeah, yes.
**[23:19] Ashutosh:** Where do you live in Pune?
**[23:21] Jayesh:** In Baner.
**[23:23] Ashutosh:** Baner, okay. See, we are located in Hinjewadi Phase 3. And this is... TCS has this 5 days work from office policy, okay? So you'd have to be there 5 days and they have this 9 hour also, right? So you have to be there 9 hours, 5 days a week. And the timings for our account is 11:30 AM to 8:30 PM. Is all of this okay with you?
**[23:50] Jayesh:** 11:30 to... yeah, okay.
**[23:52] Ashutosh:** Right? So after 8:30 you can refuse clients, right? If clients ask you to stay back after 8:30, you can say I don't want to, right? And that's okay. But you would have to be there till 8:30 because that's our contract with the client, okay? And just to give you a brief, maybe we'll discuss account names later, but we work for the world's largest mutual fund and ETF company, right? So it's number one in mutual funds also, number one in ETFs also. And I find you promising, right? See, the only reason I asked you to show the room is because we have had cases where people use AI for cheating. So this is Soumyen with me. He will take your managerial round. I'm at least clearing you for technical round. And then once you clear that, maybe we can discuss next formalities. Thank you. Over to you, Soumyen.
**[24:49] Jayesh:** Sorry, on mute...
**[24:54] Soumyen:** Sorry, Jayesh, are you able to hear me now? Sorry, I was on mute. Okay, good. So how has it been so far?
**[25:02] Jayesh:** Yeah, it's now good.
**[25:07] Soumyen:** Okay. So Jayesh, what is it that you have kind of, you know, like I understand, you know, my colleague Ashutosh has conducted the technical round. I'll be kind of doing the managerial round. Apologies for the setting because I'm in a workshop and had to come out to, you know, do this management round. Jayesh, do you want to give me a quick background of, you know, what is your background, what has been your work experience so far?
**[25:34] Jayesh:** Yeah, sure. So I have near about 8 years of experience. So in that initially I started as Android development near about 1.5 year. Then I moved to the Python development. So in Python 6.5 years I worked on that. So in Python I worked with Flask APIs, Django, FastAPI based applications with microservices connections. And recently we completed one GenAI based applications using RAG. So in that one we use LangChain one. So for that we use Milvus DB.
**[26:16] Soumyen:** Okay. And so where have you worked? I mean, it's good to hear your experience, but what are the organizations that you've worked with?
**[26:25] Jayesh:** Yeah, actually I worked with Valiant Solutions that is located in Noida. And that GenAI based project, this is for Government of Andhra Pradesh. So we got a contract from there. So we completed that.
**[26:44] Soumyen:** And so you have been with this company for the past 8 and a half years?
**[26:50] Jayesh:** No, no, no. So I have... so in last company I worked as near about 4.5 year. So before that I changed three companies. So in my start company is Raxton IT. So I worked there as Android developer. Then I worked as SmartTech India, there near about 8 months. Then worked with Prokarma Career Solutions, there near about 2 years. Then now worked with Valiant Solution, near about 4.5 years.
**[27:21] Soumyen:** Okay, so any specific reason, like with 8 years of work experience, you already changed four companies, will be the fifth. Any specific reason why you have been kind of changing it that frequently?
**[27:33] Jayesh:** Actually this is not as frequently. We check with as a last company, I worked as 4.5 years. So now I'm looking as a career growth and looking as a new role. So that's why I looking for that.
**[27:51] Soumyen:** Okay. So career growth. So how do you define career growth, Jayesh?
**[27:56] Jayesh:** Actually for career growth, it's not defined. So basically looking as a better opportunity in career, new role and new challenges.
**[28:11] Soumyen:** New role, new challenges. Okay. And this current company, sorry, whatever was the name you just mentioned? The current company that you are working for the last 4.5 years, what is the name?
**[28:25] Jayesh:** Valiant Solutions.
**[28:27] Soumyen:** And where is this located?
**[28:28] Jayesh:** Is in Noida. There is two branches, one in Noida and one in Bangalore.
**[28:35] Soumyen:** Okay, but you work out of the Noida office?
**[28:37] Jayesh:** Yeah. Actually I worked as a remote most time. Some based on the client requirement and some at that time go on there.
**[28:51] Soumyen:** Okay, okay. Fine. And so what is it that you are kind of, you know, if I ask you that you are in this interview, you would have some expectations, right? Could you outline your expectations from any new company that you plan to go?
**[29:08] Jayesh:** Yeah, so I... so my basically expectation is that so I work with currently that role and based on that further more learning and more opportunities. So based on that I looking that. So I based on that take ownership and complete that things.
**[29:33] Soumyen:** Okay. Okay, any questions for me, Jayesh?
**[29:38] Jayesh:** No, currently no.
**[29:41] Soumyen:** Okay, fine. Thanks, I don't have anything for Jayesh anymore. Nisha, I think I'm done.
**[29:51] Nisha:** Okay, just give me a moment. I'll ask HR to take the screenshot.
*(Pause)*
**[30:26] Soumyen:** Nisha, can't we just take a screenshot and send it to him?
**[30:30] Nisha:** We can't take like this. Just...
**[30:32] Soumyen:** Okay, then you need the ID card, right? ID card, okay.
**[30:35] Nisha:** Yeah, HR will take the screenshot. Jayesh, you can keep your Aadhaar card or PAN card with you.
**[30:42] Jayesh:** Yeah, yes, I have that.
*(Long pause while waiting for HR)*
**[31:17] Soumyen:** Nisha, is HR back?
**[31:19] Ananya (HR):** Yeah, hi everyone.
**[31:21] Nisha:** Yeah, Ananya is there. Ananya, please take the screenshot.
**[31:24] Ananya:** Yes. Jayesh, can you please hold your ID proof beside your face?
**[31:27] Jayesh:** Yeah, sure.
**[31:33] Ananya:** A bit closer. Yeah, hold on. A bit closer. Hold on. Okay, now only the ID proof, right into the center please, bring it closer. Okay, and what is your preferred location?
**[32:03] Jayesh:** Pune.
**[32:05] Ananya:** And notice period?
**[32:07] Jayesh:** Actually I served my notice period. So I am immediately available.
**[32:10] Ananya:** Okay. Okay, yeah, thank you. Thanks everyone.
**[32:15] Soumyen:** Thank you. Thank you.
**[32:17] Jayesh:** Thank you.