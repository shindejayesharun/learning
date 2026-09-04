# Flask: Database Integration with Flask-SQLAlchemy & Flask-Migrate

Integrating Flask-SQLAlchemy, models, relationships, and database schema migrations using Flask-Migrate (Alembic).

---

## 1. Flask-SQLAlchemy Setup & Model Definitions

```python
# app/extensions.py
from flask_sqlalchemy import SQLAlchemy
from flask_migrate import Migrate

db = SQLAlchemy()
migrate = Migrate()

# app/models.py
from app.extensions import db
from datetime import datetime

class User(db.Model):
    __tablename__ = "users"

    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(80), unique=True, nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False)
    posts = db.relationship("Post", backref="author", lazy="select")

class Post(db.Model):
    __tablename__ = "posts"

    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(200), nullable=False)
    body = db.Column(db.Text, nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    user_id = db.Column(db.Integer, db.ForeignKey("users.id"), nullable=False)
```

---

## 2. CRUD Operations & SQLAlchemy 2.0 Style Queries

```python
from app.extensions import db
from app.models import User, Post

# Create
new_user = User(username="alice", email="alice@example.com")
db.session.add(new_user)
db.session.commit()

# Querying (SQLAlchemy 2.0 select)
stmt = db.select(User).where(User.username == "alice")
user = db.session.scalar(stmt)

# Update
user.email = "alice_new@example.com"
db.session.commit()

# Delete
db.session.delete(user)
db.session.commit()
```

---

## 3. Database Versioning with Flask-Migrate

```bash
# Initialize migration repository
flask db init

# Generate automatic migration script
flask db migrate -m "Create users and posts tables"

# Apply migration to database
flask db upgrade
```
