# RabbitMQ: Python Clients (`pika` & `aio-pika`) & Celery Broker

Using `pika` synchronous client, `aio-pika` async client, and configuring RabbitMQ as Celery message broker.

---

## 1. Async Python AMQP Client (`aio-pika`)

```python
import asyncio
import aio_pika

async def publish_message():
    connection = await aio_pika.connect_robust("amqp://guest:guest@127.0.0.1/")
    async with connection:
        channel = await connection.channel()
        
        # Declare Direct Exchange
        exchange = await channel.declare_exchange("direct_logs", aio_pika.ExchangeType.DIRECT)
        
        # Publish Message
        await exchange.publish(
            aio_pika.Message(body=b"Warning: Disk space low"),
            routing_key="warning"
        )

async def consume_messages():
    connection = await aio_pika.connect_robust("amqp://guest:guest@127.0.0.1/")
    async with connection:
        channel = await connection.channel()
        await channel.set_qos(prefetch_count=10)
        
        queue = await channel.declare_queue("warning_queue", durable=True)
        
        async with queue.iterator() as queue_iter:
            async for message in queue_iter:
                async with message.process():
                    print(f"Received warning: {message.body.decode()}")

asyncio.run(publish_message())
```

---

## 2. RabbitMQ as Celery Broker

```python
# celery_config.py
CELERY_BROKER_URL = "amqp://user:password@localhost:5672/vhost"
CELERY_RESULT_BACKEND = "rpc://"

CELERY_TASK_QUEUES = {
    "high_priority": {
        "exchange": "tasks",
        "routing_key": "high",
    },
    "low_priority": {
        "exchange": "tasks",
        "routing_key": "low",
    },
}
```
