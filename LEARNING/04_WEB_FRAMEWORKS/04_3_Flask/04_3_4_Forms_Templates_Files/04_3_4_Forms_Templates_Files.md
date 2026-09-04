# Flask: Forms (Flask-WTF), Jinja2 Templating & File Uploads

Processing web forms with WTForms, Jinja2 template macros/inheritance, CSRF protection, and file uploads.

---

## 1. Web Forms with Flask-WTF

```python
# app/forms.py
from flask_wtf import FlaskForm
from flask_wtf.file import FileField, FileAllowed
from wtforms import StringField, PasswordField, SubmitField
from wtforms.validators import DataRequired, Email, Length

class RegisterForm(FlaskForm):
    username = StringField("Username", validators=[DataRequired(), Length(min=3, max=25)])
    email = StringField("Email", validators=[DataRequired(), Email()])
    password = PasswordField("Password", validators=[DataRequired(), Length(min=8)])
    avatar = FileField("Profile Picture", validators=[FileAllowed(["jpg", "png"], "Images only!")])
    submit = SubmitField("Register")
```

---

## 2. Jinja2 Templating & Form Rendering

```html
<!-- app/templates/register.html -->
{% extends "base.html" %}

{% block content %}
<h2>Register Account</h2>
<form method="POST" action="" enctype="multipart/form-data">
    {{ form.hidden_tag() }}  <!-- Includes CSRF token -->
    
    <div>
        {{ form.username.label }}
        {{ form.username(class="form-control") }}
        {% for error in form.username.errors %}
            <span class="text-danger">{{ error }}</span>
        {% endfor %}
    </div>

    <div>
        {{ form.email.label }}
        {{ form.email(class="form-control") }}
    </div>

    <div>
        {{ form.avatar.label }}
        {{ form.avatar() }}
    </div>

    {{ form.submit(class="btn btn-primary") }}
</form>
{% endblock %}
```

---

## 3. Secure File Upload Processing

```python
import os
from werkzeug.utils import secure_filename
from flask import Blueprint, render_template, current_app, redirect, url_for
from app.forms import RegisterForm

main_bp = Blueprint("main", __name__)

@main_bp.route("/register", methods=["GET", "POST"])
def register():
    form = RegisterForm()
    if form.validate_on_submit():
        filename = None
        if form.avatar.data:
            filename = secure_filename(form.avatar.data.filename)
            upload_path = os.path.join(current_app.config["UPLOAD_FOLDER"], filename)
            form.avatar.data.save(upload_path)
            
        # Create user with avatar filename...
        return redirect(url_for("main.success"))
    return render_template("register.html", form=form)
```
