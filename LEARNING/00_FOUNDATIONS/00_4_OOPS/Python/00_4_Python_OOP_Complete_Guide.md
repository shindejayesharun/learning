# 🐍 Python Object-Oriented Programming: Complete Master Guide

---

## 1️⃣ Python OOP Paradigm Overview

Python is a **dynamically typed, highly object-oriented programming language** where **everything is an object** — including numbers, strings, functions, modules, and even classes themselves.

### Key Pythonic Principles
- **Duck Typing**: *"If it walks like a duck and quacks like a duck, it's a duck."* Interface compatibility is evaluated based on method presence at runtime, not strict inheritance hierarchies.
- **Explicit over Implicit**: Explicit reference passing via the `self` parameter.
- **We Are All Consenting Adults Here**: Private attributes are accessible via name mangling; privacy is enforced by convention rather than hard compiler locks.

---

## 2️⃣ Object Creation Lifecycle & Constructors

### `__new__` vs `__init__`

```
  Call: ClassName(*args)
          |
          v
    +-----------+
    |  __new__  |  Allocates memory and returns a raw, uninitialized instance of cls
    +-----------+
          |
          v (Instance returned)
    +-----------+
    |  __init__ |  Initializes attributes on the instance (self)
    +-----------+
```

```python
class DatabaseConnection:
    _instance = None  # Class attribute for Singleton Pattern

    def __new__(cls, *args, **kwargs):
        """1. Object Creator (Memory Allocator)"""
        if cls._instance is None:
            print("[__new__] Creating new memory allocation for Singleton")
            cls._instance = super().__new__(cls)
        return cls._instance

    def __init__(self, db_uri: str):
        """2. Object Initializer"""
        # Guard against re-initialization if Singleton
        if not hasattr(self, "_initialized"):
            print(f"[__init__] Initializing instance state with URI: {db_uri}")
            self.db_uri = db_uri
            self._initialized = True


# Usage
db1 = DatabaseConnection("postgresql://localhost:5432/db")
db2 = DatabaseConnection("postgresql://localhost:5432/db")

print(f"db1 is db2: {db1 is db2}")  # True
```

---

## 3️⃣ Attributes, Scoping & Name Mangling

### Class Attributes vs Instance Attributes

```python
class Employee:
    # Class Attribute (Shared across all instances!)
    company_name: str = "TechCorp"
    employee_count: int = 0

    def __init__(self, name: str, salary: float):
        # Instance Attributes (Unique per object)
        self.name = name
        self.salary = salary
        Employee.employee_count += 1

    # Protected Access Convention (Single Underscore)
    def _calculate_tax() -> float:
        return self.salary * 0.20

    # Private Attribute via Name Mangling (Double Underscore)
    def __calculate_bonus(self) -> float:
        return self.salary * 0.10
```

> ⚠️ **Mutable Class Attribute Trap**:
> Never assign mutable objects (like lists or dictionaries) at the class level. They will be shared across all instances!

---

## 4️⃣ Encapsulation via Properties & Descriptors

### `@property` Decorator Pattern

```python
class BankAccount:
    def __init__(self, account_holder: str, initial_balance: float):
        self.account_holder = account_holder
        self._balance = initial_balance  # Encapsulated attribute

    @property
    def balance(self) -> float:
        """Getter property"""
        return self._balance

    @balance.setter
    def balance(self, value: float):
        """Setter property with validation"""
        if value < 0:
            raise ValueError("Balance cannot be negative")
        self._balance = value

    @balance.deleter
    def balance(self):
        """Deleter property"""
        print("Deleting balance field")
        del self._balance
```

---

## 5️⃣ Inheritance, MRO & `super()`

### Multiple Inheritance & C3 Linearization Algorithm

Unlike Java, Python natively supports **Multiple Inheritance**. When a class inherits from multiple parents, Python resolves method calls using the **Method Resolution Order (MRO)** dictated by the **C3 Linearization Algorithm**.

```python
class Base:
    def execute(self):
        print("Base execute")

class ServiceA(Base):
    def execute(self):
        print("ServiceA execute start")
        super().execute()  # Cooperative call chain
        print("ServiceA execute end")

class ServiceB(Base):
    def execute(self):
        print("ServiceB execute start")
        super().execute()
        print("ServiceB execute end")

class MixedService(ServiceA, ServiceB):
    def execute(self):
        print("MixedService start")
        super().execute()
        print("MixedService end")

# View MRO Resolution Order
print(MixedService.__mro__)
# Output: (MixedService, ServiceA, ServiceB, Base, object)

ms = MixedService()
ms.execute()
```

---

## 6️⃣ Polymorphism & Abstraction

### 1. Abstract Base Classes (`abc.ABC`)
Forces derived classes to implement abstract methods at instantiation time.

```python
from abc import ABC, abstractmethod

class PaymentProcessor(ABC):
    @abstractmethod
    def process_payment(self, amount: float) -> bool:
        """Abstract method contract"""
        pass

class PayPalProcessor(PaymentProcessor):
    def process_payment(self, amount: float) -> bool:
        print(f"Charged ${amount} via PayPal")
        return True
```

### 2. Structural Subtyping (`typing.Protocol`)
Provides compile-time / static analysis duck-typing (PEP 544).

```python
from typing import Protocol

class Renderable(Protocol):
    def render(self) -> str:
        ...

class Button:  # Implicitly matches Renderable protocol without inheriting!
    def render(self) -> str:
        return "<button>Click Me</button>"

def draw_ui(component: Renderable):
    print(component.render())

draw_ui(Button())  # Validated by MyPy!
```

---

## 7️⃣ Dunder (Magic) Methods

Dunder methods (`__double_underscore__`) allow objects to integrate with Python's built-in syntax (operators, context managers, type conversions).

```python
class Vector2D:
    def __init__(self, x: float, y: float):
        self.x = x
        self.y = y

    # String Representation (Developer Debugging)
    def __repr__(self) -> str:
        return f"Vector2D(x={self.x}, y={self.y})"

    # String Representation (User Friendly)
    def __str__(self) -> str:
        return f"({self.x}, {self.y})"

    # Operator Overloading (+)
    def __add__(self, other: "Vector2D") -> "Vector2D":
        return Vector2D(self.x + other.x, self.y + other.y)

    # Equality Check (==)
    def __eq__(self, other: object) -> bool:
        if not isinstance(other, Vector2D):
            return False
        return self.x == other.x and self.y == other.y

    # Context Manager Support (with statement)
    def __enter__(self):
        print("Entering Vector Context")
        return self

    def __exit__(self, exc_type, exc_val, exc_tb):
        print("Exiting Vector Context")

v1 = Vector2D(2, 3)
v2 = Vector2D(4, 5)
v3 = v1 + v2  # Calls __add__
print(v3)     # Calls __str__ -> (6.0, 8.0)
```

---

## 8️⃣ Performance Optimizations & Modern Features

### 1. Memory Optimization via `__slots__`
By default, Python stores instance attributes in a dynamic dictionary (`self.__dict__`). Defining `__slots__` replaces `__dict__` with a fixed-size array, drastically reducing memory footprint for millions of objects.

```python
class OptimizedPoint:
    __slots__ = ('x', 'y')  # Eliminates __dict__ allocation per instance

    def __init__(self, x: float, y: float):
        self.x = x
        self.y = y
```

### 2. Modern Dataclasses (`@dataclass`)
Automatically generates `__init__`, `__repr__`, `__eq__`, and hashing methods.

```python
from dataclasses import dataclass, field

@dataclass(frozen=True)  # Immutable dataclass
class UserDTO:
    user_id: int
    username: str
    email: str
    tags: list[str] = field(default_factory=list)
```

---

## 9️⃣ CPython Memory Model & Garbage Collection

```
+-------------------------------------------------------------------+
|                        CPYTHON MEMORY MANAGEMENT                  |
+-------------------------------------------------------------------+
|                                                                   |
| 1. Reference Counting (Primary GC)                                |
|    - Each object header contains ob_refcnt                       |
|    - When refcount reaches 0 -> Memory immediately freed          |
|                                                                   |
| 2. Cyclic Garbage Collector (Secondary GC)                        |
|    - Detects reference cycles (e.g., A references B, B references A) |
|    - Uses 3 generations (Gen 0, Gen 1, Gen 2)                    |
|    - Traces container objects (tuples, lists, dicts, user objects)|
+-------------------------------------------------------------------+
```

### Reference Counting Demo
```python
import sys

x = [1, 2, 3]
print(sys.getrefcount(x))  # 2 (x variable + function parameter copy)
y = x
print(sys.getrefcount(x))  # 3
del y
print(sys.getrefcount(x))  # 2
```
