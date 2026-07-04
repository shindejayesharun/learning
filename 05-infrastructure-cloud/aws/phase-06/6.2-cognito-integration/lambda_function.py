import json
import logging

# Set up logging
logger = logging.getLogger()
logger.setLevel(logging.INFO)

def lambda_handler(event, context):
    """
    Backend Python Lambda Handler integrated with API Gateway + Cognito Authorizer.
    API Gateway handles token validation and passes user claims under event['requestContext']['authorizer']['claims'].
    """
    logger.info(f"Incoming event: {json.dumps(event)}")
    
    # 1. Extract Cognito user claims from requestContext
    # Note: These claims are automatically validated and parsed by API Gateway before Lambda is invoked.
    request_context = event.get("requestContext", {})
    authorizer = request_context.get("authorizer", {})
    claims = authorizer.get("claims", {})
    
    if not claims:
        logger.error("No authorization claims found in request context.")
        return {
            "statusCode": 403,
            "body": json.dumps({"error": "Forbidden: Missing identity claims"})
        }
        
    # Get user attributes (standard OIDC claims)
    user_email = claims.get("email")
    user_sub = claims.get("sub")  # Unique Cognito User ID
    user_username = claims.get("cognito:username")
    user_groups = claims.get("cognito:groups", "No groups assigned")
    
    logger.info(f"Authenticated request from user: {user_email} (ID: {user_sub})")

    # 2. Extract and parse validated body parameters
    # Because we configured API Gateway Request Validation, we are guaranteed the body matches our schema
    try:
        body = json.loads(event.get("body", "{}"))
        transaction_id = body.get("transactionId")
        amount = body.get("amount")
        category = body.get("category")
    except (json.JSONDecodeError, TypeError) as e:
        logger.error(f"Failed to parse request body: {e}")
        return {
            "statusCode": 400,
            "body": json.dumps({"error": "Bad Request: Malformed JSON payload"})
        }

    # 3. Simulate business logic processing
    logger.info(f"Processing billing transaction: ID {transaction_id}, Amount ${amount}, Category '{category}' for user {user_email}")
    
    # In production, you would write this to DynamoDB/RDS or start a payment flow here
    receipt_data = {
        "status": "APPROVED",
        "transactionId": transaction_id,
        "amount": amount,
        "category": category,
        "processedFor": user_email,
        "userId": user_sub,
        "userGroup": user_groups,
        "billingReference": f"REF-{user_sub[:8].upper()}-{transaction_id.upper()}"
    }

    # 4. Return success response
    return {
        "statusCode": 200,
        "headers": {
            "Content-Type": "application/json",
            "Access-Control-Allow-Origin": "*"  # CORS support
        },
        "body": json.dumps(receipt_data)
    }
