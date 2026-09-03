# 🐍 Python OOP: Inheritance & Polymorphism — Detailed Guide

---

## 1️⃣ Inheritance Fundamentals

### 🔹 What is Inheritance?
Inheritance allows a new class (**child** or **subclass**) to inherit attributes and methods from an existing class (**parent** or **superclass**). This models an **"is-a"** relationship and promotes code reuse.

### 🔹 Parent/Child Relationship
- **Parent (Base) Class**: The class whose features are inherited.
- **Child (Derived) Class**: The class that inherits the features.

```python
class Animal:            # Parent
    def eat(self):
        print("Eating...")

class Dog(Animal):       # Child
    def bark(self):
        print("Woof!")

d = Dog()
d.eat()                  # Inherited from Animal
d.bark()                 # Own method
```

### 🔹 IS-A Relationship
Inheritance should strictly model an **"IS-A"** hierarchy.
- ✅ A `Dog` **IS-A** `Animal`.
- ✅ A `Car` **IS-A** `Vehicle`.
- ❌ A `Car` **HAS-A** `Engine` (This is Composition, not Inheritance).

### 🔹 Code Reuse
Instead of rewriting the `eat()` method for `Dog`, `Cat`, and `Bird`, you write it once in `Animal` and inherit it. This adheres to the **DRY (Don't Repeat Yourself)** principle.

---

## 2️⃣ Single Inheritance

### 🔹 Syntax
Specify the parent class in parentheses.
```python
class Parent:
    pass

class Child(Parent):
    pass
```

### 🔹 `super()` Function
`super()` returns a proxy object that delegates method calls to a parent or sibling class. 

```python
class Vehicle:
    def start_engine(self):
        print("Engine started...")

class Car(Vehicle):
    def start_engine(self):
        super().start_engine()  # Calls Vehicle.start_engine()
        print("Car is ready to drive!")

c = Car()
c.start_engine()
# Engine started...
# Car is ready to drive!
```

### 🔹 Method Resolution
When you access an attribute or method, Python searches for it in the current class first, then traverses up the inheritance chain until it finds it.

```python
# Lookup order for Car: Car -> Vehicle -> object
```

### 🔹 Calling Parent Methods
You can call a parent method directly via `super()`, or explicitly by naming the parent class (though `super()` is the modern, preferred way).

```python
class Base:
    def show(self): print("Base")

class Derived(Base):
    def show(self):
        super().show()      # ✅ Preferred
        Base.show(self)     # ⚠️ Works, but bypasses MRO in multiple inheritance
```

---

## 3️⃣ Method Overriding

### 🔹 Redefining Parent Method
A child class can provide a specific implementation of a method already defined in its parent class.

```python
class Bird:
    def sound(self):
        return "Chirp"

class Duck(Bird):
    def sound(self):        # Overrides parent method
        return "Quack"

print(Duck().sound())       # Quack
```

### 🔹 Calling Overridden Method
You can still access the parent's overridden method using `super()`.

```python
class Duck(Bird):
    def sound(self):
        parent_sound = super().sound()
        return f"Parent says {parent_sound}, I say Quack"
```

### 🔹 Partial Override
Often, you don't want to completely replace the parent's logic; you want to **extend** it. Call `super()`, then add new behavior.

```python
class Employee:
    def __init__(self, name, salary):
        self.name = name
        self.salary = salary

class Manager(Employee):
    def __init__(self, name, salary, department):
        super().__init__(name, salary)   # Partial override: initialize parent attrs
        self.department = department     # Add child-specific attr
```

---

## 4️⃣ `super()` Deep Dive

### 🔹 What `super()` Returns
`super()` does **not** return an instance of the parent class. It returns a **proxy object** that routes method calls to the next class in the **MRO (Method Resolution Order)**.

### 🔹 `super()` in `__init__`
Crucial for ensuring parent classes are properly initialized.

```python
class Base:
    def __init__(self):
        print("Base __init__")

class Child(Base):
    def __init__(self):
        print("Child __init__ - start")
        super().__init__()            # Ensures Base is initialized
        print("Child __init__ - end")

Child()
# Child __init__ - start
# Base __init__
# Child __init__ - end
```

### 🔹 `super()` in Other Methods
Works in any instance method (`@classmethod` too, using `super()` without arguments in modern Python, or `super(cls, cls)`).

```python
class Base:
    def process(self):
        print("Base processing")

class Child(Base):
    def process(self):
        super().process()             # Delegating to parent
        print("Child processing")
```

### 🔹 `super()` with Multiple Inheritance
`super()` follows the **MRO** of the class, not strictly the parent class. This ensures all siblings in a diamond hierarchy are called exactly once.

```python
class A:
    def do(self): print("A.do")

class B(A):
    def do(self): super().do(); print("B.do")

class C(A):
    def do(self): super().do(); print("C.do")

class D(B, C):
    def do(self): super().do(); print("D.do")

d = D()
d.do()
# A.do
# C.do
# B.do
# D.do
```
*(Notice how `super()` in B routes to C, not A, based on the MRO!)*

---

## 5️⃣ Polymorphism

### 🔹 What is Polymorphism?
Polymorphism (Greek: "many forms") means the same function or method name can operate on different types of objects, invoking the appropriate behavior for that specific object.

### 🔹 Duck Typing in Python
Python follows the duck typing principle: *"If it walks like a duck and quacks like a duck, it is a duck."* Python doesn't care about the actual type, only that the object has the required methods.

```python
class Duck:
    def speak(self): return "Quack"

class Dog:
    def speak(self): return "Woof"

class Robot:
    def speak(self): return "Beep"

def make_sound(entity):   # No type checking! Just calls speak()
    print(entity.speak())

make_sound(Duck())        # Quack
make_sound(Dog())         # Woof
make_sound(Robot())       # Beep
```

### 🔹 Method Overriding as Polymorphism
A parent reference holding a child object will execute the child's overridden method.

```python
animals = [Duck(), Dog()]
for animal in animals:
    print(animal.speak()) # Polymorphic behavior
```

### 🔹 Polymorphic Functions
Python's built-in functions are heavily polymorphic.

```python
print(len("hello"))       # 5 (String implements __len__)
print(len([1, 2, 3]))     # 3 (List implements __len__)
print(len({"a": 1}))      # 1 (Dict implements __len__)
```

### 🔹 Polymorphic Collections
You can store different objects in a collection and iterate over them, treating them uniformly as long as they share an interface.

```python
class JSONExporter:
    def export(self, data): return f"JSON: {data}"

class CSVExporter:
    def export(self, data): return f"CSV: {data}"

exporters = [JSONExporter(), CSVExporter()]
for exp in exporters:
    print(exp.export("User Data"))
```

---

## 6️⃣ `isinstance()` and `issubclass()`

### 🔹 Type Checking (`isinstance`)
Checks if an object is an instance of a class or any of its subclasses. 

```python
class Animal: pass
class Dog(Animal): pass

d = Dog()
print(isinstance(d, Dog))       # True
print(isinstance(d, Animal))    # True (Because Dog IS-A Animal)
print(isinstance(d, object))    # True (Everything is an object)
```
You can pass a tuple of classes: `isinstance(d, (Dog, Cat))`

### 🔹 Inheritance Checking (`issubclass`)
Checks if a class is derived from another class.

```python
print(issubclass(Dog, Animal))  # True
print(issubclass(Animal, Dog))  # False
print(issubclass(bool, int))    # True (Python bool is a subclass of int!)
```

### 🔹 When to Use vs Avoid

| Action | Recommendation | Reason |
|--------|----------------|--------|
| **Use `isinstance()`** | When you need to differentiate between fundamentally different types that don't share a method. | `if isinstance(val, (int, float)):` before doing math. |
| **Avoid `isinstance()`** | If you are checking type just to call a method that both types share. | Violates Duck Typing. Just call `obj.method()` and let it fail if unsupported. |
| **Avoid `type() ==`** | Never use `type(obj) == ClassName` | It ignores inheritance! Always use `isinstance()` instead. |

---

## 7️⃣ Diamond Problem Preview

### 🔹 What is the Diamond Problem?
Occurs in **Multiple Inheritance** when a class `D` inherits from `B` and `C`, and both `B` and `C` inherit from `A`. 

If `B` and `C` override a method from `A`, which method does `D` inherit? `B`'s or `C`'s? And if `D` calls `super()`, does it call `A` twice (once via B, once via C)?

```text
      A
     / \
    B   C
     \ /
      D
```

### 🔹 MRO Introduction
Python solves this elegantly using **C3 Linearization** to determine the **Method Resolution Order (MRO)**.

The MRO defines the exact linear order in which Python searches for methods and uses `super()`.

For class `D(B, C)` in the diamond above, Python's MRO is:
`D -> B -> C -> A -> object`

**How Python solves the Diamond Problem:**
1. `D.do()` is called.
2. `D` calls `super().do()` → goes to `B`.
3. `B` calls `super().do()` → goes to `C` (NOT `A`!).
4. `C` calls `super().do()` → goes to `A`.
5. `A` executes.

This guarantees `A` is only called **once**, preventing duplicate initialization.

You can view the MRO of any class using `__mro__` or `help(ClassName)`:

```python
class A: pass
class B(A): pass
class C(A): pass
class D(B, C): pass

print(D.__mro__)
# (<class '__main__.D'>, <class '__main__.B'>, <class '__main__.C'>, <class '__main__.A'>, <class 'object'>)
```

---

## 🧠 Summary Cheat Sheet

| Concept | Key Point |
|---------|-----------|
| **Inheritance** | `class Child(Parent):` establishes IS-A relationship. |
| **`super()`** | Proxy object to call next class in MRO. |
| **Overriding** | Child redefines parent method to change/extend behavior. |
| **Polymorphism** | Same interface, different underlying forms. |
| **Duck Typing** | "If it quacks like a duck..." Focus on behavior, not type. |
| **`isinstance()`** | Checks object type including parent classes. |
| **`issubclass()`** | Checks if a class inherits from another. |
| **MRO** | C3 Linearization. Determines `super()` path. Solves Diamond Problem. |

---

Would you like to continue with the next topic (e.g., **Multiple Inheritance & Mixins Deep Dive**, **Magic/Dunder Methods**, or **Properties & Decorators**) in the same detailed format?