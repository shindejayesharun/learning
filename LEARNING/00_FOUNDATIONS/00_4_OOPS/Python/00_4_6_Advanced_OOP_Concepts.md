# 00_4_6: Advanced OOP Concepts in Python

---

## 1. Memory Optimization via `__slots__`

By default, Python stores an instance's attributes inside a dynamic dictionary named `__dict__`. While highly flexible, dictionaries carry memory overhead (hash table structure) per object instance.

When creating millions of lightweight objects, this overhead becomes prohibitive.

### The Solution: `__slots__`
Defining `__slots__` tells Python to bypass `__dict__` and allocate a **fixed-size compact array** for specified attributes.

```python
import sys

# Standard Class (Uses __dict__)
class StandardPoint:
    def __init__(self, x: float, y: float):
        self.x = x
        self.y = y

# Optimized Class (Uses __slots__)
class OptimizedPoint:
    __slots__ = ('x', 'y')  # Fixed attribute structure

    def __init__(self, x: float, y: float):
        self.x = x
        self.y = y

p1 = StandardPoint(1.0, 2.0)
p2 = OptimizedPoint(1.0, 2.0)

# Memory comparison of instance attribute storage:
print(f"Standard instance storage size: {sys.getsizeof(p1.__dict__)} bytes")
# Output: Standard instance storage size: 104 bytes (approx)

try:
    print(p2.__dict__)
except AttributeError:
    print("OptimizedPoint has NO __dict__! Memory conserved.")
```

---

## 2. Modern Dataclasses (`@dataclass`)

Introduced in Python 3.7 (PEP 557), the `@dataclass` decorator automatically generates boilerplate methods like `__init__()`, `__repr__()`, `__eq__()`, and `__hash__()` based on type annotations.

### 2.1 Basic Dataclass

```python
from dataclasses import dataclass, field

@dataclass
class User:
    id: int
    name: str
    email: str
    is_active: bool = True  # Default value

u1 = User(1, "Alice", "alice@example.com")
u2 = User(1, "Alice", "alice@example.com")

# Automatically generated __repr__
print(u1) 
# Output: User(id=1, name='Alice', email='alice@example.com', is_active=True)

# Automatically generated __eq__ (Compares attribute values, not memory identity)
print(u1 == u2)  # Output: True
```

### 2.2 Immutable Dataclasses (`frozen=True`)

Setting `frozen=True` makes instances immutable (read-only) and hashable (can be used as dictionary keys or set elements).

```python
@dataclass(frozen=True)
class Point3D:
    x: float
    y: float
    z: float

pt = Point3D(1.0, 2.0, 3.0)
# pt.x = 5.0 # ❌ FrozenInstanceError: cannot assign to field 'x'
```

### 2.3 Mutable Defaults with `field(default_factory=...)`

Never assign mutable defaults (`list`, `dict`) directly in dataclass definitions. Use `field(default_factory=...)`.

```python
@dataclass
class Department:
    name: str
    employees: list[str] = field(default_factory=list) # Fresh list per instance

dept = Department("Engineering")
dept.employees.append("Jayesh")
print(dept.employees)  # Output: ['Jayesh']
```

---

## 3. Metaclasses: The "Class of a Class"

In Python, **everything is an object — including classes themselves**. A **metaclass** is the class used to create a class object.

```
+-------------------+
|     Metaclass     |  (e.g., `type`) Creates classes
+-------------------+
          |
          v
+-------------------+
|       Class       |  (e.g., `Car`) Creates instances
+-------------------+
          |
          v
+-------------------+
|     Instance      |  (e.g., `my_car`)
+-------------------+
```

By default, all classes in Python are instances of the built-in metaclass **`type`**.

### 3.1 Creating a Custom Metaclass

A custom metaclass inherits from `type` and overrides `__new__` to intercept, modify, or validate class creation at import time!

```python
# Custom Metaclass enforcing uppercase attribute naming convention
class EnforceUppercaseMeta(type):
    def __new__(cls, name, bases, dct):
        for attr_name in dct:
            if not attr_name.startswith("__") and not attr_name.isupper():
                raise TypeError(f"Attribute '{attr_name}' in class '{name}' must be UPPERCASE!")
        return super().__new__(cls, name, bases, dct)

# Applying Metaclass using `metaclass=`
try:
    class Configuration(metaclass=EnforceUppercaseMeta):
        DB_HOST = "localhost" # OK
        db_port = 5432        # ❌ TypeError!
except TypeError as e:
    print(f"Metaclass Validation Error: {e}")
```

---

## 4. Advanced Dunder Methods

### 4.1 Context Managers (`__enter__` and `__exit__`)
Enable objects to be managed cleanly using `with` statements (resource cleanup, lock releasing, connection closing).

```python
class ManagedFile:
    def __init__(self, filename: str, mode: str):
        self.filename = filename
        self.mode = mode
        self.file = None

    def __enter__(self):
        print(f"[Context]: Opening file {self.filename}...")
        self.file = open(self.filename, self.mode)
        return self.file  # Bound to `as` target variable

    def __exit__(self, exc_type, exc_val, exc_tb):
        print("[Context]: Closing file automatically...")
        if self.file:
            self.file.close()
        return False  # Do not suppress exceptions

# Usage:
# with ManagedFile("test.txt", "w") as f:
#     f.write("Hello World!")
```

### 4.2 Callable Objects (`__call__`)
Allows an object instance to be called like a regular function: `obj()`.

```python
class Multiplier:
    def __init__(self, factor: int):
        self.factor = factor

    def __call__(self, x: int) -> int:
        return x * self.factor

double = Multiplier(2)
triple = Multiplier(3)

print(double(5))  # Output: 10 (Calls double.__call__(5))
print(triple(5))  # Output: 15 (Calls triple.__call__(5))
```

---

## 5. Summary Checklist

- [x] Use `__slots__` to eliminate `__dict__` overhead for high-volume objects.
- [x] Use `@dataclass` to auto-generate `__init__`, `__repr__`, and `__eq__`.
- [x] Use `frozen=True` on dataclasses for immutability and hashability.
- [x] Metaclasses inherit from `type` and intercept class creation logic.
- [x] Implement `__enter__` and `__exit__` to create custom context managers (`with` statements).
- [x] Implement `__call__` to make instances callable functions.
