from sqlmodel import create_engine, Field, SQLModel, Session
from fastapi import FastAPI

app = FastAPI(title="FastAPI Title")

@app.get("/")
def home():
    return {
        "message": "Welcome to FastAPI"
    }


class User(SQLModel, table=True):
    id: int | None = Field(default=None, primary_key=True)
    username: str = Field(index=True, unique=True, nullable=False)
    email: str = Field(index=True, unique=True, nullable=False)
    password: str = Field(nullable=False)


sqlite_file_name = "database.db"
sqlite_url = f"sqlite:///{sqlite_file_name}"

connect_args = {"check_same_thread": False}
engine = create_engine(sqlite_url, connect_args=connect_args)

def create_db_and_tables():
    SQLModel.metadata.create_all(engine)


@app.on_event("startup")
def on_startup():
    print("Creating tables...")
    create_db_and_tables()
    print("Tables created!")


@app.post("/user", response_model=User)
def create_user(user: User):
    with Session(engine) as session:
        session.add(user)
        session.commit()
        session.refresh(user)
        return user
