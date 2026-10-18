Here is the transcript of your interview based on the provided audio recording:

---

### Interview Transcript

**Interviewer:** Yeah, hi.

**Jayesh:** Yeah, hi.

**Interviewer:** Okay, let's wait for Sandhya to join.

**Jayesh:** Yeah, sure.

*(Audio pause / background noise)*

**Interviewer (Sandhya):** Yeah, hi.

**Interviewer:** Okay, no problem. Thank you.

**Jayesh:** Thank you.

**Sandhya:** Hi Jayesh, I'm Sandhya here.

**Jayesh:** Um, actually, your voice is not getting properly—actually getting, but not as louder.

**Sandhya:** Is it clear now?

**Jayesh:** Yeah, yeah. It's now clear.

**Sandhya:** Yeah.

**Jayesh:** Yeah, okay.

**Sandhya:** Yeah, Jayesh. I should call you Jayesh, right?

**Jayesh:** Yeah, yes, yes.

**Sandhya:** Okay. Yeah, could you introduce yourself?

**Jayesh:** Yeah, sure. So, my name is Jayesh Shinde. I have nearly about 8 years of experience. So, in that 8 years, I mostly worked on backend side, cloud, and some GenAI-based applications. So, in Python, mostly I use FastAPI, Flask-based applications, Django, in REST APIs we developed that and along with microservices. So, for that communications, we used Celery, Redis, and asyncio-based communications. For databases, we mostly use MySQL, Postgres, and one GenAI-based—GenAI-based, we used Milvus-1. And for cloud part, we used AWS and GCP; in that, we used CI/CD pipeline, Kubernetes things, and many other things. And I have also GenAI-based experience. So, in GenAI, we used LangChain, LangGraph, RAG pipeline, embedding, and for vector databases, we used Milvus-1. And I have also team lead experience, so that's near about two year. So, I handled near about seven to eight team members as a Python backend developer.

**Sandhya:** Yeah, good to hear on this.

**Jayesh:** Yeah.

**Sandhya:** Yes. On the scale of 1 to 10, how do you rate yourself for the Python?

**Jayesh:** 1 to 10 will be 8 to 9.

**Sandhya:** Okay. Good. Have you ever worked on the Whopher project?

**Jayesh:** Which one?

**Sandhya:** Whopher, Whopher.

**Jayesh:** Whopher?

**Sandhya:** Yeah.

**Jayesh:** Um, no.

**Sandhya:** Okay. Have you ever worked on the bank—

**Jayesh:** We have some client of banking. So, not as directly, but but we integrated some kind of things.

**Sandhya:** Okay. Yeah. Let's go into the technical round.

**Jayesh:** Yeah, okay.

**Sandhya:** Let's start with basic...

*(Coding / screen sharing discussion setup)*

**Jayesh:** Yeah, so I need to write a code or only need to explain?

**Sandhya:** No, no, just just brief. We will go into the coding later.

**Jayesh:** Yeah, yeah, okay, okay. So, lists are basically those are the mutable things. That means we can change list on item or we can modify things. So, list allow as a duplication and that support as indexing, or suppose we want to get item by the list, so at that time we use at that time we use as a indexing. And for the tuple are basically immutable things. So, so whenever we initialize the tuple, so at that time those value we assigned, so that only value we can access. After that we can't modify, so they not allow as a duplication. And tuples are are are the faster than list because tuples are the use as a fixed size of memory. So, whenever we create as a tuple and as we compare to the list, so list create as a variable memory. So, so they add as some extra memories as a buffer. So, suppose we want to add add any some kind of item or at that time they use it. So, that's why tuple is faster. Then goes to the dictionary, dictionary contains key and value based. Suppose we want to add some kind of data in key and value, so this is mutable things. So, we can add so basically here key are are a unique. So, based on that key we find any any value. So, this is easiest way. So, suppose we have multiple values and at that time so we get value based on the key directly.

**Sandhya:** Okay. What are the exception techniques in the—

**Jayesh:** Yeah, so basically in Python we write any exception, so we use try block. In try block we catch it. In except block we accept the suppose any exception will be cause, we accept there and we also add there else block. In else block we find out whatever things we can do. And finally block suppose all the things are the not working, then finally will be always will be work.

**Sandhya:** Okay.

**Jayesh:** And suppose we want to create any custom exception, then also then also we can create suppose we are dealing with banking, right? So, at that time suppose we have insufficient balance, so at that time we create class insufficient balance, those we extend with exception and those we use anywhere. Not as anyone where we use that. So, we use at raise and then those class name.

**Sandhya:** Okay. So, can you explain—

**Jayesh:** Basically, decorator is some kind of function those we can those we modify without changing the code. Suppose we have a function, so before the function and after the function we add some kind of logic. So, decorator we define decorator by the two way as a definition way at that time we use wrapper, and second is class based. So, at that time we use init and call method, so based on that we call the decorator and we run that. So, basically we use decorator in FastAPI or Django in suppose we want to authenticate or add log, yeah at that time we use decorator.

**Sandhya:** Can I give you one scenario question?

**Jayesh:** Mhm.

**Jayesh:** So, here is we can define flow that way. So, this is our processor that process work in background. So, first of all we create as a create first API as a create job. In that API we get get as a whatever things we want to create a job and in that API we return as a job ID. So, we create as a unique job ID, so we store that value in so here we create as a microservices-like thing. So, we use Redis for shared communication or we can use any DB, so where we can put as our job ID and based on that whenever next time next query will be user hit for based on the that that job ID I want to get as a status, so first of all we check that that job ID in Redis. So, based on that suppose that that job ID is already exist then we go to the our that job microprocessor service where we deployed such as suppose we deployed on SQS or any Celery things, so at that time we check that job ID that status and we return it.

**Sandhya:** Yeah, thank you, Jayesh.

**Jayesh:** Mhm.

**Sandhya:** Can you share your screen now? We will go for the coding.

**Jayesh:** Yeah, yeah, sure, sure, sure.

**Jayesh:** Yeah, is my screen visible, right?

**Sandhya:** Yes, yes.

**Sandhya:** So, I have a text word—

*(Coding/LeetCode style problem solving session begins)*

**Jayesh:** Okay, okay. So, here we need to get check. Okay, I need to create for loop, so here we want to iterate okay, first of all I want to check here duplicates. So, I create duplicates as a list, okay, and I am adding here in, in, in list. So, first of all I want to check here duplicates. So, I create duplicates as a list, okay. And I am adding here.

**Sandhya:** Can you modify it a little bit like also list tell me like how many times the numbers are—

**Jayesh:** Okay, okay. So, here and make it unique, okay, while reporting one mate came this time, two came this time.

**Jayesh:** Okay, yeah, right, right. Now here we want to do this that way. So, we need to count, right, repeating counts. So, at that time we use dictionary.

**Jayesh:** Or I keep as same contains and duplicates as a dictionary, okay. So, in that suppose duplicate sort of server check, no no no no no, I won't want you to print only the duplicates, right? Why six and 38 came?

**Jayesh:** Six? Okay, oh yeah, yeah, okay, okay, okay, got it, got it, got it, got it. So, I need to add here as a condition.

**Jayesh:** Otherwise, I can do, I iterate here, okay. So, in one first initially we get as a one value, okay. So, we need to keep first one also. Oh, okay, I will create another loop.

**Jayesh:** For count in duplicates, duplicates, numbers, count, that so your number is greater than one, okay. Then we add in duplicates.

**Jayesh:** And so duplicates.

**Jayesh:** One, two, three.

**Jayesh:** One, two, three.

**Jayesh:** Okay, okay, okay.

**Jayesh:** Maybe I will,

**Sandhya:** Can you modify it a little bit like also list tell me like how many times the numbers are—

**Jayesh:** Okay, okay.

**Jayesh:** So, here and make it unique, okay, while reporting one mate came this time, two came this time.

**Jayesh:** Okay, yeah, right, right. Now here we want to do this that way. So, we need to count, right, repeating counts, so at that time we use dictionary.

**Jayesh:** Or I keep as same contains and duplicates as a dictionary, okay. So, in that suppose duplicate so server check, not having a frequency, I check with as a duplicates of here iterate with dictionary, so we have two value.

**Jayesh:** No, this is a list, okay. So, we use a number and for that number how many count, okay.

**Jayesh:** So, 2 + 1, so based on that we get as a multiple count maybe, and we can't get as a okay, okay, okay. Initially value may be we are not getting duplicates, sorry. Not get here as numbers.

**Jayesh:** So, initially we get duplicate value, so assign is okay, okay.

**Jayesh:** Like number four.

**Jayesh:** Oh, sorry. I have to replace here.

**Jayesh:** Okay.

**Jayesh:** One two time, two three time.

**Jayesh:** Yeah, uh, we got it. So, uh, here we use as a dictionary. Uh, so in dictionary, No, no, no, no, no, I won't want you to print only the duplicates, right? Why 6 and 38 came?

**Jayesh:** Six? Okay, oh yeah, yeah, okay, okay, okay, got it, got it, got it, got it. So, I need to add here as a condition.

**Jayesh:** Okay, so otherwise I can do, I iterate here,

**Jayesh:** Okay.

**Jayesh:** So, in one first initially we get as a one value, okay.

**Jayesh:** So, we need to keep first one also.

**Jayesh:** Oh, okay, I will increment another loop.

**Jayesh:** For count in duplicates, duplicates, numbers, count, that so your number is greater than one, okay. Then we add in duplicates.

**Jayesh:** And so duplicates.

**Jayesh:** One, two, three.

**Jayesh:** One, two, three.

**Jayesh:** Okay, okay, okay.

**Jayesh:** Yeah, uh, we got it. So, uh, here we use as a dictionary, uh, so in dictionary,

**Jayesh:** Uh, so also we want as a right, okay.

**Jayesh:** So.

**Jayesh:** Yeah, uh, one comes, uh, two time, uh, two come three time, uh, three two time, four two time.

**Sandhya:** Yeah, okay, Jayesh, yeah, good one, thank you.

**Jayesh:** Mhm.

**Sandhya:** So, just we will close this interview.

**Jayesh:** Mhm, sorry?

**Sandhya:** Yeah, we will close this interview with this, thank you.

**Jayesh:** Yeah, yeah, okay, okay, okay, perfect, perfect.