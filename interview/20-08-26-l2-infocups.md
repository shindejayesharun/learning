Here is the cleaned and properly structured transcript of your interview.

### Interview Transcript

**Interviewer:** Hello.
**Jayesh:** Yeah, hello.
**Interviewer:** Yeah, you can hear me, right?
**Jayesh:** Yeah.
**Interviewer:** Okay. Okay, so let's start with the most recent project that you have worked on and which technologies you are familiar with.
**Jayesh:** Yeah, so recently we completed a GenAI-based project for the Government of Andhra Pradesh. So here is two scenario... we created two applications, one for the citizens and one for the government officers. So basically for the citizens, they provide us near about 450 government websites. We scrap it daily and based on the scraping we add cron jobs. So based on that we scrape it and we get the data. And we add that chunks to the Milvus DB. And whenever we want to retrieve at that time we use LangChain and based on that we add their prompt and validation. And based on that we show results to the end user.

And for the government officers, they provide us data center access. So based on that we pull data from their data center to our bucket. And based on that bucket we added there as a event-driven pipeline. So based on that any file will become... we add their Pub/Sub. And based on the Pub/Sub we event our Kubernetes cluster. And we add their extracted content and we flow the same as...

**Interviewer:** Okay, got it. And regarding Kubernetes clusters, so do you have experience of setting up that cluster from scratch or you have just modified few of the existing pods, services and all those kind of things?
**Jayesh:** Yeah, so I have some little bit experience from scratch, but we mostly work on existing one.

**Interviewer:** Okay. Can you tell me what is the difference between a pod and deployment in Kubernetes?
**Jayesh:** Pod and deployment, yeah, right?
**Interviewer:** Yeah, pod and deployment.
**Jayesh:** Yeah, so suppose we want to deploy a pod, so we create a cluster and we create there as a node. And based on that in node, we deploy our pod. So pod is basically... so for pod deployment, we need to write a YAML file of deployment.yaml and based on that we add there our service name, our resources, memory and all those things. Whatever replica we want and tags, and which port we want to open, all these things we write there. And based on that we first of all plan it, then we validate it, and then we apply it.

**Interviewer:** Okay, but why should we create a deployment? Should we only create a pod? Is that enough? Or we should always have a deployment?
**Jayesh:** Sorry, can you repeat again?
**Interviewer:** Do we always need deployment in Kubernetes or only having a pod is sufficient sometimes?
**Jayesh:** Only pod is not sufficient. So based on that... so suppose pod is the smallest thing. And based on the pod, we can replicate it, roll back update, and all these things we can do. And suppose we have multiple microservices or multiple pods, so at that time we can communicate... so for that we need to use service, Kubernetes. So based on that we can communicate, we allow there as a DNS, we allow IP mapping, and all these things we do. We add their auto-scaling and all these things.

**Interviewer:** Okay. Got it. And then do you know about a cluster IP?
**Jayesh:** Cluster IP, yeah right?
**Interviewer:** What is it?
**Jayesh:** Yeah, so whenever we create any cluster, so at that time each Kubernetes cluster have a default IP. So those used for the internal services or pod. So based on that they communicate... internal DNS name and based on that they communicate of the internal services. And based on that, suppose we want to use as externally, so we need to configure for that to the load balancer and based on that we use as globally access.

**Interviewer:** Okay, and when we add a load balancer, where should it point? Like to cluster IP or to node port?
**Jayesh:** Okay, so whenever we use as globally... cluster IP and load balancer, okay. So basically, we use cluster IP for internal communication and load balancer IP for public facing.
**Interviewer:** Yeah, that I got, but where should the load balancer point to our Kubernetes cluster? Like should it point to the node port, should it point to the cluster IP, should it point to the headless or external name or where should that load balancer point or forward the requests?
**Jayesh:** Yeah. So whenever our request will become, so load balancer to the goes to the Kubernetes service. So in Kubernetes service then goes to the pod. In pod there is a network and based on that they communicate.

**Interviewer:** Okay. Got it. And then do you know the difference between a liveness and a readiness?
**Jayesh:** Liveness and readiness.
**Interviewer:** Readiness, yeah.
**Jayesh:** Yeah, so suppose we deployed our applications... actually I not worked on mostly on that.

**Interviewer:** Okay. Got it. And then your primary language is Python, right? I assume.
**Jayesh:** Yeah, yeah.
**Interviewer:** Okay. Let me share one snippet for Python... We have a function like this, okay. Now what will happen if I call this function using this? *(Interviewer shares screen showing a Python function with integer type hints being passed strings).*
**Jayesh:** Addition of a, b... will return as an integer output, right? And we pass as a string.
**Interviewer:** Ok.
**Jayesh:** So here getting as error. So basically here required as integer value, but we pass in as string.
**Interviewer:** Okay, got it. Do you want to try it? You can open any online Python compiler or you can use your local editor whatever you want. And then we can try running this snippet.
*(Jayesh opens editor and runs the code)*
**Jayesh:** Yeah, it is showing result of combination of both, addition.
**Interviewer:** So what is the use of those types then? If it accepts anything, then why should I as a developer use those types?
**Jayesh:** So basically this is for validating things from developer side. So we need to pass only here value will be that data types such as integer or string.

**Interviewer:** Okay. Got it. And then do you know the difference between a config map and a secret?
**Jayesh:** No.

**Interviewer:** Okay. Got it. Let's try one hands-on. Can you write a program to reverse a string using recursion?
*(Jayesh writes the code)*
**Interviewer:** Okay. And what will be the time complexity of this?
**Jayesh:** For that... O(n).
**Interviewer:** O(n). Okay. And can you find any better way to reverse the string than this time complexity?
**Jayesh:** No.

**Interviewer:** Okay. Yeah, I think that's pretty much everything I wanted to discuss. If you have anything else to ask or discuss we can, otherwise we can end.
**Jayesh:** Nothing from my side.
**Interviewer:** Okay. Yeah, then thank you. Bye.