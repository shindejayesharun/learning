# 00_4_5: Abstraction in Python

---

## 1. What is Abstraction?

**Abstraction** is the principle of hiding complex internal implementation details and exposing only the essential interface to the outside world.

It allows developers to work with high-level concepts (e.g., "Start Vehicle", "Process Payment") without needing to manage lower-level mechanics (e.g., fuel injection timing, API handshake encryption).

```
   +------------------------------------+
   |     Abstract Base Class: Vehicle   |
   | - start_engine() [ABSTRACT METHOD] |
   | - honk()         [CONCRETE METHOD] |
   +------------------------------------+
                     |
       +-------------+-------------+
       | Subclass                  | Subclass
       v                           v
+--------------------+      +--------------------+
|   ElectricCar      |      |      GasCar        |
| - start_engine()   |      | - start_engine()   |
|   (Engage Relay)   |      |   (Ignite Spark)   |
+--------------------+      +--------------------+
```

---

## 2. Abstract Base Classes (`abc.ABC`) in Python

Python does not have a native `abstract` keyword built directly into its basic syntax. Instead, abstraction is implemented via the standard library module **`abc`** (**A**bstract **B**ase **C**lass).

### Key Rules:
1. An Abstract Base Class inherits from `abc.ABC`.
2. Abstract methods are marked using the `@abstractmethod` decorator.
3. **An ABC cannot be instantiated directly.**
4. Any subclass **must override and implement every `@abstractmethod`** before it can be instantiated.

```python
from abc import ABC, abstractmethod

# Abstract Base Class
class DatabaseConnector(ABC):

    @abstractmethod
    def connect(self) -> None:
        """Abstract method contract: Must be implemented by subclasses."""
        pass

    @abstractmethod
    def disconnect(self) -> None:
        """Abstract method contract."""
        pass

    # Concrete method (Shared logic across all subclasses)
    def log_status(self, message: str) -> None:
        print(f"[DB LOG]: {message}")


# Attempting to instantiate ABC directly (Raises TypeError)
# db = DatabaseConnector() 
# ❌ TypeError: Can't instantiate abstract class DatabaseConnector with abstract methods connect, disconnect
```

---

## 3. Implementing Subclasses from ABC

```python
class PostgreSQLConnector(DatabaseConnector):
    def connect(self) -> None:
        self.log_status("Connecting to PostgreSQL on port 5432...")

    def disconnect(self) -> None:
        self.log_status("Disconnected from PostgreSQL.")

class MySQLConnector(DatabaseConnector):
    def connect(self) -> None:
        self.log_status("Connecting to MySQL on port 3306...")

    def disconnect(self) -> None:
        self.log_status("Disconnected from MySQL.")

# Instantiating concrete subclasses
pg = PostgreSQLConnector()
pg.connect()     # Output: [DB LOG]: Connecting to PostgreSQL on port 5432...
pg.disconnect()  # Output: [DB LOG]: Disconnected from PostgreSQL.
```

---

## 4. Abstract Properties (`@property` + `@abstractmethod`)

You can enforce that derived classes define specific getter properties by combining `@property` with `@abstractmethod`.

> ⚠️ **Decorator Order**: `@property` must be applied **on top of** `@abstractmethod`.

```python
from abc import ABC, abstractmethod

class Shape(ABC):
    
    @property
    @abstractmethod
    def area(self) -> float:
        """Abstract read-only property."""
        pass

class Square(Shape):
    def __init__(self, side: float):
        self._side = side

    # Overriding abstract property
    @property
    def area(self) -> float:
        return self._side ** 2

sq = Square(4.0)
print(f"Square Area: {sq.area}")  # Output: Square Area: 16.0
```

---

## 5. Formal vs Informal Interfaces in Python

Python supports two main approaches to defining interfaces:

| Interface Type | Mechanism | Strictness | Checked When? |
| :--- | :--- | :--- | :--- |
| **Formal Interface** | Subclassing `abc.ABC` + `@abstractmethod` | Strict | Instantiation runtime |
| **Informal Interface** | Duck Typing & Implicit Conventions | Flexible | Call time |
| **Structural Interface** | `typing.Protocol` (PEP 544) | Static Type Safe | Static Analysis (MyPy) |

---

## 6. Real-World Use Case: Plugin Architecture

Abstraction makes systems modular and extensible. Adding a new payment gateway only requires inheriting from `PaymentGateway` base class without modifying existing application logic!

```python
from abc import ABC, abstractmethod

class PaymentGateway(ABC):
    @abstractmethod
    def pay(self, amount: float) -> bool:
        pass

class StripeGateway(PaymentGateway):
    def pay(self, amount: float) -> bool:
        print(f"Paid ${amount} via Stripe API")
        return True

class PayPalGateway(PaymentGateway):
    def pay(self, amount: float) -> bool:
        print(f"Paid ${amount} via PayPal API")
        return True

# High-Level Order Processor works with ANY PaymentGateway
class CheckoutService:
    def __init__(self, gateway: PaymentGateway):
        self.gateway = gateway

    def checkout(self, amount: float):
        if self.gateway.pay(amount):
            print("Order completed successfully!")

# Easily swap gateways:
checkout_service = CheckoutService(StripeGateway())
checkout_service.checkout(150.00)
```

---

## 7. Summary Checklist

- [x] Abstraction hides implementation complexity behind essential clean interfaces.
- [x] Create ABCs by subclassing `abc.ABC` and decorating abstract methods with `@abstractmethod`.
- [x] ABCs cannot be instantiated directly.
- [x] Subclasses must override all abstract methods before instantiation.
- [x] Combine `@property` and `@abstractmethod` (in that order) to enforce abstract properties.
