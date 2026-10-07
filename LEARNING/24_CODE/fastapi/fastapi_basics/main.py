from fastapi import Request
from fastapi import FastAPI



def create_app():
    app =  FastAPI(
    title="Wild Life Eye Project",
    description="A project to help track and monitor wild animals using AI and IoT",
    version="1.0.0",
    contact={
        "name": "Jayesh",
        "email": "shindejayesharun@gmail.com"
    },
    dependencies=[],

    )
    return app

app = create_app()

@app.get("/")
def home():
    return {"message":"Welcome to FastAPI"}

@app.get("/users/{user_id}")
def users(user_id:int):
    return {"message":f"Welcome to users route {user_id}"}
@app.get("/check")
def user_check(request:Request):
    print(request.query_params.get("id"))
    return {"message":"check"}