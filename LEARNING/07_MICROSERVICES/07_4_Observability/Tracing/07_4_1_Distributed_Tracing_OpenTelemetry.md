# Microservices: Distributed Tracing & OpenTelemetry (OTel)

Traces, Spans, W3C Trace Context propagation, OpenTelemetry Collector, and visualization with Jaeger / Tempo.

---

## 1. Trace Context & Span Propagation

```
  Client ──► [API Gateway] ──(traceparent: 00-4bf92f...-001-01)──► [User Service]
                                                                        │
                                   (traceparent: 00-4bf92f...-002-01) ──┼──► [DB]
                                                                        │
                                   (traceparent: 00-4bf92f...-003-01) ──┴──► [Payment Service]
```

- **Trace ID**: Globally unique 128-bit identifier representing an entire request execution across multiple services.
- **Span ID**: 64-bit identifier representing a single unit of work (e.g., HTTP call, DB query) within a trace.

---

## 2. OpenTelemetry (OTel) Python Auto-Instrumentation

```python
from opentelemetry import trace
from opentelemetry.sdk.trace import TracerProvider
from opentelemetry.sdk.trace.export import BatchSpanProcessor
from opentelemetry.exporter.otlp.proto.grpc.trace_exporter import OTLPSpanExporter
from opentelemetry.instrumentation.fastapi import FastAPIInstrumentor

# Initialize OpenTelemetry Tracer Provider
provider = TracerProvider()
processor = BatchSpanProcessor(OTLPSpanExporter(endpoint="http://otel-collector:4317"))
provider.add_span_processor(processor)
trace.set_tracer_provider(provider)

# Instrument FastAPI App
from fastapi import FastAPI
app = FastAPI()
FastAPIInstrumentor.instrument_app(app)
```
