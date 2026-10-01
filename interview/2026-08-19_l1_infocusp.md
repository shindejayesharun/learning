### Interview Transcript: `bandicam 2026-08-18 15-59-38-734.mp3`

**Savan:** Hello.
**Jayesh:** Yeah, hey Savan.
**Savan:** Hey, my name is Savan Patel. I've been part of InfoBeans for the past four and a half years, and today we'll be doing the senior backend engineering round. We can start with a quick introduction from your end, and then we can move forward with the questions.
**Jayesh:** Yeah, sure. So my name is Jayesh Shinde. I am currently working with Valiance Solutions. I am working as a Senior Python Lead. So I worked in that company near about 4.5 years. So my overall experience is near about 8 years. First one and a half year I worked as an Android developer, then I move to the Python developer. Currently I use in Python Django, Flask, FastAPI. For database part we mostly use MySQL, Postgres, and for Gen AI vector DBs we use Milvus. And for cloud part we mostly use GCP, AWS. Those two are based on the client requirement we use it. And for other technologies such as SQS, Kafka, RabbitMQ for event-driven communication.

**Savan:** Okay. Like, can you tell me about any high-impact projects that you have done at Valiance Solutions over your tenure of four and a half years?
**Jayesh:** Yeah, sure. So recently we completed one Gen AI based project. This is one for Government of Andhra Pradesh. So there is two scenario. One is for end citizens, and other one is for government officers. So for end customers, they provide us near about 450 websites. We scrape it daily. So we added there cron job and we run on their Cloud Run job. Based on that we scrape it. And whenever we scrape data, we chunk it into vector DBs, and we add to that vector to the Milvus DB. And whenever we want to retrieve, at that time we use LangChain, and based on that we use semantic search and show result to the end user. This is one project. And other one we developed for the Tadoba Forest in Maharashtra. So we placed near side forest cameras. So based on that cameras we get that data. So we put that data to our bucket. Whenever those data will come to our bucket, we invoke there a pipeline. So that pipeline will run on the—we use here Pub/Sub. So based on that we trigger there and we identify this image is which animal. So here we created our own model, YOLO model. So foresters officers provided us near about 200 to 300 images per species, so based on that we train it and we use it.

**Savan:** Okay, so for this project, does the feed come in the form of a video or images?
**Jayesh:** Yeah, it will come on the images.
**Savan:** And that will be put on the S3 bucket, right?
**Jayesh:** Yeah, GCP bucket. We not use AWS for that project.
**Savan:** Okay, GCP bucket. And what is the flow after that? Like how does the inferencing happen here?
**Jayesh:** Yeah, sure. So whenever any image come to our bucket, so we added there triggers. Any image come to our bucket, we added there Pub/Sub event. So we mostly use GCP. So we use their Pub/Sub event, then we capture for each camera we added their multiple subscribers, we added their multiple invokers. And whenever those image come, we pass those image path to our Cloud Run job. So Cloud Run job invoke our backend ML those we deployed on Kubernetes. So those invoke that model, we pass that image to that model, and based on that we get their result and we send alert or notification based on that image.

**Savan:** So what was the end goal of the product? Like whenever a new animal was detected you have to send out an alert or store the details in somewhere?
**Jayesh:** Yeah, so we basically store that image content or result in the DB. So we use here Postgres. And for sending alert we send via to the mobile application. So we have developed a mobile application for the end foresters. So based on the role base we send their alerts on that area any tiger or leopard is occupied.

**Savan:** Okay. And the images are continuously uploaded to the GCP bucket or like they are uploaded at a specific instance?
**Jayesh:** Yeah, we added there is a two logic. First of all in camera level we added there is a we check based on any movement happen. Suppose any movement happen then only we push that image to our bucket.

**Savan:** Okay. And yeah, you also mentioned a security backend project. Can you talk about that one? The Malaysia sovereign platform?
**Jayesh:** Yeah. So there is a project we run for the Malaysia client. So there is a scenario is that way, they want to encrypt their VMs and buckets using post-quantum cryptography algorithm. So they created their algorithm in C language. Currently in GCP officially they not support any post-quantum algorithm by default to the any encryption. So for that they come to us and do any solution. So we created that way, we created one SDK. So suppose any user want to upload any file, so first of all they need to use our SDK, based on that we run their algorithm and we encrypt their file and upload to the GCP bucket. And second scenario is that way, they want to encrypt their VMs totally using post-quantum. So for that we run that SDK whenever our VM will be start, on the on-start we added that one logic.

**Savan:** So this is about encryption of the files and VMs so that even GCP can't detect like...
**Jayesh:** Yeah. Actually currently they only provide some limited list of algorithm for the encryption and decryption, but they want to use that one.
**Savan:** Okay. And do you know where these encryption and decryption keys are stored by default for GCP?
**Jayesh:** Yeah, yes. In GCP there is a Secret Manager... not Secret Manager, we store our project keys. For the VM, there is a Customer Key Management Service (KMS). So based on that any consumer create any key, and based on that they use it.

**Savan:** Okay. You also mentioned CI/CD and DevOps. So was it a specific project or a separate thing?
**Jayesh:** Yeah, mostly I worked on the Python and cloud part. So we deployed our last six to seven projects on CI/CD, both AWS and GCP. For CI/CD pipeline, you first of all need a Git, then you need to check which way you are deploying. Suppose you deploy using Docker, then you need to configure Docker file. Our Docker file will be using a slim or low-weight image. And whenever we create any Docker file, don't use any root user, we create another user and we run it. We add their test cases, we add their security vulnerability check, then we run that. And whenever we push that image, so basically we use any artifact registry. For AWS we use ECR. So based on that we push that image. And whenever we want to use, so based on the services... for GCP suppose we want to use Cloud Run or Kubernetes, based on the we create their triggers and we pull that image and map it.

**Savan:** Do you know what is the difference between CI and CD?
**Jayesh:** Yeah. So there is continuous deployment and continuous integration.
**Savan:** Yeah, but in terms of coding, how does it differ? Like you mentioned Docker image building and pushing to ECR or GCP artifact registry. What part is CI and what part is CD here?
**Jayesh:** Yeah, so basically in CI part we continuously increment, so those are basically for the developer side. Such as we add their linting, unit tests, security scans, builds, or push that image to artifact registry. That whole flow come to the CI. And that image whenever goes to our cloud, those part goes to the CD. In that we deployed it, then we check as a health check and monitoring.

**Savan:** Okay. Do you know what kind of testing can be done for any Python service? What are the different categories of testing in Python?
**Jayesh:** Yeah. So basically we use there is a multiple testing categories. Such as we use unit testing, integration testing, and in Python we use Pytest. Based on in test folder we create multiple test cases. We create test client and we pass dummy values for some scenario and we run it.
**Savan:** So what is mocking in testing? Do you know?
**Jayesh:** Yeah. Whenever we run testing, at that time we mock it. Suppose our data is come from externally or we can't run that data at runtime. So at that time we mock data and we do our testing.

**Savan:** Okay. You can share your screen and open any Python code editor. We will try some problems first.
**Jayesh:** Yeah, sure. Is my screen visible right?
**Savan:** Yeah. I am sharing a problem in the chat. You can check that out. The second one.
**Jayesh:** Should I copy that?
**Savan:** Yeah, you can copy that to the editor.

*(Jayesh copies a dictionary flattening problem into the editor)*

**Savan:** Yeah, so you can go through the problem once, take a couple of minutes and let me know if you have questions.
**Jayesh:** Okay. So here we need to flatten our input dictionary. So dictionary contains... okay.
**Savan:** You get the idea, right? Like what we have to do?
**Jayesh:** Yeah. So here we have input. So based on that we need to check here as a key. So that key run on which time... based on that we do that, right?
**Savan:** Yes, so the key can have a value as a dictionary or a normal value like 1, 2, 3, 4. And we just want to keep the keys and values where the value is a normal value and not another nested dictionary. So that's the idea.
**Jayesh:** So first of all I create as a parent values...

*(Jayesh writes a recursive function but defines variables globally. He struggles with concatenating the keys and maintaining state across recursive calls.)*

**Savan:** The output is incorrect actually. There is no change in the value. Value stays the same. It's about the key. You have to revert the value change first, like that is not... Yeah. Now see where you are stuck. Take the example of a fixed value, let's say 4.
**Jayesh:** This is still incorrect. Value is not part of the key, right?
**Savan:** Value should not be the part of the key. What you need to see is the structure of the output first. What we want. Can you scroll up? The output dictionary says A and B both has to be there in the key, right? For the value 4, `a_c_f_g`, all four has to be there in the key. So how do you maintain the key when you are going inside the dictionary is something that you have to figure out. Your parent key on line 8 is always empty when you initialize. You have to fix that part.
**Jayesh:** Okay. So I need to pass as a root for key and next parameter value...
**Savan:** So what you are passing and what you need to pass is the only difference to solve this correctly. You are preparing the new key right? Which contains whatever your parent gave you and current key. Now you have to pass that one in your call on line 17, not... Yeah.

**Savan:** Okay. What is the time complexity of this solution?
**Jayesh:** Time complexity. So basically we run that for each item, so that will be $O(N)$.
**Savan:** Okay. I am giving another small one. You can quickly check that out.

*(Savan pastes a target sum problem: Find pairs in a list that add up to a target sum)*

**Savan:** So basically we have two inputs, one is a list and one is a fixed number called target sum. What you need to do is basically find pairs from the list such that their sum is equal to the target sum. Like 2 and 4 are a valid pair, but 2+4 is 6 so that is not the target sum. Target sum is 10. So valid pairs are 2 and 8, and 4 and 6.
**Jayesh:** Yeah, okay. So here basically we have a list, so based on that we want sum of two numbers.

*(Jayesh writes a nested `for` loop to check every combination)*

**Savan:** Okay. What is the time complexity for this solution?
**Jayesh:** For here same, actually we are iterating each element, so $O(N)$.
**Savan:** Are you sure? The validation that you are doing on line 42, `if value in nums`. That checks an element in a list. What is the complexity of checking if an element is present in a list or not?
**Jayesh:** Okay, yeah. Here we are checking with each number in `nums`, right? So it will goes to $O(N^2)$.
**Savan:** Is it $2N$ or $N^2$?
**Jayesh:** $O(N^2)$.
**Savan:** Okay. Can you think of an optimized way to do this in $O(N)$?
**Jayesh:** Actually we can try using a dictionary... or a set. But...

*(Jayesh attempts to rewrite using a dictionary but is unable to formulate the $O(N)$ lookup logic before time runs short)*

**Savan:** You can comment this out. That is fine. You have to write an API endpoint, let's say there is a table called Books in our backend. And in the frontend we want to render a paginated table of books. So you have to implement a list books API where currently it returns all 10,000 records, but we want the frontend to be able to control which page and how many items per page we want.
**Jayesh:** Yeah, okay. So basically our API will look like this URL. In GET API, we pass in query parameter... such as we pass which page number we want, suppose page number 5, and how much content for the single API... suppose limit 10. Based on that we get that.
**Savan:** Okay, and now let's say you have an SQL table. What would be the SQL query for this to get exactly those records? Let's say page number is 5 and page size is 20. Which numbered record should be returned?
**Jayesh:** Yeah, so basically whenever we write any API, first of all in backend I write dummy code... we select from Books and we add here offset. Suppose we want as a page number 1, so we set offset 1 and limit we pass limit 10.
**Savan:** So let's say example is page number 5 and page size is 20. Which records should be returned?
**Jayesh:** Each item we are getting 20 right? So we will be getting from 101 to 120 ID record.
**Savan:** Does the offset know to go towards 101 because offset only goes to 5, not 101? How does the offset know?
**Jayesh:** Yeah, but we added here offset...
**Savan:** Offset does not know on its own. You have to calculate the exact offset, like `offset = (page - 1) * limit`.
**Jayesh:** Yeah, right.

**Savan:** Okay. Cool. I think we are almost out of time. You can unshare your screen. That's all from my side. If you have any questions for me, you can please go ahead and ask.
**Jayesh:** Actually no questions. But any feedback for me?
**Savan:** Yeah, you have good experience and good technical knowledge. It's all good. Thanks, Jayesh.
**Jayesh:** Yeah, thank you. Bye.


# # # Question: Flatten the input dict.
# # input_dict = {'a': {'b': 1, 'c': {'d': 2, 'e': 3, 'f': {'g': 4}}}}
# # output_dict = {'b': 1, 'd': 2, 'e': 3, 'g': 4}

# # output_dict = {'a_b': 1, 'a_c_d': 2, 'a_c_e': 3, 'a_c_f_g': 4}

# # def flatten(input_dict, parent_key):
# #     # parent_key = ""
# #     result = {}
# #     for key, value in input_dict.items():
# #         new_key = f"{parent_key}_{key}" if parent_key else key
# #         print(new_key)
# #         if isinstance(value,dict):
# #             # print(f"retreiate- {value}")
# #             # again = flatten(value)
# #             # print(again)
# #             result.update(flatten(value, new_key))
# #         else:
# #             # print(value)
# #             result[new_key] = value
# #     return result
        


# # final_result =flatten(input_dict,"")
# # print(final_result)


# # Find all pairs in [2, 4, 5, 7, 6, 8, 10] that sum to 10.
# # Given an array arr and a target sum target_sum, return all pairs of values (x, y) where x + y == target_sum.
# # Include all duplicates if multiple occurrences exist.

# target_sum=10
# nums = [2,4,5,7,6,8,10] 
# # Output: [(2,8), (4,6)]


# def pair_sum(nums,target_sum):
#     pairs = []
#     for num in nums:
#         value = target_sum - num
#         if value in nums:
#             print(f"{num } { value} = {value}")
#             # pairs.append(num)
#             # pairs.append(value)
#             pairs.append((num,value))
#     print(pairs)

# pair_sum(nums,target_sum)

get - 
base_url/books/?page_no=1,page_size=20,


select * from  books offset 5 limit 20
101 - 120

offset = page_no * page_size
query = Books.get().offset(offset).limit(limit)


Pagination






