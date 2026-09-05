# 00_4_4: Polymorphism in Python

---

## 1. What is Polymorphism?

**Polymorphism** originates from Greek, meaning "many forms." In OOP, it refers to the capability of different classes to respond to the same method invocation in their own unique way.

It enables unified code interfaces to process objects of varying types transparently.

---

## 2. Duck Typing: Dynamic Polymorphism

Unlike statically typed languages (Java, C++) which enforce explicit inheritance hierarchies or interface declarations for polymorphism, Python uses **Duck Typing**:

> *"If it walks like a duck and quacks like a duck, it's a duck."*

Python evaluates an object's compatibility based on the **presence of specific methods/attributes at runtime**, rather than its explicit class lineage.

```python
class Dog:
    def speak(self) -> str:
        return "Woof!"

class Cat:
    def speak(self) -> str:
        return "Meow!"

class Car:
    def speak(self) -> str:
        return "Vroom!"

# Polymorphic Function (Doesn't check type, only checks if .speak() exists)
def make_it_speak(entity):
    print(entity.speak())

# Demonstration across completely unrelated classes
make_it_speak(Dog())  # Output: Woof!
make_it_speak(Cat())  # Output: Meow!
make_it_speak(Car())  # Output: Vroom! (Car is NOT an animal, but works!)
```

---

## 3. Method Overloading vs Method Overriding

### 3.1 Method Overriding (Runtime Polymorphism)
Subclasses override parent class method implementations. Supported natively.

```python
class Payment:
    def process(self, amount: float):
        print(f"Processing generic payment of ${amount}")

class CreditCardPayment(Payment):
    def process(self, amount: float):  # Overrides Payment.process
        print(f"Processing credit card payment of ${amount} with 2% fee.")

p: Payment = CreditCardPayment()
p.process(100.0)  # Output: Processing credit card payment...
```

### 3.2 Method Overloading in Python (Compile-time Polymorphism)
In Java/C++, defining multiple methods with the same name but different parameter signatures is supported. **In Python, defining a method multiple times inside a class simply overwrites the previous definitions!**

```python
# ❌ INCORRECT (Last definition overwrites earlier ones)
class Calculator:
    def add(self, a, b):
        return a + b

    def add(self, a, b, c): # Overwrites add(self, a, b)!
        return a + b + c

# calc = Calculator()
# calc.add(2, 3) # ❌ TypeError: missing 1 required positional argument: 'c'
```

#### Pythonic Alternatives for Method Overloading:

1. **Default Argument Values**:
   ```python
   class Calculator:
       def add(self, a: float, b: float, c: float = 0.0) -> float:
           return a + b + c

   calc = Calculator()
   print(calc.add(2, 3))     # Output: 5.0
   print(calc.add(2, 3, 4))  # Output: 9.0
   ```

2. **Single Dispatch Functions (`functools.singledispatch`)**:
   Enables function overloading based on the type of the first argument.
   ```python
   from functools import singledispatch

   @singledispatch
   def format_data(data):
       raise NotImplementedError("Unsupported data type")

   @format_data.register(int)
   def _(data: int):
       return f"Integer: {data}"

   @format_data.register(list)
   def _(data: list):
       return f"List of {len(data)} items"

   print(format_data(42))        # Output: Integer: 42
   print(format_data([1, 2, 3])) # Output: List of 3 items
   ```

---

## 4. Operator Overloading via Magic (Dunder) Methods

Python achieves syntactic polymorphism by allowing custom classes to overload built-in operators (`+`, `-`, `==`, `len()`, `str()`) using **Dunder (Double Underscore)** methods.

```python
class Vector2D:
    def __init__(self, x: float, y: float):
        self.x = x
        self.y = y

    # Overload '+' operator
    def __add__(self, other: "Vector2D") -> "Vector2D":
        if not isinstance(other, Vector2D):
            return NotImplemented
        return Vector2D(self.x + other.x, self.y + other.y)

    # Overload '==' operator
    def __eq__(self, other: object) -> bool:
        if not isinstance(other, Vector2D):
            return False
        return self.x == other.x and self.y == other.y

    # Overload str() and print()
    def __str__(self) -> str:
        return f"Vector({self.x}, {self.y})"

    # Overload len()
    def __len__(self) -> int:
        return int((self.x**2 + self.y**2)**0.5)

v1 = Vector2D(3, 4)
v2 = Vector2D(1, 2)

v3 = v1 + v2     # Calls v1.__add__(v2)
print(v3)        # Output: Vector(4.0, 6.0)
print(v1 == v2)  # Output: False
print(len(v1))   # Output: 5 (Magnitude calculation)
```

---

## 5. Static Duck Typing with `typing.Protocol` (PEP 544)

While traditional Duck Typing happens dynamically at runtime, Python 3.8+ introduced `typing.Protocol` for **structural subtyping**. This allows static type checkers (like MyPy) to verify polymorphic duck-typing without inheritance!

```python
from typing import Protocol

# Define structural contract (Interface)
class Renderable(Protocol):
    def render(self) -> str:
        ...

# Button matches Renderable implicitly WITHOUT inheriting from it!
class Button:
    def render(self) -> str:
        return "<button>Click Me</button>"

class Image:
    def render(self) -> str:
        return "<img src='logo.png' />"

# Static type checking guarantees component has .render() method
def draw_component(component: Renderable):
    print(component.render())

draw_component(Button()) # Output: <button>Click Me</button>
draw_component(Image())  # Output: <img src='logo.png' />
```

---

## 6. Summary Checklist

- [x] Polymorphism allows different classes to expose identical interface contracts.
- [x] Python uses dynamic Duck Typing ("walks like a duck...").
- [x] Traditional method overloading is not natively supported (use default args, `*args`, or `singledispatch`).
- [x] Operator overloading is implemented using dunder methods (`__add__`, `__eq__`, `__str__`).
- [x] Structural subtyping via `typing.Protocol` enables static duck typing with type checkers.
