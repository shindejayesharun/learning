**Transcript of bandicam 2026-09-03 10-59-03-654-l1-expleogroup.mp3**

**Coordinator:** Sorry Jayesh. Much for joining the call in a short duration. He was having a power cut issue that's was the reason he was not able to reply on my calls. No worries, he will join us now. Hi Sashir. Good morning.

**Sashir:** Good morning.

**Coordinator:** So Sashir you may continue with the interview, Jayesh all the best.

**Jayesh:** Thank you.

**Sashir:** Hi Jayesh. Can you please start by introducing yourself?

**Jayesh:** Yeah, sure. So my name is Jayesh Shinde, I am currently working as Valiance Solution. So I have near about 8 year of experience. So in that I started my career as a Android developer. So I worked near about there 1.5 year. Then I moved to the Python. So now I am currently working as a Python lead. So in that current organization, I have 4.5 year experience and overall in Python 6 to 7 year. So in Python we mostly use Django, Flask, FastAPI base applications with microservices and some are monolithic based some based on the client. We worked with CI/CD pipeline on AWS, on GCP also. And also we have messaging queues also experience such as PubSub, SQS that way and for database part we use MySQL, Postgres and for recently one GenAI project we use vector database such as Milvus. And I have a team lead experience those are near about two and a half year. So handling team member are 10 to 12 members.

**Sashir:** Okay. So you have worked with Android development in the beginning of your career and now for about 5 7 years you have worked with Python backend development and other things, right?

**Jayesh:** Yes, yes.

**Sashir:** Do you have experience with CI/CD? Can you talk about your experience in cloud? Like which cloud services have you worked on? What is your exposure to cloud services?

**Jayesh:** Yeah, sure. So we mostly use GCP and sometime based on the client requirement we use AWS. So in cloud we use in GCP Cloud Run, App Build, App Engine, VMs, Kubernetes. That services we use mostly. And for the AWS we use Lambda, API Gateway, EC2 instances, Kubernetes, S3 buckets, that services we are used.

**Sashir:** Okay. So you have worked with EC2. So you have worked with ECS as well?

**Jayesh:** ECS? No.

**Sashir:** Okay. So can you please tell me like what Docker and containers are and what problem they solve and what Kubernetes is and what problem it solves?

**Jayesh:** Yeah, okay. So first of all we see the Docker. So Docker is basically we run our single single unit of code those run also on container in Docker. So in Docker we use as a slim image and we deployed on anything. So this is easy way to deploy our code best way using containerization. And so there is a limitation suppose we are using in microservices many containers and communication between each container to other and so that's why here is so complicated. So here is Kubernetes comes. So Kubernetes have a so they handle containers and in between communication of each container and other things.

**Sashir:** Okay. And what problem does Kubernetes solve?

**Jayesh:** Yeah, yeah. So basically Kubernetes solve, so suppose we have many containers or many pods, so they run they communicate each other and they scale based on the requirement such as any load come or any we define as a predefined set scale. So based on that they scale up, scale down.

**Sashir:** Okay. So you have worked on GKE, right? So you created the cluster from scratch or was it already there and you were maintaining it?

**Jayesh:** Yeah, so some we created from scratch and some there for created by clients or that way.

**Sashir:** Okay. So you have worked with Prometheus and Grafana as well, right? So can you tell me like what Prometheus and Grafana is and how you have used it?

**Jayesh:** Yeah. So for Prometheus and Grafana are the tool for the monitoring and logging purpose. So whenever we create our pod or any service, at that time we add there as a Prometheus library or we add in in a so that way. So we add for that particular service and based on that we check the check the dashboard on, we check the logs, so based on that we can create our custom log based on the multiple scenarios.

**Sashir:** Okay. And like what is the role of Prometheus and what is the role of Grafana? Like how do they work together?

**Jayesh:** Yeah. So there is two way. So Prometheus and Grafana. So in Prometheus only collect the logs and Grafana on we show as a UI basis way. So there is a based on the UI those log we get we show on dashboard way.

**Sashir:** How does Prometheus collect the logs? Like how is it able to fetch the data from different services? How do we configure it?

**Jayesh:** Yeah. So for suppose we want to connect our Prometheus to our service, so we define so first of all we export the export we our port which which port we want to export and those port we add into the Prometheus. So there is option in Prometheus add as a services. So we add there, we create as a project, we add as a service. So there is a service name, we enter as a service name, we add as a service path and port. So based on that that port we get the values and as a log.

**Sashir:** Okay. Can you tell me like what microservices are and how it is different from a monolith? And also if you were given an application to build from scratch and you were like it is totally new application, let's say some web application, and you are leading the team, and they say that it is like we already have found the product market fit, so we are going to have 50,000 users from the start which is given. They actually they have already signed up. And now you have to use Python backend because you want to use some libraries in AI which are only available in Python. That's why we have to use Python only in the start at least. So what would you choose? Microservices or monolith? And on what basis like how would you do the trade-offs? What kind of library would you use? Would you use FastAPI or Django? And why? Can you please tell me like it is an open ended question.

**Jayesh:** Yeah, okay. So here is we have 50,000 questions you already said as a login. So here we can do as a separate separate each service for each part. So we here we select as a microservices base. So why? So whenever we select microservices so it scale as a massive. So when we goes to the monolithic so it is as a small scale and suppose one service is goes down the our whole application will scratch. So so we select as a microservices. So here is that way suppose any one service will be down our other applications or other services will up. So we select as a microservices. Now select the which framework, okay? So here for framework we select as a FastAPI. So why we select as a FastAPI because we select as a Django and Flask. So Django provides built in so many complicated things and suppose and whenever we develop any microservices, so we not required that things such as admin panel or ORM and so so many complicated things. So we select as a FastAPI and FastAPI provides us to or so many beneficial such as they run on asynchronous way, our API run by default run on asynchronous way, they provide API documentation using Swagger and that that way. And they provide inbuilt API validation. So so there we use Pydantic for that way. So so this is much beneficial. So we select as FastAPI. Now we move to the which service or which cloud service we use. So here here we use Lambda or Lambda for the small microservices architecture way and we don't required to handle any cloud related things only handled by GCP cloud provider. At that time we use Lambda or PubSub. Sorry, Lambda or Cloud Run on GCP. And suppose we want to handle each thing on our end so at that time we use Kubernetes. So we deployed each thing each microservice on Kubernetes pod and so there is a scale horizontally and this is vast. And for the communication each service to the other service. So here we use PubSub or SQS. So based on that they services communicate asynchronously. So there is no lag will become. So any service suppose any service will be goes down at that time those SQS or PubSub handle properly. And suppose we are connecting with any third party services at that time we use circuit breaker. So suppose any service will down, we wait for the two minute or one minute then we check for this service is up or not, then we check our open. So and last one for log we use Kafka or any streaming platform. So we store logs on there. And for dashboard we use Prometheus or Grafana. So this way that's why we developed our whole things.

**Sashir:** Okay. But only for 50,000 users if we 50,000 users if we add Kubernetes and all these things, wouldn't it be an overkill like to start with because it the provisioning that you suggested will take a long time and many resources to set it up right because it is a very complicated architecture.

**Jayesh:** That's why I suggest here two options, right? So we select as a Kubernetes or or we select as a Lambda or Cloud Run. So we have two options. Suppose we select as a Cloud Run or Lambda. So based on that we have in low duration we achieve all things.

**Sashir:** Okay, okay. Got it. So in in distributed computing there is a concept of of CAP theorem. Are you aware of CAP theorem?

**Jayesh:** Sorry?

**Sashir:** In distributed systems, there is the concept of CAP theorem. Are you aware of CAP theorem? CAP CAP CAP theorem.

**Jayesh:** CAP theorem? No.

**Sashir:** Okay, okay. No problem. That is fine. So when you have used databases, so you have used lots of databases as well. So you have used PostgreSQL, MySQL, MongoDB, you have used all sorts of ORMs as well. So you must have used SQL directly without ORMs as well, right? Writing queries?

**Jayesh:** Yeah, right. Yes.

**Sashir:** Okay. So in when we use ORMs, there is the concept of N+1 query problem. Are you aware of that?

**Jayesh:** Yeah, yes, yes, yes.

**Sashir:** Okay. What is your like you have written lot of technologies in AI ML data as well. So LangChain, LlamaIndex, so have you worked with traditional ML as well or have you used AI only after the LLMs emerged?

**Jayesh:** Yeah. So only LLM will become. At that time we receive one project up a government of Andhra Pradesh. So they need to develop as a chatbot based on the simple RAG. So at that time we developed on simple RAG and after that we improved that. So we used at that time LangChain. So based on that we developed that chatbot system. So at that time we used for DB, we used Milvus DB and we store all these things on that and we developed that.

**Sashir:** Okay. Can you please tell me like what asynchronous programming is and how is it different from multithreading and multiprocessing in Python?

**Jayesh:** Yeah, sure. So basically whenever we do as a asynchronous programming, so there is a suppose we are doing async async IO or any other things, so they work as a event based or event loop based. So whenever we write any query or write any task such as run as a task or we do that, so they run as a in background as a loop and they have a shared memory and threads sorry, async IO has a own memory and threads have a shared memory. And threads we do for the lightweight processes such as we we use for sending mail or that way. And async IO we do for API calling or any high level things, DB connection or those work are asynchronous way. And for the multiprocessing we use for the high end CPU or memory uses. At that time we use multiprocessing.

**Sashir:** Okay. Can you please share your screen? We'll just do one simple programming exercise. ... Is my screen visible? Yes, it is. You can select any Python IDE of your choice. Can you please write a decorator? What can you please explain me what decorator is and write any decorator code of your choice?

**Jayesh:** Yeah, okay. So whenever we write in Python decorator... so suppose okay any code okay.

**Sashir:** What is what is this application that is open in the bottom? The red color one besides Chrome?

**Jayesh:** Which one? The red color one besides Chrome? Okay, that's one recording. I recording this audio for my reference for further.

**Sashir:** Okay. That is not a problem, but I think you should ask this to the interviewer before doing this. That's not a problem for today but just for your like...

**Jayesh:** Okay, sorry.

**Sashir:** Can you please explain me like what closure is and then write the concept of closure? Python.

**Jayesh:** Sorry?

**Sashir:** Can you please write the concept of... Can you please write the concept of closure for me and tell me like what closures are in?

**Jayesh:** Yeah, okay. Hello, are you there? Yeah, yes.

**Sashir:** Yeah, yeah. Can you please explain me like what closure is and then write the concept of closure? Python.

**Jayesh:** [Silence]

**Sashir:** Okay, so I think we are already past our time. So do you have any question for me?

**Jayesh:** No.

**Sashir:** Okay, thank you.