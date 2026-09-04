# 05_5_MongoDB - Master Book Index & Roadmap

---

## Part I: NoSQL Foundations & Document Model (Basics)

### 1. Introduction to MongoDB & NoSQL Paradigms
- Relational Databases vs Document Stores
- MongoDB Document Architecture: JSON & BSON (Binary JSON) Types
- Dynamic Schema Design: Embedding (Denormalization) vs Referencing (Normalization) Patterns
- WiredTiger Storage Engine Architecture (In-Memory Cache, Checkpoints, Document-level Concurrency)

### 2. MongoDB Shell & Basic CRUD Operations
- MongoDB Shell (`mongosh`) Navigation
- Create Operations (`insertOne()`, `insertMany()`)
- Read Operations (`find()`, `findOne()`, Projection Parameters)
- Update Operations (`updateOne()`, `updateMany()`, Field Update Operators: `$set`, `$unset`, `$inc`, `$push`, `$pull`, `$addToSet`)
- Delete Operations (`deleteOne()`, `deleteMany()`)
- Bulk Write Operations (`bulkWrite()`)

---

## Part II: Advanced Querying & Filtering (Querying)

### 3. Query Operators & Expression Filtering
- Comparison Query Operators (`$eq`, `$ne`, `$gt`, `$gte`, `$lt`, `$lte`, `$in`, `$nin`)
- Logical Query Operators (`$and`, `$or`, `$not`, `$nor`)
- Element Operators (`$exists`, `$type`)
- Array Query Operators (`$all`, `$elemMatch`, `$size`)
- Geospatial Queries (`$near`, `$geoWithin`, `$geoIntersects`)
- Evaluation & Regex Operators (`$regex`, `$text`, `$expr`)

---

## Part III: Indexing & Performance Optimization (Indexing)

### 4. MongoDB Indexing Strategies
- Index Architecture in WiredTiger (B-Tree Data Structure)
- Single Field Indexes & Compound Indexes (ESR Rule: Equality, Sort, Range)
- Multikey Indexes (Indexing Array Fields)
- Text Indexes & Geospatial Indexes (`2dsphere`, `2d`)
- Partial Indexes (`partialFilterExpression`) & TTL (Time-To-Live) Indexes
- Index Analysis with `explain("executionStats")`

---

## Part IV: Aggregation Framework (Aggregation_Framework)

### 5. Aggregation Pipeline Engine
- Aggregation Pipeline Concepts & Execution Stages
- Core Pipeline Stages (`$match`, `$project`, `$group`, `$sort`, `$limit`, `$skip`, `$unwind`)
- Advanced Pipeline Stages
  - `$lookup` (Left Outer Joins between Collections)
  - `$graphLookup` (Recursive Graph Search & Hierarchical Queries)
  - `$facet` (Multi-dimensional Aggregations in Single Query)
  - `$out` & `$merge` (Writing Aggregation Results to Collections)
- Aggregation Expression Operators (`$sum`, `$avg`, `$push`, `$first`, `$last`, `$cond`, `$switch`, `$arrayToObject`)

---

## Part V: Python Integration & ODM Architecture (Python_Integration)

### 6. Python Drivers & Modern Object-Document Mappers
- Working with `PyMongo` (Synchronous MongoDB Driver)
  - MongoClient Connections & Connection Pooling
  - Database & Collection Handles
  - GridFS Integration for Large Binary Storage
- Async MongoDB with `Motor` (Asyncio Driver)
- Modern Async ODM: `Beanie` (Pydantic-based ODM for FastAPI / Async Python)
  - Document Definitions (`Document`) & Pydantic Validation
  - Queries, Fetching, and Relations (`Link`, `BackLink`)
  - Migrations & Event Hooks

---

## Part VI: High Availability, Sharding & Security (Deployment)

### 7. Replica Sets & High Availability
- Replica Set Architecture (Primary, Secondary, Arbiter Nodes)
- Election Mechanics & Heartbeats
- Read Concerns (`local`, `majority`, `linearizable`) & Write Concerns (`w: 1`, `w: majority`, `j: true`)
- Read Preferences (`primary`, `primaryPreferred`, `secondary`, `secondaryPreferred`, `nearest`)

### 8. Sharding & Distributed Scaling
- Horizontal Scaling vs Vertical Scaling
- Sharded Cluster Architecture (Mongos Routers, Config Servers, Shard Nodes)
- Shard Key Selection (Ranged Sharding vs Hashed Sharding vs Zone Sharding)
- Balancing Engine & Chunk Splitting

### 9. Production Security & Operations
- Authentication (SCRAM-SHA-256, x.509 Certificates, LDAP)
- Role-Based Access Control (RBAC) in MongoDB
- Field-Level Encryption (CSFLE - Client-Side Field Level Encryption)
- Backup & Restore (`mongodump`, `mongorestore`, `mongoexport`, `mongoimport`, Ops Manager)
