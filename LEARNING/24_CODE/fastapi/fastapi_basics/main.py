from fastapi import FastAPI, Request

# items sample data

items = [ {
        "id": 1,
        "name": "Apple",
        "description": "A sweet and crunchy fruit",
        "price": 1.0,
        "tax": 0.12,
    },
   {
        "id": 2,
        "name": "Banana",
        "description": "A sweet and crunchy fruit",
        "price": 20,
        "tax": 0.12,
    },
     {
        "id":3,
        "name": "Cherry",
        "description": "A sweet and crunchy fruit",
        "price": 30,
        "tax": 0.12,
    }
]

app = FastAPI(title="My fast API")

@app.get('/')
def home():
    return {"message": "Welcome to FastAPI1"}

@app.get('/items/{item_id:int}')
def get_item(item_id):
    for item in items:
        if item['id'] == item_id:
            return item
    return {"message":"item not found"} 
