In Python, **Abstract Base Classes (ABCs)** are a formal mechanism for defining interfaces and enforcing implementation contracts. While Python is dynamically typed and famously relies on "Duck Typing" (if it walks like a duck and quacks like a duck, it is a duck), ABCs provide a way to say: *"If you want to be treated as a duck, you MUST implement the `quack()` method."*

ABCs allow you to define a base class that **cannot be instantiated** on its own and requires subclasses to implement specific methods. They are the standard way to achieve **Abstraction** in Python.

Here is a detailed breakdown of how they work, their advanced features, and modern alternatives.

---

### 1. The Problem ABCs Solve

Without ABCs, if you want to create a base class that outlines a required interface, you might raise `NotImplementedError`:

```python
class PaymentProcessor:
    def pay(self, amount):
        raise NotImplementedError("Subclasses must implement this")

class StripeProcessor(PaymentProcessor):
    pass # Oops! I forgot to implement 'pay'

# The error only happens at RUNTIME when you try to call it
processor = StripeProcessor() # No error here
processor.pay(100) # Error happens here: NotImplementedError
```

**The ABC Advantage:** ABCs move this error from *runtime* to *instantiation time*. If a subclass forgets to implement an abstract method, Python will throw a `TypeError` the moment you try to create an instance of it, preventing bugs before they happen.

---

### 2. The Core Mechanism: `abc` Module

To create an ABC, you must inherit from `ABC` (from the `abc` module) and use the `@abstractmethod` decorator.

```python
from abc import ABC, abstractmethod

class PaymentProcessor(ABC):
    
    @abstractmethod
    def pay(self, amount):
        """Subclasses must implement this method."""
        pass

    @abstractmethod
    def refund(self, amount):
        pass

# 1. Cannot instantiate the ABC directly
# processor = PaymentProcessor()  
# TypeError: Can't instantiate abstract class PaymentProcessor with abstract methods pay, refund

# 2. Cannot instantiate a subclass that doesn't implement everything
class StripeProcessor(PaymentProcessor):
    def pay(self, amount):
        print(f"Stripe: Charging ${amount}")

# stripe = StripeProcessor() 
# TypeError: Can't instantiate abstract class StripeProcessor with abstract methods refund

# 3. Fully implemented subclass
class PaypalProcessor(PaymentProcessor):
    def pay(self, amount):
        print(f"PayPal: Charging ${amount}")
        
    def refund(self, amount):
        print(f"PayPal: Refunding ${amount}")

paypal = PaypalProcessor() # Works perfectly!
paypal.pay(100)
```

**Under the Hood:** `ABC` is actually a class that uses a specific metaclass (`ABCMeta`). When a class inherits from `ABC`, the metaclass intercepts the class creation. It checks the class's `__abstractmethods__` set. If the set is not empty, `__call__` raises a `TypeError`, preventing instantiation.

---

### 3. Abstract Properties

You can force subclasses to define specific attributes by combining `@property` with `@abstractmethod`.

```python
from abc import ABC, abstractmethod

class Vehicle(ABC):
    def __init__(self):
        self._speed = 0

    @property
    @abstractmethod
    def max_speed(self):
        """Subclasses must define this property."""
        pass

class Car(Vehicle):
    @property
    def max_speed(self):
        return 200

class Bicycle(Vehicle):
    pass

car = Car()
print(car.max_speed) # 200

# bike = Bicycle()
# TypeError: Can't instantiate abstract class Bicycle with abstract method max_speed
```
*Crucial Detail:* The order of decorators matters. `@property` must be applied closest to the function, and `@abstractmethod` on top of it.

---

### 4. Concrete Methods in ABCs (The Template Method Pattern)

An ABC does not consist *only* of abstract methods. You can write concrete methods in an ABC. This allows you to define an algorithm's skeleton in the base class, while forcing subclasses to provide the specific steps.

This is known as the **Template Method Pattern**.

```python
from abc import ABC, abstractmethod

class DataScraper(ABC):
    # This is a CONCRETE method. Subclasses inherit it as-is.
    def scrape(self):
        """The template algorithm."""
        html = self.fetch_url()
        data = self.parse_html(html)
        self.save_to_db(data)
        print("Scraping complete.")

    # These are the steps subclasses MUST implement
    @abstractmethod
    def fetch_url(self):
        pass

    @abstractmethod
    def parse_html(self, html):
        pass

    def save_to_db(self, data):
        # Concrete method with a default implementation
        print(f"Saved {data} to database.")

class ImageScraper(DataScraper):
    def fetch_url(self):
        return "<html><img src='pic.jpg'></html>"

    def parse_html(self, html):
        # logic to extract image URLs
        return ["pic.jpg"]

scraper = ImageScraper()
scraper.scrape()
# Output:
# Saved ['pic.jpg'] to database.
# Scraping complete.
```

---

### 5. Abstract Methods with Implementations (Default Fallbacks)

An `@abstractmethod` can actually contain code. Subclasses can access this default implementation using `super()`.

```python
from abc import ABC, abstractmethod

class BaseLogger(ABC):
    @abstractmethod
    def log(self, message):
        # Default implementation
        print(f"[LOG]: {message}")

class FileLogger(BaseLogger):
    def log(self, message):
        # Call the abstract method's default implementation via super()
        super().log(message)
        # Then add specific behavior
        with open("log.txt", "a") as f:
            f.write(message + "\n")

logger = FileLogger()
logger.log("System started")
# Output: [LOG]: System started (and writes to file)
```

---

### 6. Virtual Subclasses (`register()`)

This is a unique and powerful Python feature. You can register a class as a "virtual subclass" of an ABC, **even if it does not inherit from it**. 

This tells Python: *"Trust me, this class behaves like this ABC."* `isinstance()` and `issubclass()` will return `True` for the registered class.

```python
from abc import ABC

class MyInterface(ABC):
    pass

class UnrelatedClass:
    pass

# Register UnrelatedClass as a subclass of MyInterface
MyInterface.register(UnrelatedClass)

obj = UnrelatedClass()
print(isinstance(obj, MyInterface)) # Output: True
```
*Warning:* This only tricks `isinstance()`. It does not enforce that `UnrelatedClass` actually implements any abstract methods, nor does it inherit any methods from the ABC. Use it sparingly, mostly for type-hinting compatibility with third-party libraries.

---

### 7. Built-in ABCs in Python (`collections.abc`)

Python uses ABCs extensively internally. The `collections.abc` module provides a rich set of pre-built ABCs. 

If you inherit from them, Python requires you to implement abstract methods, but **gives you concrete methods for free** once you do.

**Example: `Sequence`**
To make a custom class behave like a list, you must implement `__getitem__` and `__len__`. If you inherit from `collections.abc.Sequence`, Python gives you `__contains__`, `__iter__`, `__reversed__`, `index()`, and `count()` automatically based on your two implemented methods.

```python
from collections.abc import Sequence

class MyCustomList(Sequence):
    def __init__(self, data):
        self._data = list(data)

    def __getitem__(self, index):
        return self._data[index]

    def __len__(self):
        return len(self._data)

my_list = MyCustomList([10, 20, 30])

print(len(my_list))    # 2 (Implemented)
print(my_list[1])      # 20 (Implemented)

print(20 in my_list)    # True (Inherited automatically from Sequence!)
print(my_list.count(20)) # 1 (Inherited automatically!)
```

---

### 8. The Modern Alternative: `typing.Protocol` (PEP 544)

Since Python 3.8, there is an alternative to ABCs called **Protocols**. 
*   ABCs use **Nominal Subtyping**: A class "is-a" type because it explicitly inherits from it.
*   Protocols use **Structural Subtyping** (Static Duck Typing): A class "is-a" type because it has the right methods, regardless of inheritance.

```python
from typing import Protocol

# Define a protocol
class PaymentProtocol(Protocol):
    def pay(self, amount: float) -> None:
        ...

# This class does NOT inherit from PaymentProtocol
class CryptoWallet:
    def pay(self, amount: float) -> None:
        print(f"Paying {amount} in crypto")

# A type checker (like mypy) recognizes CryptoWallet as a PaymentProtocol
# because it has a matching `pay` method.
def checkout(processor: PaymentProtocol, amount: float):
    processor.pay(amount)

# mypy: OK!
checkout(CryptoWallet(), 50.0) 
```

**ABC vs Protocol:**
*   Use **ABCs** when you want to provide a base class with default implementations (Template Method), and you want runtime enforcement (instantiation fails if methods are missing).
*   Use **Protocols** when you just want to define a contract for type-checkers (mypy, IDEs) without forcing users to inherit from your class, keeping the code decoupled and flexible.

---

### Summary Cheat Sheet

| Feature | Syntax / Mechanism | Purpose |
| :--- | :--- | :--- |
| **Create ABC** | Inherit from `ABC` | Define an un-instantiable base class. |
| **Require Method** | `@abstractmethod` | Force subclasses to implement a method or fail at instantiation. |
| **Require Property** | `@property` + `@abstractmethod` | Force subclasses to define a specific attribute. |
| **Template Method** | Concrete methods in ABC | Define an algorithm skeleton; let subclasses fill in the steps. |
| **Virtual Subclass** | `ABC.register(Class)` | Trick `isinstance()` without inheritance. |
| **Built-in ABCs** | `collections.abc` | Get free methods (like `.count()`) by implementing minimal protocols. |
| **Modern Alternative**| `typing.Protocol` | Static duck typing. No inheritance required, checked by mypy/IDEs. |