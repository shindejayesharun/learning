Here is the full interview transcript for the file **bandicam 2026-08-04 15-00-51-225-infosys-hsbc-l3.mp3**:

**Guru:** Can you hear us?

**Jayesh:** yeah, yeah, yes.

**Guru:** For you?

**Jayesh:** Yeah, I'm fine.

**Guru:** Okay, I'm getting an echo do you have proper headset... I don't know if I speak... Okay, I think it is okay, but there is still an echo to some extent. We will try, I mean we will try to progress, but if it is unbearable, if I can't understand what I am asking, then you need to use a proper headset actually, because it might be coming through your laptop mic. Maybe thanks for your time, maybe we will quickly start with, I am here for only 45 minutes, Pawan will continue, Pawan is my colleague, we both work in the same organization, same team. And this role is essentially for Pawan's pod as a DevOps Infra Engineer. I am overseeing multiple pods, so I will support Pawan in the hiring progress, yeah. So maybe we can start with your initial introduction and then I will also introduce myself and Pawan, and then I will explain about the requirement for this role. And then we will go through some technical discussion, yeah.

**Jayesh:** yeah, sure, sure. so first of all thanks for the yeah. So my name is Jayesh Shinde, so I have around 8 year of experience in software industry. So we focus on mostly in Python backend development. So I developed fast API, Django based, and Flask based applications and also I we used cloud applications, so mostly we used microservices, we used queues such as we used RabbitMQ, we use SQS, we use PubSub, that services we use, and for database part actually we use mostly MySQL, PostgreSQL, NoSQL DB, and for AI project we use Milvus for that one. So this is overall part.

**Guru:** So what is your role if we need to explain?

**Jayesh:** yeah, yeah. so this is Python Lead Developer.

**Guru:** And I got your profile as a DevOps Infra Engineer with Python Engineer. So what is your current day to day activities is it more Python focused or more DevOps Infra focused?

**Jayesh:** no no it's combine one. so Python one also I contribute and also I contribute on DevOps part. So I also knowledge of CI/CD pipeline deployment all the things actually we used so many services in GCP AWS such as we used Cloud Run, Kubernetes, Docker, Gemini Enterprise, that services we are used.

**Guru:** Okay. Okay. So that's fine. I think it good combination. So quickly, myself Guru, I work as a basically a program manager taking care of multiple programs. One among them is what Pawan is a tech lead for, which is essentially a combination of services for credit decisioning, yeah. Now from this role point of view, we were looking at replacing our existing contractor who will be leaving us because of the tenure, he has completed 5 years and as per the legal requirement in India, we have to release that person. That's where... hold on I think somebody is trying to enter... I admitted him. Okay. So this is essentially more focused infrastructure management role along with regular DevOps etc. But since most of our services are Python based, we were looking at somebody who is closely aware of Python, plus there are a lot of legacy services that we have which are Java oriented. So essentially we will continue to migrate Java services to Python and finally demise the Java services. But this role essentially more focused of a infra engineer with hands on exposure to Python or Java type of services, that was the expectation. Hi Ashutosh.

**Ashutosh:** Hi. Sorry for joining late Guru.

**Guru:** No problem, we just kick started with a brief introduction. If you wanted to do your validation process you can do.

**Ashutosh:** I'm just waiting for a couple more guys basically. Okay I mean if you could do the validation like ID validation etc then you guys can drop on and we will focus more on the technical discussion. Sure, sure. Okay, okay, yeah.

**Guru:** No, I think you can continue. Sorry, I think I probably misjudged another call as this call. Sorry. No problem, yeah, yeah. Pawan you may want to go with a brief introduction before we progress.

**Pawan:** yeah sure Guru. Hi Jayesh, this is Pawan. Currently I am a tech lead for one of the program which basically it is like credit decisioning where we have like multiple systems involved. And based on our like business logic we will be like ultimately providing the decision whether any particular application can move forward or not. But this have multiple applications currently and there are multiple technologies involved like Java and Python as Guru mentioned. Yeah, we are looking for like DevOps, hands on DevOps person with good experience in like IKP and all the Kubernetes platform and different type of bits and all that. Yeah. I think Guru we can start.

**Guru:** Yeah. Yeah. Thanks Pawan. So Jayesh in the next maybe 45 minutes, 45-50 minutes, we will potentially do a bit of technical deep dive. Intent is not to look at your skills, intent is whether our role, what our role requires, whether you have those capabilities, yeah. Possible that you match, your skill sets match the role or your skill set do not match the role, yeah. So that's the intent, not to justify or not to validate your skills, not to validate your approach etc. It is more about what our role is in demand, whether you justify that role or not. Positive or negative it doesn't mean that we are undermining your skills, yeah. It is basically to validate the role and your skills, yeah. So with that, because our all our services are completely deployed on our internal internal Kubernetes environment, because these are pretty sensitive services, as you can imagine this is about automated credit approval system, so very sensitive data, very sensitive services. So whatever we discuss here, we will try to keep it as generic as possible. Again Pawan let's not go specific to any of our services, we'll try to avoid specifics, we'll keep it as generic as possible, yeah. But this discussion will be heavily towards Kubernetes and your release management, your deploy management. Your frozen... Yeah, you can... So maybe we can start with what is your exposure for Kubernetes based infrastructure, how did you manage anything of that sort, if so can you give us a brief introduction about what you managed, how you managed your Kubernetes clusters?

**Jayesh:** yeah, sure. so in Kubernetes so basically we manage the clusters so we manage based on the Terraform so we manage as a Terraform classes, so based on that we generate cluster we create, so we do that way we create multiple nodes, multiple pods, also we do that way we create multiple cluster and one cluster can be communicate with each other so for that we used there there is a something kind of things so based on that we do that.

**Guru:** Okay, so let's take a hypothetical situation, you have a new service, new application to be deployed. So what are all the things you do? let's say Pawan's team has given you access to GitHub where the source code exists and that's a simple Fast API based microservice which connects to database, yeah. And they have tested it, it's all working fine. Now you have to basically deploy this onto one of our Kubernetes cluster. So what are all the activities you do?

**Jayesh:** yeah, sure. so first of all our code is present on git so based on that we create we create as a GitHub action, so so based on that suppose our code is depend on GitHub, so we create as GitHub action suppose our code on bitbucket, so there is two option we need to create as a one admin token and one read token, so based on that that two tokens we need to add on the GCP, so based on that we need to create their host and whenever we create host, in code level we need to we need to add as a docker file, so in docker.dot file we use as a image, those are the lightweight, so we can use as a python slim image any version so after after that we move our code to the copy and then we install our requirement.txt file based on that we add that command, we add we add their database connection suppose we are connecting with the database so we add their cloud auth proxy setup, see we all we all this do this setup in docker file, based on that we create as a docker file this docker file we push we push to the artifact registry and whenever we got there is a artifact registry image path we we get that path and those path based on that we create as a first of all we create as a Kubernetes cluster and we set as a name and that things and then we add as a pod how many pods we want, how much CPU memory and what is configuration, we setup there networking things also on the pod we setup their services for the pod, those are the things we are setup and then we then we deploy it.

**Guru:** Okay, we'll go step by step. let's start with the dockerization. So what guidelines you will use? How do you define a docker file? What is the approach?

**Jayesh:** yeah, sure, sure. so first of all so whenever we define as a docker file so that docker file on we use as a lightweight image so this is one requirement so this is one guideline, so another is we must add as a docker ignore suppose we use any third party or some kind of code those we want not in docker, so we must use those those for we ignore it and whenever we copying our source code to our docker so which is required code those only we can copy such as app and requirement.txt those only code we can copy it to the our docker, based on that we install there we install requirement.txt and whenever we installing requirement.txt we setup there we we need to use cache or not so based on that we do the setup and one more thing next next down we need to whenever we create as a docker image we don't set as a root user permission for that ones. So for that we create as another user and another user for that system and those system those user access the services.

**Guru:** Okay, let's see that when you do that, you figured out when you are building the docker image, it says it is unable to pull the libraries which are mentioned in the requirement.txt. Yeah. So how do you investigate it?

**Jayesh:** yeah, sure. so whenever we do that one so so first of all we we first of all we try with run with our local in our local that that dependencies matching or not on the developer side then we check then we check the logs of the kubernetes cluster or docker and based on that we find there that package or this version is not match or there may be some spelling mistake or version name mistake. So based on that we find it.

**Guru:** No, no, basically you are unable to reach the repository. For example, you are unable to reach Nexus.

**Jayesh:** unable to reach the access, okay.

**Guru:** You are unable to reach Nexus because of some problem with your docker file. You are unable to download, like your pip install is not working inside docker image. How do you, how do you fix it? Yeah.

**Jayesh:** Yeah, so this is only one reason maybe that docker where is this docker image will be generating so at that time that that system have a not internet access, so this is not...

**Guru:** No, no, no, no, sorry Jayesh. You have not even built the image, because in the docker file you might have mentioned that install the requirements.txt, right? So in that step only it is failing saying that it is unable to find the matching libraries because it is unable to reach the required artifact repository. In in in HSBC, you can't just install anything from outside.

**Jayesh:** Okay, this is internal yeah, yeah, I got.

**Guru:** What is that you require to ensure that you are actually going to a right place to install Python libraries?

**Jayesh:** yeah, okay. so for that we need to pre-setup so such as suppose we have multiple libraries so we need to add as a we check that repos that repos are internal, right? So whenever we are doing for the internal access so maybe we need as a credential or some kind of things so we...

**Guru:** Where do you do that? Where do you do that?

**Jayesh:** yeah, so we do the setup so we create there is a one sh file and whenever we doing that requirement.sh we run that sh file we check that that all libraries libraries are there or not we checking the...

**Guru:** No, no, no, no, no, no Jayesh. No, no. What I am asking is your docker is clearly saying when you do the docker build, it is clearly saying it is unable to fetch the library. Okay. Now you know that pip install is not working. Yeah, right, yeah. Now how do you fix it? What file you will look at? How do you make sure that it connects to right artifact?

**Jayesh:** okay. so our file is that one... so we can check the artifact URL is we are using properly or not, suppose...

**Guru:** Where do you check that?

**Jayesh:** yeah, so we can check on pip config file so based on that we check that.

**Guru:** So where do you find the pip config file?

**Jayesh:** yeah, where is config actually...

**Guru:** How do you, how do you figure out which config, say there may be n number of locations where this pip config file exist. How do you find which one is effective?

**Jayesh:** actually we check we check as a pip list based on that we get as a list of those libraries we are using and based on that we find out that file.

**Guru:** Okay. And and once you found the file, what do you do?

**Jayesh:** yeah, so once we find the find the file so based on that we change there so such as we check there what what credentials or what kind of things we are using that URL or that repo is properly or verified or not...

**Guru:** Yeah let's imagine that it is failing because of a credentials. Okay. You are supposed to build it through a pipeline and the pipeline will use a service account. Okay. And the service account credentials need to be configured. Yeah, okay. How do you do that?

**Jayesh:** yeah, so for that we need to setup as a service account so we can add here so we can create service using Terraform...

**Guru:** Yeah, let's let's imagine service account exist, now how do you make sure your docker build uses that service account. How do you configure a service account to be used for building an image?

**Jayesh:** yeah, so suppose whenever we using any service account we set that service account as a credential in the docker so we can use that service account as a default. So we can set that.

**Guru:** How do you use that? no no how do you use that?

**Jayesh:** yeah, so there is a one command so we need to add as a docker docker sorry we need to add as a service account key and based on that we set there in env that service account we need to use.

**Guru:** No, no, that env file is something that your application uses. Okay. Now what I am asking is when you build an image it's not even containerized. It when you build an image, the docker has to use appropriate service account to pull the required artifacts from nexus to build it. How do you make sure you use the right service account to build the to build the docker image? Otherwise otherwise you may not have access to the artifacts and you are unable to build it. So in in in our regular local desktop or maybe on our laptop, okay, I might be able to log in to nexus, I might be able to do that and then actually perform the build. But when you are building it as a pipeline, how do you make sure right credentials are used to do the right things. For docker build how do you make sure your service account is used?

**Jayesh:** yeah, okay. so we check in pipeline which service account we are configured or in pipeline which service account we ingested, so we check all credential or authentication we provided in pip config, so based on that we check that.

**Guru:** Okay. Now, okay, let's move on, because I have to move and I'll hand over to Pawan, my other two questions, how do you make sure that I wanted a pipeline to be set up in such a way that whenever there is a merge happens on my main branch, yeah, the CI pipeline should run. Okay. How do you set up this approach?

**Jayesh:** so for that we do so we create as a trigger on main branch on GitHub or bitbucket, so based on that we need to check out, then we need to build as a as a dependency or docker image, then we check as our code qualities that means we check their linting properly working or not, we check their some unit unit testing or some maybe we added some vulnerability scan that will that will build we will check and then we push that image to the docker registry.

**Guru:** Okay. Now I wanted to ensure our developers meet certain standard, for example the code is properly formatted, the code coverage is tested, appropriate commands exist etc. How do you enforce this?

**Jayesh:** yeah, so for that we use lint or we use...

**Guru:** No, no, but how do you enforce that linting is done?

**Jayesh:** yeah, yeah.

**Guru:** You are not going to be developer right? So you want to enforce that developers are not pushing crappy code. Crappy code.

**Jayesh:** yeah, so we can verify so we verify that code...

**Guru:** No, no, there won't be any manual person to verify now, like you want to ensure you build a pipeline which is fully automated. So as part of that the first task is you want to make sure developers are not pushing code without following certain basic checks, like linting and all that stuff, yeah. How do you set up this automatically? So that whenever a developer tries to commit he should be stopped, he should be asked to do these things, or your whenever they commit automatic linting should happen.

**Jayesh:** okay, okay. so we can do that one we do pre-commit as a tool so based on that we check pre-commit we formatting or that things are we used or not. So based on that we use libraries such as Sonar or they check code quality and based on that we do that.

**Jayesh:** Hello?

**Guru:** Hey sorry I was speaking on mute. How do you do that pre-commit?

**Jayesh:** yeah, for pre-commit actually we use any framework or those are doing is that way... So basically we use pre-commit, we use git hooks, so based on that we do the pre-commits.

**Guru:** Okay, Pawan all yours I'll move I have another call to attend, yeah.

**Pawan:** yeah, yeah, sure sure Guru. You can continue. Thank you.

**Guru:** Thank you.

**Pawan:** yeah Jayesh. so you are saying like once the commit comes in you will be having some mechanism to start the pipeline right? How will you create that? Like how will you create a trigger?

**Jayesh:** sorry, can you repeat once?

**Pawan:** you are saying like once the code is pushed and once the PR is merged or PR is raised, then you will start the pipeline, like CI process and all that right? How will you create the trigger? And how will you configure it for the pipeline? In real time.

**Jayesh:** yeah, yeah, yeah, okay. so for that we need to create a trigger, we go to the GitHub action on which branch we need to add based on the pull or push we check there and we do so based on that we create there multiple workflows. So such as we we create based on the pull request on based on the push on particular branch we check that will be automatically CI/CD pipeline will be run.

**Pawan:** Okay, okay. so have you worked on any pipeline meaning any generic pipeline or any customized pipelines? For this CI and CD part.

**Jayesh:** customized pipeline, no.

**Pawan:** Okay, generally what pipeline will are you guys were using?

**Jayesh:** yeah, for pipeline we are using mostly Jenkins and that way we are using.

**Pawan:** Okay, can you brief me like what will be done as part of Jenkins pipeline? Like what exactly steps will be performing at the part of CI and what will be included in CD?

**Jayesh:** yeah, yeah, sure. so in Jenkins we check the code on latest on git then we check as a predefined quality check so we check that we run there unit testing so based on that we create as docker image and we do that.

**Pawan:** Okay. That is will it comes under CI part or CD part?

**Jayesh:** yeah, this is CI part.

**Pawan:** Okay, then what will be done in CD?

**Jayesh:** yeah, in CD basically we do the continuous deployment so whenever we push the code that will be built and create as a image and those will be deployed as continuously.

**Pawan:** Okay, so consider a scenario like where I want to enforce some of the scans. to verify whether code is perfect, maybe if there are vulnerabilities related to some dependencies or any such scenarios, okay. at which point you will enforce this?

**Jayesh:** okay. so we need to click as a vulnerability... so we check at a basically we check at a pull level pull request level so whenever we pull or push the request at that time we check we we added there SonarQube or based on that we check that.

**Pawan:** Pull or push is different right? anyone can push the change anyone can pull the change. It is nothing related to the CI part or CD part.

**Jayesh:** yeah, yeah, we check at PR level we check on the PR approved or not so based on that we check that.

**Pawan:** Okay, you mean to say like before approving the PR or merging the PR then only we should run this sonar cube and every test.

**Jayesh:** yeah, yeah.

**Pawan:** Then what steps does CI perform? Apart from like fetching the code and running unit tests, what other steps does CI perform? Include or perform?

**Jayesh:** what other states... so basically they check they check the vulnerabilities they check the... It's okay.

**Pawan:** Yeah Jayesh, like let me know like have you developed any specific pipeline for any particular application end to end?

**Jayesh:** yeah, we developed a pipeline in GCP.

**Pawan:** Okay, can you walk me through what will happen as part of the pipeline? Like from the initiation till the end what steps will be involved and what will it perform at the end? What will we gain at the end?

**Jayesh:** yeah, yeah, sure. so first of all developer must be code pushed on at particular branch so based on that our GitHub action or whatever thing has been developed those are automatically run and our dependencies and image will be generate, our unit testing and that code will be check, that are dependencies are the check, then we push that code to the artifact registry and we use that artifact URL and based on that we deploy to the Kubernetes. So here we use kubectl so based on that we deployed it and we check so this is deployed successfully or not.

**Pawan:** Okay, consider a scenario like you have an application okay, and there are different side cars, meaning one is to keep track of the application health and one is to like write the logs to a specific location, there are different side cars. How will you include that as part of your deployment?

**Jayesh:** yeah, okay. so we have two... so that have a two have two separate repos or whatever things.

**Pawan:** You can consider those are like separate repositories or you already gotten particular image of the side cars. You know the image location of the side cars. You need not worry about the building part of this image, so you can consider it as like a ready-made image.

**Jayesh:** Okay, so we have ready-made image so based on that so we use that image path to the our pod file so based on that we we create as a deployment.yml file and we check it we assign the resources we check all network network service and we check all these things and we we run the commands using Terraform or manually so based on that we we do that for the two two different things we create maybe we create two cluster or one in only one cluster we add as a two pods, so based on that we do that as a two nodes and we we use we use separate separate pod for each one in that way.

**Pawan:** Okay, you mean to say like separate pod for each side car or separate service.

**Jayesh:** Yeah.

**Pawan:** Does it not consume more resources?

**Jayesh:** that not consume, we specify that how much memory or CPU we require so based on that we utilize it and check check the observability and based on that based on that we we set that.

**Pawan:** Okay, consider a scenario like we want to customize a pipeline okay or we want to develop a pipeline from scratch okay, what and all things you will consider?

**Jayesh:** so first of all our code will be on GitHub or bitbucket or whatever thing, our pipeline trigger will be added so so based on that push or another thing we check there our build stages suppose we added there multiple stages on docker build so we check their that stages stages, we check their testing testing of that, we check our code quality and security, then we create as a image and we deploy it to the Kubernetes.

**Pawan:** Okay. So does it require any credentials or any secrets?

**Jayesh:** okay, so any credential or secret required so we add that add it in secret manager so based on that we pull that it.

**Pawan:** okay, Jayesh. I think I am mostly done from my end. Do you have any specific questions?

**Jayesh:** no.

**Pawan:** okay, then yeah. Thanks Jayesh for your time.