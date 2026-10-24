from fastapi import FastAPI

app = FastAPI(title="FastAPI Title")

@app.get("/")
def home():
    return {
        "message": "Welcome to FastAPI"
    }
    