Here is the interview recording transcript with speaker names added for clarity.

**Interviewer:** [01:07] Hi Jayesh.
**Candidate (Jay):** Yeah, hi.
**Interviewer:** Okay, give me a second please.
**Candidate (Jay):** Hmm hmm.
**Interviewer:** Yes Jayesh. Uh can you please introduce yourself?
**Candidate (Jay):** Yeah sure. Uh so my name is Jayesh Shinde. Uh I have near about eight year of experience. So in that eight year, I mostly worked on backend side, in backend Python, uh cloud and GenAI part. So in Python, I mostly worked on FastAPI, Django, uh Flask based applications, uh with REST API and microservices. So in that, uh mostly we use asynchronous programming. And for database part, uh we use MySQL, PostgreSQL, MongoDB, Redis. Uh and for recently we completed one GenAI project. So in that we used Milvus-1. And in this GenAI project, uh we used tools such as LangChain, LangGraph. Uh and for database one, we used Milvus-1. And also I have knowledge... also I have worked on the cloud part. So in cloud, I worked on CI/CD and Kubernetes things and all other things. So we mostly use GCP and AWS. Along with that, I have team lead experience. So it's near about two years. So in that two year, I handled near about seven to eight team members. Those are the Python backend developers.
**Interviewer:** Okay. Alright. So you worked on AWS right?
**Candidate (Jay):** Yeah, mostly used GCP but sometime based on client requirement, we use AWS.
**Interviewer:** What was the...
**Candidate (Jay):** So this is for government of Andhra Pradesh. So there is two scenario okay. One is for end customers such as citizens and other is one for government officers. So based on that, for citizens they provide us near about 450 website. We scrape that 450 website weekly or some daily. So based on that we chunk it and we add those chunks to the Milvus DB. And whenever we want to retrieve, at that time we use LangChain and LangGraph combination. We created their multiple agents and based on that we get the response and provide to the end customer. This is for citizens okay. And there is another option for the government officers. So government officers, so based on that we created AP governments data centers to our GCP. We created some kind of VPN tunnel. So based on that we pull some kind of files. So that file may be GOs, memos, curriculums. So they are added there. So based on that we pull that file and based on that they ask questions by the same way.
**Interviewer:** Okay. So what's the application name?
**Candidate (Jay):** Officially deployed on AP government websites. Directly you search ap.gov.in and there is chatbot icon on bottom. So you can directly click on that. Otherwise you directly search search.ap.gov.in, you directly got this page.
**Interviewer:** Like e-seva?
**Candidate (Jay):** Search dot ap dot gov dot in. Yeah.
**Interviewer:** Alright. So how many years experience you have in Python?
**Candidate (Jay):** Yeah, in Python I mostly worked around seven year, near about seven year.
**Interviewer:** Okay. So you're comfortable with coding right?
**Candidate (Jay):** Yeah yes yes.
**Interviewer:** Start Python then.
**Candidate (Jay):** Yeah okay.
**Interviewer:** What is a decorator?
**Candidate (Jay):** Method and based on the method we want to add some kind of logic. So before that method and after that method, we add that our some kind of code without changing the original source code. So for that we basically use decorator. So there is two types of decorator. We write one as function based and another is class based. So in function based, we add as a definition name as a wrapper. And for class based, at that time we use init and call that method we basically use. And basically decorator we use for in our FastAPI or Django based applications. So suppose use for logging or authentication purpose, we create that decorators as a middleware and we use it.
**Interviewer:** Okay. What is generator?
**Candidate (Jay):** We have list, suppose we have million kind of list and those we want to load or perform some kind of operation. So at that time we use generator. So generator not take too much memory. So they only provide one by one iteration object. So this is so efficient as compared to the list. So this is generator. In generator, we use keyword as yield. So based on that we get the only current value. Okay. And for suppose we want to get next value, at that time we call .next(). So based on that we get as a next value.
**Interviewer:** Okay. Can you say like, can you write a decorator? Suppose...
**Candidate (Jay):** Yeah sure. Previous one... So I need to calculate time, right? So this is only execution time, right? So I write a small simple program. So based on that we check how much time it will take, right?
**Interviewer:** Yes. It's a decorator. You should try...
**Candidate (Jay):** Yeah yeah yeah, in decorator way. Yeah right, I got it. So I write here, need to calculate time, right? Calculate time. Okay, so I write def here. Then do wrap func. Okay, wrap func import. Okay, wrap func start time. Def store arguments. Then okay, now I'm calling that function. Okay, I missed that function. So I added here as a one some kind of function. Based on that we get the result. So I called that function. So in that function passing argument. Okay, now here we get as a result. So first of all I am checking only decorator thing working or not. Then I will add as a time calculation logic, okay?
**Interviewer:** Okay.
**Candidate (Jay):** So return wrap func. So till our decorator function is completed, okay. So I create name as my_func. So my_func @calculate_time. Okay, so here in calculate_time, I am just writing log message and I am calling that my_func. Let me see if this is working or not. Okay, so this is simple decorator will be working. Now I need to check here as a time, okay. So for time, maybe we require time import. Import time. So time.time() ... start_time = time.time(). After that execute... end_time = time.time(). Duration = end_time - start_time. Okay, duration won't get as end time. So we need to calculate duration of execution. Actually I am not sure which method is for time calculation. Maybe time.time(). Yeah, so this decorator takes for execution that amount of time.
**Interviewer:** Okay. It is displaying seconds. Right. Okay, so have you worked on PySpark?
**Candidate (Jay):** PySpark no.
**Interviewer:** No problem. So you must have worked in SQL right? You write queries.
**Candidate (Jay):** Yeah yeah, yeah yes.
**Interviewer:** So what are window functions?
**Candidate (Jay):** Used for... so basically suppose we use window. Suppose we have some kind of original row and based on that we want to add some calculation or some kind of operations. So at that time we use window function.
**Interviewer:** Do you know any of the functions?
**Candidate (Jay):** Sorry? List of functions. Basically for windowing we use rank, then dense_rank. Those functions we use.
**Interviewer:** Difference between rank and dense_rank?
**Candidate (Jay):** Yeah, so basically suppose we want to... suppose we have some kind of data and we pass there some kind of columns and based on that we rank it. So based on particular column or values. So at that time we use it. And we have other functions also such as sum, count, min, max. Those also we are used for.
**Interviewer:** Why did you use dense_rank instead of rank? What is the advantage?
**Candidate (Jay):** Sorry sorry. Suppose we have dense of data. So suppose we use that. So some kind of keys and some values. So at that time we use dense_rank.
**Interviewer:** Okay. Can you write a query finding third highest salary among employees?
**Candidate (Jay):** Wait wait wait. Can you repeat once? Third highest salary employee, okay. Select employee_id, maybe select employee_id, emp_name, salary. So based on that we get the values, right. Here we use longest occur. So I am using here dense_rank. Dense_rank over partition by... for which column. So maybe we write this query in another query. Salary. So based on that we expand the content. So we removed alias sub. And we added dense_rank over salary column. Subquery based on that we get the values order by dense_rank. Okay. Now I need to check here from employee where... Yeah yes.
**Interviewer:** Okay. What's happening here? Can you explain?
**Candidate (Jay):** Yeah yeah here sure. So actually I added here subquery. So in that subquery I added as a dense ranking. So dense ranking by column by the salary. So it will rank the column by the salary as descending. So we get as a highest value on the top. So based on that, so whenever we want to add any condition on that column such as salary rank. So I added there as we get third value. So we get as a third value and those details.
**Interviewer:** Why dense_rank? Rank also works here, right?
**Candidate (Jay):** Yeah, rank also work here.
**Interviewer:** But why dense_rank then?
**Candidate (Jay):** Actually dense_rank why... So rank on we get as values okay. So suppose there may be salary as duplicate. So at that time dense_rank will be work properly and we get the proper third highest values in that way.
**Interviewer:** If there are no duplicates then what you choose, rank or dense_rank?
**Candidate (Jay):** Okay, so there is no duplicate. So at that time we choose rank.
**Interviewer:** But you don't use dense_rank, right?
**Candidate (Jay):** Yeah yeah.
**Interviewer:** Okay, so you worked on AWS. Have you worked on Lambda functions?
**Candidate (Jay):** Yeah. So basically AWS Lambda is one kind of serverless thing. Suppose we want to deploy any our backend system. Those are basically we deployed in Lambda microservices related backends. So we push on Lambda. So for that we use their API Gateway. So based on API Gateway they provides authentication, middleware routing and all other things. Yes.
**Interviewer:** What is Glue job?
**Candidate (Jay):** We want to perform any some kind of job in AWS. So suppose some kind of pipeline. So at that time we use Glue job. So that pipeline may be first of all extract data, then convert to other form and load into some kind of place. So at that time we use Glue.
**Interviewer:** Do you know the difference between Lambda and Glue?
**Candidate (Jay):** Yeah okay. So basically suppose we use Lambda. So at that time Lambda we have some kind of resources. So that resources are the micro machine or is that way. So based on that we deployed our applications. And based on the scale or load they can scale down and scale up. So basically we use for our background backend applications. So at that time we use Lambda. And Glue is basically we use for suppose we have so much time taking process. So at that time or large scalable process. So as a pipeline thing. So at that time we use as a Glue job. So they work in background or batch wise. So at that time we use as a Glue.
**Interviewer:** Okay. Have you ever worked on ETL process?
**Candidate (Jay):** Yeah yes.
**Interviewer:** Can you explain me ETL process?
**Candidate (Jay):** Yeah, so basically ETL data lake. There is in AWS there is centralized storage. So based on that suppose we add there raw amount of data and based on we process it. Suppose we validate those data based on our APIs or we stream it. Basically we use such as we have API logs or JSON things or suppose we are using Kafka. So at that time logs or some kind of data. So at that time we use that one.
**Interviewer:** So you use jobs... trigger function.
**Candidate (Jay):** Lambda or glue we have jobs okay. Trigger function. So basically we use Lambda. So basically Lambda provides option. So we want to trigger based on events such as suppose there is multiple events, file updated or suppose we are using SQS or any API event. So based on that event we use that.
**Interviewer:** Say for example you uploaded...
**Candidate (Jay):** In AWS Lambda, whenever we create as a AWS Lambda, so there is option or we configure our config file. So we configure based on object creation or object updation. So we select as event. So whenever any object create, so first of all we need to select as bucket or folder. So whenever any object will be or file will be created in that folder or bucket, so that Lambda function automatically triggered.
**Interviewer:** Okay. Do you have any...
**Candidate (Jay):** So we mostly use GitHub Action. So first of all that, so we need to create as GitHub Action. So we need to add as Dockerfile, as Docker configuration. So in that Docker configuration we need to use as multiple images or that Docker will be not run as super user. Or we properly handling as all other things such as some linting code or suppose over there test security. So we all check there. And based on that we push that image to artifact registry. And whenever we want to use that image, so we pull that image from artifact registry to AWS Lambda and we use it.
**Interviewer:** Okay. What is Dockerfile? Which service of AWS uses this Dockerfiles? Do you know the service name?
**Candidate (Jay):** Yeah yeah yeah. So cloud, AWS cloud on we store that. Actually image will be stored on artifact registry. And suppose we want to create as pipeline or some kind of thing. So at that time we use...
**Interviewer:** That's all from my side. Do you have any questions?
**Candidate (Jay):** No, currently no.
**Interviewer:** Okay then. Thank you. Thanks for your time. Have a nice day.
**Candidate (Jay):** Yeah, thank you.