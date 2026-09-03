In Object-Oriented Programming (OOP), **Encapsulation** and **Abstraction** are two fundamental pillars. While they are closely related and often confused, they serve distinct purposes. 

*   **Encapsulation** is about *hiding the internal state and data* of an object and forcing all interactions to go through a controlled public interface. (The "How").
*   **Abstraction** is about *hiding the complex implementation details* and exposing only the essential features to the user. (The "What").

Python handles these concepts differently than strictly typed languages like Java or C++, relying heavily on conventions. Here is a detailed breakdown.

---

### 1. Encapsulation in Python

Encapsulation is the practice of bundling data (attributes) and methods that operate on that data into a single unit (a class), and restricting direct access to some of the object's components.

#### A. Python's Access Modifiers (By Convention)
Unlike Java, Python has no strict `private` or `protected` keywords. Instead, it uses naming conventions to indicate the intended visibility of an attribute.

1.  **Public Attributes:** (No prefix) 
    Accessible from anywhere.
    ```python
    class Car:
        def __init__(self):
            self.color = "Red"  # Public
    ```
2.  **Protected Attributes:** (Single underscore prefix `_`) 
    *Intended* for internal use within the class and its subclasses. Python does *not* prevent outside access; it is purely a "gentleman's agreement" among developers.
    ```python
    class Car:
        def __init__(self):
            self._engine_status = "Off"  # Protected
    ```
3.  **Private Attributes:** (Double underscore prefix `__`)
    Python actually enforces this, but through a mechanism called **Name Mangling**. It makes it difficult (but not impossible) to access the attribute from outside the class.
    ```python
    class Car:
        def __init__(self):
            self.__vin_number = "12345ABC"  # Private
    ```

#### B. Name Mangling in Detail
When you prefix an attribute with double underscores (`__`), Python automatically renames it internally to `_ClassName__attrName`. This prevents accidental overriding of attributes in subclasses and protects against accidental external modification.

```python
class BankAccount:
    def __init__(self, owner, initial_balance):
        self.owner = owner
        self.__balance = initial_balance  # Name-mangled to _BankAccount__balance

    def deposit(self, amount):
        if amount > 0:
            self.__balance += amount

account = BankAccount("Alice", 1000)

# print(account.__balance)  # AttributeError: 'BankAccount' object has no attribute '__balance'

# We can still access it if we know the mangled name (Python doesn't enforce true privacy)
print(account._BankAccount__balance)  # Output: 1000
```
*Python Philosophy:* "We are all consenting adults here." If a developer really wants to access a private variable, Python allows it, but the double underscore signals that they shouldn't.

#### C. The Pythonic Way: Properties (`@property`)
Instead of using `__private_var` and writing traditional `get_x()` and `set_x()` methods, Python encourages the use of the `@property` decorator. This allows you to encapsulate data while providing a clean, attribute-like access point.

```python
class Temperature:
    def __init__(self, celsius):
        self._celsius = celsius  # Protected backing field

    # The Getter
    @property
    def celsius(self):
        print("Getting temperature...")
        return self._celsius

    # The Setter
    @celsius.setter
    def celsius(self, value):
        print("Setting temperature...")
        if value < -273.15:
            raise ValueError("Temperature below absolute zero is impossible.")
        self._celsius = value

# Usage
temp = Temperature(25)
print(temp.celsius)   # Calls the getter -> Output: 25
temp.celsius = 30     # Calls the setter
# temp.celsius = -300  # Raises ValueError!
```
*Why this is powerful:* You can start with a public attribute (`self.celsius = celsius`). Later, if you need to add validation logic, you can change it to a `@property` **without breaking any existing code** that uses `obj.celsius`. This is true, flexible encapsulation.

---

### 2. Abstraction in Python

Abstraction is the process of hiding complex implementation details and showing only the essential features of the object. It focuses on *what* an object does rather than *how* it does it.

Think of a car: You know how to use the steering wheel, accelerator, and brakes (the abstract interface). You don't need to know the exact mechanical processes happening under the hood (the implementation).

In Python, abstraction is primarily achieved through **Abstract Base Classes (ABCs)**.

#### A. The `abc` Module
Python provides the `abc` (Abstract Base Class) module. You create an abstract class by inheriting from `ABC` and using the `@abstractmethod` decorator.

```python
from abc import ABC, abstractmethod

# 1. Define an Abstract Base Class (The Interface)
class PaymentProcessor(ABC):
    
    @abstractmethod
    def pay(self, amount):
        pass  # No implementation here. Just the contract.

    @abstractmethod
    def refund(self, amount):
        pass

# 2. Attempting to instantiate an ABC raises an error
# processor = PaymentProcessor() # TypeError: Can't instantiate abstract class

# 3. Concrete Classes (The Implementations)
class StripeProcessor(PaymentProcessor):
    def pay(self, amount):
        print(f"Charging ${amount} via Stripe API.")
        
    def refund(self, amount):
        print(f"Refunding ${amount} via Stripe API.")

class PaypalProcessor(PaymentProcessor):
    def pay(self, amount):
        print(f"Charging ${amount} via PayPal API.")
        
    def refund(self, amount):
        print(f"Refunding ${amount} via PayPal API.")

# Usage
def checkout(processor: PaymentProcessor, amount: float):
    # The function doesn't care HOW the payment is processed, 
    # only that the processor CAN process it.
    processor.pay(amount)

checkout(StripeProcessor(), 50.0)
checkout(PaypalProcessor(), 20.0)
```

#### B. Why Use Abstraction?
1.  **Enforcing a Contract:** If you are building a framework, ABCs force other developers to implement specific methods. If they subclass `PaymentProcessor` but forget to implement `refund()`, Python will throw a `TypeError` the moment they try to instantiate it.
2.  **Decoupling:** The `checkout` function doesn't need to be updated when a new `ApplePayProcessor` is added. It only interacts with the abstract interface.

#### C. Advanced Abstraction Features
Abstract classes can have a mix of abstract methods (must be overridden) and concrete methods (shared logic).

```python
from abc import ABC, abstractmethod

class DataScraper(ABC):
    def __init__(self, url):
        self.url = url

    # Abstract Method: Subclasses MUST implement this
    @abstractmethod
    def parse_html(self, html):
        pass

    # Concrete Method: Subclasses inherit this directly.
    def scrape(self):
        print(f"Fetching data from {self.url}...")
        html = "<html>...</html>"  # Simulate fetching
        data = self.parse_html(html)
        print(f"Scraping complete. Found: {data}")

class ImageScraper(DataScraper):
    def parse_html(self, html):
        return ["image1.jpg", "image2.png"]

scraper = ImageScraper("http://example.com")
scraper.scrape()
```

You can also create abstract properties using `@property` and `@abstractmethod` together, or use `@classmethod` and `@staticmethod` with `@abstractmethod`.

---

### 3. Encapsulation vs. Abstraction: The Summary

| Feature | Encapsulation | Abstraction |
| :--- | :--- | :--- |
| **Core Goal** | Protect object data and prevent unauthorized external access or mutation. | Hide complex implementation logic and expose a simplified interface. |
| **Focus** | Internal state of a single object. | Architecture and interaction between objects. |
| **Python Tools** | Private/Protected attributes (`__`, `_`), `@property`, getters/setters. | Abstract Base Classes (`ABC`), `@abstractmethod`, Interfaces. |
| **Analogy** | The safe that holds the money. You need a key (method) to access it. | The ATM screen. You press a button, and it gives you money without showing you the bank's internal network operations. |

**How they work together:** You use **Abstraction** to define the interface of your system (e.g., `class Shape` with an `area()` method). Inside the concrete implementations (`class Circle`), you use **Encapsulation** to safely store the radius so a user can't accidentally set it to a negative string and break the `area()` calculation.