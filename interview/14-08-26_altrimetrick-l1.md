Here is the cleaned and formatted transcript of your interview.

**Interviewer:** Okay alright, how are you?
**Jayesh:** Yeah, I am fine.
**Interviewer:** Jayesh, where are you from?
**Jayesh:** I am from Satara.
**Interviewer:** Didn't get you.
**Jayesh:** Sorry, yeah near side Pune, it's Satara.
**Interviewer:** Actually, I am not able to hear your voice properly. I am not sure why.
**Jayesh:** Now?
**Interviewer:** Okay, let's proceed later. I'll let you know if again I face any issues. Okay?
**Jayesh:** Fine.

---

### **Introduction & Background**

**Interviewer:** Fine, so before we get into the interview process, can you quickly introduce yourself? Mainly focusing on your background with AI.
**Jayesh:** Okay. Yeah, so my name is Jayesh Shinde. I am working as a Python lead with Valiance Solutions near about 4.5 years. I worked in current organization as Python on multiple frameworks such as FastAPI, Flask, Django. In cloud-related, we worked with GCP, AWS. And database related, we worked with MySQL, PostgreSQL, and Vector DBs. And recently we completed one GenAI based project.
**Interviewer:** Mhm.
**Jayesh:** Yeah.
**Interviewer:** Okay. So how many total years of experience did you mention you have?
**Jayesh:** I have near about 8 years of experience, in that Python near about 6 years.
**Interviewer:** Okay, understood. Fine, so previously have you worked something with RAG pipelines, LangChain, LangGraph, MCP servers? Do you have any experience with any of these kind of technologies?
**Jayesh:** Yeah, yes. So we recently completed a project for the Government of Andhra Pradesh. So basically that is two scenarios. I'll overall explain the project here, okay? That project is that way: there is two modules, one for citizens and one for government officers. So for citizens, they want a citizen-facing endpoint such as a website that is globally accessible, and for government officers, they have an internal portal.
For citizens, they provide us near about 450 websites. We scrap it daily and based on that we get data, and those data we add to the Milvus DB using chunks and embeddings. And whenever we want to retrieve, we use their RAG pipeline. First of all, we implemented a RAG pipeline, then we modified it with LangChain, and those we are now using. Same this is the flow, but another flow for government officers. There is a flow that way: they created their data center, based on that we pull that values using their data center using a secure VPN tunnel. We pull data to our bucket, and whenever data comes to the bucket we invoke an event-driven pipeline method, so based on that in GCP we invoke Pub/Sub. So based on that we pass that files to the Cloud Run jobs, we extract their content, and whenever we are extracting we check which chunking method is suitable. So first of all, we use their semantic chunk, so based on that we chunk it, and we set chunk size as 756 and overflow is 100. Based on that we chunk it, also along with it we add their metadata, such as this file or this content or chunk belongs to which department or which file. We add those data, we vectorize it, and add those data to the Milvus DB.
And whenever we want to retrieve, at that time a customer asks any question, so that question we convert to text embedding vectors and those vectors we pass to our Milvus DB. So based on that we check their indexing and searching mechanisms (HNSW and BM25), based on that we check it. We get some chunks, such as top K chunks, those are the 50 or 100. So based on that we here rerank again, so those chunks are also validated. We only get those chunks and based on that—only the valid chunks, such as 5 to 10 chunks—we pass to our LLM call, and based on that we show the result. So that's how we created a RAG pipeline.
**Interviewer:** Okay, sounds good.

---

### **Section 1: DSA & Problem Solving**

**Interviewer:** Fine, so let's get started with the actual interview part. We have three sections over the session. The first section there will be a quick programming test. You'll be given an easy level DSA program and you'll have to find out the answer in Python, so that's section number one. For the second section, we'll dive into your Python basics. And for the last thing, we'll jump into the AI part.
**Jayesh:** Yeah okay.
**Interviewer:** Okay? Let's start with the programming first. Please go ahead and share your screen. Open any online Python compiler, I'll give you the question.
**Jayesh:** Sure, wait I am sharing my screen. Yeah, is my screen visible right?
**Interviewer:** It's loading here, yeah it's visible now.
**Jayesh:** This is Python compiler.
**Interviewer:** Okay. So do you have any kind of suggestions within this compiler? Does it give you code suggestions? No right?
**Jayesh:** No, no.
**Interviewer:** Okay fine then that's fine for me. The question is in the chat section, you can refer to it over there.
**Jayesh:** Okay, should I copy that one?
**Interviewer:** Yeah, you can copy and paste in the compiler.
**Jayesh:** *(Reading)* Okay, so here is an integer array, return all triplets... such that notice solution will be set not contains duplicate triplets. Input will be number of list triplets -1, 0, 1, 2 and output will be in triplets we want multiple...
**Interviewer:** The question is in the right section, you have to scroll it.
**Jayesh:** So there is all right? So this is question right?
**Interviewer:** No, right side there is the question. You did not read the complete question. If you scroll to your right side in the first line, you'll be able to understand the question. Yeah, towards that the text is hidden over there. Or else after J hit an enter. Yeah, the question is... That's what I said.
**Jayesh:** So now this is the full question right?
**Interviewer:** Yeah.
**Jayesh:** *(Reading)* Such that i is not equal to j, i is not equal to k, j is not equal to k...
**Interviewer:** Do you completely understand the question or do you want me to explain it once?
**Jayesh:** Yeah yeah, I understand it. So this is basically input string right? So based on that we need to create output that way. So this is a first list okay, so in that list we need to create a first list that contains three values okay. So that three values must be unique.
**Interviewer:** Yeah. And if we add those three values we should get the sum as zero. That is the main part of the question.
**Jayesh:** Okay okay okay I got it. So here we first of all try with creating two pointers... so here is three values right. So here we create three pointers as three values. We accept first of all that as a three pointer then we check that values are unique, not a duplicate, so check first condition. Suppose that is unique, then we will check that sum will be zero. If that sum will be zero, then we create as a first triple. Okay, then move with the next, so that's way we can do that.
**Interviewer:** Okay if it is not zero what would you do? Out of the three pointers which pointer will you move?
**Jayesh:** Yeah, so suppose there is i, j, and k pointer right. So suppose there is i pointer, so based on that any contained value is not zero, then we will check... so we will move that pointer to the next value, such as we move to the next here two, so based on that we check there.
**Interviewer:** Okay, so how many loops would you need to manage all these three pointers?
**Jayesh:** Yeah, we need three for loops right...
**Interviewer:** Three for loops yeah, nested for loops. What would be the time complexity?
**Jayesh:** So for three for loop, O of n cube.
**Interviewer:** Yeah O of n cube. That would be a proper brute force solution. To start with that is fine. But say we have like a hundred thousand numbers in this list... then what will happen? So can you think of an improvised solution?
**Jayesh:** Okay, so for that I need to think... As of now I do not remember that solution.
**Interviewer:** Okay fine leave this question away. Shall I give you one more question, can you try with it?
**Jayesh:** Yeah yeah sure sure.
**Jayesh:** *(Reading)* Okay so here is a list of string. So based on that we need to group all anagrams together into sub lists. Maybe return all output in any order.
**Interviewer:** Anagrams means words with the same set of letters. If you see the input and output you can get an idea. In the output, if you see within each sub list ACT and CAT are anagrams. Similarly STOP, POTS and TOPS are anagrams. So words with the same letters are anagrams. You have to group all the anagrams together.
**Jayesh:** Yeah okay okay okay. So here basically we check first of all we need to group okay... so here is cat and hat... we can use here set, based on set we can pass as a first item list and first item values so based on that we check that values... no set...
**Jayesh:** Yeah here we can do that way... so suppose this is our list okay. So in that list we get a first word, so in that there is three characters okay. So we check is any other word that has the same three characters, and suppose there is any three characters then we will check his characters are same, matching with other word. So suppose that characters are matching, then we create those words as a list. So same way...
**Interviewer:** Okay, so you'll take one word and compare it with the rest of the words. Is that what you're saying?
**Jayesh:** Yeah yeah yes yes.
**Interviewer:** Okay fine, that's a logical solution to do over here basically. Okay fine, what would be the time complexity in that particular case?
**Jayesh:** Okay so here time complexity will be increasing so we are doing each letter...
**Interviewer:** Just considering the words itself, for each word you'll be checking the other words right? Yeah so two for loops over there itself.
**Jayesh:** Yeah right.
**Interviewer:** Can you think of a better situation over here? Can we use any predefined collections such as in Python inbuilt collections to group the strings here that way so based on that we can optimize?
**Jayesh:** Okay, so in Python there is a dict group default dictionary, based on that we can group based on the number of size of letters words.
**Interviewer:** Based on the size of the words? Okay then we will check each character but here we again check each character right?
**Jayesh:** *(Nods/Agrees)*
**Interviewer:** Yeah checking each character is not an issue, you'll have to go through the characters at once, that should be done. I'm asking it's like if you group based on the count of letters right, say for instance in this ACT CAT and HAT that contains three letters right? But that two are unique and that third one is unique right? So based on the character length we can't validate only based on that right?
**Jayesh:** *(Agrees)*
**Interviewer:** That's right. However the worst-case condition is like you have to check the whole thing right? Say for instance both of those words have only one different character then... Okay let's do something, it's already like 20 minutes, let's keep this section on hold. We will move to the next section we will come back at the last if needed okay?
**Jayesh:** Yeah yeah okay.

---

### **Section 2: Python Core Concepts**

**Interviewer:** Sure, so let's go to your Python basics. You mentioned that past six years you have been working with Python right? So I'll just ask some basic Python level questions. The first one is like, does Python support multithreading?
**Jayesh:** Yeah, yes.
**Interviewer:** Okay, so can multiple threads run at the same time in Python?
**Jayesh:** No, directly it will not work. So Python basically blocks the GIL, so one process can run at one code. So suppose we want to run multiple threading so this is not possible, is blocked by the GIL. So in threading they shared the memory but they not work as a true parallelism. So for that we need to use async or suppose we want to use threading, so at that time we use thread with parallelism so they work as a uniquely, they bypass the GIL.
**Interviewer:** Okay, why is GIL implemented in Python? What is the reason behind GIL?
**Jayesh:** Yeah what is the reason behind the GIL... So there is only one reason: suppose we are handling any variable or any values, suppose any other variable or any content using the same access the that variable or memory, so at that time conflict will occur or sometime race condition will occur. So that's why so this is prevention for the by default added in Python. So we need to only use one thread or one process to access that one.
**Interviewer:** Sorry to ask you, can you please repeat again? Why is GIL a part of Python, I did not get you.
**Jayesh:** Yeah, so in Python, first of all we need to think how Python working. So in Python whenever we create any variable, so that create a variable name and value. So that value will be stored in the heap, and that variable name stored in the stack okay. So whenever we reference that variable to another variable, in memory value will be same. So it will be pointed to the same memory location. But whenever we see, at that time reference count will be more, such as +1 reference count. And whenever we not use it or suppose we close this function and we not use it, at that time Python automatically removes that reference counting and based on that this will be work. So suppose we are doing reference counting and there is a circular reference counting will occur maybe sometime. So that's why for the prevention we need to only Python program only access the one class or one variable at only one time.
**Interviewer:** Okay understood okay. Fine. So what are decorators in Python?
**Jayesh:** Decorators yeah in Python... suppose we want to create any decorators so we create using a wrapper definition. Suppose we want to create a decorator in Django or Flask, suppose we want to use logging, authentication, so we create a decorator and use it as a middleware. So five decorator is required? Suppose we have some predefined functions or classes so we don't change logic, also before and after we need to add some logic of that function. So for that we use decorators.
**Interviewer:** Okay I'll give you a task, can you quickly write a decorator example? Will you be able to do that?
**Jayesh:** Yeah yeah sure sure sure.
**Interviewer:** Okay, so write me a decorator to retry a function for X number of times.
**Jayesh:** Retry a function X number of time okay.
**Interviewer:** Yeah how many times the function should be retried will be passed as a parameter only. Okay it will be different for different functions. So I need a decorator for this.
**Jayesh:** Okay. *(Begins typing)* So this is our main function. So here we are passing as a number. So this is our function. And here is wrapper method so based on that we accept... So here I am only writing for the reference. So here we are doing for the before and here is after. And here in between we are calling that function okay call function, but we required n number of times okay. So here I use a for loop...
**Interviewer:** Is it done?
**Jayesh:** Yeah.
**Interviewer:** Okay. So say for instance retry generally will happen when there is some kind of error in the function right?
**Jayesh:** Sorry?
**Interviewer:** Retry generally will happen only when something fails in that function, whenever there is an error or bug in the function flow we may have to retry it right?
**Jayesh:** Yeah yeah yes yes.
**Interviewer:** Does your code work for this case?
**Jayesh:** Okay yeah yeah yeah. So for that we use try-catch, so we do with try-catch block. So we need to manage that condition in another function with the try-catch, so based on that we work it.
**Interviewer:** Okay fine. Going to the next question. What are generators?
**Jayesh:** Generators yeah... suppose there is a large number of list we want to iterate or handle. So at that time we use generator, so based on that that contains next keyword based on that we access it. Based on the generator we not load whole list to the memory. We only access, we only store some kind of position or some required content to the memory.

---

### **Section 3: AI & System Architecture**

**Interviewer:** Okay fine. Let's go to the AI part now. Starting with RAG because RAG is your primary context okay fine. So why do we generally use RAG? What's the necessity of RAG?
**Jayesh:** Okay why we use RAG. So basically so there is retrieval argument and argument generation *(Retrieval-Augmented Generation)*. So basically in RAG there is multiple sub parts. RAG start with what kind of our data. So previously whenever we do MySQL or any kind of DB we directly hit Python queries right and we get directly answer. But here we are doing with an unstructured document okay. So for that, unstructured things we need to convert into the vector, so vector internally uses mathematical conditions to check the scores or semantic patterns based on that they create as a collection. Whenever we add our data they create similar words to the same place and they add some values.
So in RAG whenever we add any data, first thing is what kind of our data. Data maybe PDF, Excel, image. So first of all we need to extract the content of that data. So for that we use anything, so in LangChain we use inbuilt extractor... for PDF PyMuPDFLoader we use that, for Excel we use open CSV. Suppose we want to use custom then we use directly custom libraries. And whenever we doing with our in our project we are facing issue with content extraction okay. So here we tried with some documents those are the hand written those are the not properly getting as accurate value or suppose that contains as a table. So at that time we do with LLM call so we extract a content. So first of all we extract the content then we chunk it. So why we chunk it. So suppose we have a data so we can't add whole data into the single time. So suppose we have a data so we chunk it into different...
**Interviewer:** Jayesh one second, sorry to interrupt you. I think you have misunderstood the flow actually, the flow that you are explaining is how a particular RAG system works, I'm fine with that. What is my question is that why do we choose RAG? What is the necessity behind RAG if say we have some unstructured data like you said, we can train an LLM with that particular data itself and directly the LLM can directly answer our questions right? Why are we going for RAG? That's my question. Any LLM or be it any SLM we can train with our data, say you have like 100,000 documents you can train a small language model with all those 100,000 documents and whenever you ask questions it will give the data based on the documents that you have given. When this is possible why are we going for RAG? When fine-tuning is possible why RAG? That's my question.
**Jayesh:** Okay fine-tuning is possible okay. So our data is own data so we directly call with LLM, so LLM has no memory and those have a limited or old memory context. So suppose we want to train with our own data, at that time we add those data and we tune it based on the prompt so we add there as a user prompt we add as a system prompt also we create as a multiple agent or we create as a single chain. So based on that we do that.
**Interviewer:** Okay fine so yeah pretty much that's it from my side Jayesh. Yeah that's it from my side. Do you have any questions in return for me?
**Jayesh:** No.
**Interviewer:** Okay fine then thank you so much for your time. Thank you, have a good day.
**Jayesh:** Yeah.