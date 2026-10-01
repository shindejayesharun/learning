Here is the verbatim transcript from the interview recording, formatted for clarity to distinguish the different speakers based on the conversation flow:

**Host:** Hello. Hi Jayesh.
**Jayesh:** Yeah hi.
**Host:** Yeah hi Jayesh. I think we're good to start maybe. Should we wait for Alpana? Alpana may join late. We would have someone else joining as a technical panelist. We'll just try to get him on call.
*[Pause]*
**Host:** Amandeep, you can—can you be able to make me co-host as well?
**Amandeep:** Yeah making you. Give me a minute.
**Host:** Yeah. Niraj I made you host. So I'll let you continue. I will drop off.
**Niraj:** Yeah sure. Sure sure. Thank you. Okay, yeah, thank you. Hi Jayesh. So meanwhile we have our another panelist joining, you can start with your quick intro and help us with your previous experience, your current experience, and anything which you would like to share with us.
**Jayesh:** Yeah, sure. So my name is Jayesh Shinde. I have near about 8 year of experience in software industry. So I primarily focus on Python backend side and cloud-based applications. So basically, I worked with FastAPI, Django, those API based, and also with microservices communication and cloud-related technologies. So I use Kafka, Redis, Celery, Docker, that services I use. And also I have GenAI based experience. We recently completed one GenAI based project using LangChain.

*[Another panelist joins]*
**Bhairav:** Hi Bhairav. Hello hi Amit, hi Niraj.
**Niraj:** Hi. Thank you for your time. No problem. Okay, Bhairav we have Jayesh. So we were just having a quick intro with Jayesh and we can then start with it. He just helped us understand what he is currently doing.
**Bhairav:** Okay, okay. So I think I just missed the initial part, can you—can you Jayesh please reiterate? Is it okay right or anybody else taking, Niraj?
**Niraj:** No, no, Jayesh can help us again. No worries.
**Jayesh:** Yeah, so I have near about 8 year of experience. So primarily I am focusing on Python backend APIs and cloud-related technologies such as we use GCP, AWS, and Python. We use Flask, FastAPI, Django-based applications using multiple services such as Celery, Kafka, RabbitMQ. So that based services we deployed applications.
**Bhairav:** Okay. Okay. And you are currently working with which project? I mean, what is the current work which you are doing?
**Jayesh:** Yeah. So currently doing, at one project, those are GenAI based project those we developed for Government of Andhra Pradesh. So that project is that way: So there is two scenario, okay. So first one is for end customer, such as citizens, and second one is for government officers. For citizens, the AP government provides us near about 450 websites. We scrape it, we scrape it daily, and based on that we chunk it and add to the Milvus DB using chunking and other technique. And whenever you want to retrieve, at that time we use retrieval mechanism. We used there LangChain, and based on that we get the response and show to the end user. So this is for end users. And for the government officers, they created one data center. So based on that we pull that files, so we created here VPC tunnel. So based on that we pull that files and put our bucket, based on that we segregate it, and same flow we do here. We chunk it, add to the Milvus DB, and whenever user asks a query using LangChain and we add there multiple memory segmentation, and based on that we return response to the end user.

**Bhairav:** Okay. Bhairav, would you like to start with a few questions?
**Bhairav:** Yes, yes, sure, sure. So Jayesh, I just wanted to start from the basics. So I was going through your profile. So two things: one is like you worked on core Python as well as a few advanced concepts as well, right? And other one is you worked on—you just mentioned AI/ML and the data you worked on. So we'll first go with simple Python questions and then we'll proceed to the advanced level.
**Jayesh:** Yeah okay.
**Bhairav:** So I was checking, you worked fairly on core Python. So can you just start with the difference... I mean can you explain what is a list just to start with?
**Jayesh:** Yeah okay. In Python, list is a dynamic or mutable thing we can add in list. What kind of data? Those may be any type of data, those may be integer, string, we add those data. So based on the string we can order it. In string we can add any data in any of the index. So in string also we can add as a duplicate data. So this is not checked, based on that. So string are basically work using the indexes.
**Bhairav:** Okay, okay. And if I ask you what are list comprehensions? Can you explain?
**Jayesh:** Yeah, for list comprehension are basically we do for the—suppose we have a list and based on that we want to write into the single line. Or suppose we want to do get as a range or get as a maximum, or we want to iterate. We can write those syntax in a single line, or we do that.
**Bhairav:** So only in terms of a single line, any benefit in terms of performance?
**Jayesh:** Yeah, yeah. For the performance, it is fast by the basically we are doing the for loop and those are...
**Bhairav:** Okay, if I ask you to differentiate between list and tuple?
**Jayesh:** Yeah, for list and tuple... list are the mutable and tuple are the not mutable. In list we add any kind of data and for the tuple, basically tuple on we... we check those data are immutable and we can't change tuple. So whenever we create any tuple so we can't change, so because this is immutable.
**Bhairav:** So is it a disadvantage or advantage, we can't change?
**Jayesh:** Yeah, advantage right. So suppose we want to use fixed number of list, so at that time we use tuple. So this is very fast as compared to the list.
**Bhairav:** Why? Why? Because...
**Jayesh:** Yeah, because tuple is very fast because this is statically and immutable, and whenever you want to get any index or get any content, those are directly work with hashing. So whenever we add any content in tuple, those are directly add to the hash value or index value. Based on that we get the values.

**Bhairav:** Okay, okay. Do you know decorators?
**Jayesh:** Yeah, yeah, yes.
**Bhairav:** Can you explain me... Can you create your custom decorators?
**Jayesh:** Yeah, yes. So in Python we can create custom decorator, also we can use as a default decorator. So suppose we want to use decorator, we need to add... we can wrap those functions using any defined value and write into the wrapper class and wrapper definition. And before the calling any further next function and after calling, we can add there our own logic. So based on that that wrapper will be work. So sorry, this is that decorator will be work.
**Bhairav:** So any benefit we are getting by using decorators?
**Jayesh:** Yeah, yeah. Suppose whenever we use any decorator, suppose we want to... we writing any APIs or we writing any code, suppose we want to add in API that add log, also we want to add some retry mechanism, suppose you want to add how much time will be calculated, or middleware. So at that time we use decorator. We can create custom decorator and we use that.
**Bhairav:** Okay, okay. And if I ask you to add a parameterized decorators, what change will you do in that?
**Jayesh:** Okay, so for the parameterized decorator, so whenever we write any decorator in wrap, in that we calling that our main function, right? So at that time we add `*args` argument and `**kwargs`. That means `kwargs` args. So based on that we pass there multiple parameters and we use that.
**Bhairav:** What is that called? kwargs?
**Jayesh:** Sorry, this is `kwargs` arguments.
**Bhairav:** What is it? What is it?
**Jayesh:** Yeah, so basically there is two things: `*args` and `**kwargs`. So args are basically we pass as a parameters those are not defined or not sequentially, and whenever we pass `**kwargs` argument at that time we pass those parameters with a values. So suppose I pass as a username, and this is username, user ID. So based on that we pass parameters.
**Bhairav:** Why we use those? Why, means what is the use of this kwargs and args? What is the use of that in a function?
**Jayesh:** Yeah, yeah, yeah. Suppose we have a function, in that we are passing many parameters, but we not understand or not easy to catch. So suppose in only argument we passing argument, but this is which value is this, so based on that we use `**kwargs`...
**Bhairav:** No, no... that is not valid scenario. Can you explain me any of the scenario in which we have to use kwargs? We must use.
**Jayesh:** Okay, okay, okay. Suppose we are writing our API or any kind of function, wrapper function or logs. At that time... suppose we have API expose, so here we get from user as a some values, okay. So we accept those values in the model, so we verify here model, we validate it those values are matched with or not. So those value we matched with key-value pair. Okay, so for that we require that.
**Bhairav:** Mmm... not enough, but it's okay, you are almost there. Okay, okay.

**Bhairav:** You just mentioned, sorry, in the profile you mentioned you worked on REST API as well, right? And for that, which platform you used, which framework?
**Jayesh:** Yeah, for REST API development we use FastAPI.
**Bhairav:** FastAPI... why did you use that? I mean what is the thought process behind that to use FastAPI and not any other framework?
**Jayesh:** Yeah, yeah, yeah. So there is a simple difference. So whenever we... suppose there is three scenario: Django, Flask, and FastAPI. Okay. So Django is basically provides built-in so many... so many offers such as they provide admin panel and ORM and so many complicated things. So whenever we goes to the Flask, Flask is same as compared to the—but here we want to write from scratch whole code. And whenever we goes to the FastAPI, FastAPI provides us asynchronous... asynchronous way we are deployed using Uvicorn, so this is a better option from the Django. Also FastAPI provides us we can write our API from scratch. From start we can use our own architecture, own flow. So this is best for we deployed our only APIs. And suppose in also FastAPI provides us inbuilt documentation, or they support open API documentation. So based on that we use that, and they also validate using Pydantic. So we also validate each API response is valid or not. So this is best for...
**Bhairav:** That you can, you can use any of the frameworks, right? All these whatever you mentioned, whether it is internal or external, that doesn't give me a concrete evidence that this is better than the others. Okay, anything specific which hit you to use this one and not Flask or Django? Because Django has a complete solution, right? It will give you everything whatever you want. Why did you choose FastAPI?
**Jayesh:** Yeah, so suppose we deploying our APIs, suppose we are deploying REST APIs in cloud function or in AWS Lambda. So here we need to add as much as possible low code, low dependencies. So at that time FastAPI is best way. So based on that we use that our own or only required dependency, and this is best way, so we can use that.
**Bhairav:** Okay, okay. So you just mentioned it supports OpenAPI specs, right? So what is that? Can you explain and which version you are following? OS specs I'm talking about.
**Jayesh:** Yeah, yeah, yeah. So in FastAPI they supports inbuilt mechanism for API documentation and those supports... suppose we are using...
**Bhairav:** No, no, no. No, I am asking whether you created OS specs first and then went for—how did you follow this API development process? Did you create OS specs first and then convert it into API, or just write from scratch, you created without creating going for OS specs?
**Jayesh:** We directly create it.
**Bhairav:** Okay, okay. So while creating APIs, which standards did you follow? The naming standards and all. Can you name a few standards which you followed while creating REST API?
**Jayesh:** Okay, for naming standards, such as suppose you want to get API, so at that time we use `/users/` or `get`. Suppose you want to delete, then we use that API endpoint is `delete`, or... so based on that we do that.
**Bhairav:** Okay. Naming I mean the URL. Can you name what exactly it is called? What is URI, what are the parameters, what type of parameters you used, and why did you choose that one? How many types of parameters are there? Can you elaborate on this part?
**Jayesh:** Yeah, okay, okay, okay. So for the parameters, so in API we pass as a user ID, suppose we have a... so first of all we go to the from start. So suppose we have an API, those APIs have multiple versions. So we can manage those version along with router. So we can create as a multiple router, one is for V1, V2, and based on that each versioning we use as a those APIs. Such as we have multiple modules, so we can divide by the modules: user module, order module. And by that way, and suppose you want to get as a parameter...
**Bhairav:** No, that is fine Jayesh. I'm just asking the standards. So URL the first part, right? Base URL. Second part is you used version, right? Version V1.0 whatever. After that you used some verb, right? So after that you used actual name of the application, slash the keyword, right? What exactly your application does. This way I'm asking.
**Jayesh:** Okay, this way. So this is basic...
**Bhairav:** And what are the parameters? Before that, can you tell me what are the types of parameters and which one you used?
**Jayesh:** Okay, what are the types of parameters. So for the GET API we have GET. For the POST we can POST by using JSON data or form data or raw data. We can pass as values. And for DELETE we can pass as a query parameter. So by that way we can accept parameters.
**Bhairav:** And any other type? Another way to pass the parameter? You can pass through URL also, right? Query parameter. You can pass through headers also. So what is it called, you are passing through URL, so what is it called?
**Jayesh:** Okay, what it is called... actually this is URL...
**Bhairav:** How did you authorize? I'm going into deep now. So authentication or authorization. So can you explain how did you do this one?
**Jayesh:** Yeah, okay. So for the authentication and authorization. So basically authentication is that way, so any user come and based on that user we verified it that user is valid or not. So basically we check that using access token. So whenever user log in, at that time we create two tokens: one is access token and other is bearer token. Access token validity is near about short term, and barrier token... sorry, refresh token, we add refresh token validity is high. So based on that whenever our access token is expire, based on that refresh token we generate our access token. And those access token we pass as a bearer value, so here we authenticate. And for the authorization, we basically check this user has which role or which type of access those have that user. So for that we check role-based, or we can create multiple user role in table, so based on that we map it in backend, this is which type of user, and we check it.
**Bhairav:** Okay, okay. So you are talking about bearer based token, right? Bearer token.
**Jayesh:** Yeah, yes.
**Bhairav:** So what are the other methods? Why did you go for this one?
**Jayesh:** Yeah, so there is so many options. We can use bearer authentication method, we can use OAuth. In AP government we use Parichay, so we can use multiple options, we can use.
**Bhairav:** Yeah, so why did you choose bearer?
**Jayesh:** So bearer is best and efficient, those used by the industry standard, and so that's why we use as a bearer.
**Bhairav:** Mmm... no that should not be the answer, but yeah... okay, okay fine. That should be dependent on your requirement, right? Okay. I think we are running out of time now. Niraj, can we take a few more minutes?
**Niraj:** Yeah, yeah, no worries.
**Bhairav:** Okay, yes, we can. And you also mentioned... I just wanted to know the difference between Django—so Django and Flask, as you worked on both, right? If I ask you, you have created the middlewares, can you explain what are middlewares and can you create?
**Jayesh:** Yeah, in Django they provide inbuilt some middlewares, such as they provide CORS middleware, they provide some extra... suppose I want to create one more or any middleware, so I need to go to `settings.py` and add there as a middleware class name. So you can create your custom... yeah, yeah, for the custom... yeah, for the custom creating middleware we need to write... suppose we writing as a checking custom timing of the each API. So suppose that will be look like: class, then our class name. So in `__init__` we can get all response, and in `__call__` we can start time, and we pass this response we those we got to the our next function, so such as main API. And whenever we end, we check whatever time we checked.
**Bhairav:** Okay, okay. Can you explain like how ORM works? Means if I ask you to get the second highest salary of the employee, so can you write that query?
**Jayesh:** Yeah, okay. So using ORM, suppose you want to get as a second largest salary, so suppose we have created modules... one is for suppose employee. So based on that `Employee.objects.get`... so here we use as a relationship between employee and salary table. So we get by using joins, so we directly write as a join query and based on that we get by the condition.