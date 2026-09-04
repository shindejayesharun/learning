# ☕ Java Object-Oriented Programming: Complete Master Guide

---

## 1️⃣ Java OOP Paradigm Overview

Java is a **statically typed, class-based, object-oriented programming language**. In Java, almost everything except primitive types (`int`, `boolean`, `char`, etc.) is an object residing on the JVM Heap.

### Core Architectural Characteristics
- **Strict Type Checking**: Checked at compile-time.
- **Single Root Class**: Every class implicitly extends `java.lang.Object`.
- **Single Inheritance for Classes**: A class can extend only one superclass, avoiding the C++ diamond problem.
- **Multiple Inheritance for Interfaces**: A class can implement multiple interfaces.

---

## 2️⃣ Classes, Objects & Constructors

### Class Definition & Structure

```java
package com.learning.oops;

public class BankAccount {
    // 1. Static (Class) Field
    private static String bankCode = "GLOBAL_BANK";

    // 2. Instance Fields
    private final String accountNumber;
    private double balance;

    // 3. Static Initialization Block
    static {
        System.out.println("BankAccount Class Loaded by ClassLoader");
    }

    // 4. Instance Initialization Block
    {
        System.out.println("New BankAccount Object Allocation Initiated");
    }

    // 5. Constructor Overloading
    public BankAccount(String accountNumber) {
        this(accountNumber, 0.0); // Constructor Chaining using this()
    }

    public BankAccount(String accountNumber, double initialBalance) {
        if (initialBalance < 0) {
            throw new IllegalArgumentException("Initial balance cannot be negative");
        }
        this.accountNumber = accountNumber;
        this.balance = initialBalance;
    }

    // 6. Instance Methods
    public synchronized void deposit(double amount) {
        if (amount <= 0) throw new IllegalArgumentException("Deposit must be positive");
        this.balance += amount;
    }

    public double getBalance() {
        return this.balance;
    }

    public String getAccountNumber() {
        return this.accountNumber;
    }
}
```

### Constructor Chaining (`this` and `super`)
- `this(...)`: Invokes another constructor within the **same class**. Must be the **first statement**.
- `super(...)`: Invokes constructor of the **parent class**. Must be the **first statement**.

---

## 3️⃣ Access Modifiers & Encapsulation

Java provides four levels of visibility:

| Access Specifier | Same Class | Same Package | Subclass (Different Package) | World (Anywhere) |
| :--- | :---: | :---: | :---: | :---: |
| `private` | ✅ | ❌ | ❌ | ❌ |
| *(default / package-private)* | ✅ | ✅ | ❌ | ❌ |
| `protected` | ✅ | ✅ | ✅ | ❌ |
| `public` | ✅ | ✅ | ✅ | ✅ |

---

## 4️⃣ Immutability & Java Records

### Implementing Immutable Classes (Pre-Java 14 Pattern)
1. Declare class as `final` (prevents subclassing).
2. Make all fields `private final`.
3. Do not provide setters.
4. Perform **defensive copying** for mutable object references in constructors and getters.

```java
import java.util.Date;

public final class UserSession {
    private final String userId;
    private final Date loginTime; // Date is mutable!

    public UserSession(String userId, Date loginTime) {
        this.userId = userId;
        // Defensive Copy on Construction
        this.loginTime = new Date(loginTime.getTime());
    }

    public String getUserId() {
        return userId;
    }

    public Date getLoginTime() {
        // Defensive Copy on Retrieval
        return new Date(loginTime.getTime());
    }
}
```

### Modern Immutability: Java Records (Java 14+)
Java records automatically generate `final` fields, canonical constructor, `equals()`, `hashCode()`, and `toString()`.

```java
public record TransactionRecord(
    String transactionId,
    double amount,
    String currency
) {
    // Compact Constructor for Validation
    public TransactionRecord {
        if (amount < 0) {
            throw new IllegalArgumentException("Amount cannot be negative");
        }
    }
}
```

---

## 5️⃣ Inheritance & Polymorphism

### Inheritance Mechanics

```java
// Parent Class
public class PaymentGateway {
    protected final String gatewayName;

    public PaymentGateway(String gatewayName) {
        this.gatewayName = gatewayName;
    }

    public void processPayment(double amount) {
        System.out.println("Processing generic payment of $" + amount + " via " + gatewayName);
    }
}

// Child Class extending Superclass
public class StripeGateway extends PaymentGateway {
    private final String apiKey;

    public StripeGateway(String apiKey) {
        super("Stripe"); // Invoking parent constructor
        this.apiKey = apiKey;
    }

    @Override // Runtime Polymorphism (Method Overriding)
    public void processPayment(double amount) {
        System.out.println("Authenticating Stripe API Key: " + apiKey);
        System.out.println("Executing Stripe charge for $" + amount);
    }
}
```

### Polymorphic Dispatch & Virtual Method Table (VTable)
In Java, all non-static, non-final, non-private methods are **virtual** by default. At runtime, the JVM uses a **Virtual Method Table (vtable)** stored in class metadata to resolve method calls based on the **actual runtime object**, not the variable reference type.

```java
PaymentGateway payment = new StripeGateway("sk_test_123");
payment.processPayment(150.0); 
// Reference Type: PaymentGateway
// Runtime Object: StripeGateway -> Calls StripeGateway.processPayment()
```

---

## 6️⃣ Abstraction: Abstract Classes vs Interfaces

```
+------------------------------------+------------------------------------+
|          ABSTRACT CLASS            |             INTERFACE              |
+------------------------------------+------------------------------------+
| Expresses "IS-A" relationship      | Expresses "CAN-DO" contract        |
| Can hold state (instance fields)   | Cannot hold state (only constants) |
| Supports constructors              | No constructors allowed            |
| Class can inherit only ONE         | Class can implement MULTIPLE       |
| Methods: any access modifier       | Methods: public implicitly         |
+------------------------------------+------------------------------------+
```

### Modern Java Interface Features (Java 8, 9+)

```java
@FunctionalInterface
public interface CryptoProcessor {
    // 1. Abstract Method
    byte[] encrypt(byte[] data);

    // 2. Default Method (Java 8+) - Adds default behavior without breaking implementations
    default String getAlgorithmName() {
        return "AES-256-GCM";
    }

    // 3. Static Utility Method (Java 8+)
    static boolean isKeyValid(byte[] key) {
        return key != null && key.length == 32;
    }

    // 4. Private Helper Method (Java 9+) - For internal interface code reuse
    private void logOperation(String msg) {
        System.out.println("[CRYPTO LOG] " + msg);
    }
}
```

---

## 7️⃣ JVM Memory Model for Objects

```
+-----------------------------------------------------------------+
|                       JVM RUNTIME DATA AREAS                    |
+-----------------------------------------------------------------+
|                                                                 |
|   JAVA THREAD STACK                       JVM HEAP              |
| +--------------------+            +--------------------------+  |
| | Frame: main()      |            | Object Header (12 bytes) |  |
| |  - ref: account --------+------>|   - Mark Word            |  |
| |  - primitive: x=42 |    |       |   - Klass Word           |  |
| +--------------------+    |       | Instance Data (Fields)   |  |
|                           |       |   - balance = 500.0      |  |
|                           |       +--------------------------+  |
|                           |                                     |
+---------------------------|-------------------------------------+
```

### Stack vs Heap Execution
- **Stack**: Stores method frames, primitive local variables, and object reference pointers. Memory allocated/deallocated automatically on stack push/pop.
- **Heap**: Stores all instantiated objects (`new BankAccount()`) and instance fields. Managed by Garbage Collector.
- **Pass-By-Value Semantics**: Java is strictly **Pass-By-Value**. When passing an object reference to a method, a copy of the **reference pointer** (memory address value) is passed.

### JVM Garbage Collection (GC)
- **Object Eligibility**: An object becomes eligible for GC when it has no active references reachable from GC Roots (Thread stack frames, Static references, JNI references).
- **Generational GC Model**:
  - **Young Generation (Eden, Survivor spaces S0/S1)**: Frequent Minor GC for short-lived objects.
  - **Old Generation (Tenured)**: Major/Full GC for long-lived objects promoted after threshold survivor cycles.

---

## 8️⃣ Advanced Java OOP Concepts

### Sealed Classes (Java 17+)
Restricts which subclasses are permitted to extend a given class or interface.

```java
public sealed class Shape permits Circle, Rectangle, Triangle {
    // Only Circle, Rectangle, and Triangle can extend Shape
}

public final class Circle extends Shape {
    private double radius;
}

public final class Rectangle extends Shape {
    private double length, width;
}

public final class Triangle extends Shape {
    private double base, height;
}
```

### Generics & Bounded Wildcards
Generics provide compile-time type safety.

```java
public class Processor<T extends PaymentGateway> {
    private final T gateway;

    public Processor(T gateway) {
        this.gateway = gateway;
    }

    // Producer Extends (PECS rule)
    public void processAll(java.util.List<? extends PaymentGateway> gateways) {
        for (PaymentGateway g : gateways) {
            g.processPayment(100.0);
        }
    }
}
```
