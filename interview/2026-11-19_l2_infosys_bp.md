Here is a **cleaned-up, professionally formatted transcript** of your interview.

I have corrected grammar, removed filler words (like "uh," "um"), fixed technical terminology (e.g., changing "Q1" to "Kubernetes," "Jeni" to "Gemini," "Langchain/Langraph" to "LangChain/LangGraph"), and structured the conversation for readability while preserving the exact meaning of what was said.

***

# Interview Transcript: Backend/Full-Stack Engineer (Python/AI Focus)

**Interviewer:** Rajesh
**Candidate:** Jay Shinde
**Date:** [Current Date]

---

### Part 1: Introduction & Background

**Rajesh:** Hi Jay, can you hear me?

**Jay:** Yes, I can hear you clearly.

**Rajesh:** Great. Let’s get started. Since we aren’t expecting anyone else, could you please give me a brief overview of yourself and your experience?

**Jay:** Sure. My name is Jay Shinde. I have around eight years of industry experience. In those eight years, I have primarily worked on the Python side. Specifically, I’ve built applications using FastAPI and Django. We developed these with microservices architectures, though some monolithic Django applications were involved as well.

For microservices communication, we used RabbitMQ. For orchestration and scaling, we utilized Kubernetes. Regarding deployment, we used Kubernetes clusters, AWS Lambda, and API Gateways. On GCP (Google Cloud Platform), we used Kubernetes Engine (GKE) and Cloud Run functions.

For databases, we mostly used MySQL and PostgreSQL. However, in recent Generative AI projects, we used Milvus DB as a vector database.

I also have specific GenAI experience. I helped develop applications for state government clients. We built end-to-end pipelines using LangChain and LangGraph for orchestration. We created multiple agents supervised by a higher-level controller. Additionally, I have two years of team lead experience, managing seven to eight Python backend developers.

**Rajesh:** Understood. So, the flow of this interview will be a coding round first, followed by subsequent rounds on similar themes. I’ll keep this session concise. I’m going to share a link to CoderPad. Have you used CoderPad before?

**Jay:** No, I haven’t used it specifically, but I am familiar with LeetCode and similar platforms.

**Rajesh:** Okay, it should be straightforward. You can log in via the link without needing an email verification; just sign up quickly.

*(Technical Difficulties Resolved)*

**Jay:** *(After logging in)* I opened the link, but I am unable to share my screen. It says only the meeting organizer can present.

**Rajesh:** Alright, let me change the permissions. Can you see it now?

**Jay:** Yes, my screen is visible now.

---

### Part 2: Coding Round - Flight Route Optimization

**Rajesh:** Perfect. First, a quick rundown of the terminal since you might not have used CoderPad's interface recently. This is your editor, and this is the terminal. You can execute code here freely. Now, regarding the problem statement:

Imagine you are tasked with designing a chatbot feature, but technically, this is a graph traversal problem. You need to find flight routes between two airports and sort them based on price.

Look at the `flights` list provided. Each entry has an `origin`, `destination`, and `price`. If asked to show routes from LHR (London) to JFK (New York), you simply return that direct route if it exists. If there are multiple valid routes, print them all in ascending order of price.

Initially, focus only on **direct routes**. Don't worry about layovers yet. For example, for LHR to SYD (Sydney), there might be a direct flight costing 700 or 1000. Print the cheaper one first. Also, ensure the output format matches the instructions exactly: Price, Origin, Destination. Finally, when printing the dataset object (`ds`), it should indicate how many flights/routes are loaded.

**Jay:** Okay. So, the input is a list of dictionaries containing origin, destination, and price. I need to initialize the flight data, load the routes, and implement a `show_routes` function that filters by origin and destination and sorts by price in ascending order.

**Rajesh:** Correct.

*(Coding Phase Begins)*

**Jay:** *(Typing code)*
First, I'll define the class structure.
```python
class FlightData:
    def __init__(self, flights):
        self.flights = flights # List of dicts
```
Then, inside the main logic, I need to filter.
If I iterate through the list... wait, I need to handle the sorting.
I will create a helper function or method within the class.
Let's say I have `routes = []`.
I loop through `self.flights`.
If `flight['origin'] == source_origin` and `flight['destination'] == dest_destination`:
Append to `routes`.
Finally, sort `routes` by `price`.

**Rajesh:** Just a note on Python syntax: Are you aware of any other dunder methods besides `__str__` that replicate string conversion?

**Jay:** Yes, there is `__repr__`. While `__str__` is for informal readable strings, `__repr__` is for unambiguous debugging representations. There are also methods like `__len__` or `__contains__`.

**Rajesh:** Good. Continue implementing.

*(Jay continues coding, handling edge cases)*

**Jay:** Okay, the direct route logic is done. It returns sorted results. But what about the second scenario mentioned earlier—the indirect routes?

**Rajesh:** Right. Scroll up in the instructions. Look at LHR to SYD. Direct flights exist (LHR->SYD). But there is also an indirect path: LHR -> DXB -> SYD. The price would be the sum of the legs (300 + 600 = 900). When including indirect routes, they should appear in the same sorted list alongside direct ones.

**Jay:** Ah, understood. So for indirect routes, I need to check intermediate stops.
Logic:
1. Find all flights starting from `current_origin`.
2. Check if their `destination` matches the final `target_destination`. If yes, it's a direct hit.
3. If not, treat that destination as a new temporary origin and recurse/search again until depth limits or target found.
This sounds like a Breadth-First Search (BFS) or Depth-First Search (DFS) with path tracking.

**Rajesh:** Exactly. Before moving to complex recursion, look at the error case. What if no flights are found?

**Jay:** If the resulting list is empty, I should return "No routes found."

**Rajesh:** Can you update the print statement to match the expected output format strictly?

**Jay:** *(Updates code)*
```python
if not routes:
    print("No routes found")
else:
    for r in routes:
        print(f"{r.price} {r.origin} {r.destination}")
```
Okay, that handles the empty case. Now for the nested/indirect search... I think I need a recursive function that takes `current_node`, `target_node`, `visited_set`, and `current_cost`.

**Rajesh:** Jay, I think we can pause the coding portion here. It seems you grasp the graph traversal concept. Let’s move to System Design.

---

### Part 3: System Design - Airline Chatbot

**Rajesh:** Imagine we are building a customer-facing chatbot for an airline.
*   **Data Sources:** SQL Database (Airports, Flights, Weather, Operations), APIs (Flight disruption status), and PDF documents (Passenger policies).
*   **Goal:** Users ask questions like "Where is my bag?" or "Is my flight delayed?"

What non-functional requirements do you envision for this system?

**Jay:** Since it is customer-facing, **Performance** and **Latency** are critical. The API response time must be low.
**Scalability** is key—we need to handle peak loads during disruptions.
**Accuracy** of information is vital; if the bot gives wrong gate info, it causes chaos.
**Availability**: The system must be up 24/7.
**Security**: Since we access PII (Personally Identifiable Information) like booking details, strict authentication and authorization are needed.
**State Management**: Conversations have context. If a user asks a follow-up question an hour later, we need to retrieve previous context unless the session expires.

**Rajesh:** Good points. Now, suppose the chatbot response is slow. How would you diagnose this?

**Jay:** First, I’d check the logs. We likely use centralized logging like Grafana or Prometheus (or Cloud Logging on GCP).
I’d trace the request lifecycle:
1.  **Frontend/UI Latency:** Is the network slow?
2.  **Backend Processing:** Which microservice is bottlenecking? Is it the LLM inference time? Or a database query?
3.  **Database:** Are queries taking too long? Do we need indexing? Pagination? Connection pooling issues?
4.  **Infrastructure:** Is CPU/Memory usage high? If pods are hitting 80-90% utilization, we need auto-scaling (HPA in Kubernetes).

If it’s an LLM issue, maybe the prompt is too large, or the model provider (AWS Bedrock/Gemini) is throttling us.

**Rajesh:** Let’s talk architecture. You mentioned deploying on Kubernetes. What tools would you choose for the stack?

**Jay:**
*   **LLM Provider:** Google Gemini (via Vertex AI) or AWS Bedrock. They offer managed services with built-in evaluation metrics and guardrails, unlike raw LangChain which requires more custom setup for monitoring.
*   **Vector DB:** Milvus or Pinecone for storing policy PDFs and embeddings.
*   **Relational DB:** PostgreSQL or MySQL for flight schedules.
*   **Orchestration:** LangGraph or LangChain for agent workflows.
*   **Backend Framework:** FastAPI (Python) due to async support and speed.
*   **Deployment:** Kubernetes Cluster (EKS/GKE) behind an Ingress Controller/API Gateway.
*   **CI/CD:** GitHub Actions or Bitbucket Pipelines. Docker images pushed to Artifact Registry. Terraform for Infrastructure as Code (IaC).

**Rajesh:** How does the data flow work? User sends message -> ?

**Jay:**
1.  User hits Mobile/Web App.
2.  Request goes to API Gateway / Load Balancer.
3.  Reaches FastAPI Service running on K8s Pod.
4.  Auth Middleware validates JWT Token.
5.  Service checks Session Store (Redis/DynamoDB) for context history.
6.  Constructs Prompt with RAG (Retrieval Augmented Generation):
    *   Query Vector DB for relevant docs.
    *   Query SQL DB for live flight status.
7.  Sends combined context to LLM (Gemini/Bedrock).
8.  LLM generates response.
9.  Response streamed back to User.

**Rajesh:** How do you handle Authentication?

**Jay:**
We use OAuth2 / OIDC.
*   **Social Login:** Google/Facebook SSO.
*   **Phone OTP:** For users without social accounts, we verify via SMS OTP.
*   **Token Strategy:** Issue short-lived Access Tokens and long-lived Refresh Tokens.
*   **Storage:** Tokens stored securely (HttpOnly cookies or secure storage on mobile).
*   **Verification:** Every API call includes the Bearer token. The backend verifies the signature (JWT) against the Identity Provider (e.g., AWS Cognito or Keycloak).

---

### Part 4: DevOps & CI/CD

**Rajesh:** Tell me about your CI/CD experience.

**Jay:** I’ve used GitHub Actions and Bitbucket Pipelines.
On GCP, we use Cloud Build.
**Workflow:**
1.  Developer pushes code to Git Repo.
2.  Pipeline triggers based on branch rules (e.g., `main` or `develop`).
3.  **Lint/Test:** Run Pytest and Flake8.
4.  **Build:** Create Docker Image. Push to Container Registry (Artifact Registry/ECR).
5.  **Deploy:** Update Kubernetes Deployment manifest with new image tag.
6.  **Terraform:** We use Terraform to provision infrastructure (VPC, Subnets, IAM roles). We organize Terraform by modules (Network, Compute, DB) and environments (Dev, Stage, Prod) using variable files (`tfvars`).

**Rajesh:** How do you structure Terraform?

**Jay:**
Standard folder structure:
```text
/modules
  /network
  /compute
/environments
  /dev
    main.tf
    variables.tf
    terraform.tfvars
  /prod
    ...
```
We use remote state storage (S3/GCS bucket) with locking (DynamoDB) to prevent concurrent modifications.

---

### Part 5: Closing

**Rajesh:** That covers most of what I wanted to discuss. Do you have any final questions for me?

**Jay:** No, not at the moment. Thank you.

**Rajesh:** All the best, Jay. You will hear back from the hiring manager soon.

**Jay:** Thank you. Bye.