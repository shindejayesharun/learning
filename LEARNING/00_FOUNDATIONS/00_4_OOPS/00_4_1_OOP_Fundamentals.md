# 🧩 Object-Oriented Programming: Core Fundamentals & Principles

---

## 1️⃣ The Four Pillars of OOP

Object-Oriented Programming (OOP) is built upon four foundational pillars that dictate how software entities are modeled, organized, and decoupled.

```
       +-------------------------------------------------------+
       |             OBJECT-ORIENTED PROGRAMMING               |
       +-------------------------------------------------------+
           |               |               |               |
           v               v               v               v
    +--------------+ +-----------+ +-------------+ +---------------+
    | Encapsulation| |Abstraction| | Inheritance | | Polymorphism  |
    +--------------+ +-----------+ +-------------+ +---------------+
    | Data Hiding  | | Complexity| | Code Reuse  | | Dynamic       |
    | & State Guard| | Reduction | | Hierarchies | | Dispatch      |
    +--------------+ +-----------+ +-------------+ +---------------+
```

---

### 1. Encapsulation (Data Hiding & State Protection)

**Encapsulation** is the bundling of data (attributes) and the methods that operate on that data into a single unit (class), while restricting direct access to internal state.

- **Objective**: Protect object state from unintended mutation and enforce invariant validation.
- **Key Mechanism**: Access control (private/protected visibility) combined with explicit getter/setter mutator methods.

#### Conceptual Blueprint

```
+-------------------------------------------------------+
|                    ENAPSULATED OBJECT                 |
|                                                       |
|  [ Private State ]                                    |
|   - balance: double                                   |
|   - accountId: String                                 |
|                                                       |
|  [ Public Interface / Boundary ]                      |
|   + deposit(amount)    --> (Validates & Mutates)     |
|   + withdraw(amount)   --> (Checks Invariants)       |
|   + getBalance()       --> (Read-only Access)        |
+-------------------------------------------------------+
```

---

### 2. Abstraction (Complexity Reduction)

**Abstraction** hides the internal implementation details of a system and exposes only a clean, minimal interface necessary for interacting with it.

- **Objective**: Reduce cognitive load on caller modules and decouple implementation changes from client code.
- **Key Mechanism**: Abstract classes, Interfaces, and Abstract Base Classes (ABCs).

| Concept | Encapsulation | Abstraction |
| :--- | :--- | :--- |
| **Focus** | *How* data is kept safe internally | *What* the object does externally |
| **Tooling** | Access specifiers (`private`, `protected`) | Contracts (`interface`, `abstract class`) |
| **Goal** | Preventing invalid state changes | Hiding implementation complexity |

---

### 3. Inheritance (Code Reuse & Taxonomy)

**Inheritance** allows a child (derived) class to acquire properties and behaviors from a parent (base) class.

- **Objective**: Establish hierarchical domain models and enable code sharing across related types.
- **Relationship**: Enforces an **"Is-A"** relationship (e.g., `Dog` is an `Animal`).

```
          +-------------------+
          |   PaymentMethod   |  (Base Class)
          +-------------------+
            /               \
           /                 \
  +---------------+   +---------------+
  | CreditCardPay |   |  UPIPayment   |  (Derived Classes)
  +---------------+   +---------------+
```

---

### 4. Polymorphism (One Interface, Multiple Forms)

**Polymorphism** allows objects of different types to respond to the same method invocation in type-specific ways.

- **Compile-Time Polymorphism (Static)**: Method Overloading (same name, different method signature).
- **Runtime Polymorphism (Dynamic)**: Method Overriding (same signature in child class, resolved via virtual table / dynamic dispatch).

```
Call: payment.process(amount)
        |
        +---> If CreditCard: Charges processing fee & calls Bank Gateway
        |
        +---> If Crypto: Signs blockchain transaction & broadcasts
```

---

## 2️⃣ SOLID Design Principles

The **SOLID** principles are five architectural design guidelines for writing maintainable, scalable, and testable object-oriented software.

---

### 1. S — Single Responsibility Principle (SRP)

> *"A class should have one, and only one, reason to change."*

- **Problem**: A monolithic class that handles business logic, database queries, and formatting.
- **Solution**: Decompose into focused classes with single areas of responsibility.

```
❌ BAD: UserManager handles authentication, SQL persistence, and sending email notifications.
✅ GOOD:
    ├── UserAuthenticator (Handles auth logic)
    ├── UserRepository    (Handles DB persistence)
    └── EmailNotifier     (Handles email dispatch)
```

---

### 2. O — Open/Closed Principle (OCP)

> *"Software entities should be open for extension, but closed for modification."*

- **Problem**: Modifying existing `if/else` or `switch` statements every time a new feature is added.
- **Solution**: Use polymorphism and interfaces so new features are added by creating new classes rather than modifying existing tested code.

```
❌ BAD:
   if (type == "PDF") generatePdf();
   else if (type == "CSV") generateCsv();
   // Adding Excel requires modifying this core function!

✅ GOOD:
   interface ReportGenerator { void generate(); }
   class PdfReportGenerator implements ReportGenerator { ... }
   class CsvReportGenerator implements ReportGenerator { ... }
   class ExcelReportGenerator implements ReportGenerator { ... }
```

---

### 3. L — Liskov Substitution Principle (LSP)

> *"Subtypes must be substitutable for their base types without breaking application correctness."*

- **Problem**: A subclass overrides a parent method to throw an `UnsupportedOperationException` or alter fundamental assumptions.
- **Classic Counter-Example**: `Square` inheriting from `Rectangle`. Changing height on `Square` inadvertently modifies width, breaking code written for `Rectangle`.

```
❌ Violation:
   class Rectangle { setWidth(w); setHeight(h); area(); }
   class Square extends Rectangle { setWidth(w) { this.w = w; this.h = w; } }

✅ Solution:
   Separate interface 'Shape' implemented independently by Rectangle and Square.
```

---

### 4. I — Interface Segregation Principle (ISP)

> *"Clients should not be forced to depend upon interfaces that they do not use."*

- **Problem**: Fat interfaces containing dozens of methods where implementing classes end up with dummy/empty implementations.
- **Solution**: Split fat interfaces into smaller, role-specific interfaces.

```
❌ BAD:
   interface MultiFunctionPrinter {
       void print();
       void scan();
       void fax();
   } // Simple printer is forced to implement scan() and fax()!

✅ GOOD:
   interface Printer { void print(); }
   interface Scanner { void scan(); }
   interface Fax     { void fax(); }
```

---

### 5. D — Dependency Inversion Principle (DIP)

> *"High-level modules should not depend on low-level modules. Both should depend on abstractions."*

- **Problem**: Business logic directly instantiating concrete low-level classes (e.g., `new MySQLDatabase()`).
- **Solution**: Inject interface dependencies (`DatabaseConnection`) into high-level components.

```
High-Level Component (OrderProcessor)
         |
         v (Depends on Abstraction)
   <<Interface>> DatabaseDriver
         ^
         | (Implements Interface)
Low-Level Implementations (MySQLDriver, PostgresDriver)
```

---

## 3️⃣ Composition vs Inheritance

| Dimension | Inheritance (Is-A) | Composition (Has-A) |
| :--- | :--- | :--- |
| **Relationship** | Class A *is a type of* Class B | Class A *has an instance of* Class B |
| **Binding Time** | Static (Compile-time / Fixed) | Dynamic (Runtime configurable) |
| **Coupling** | Tight coupling to parent implementation | Loose coupling through interfaces |
| **Flexibility** | Rigid; hard to alter hierarchy | Highly flexible; swap component at runtime |
| **Risk** | **Fragile Base Class Problem** | Minor indirection overhead |

> 💡 **Design Rule**: *"Favor Object Composition over Class Inheritance."*

### Fragile Base Class Example
If a parent class changes an internal implementation detail (e.g., calling a virtual method inside its constructor), subclasses overriding that method can break silently. Composition avoids this by delegating behavior to encapsulated components.

---

## 4️⃣ Coupling and Cohesion

```
 HIGH COHESION + LOOSE COUPLING  =  MAINTAINABLE ARCHITECTURE
```

### Cohesion (Internal Focus)
- **High Cohesion**: A class contains methods and attributes that are strongly related and focused on a single purpose.
- **Low Cohesion**: A class contains unrelated utility functions mixed with domain logic.

### Coupling (External Interdependence)
- **Loose Coupling**: Components interact strictly through abstractions (interfaces). Changes in one component do not ripple into others.
- **Tight Coupling**: Components directly access internal fields or instantiate concrete types of other classes.

---

## 5️⃣ Real-World Architectural Overview

```
                      +-----------------------------+
                      |     E-Commerce Checkout     |
                      +-----------------------------+
                                     |
             +-----------------------+-----------------------+
             |                       |                       |
             v                       v                       v
   <<Interface>>           <<Interface>>           <<Interface>>
   IPaymentGateway         IOrderRepository       INotifierService
             |                       |                       |
      +------+------+          +-----+-----+           +-----+-----+
      |             |          |           |           |           |
      v             v          v           v           v           v
  StripePay      PayPalPay    PostgresDB  MongoRepo   EmailNotif  SMSNotif
```

- **Encapsulation**: Payment details encrypted and hidden within payment objects.
- **Abstraction**: Checkout system calls `paymentGateway.charge(amount)` without caring about API endpoints or cryptographic signatures.
- **Polymorphism**: Interchanging `StripePay` or `PayPalPay` transparently at runtime.
- **DIP**: Injected interfaces allow instant mocking and unit testing of `CheckoutProcessor`.
