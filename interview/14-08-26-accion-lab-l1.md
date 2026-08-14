Here is the complete and structured transcript of your interview with Accion Labs.

---

### **Introduction & Background**

**Interviewer:** Yeah, fine. Hi Jayesh, good afternoon.

**Jayesh:** Yeah, good afternoon.

**Interviewer:** Could you please briefly introduce yourself with your current project and tech stack?

**Jayesh:** Yeah, sure. My name is Jayesh Shinde. I am currently working with Valiance Solutions near about 4.5 years. I have near about 8 years of experience, in Python near about 6 years. I worked in Python with Django, Flask, FastAPI. Also worked with event-driven processes such as SQS, Pub/Sub, Kafka, RabbitMQ services we worked. And for the cloud perspective, I worked mostly on GCP and sometimes based on the client requirement we worked with AWS also. Recently, we completed one GenAI-based project, so I have also knowledge based on that. And for the database part, we mostly use MySQL, PostgreSQL, and for the vector databases, we used recently Milvus.

**Interviewer:** Yeah, thank you. Thank you for your project introduction. As you know, it's a Python developer role, and for this role it required Python development, Django, HTML, CSS, JavaScript, REST API, and all these things. So total how many years of experience do you have?

**Jayesh:** Total 8 years of experience. Initially, the first 2 years I worked as an Android developer, then I worked as a Python developer, so near about 6 years of experience in Python.

**Interviewer:** And what about GCP? Do you have knowledge in GCP also?

**Jayesh:** Yeah, yes. GCP near about 4 to 5 years.

**Interviewer:** Okay.

---

### **System Design, Backend & Database Optimization**

**Interviewer:** In that case, we can start the discussion. Let's suppose there is a large file, like a 50GB CSV file, that need to be validated, processed, and finally loaded to your target table. As I said, it's a large file, so how do you process it efficiently by using Python?

**Jayesh:** Okay, so here is multiple scenarios we can do. This is a large CSV file, so for that we process that file via chunks. Whenever we read that file, we divide into chunks. Programmatically we use async, based on that we read that file, we chunk it. Whenever we read it, we write code that way: we read with the `with` keyword so they check or validate if any exception comes or not. We read line by line by using the generator, so we use `next`. Based on that, we read this properly. And suppose this file is CSV or any file, at that time we use Pandas or NumPy. Pandas and NumPy have inbuilt options that handle files efficiently by using chunks and batching.

**Interviewer:** Let's suppose, as you said, you'll make it multiple chunks. After doing multiple chunks, if you go one by one, it will take more time to complete that process. So what are the Python features would you use to process it faster?

**Jayesh:** Yeah. Whenever we create multiple chunks, that multiple chunks we pass to multiple processes. So we create multiple processes or multiple threads based on our requirements. Suppose we are using a thread pool, this is efficient based on our requirement and scenario. We use that and process that multiple chunks simultaneously.

**Interviewer:** Let's suppose you have a Django application with multiple business modules, complex database relationships, high API traffic, and some endpoints are taking several seconds to respond. How do you troubleshoot and optimize that application?

**Jayesh:** Yeah, sure. So here is two points or multiple scenarios. First of all, we check in our code if we added logs or not. Suppose we not added logs, then we add logs, we add timer modules or middleware. Based on that, we track which API is getting more time. Suppose our code is deployed, then we check on GCP logs which APIs are getting slow. Then we will find out which API is slow, then we check the code of that API and why this is causing latency. There may be multiple scenarios: suppose our database queries are getting slow, or our DB is slow, or we are using Cloud Run or services that are running slow. We check which scenario it is and based on that, we solve it.

**Interviewer:** So how do you identify the $N+1$ queries?

**Jayesh:** Can you repeat once?

**Interviewer:** $N+1$ queries. You know $N+1$ problem?

**Jayesh:** Yeah, yeah. In database, suppose $N+1$... Suppose we have many users, so we create sessions. Suppose we create session one user for one. So here the issue is that way: suppose there is so many users creating connections, so there is limitations on database side. There is limited connections. So we create a connection pool. That's why we create a connection pool, and based on that we create a connection and use that. Whenever we utilize our connection and getting the response from DB, we need to close that connection. Based on that, we handle $N+1$ query operations.

---

### **Frontend & Full-Stack Scenarios**

**Interviewer:** Let's suppose there is a web application that works correctly functionally, but it has inconsistent layout across browsers and screen sizes. How do you redesign that front-end structure by using HTML and CSS?

**Jayesh:** Yeah, okay. Our back-end is working fine and the issue is only on front-end side. So we check the CSS. For CSS, we check responsiveness. In some browsers it is working fine and some browsers not working fine, so we check browser compatibility—if any user is using an old browser, or we check if this browser supports JavaScript or not. We check that, and based on that we solve the issues.

**Interviewer:** Okay. Let's suppose there is a dashboard, and that dashboard makes multiple API calls and becomes slow and unresponsive when displaying large datasets. How do you improve that front-end if that is in JavaScript?

**Jayesh:** I can't get it, can you repeat once?

**Interviewer:** I said there is a dashboard that is making multiple API calls and it's slow.

**Jayesh:** Yeah. Suppose we have one page that contains multiple APIs call in JavaScript or React. We do that way: in front-end, normally all APIs we run one by one or simultaneously based on the response. Here we create a back-end API client, and based on that we invoke the service so this request will go only to that back-end configuration defined in the front-end. Also, suppose we have multiple APIs, those APIs that are required first time, we run that API, then necessary APIs we run after later. Based on that, we reduce the latency. Whenever we try at the first time, there is so many APIs, so we reduce the APIs or we can use batch-wise APIs using `Promise.all()`, so we get all APIs response as once. That way we can do.

---

### **Architecture, API Design & Testing Strategy**

**Interviewer:** Let's suppose you need to design a REST API for an enterprise order management system that should support thousands of concurrent users and multiple client applications. How would you design that resource, HTTP methods?

**Jayesh:** It's on backend side, REST API?

**Interviewer:** Yes, API development side, REST API.

**Jayesh:** Okay. Suppose we are developing REST APIs with simultaneously so many users. We can deploy that application using Django, or we can directly use AWS Lambda or GCP Cloud Functions. Basically, they run based on the request. Whenever any user hits the request, based on that we add limitation—for one instance we allow only 80 requests or by percentage. Based on that, it is more scalable.

**Interviewer:** Okay. Let's suppose there is a critical Django REST application that has very slow test coverage and frequent regression after release. How do you establish that testing strategy like using pytest, unit test?

**Jayesh:** Okay. Suppose we have deployed application and then we check dependencies. We check based on which frequency or regression gets the issue. Based on that, we use `pytest` or `pytest-django`. First of all, we check all logics defined in the API whether they are working correctly or not. Then we cross-verify all our logics, and we check our CI/CD pipeline if all things are working or not. We check all middleware, authentication, and we need to check all the scenarios and edge cases. Based on that, we check that.

**Interviewer:** So how do you test external API failure and asynchronous code?

**Jayesh:** External APIs?

**Interviewer:** Yes, external API failure.

**Jayesh:** For external API failure, basically first of all we check external API using open/close principle *(Circuit Breaker)*. We hit two or three times; suppose this API is getting failed, then we close that connection. After a few times, we recheck again; suppose that API is again getting failed, then we close that connection. That way we check.

---

### **Agile, Requirements & Client Management**

**Interviewer:** Okay. Let's suppose... you have worked with Agile methodology, right?

**Jayesh:** Yeah, right.

**Interviewer:** Let's suppose a product team frequently changes requirements during development and it's causing unfinished features, production defects. As a senior developer, how do you handle such a scenario?

**Jayesh:** Okay. If frequently changes will come, typically we check short changes—whatever short change will come, who is responsible for short change. We mainly focus that we don't disturb our working flow. Based on that, we run that and we deploy to a test environment. First of all, we try and test on that environment, then we will move to our prod.

**Interviewer:** So will you accept that new requirement if the requirement is changing frequently? If you are midway and they are again changing the requirement, will you accept the changes?

**Jayesh:** Suppose client is saying this is important and we need to achieve that, we need to do that. But if we need to change a lot, at that time we ask customer that we need some time as this is complicated. Based on that, we get time from client and we do that.

**Interviewer:** Okay. Let's suppose a business application need to work consistently on desktop, tablet, and mobile devices. You need to design an approach for responsive implementation using CSS Grid and Flexbox. How do you design it?

**Jayesh:** From front-end side, right?

**Interviewer:** Yes, front-end.

**Jayesh:** For front-end side, which framework we are using is main scenario—whether normal HTML/CSS, React, Flutter, or Vue.js. Based on that, we check responsiveness. We check based on Flexbox in HTML/CSS. Also, we check the device size using media queries (`@media`), we check device size ratio—based on fixed device size numbers, suppose 1200px for desktop, 720px for tablet, that way we check.

**Interviewer:** Let's suppose your client is asking for an immediate resolution while your development team believes that issue needs more investigation. How do you communicate with client or internal team?

**Jayesh:** They want immediate things, so here we say to the client: "You want it immediately, but this may cause an issue. This may impact our running product or create bugs." Based on that, we get more timeline, and we clearly communicate with client why this is getting difficult, and based on that we check that.

**Interviewer:** Okay. Let's suppose you are responsible for a Django enterprise application with JavaScript front-end and REST API. The application has 50,000 users, traffic is increasing, slow API response time, intermittent production failures, and frequent UI issues on mobile devices. The client also wants a new feature delivered every two weeks without compromising stability. How would you assess the existing application and propose an improvement plan covering Python, Django, API performance, and JavaScript?

**Jayesh:** Can you repeat once in short?

**Interviewer:** In short: 50k users, traffic is increasing, slow API response time, production failure due to slowness, frequent UI issues on mobile, and client needs new features every two weeks.

**Jayesh:** First of all, our running application is getting issues, so we check why this is getting slow in our running APIs. When 50,000 users come, at that time getting latency. This is majorly on DB side, so we check DB latency, DB logs, and check which query is getting slow. Based on that, we optimize that queries. If that issue is not on DB side, then we check where we deployed our application—Kubernetes or Cloud Run—and check their logs.

For front-end getting stuck and slow, the main reason is APIs getting slow. Based on that, we add a loader, animation, and in backend side we add Redis or cache. Based on caching, user gets response properly without UI lag.

For the second part where client wants new requirements every two weeks: we do development in separate branches. Bug fixes go into separate branches, tested properly, then moved to dev, then prod. New features are created in new branches, tested locally, then moved to dev. Based on that branching strategy, we tackle that problem.

---

### **Live Coding Task: Retry Decorator**

**Interviewer:** Okay, could you please share your screen?

**Jayesh:** Yeah, sure.

**Interviewer:** Just open Notepad.

**Jayesh:** Notepad, okay. Yes.

**Interviewer:** I posted one question: you need to implement a retry decorator with configurable retry count, exponential backoff, and exception handling. You can take any assumption or example.

**Jayesh:** Okay. So here I need to implement retry decorator with configurable retry count, exponential backoff, and exception handling, right?

**Interviewer:** Yes.

*(Jayesh writes the code in Notepad)*

```python
import time
from functools import wraps

def retry_decorator(max_retries=3, backoff_factor=2):
    def decorator(func):
        @wraps(func)
        def wrapper(*args, **kwargs):
            attempt = 1
            delay = 1
            while attempt <= max_retries:
                try:
                    print(f"Attempt {attempt}: Executing function...")
                    return func(*args, **kwargs)
                except Exception as e:
                    print(f"Exception occurred: {e}. Retrying in {delay} seconds...")
                    if attempt >= max_retries:
                        print("Max retries reached. Raising exception.")
                        raise e
                    time.sleep(delay)
                    delay *= backoff_factor
                    attempt += 1
        return wrapper
    return decorator

```

**Jayesh:** Yeah, completed logic.

**Interviewer:** You're passing arguments, right? Maximum count...

**Jayesh:** So here we check maximum count and based on that we run that.

**Interviewer:** You have written that `if attempt >= max_retries`... is this correct?

**Jayesh:** Yes, that is correct because we are attempting maximum count here.

**Interviewer:** How many times it will be executed?

**Jayesh:** It will execute up to `max_retries` times.

**Interviewer:** `max_retries`, are you defining anywhere?

**Jayesh:** Yes, here we are getting value as parameter `max_retries`.

**Interviewer:** Okay, this is your parameter. Okay, fine. I got it. You can stop sharing now.

**Jayesh:** Yeah, okay.

---

### **Closing & Candidate Questions**

**Interviewer:** So I am done from my side. Do you have any questions for me?

**Jayesh:** Yeah, this position is for which profile?

**Interviewer:** It is a Python role, but it is a combination of full stack as well. There is JavaScript, REST API, HTML, CSS, Django, all these things are there.

**Jayesh:** But HR said GCP part also required, right? Or cloud part?

**Interviewer:** If you have cloud knowledge it is fine, but as per the JD it's a mix of Python and Full Stack (CSS, HTML, Django).

**Jayesh:** Okay, yeah.

**Interviewer:** Okay fine then, I'll update my feedback. Thank you for your time, have a good day.

**Jayesh:** Thank you.