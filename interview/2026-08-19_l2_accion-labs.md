Here is the transcript from the provided audio file.

---

**Interviewer:** Yeah, hello. Able to hear me?

**Jayesh:** Yeah, yes.

**Interviewer:** What's your total experience with Python, GCP, and all that?

**Jayesh:** Yeah, so I have overall eight years of experience. In Python near about six to seven years and GCP four to five years.

**Interviewer:** Okay. Total experience goes to?

**Jayesh:** Is eight years. Actually, I started my initial career as an Android developer, those near about 1.5 years.

**Interviewer:** All right. Where are you located?

**Jayesh:** Currently in Pune.

**Interviewer:** Okay, currently in Pune. What all domains have you worked with?

**Jayesh:** Yeah, so I mostly worked on government projects. So domain, so you can say educational related domains. So for previous company, and current company mostly worked on government projects.

**Interviewer:** Okay. Any other cloud except GCP?

**Jayesh:** Yeah, I worked on AWS. So we worked on mostly AWS and GCP.

**Interviewer:** And database wise?

**Jayesh:** Yeah, for database wise, we worked MySQL, PostgreSQL, NoSQL DBs. And for GenAI part, we use vector DBs, such as we recently used Milvus DB. And for caching, we use Redis one.

**Interviewer:** Okay. Okay, so what are the key differences of Flask and FastAPI?

**Jayesh:** Flask and FastAPI, right?

**Interviewer:** Flask (F-L-A-S-K) and FastAPI.

**Jayesh:** Yeah. So basically, we use Flask for lightweight and any deployment of our APIs, those with a backend. And for the FastAPI, this is modern way. For suppose we are deploying any APIs, so FastAPI support inbuilt validation. So in that they provide Pydantic, they provide Starlette. And FastAPI also provides documentation of our APIs. So this is easier way to use FastAPI. And Flask only provides a... we deploy as an API. So for that we use extensions.

**Interviewer:** Okay. Okay, I have a scenario here. Jayesh, I have a scenario.

**Jayesh:** Okay.

**Interviewer:** So your team has a... let's say you're working with a team and your team has a Cloud SQL which is a PostgreSQL performance degraded from, you know, 100 milliseconds to two or three seconds. And the data has grown to 500 GB let's say. So you are now supposed to investigate and fix this. So how are you going to investigate this problem?

**Jayesh:** Yeah, so first of all, you said we have a data. So with MySQL DB or any DB, so firstly get response within 100 milliseconds now is go to two or three seconds, okay. So first of all, we check which API are getting slow. So based on that we check the logs in cloud side. And whenever we get any API, in that API we check which query getting slow. So for that we check there is a SQL monitoring option, we can check. We explain our queries and we check how many connections we occupied or in that query we properly added indexing or not. We check properly joins, or suppose we not did that, we need to do that. Then suppose joins and indexing are properly we done, then we do that way, we shard the data to the multiple places, so we segregate data.

**Interviewer:** Okay. Okay, let's take another scenario. So your production Cloud SQL instance in US Central, and it fails suddenly. Okay. The recovery time objective is 15 minutes and the recovery point objective is also 15 minutes. Okay. How would you architect this?

**Jayesh:** Yeah, okay. So here we can do... so first of all, whenever we creating our DB, so we create as a replicas on multiple regions. Suppose one region is US, we create other region is Asia. So based on that, suppose any region DBs goes down, so we can convert traffic to the other region. So based on that this is a best scenario suppose any our system will be goes down. And we can also take a backup. Suppose we must enable backup so there is options we set backup weekly or daily, so based on that we can do that. And whenever our application is up, suppose US Central is up, then we move regional traffic to that DB or region.

**Interviewer:** Now, whatever you replied, inside that, what is Regional High Availability? What role is played by Regional High Availability?

**Jayesh:** Okay, Regional High Availability. So for that, Regional High Availability, suppose we take as a backup of last as a last backup, we get that as a backup and we apply... so based on that our system will be up.

**Interviewer:** Yes, go ahead.

**Jayesh:** Yeah.

**Interviewer:** Go ahead, go ahead.

**Jayesh:** Yeah. Actually we do that way. So here we check our recently backup done by the system, so we get that backup and we apply to the current system, so we create there as another instance or another schema or we can apply on same instance. And based on that we run it. Otherwise we have scenario we move our traffic to the another region, right? For that 15 to 20 minutes.

**Interviewer:** Okay. Okay, you have a Python application which is a microservice. And it is throwing... it is throwing memory error. Okay. How do you want to debug it and fix it?

**Jayesh:** Yeah. So first of all, we check memory error, so why this memory error will become. So there is multiple scenario, so we first of all check our where we deployed that service. Suppose we deployed on Kubernetes, we check there memory goes to up, so which scenario or any APIs will become, so based on that we find that API. Suppose there will be memory leak or any suddenly spike, so we check that one. And we check also we check profiles in Python, so based on that we check which variable or which object suppose we are using image conversion or any other library, so that are leaking memory or getting too much memory. So based on that we find out it. So first of all we use logs or metrics on Kubernetes side and then we find which API and based on that on that API or particular microservice we find out issue and we solve it.

**Interviewer:** Okay. Okay, you are supposed to be loading... or you are supposed to be processing a file, a log file of 100 GB. Stored in the cloud storage. Okay. Your Python script is not able to load the entire file in memory. Okay. And you are told to design the solution. Yeah. Design it.

**Jayesh:** Okay. So in GCP service, so there is default option suppose we are using GCP service... so there is option we can file as a stream wise. Also we can get file with chunks. So we load by the chunks by chunks. So this is one way, or we can do the parallel wise or batch wise. Yeah. So based on that we do that. So basically, so first of all, suppose we are using stream, so we get the stream content and based on that with the help of `with` keyword and we read each line and some kind of chunks and we process it. So there is other option, we can read by the batch. So we convert those 100 GB files to the multiple chunks and batch and we read it.

**Interviewer:** Okay. How would you build a fault tolerant batch job in, you know... Yeah, so it will process customer data for example.

**Jayesh:** For fault tolerant customer data, right? So basically. So suppose we have a data, so we get data based on any API or batch wise. So we process that data so we here use Airflow or any system those based on the validate or process each thing. So whenever any data come, we stored in the suppose we stored in the bucket. And based on the bucket, it we invoke their event driven things such as we invoke the Pub/Sub, based on that we invoke our Celery job or Cloud Run job and based on that we process it. And we check there from which point we processed data, we stored that things in Redis or any PostgreSQL or same kind of DB. And based on that we do that.

**Interviewer:** Explain the working of SQL Alchemy ORM.

**Jayesh:** SQL Alchemy working, right?

**Interviewer:** Yeah.

**Jayesh:** Yeah, so first of all, we need setup SQL Alchemy, so based on that we create our model, models, we write a code for model. And whenever we apply that model, those will be apply on our DBs or which DB we are used. And based on that they create a connection and apply them. And we directly use as a SQL Alchemy ORM. So we write ORM based queries, so... so this is based on that they work. And suppose we write any query on ORM, they create as a connection and we must close that connection whenever we use it.

**Interviewer:** Okay. How would you do dependency injection in FastAPI? Give a real world example.

**Jayesh:** Yeah, sure. So suppose we are using dependency injection, so suppose we have DB, we have a email service, we have any other service, so we create each instance or sessions for each one. And we pass to the each API or where we want to required. So, so there is tag that way `Depends` and based on that we use that DB call or email call. Also we can there inherited multiple depends on in between, suppose one depends contains on other one also. So based on that we can create as their flow also.

**Interviewer:** Hey... Okay. What is the role of a context manager?

**Jayesh:** Context manager. Yeah, basically whenever we read any file or any some kind of this, we need to check their that file will be properly open or we closed that. Suppose any exception will occur, at that time that file will be opened and we lost the data. So this will be handled with the context manager. So basically, so for that we use `with` as a keyword, so we do that. Also we can create our own context manager, so we need to annotate with `@contextmanager` and we write there our code. So we write with try catch block and in finally we need to close that one as a connection or file whatever we are reading.

**Interviewer:** Give me a real world example?

**Jayesh:** Yeah, so there is a, so suppose we are accessing any file or DB connection. So for that we use as a context manager. So we create or use `with` keyword, so we open file with keyword and we run it. Suppose we want to use context manager with class, so at that time we use `__enter__` and `__exit__` definition. So in `__enter__` we need to start that function or start reading that file. And on exit definition we need to must close that one.

**Interviewer:** Okay. Jayesh, you have any questions for me?

**Jayesh:** No.

**Interviewer:** Okay. All right then, so what I'll do is I'll inform my TA team and get back to you.

**Jayesh:** Yeah, okay.

**Interviewer:** Okay, thank you.

**Jayesh:** Yeah, thank you.