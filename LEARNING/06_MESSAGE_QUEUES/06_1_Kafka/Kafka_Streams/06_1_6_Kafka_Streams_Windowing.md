# Apache Kafka: Kafka Streams API & Windowing Mechanics

Stream processing concepts, KStream vs KTable duality, state stores with RocksDB, tumbling/hopping/session windowing, and stream joins.

---

## 1. KStream vs KTable Duality

- **KStream**: An abstraction of an append-only stream of immutable events (Insert-only history).
- **KTable**: An abstraction of a changelog stream representing current state (Update-latest state by key).

```
   Event Stream (KStream):   (Alice, $10) -> (Alice, $20) -> (Bob, $15)
   State Table  (KTable):    Alice => $30, Bob => $15
```

---

## 2. Stream Windowing Types

1. **Tumbling Windows**: Fixed-size, non-overlapping time windows (e.g., 5-minute sales totals).
2. **Hopping Windows**: Fixed-size, overlapping time windows (e.g., 5-minute window advancing every 1 minute).
3. **Sliding Windows**: Dynamic windows defined by time distance between events.
4. **Session Windows**: Inactivity-gap based windows tracking user sessions.

---

## 3. Java Kafka Streams WordCount Blueprint

```java
StreamsBuilder builder = new StreamsBuilder();
KStream<String, String> textLines = builder.stream("text-input-topic");

KTable<String, Long> wordCounts = textLines
    .flatMapValues(textLine -> Arrays.asList(textLine.toLowerCase().split("\\W+")))
    .groupBy((key, word) -> word)
    .count(Materialized.<String, Long, KeyValueStore<Bytes, byte[]>>as("counts-store"));

wordCounts.toStream().to("word-count-output-topic", Produced.with(Serdes.String(), Serdes.Long()));
```
