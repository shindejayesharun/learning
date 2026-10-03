from fastapi import FastAPI, HTTPException, status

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

@app.get('/items/{item_id}')
def get_item(item_id: int):
    for item in items:
        if item['id'] == item_id:
            return item
    raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,detail="Item not found")

@app.get('/items')
def get_items(token:str, limit: int = 2,search: str | None= None):
    print(f"limit is {limit}")
    print(f"search is {search}")
    print(f"token is {token}")
    if token !="admin":
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED,detail="Invalid token")
    if search:
        temp_items = []
        for item in items:
            if item['name'].lower() == search.lower():
                temp_items.append(item)
        return temp_items[:limit]
    return items[:limit]
