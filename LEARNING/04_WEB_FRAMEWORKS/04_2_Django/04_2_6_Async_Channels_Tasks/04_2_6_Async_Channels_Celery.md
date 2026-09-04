# Django: Async Views, Django Channels & Celery Integration

Executing async views, real-time WebSockets with Django Channels, and distributed background processing with Celery.

---

## 1. Asynchronous Views & Async ORM

```python
# views.py
import httpx
from django.http import JsonResponse
from .models import Article

async def async_dashboard_view(request):
    # Async ORM query
    article_count = await Article.objects.acount()

    # Async external API HTTP call
    async with httpx.AsyncClient() as client:
        res = await client.get("https://api.github.com/events")
        github_events = res.json()[:5]

    return JsonResponse({
        "total_articles": article_count,
        "github_events": github_events
    })
```

---

## 2. Real-Time WebSockets with Django Channels

```python
# consumers.py
import json
from channels.generic.websocket import AsyncWebsocketConsumer

class ChatConsumer(AsyncWebsocketConsumer):
    async def connect(self):
        self.room_name = self.scope["url_route"]["kwargs"]["room_name"]
        self.room_group_name = f"chat_{self.room_name}"

        # Join room group
        await self.channel_layer.group_add(self.room_group_name, self.channel_name)
        await self.accept()

    async def disconnect(self, close_code):
        await self.channel_layer.group_discard(self.room_group_name, self.channel_name)

    async def receive(self, text_data):
        data = json.loads(text_data)
        message = data["message"]

        # Send message to room group
        await self.channel_layer.group_send(
            self.room_group_name,
            {"type": "chat_message", "message": message}
        )

    async def chat_message(self, event):
        message = event["message"]
        await self.send(text_data=json.dumps({"message": message}))
```

---

## 3. Background Tasks with Celery

```python
# config/celery.py
import os
from celery import Celery

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "config.settings.local")

app = Celery("config")
app.config_from_object("django.conf:settings", namespace="CELERY")
app.autodiscover_tasks()

# tasks.py
from celery import shared_task
from django.core.mail import send_mail

@shared_task
def send_welcome_email(user_email: str):
    send_mail(
        "Welcome!",
        "Thanks for signing up.",
        "noreply@myapp.com",
        [user_email],
        fail_silently=False,
    )
```
