# Django: Views, Forms & Templates

Function-Based Views (FBVs) vs Class-Based Views (CBVs), ModelForms validation, and Jinja2/Django template inheritance.

---

## 1. Class-Based Views (CBVs) & Generic Display Views

```python
# views.py
from django.views.generic import ListView, DetailView, CreateView
from django.contrib.auth.mixins import LoginRequiredMixin
from django.urls import reverse_lazy
from .models import Article
from .forms import ArticleForm

class ArticleListView(ListView):
    model = Article
    template_name = "articles/article_list.html"
    context_object_name = "articles"
    paginate_by = 10

class ArticleDetailView(DetailView):
    model = Article
    template_name = "articles/article_detail.html"

class ArticleCreateView(LoginRequiredMixin, CreateView):
    model = Article
    form_class = ArticleForm
    template_name = "articles/article_form.html"
    success_url = reverse_lazy("articles:list")

    def form_valid(self, form):
        form.instance.author = self.request.user
        return super().form_valid(form)
```

---

## 2. Forms & ModelForms Processing

```python
# forms.py
from django import forms
from .models import Article

class ArticleForm(forms.ModelForm):
    class Meta:
        model = Article
        fields = ["title", "content", "categories"]
        widgets = {
            "title": forms.TextInput(attrs={"class": "form-control", "placeholder": "Enter Title"}),
            "content": forms.Textarea(attrs={"class": "form-control", "rows": 5}),
        }

    def clean_title(self):
        title = self.cleaned_data.get("title")
        if "spam" in title.lower():
            raise forms.ValidationError("Spam titles are prohibited.")
        return title
```

---

## 3. Template Engine Inheritance (`base.html`)

```html
<!-- templates/base.html -->
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>{% block title %}My Django Portal{% endblock %}</title>
    <link rel="stylesheet" href="{% static 'css/styles.css' %}">
</head>
<body>
    <header>
        <nav>
            <a href="{% url 'articles:list' %}">Home</a>
        </nav>
    </header>

    <main class="container">
        {% block content %}{% endblock %}
    </main>
</body>
</html>

<!-- templates/articles/article_list.html -->
{% extends "base.html" %}

{% block title %}Articles List{% endblock %}

{% block content %}
<h1>Latest Articles</h1>
<ul>
    {% for article in articles %}
        <li><a href="{% url 'articles:detail' article.id %}">{{ article.title }}</a> by {{ article.author.username }}</li>
    {% empty %}
        <li>No articles published yet.</li>
    {% endfor %}
</ul>
{% endblock %}
```
