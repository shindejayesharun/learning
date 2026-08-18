### Interview Transcript: `bandicam 2026-08-18 12-00-23-842.mp3`

**Interviewer:** Hi Jayesh. Good afternoon.
**Jayesh:** Yeah, hi. Good afternoon.

**Interviewer:** So you are interested in the role of Full Stack Engineering Manager, right?
**Jayesh:** Yeah, right.

**Interviewer:** All right. Okay. So we'll start with the interview. Before starting, can you just let me know what you do currently, like which company, what your exact work profile is, like a little about you. Give me a brief about yourself.
**Jayesh:** Yeah, yeah, sure. So my name is Jayesh Shinde. I am currently working with Valiance Solutions as a Python Lead. So I worked there near about 4.5 years. So I have near about 8 years of experience. So mostly I worked as a Python. So initial my start career, I worked as an Android developer. So I worked as a one and a half year on based on that. After that, I move on Python side and working on that. So in Python, I mostly worked on the Flask, Django, FastAPI. Those are the main tech stack I worked on that. And also for the cloud part, we mostly worked on the GCP, AWS with CI/CD pipelines, Kubernetes, Kafka, RabbitMQ message queues—all these technologies we use. And for the database part, we mostly use MySQL, Postgres, and for Gen AI projects recently we use vector DBs such as Milvus. And also team handling. So I have near about two and a half year of experience in team handling. So I am handling near about 10 to 12 team members. Yeah, so this is overall.

**Interviewer:** All right, okay. So your current role involves Python, right?
**Jayesh:** Yeah, right.

**Interviewer:** All right. And what is the team size that you work in?
**Jayesh:** My team size is 10 to 12 members.

**Interviewer:** 10 to 12 people. That is the team that you manage, right? So you are the head of the team or is there anybody else as well?
**Jayesh:** Yeah, actually I am Team Lead.

**Interviewer:** So what is your reporting structure exactly like? So the team members report to you, and do you report to the founder, CEO, or is there anybody else that you report to?
**Jayesh:** Yeah, so actually we have currently working with startup company, okay. So that's why I directly report to the our CEO.

**Interviewer:** All right. And what is the team composition that you manage? Is it frontend, backend, DevOps, or QA?
**Jayesh:** Yeah, so basically I manage backend side mostly, cloud side. Frontend members not working on our team. Actually there is another team, those handle frontend.

**Interviewer:** And can you describe the architecture, stack, and scale of your current product?
**Jayesh:** Yeah, so which one? So I can explain as the nearest one, those we completed, okay? So recently we completed one project for Government of Andhra Pradesh. Those are the Gen AI based, okay?

**Interviewer:** Hello?
**Jayesh:** Yeah. So there is a two scenario. One is for end customers such as citizens, and other one is for government officers. So for the citizens, AP Government provides us near about 450 websites. So based on that we scrape websites daily. So here we scrape those websites in GCP Cloud Run, and after that we moved that service to the Kubernetes. So we use here Cloud Run to Kubernetes. And whenever we get data, so there is a second scenario for the government officers. So we created there the secure VPN tunnel, okay? Based on that, we pull that files from their data center to our GCP bucket. So whenever we get that files, we add their event-driven pipeline. So based on that, we trigger Cloud Run jobs for extracting content. For the event processing, we use there Kafka. Based on that, we scrape content and we add to the Milvus DB. So here whenever we add to the Milvus DB, at that time we use semantic search. So based on that we add those chunks to the Milvus DB and whenever we want to retrieve, at that time we use LangChain. LangChain and LangGraph. So based on that we created their multiple agents, we created their multiple nodes, and based on that tools we get that content and we show to the end user. So this is end-to-end flow.

**Interviewer:** All right. So what backend framework and ORM do you currently use? How closely does it map to NestJS, Prisma?
**Jayesh:** Okay, so mostly we use in backend Django, FastAPI. Those things we are using. NestJS and that things actually we are not using that technology.

**Interviewer:** Which technology are you not using?
**Jayesh:** Actually we mostly use Django, FastAPI... Python-based technologies we are mostly used.

**Interviewer:** Okay. So how do you approach database schema design, indexing, and scaling strategy?
**Jayesh:** Yeah, so suppose we have designing database and so at that time we decide which type of our user, and based on that suppose... which type of our product, okay? So based on that for structured data we select MySQL or Postgres SQL. And for caching we use Redis or that. Suppose we are handling multiple region based, so at that time we use region based DBs or we select as a microservices based DBs. For each microservice we define as different DBs. So based on that we do that. And also for the sharding, suppose we have one single DB and suppose we create as a multiple copies and based on that we do for operations on that.

**Interviewer:** All right. Have you maintained any API docs like Swagger, OpenAPI, and enforced coding standards via code review?
**Jayesh:** Yeah, yeah, yes. So whenever we write our any API we use FastAPI. So FastAPI provides inbuilt option, so we use that one. And also we force to the developer to use. So we use in day-to-day life rough. And whenever we push any code, at that time in Docker file or in Git Action, we validated any rough error or any testing... pytest or any test cases will be performed or not. We check there.

**Interviewer:** How do you structure your services, APIs, and databases for flexibility and scalability?
**Jayesh:** Okay. For flexibility, databases actually we select there... database are loosely connected to the applications, so we select... or those databases are the scalable, so this is main scenario. And also we check the traffic. So based on that we select the database. And for the API, we select their microservices based. Suppose in AWS we select AWS Lambda. And based on that we develop that. And for the load we use their load balancer. So based on that we handle it.

**Interviewer:** Okay. So do you have any experience in DevOps as well?
**Jayesh:** Yeah, yes.

**Interviewer:** All right. Can you describe your CI/CD pipeline setup? Like how do you build, test, and deploy automation?
**Jayesh:** Yeah, so in CI/CD pipeline, first of all we need a Git or any similar things. So we need a Docker. Suppose we want to deploy using Docker, we need a Docker configuration. We add Docker configuration on that. In Docker we add as a slim image, we pull data from our directory to code, then we check there our test cases and we run our application. So this is main thing. Then we need to add there GitHub Actions. Suppose we are using deploy using GitHub Actions, then we set up that. Suppose we are using Argo CD, then we set up that. Suppose we are using Jenkins, so based on that, which tool we are using, so we need to set up that. And for the cloud part, in cloud we need to create there artifact registry URL. So based on that we push our Docker image to their artifact registry. And based on that whenever we want to use which service of AWS, such as Lambda or Kubernetes, we pull that image to that service and we deploy there.

**Interviewer:** All right. And what is your experience with Docker, VPS management, AWS, Azure?
**Jayesh:** Can you repeat once?

**Interviewer:** What is your experience with Docker, AWS, Azure, VPS management?
**Jayesh:** Okay. So basically we worked on the AWS side, near about four to five year of experience. So I worked with in AWS EC2, VMs, then I worked with Lambda, API Gateways, Kubernetes, SQS. That things we used mostly.

**Interviewer:** So which one are you most comfortable with?
**Jayesh:** Actually I am most comfortable with mostly GCP and AWS.

**Interviewer:** All right, okay. And which one are you least comfortable with?
**Jayesh:** Least comfortable... actually we not use Azure.

**Interviewer:** Azure you don't use, okay. So can you tell me you are leading a team of 10 to 12 people right?
**Jayesh:** Uh-huh.

**Interviewer:** So what is your leadership philosophy?
**Jayesh:** Yeah, for the basically we are handling a team. So basically for the leadership we check that our team going to the proper direction, each team is contributing on the task we assigned task. Based on that we check how our product will be developing and that product will be delivered or not.

**Interviewer:** All right. So how do you nurture your junior engineers into ownership? Like how do you delegate tasks to them?
**Jayesh:** Yeah, so first of all, whenever junior engineer come we check that those junior engineer what thinks of tech stack and based on that what things they already covered. Then we assign some task of the first few weeks... so we firstly complete the fundamentals of basic things. Then we assign to some part of the project as a development environment, then we move on next.

**Interviewer:** All right. And can you tell me how do you decide what is essential now, like what do you have to complete now and what can be done later? How do you prioritize your tasks?
**Jayesh:** Okay. So basically we prioritize tasks, so which task we have to complete immediately, such as any production issue will happen, so we assign as immediately. Or any security issue, or based on that we assign as a high priority. Or any customer says this is issues come on the frontend or backend, based on that we assign as a P1, P2.

**Interviewer:** Okay. So have you handled budgeting as well? Have you done budget creation?
**Jayesh:** Budget creation, no.

**Interviewer:** You don't partake in any budgeting decisions of the company for your team?
**Jayesh:** No.

**Interviewer:** All right. And what about cost optimization for infra or tools without hurting qualities? Like have you decided on how to cost optimize? Like how to reduce cost?
**Jayesh:** Okay, how to reduce cost. Based on that I worked on that. So we use there is a... so we created their multiple dashboards. So which service using which kind of things, so based on that we optimize the service. Otherwise we look for the alternative service those use low resources and use the proper...

**Interviewer:** All right. Okay. So got it. And like if you have read the JD you must know that we are an EdTech company. We have a lot of different teams internally. Like we have HR, marketing, and like in every organization there are different teams. So we also have HR, marketing. We also have a student support team, student success team. Since we deal with a lot of students and it is important to cater to their needs as well. So how do you manage communication and SLAs with functions like HR, student support, marketing?
**Jayesh:** Yeah, okay. So there is a main thing. So we handle multiple teams, so mostly we collaborate or connect with multiple teams. So based on that we connect with multiple teams for any issues will come, we handle it. Yeah.

**Interviewer:** All right, okay. So you told me that you directly report to the CEO right?
**Jayesh:** Yeah, yeah, yes.

**Interviewer:** All right. In such cases, since in this company also you will be directly reporting to the CEO, there is no other middleman sort of. So basically how will you make your team's output, how will you make your team's work and delivery visible to the senior management?
**Jayesh:** Yeah, okay. So first of all we check the task or our deadline. So we assign or we created deadline of that month. We need to achieve that feature or based on that. Based on that we track our status of the product or task and we check that.

**Interviewer:** All right, okay. So since you work in tech it must have happened with you and you must have encountered a situation like this where somebody has come up to you with a problem and a possible solution as well, but you have a better approach to do that, right? You have a better, easier way to do it. So can you share an example how you proposed a better approach than what was originally requested?
**Jayesh:** Yeah, so first of all I listen to their options, then we decide. So we first of all communicate on internally of both team members. And then I share my idea with that team members. So I say here, so we can try with that one, so this is easy and use as a low cost, so this is beneficial to us. So we rethink on it. So based on that we analyze there any issue will come or not, we check any other things, and then we will decide.

**Interviewer:** All right. Okay. So can you tell me what is your current location?
**Jayesh:** Pune.

**Interviewer:** All right. You are comfortable in relocating?
**Jayesh:** Yeah, yes.

**Interviewer:** All right. So the location is going to be Kolkata. So you are comfortable in relocating, right?
**Jayesh:** Yeah, yes.

**Interviewer:** All right, okay. So currently you are working in hybrid mode, right? Hybrid or remote mode in Noida, but your home location is Pune.
**Jayesh:** Pune, yeah, yes.

**Interviewer:** All right, got it. So can you tell me what is your notice period?
**Jayesh:** Actually, I served my notice period.

**Interviewer:** Okay. So what was your last working date?
**Jayesh:** It was last month of, in July 15.

**Interviewer:** 15th July. All right. Okay. So if we hire you, you are an immediate joiner, right?
**Jayesh:** Yeah, yes.

**Interviewer:** All right. Okay. Also, another thing is why did you leave your current role? Like what was the reason that you had resigned?
**Jayesh:** Yeah, actually I am looking for the better opportunity in specific of career growth, that's why I resigned.

**Interviewer:** So you resigned without any offer letter in hand? Or did you have an offer?
**Jayesh:** No, I have not an offer. So based on that I directly resigned.

**Interviewer:** All right. So you left your last role for career growth and now you're looking for opportunities, right?
**Jayesh:** Yeah, yeah.

**Interviewer:** Okay. So what was your last CTC?
**Jayesh:** Is 17 LPA.

**Interviewer:** 17 LPA. All right. And can you tell me what was your expected CTC? Like what is your expected CTC?
**Jayesh:** Near about 24.

**Interviewer:** Sorry?
**Jayesh:** 24.

**Interviewer:** 24 LPA. All right, okay. So that's it for now. That's all the questions that I have. Do you have any questions for me?
**Jayesh:** No.

**Interviewer:** All right. So we'll keep you updated. It was nice interviewing you, Jayesh. We will update you soon, all right?
**Jayesh:** Yeah, thank you.

**Interviewer:** Thank you.