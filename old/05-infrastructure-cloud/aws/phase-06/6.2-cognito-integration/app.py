from flask import Flask, redirect, url_for, session, jsonify, render_template_string
from authlib.integrations.flask_client import OAuth
import os

app = Flask(__name__)
# Secure random session key
app.secret_key = os.environ.get("FLASK_SECRET_KEY", os.urandom(24))

oauth = OAuth(app)

# Cognito OIDC Provider Configuration
# Using the user's specific pool settings in Mumbai (ap-south-1)
COGNITO_USER_POOL_ID = "ap-south-1_mdqvtYhgQ"
COGNITO_CLIENT_ID = "60v1n5ratd8vkl0g0egnacaecd"
COGNITO_REGION = "ap-south-1"

oauth.register(
    name='oidc',
    authority=f'https://cognito-idp.{COGNITO_REGION}.amazonaws.com/{COGNITO_USER_POOL_ID}',
    client_id=COGNITO_CLIENT_ID,
    client_secret=os.environ.get("COGNITO_CLIENT_SECRET", ""),  # Leave blank if client has no secret (public client)
    server_metadata_url=f'https://cognito-idp.{COGNITO_REGION}.amazonaws.com/{COGNITO_USER_POOL_ID}/.well-known/openid-configuration',
    client_kwargs={'scope': 'phone openid email profile'}
)

# Simple landing page demonstrating login check
@app.route('/')
def index():
    user = session.get('user')
    if user:
        # User is logged in
        welcome_html = f"""
        <h1>🔒 Welcome, {user.get('email')}!</h1>
        <p>You have successfully logged in using AWS Cognito.</p>
        <h3>User Metadata Claims:</h3>
        <pre>{json_prettify(user)}</pre>
        <p><a href="/logout">Logout</a> | <a href="/session-info">View Session Token details</a></p>
        """
        return welcome_html
    else:
        # User is not logged in
        login_html = """
        <h1>🎓 AWS Cognito Authentication Test</h1>
        <p>You are currently logged out.</p>
        <p><a href="/login"><button style="padding: 10px 20px; font-size: 16px; cursor: pointer;">Login with Cognito</button></a></p>
        """
        return login_html

# Trigger Cognito redirect for login
@app.route('/login')
def login():
    # Dynamically build the redirect URI pointing to our /authorize route
    redirect_uri = url_for('authorize', _external=True)
    return oauth.oidc.authorize_redirect(redirect_uri)

# Callback route handling Cognito token exchange and extracting claims
@app.route('/authorize')
def authorize():
    # Exchange authorization code for tokens
    token = oauth.oidc.authorize_access_token()
    
    # Extract decoded OIDC user info claims
    user_info = token.get('userinfo')
    
    if user_info:
        # Save user info and tokens to Flask session
        session['user'] = dict(user_info)
        session['id_token'] = token.get('id_token')
        session['access_token'] = token.get('access_token')
        
    return redirect(url_for('index'))

# View raw token information
@app.route('/session-info')
def session_info():
    user = session.get('user')
    if not user:
        return redirect(url_for('login'))
        
    return jsonify({
        "user_claims": user,
        "id_token": session.get('id_token'),
        "access_token": session.get('access_token')
    })

# Logout route clearing Flask session and redirecting to Cognito logout endpoint
@app.route('/logout')
def logout():
    # Clear the local Flask session
    session.clear()
    
    # Cognito domain logout redirect (optional, to fully sign user out of Cognito UI session)
    # Customize COGNITO_DOMAIN with your Cognito user pool domain name
    COGNITO_DOMAIN = os.environ.get("COGNITO_DOMAIN", "")
    
    if COGNITO_DOMAIN:
        cognito_logout_url = (
            f"https://{COGNITO_DOMAIN}/logout?"
            f"client_id={COGNITO_CLIENT_ID}&"
            f"logout_uri={url_for('index', _external=True)}"
        )
        return redirect(cognito_logout_url)
        
    return redirect(url_for('index'))

def json_prettify(data):
    import json
    return json.dumps(data, indent=2)

if __name__ == '__main__':
    # Run server locally on port 5000
    app.run(host='0.0.0.0', port=5000, debug=True)
