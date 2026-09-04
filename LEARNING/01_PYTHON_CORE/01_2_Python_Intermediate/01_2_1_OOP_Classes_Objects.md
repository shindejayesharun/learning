# 🐍 Python OOP: Classes & Objects — Detailed Guide

---

## 1️⃣ OOP Fundamentals

### 🔹 What is OOP?
**Object-Oriented Programming (OOP)** is a programming paradigm based on the concept of **"objects"**, which bundle **data (attributes)** and **behavior (methods)** together.

```python
class Dog:
    def __init__(self, name):
        self.name = name      # data
    def bark(self):           # behavior
        print(f"{self.name} says Woof!")

d = Dog("Rex")
d.bark()   # Rex says Woof!
```

**Why OOP?**
- Models real-world entities
- Promotes code reusability
- Improves maintainability
- Encourages modular design

---

### 🔹 Four Pillars Overview

| Pillar | Meaning | Example |
|--------|---------|---------|
| **Encapsulation** | Hiding internal state, exposing controlled access | `_balance`, `get_balance()` |
| **Abstraction** | Hiding complexity, showing essentials | `car.drive()` (hide engine logic) |
| **Inheritance** | Deriving new classes from existing ones | `class Dog(Animal)` |
| **Polymorphism** | Same interface, different behavior | `speak()` behaves differently per class |

```python
class Animal:
    def speak(self): pass

class Dog(Animal):       # Inheritance
    def speak(self):     # Polymorphism
        return "Woof"

class Cat(Animal):
    def speak(self):
        return "Meow"

for a in [Dog(), Cat()]:
    print(a.speak())   # Woof / Meow
```

---

### 🔹 When to Use OOP

✅ Use OOP when:
- You have **shared state** across many functions
- Domain has **natural objects** (users, products, accounts)
- You need **reusability** through inheritance
- Code complexity demands **clear structure**

❌ Avoid OOP when:
- Simple scripts with linear flow
- Functional pipeline fits better (data transformations)
- Overhead of classes adds no value

---

### 🔹 Python's OOP Model

- Everything in Python is an **object** (`int`, `str`, `functions`, even `classes` themselves)
- Classes are **first-class objects** → can be passed, returned, modified
- Python supports **multiple inheritance**, **duck typing**, **metaclasses**
- Uses **reference counting + cyclic garbage collector** for memory
- **Dynamic** in nature: attributes/methods can be added at runtime

```python
print(type(5))            # <class 'int'>
print(type(Dog))          # <class 'type'>
print(isinstance(Dog, object))  # True
```

---

## 2️⃣ Class Definition

### 🔹 `class` Keyword
Used to define a new class.

```python
class MyClass:
    pass
```

### 🔹 Class Name Convention
- **PascalCase** (a.k.a. CapWords): `BankAccount`, `HttpClient`
- PEP 8 standard

```python
class BankAccount:        # ✅ Correct
    pass

class bank_account:       # ❌ Wrong convention
    pass
```

### 🔹 Class Body
Contains:
- Docstring
- Class attributes
- Methods
- Special dunder methods

```python
class Car:
    """Represents a car."""         # docstring
    wheels = 4                       # class attribute

    def __init__(self, brand):       # constructor
        self.brand = brand           # instance attribute

    def drive(self):                 # method
        print(f"{self.brand} is driving")
```

### 🔹 Class as Namespace
A class acts like a **namespace** that binds names (attrs/methods) together.

```python
print(Car.__dict__)
# {'__module__': ..., 'wheels': 4, '__init__': ..., 'drive': ..., ...}
```

---

## 3️⃣ Objects / Instances

### 🔹 Creating Objects
Instantiate by **calling the class** like a function.

```python
c1 = Car("Toyota")
c2 = Car("Honda")
print(c1.brand, c2.brand)   # Toyota Honda
```

### 🔹 `__new__` vs `__init__`

| Method | Role |
|--------|------|
| `__new__(cls, ...)` | **Creates** the object (allocates memory) |
| `__init__(self, ...)` | **Initializes** the created object |

```python
class Example:
    def __new__(cls, *args, **kwargs):
        print("__new__ called")
        instance = super().__new__(cls)
        return instance

    def __init__(self):
        print("__init__ called")

e = Example()
# __new__ called
# __init__ called
```

> `__new__` is rarely overridden — only for **immutables** (str, int, tuple) or **singletons**.

### 🔹 Object Identity (`id()`)
Each object has a unique identity (memory address).

```python
a = [1, 2, 3]
b = a
c = [1, 2, 3]
print(id(a), id(b), id(c))
print(a is b)   # True (same object)
print(a is c)   # False (different object, same content)
print(a == c)   # True (equal value)
```

### 🔹 Object Attributes
Attributes are stored in `__dict__` of the instance.

```python
class Person:
    def __init__(self, name):
        self.name = name

p = Person("Alice")
print(p.__dict__)     # {'name': 'Alice'}
```

---

## 4️⃣ Instance Attributes

### 🔹 Defined in `__init__`
Each instance gets its **own copy** of these attributes.

```python
class Student:
    def __init__(self, name, grade):
        self.name = name
        self.grade = grade

s1 = Student("Bob", 90)
s2 = Student("Eve", 85)
print(s1.name, s2.name)   # Bob Eve (independent)
```

### 🔹 Dynamic Attribute Addition
Python lets you **add new attributes at runtime**.

```python
s1.age = 20          # valid only for s1
print(s1.age)        # 20
print(s2.age)        # AttributeError
```

### 🔹 `__dict__`
A dictionary storing the instance's writable attributes.

```python
print(s1.__dict__)   # {'name': 'Bob', 'grade': 90, 'age': 20}
print(s2.__dict__)   # {'name': 'Eve', 'grade': 85}
```

> To prevent dynamic attributes, use `__slots__`:
```python
class Strict:
    __slots__ = ['x', 'y']
```

---

## 5️⃣ Class Attributes

### 🔹 Defined at Class Level
Shared by all instances unless shadowed.

```python
class Circle:
    pi = 3.14159             # class attribute
    def __init__(self, r):
        self.r = r
    def area(self):
        return Circle.pi * self.r ** 2
```

### 🔹 Shared Across Instances

```python
c1 = Circle(2)
c2 = Circle(5)
print(c1.pi, c2.pi)         # 3.14159 3.14159 (shared)
```

### 🔹 Access via `self` vs `ClassName`

```python
print(Circle.pi)    # ✅ Preferred
print(c1.pi)        # ✅ Works (looks up via class)
c1.pi = 99          # ❌ Creates INSTANCE attr, shadows class attr
print(c1.pi)        # 99  (instance attr)
print(c2.pi)        # 3.14159  (class attr unchanged)
```

### 🔹 Mutable Class Attribute Pitfall ⚠️

```python
class Container:
    items = []                       # shared mutable list

a = Container()
b = Container()
a.items.append("x")

print(a.items)    # ['x']
print(b.items)    # ['x']  ❌ NOT intended!
```

**Fix:** Initialize mutables inside `__init__`:

```python
class Container:
    def __init__(self):
        self.items = []              # each instance gets own list
```

---

## 6️⃣ Methods

### 🔹 Instance Methods

#### First Parameter: `self`
Refers to the **current instance**.

```python
class Calculator:
    def __init__(self, value):
        self.value = value

    def add(self, x):
        self.value += x
        return self.value
```

#### Accessing Instance Attributes
Inside methods, use `self.attr`:

```python
calc = Calculator(10)
calc.add(5)
print(calc.value)   # 15
```

#### Calling Other Methods
Use `self.method_name()`:

```python
class Calculator:
    def add(self, x): self.value += x; return self.value
    def double_add(self, x):
        self.add(x)
        self.add(x)
        return self.value
```

### 🔹 `self` Parameter

| Property | Detail |
|----------|--------|
| What is it? | Reference to the current instance |
| Can be renamed? | Yes — but **convention is `self`** |
| Auto-passed? | Yes — Python injects it automatically |

```python
class Demo:
    def show(this):       # legal but discouraged
        print("Hello from", this)

d = Demo()
d.show()                  # Python passes d as `this`
# Equivalent: Demo.show(d)
```

---

## 7️⃣ `__init__` Constructor

### 🔹 Purpose
Initializes a newly created object’s state.

### 🔹 Called Automatically
Triggered right after `__new__` returns the instance.

```python
class Book:
    def __init__(self, title):
        self.title = title
        print(f"Book '{self.title}' created")

b = Book("1984")    # Book '1984' created  (auto-called)
```

### 🔹 Can Take Arguments
Accept positional & keyword args, defaults, *args, **kwargs.

```python
class Employee:
    def __init__(self, name, salary=3000, **extras):
        self.name = name
        self.salary = salary
        self.extras = extras

e = Employee("Sam", 5000, dept="IT", remote=True)
print(e.extras)   # {'dept': 'IT', 'remote': True}
```

### 🔹 Default `__init__`
If you don’t define `__init__`, Python supplies a default empty one.

```python
class Empty: pass

e = Empty()    # works fine, no attributes
```

---

## 8️⃣ Object Lifecycle

Python objects go through three phases:

```
[Creation]  →  [Initialization]  →  [Usage]  →  [Deletion/GC]
 __new__          __init__                     __del__ / GC
```

### 🔹 1. Creation — `__new__`
Allocates memory and returns a new instance.

```python
class Singleton:
    _instance = None
    def __new__(cls):
        if cls._instance is None:
            cls._instance = super().__new__(cls)
        return cls._instance

a = Singleton()
b = Singleton()
print(a is b)   # True
```

### 🔹 2. Initialization — `__init__`
Sets initial attribute values (shown above).

### 🔹 3. Deletion — `__del__`
Called when the object is about to be destroyed.

```python
class Temp:
    def __del__(self):
        print("Object is being destroyed")

t = Temp()
del t    # Object is being destroyed
```

> ⚠️ `__del__` is **not guaranteed** to run at a predictable time (depends on GC). Avoid relying on it for critical cleanup — use **context managers** (`with`) instead.

### 🔹 4. Garbage Collection
Python uses:
1. **Reference counting** → object freed when ref count hits 0
2. **Cyclic GC** → handles reference cycles

```python
import sys
x = [1, 2, 3]
print(sys.getrefcount(x))   # 2 (x + temporary arg)

import gc
gc.collect()                # force collection
gc.disable()                # disable cyclic GC (rarely needed)
```

#### Example: Reference cycle
```python
class Node:
    def __init__(self):
        self.partner = None

a = Node()
b = Node()
a.partner = b
b.partner = a   # cycle!
del a, b        # ref count not 0, but cyclic GC reclaims them
```

---

## 🧠 Summary Cheat Sheet

| Concept | Key Point |
|---------|-----------|
| Class | Blueprint for objects |
| Object | Instance of a class |
| `__new__` | Creates object |
| `__init__` | Initializes object |
| `self` | Reference to current instance |
| Instance attr | Per-object, defined in `__init__` |
| Class attr | Shared, defined in class body |
| Mutable class attr pitfall | Use `__init__` for mutables |
| `__dict__` | Stores instance attributes |
| `__del__` | Destructor (unreliable timing) |
| GC | Reference counting + cyclic collector |

---

Would you like me to continue with the next topic (e.g., **Inheritance**, **Polymorphism**, **Magic Methods**, or **@property / decorators**) in the same detailed format?