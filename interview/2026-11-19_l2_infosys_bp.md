# Interview Transcript: Infosys L2 Technical Round - BP

- **Candidate:** Jayesh Shinde
- **Role:** Python Backend / GenAI Lead
- **Client / Account:** Infosys - BP
- **Round:** L2 Technical (Coding, System Design, Cloud Architecture & DevOps)
- **Date:** 2026-11-19

---

### Part 1: Introduction & Candidate Background

**Interviewer:** Hello. Hello. Hello. Jayesh, can you hear me?

**Jayesh:** Yeah, yeah.

**Interviewer:** This is it good? Uh, is the voice coming good?

**Jayesh:** Yeah, okay.

**Interviewer:** Yeah. Jayesh, uh, so I'll—I'm good for today and, uh, we can get started. I don't think so anybody—we are expecting anyone else to join in. Uh, so we can get started with the interview. So Jayesh, before we go ahead and get started, like, if you can give me a brief—for like, just two or three minutes about yourself.

**Jayesh:** Um, yeah, sure. So my name is Jayesh Shinde. So I have nearly about eight-year industry experience. So in that eight year, I mostly—sorry—so in that eight year, I mostly worked on Python side. So in Python, I worked on FastAPI, Flask-based applications, Django-based, uh, applications. So in that, we developed with microservices and some monolithic Django applications also. And for microservices architecture, we used there, uh, RabbitMQ for communication and all those kind of things for scaling purpose.

For deployment purpose, we used Kubernetes cluster and also we used Lambda, API Gateway, and in GCP, we used, uh, Kubernetes and Cloud Run, uh, Cloud Functions. And based on that, for DB part, we mostly used MySQL and Postgres, and in Gen AI project, we used, uh, Milvus DB as a vector database.

I have also Gen AI experience. So in that Gen AI, uh, we, uh, we developed us some kind of applications for AP government. So in that, we used the RAG pipeline from end to end—sorry. So RAG pipeline from end to end, then, uh, we used there LangChain and LangGraph orchestration. We created there multiple agents. Based on that, we created there graph. Those are orchestrated by supervisor, uh, level.

And also I have team lead experience, those are nearly about two years. I handled there seven to eight team members. Those are Python backend developers.

---

### Part 2: Coding Round – Flight Route Optimization

**Interviewer:** Understood. Uh, looks good. And, uh, uh, so, uh, Jayesh, uh, the flow of the interview is like there is a coding round at the start and then there would be two subsequent rounds on this—the same itself. Yeah. So we'll keep it, uh, concise. And I'll share the link, CoderPad. Have you used CoderPad, uh, previously?

**Jayesh:** Um, um, no, CoderPad not really.

**Interviewer:** Okay. Like if you have used LeetCode or those kind of things, yeah, this should be straightforward. So, uh, you can log in to this link and then you can—you can log in to this link and then you can just sign up. You don't have to like put any emails or all those things. You can just log in with your anything.

**Jayesh:** Yeah, okay. I opened that link. CoderPad. They are requesting name and email ID.

**Interviewer:** Yeah. You can use, uh, yes.

**Jayesh:** Yeah, okay. I did that, but I am unable to share my screen. Only meeting organizer can present.

**Interviewer:** All right. Let me, uh, change the config. Are you able to now?

**Jayesh:** Yeah, yeah.

**Interviewer:** Um, yeah, you can share the screen, right?

**Jayesh:** Yeah, I can. Yeah.

**Interviewer:** Okay. So, uh, just, uh, I'll give you an—I'll give you first a rundown of this terminal, uh, because you haven't used it in the past. So if you see I'm on this terminal, and like let's say if I do `print("Hello")`, and let's comment out these things for now. And then like if I'll just execute it and, uh, if I just run it, and then in the terminal it would, uh, say on the execution of it. So this is your editor and this is your terminal and you can execute as many—as number of times that you want. There is no limit on that one. So it's—feel free to execute it.

Now from, uh, from the context of question, I'll first give a rundown of that, uh, what's this coding question is all about. So, uh, this is, uh, let's say you are, uh, tasked with designing a chatbot. This is not really a chatbot. This is more of a, uh, flight route question where you are finding routes between two airports and sorting those based on, uh, based on the price that is there. So if you see this flights list, so you have an origination and destination and you have a price attached to it, right? So if you see this LHR to JFK, if you are asked, uh, show routes between LHR to JFK, then you just need to return that LHR to JFK with a price as 500. If there are multiple routes that's available, you need to print all those multiple routes in the order, uh, in the—in the ascending order. So that's the thing.

So if you scroll right on that flight data context, you would see that whole question. So what we need is we need, uh, a `show_routes` method which prints all the valid routes between two destinations. For starter, you can just focus on the direct routes. You don't have to worry about indirect routes. For example, the flights between LHR and SYD, you can take a direct flight between LHR to SYD which is like, uh, 1,000, uh, and like 700 and 1,000, but you can also take an indirect, uh, flight which—there is a layover in DXB, right? But for starter, you can just focus on the LHR to SYD, uh, process as like LHR as the origination and SYD is the destination without any layover. Ideally you would get two, uh, in the list if you see there are two prices, 700 and 1,000. What you need to print is 700 first and 1,000 later. So it needs to the—it needs to be ordered in ascending order based on price.

And, uh, if you just see, uh, the line number 13 and 14, uh, so when you are printing that object, uh, printing `ds`, it should return, uh, how many flights are there, how many flights are there. So if you scroll right and see the outputs in the instruction section—when the `print(ds)` is there, the flight data five flights are loaded because the list contains five flights—or the five routes. So it needs to print out that one in that format. Also the printing of that routes when you call the `show_routes`, it needs to print in that, uh, expected format as well. So it needs to follow that, uh, price then the origination and the destination.

**Jayesh:** Okay, okay. Right. So what is—yeah, we have flight list. So in that list, we have, uh, in key-value format origin, destination, price. Okay, and this is list and based on that, uh, we get first flight data. In that flight data, we need to load and in, uh, `show_routes` function, we need to show a route from—from destination, uh, from origin to destination, right? With, uh, ascending order. Right. Okay, okay.

So first of all, I need to write, uh, class. Should I write `FlightData` class? Class. And data—that flight data initiated five flights loaded. Okay.

Then and here we pass this, uh, flights. Here we loaded flights and here we have to show—okay, so I might create other functions. `show_routes`—`show_routes` required the same—okay, origin and destination.

Okay, so okay. Um, now—suppose I need to—like not empty. So I need to show that details. Okay.

For that I can use string or I can use here—as a string. And so—and—I also need to return—okay. Current class list is not accessible.

**Interviewer:** Jayesh, what's the use of, uh, `__str__` method?

**Jayesh:** Uh, okay. So, uh, here we are, uh, printing directly `ds` object, right? So `ds` object are here we using as a, uh, string, uh, so we—so that's why, uh, I am using here string. So based on that, that object, uh, flight object we convert into, uh, string and string format value whenever we got those we return here.

**Interviewer:** Okay. And do you—are you aware of any other, uh, such methods that also replicates the same thing?

**Jayesh:** Um, yeah, uh, so there is, uh, `__init__` method, uh, for initialization, string, length, uh, add, uh, and there is a remove, `len`. So there is so many methods.

Okay. `flights.len` is not in that—in that—okay.

Okay, first of all, I should complete the flights—flight data loading. We can also, uh, do here also, but it's not, uh, proper in initialization. Okay, now I need to calculate origin and destination.

So first we sort destination directly. Okay.

Okay, so first of all, I need to add—okay. Um, that of—which means—flight data origin is equal to—is equal to origin. Okay. That of origin is equal to origin. And—and also required—okay.

Okay. Um, one route. So I want to—so that one—let's see first—second, third, fourth. That is a from and that—two, three, four. That is from—two, three, four. Okay.

So destination—okay. Destination—first and second. Okay, that to work. Now I need to sort it.

And routes are—okay. Sort—sort contain key and reverse. Okay. So we want sort—oh, we want sort from price, right? Based on price. Yeah. Okay.

Um, key is equal to and reverse. Okay. Key is equal to—um, which one of that you need to return? Okay. Um—now so we should do—yeah. This will work properly. To not—uh, and what is second scenario? Uh, so this is direct one, right? And, uh, other one is, uh—

**Interviewer:** Other one is indirect. So if you scroll up—uh-huh—to the flights, uh—so if you see that you are—you can go London to Sydney, LHR to SYD, uh, through a DXB as well. So you can go to LHR to DXB—uh-huh—which is 300, and DXB to SYD is 600. So when you have an indirect route, you show that indirect route as LHR to DXB and then to SYD, and your price becomes 900, right? Like 300 plus 600. So in that case, whenever you are including indirect route—uh-huh—the, uh, it should come up as like, uh, in the ascending order itself, but now it should, uh, represent three routes.

**Jayesh:** Three routes. Yeah, right. First one, second and third in that way. Okay. I got it. So I will come into—all that one—how it will work for that. Should I close that? Okay. Okay. Okay. Okay. We already mentioned. Okay. Right.

**Interviewer:** So this is still the direct route. So how do you—how do—how would you approach the indirect route?

**Jayesh:** Um, yeah, for indirect route, uh, I need to—um, I need to check, uh, initial origin and based on that, uh, I need to check the destination, uh, those are belong to the, uh, end, those are the start or the origin. And based on that, we need to combine up those both routes.

Let's check here how we can do that. So one—

**Interviewer:** Okay. Before going to that one, Jayesh, let's say if there are, uh, if you see that instruction again, uh, there are no flights that's found, right? Now, uh, if you see that, uh—

**Jayesh:** Uh, how we can see instruction? Actually I closed that.

**Interviewer:** Uh, yeah. On the right, there are instructions. So when you print as `show_routes SYD to LHR`, right? Uh-huh. It should show that no routes are present because there are no direct flights between LHR to SYD. So, uh, sorry, SYD to LHR. So how do you handle that one?

**Jayesh:** Yeah, uh, for that scenario, uh, suppose, uh, that list will be, uh, route are empty. So at that time, uh, we return, uh, no routes found.

**Interviewer:** Can you—can you do that one also like, uh, can you print the statements according to how it's there in the outputs?

**Jayesh:** Yeah, sure, sure. So here we check and here we check—if routes contains any value—or if route contains not any value, then we will print or return—so for that, I need to check—second route. And yeah, this will be—no routes found.

Now only thing, uh, for nested things. So nested things, uh, we can do that way, approach I'll say first—this—yeah, sorry.

**Interviewer:** This—uh-huh—okay, continue, sorry.

**Jayesh:** So for—sorry.

**Interviewer:** Done, please continue.

**Jayesh:** Yeah. So first, uh, so for that, uh, we need to check, uh, current origin and based on that current origin, uh, we need to check, uh, which destination we—we need to go. And suppose that destination, uh, is not exist. So and suppose, uh, and based on that, uh, any, uh, any flight, uh, from—based on that, those are the from start, uh, start from that location and those are end at the our origin destination. So we can pick up that—that two or two or many, uh, routes.

---

### Part 3: System Design – Customer-Facing Airline Chatbot (NFRs & Latency Diagnostics)

**Interviewer:** Jayesh, I think like we can pause the coding interview here. We'll move to a system design, uh, set. I'll—you can—I'll open up an editor for you. Sure. So you see this one?

**Jayesh:** Um, yeah, right.

**Interviewer:** Yeah, okay. Uh, let me add the details there with me. Uh-huh.

So now think about like we have a customer-facing chatbot, right? So—uh-huh—in your previous, you were answering queries about that chatbot, like how chatbot would find those details. Now that chatbot, see you think that, uh, it has data sources for airlines, a SQL database like airports, flights, operation notices, weather, uh, flight status, everything, right? And, uh—also it has flight—and disruption APIs like, uh, a database is backed over API, and then you have passenger carrier policy documents which is—which are PDFs.

What do you imagine, uh, are non-functional requirements for this type of chatbot?

**Jayesh:** Okay. So customer-facing chatbot in that airline, for that data sources, SQL airport—in that airport, okay—weather—and it's also—like to DB, that's for, uh, okay.

Uh, so, uh, in that, uh, basically we need to check, uh, those are the non-functional requirement for that, right? So this is customer-facing. So basically, uh, customer-facing on, uh, we need to check, uh, uh, basically, uh, we need to check the performance of our API and how, uh, how is our chatbot working properly, uh, and is scalable or not. We check, uh, suppose they ask any, uh, flight or any, uh, information, weather or, uh, ticket. So this—this information is, uh, accurately providing or not. Uh, so this information is, uh, basically, uh, we have available or suppose that you know information is not available, and based on that how we can, uh, uh, handle that scenario. Uh, we need to check that things mostly.

Um, and also we need to check, so here we connect with, uh, DB, right? So, uh, so we need to check, uh, uh, um, we need to check, uh, this is customer-facing, right? So, uh, so we need to check, uh, that flight, uh, that flight status, uh, API or whatever, uh, function they return. So in that return, they only use, uh, GET query or, uh, some kind of, uh, read-only, uh, requests. So, uh, so based on that, we need to check, uh, the DB things and, uh, that DB will be—um—we used a with, uh, connection pool or we maintain our connection pools and based on that we consume that in a particular connection pool. So based on that, no more, uh, and DB call will be goes and, uh, we must check for DB, uh, there we added, uh, indexing or pagination that to—we need to check we added or not.

Um, and this is our customer-facing, so this is, uh, end API, right? So in API, we need to check, uh, how we can and—handle, uh, um, exception handling or timeout issues, those things we need to check how we can handle in, uh, chatbot. Suppose any, uh, customer ask any question and that, uh, in, uh, five minute ago, and suppose they ask after one hour, so at that time that—that session will be vanished or not. So in that time, uh, we need to store, uh, this current session. Suppose customer is not active, uh, uh, um, more than, uh, five minute or, uh, over, uh, time, so based on that those session or current session context we need to store on persistent, uh, disk such as Postgres or any other DB. And based on that, suppose those user, uh, reconsume or start again, uh, that chat, so we need to get previous context. Um, and—okay—for DB—

**Interviewer:** So Jayesh, now—uh-huh—now let's say you are while you are on the project and you are asked that, uh, the chatbot response is slow, right? Okay. What would be your diagnostics paths? How would you approach that, uh, query that your chatbot response is slow? How would you diagnose these things?

**Jayesh:** Yeah, uh, so basically chatbot, uh, response is slow, uh, there is so many reasons.

So first of all, uh, we need to check, uh, we added there logs or not. Suppose, uh, we added logger and, uh, which platform we added logger such as, uh, mostly, uh, we use, uh, in GCP, uh, Cloud Logger, uh, sometime we use, uh, Grafana or Pro—Prometheus. So based on that, we check there, uh, so in Grafana, they—uh—they see the, uh, which, uh, API or which service consuming, uh, too much, uh, too much user load and, uh, so based on that, we, uh, we check there.

And suppose, uh, so here is particular a—single API, right? Chatbot API. So we, uh, so we, we know, uh, that API we written on which microservice. So, uh, so we easily check that microservice, uh, in that microservice, that API consume, uh, too much time on, uh, suppose in DB call or, uh, they, uh, take too much time on LLM side or, uh, any other things. So based on that, we check it. Suppose they, uh, take too much time on DB call, so we consume, uh, so we optimize our, uh, queries, we add our indexing and, uh, uh, other things we, uh, we check there.

And suppose, uh, those, uh, issue will be, uh, caused, uh, by the our, uh, deployment side such as, uh, CPU or memory will be high. So at that time, we, uh, we add their ratio or suppose, uh, we previously added, uh, CPU, uh, percentage, uh, is, uh, nearly about 80% or 90%, at that time we scale up. Uh, so, uh, so we reduce that one or we add some memory. So we add here, uh, scaling of the, uh, uh, pods. So we check there.

And basically for, uh, we check the logs and for logs, uh, we, uh, we, we also check on, uh, suppose, uh, uh, if it's long we check DB, uh, and suppose, uh, there will be, uh—

---

### Part 4: Cloud Infrastructure & Architecture Stack

**Interviewer:** What do you—uh-huh—sorry. So like let's say chatbot is a UI and your backend is deployed as, uh, uh, which, uh, cloud environment you have worked is Azure or AWS?

**Jayesh:** Um, uh, actually we use GCP, uh, mostly, but some, uh, sometime we also use, uh, AWS also.

**Interviewer:** So like you don't have any exposure to Azure?

**Jayesh:** Um, um, no. Uh, I mostly worked, uh, AWS and GCP.

**Interviewer:** Okay. Uh, I assume like, uh, in AWS like the backend is deployed in a function app and front end is deployed on a Kubernetes service—uh-huh—and, uh, what network layer any part in your—

**Jayesh:** Okay, uh, for network part, uh, so suppose, uh, we added, uh, so there may be net—network latency. Suppose, uh, we added, uh, multiple microservices, right? So that microservice will be communicated with other microservice. So based on that, uh, so we, we need to use, uh, mostly internal, uh, net—network traffic of Kubernetes, uh, so there is Kubernetes DNS service. So based on that, this is easy and quick.

And suppose, uh, we want to use as a scalable and, uh, uh, things. So, so at that time, uh, we use, uh, EKS. So based on that, whenever request will be come, so they accept it and they process it.

**Interviewer:** Uh-huh. Uh, let's say you are tasked to design this whole thing, right? Uh-huh. What are the tools, uh, that you would choose to host all of these, right? And, uh, uh—so yeah, how would you like what would be the tool of choices that you would use for the, uh, different components here?

**Jayesh:** Okay, this is customer-facing chatbot for airline, right? And in that we required flight data, airport, flight, uh, weather, if they consume passenger detail. Okay.

So, uh, basically, um, we choose for front end, uh, uh, so, uh, they want as a quick and demo purpose, so at that time, uh, we use any, uh, any service such as those are directly provide such as, uh, we use Gemini Enterprise or, uh, AWS Bedrock. So this is, uh, easy way. So based on that, uh, we directly add there our documents and we directly consume our data sources and we directly use it, okay?

And suppose we want to develop from scratch, so at that time, uh, we need to, uh, select our DB. Uh, so for your, uh, LLM part, uh, we need to select, uh, enterprise-level DB such as we—we need to select vector DB as a Milvus one. Uh, so and for front end, uh, uh, we need to select as a React or any—any other things. Uh, for back end, uh, we need to select, uh, uh, FastAPIs, uh, with microservices layer and, uh, for deployment, uh, we need to select as a Kubernetes cluster.

And, uh, in AI orchestration or, uh, AI things, uh, we need to select as a LangGraph or LangChain combination. And, uh, LLM provider we can use, uh, any LLM provider. So based on our requirement, so here we use, uh, Gemini is sufficient for that things, uh, so we not required any other, uh, LLM, uh, so they, uh, they can call easily, uh, things.

Uh, also, uh, we can here alternatively choose, uh, we not required, uh, LangChain and LangGraph also. So, uh, Google, uh, ADK, uh, those—so, uh, provide same things. Uh, so we can check here the things. So, uh, so whenever we choose LangChain and LangGraph, so in that they not provide some things as a inbuilt and, uh, such as, uh, matrix and, uh, logging, uh, evaluation things. They are not provide inbuilt, but, uh, whenever we go with, uh, go with, uh, Google ADK, so they provide, uh, evaluation, matrix and so other things, agent communication inbuilt they provide, uh, with orchestration. So based on that, uh, our requirement we choose, uh, LangChain, LangGraph or ADK—um—sorry—Agent Development Kit, uh—um, yeah, yes, uh.

And, uh, this is flow will be, uh, look like that way, uh, end customer hit our, uh, uh, our, uh, mobile application or, uh, web application, those are the chatbot. So in that, uh, API will be, uh, go—come to our, uh, cloud, so we, we choose any cloud AWS or GCP or Azure, right? Based on that, uh, we selected here Kubernetes as a backend, right? So, uh, we added there, uh, load balancer and we, uh, so we added there, uh, um, API gateway, uh, uh, we need not, uh, okay. For that we need not require the API gateway. So we added, uh, ingress. So based on that, that request come to our particular, uh, Kubernetes cluster and based on that we send via API server to the our par—particular pod, uh, and that pod, uh, process it and that pod suppose required any other, uh, pod, those we deployed on Milvus DB or in is—in service, so they communicate internally or via EKS or any kind of things they communicate and process it and, uh, return the response.

---

### Part 5: Authentication & Security Flow

**Interviewer:** Uh-huh. How would you design your authentication for this, uh, chatbot, right? So you have a user-facing application—uh-huh—then you have these backends. Let's say if user is asking queries that, uh, find me my boarding pass, right? Like, give me the details of my boarding pass. How the authentication would work through end to end?

**Jayesh:** Um, yeah, uh, so for that, uh, here chatbot, uh, authentication, uh, we can do there is so many way. Uh, we can do, uh, single sign-on, uh, so initially whenever a user will be come, uh, on our, uh, chatbot page, so we add, uh, add there option, uh, you sign in with OAuth or single sign-on. So based on that we, uh, we add there multiple providers such as Google, Facebook or a—any other things. So based on that they, uh, they identify it. Based on that, otherwise we can, uh, we can directly, uh, get users data or we can directly sign up, uh, we can, uh, create sign-up API and based on that, uh, we, uh, register user, uh, on our things.

Uh, otherwise we can also do that way, um, whenever, uh, new user will—will be come, so at that time we ask, uh, via in chatbot also. In chatbot also we ask, uh, some basic details such as, uh, please enter your, uh, first name, please enter your mobile number and whenever they put it, uh, we ask, uh, for OTP and whenever we—whenever they put it, uh, OTP then we automatically register that user as a this name and this mobile number. So they need to—they need to don't call any, uh, login page or sign-up page. So we directly do that way.

Or in background, uh, we, uh, we use identity provider so we can use this—there is so many identity providers, uh, otherwise, uh, in AWS, uh, suppose we use, um, uh, Lambda and these API gateway things, so at that time we use Cognito, uh, Cognito, yeah, this Cognito.

And for, uh, authentication, uh, user identification, uh, we create, uh, some kind of, uh, unique token generation. So, uh, so for that token generation we create two tokens mostly, uh, OAuth tokens. One is access token and one is refresh token. Access token, uh, is, uh, is valid for, uh, short duration and refresh token, uh, valid for long duration. Based on that, uh, some—suppose some access token will be expire in short duration, we can new create, uh, access token based on that refresh token and those, uh, we need to add, uh, uh, send in the header. So based on that we identify, uh, as a unique user.

Um, and, uh, suppose any request will be come, so, uh, we, we match that, uh, JWT token and based on that we identify that—that user is who user and this is valid or not. Based on that, uh, that user token ID we—we identify user and we check their user ID and their boarding pass and all other things.

---

### Part 6: CI/CD & Terraform Infrastructure as Code

**Interviewer:** Okay. And, uh, so in your—in your experience, what's the CI/CD tool that you have used, Jayesh?

**Jayesh:** Um, yeah, uh, so, uh, in my, uh, experience, uh, so, uh, we use, uh, so many CI/CD tools such as, uh, actually, uh, I use, uh, GitHub Action and, uh, Bitbucket, uh, CI/CD.

So, uh, in GCP, uh, we are used, uh, Bitbucket CI/CD. So in that, uh, we need to create, uh, we have first repo, then, uh, we need to create, uh, two, uh, two keys, uh, okay, uh, in repo, uh, one is, uh, right and one is for read. Those two, uh, keys we need to add into the, uh, GCP host, we need to create there, uh, we new, uh, we need to create there new repo host and, uh, whenever we add there repo host, we need to add there repos, uh, repos, uh, URL and based on that, uh, we, uh, add there, uh, repo to our GCP and whenever we added, we add there multiple, uh, branches or we add there triggers. So based on that, which branch we need to create as a trigger, so we add there and, uh, we, uh, we use that, uh, directly.

Other one, uh, so, so for that, uh, we, uh, we required, uh, cloudbuild.yml file, uh, that in our code. So based on that, uh, we use it, we add there some configurations such as in Artifact, uh, uh, registry, uh, which is—which is image registry, uh, our Docker image we put on there. So based on that, they automatically pull it and, uh, we set there how is our minimum, uh, uh, minimum, uh, count of that one. So based on that, we use it.

And also, uh, we, we also use Kubernetes things. So at that time, uh, we required, uh, some, uh, some things. So, uh, so we directly use, uh, Kubernetes things or otherwise we direct—we use, uh, using via Terraform, okay? So for that, uh, uh, we required deployment.yml file, we required service, uh,

**Interviewer:** Jayesh—yeah—uh, on, you mentioned about Terraform, right? Did you—have you deployed anything from Terraform? Have you created infrastructures from Terraform?

**Jayesh:** Um, yeah, yes.

**Interviewer:** Okay. So how would you lay out your Terraform, uh, project structure? What are the different components used in that one?

**Jayesh:** Um, yeah, okay. Uh, so basically, uh, in Terraform, uh, uh, there is folder structure is that way.

Uh, we, we create, uh, folder, uh, such as, uh, Terraform in that we required modules such as, uh, we have multiple modules such as, uh, um, we say, uh, VPC or, uh, um, GKE or, uh, any other, uh, uh, environment we—a—modules we add there.

And whenever we add there modules, we add there as a environment such as, uh, suppose, uh, we have a two or three environments such as a dev, stage or prod and based on that, uh, that three environments we add there, their variables and based on that variables, they create, uh, uh, they change on particular things on based on that, uh, variable things.

---

### Part 7: Wrap-up & Closing

**Interviewer:** Uh-huh. Uh, Jayesh, I think I'm all good, uh, with the interview. Do you have any final queries for me?

**Jayesh:** Um, no, currently no.

**Interviewer:** All good. All the best, Jayesh, and, uh, I will hear back from the—I think the recruiting manager.

**Jayesh:** Yeah.

**Interviewer:** Thank you so much.
