
Interviewer (Female Voice): Hi Mayuresh.

Jayesh: Yeah, hi.

Interviewer (Female Voice): Good afternoon.

Jayesh: Yeah, good afternoon.

Interviewer (Female Voice): Did you have your lunch?

Jayesh: Sorry?

Interviewer (Female Voice): Lunch, lunch, lunch. Did you have your lunch?

Jayesh: Yeah, yes, I did.

Interviewer (Female Voice): Give me one minute. Mr. Kunal, he is the panel who is going to take your interview, Kunal Bhushan will be joining.

Jayesh: Yeah, okay.

Interviewer (Female Voice): Okay, and all the very best.

Jayesh: Yeah, thanks.

Interviewer (Female Voice): Ready right? Prepared?

Jayesh: Yeah, yeah. Prepared, yeah.

(Pause)

Kunal Bhushan: Hi Jayesh, good afternoon.

Jayesh: Yeah, hi.

Kunal Bhushan: Good afternoon.

Jayesh: Yeah, hi.

Kunal Bhushan: Okay, so thanks for taking the time out for this interview list. Thanks for having you. Just give me your brief introduction and then we'll come to the questions.

Jayesh: Yeah, sure. So, my name is Jayesh Shinde. So, I am working with Valiance Solutions. So, I have near about 8 years of experience. So, initially I started my career as an Android developer. So, that on near about 1.5 year, then I moved to the Python development. So, in Python, near about 7 years I worked on that. So, in Python, I worked with FastAPI, Django, Flask web applications with REST API and microservices architecture. So, in that we used RabbitMQ, ESK, Kafka, Pub/Sub, that for communication, that all things we are used. And for cloud, we mostly used GCP, and based on the client requirement we used AWS. So, in that CI/CD pipeline, Kubernetes, and all other things we are used. And recently we have completed one GenAI-based project, so in that we used LangChain, LangGraph, and vector databases, for that we used Milvus one. And in that we used RAG pipeline for end-to-end. And I have also team lead experience, so that are near about 2.5 year. So, in that I handled 10 to 12 team members.

Kunal Bhushan: Okay. And so what's your total experience? Can you tell me on that?

Jayesh: Yeah, it's 8.4 years.

Kunal Bhushan: Okay. And what's your comfort level in Django specifically?

Jayesh: Yeah, so Django, I mostly worked on the 5 to 6 years. Yeah, yes.

Kunal Bhushan: Okay, perfect. Can you describe the application architecture in Django?

(Pause)

Jayesh: So, MVP model-view presentation. So, in that, so basically, we create there is a multiple models, and based on that we create as a model layer, as a presentation layer, business layer. So, based on that we create our flow of that our architecture and...

(Pause)

Jayesh: ...there, some for UI basis we add there some presentation logic, for business logic, for that we create first of all, we create repositories and then we add it. For data access we create suppose we are calling network access or local storage, so at that time we create based on that, we invoke it and suppose you want to integrate with background any processes, so at that time we use Celery or Redis.

Kunal Bhushan: Okay.

(Pause)

Jayesh: Yeah. So, basically, in Django project, we write our so first of all, we do it project with UVI or PIP. So, based on that, we create our Django project. So, for creating Django project, we add Django create module, and based on that we create multiple modules. So, first so first of all, for project structure, we define their config configuration folder, in that we add our settings and URL and other configurations. In app folder, we add there multiple submodules, we add in app folder, and also we add...

Kunal Bhushan: Can we take any generic application architecture in Django? Instead, can we...

(Pause)

Jayesh: ...Django application we developed for the wildlife project. So, in that wildlife I we did that project that way. We placed cameras near set the forest, and based on that we get the images and put to the cloud and we identify it, and based on that we send the alerts. So, here we added is that way, we created user user management app is different, we created some business logic apps different, different as such as validation and primary flow we added as different. We added there is a multiple APIs such as V1, V2, that APIs we added at a different level.

Kunal Bhushan: Okay. And...

(Pause)

Kunal Bhushan: ...rest APIs?

Jayesh: Yeah, yeah, yeah.

Kunal Bhushan: Okay. So, can you...

(Pause)

Jayesh: So, here we can consider suppose, we're adding as a image of any while animal. So, for that, we created some kind of pipeline. So, based on that, from camera we put that image to the cloud and based on the cloud, we invoke their Pub/Sub trigger. That Pub/Sub trigger invoke our we deployed our Kubernetes cluster, and based on that we pass that image to there, and we that image goes there in our applications such as Kubernetes, and in that we added as a FastAPI, Django, or FastAPI. So, we used multiple things. So, based on that, that request comes, then goes to the middleware. We check their routes, which router is that. Then we check their authentication or permissions. Suppose, any user access that API, so we added there we added there validation of that, suppose any valid data is added or not. After that, we we call our internal services, such as we need to call any DB, or suppose we need to call any model. So, we we call it, and based on that we write our internal logic. And after that, whenever we want to return response, we serialize it, and based on that we return through the middleware.

Kunal Bhushan: Okay.

(Pause)

Kunal Bhushan: Yeah.

(Pause)

Jayesh: Yeah, okay. So, I repeat once. So, here, the scenario is that way: we have a user module, so in that we created some kind of API. So, in that in that API, we create a user. So, in that at that time, creating user, we want to add their who is created that user, we need to add that created by, right?

Kunal Bhushan: Yes.

Jayesh: Yeah. So, first of all, we create there is a user request model. So, based on that, we get the user data. So, we we validate it, that user data is valid or not. And then, so that API required authentication, right? So, based on that, in authentication, we we get the user's token. So, based on that, that token, we identify is who is that user? So, based on that, suppose I identify based on that token, this is particular user and we get that user's ID. So, in table in table, we add one column created by at the last

(Pause)

...at the last and user details are the in that same table. And whenever we create that user, at that time we put that information as it is, such as they pass as information, that user's information, and created by, we pass as a user ID. Who who is adding as authenticated user?

Kunal Bhushan: Okay, and where do you add it in the code?

Jayesh: Where we add? Actually, we add at...

(Pause)

...we add at view set, so suppose we created user profile view set and we we added their serializer, and we check their permission. So, at that time, we get user's detail, right? So, user based on that user token, we get user's detail and we pass it.

Kunal Bhushan: Why not do it in the serializer or in the model?

Jayesh: Serializer, okay. At that time...

(Pause)

Kunal Bhushan: And can you compare whether because initially you mentioned that it can be done in the view or the view set, so which can be the better approach? If you can suggest some pros or cons. Whether this logic to set created by is better put in the view or or in the saving?

Jayesh: Uh...

(Pause)

Jayesh: ...module and same serializer at a single single place. So, at that place this is okay, so we not taking too much complexity. So, at that time this is okay with serializer.

Kunal Bhushan: And are you also managing a team?

Jayesh: Sorry?

Kunal Bhushan: You're working in an individual capacity or you are also managing a team in your current role?

Jayesh: Yeah, actually I am managing a team, so that's near about 2 year experience. So, in that 7 to 8 team members I am handling as a Python backend developer.

Kunal Bhushan: Okay.

(Pause)

Jayesh: ...so, we have a salary and based on that...

(Pause)

...and that thing and how are that. Okay. So, first of all, whenever we design our salary thing, so so at that time we use transaction transaction on commit. So, based on that, we solve that issue. So, first of all, we create as a transaction and we add there as a value. And suppose any problem will be occurred, then then we roll back it. So, so based on that, we solve it. So, so we write that in...

Kunal Bhushan: What does transaction.on_commit do?

Jayesh: Sorry?

(Pause)

Jayesh: So, here we so first of all, we start a transaction and we and we pass some kind of values, such as one by one. And at the last and we commit as a transaction. So, that's all values are the store on the DB. Okay. And suppose in between any delay or message will be fail, so so in cash block we transaction restore it.

Kunal Bhushan: That means rollback it?

Jayesh: Rollback it.

(Pause)

Jayesh: Let's say you...

(Pause)

Jayesh: Okay, so we use multiple transaction start, okay.

(Pause)

So, basically, whenever we use multiple starts, so at that time outer block will be run as a properly and our inner block so where we added as a that value, so so that value also we need to add as a add as a transaction commit.

Kunal Bhushan: Okay, okay. Okay, I think we are almost out of time. So, if you have some questions you can ask me, and I can include and I share the feedback with the recruiting team.

Jayesh: No, currently no any question.

Kunal Bhushan: Okay, perfect. So, thanks for your time. I will...

(Pause)

...discuss with the team and get back to you.

Jayesh: Yeah.

Kunal Bhushan: Thanks, thank you.

Jayesh: Yeah.