Interviewer (Sahaana): Hey Jayesh, how's it going?

Jayesh Shinde: Yeah, hi.

Interviewer (Sahaana): How are you?

Jayesh Shinde: Yeah, I'm fine.

Interviewer (Sahaana): Good. Can we get started? I will give you a little bit of an introduction to CARRI and myself, and then maybe you can give me a little bit of an introduction about you, and then we can get started. Oh hey, Saket.

Jayesh Shinde: Yeah, yeah, okay.

Saket: Yeah, hi Sahana. Hey, Jayesh, hi, good evening. Sorry, my previous call just got extended. So, but I think Jayesh has the context. You recall the discussion that we had earlier, Jayesh, right? Do you need a quick refresher on that?

Saket: Do you need a quick refresher on that, or...

Jayesh Shinde: No, no, no. Not not not required that.

Saket: Oh, okay. All right. And we will have to record this session, just in case, for future reference. I hope you're okay with that.

Jayesh Shinde: Yeah, sure.

Saket: Yeah, yeah, Sahana, we're good to start.

Interviewer (Sahaana): Got it. Cool. Okay, so I should introduce myself then. I'm Sahana. I've been working at CARRI Logistics for about a year and a half. I work as a senior product manager over here. So, as Saket must have told you, we have, you know, two types of products. One is a community system that connects many stakeholders together to enable the exchange of information, and the other type is, you know, more of a point solution. So, currently, I'm working on one of such point solutions, which is a software that manages the entry and exit of, you know, cargo carry vehicles from any premises, whether it's a port or an airport.

Interviewer (Sahaana): Yeah, and I'm also working with the AI team on a couple of AI projects. So, yeah, that's about me. Do you want to give me an introduction to you?

Jayesh Shinde: Yeah, sure. So, my name is Jayesh Shinde. So, I have nearly about 8 years of experience. So, in that 8 year, I mostly work on Python backend side, cloud, engineer part. So, in Python, I worked on Flask, FastAPI, and Django applications. So, in that, REST API, microservices, microservices communication. So, in that, we use SQS, RabbitMQ, Kafka, and pub-sub that all that all things we are used for internal communication.

Jayesh Shinde: And also we use for deployment, we use Kubernetes cluster or in GCP, we use Cloud Run and other things. So, we mostly used GCP and AWS for the deployment and all other things. And I also hands-on experience on databases such as MySQL, PostgreSQL, and recently we completed one GenAI-based project, so in that we used Milvus database.

Jayesh Shinde: So, in that GenAI project, we used LangChain, LangGraph, that tools we are used, and LangSmith we are used for, and for LLM we use as a Gemini 2.5 as LLM model. And I also team lead experience, those are near about two years, so in that I handled 7 to 10 team members.

Interviewer (Sahaana): All developers?

Jayesh Shinde: Yeah, yeah. All are backend developers.

Interviewer (Sahaana): Okay. So, of the different projects that you...

Jayesh Shinde: Uh, so, as a complications, so recently we completed a GenAI project, right? So, in that, so this is new things to us, so we are all learning.

Interviewer (Sahaana): But you still have to give me context, what is...

Jayesh Shinde: Yeah, yeah, sure, sure, sure. Uh, so, basically, that project we developed for Government of Andhra Pradesh. So, in that, there is a two scenario: one is for end-customers such as citizens, and other solution for government officers. So, end-customers such as citizens, any citizen come on the our website and portal. Based on that, they ask their query, such as "How I can how I can apply for this scheme, I'm eligible or not, there is any scheme will be available?" So, based on that, they ask as a end customer, as a citizen, and other is for government officers. So, we added their huge amount of government internal data, such as GOs, memos, and curriculums.

Jayesh Shinde: So, based on that, any government officer ask a query, such as "I want to get information of previous GOs and memos," and based on that, how we can improve that GOs and memos, and suppose I want to get refer from three or four GOs and memos and I want to create a new GOs. So, based on this, this is a solution...

Interviewer (Sahaana): What do you mean by create a new GO?

Jayesh Shinde: GO means government order.

Interviewer (Sahaana): Okay, okay.

Jayesh Shinde: Yeah, so based on that, they analyze their and check the drawbacks, and how we can improve that. So, they check their, so this is use case of both portals. So, for that, uh, we, we initially tried that way, so end-customers portal they provide 450 websites. So, that websites we scroll it daily and based on that, we chunk it and add to the our Milvus DB, and same flow we added for the government officer portal.

Jayesh Shinde: So, for that, we added their authentication and all the service. So, for that, we use Parichay for government authentication and for that, we created some kind of VPN tunnel from their data center to our GCP GCP VPN. So, based on that, we pull that file, and whenever that file come to our GCP bucket, we invoke the event-driven pipeline. So, we invoke the Kubernetes cluster. So, on that, we pass that particular file, we extract their content. So, whenever we extract content, uh, we add their chunking, so we added semantic chunk, so we initially added as a fixed chunk.

Jayesh Shinde: But we face, after that, some kind of issue: context is losing, losing and so many issue. So, after that, we added semantic chunk, and and also we added parent-child chunk. So, in that parent-child chunk, we did that way. Uh, so, we stored the suppose there is one one is PDF. So, in that, we store small-small chunks also, and also we store as a parent chunk, chunk as a whole PDF chunk as a one. So, based on that, we get the context. So, any chunk will be come, so based on that reference, we we pass whole paragraph of that that PDF, we pass to the LLM.

Jayesh Shinde: So, based on that, we not lose any context. So, this is first one, and second one we face issue that way: we are dealing with multi-lingual issues. So, so here, they they provides document in some some are in handwritten in Telugu, but whenever we're dealing that Telugu OCR is not properly converting, and based on that, some scheme name or some person name they are translating to the other other things, and using the context. So, based on that, we face we facing that kind of issue.

Jayesh Shinde: After that, Google released new model, text embedding model 0.0.4. So, they solve issue on that. They support multilinguals. So, based on that, we use it. After that, we use a simple RAG pipeline, and suppose any user ask any question, okay, so in single question, our simple RAG pipeline will work fine, okay. So, whenever any user ask a sub-questions or inherited questions, so at that time, our simple simple RAG pipeline is not properly working and not getting answer. So, at that time, we use LangChain and so in LangChain, we create some kind of graph and also we added their LangGraph up to later.

Jayesh Shinde: So, we we do that way. We created some kind of loop and based on that loop, we check the question and context inherited way, and based on that, we provide answer to the end customer. So, here we use for the getting answer for we use hybrid search, okay. So, for hybrid search, we search first on the vector database such as semantic semantic search and second second is we search on the keyword basis such as BM25 base. So, based on that, we not lose any suppose any misspell or scheme name base keyword based things, so we also get based on that.

Jayesh Shinde: And after that, we rerank it, whatever chunks we get, and those chunks we for reranking we use Cohere reranker, and also in last we check there any hallucination will be happen or not, we check their truth truth dataset, Ragas matrix we check there, and based on that, we pass that end result to the end customer. So, this is whole flow of that application.

Interviewer (Sahaana): So, how do you determine...

(Brief pause / crosstalk)

Jayesh Shinde: So, for that, hallucination basically we check the multiple ways, uh, such as we check the what kind of data we are added, those are the proper chunks or not. Suppose we are dealing with government documents, then uh, we add proper chunk size or not. And for verification uh, that data is hallucinate or not, so we use here Ragas as a matrix evaluation.

Jayesh Shinde: So, based on that, they provides as a context of user, so based on that, we check check it, how is quality, how is relevance of this with the particular source sources of the PDF or that. Also, we can check on prompts, uh, we, we revalidate prompts, on prompts on add, recheck the context or truth dataset, and for we also add uh, we also change the temperature. So, temperature we set to the lower down.

Jayesh Shinde: So, based on that, we get a proper result, uh, so model will be not hallucinated. And also we add there as human in-loop, otherwise uh, we add as another one agent those have those check the truth dataset or not.

Interviewer (Sahaana): Got it. Cool. So, implementation, uh, actually uh, we created some data sets, so such as test data set, based on that we check is test data set and also clients check it. Also uh, we check answer of quality, we verify it. Uh, some are we verified with humanly and some with test dataset, uh, we we check the scalability. How is our application is scalable based on the...

Interviewer (Sahaana): Oh, so yes, that part I understood. You explained to me, you generate...

Jayesh Shinde: and measure that. Okay. Uh, so basically uh, we check there is a query, uh, so, basically, uh, so whenever any user ask their query, uh, so we check, so we vectorize it and those those vector we check on the our vector DBs and uh, also we check that and for each query how is going, so for that, we use LangSmith, so based on that, we check their, which tool we called, and uh, so based on this way uh, we do. And also in last we get as one feedback, so based on that, uh, feedback as a thumb up or thumb down, so based on that, we analyze uh, user is uh, satisfied for this question or not.

Interviewer (Sahaana): Okay. So, uh, I guess...

Jayesh Shinde: So, basically, uh, whenever any user uh, thumbs down, so at that time uh, we add there as a some kind of pop-up. So, based on that pop-up they add their uh, answer. So, based on that, uh, we get feedback from user as entered, so we analyze that. So, where we losing the context or uh, some kind of any other issue, answer is not relevance, or so based on that, we check it and we optimize it.

Interviewer (Sahaana): Okay. Got it. Okay.

Jayesh Shinde: Okay. Uh, so uh, in my team, so I as a team lead, so basically all all the technical uh, challenge, all the technical decisions uh, I made with uh, by me and also I take care with my managers uh, those are the worked with uh, the uh, closed with client.

Jayesh Shinde: So, based on that, we check it with uh, so, so I already told we initially start with as a rag pipeline, we facing some kind of issue, then uh, we implemented LangChain, then after that we implemented LangGraph, so in that we added some agent. So, uh, so that's way uh, whenever we face some kind of issue after that, we improved our architecture and our pipeline. So, uh, so just now we uh, now using geode as a for decision making. So, this is uh, latest one as a come.

Jayesh Shinde: So, based on that, whenever we use as a geode, so basically they optimize our decision making uh, time. So, based on that, whenever we pass any context to the agent or LLM, they take too much uh, context or to they consume too much tokens. And also uh, use uh, as a cost of the that LLM call. So, here we are using geode, so this is uh, optimize our execution time also and token also. So, based on that, we improving our system day-to-day.

Interviewer (Sahaana): Got it. Got it. Cool. So, uh, another...

Jayesh Shinde: So, first of all, uh, we added there is a suppose we created some kind of agent. So, that agent uh, suppose one agent is get document from uh, as a vector database and some is verify it, suppose there is a conflict or uh, is will be happen, so at that time, we check with the latest policy latest date.

Jayesh Shinde: So, uh, any any document come with latest date, date or this is uh, so all documents are the authorized, but we check with latest date and who is uploaded that document. So, based on that, we validate it and based on that, we send result to the end customers.

Interviewer (Sahaana): Okay, so you basically just use the most latest document when this conflicting and then you.

Jayesh Shinde: Yeah, yeah, right, right, right.

Interviewer (Sahaana): Got it. Okay. Uh, once this went...

Jayesh Shinde: that time uh, we check the log, so uh, so for Give me an example of a couple of specifically and how you handle them.

Jayesh Shinde: Yeah, yeah, sure, sure, sure. Uh, so suppose uh, we added log, so uh, we check that log on the uh, Kubernetes cluster or pod basically, so that log may be some uh, API latency or uh, LLM failure. So, we check that one.

Interviewer (Sahaana): Sorry.

Jayesh Shinde: Don't just give me a process. Give me an example of an actual issue.

Jayesh Shinde: So, uh, in that process, uh, we uh, we already added as a dashboard, so in dashboard uh, in GCP dashboard, we added and also we added as a Grafana and Prometheus, so based on that, we uh, we get the as a alert trigger.

Jayesh Shinde: So, whenever any API are goes flow, so we check there as a alert, so which API are failing, so based on that, we analyze that API, in that API uh, what things we are using, suppose we are using LLM call or DB connection for uh, getting record, so we check there uh, why this is called.

Jayesh Shinde: So, we use here trace me log, based on that, we trace what kind of things will be happen in DB or that things uh, we check. And suppose that issue come on the GenAI part, so at that time, we uh, we integrated as LangSmith, so in LangSmith, we easily identify uh, how is uh, our query or context or tool goes to one by one or which agent.

Jayesh Shinde: So, based on that we we identify it and we check it that query easily.

Interviewer (Sahaana): Got it. Uh, can you tell me a...

Jayesh Shinde: uh, so basically uh, that issue will be come uh, because client required uh, each thing as a quickly, but uh, some uh, some kind of uh, whenever we dealing with uh, implementing some uh, features, so that takes time. So, so at that time, uh, we convey to the client or team manager.

Jayesh Shinde: So, this feature uh, is too much complicated. Uh, so for that, we required some uh, some amount of more time such as one more week, so based on that, in in that week uh, we easily develop that. Suppose we are doing uh, within a one week, so maybe uh, we consume with some kind of bugs or we not we tested that properly.

Jayesh Shinde: So, that's issue will be come. So, based on that, we convey for one more week so and we complete that in that particular time.

Interviewer (Sahaana): I don't understand. So, uh, you needed in I needed in three weeks. Your team is saying, I'm sorry, I needed in one week. Your team is saying in three weeks. So, what is how are you handling it?

Jayesh Shinde: Yeah, uh, so I uh, I told, suppose here, uh, client required in within a one week and uh, my team said, uh, this is uh, this required three weeks, so I take I told to the client.

Jayesh Shinde: So, that feature uh, for development, we require so much time and this is complicated feature, so that's why uh, we can extend uh, as a one week and uh, we uh, I also told with my team. So, that that feature can be covered up uh, within a two weeks, so based on that, we uh, we manage uh, timeline within a two weeks. So, not as a one week, not as a three weeks, so we uh, handle with on a two weeks, so based on that, uh, we did that.

Interviewer (Sahaana): And how are you bringing the development timelines down by a week on your end? Can you give me a specific example also about how you did it?

Jayesh Shinde: Yeah, uh, yeah.

Jayesh Shinde: we are reducing here one week, right? So, basically, uh, in that week, we are doing some testing or some implementation, otherwise uh, we can do that way, uh, we do this uh, as quickly as possible, we had so,

Jayesh Shinde: so based on that, we assign task and complete as day-to-day. So, based on that, uh, we validate it as a task progress and based on that, we complete within a two two weeks.

Interviewer (Sahaana): Okay. Cool. Okay. So, uh, let us imagine...

Jayesh Shinde: last word, uh, so,

Interviewer (Sahaana): So you have an application where 10,000 users are attempting to book one slot of the hundred available slots.

Jayesh Shinde: Mhm.

Interviewer (Sahaana): Okay?

Interviewer (Sahaana): And so, how would you design a backend to ensure that there's no overbooking?

Jayesh Shinde: Overbooking, yeah, okay. Uh, so first of all, uh, we deployed uh, so first of all, we architect that uh, system to that way, uh, we for that backend, we use FastAPI, uh, DB, uh, we use postgrade is that way. And for here, we have multiple users and we are doing with uh, simultaneously request as a concurrently huge request.

Jayesh Shinde: So, for that, uh, we use any queue uh, such as SQS or Pub/Sub uh, we use it. And for uh, here we are using Redis, so basically we are using Redis for uh, show the available slots and based on that uh, suppose uh, any user uh, any request hit, so based on that, we first of all check on the Redis and then uh,

Jayesh Shinde: any uh, miss on that, so after that, we only uh, check on DB, so uh, we did that way.

Jayesh Shinde: Uh, and for DB call uh, we add there uh, atomics such as uh, we do with begin and commit, so based on that uh, we did that one, uh, we handle multiple requests with SQS and uh, based on the SQS, so uh, we track this.

Interviewer (Sahaana): Okay. So, now let's extend this problem statement.

Jayesh Shinde: Okay. Okay. So, we are

Interviewer (Sahaana): Do you want me to repeat the problem?

Jayesh Shinde: Uh, no. Uh, so just time clipping. Give me one minute. Uh, we have system, so uh, data come.

Jayesh Shinde: Okay. Based on that, we need to do that way.

Jayesh Shinde: Uh, okay. So, uh, here uh, we can do that way, uh, we have limited slots and right, so uh, basically, we have limited capacity, so for that, uh, uh, actually, uh, we uh,

Jayesh Shinde: whenever we're using uh, Redis or some kind of things, so at that time, uh, we add there as a uh,

Jayesh Shinde: Boolean base structured, so based on that, they check the slots, uh, which slot is available and status of that slot. So, based on that, we check on uh, Redis or DB, so this slots is available and based on that, we do that.

Jayesh Shinde: And suppose uh, we need to appoint or uh, book uh, any cargo, so at that time, uh, first of all, we check that and uh, after that, after that, we uh, implement that logic.

Interviewer (Sahaana): Okay. So, let's say two trucks try to book the last available slots, right?

Jayesh Shinde: uh, first of all, uh, so whenever any truck uh, uh, doing the uh, request, so at that time, uh, we

Jayesh Shinde: we invoke as a trigger uh, with as a that request ID, that user ID and truck ID. Uh, we also stored with that one, and uh, based on that, we block that uh, block that position.

Jayesh Shinde: And so, based on that, suppose any other truck driver or uh, request for that position, so based on that, we already blocked that position based on the first of all we block on Redis or SQS, so uh,

Jayesh Shinde: uh, so based on that, uh, other user is not able to access that position, so we check that and also we do that way, uh, we add there as a some uh, timeout limit or that way.

Jayesh Shinde: Suppose in that time they are not booked, so that seat will be uh, that slot will be released and available for other truck driver is that way.

Interviewer (Sahaana): Got it. So, now let's see a truck arrives.

Jayesh Shinde: Okay.

Jayesh Shinde: So, uh, basically uh, any validation issue will be come, so at that time, we not book that and we release that uh, release that uh, position.

Interviewer (Sahaana): Mhm.

Interviewer (Sahaana): Sorry, I actually didn't understand. Could you explain that to me again?

Jayesh Shinde: Uh, so basically, uh, we check that uh, that uh, that truck position or registration is valid or not. Uh, so based on that, we check that time window uh, is valid or not, or suppose is not valid, then we reject it automatically based on that uh, some particular timeline.

Interviewer (Sahaana): Okay. So, let's say the gate loses internet connectivity.

Jayesh Shinde: Uh, so uh, so we uh, did that way, uh, we add there uh, as a some kind of time limit, so uh, suppose uh, we initiate the uh, booking, so uh, we add there is some time limit as a two or one or two minute and within a one minute uh, this payment will be done or uh, this process will be completed, then we uh, validate it, otherwise we revoke it.

Interviewer (Sahaana): Okay, got it. Cool. Just a couple of uh, wrap-up questions that I have. Uh, can you tell me a part of time

Jayesh Shinde: Uh, okay. Uh, so maybe uh, sometime uh, I will disagree. So, mostly uh, is that way they suggest some kind of technique we can implement by this way, but that technique uh, we follow so maybe in future we get some kind of issue or this is not feasible.

Jayesh Shinde: So, uh, that points will be become, so uh, so we overcome is that way. So, first of all, uh, we analyze one, that uh, we we show the uh, both use both cases on two scenario. So, so whenever whenever I use by this way, so we have that uh, that uh, difficulties and we have that issues and whenever I use this is second approach I I I suggested or my team suggested.

Jayesh Shinde: So, based on that, we overcome that issues and we solve as a properly. So, based on that, they analyze it easily and uh, I easily convey that. So, this is best way so we can do that way.

Interviewer (Sahaana): Got it. And uh,

Jayesh Shinde: Uh, basically, uh, I'm I'm looking as a better uh, learning growth and as a better opportunity. So, based on that, uh, I look on that proposition, so uh, I check on the new learning things, so based on that, uh, I applied that things on the day-to-day activity uh,

Interviewer (Sahaana): but why Carri specifically? Uh,

Jayesh Shinde: based on that, we see this is as a huge complex and uh, project, so based on that, I contribute that and uh,

Jayesh Shinde: improve that one.

Interviewer (Sahaana): Uh, okay. Got it. Uh, cool. Do you have any questions for me?

Jayesh Shinde: Mhm. No. Currently no.

Interviewer (Sahaana): Okay. All right. Uh, I think that's it from my end as well. I will have Saket be in touch. Uh, thank you so much for your time and yeah, we'll be in touch. Thank you.

Jayesh Shinde: Yeah, yeah, yeah. Thanks.

Interviewer (Sahaana): Take care.

Jayesh Shinde: Yeah.