# Apache Kafka: Python Event-Driven Development (`aiokafka` & FastStream)

Building asynchronous event producers and consumers in Python using `aiokafka`, FastStream framework, and FastAPI integration.

---

## 1. Async Python Kafka Client (`aiokafka`)

```python
import asyncio
import json
from aiokafka import AIOKafkaProducer, AIOKafkaConsumer

async def produce_events():
    producer = AIOKafkaProducer(
        bootstrap_servers='localhost:9092',
        value_serializer=lambda v: json.dumps(v).encode('utf-8')
    )
    await producer.start()
    try:
        await producer.send_and_wait("user-events", {"user_id": 42, "event": "login"})
    finally:
        await producer.stop()

async def consume_events():
    consumer = AIOKafkaConsumer(
        "user-events",
        bootstrap_servers='localhost:9092',
        group_id="analytics-group",
        value_deserializer=lambda m: json.loads(m.decode('utf-8'))
    )
    await consumer.start()
    try:
        async for msg in consumer:
            print(f"Consumed: {msg.value}")
    finally:
        await consumer.stop()
```

---

## 2. Event-Driven Python Services with FastStream

```python
from faststream import FastStream
from faststream.kafka import KafkaBroker
from pydantic import BaseModel

broker = KafkaBroker("localhost:9092")
app = FastStream(broker)

class OrderEvent(BaseModel):
    order_id: int
    amount: float
    user_email: str

@broker.subscriber("order-created")
@broker.publisher("order-processed")
async def handle_order(event: OrderEvent):
    print(f"Processing order #{event.order_id} for {event.user_email}")
    return {"order_id": event.order_id, "status": "COMPLETED"}
```
