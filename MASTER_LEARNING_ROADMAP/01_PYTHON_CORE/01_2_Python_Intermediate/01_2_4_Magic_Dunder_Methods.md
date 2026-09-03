# 🐍 Python OOP: Magic / Dunder Methods — Detailed Guide

**Dunder** (Double Underscore) methods, also known as **magic methods** or **special methods**, are predefined methods in Python that allow you to integrate your custom classes with Python's built-in syntax and functions (like `len()`, `print()`, `+`, `==`).

---

## 1️⃣ What are Dunder Methods?

### 🔹 Naming Convention (`__name__`)
They always start and end with two underscores (e.g., `__init__`, `__str__`). This prevents naming conflicts with your custom methods.

### 🔹 Called Implicitly
You rarely call dunder methods directly (e.g., `obj.__len__()`). Instead, Python calls them implicitly when you use built-in functions or operators (e.g., `len(obj)`).

### 🔹 Overriding Built-in Behavior
By defining these methods in your class, you dictate how your custom objects behave when passed to built-in functions. This is called **Operator Overloading** when dealing with mathematical operators.

---

## 2️⃣ Object Representation

### 🔹 `__str__`
- **Purpose**: Provides a **user-friendly**, readable string representation.
- **Triggered by**: `str(obj)`, `print(obj)`, `f"{obj}"`.

### 🔹 `__repr__`
- **Purpose**: Provides a **developer-friendly**, unambiguous string representation. Ideally, it should look like a valid Python expression that could recreate the object (`eval()`-able).
- **Triggered by**: `repr(obj)`, or when `__str__` is missing (acts as a fallback).

```python
class Point:
    def __init__(self, x, y):
        self.x, self.y = x, y

    def __repr__(self):
        return f"Point({self.x}, {self.y})"  # Developer friendly

    def __str__(self):
        return f"({self.x}, {self.y})"        # User friendly

p = Point(2, 3)
print(p)       # (2, 3)        -> __str__
print(repr(p)) # Point(2, 3)   -> __repr__
```

### 🔹 `__format__`
Called by `format(obj, format_spec)` and f-strings (`f"{obj:spec}"`).

```python
class Color:
    def __init__(self, rgb): self.rgb = rgb
    def __format__(self, format_spec):
        if format_spec == 'hex':
            return f"#{self.rgb:X}"
        return str(self.rgb)

c = Color(255)
print(f"{c:hex}")  # #FF
```

### 🔹 `__bytes__`
Called by `bytes(obj)` to convert the object into a byte representation.

---

## 3️⃣ Comparison Methods

Allow your objects to be compared using standard operators.

| Operator | Method |
|----------|--------|
| `==` | `__eq__(self, other)` |
| `!=` | `__ne__(self, other)` |
| `<` | `__lt__(self, other)` |
| `<=` | `__le__(self, other)` |
| `>` | `__gt__(self, other)` |
| `>=` | `__ge__(self, other)` |

```python
class Student:
    def __init__(self, grade): self.grade = grade
    def __lt__(self, other): return self.grade < other.grade
    def __eq__(self, other): return self.grade == other.grade
```

### 🔹 `functools.total_ordering`
Writing all 6 comparison methods is tedious. If you define `__eq__` and **one** other (like `__lt__`), `total_ordering` generates the rest.

```python
from functools import total_ordering

@total_ordering
class Student:
    def __init__(self, grade): self.grade = grade
    def __eq__(self, other): return self.grade == other.grade
    def __lt__(self, other): return self.grade < other.grade

# Now <=, >, >=, != all work automatically!
```

---

## 4️⃣ Arithmetic Methods

Allow your objects to interact with math operators.

| Operator | Method | Example |
|----------|--------|---------|
| `+` | `__add__` | `obj + other` |
| `-` | `__sub__` | `obj - other` |
| `*` | `__mul__` | `obj * other` |
| `/` | `__truediv__` | `obj / other` |
| `//` | `__floordiv__` | `obj // other` |
| `%` | `__mod__` | `obj % other` |
| `**` | `__pow__` | `obj ** other` |

### 🔹 Reflected Versions (`__radd__`, etc.)
If `a + b` is called, Python first tries `a.__add__(b)`. If `a` doesn't know how to add `b`, it returns `NotImplemented`. Python then tries `b.__radd__(a)` (reflected).

```python
class Money:
    def __init__(self, amount): self.amount = amount
    def __add__(self, other): return Money(self.amount + other.amount)
    def __radd__(self, other):  # Handles int + Money
        if other == 0: return self
        return Money(self.amount + other)
```

### 🔹 In-Place Versions (`__iadd__`, etc.)
Triggered by augmented assignment (`+=`). If not defined, Python falls back to `__add__` and reassigns the variable.

---

## 5️⃣ Type Conversion

Allow objects to be cast to primitive types.

- `__int__`: Called by `int(obj)`
- `__float__`: Called by `float(obj)`
- `__complex__`: Called by `complex(obj)`
- `__bool__`: Called by `bool(obj)`, `if obj:`. (If not defined, defaults to `True` unless `__len__` returns 0).

```python
class Measurement:
    def __init__(self, val): self.val = val
    def __int__(self): return int(self.val)
    def __bool__(self): return self.val > 0

m = Measurement(5.7)
print(int(m))  # 5
if m: print("Positive") # Positive
```

---

## 6️⃣ Container Methods

Make your object behave like a list, dict, or set.

| Function/Operator | Method |
|-------------------|--------|
| `len(obj)` | `__len__` |
| `obj[key]` | `__getitem__(self, key)` |
| `obj[key] = val` | `__setitem__(self, key, val)` |
| `del obj[key]` | `__delitem__(self, key)` |
| `item in obj` | `__contains__(self, item)` |

```python
class Deck:
    def __init__(self): self.cards = ['A', 'K', 'Q']
    def __len__(self): return len(self.cards)
    def __getitem__(self, i): return self.cards[i]
    def __contains__(self, item): return item in self.cards

d = Deck()
print(len(d))  # 3
print(d[0])    # A
print('K' in d) # True
```

### 🔹 Iteration (`__iter__` & `__next__`)
- `__iter__`: Called by `iter(obj)` or `for x in obj:`. Must return an iterator object (usually `self`).
- `__next__`: Called to get the next value. Raise `StopIteration` when exhausted.
- `__reversed__`: Called by `reversed(obj)`.

---

## 7️⃣ Callable

### 🔹 `__call__`
Allows an instance to behave like a function. If a class defines `__call__`, you can execute its instances using `obj()`.

### 🔹 Making Objects Callable
```python
class Multiplier:
    def __init__(self, factor): self.factor = factor
    def __call__(self, x):
        return x * self.factor

double = Multiplier(2)
print(double(10))  # 20 (Called like a function!)
```

### 🔹 Use Cases
- **Stateful functions**: The object remembers state between calls (like the `factor` above).
- **Decorators**: Class-based decorators use `__call__` to wrap functions.
- **Machine Learning Models**: PyTorch/TensorFlow models use `model(input_data)` to perform forward passes.

---

## 8️⃣ Context Manager

Allow objects to be used with the `with` statement (e.g., `with open('file') as f:`).

- `__enter__(self)`: Setup logic (e.g., open file, acquire lock). Must return the resource.
- `__exit__(self, exc_type, exc_val, exc_tb)`: Teardown logic (e.g., close file, release lock). If it returns `True`, Python suppresses any exceptions that occurred inside the `with` block.

```python
class FileManager:
    def __init__(self, filename): self.filename = filename
    def __enter__(self):
        self.file = open(self.filename, 'w')
        return self.file
    def __exit__(self, exc_type, exc_val, exc_tb):
        self.file.close()
        print("File closed safely.")

with FileManager('test.txt') as f:
    f.write("Hello")
# File closed safely.
```

---

## 9️⃣ Attribute Access

These give you ultimate control over how attributes are read and written.

### 🔹 `__getattribute__`
Called for **every** attribute access (e.g., `obj.x`). 
⚠️ *Warning*: Very easy to cause infinite recursion here. Must use `super().__getattribute__()`.

### 🔹 `__getattr__`
Called **only** when the attribute is **not found** in the object's `__dict__` or class. Great for dynamic attributes or proxies.

```python
class DynamicDict:
    def __init__(self, d): self._d = d
    def __getattr__(self, name):
        if name in self._d: return self._d[name]
        raise AttributeError(f"'{name}' not found")

dd = DynamicDict({'a': 1})
print(dd.a) # 1
```

### 🔹 `__setattr__`
Called when assigning an attribute (`obj.x = 5`). To avoid infinite recursion, modify `self.__dict__` directly or use `super().__setattr__()`.

### 🔹 `__delattr__`
Called when deleting an attribute (`del obj.x`).

### 🔹 `__dir__`
Called by `dir(obj)`. Useful to hide or expose specific attributes in IDE autocompletion.

---

## 🔟 Other Useful Dunders

### 🔹 `__hash__` and `__eq__` Relationship
An object is **hashable** (can be used as a dictionary key or in a set) only if it defines `__hash__` and `__eq__`.
- **Rule**: If `a == b`, then `hash(a)` **must** equal `hash(b)`.
- If you define `__eq__` but not `__hash__`, Python sets `__hash__ = None` (making it unhashable) because equal objects must have equal hashes.

```python
class Person:
    def __init__(self, name): self.name = name
    def __eq__(self, other): return self.name == other.name
    def __hash__(self): return hash(self.name)

p1, p2 = Person("Alice"), Person("Alice")
d = {p1: "Data"}
print(d[p2])  # Works! Because p1 == p2 and hash matches.
```

### 🔹 `__slots__`
By default, Python stores instance attributes in a dynamic `__dict__`. `__slots__` overrides this.

#### Memory Optimization
If you have millions of instances, `__dict__` consumes a lot of RAM. `__slots__` tells Python to use a fixed-size array for attributes instead, drastically reducing memory overhead.

#### Preventing Dynamic Attributes
You cannot add attributes that aren't listed in `__slots__`.

#### Trade-offs
- ✅ Massive memory savings.
- ✅ Slightly faster attribute access.
- ❌ Cannot use `obj.__dict__`.
- ❌ Cannot easily add new attributes at runtime.
- ❌ Inheritance from slotted classes can be tricky.

```python
class Point:
    __slots__ = ['x', 'y']  # Only 'x' and 'y' are allowed
    def __init__(self, x, y):
        self.x, self.y = x, y

p = Point(1, 2)
p.z = 3  # AttributeError: 'Point' object has no attribute 'z'
```

---

## 🧠 Summary Cheat Sheet

| Category | Methods | Purpose |
|----------|---------|---------|
| **Representation** | `__str__`, `__repr__` | String formatting for users/devs |
| **Comparison** | `__eq__`, `__lt__`, etc. | `==`, `<`, `>` operators |
| **Arithmetic** | `__add__`, `__mul__`, etc. | `+`, `*`, `/` operators |
| **Containers** | `__len__`, `__getitem__` | `len()`, indexing, `in` |
| **Iteration** | `__iter__`, `__next__` | `for x in obj:` |
| **Callable** | `__call__` | `obj()` syntax |
| **Context Mgr**| `__enter__`, `__exit__` | `with obj:` syntax |
| **Attribute** | `__getattr__`, `__setattr__` | Intercept dynamic attr access |
| **Hashing** | `__hash__` | Use as dict keys / in sets |
| **Optimization**| `__slots__` | Reduce memory, block new attrs |

---