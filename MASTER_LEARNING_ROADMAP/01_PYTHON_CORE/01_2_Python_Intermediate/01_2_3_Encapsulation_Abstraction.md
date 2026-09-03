# 🐍 Python OOP: Encapsulation & Abstraction — Detailed Guide

---

## 1️⃣ Encapsulation

### 🔹 What is Encapsulation?
Encapsulation is the bundling of **data (attributes)** and **methods** that operate on that data into a single unit (a class). It also restricts direct access to some of the object's components to prevent accidental interference and misuse.

### 🔹 Data Hiding
In languages like Java or C++, you have strict `public`, `private`, and `protected` keywords. Data hiding prevents external code from modifying internal state directly (e.g., setting a bank balance to `-1000`).

### 🔹 Python's Approach (Convention)
Python has **no strict access modifiers**. The Python philosophy is: *"We are all consenting adults here."* 
Instead of enforcing restrictions at the compiler level, Python uses **naming conventions** to indicate how attributes should be used. 

---

## 2️⃣ Access Modifiers (Convention)

### 🔹 Public (no prefix)
Accessible from anywhere (inside the class, outside the class, subclasses).

```python
class Car:
    def __init__(self, brand):
        self.brand = brand    # Public attribute

c = Car("Toyota")
print(c.brand)               # Accessible anywhere
```

### 🔹 Protected (`_single underscore`)
Intended to be accessed **only within the class and its subclasses**. 

#### Convention Only
Python does **not** prevent you from accessing it. It is simply a developer warning: *"This is an internal implementation detail. Use at your own risk."*

```python
class Car:
    def __init__(self):
        self._engine_status = "OFF"  # Protected

c = Car()
print(c._engine_status)             # Works, but frowned upon!
```

#### Name Mangling (Not for `_`)
A common misconception is that `_` triggers name mangling. It does **not**. `_attr` is just a regular attribute with a naming convention.

#### When to Use
- Internal helper methods.
- Attributes that subclasses might need to access or override, but external code shouldn't rely on.

### 🔹 Private (`__double underscore`)
Intended to be accessible **only within the class itself**.

#### Name Mangling
Python "mangles" (rewrites) the name of attributes starting with two underscores to prevent naming collisions in subclasses.
`__attribute` becomes `_ClassName__attribute`.

#### How Mangling Works
```python
class BankAccount:
    def __init__(self, owner, balance):
        self.owner = owner
        self.__balance = balance    # Mangled to _BankAccount__balance

    def deposit(self, amount):
        self.__balance += amount    # Accessed internally
```

#### Accessing Private Members
You *can* still access them if you know the mangled name, though it's highly discouraged.

```python
acc = BankAccount("Alice", 1000)
# print(acc.__balance)             # AttributeError
print(acc._BankAccount__balance)   # 1000 (Works, but bad practice!)
```

#### When to Use
- To guarantee that a subclass won't accidentally override your internal attribute.
- To clearly signal that an attribute is strictly an internal implementation detail of *this specific class*.

---

## 3️⃣ Properties (`@property`)

Since Python lacks strict getters and setters, it uses the built-in `@property` decorator. This allows you to expose attributes as if they are public, while secretly running methods behind the scenes.

### 🔹 Getter
Allows you to read an attribute, potentially adding logic or formatting.

```python
class Temperature:
    def __init__(self, celsius):
        self._celsius = celsius

    @property
    def celsius(self):
        return self._celsius

t = Temperature(25)
print(t.celsius)   # Accessed like an attribute, not t.celsius()
```

### 🔹 Setter (`@x.setter`)
Allows you to validate or process data before assigning it to the attribute.

```python
class Temperature:
    def __init__(self, celsius):
        self.celsius = celsius  # This will trigger the setter!

    @property
    def celsius(self):
        return self._celsius

    @celsius.setter
    def celsius(self, value):
        if value < -273.15:
            raise ValueError("Temperature below absolute zero!")
        self._celsius = value
```

### 🔹 Deleter (`@x.deleter`)
Runs logic when the attribute is deleted using the `del` keyword.

```python
    @celsius.deleter
    def celsius(self):
        print("Deleting temperature...")
        del self._celsius

t = Temperature(25)
del t.celsius  # Prints: Deleting temperature...
```

### 🔹 Computed Attributes
Properties are great for attributes that are calculated dynamically from other attributes. They always stay up-to-date.

```python
class Rectangle:
    def __init__(self, width, height):
        self.width = width
        self.height = height

    @property
    def area(self):
        return self.width * self.height  # Recalculated if width/height change

r = Rectangle(5, 10)
print(r.area)  # 50
r.width = 6
print(r.area)  # 60
```

### 🔹 Validation
As shown in the setter example, properties are the Pythonic way to validate data before it enters your object, keeping the internal state valid.

### 🔹 Backing Store Pattern
When you use properties, you need a place to actually store the data. The convention is to use a protected/private attribute with the same name prefixed by an underscore.

```python
class User:
    def __init__(self, username):
        self.username = username   # Calls setter

    @property
    def username(self):
        return self._username      # Reads backing store

    @username.setter
    def username(self, value):
        if len(value) < 3:
            raise ValueError("Too short")
        self._username = value     # Writes to backing store
```
*Benefit:* You can start with a simple public attribute `self.x`, and later change it to a property `@property def x()` without breaking any external code that uses `obj.x`.

---

## 4️⃣ Abstraction

### 🔹 What is Abstraction?
While Encapsulation is about *hiding internal state*, Abstraction is about **hiding implementation details** and exposing only the essential features to the user. 
- **Encapsulation:** "Hide the variables, provide methods to access them."
- **Abstraction:** "Hide the complex engine logic, provide a simple `start_car()` button."

### 🔹 Hiding Implementation Details
When you call `requests.get("url")`, you don't need to know how the HTTP TCP/IP sockets are built. You just need the URL. The complexity is abstracted away.

```python
class EmailService:
    def send_email(self, to, subject, body):
        self._connect_to_smtp_server()
        self._format_mime(to, subject, body)
        self._transfer_data()
        self._close_connection()

# User only sees this:
service = EmailService()
service.send_email("bob@example.com", "Hi", "Hello Bob")
```

### 🔹 Abstract Classes (Preview)
Python provides the `abc` (Abstract Base Class) module to enforce abstraction. You can define a "blueprint" method that **must** be implemented by any subclass.

```python
from abc import ABC, abstractmethod

class Animal(ABC):           # Inherit from ABC
    @abstractmethod          # Decorator to mark abstract method
    def make_sound(self):
        pass

# a = Animal()              # TypeError: Cannot instantiate abstract class

class Dog(Animal):
    def make_sound(self):    # Must implement this!
        return "Woof"

d = Dog()
print(d.make_sound())        # Woof
```

### 🔹 Interface-like Behavior
Python doesn't have a formal `interface` keyword like Java. However, an Abstract Base Class with **only abstract methods** (and no concrete attributes/methods) acts exactly like an interface. It defines a contract: "Any class that inherits me must provide these methods."

```python
class ShapeInterface(ABC):
    @abstractmethod
    def draw(self): pass
    
    @abstractmethod
    def area(self): pass

# Any class inheriting ShapeInterface is guaranteed to have draw() and area()
```

---

## 🧠 Summary Cheat Sheet

| Concept | Key Point | Syntax / Keyword |
|---------|-----------|------------------|
| **Public** | Accessible everywhere | `self.name` |
| **Protected** | Convention for internal/subclass use | `self._name` |
| **Private** | Name-mangled to prevent clashes | `self.__name` |
| **Name Mangling** | Rewrites `__name` to `_ClassName__name` | Automatic |
| **Getter** | Read attribute with logic | `@property` |
| **Setter** | Validate/Write attribute with logic | `@attr.setter` |
| **Deleter** | Logic for deleting attribute | `@attr.deleter` |
| **Backing Store** | The actual variable behind the property | `self._attr` |
| **Abstraction** | Hiding complexity, exposing essentials | `from abc import ABC` |
| **Abstract Method** | Must be overridden by subclass | `@abstractmethod` |