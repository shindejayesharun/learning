Here is the cleaned and formatted transcript of your interview recording.

## Interview Transcript

**Interviewers:** Hi Jayesh.
**Jayesh:** Yeah, hi.
**Interviewers:** Hi, good afternoon. How are you doing?
**Jayesh:** Yeah, yeah, I am fine.
**Preetam:** Okay, perfect. Hi Jayesh, Preetam here. So me, Preetam, and Siddhesh, we will be taking your interview today. We can get started with your quick introduction, focusing more on your project, the work that you have done. You can get started.

**Jayesh:** Yeah, sure. So first of all, my name is Jayesh Shinde. I am currently working with Valiance Solutions. I have near about 8 years of experience. In that, I initially worked as an Android developer—those are near about 1.5 years. Then I moved to Python developer. I have near about 6.5 to 7 years of experience in Python development. I have worked in Python mostly on Django, Flask, FastAPI, microservices-related such as Kubernetes, messaging queues (SQS, Kafka, RabbitMQ). Those services we used. Also, I have experience on CI/CD pipeline and GitOps also. And we used for cloud mostly GCP and AWS based on services. For the database part, we used MySQL, PostgreSQL, and for GenAI projects recently we completed, that for we used vector databases such as Milvus. And I have GenAI-based experience, so we recently completed one project for the Government of Andhra Pradesh. So, yeah.

**Siddhesh:** Great. So we can get started. You are familiar with RAG concepts, right?
**Jayesh:** Yeah, yes.

**Siddhesh:** Okay, so can you explain what are the vector indexing techniques?
**Jayesh:** Yeah, sure. So basically in the RAG, there is a multiple scenarios, such as we have document collection, then we chunk it, then we add there multiple scenarios for chunks. Then those chunks add to our Milvus DB. And in RAG for the indexing, there is a HNSW we use for indexing, and also there is a semantic search and hybrid one we use.

**Siddhesh:** Okay. Can you tell me what is HNSW, like how it works?
**Jayesh:** Yeah. So basically, they create as a group of the elements. Suppose we added multiple chunks or documents, so based on that they create a group and based on that they add their score and based on that there is a graph and we get the values.

**Siddhesh:** Okay. So let's say we are supposed to build semantic search over 100 million embeddings. Which vector indexing technique would you choose?
**Jayesh:** Okay, so there is 100 million chunks. So at that time we use chunking... sorry, can you repeat once?

**Siddhesh:** Which vector indexing technique we should use or you would choose?
**Jayesh:** Okay. So basically for vector indexing... yeah, we same use for HNSW for vector indexing.

**Siddhesh:** Okay. So are you aware of hallucination?
**Jayesh:** Hallucination, yeah, yes.

**Siddhesh:** Can you tell me how you resolve it?
**Jayesh:** Yeah. So suppose our model is not getting proper answer. At that time we can do multiple ways, such as we can modify our system prompt, we can modify user content, also we check whatever data we added. Suppose we used a wrong chunking mechanism or embeddings, so we recheck it and we do that.

**Preetam:** Sure. We want you to share your screen. But before that, I would like to ask one question, Jayesh. I see that you have worked in Django REST framework extensively. Let's suppose that someone is trying to log in to your login endpoint, okay? They have done the login, the username and password succeeded, and they have received the token for further... they can continue to use your endpoints, right? If someone copied that token into a different machine... like for example, if there are two different users trying to access your machine with the same token, how would you avoid that? Suppose I did the login, I used my siddhesh.pisa@morningstar.com to log in. Your REST endpoint has given me a token. Based on that token, I can keep requesting on your service. What if I gave that token to Preetam? Now Preetam and I are both sending requests to your service. And let's imagine that if this was possible, any 10, 100, 1500 people can do the same, right? Use the same token and keep requesting your service. This is called impersonation. So how would you avoid that?

**Jayesh:** Yeah, so first of all, whenever we create our token, basically suppose we created two tokens, one is access token and bearer token. We add access token limit as short, such as one hour or one day. And we added a refresh token valid as seven days or large. So suppose any user copies an access token, it will expire within one day or one hour, whatever timing we set.

**Preetam:** In one hour you can get more than 60,000 requests if my token gets leaked. Let's say it was a financial transaction. Then how much money can be lost in this way?
**Jayesh:** Yeah. So here we can add rate limiting or we check with...

**Preetam:** Doesn't matter. It's not a rate limit question. It's a security question, right? It's a security question where I am asking you what if there are 100 users that are using the same token as me to hit your API endpoint.
**Jayesh:** Okay. So at that time we can validate their JWT token and also device configuration, such as device IP address and device fingerprint or request ID. Based on that we check there. And also in Django there is cross-site CSRF, so suppose that CSRF is valid, then we only allow.

**Preetam:** Okay, let's move to the coding question. If Preetam and I are on the same network, our IP address is highly likely to be the same. Or IP can be spoofed easily. Right. Okay, let's move on to coding. You want to do a question or should I...? Okay. You can share your screen.
**Jayesh:** Yeah, sure.

---