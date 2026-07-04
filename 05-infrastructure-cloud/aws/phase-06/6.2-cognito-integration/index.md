# 🔒 AWS API Gateway — Cognito, Validation & Throttling Integration Guide

> **Status:** 🔴 Not Started | 🟡 In Progress | 🟢 Mastered  
> **Last Reviewed:** YYYY-MM-DD  
> **Readiness Score:** 0%  
> **Parent Topic:** [6.2 Amazon API Gateway](../6.2_api_gateway.md)

---

## 📌 Overview

This guide provides a step-by-step walkthrough to build a secure, validated, and rate-limited REST API using **Amazon API Gateway**, **Amazon Cognito**, and **Usage Plans**.

```
[ Client ] ──(1. Get JWT Token)──> [ Cognito User Pool ]
   │
   ├──(2. Request with Token & API Key)──> [ API Gateway ]
   │                                            │
   │   ┌────────────────────────────────────────┴────────────────────────────────────────┐
   │   ▼ (Auth Check)                           ▼ (Request Validation)                   ▼ (Rate Limiting)
   │ [ Cognito Authorizer ]                 [ Model Schema Check ]                  [ Usage Plan limits ]
   │   │ (Valid JWT?)                           │ (Body / Query params OK?)              │ (Tokens available?)
   │   ▼                                        ▼                                        ▼
   └───────────────────────────────────────┬─────────────────────────────────────────────┘
                                           ▼ (Passes all checks)
                                    [ Backend Lambda ]
```

---

## 🛠️ Step-by-Step Implementation

### Step 1: Create and Configure the Cognito User Pool

A Cognito User Pool acts as your identity provider directory. Based on your active Cognito setup in the Mumbai region (`ap-south-1`), configure the resource mapping:

*   **Region:** `ap-south-1`
*   **User Pool ID:** `ap-south-1_mdqvtYhgQ`
*   **App Client ID:** `60v1n5ratd8vkl0g0egnacaecd`
*   **Authority Provider:** `https://cognito-idp.ap-south-1.amazonaws.com/ap-south-1_mdqvtYhgQ`

1. **User Pool Creation:** 
   * Active pool has username/email sign-in enabled.
2. **App Client Configuration:**
   * Make sure your app client allows implicit or code authorization callback flows matching your application frontend.

---

### Step 2: Set Up API Gateway REST API & Backend Lambda

1. **Create a REST API:**
   * Open the **API Gateway Console**, click **Create API**, select **REST API** (non-private), and name it (e.g., `secure-billing-api`).
2. **Create a Resource & Method:**
   * Click **Create resource**, name it `transaction`, and set the path to `/transaction`.
   * Under `/transaction`, click **Create method**, select **POST**, and set the integration type to **Lambda Function** (with Proxy Integration enabled).
3. **Deploy Backend Lambda Code:**
   * Deploy the Python code defined in [lambda_function.py](./lambda_function.py) to your backend Lambda function.
   * This code parses standard Cognito user identity claims from the request event wrapper:
     ```python
     claims = event['requestContext']['authorizer']['claims']
     user_email = claims.get("email")
     user_sub = claims.get("sub")
     ```

---

### Step 3: Create the Cognito Authorizer in API Gateway

An authorizer validates the Cognito JWT token passed in the request header before invoking backend compute.

1. **Create the Authorizer:**
   * Inside your API dashboard, navigate to **Authorizers** in the left menu.
   * Click **Create authorizer**.
   * Name it `CognitoUserPoolAuthorizer` and select type **Cognito**.
   * Select the region and the **Cognito user pool** you created in Step 1.
   * Under **Token source**, enter `Authorization`. This specifies the header name containing the token.
   * Leave **Token validation** blank (this is optionally used for verifying token signatures using a regex pattern). Click **Create**.
2. **Attach Authorizer to the Method:**
   * Go back to **Resources**, click the `/transaction` `POST` method, and select the **Method Request** tab.
   * Edit **Method Request settings**. Under **Authorization**, select `CognitoUserPoolAuthorizer` from the dropdown. 
   * Click Save.

---

### Step 4: Configure Request Model & Validation

Request validation inspects the request body, headers, or query parameters at the API Gateway level to reject malformed requests before invoking backend Lambdas, reducing compute costs.

1. **Create a Request Model (Schema Definition):**
   * Navigate to **Models** in the left menu and click **Create model**.
   * Name it `TransactionRequestModel`, set the Content-Type to `application/json`.
   * Enter the following JSON Schema:
     ```json
     {
       "$schema": "http://json-schema.org/draft-04/schema#",
       "title": "TransactionRequestModel",
       "type": "OBJECT",
       "properties": {
         "transactionId": { "type": "string" },
         "amount": { "type": "number", "minimum": 0.01 },
         "category": { "type": "string", "enum": ["hardware", "software", "support"] }
       },
       "required": ["transactionId", "amount", "category"]
     }
     ```
   * Click **Create model**.
2. **Configure the Request Validator on the Method:**
   * Go back to **Resources**, select the `POST` method, and enter the **Method Request** tab.
   * Under **Request Validator**, select **Validate body, query string parameters, and headers** from the dropdown.
   * Under **Request Body**, click Add model. Set the Content-Type to `application/json` and select `TransactionRequestModel`. Click Save.

---

### Step 5: Configure Throttling, API Keys & Usage Plans

Usage plans associate API stages with API keys and govern how fast and how many requests clients can make.

1. **Require API Key on the Method:**
   * Go to **Method Request settings** for the `POST` method.
   * Set **API key required** to `true`. Save the configuration.
2. **Create an API Key:**
   * Navigate to **API Keys** in the left menu, select **Actions** -> **Create API Key**.
   * Name it `premium-client-key`, select Auto-generate, and click Save. Copy the API Key string.
3. **Create a Usage Plan:**
   * Navigate to **Usage Plans** in the left menu and click **Create Usage Plan**.
   * Name it `PremiumUsagePlan`.
   * **Configure Throttling:**
     * **Rate:** `100` (tokens added per second).
     * **Burst:** `200` (maximum tokens in bucket to absorb spikes).
   * **Configure Quota:** Limit usage to `50,000` requests per Month. Click Next.
4. **Associate Stage & Key:**
   * Add the Deployment Stage of your API (e.g., `prod`) to the Usage Plan.
   * Add the API Key `premium-client-key` to the Usage Plan. Click Save.

---

### Step 6: Deploy the API

1. In the **Resources** menu, select the root `/` or your resource, and click **Deploy API**.
2. Select or create a stage (e.g., `prod`).
3. Copy the generated **Invoke URL** (e.g., `https://<api-id>.execute-api.us-east-1.amazonaws.com/prod/transaction`).

---

## 🧪 Testing & Verification Flow

To verify that your Cognito authorizer, schema validator, and throttling limits are active:

### 1. Authenticate Against Cognito & Obtain Token
Use the AWS CLI with your Mumbai region client ID `60v1n5ratd8vkl0g0egnacaecd` to authenticate a test user and fetch the `IdToken` JWT:
```bash
aws cognito-idp initiate-auth \
  --client-id 60v1n5ratd8vkl0g0egnacaecd \
  --auth-flow USER_PASSWORD_AUTH \
  --auth-parameters USERNAME=<username>,PASSWORD=<password>
```
*Note: Save the `IdToken` string from the JSON output.*

### 2. Test Authorization & Request Validation (Postman or cURL)

#### Case A: Valid Request (Authorized & Validated)
Include the ID Token in the `Authorization` header and the API Key in the `x-api-key` header:
```bash
curl -X POST https://<api-id>.execute-api.us-east-1.amazonaws.com/prod/transaction \
  -H "Authorization: Bearer <ID_TOKEN>" \
  -H "x-api-key: <API_KEY_STRING>" \
  -H "Content-Type: application/json" \
  -d '{"transactionId": "tx-1002", "amount": 99.95, "category": "software"}'
```
*   **Expected Response:** `200 OK` (processed by Lambda backend).

#### Case B: Missing Token (401 Unauthorized)
```bash
curl -X POST https://<api-id>.execute-api.us-east-1.amazonaws.com/prod/transaction \
  -H "x-api-key: <API_KEY_STRING>" \
  -H "Content-Type: application/json" \
  -d '{"transactionId": "tx-1002", "amount": 99.95, "category": "software"}'
```
*   **Expected Response:** `401 Unauthorized` (rejected by Cognito authorizer, Lambda not invoked).

#### Case C: Malformed Request Body (400 Bad Request)
Pass a negative amount value or incorrect enum category string:
```bash
curl -X POST https://<api-id>.execute-api.us-east-1.amazonaws.com/prod/transaction \
  -H "Authorization: Bearer <ID_TOKEN>" \
  -H "x-api-key: <API_KEY_STRING>" \
  -H "Content-Type: application/json" \
  -d '{"transactionId": "tx-1002", "amount": -5.00, "category": "books"}'
```
*   **Expected Response:** `400 Bad Request` with body `{"message": "Invalid request body"}` (rejected by request validator, Lambda not invoked).

#### Case D: Rate Limit Exhaustion (429 Too Many Requests)
Flood the endpoint with requests exceeding the Usage Plan's burst rate:
*   **Expected Response:** `429 Too Many Requests` (rejected by Gateway throttling layer).

---

## 💻 Flask Frontend Integration (Login, Details, Logout)

The web client login integration flow is implemented in [app.py](./app.py).

### How to Run Locally:

1. **Install Dependencies:**
   ```bash
   pip install authlib Flask requests
   ```

2. **Configure App Client Redirect URI:**
   Ensure the Cognito App Client (Step 1) has allowed Callback URLs set to:
   `http://localhost:5000/authorize`

3. **Launch the Flask Server:**
   ```bash
   python app.py
   ```

4. **Verify Flow:**
   * Go to `http://localhost:5000/` in your browser.
   * Click **Login with Cognito** to be redirected to the Cognito Hosted UI login screen.
   * Log in or sign up. Upon success, Cognito redirects back to `/authorize`, logs your details in the console, stores OIDC claims in the session, and redirects to the dashboard home.
   * Click **Logout** to clear your local session.

---

## 🔗 Resources
- 📖 [AWS Cognito Authorizer Developer Guide](https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-integrate-with-cognito.html)
- 📖 [Configuring Request Validation](https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-method-request-validation.html)
- 📖 [Throttling & Usage Plans Settings](https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-request-throttling.html)

