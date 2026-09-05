# 🐍 Python Object-Oriented Programming (OOP) Module Index

Welcome to the Python OOP learning module. Below is the structured index of all detailed topic guides and comprehensive references:

## 📚 Table of Contents & Topic Modules

1. **[00_4_1_Classes_and_Objects.md](file:///c:/Users/hp/Documents/jayesh/learning/LEARNING/00_FOUNDATIONS/00_4_OOPS/Python/00_4_1_Classes_and_Objects.md)** — Class blueprints, object instantiation, `__init__` vs `__new__`, `self`, instance vs class attributes, `@classmethod`, `@staticmethod`, memory model (`__dict__`).
2. **[00_4_2_Encapsulation.md](file:///c:/Users/hp/Documents/jayesh/learning/LEARNING/00_FOUNDATIONS/00_4_OOPS/Python/00_4_2_Encapsulation.md)** — Attribute visibility conventions (`_protected`, `__private`), Name Mangling, Pythonic `@property` getters, setters (`@prop.setter`), deleters, and data validation.
3. **[00_4_3_Inheritance.md](file:///c:/Users/hp/Documents/jayesh/learning/LEARNING/00_FOUNDATIONS/00_4_OOPS/Python/00_4_3_Inheritance.md)** — Single/Multilevel/Multiple inheritance, `super()` calls, method overriding, Diamond Problem, and Method Resolution Order (MRO / C3 Linearization).
4. **[00_4_4_Polymorphism.md](file:///c:/Users/hp/Documents/jayesh/learning/LEARNING/00_FOUNDATIONS/00_4_OOPS/Python/00_4_4_Polymorphism.md)** — Duck Typing, operator overloading via dunder methods (`__add__`, `__eq__`), method overloading alternatives (`singledispatch`), and structural subtyping (`typing.Protocol`).
5. **[00_4_5_Abstraction.md](file:///c:/Users/hp/Documents/jayesh/learning/LEARNING/00_FOUNDATIONS/00_4_OOPS/Python/00_4_5_Abstraction.md)** — Abstract Base Classes (`abc.ABC`), `@abstractmethod`, concrete methods in ABCs, abstract properties, formal vs informal interfaces.
6. **[00_4_6_Advanced_OOP_Concepts.md](file:///c:/Users/hp/Documents/jayesh/learning/LEARNING/00_FOUNDATIONS/00_4_OOPS/Python/00_4_6_Advanced_OOP_Concepts.md)** — Memory optimization with `__slots__`, `@dataclass` decorators, Metaclasses (`type`), context managers (`__enter__`/`__exit__`), and callable objects (`__call__`).
7. **[00_4_Python_OOP_Complete_Guide.md](file:///c:/Users/hp/Documents/jayesh/learning/LEARNING/00_FOUNDATIONS/00_4_OOPS/Python/00_4_Python_OOP_Complete_Guide.md)** — Complete single-page master guide for quick reference and cheat sheets.

---

Switching to Python is a great move. Because you already understand the 4 pillars from Java, learning Python OOP will be much easier. 

However, Python's philosophy is different. Java is strictly object-oriented and rigid (everything must be in a class, types are strict). Python is dynamically typed, flexible, and relies heavily on **conventions** rather than strict rules (like `private` keywords).

Here is a comprehensive, step-by-step guide to mastering OOP in Python, highlighting the differences from Java as we go.

---

### Topic 1: Classes and Objects in Python

In Python, a class is defined using the `class` keyword. Unlike Java, you don't need to enclose everything in a separate file, and types are inferred.

#### 1. The Constructor and `self`
In Java, the constructor has the same name as the class. In Python, the constructor is a special method named `__init__` (short for initialize). 

Also, in Java, `this` is implicit. In Python, you must explicitly pass the current object as the first parameter of every instance method. By convention, we call this parameter `self` (it is the equivalent of Java's `this`).

```python
# Define the Class
class Car:
    
    # The Constructor
    def __init__(self, color, model):
        # 'self.color' creates an instance variable attached to the object
        self.color = color
        self.model = model

    # Instance Method
    def drive(self):
        # Notice we use 'self.color' to access the variable
        print(f"The {self.color} {self.model} is driving.")

# Creating an Object (Notice: no 'new' keyword in Python)
my_car = Car("Red", "Toyota")
my_car.drive() 
```

#### 2. Class Variables vs. Instance Variables
*   **Instance Variables** (`self.color`): Belong to the specific object. Each car has its own color.
*   **Class Variables**: Belong to the class itself. Shared across all objects.

```python
class Car:
    # Class Variable
    wheels = 4 

    def __init__(self, color):
        self.color = color # Instance Variable

car1 = Car("Red")
car2 = Car("Blue")

print(car1.wheels) # 4 (Accessed via object)
print(Car.wheels)  # 4 (Accessed via class)
```

---

### Topic 2: Encapsulation (Python Style)

Here is the biggest difference from Java: **Python does not have `private` or `protected` keywords.** Everything is technically public. 

Instead, Python uses **naming conventions** to indicate that something should not be touched directly.

1.  **Public:** `variable_name` (Anyone can access).
2.  **Protected (Convention):** `_variable_name` (A single underscore. It means "for internal use only, please don't touch this from outside." Python doesn't stop you, but programmers respect it).
3.  **Private (Name Mangling):** `__variable_name` (A double underscore. Python actually scrambles the variable name internally to make it harder to access accidentally).

To implement true encapsulation with getters and setters, Pythonic code uses the `@property` decorator.

```python
class BankAccount:
    def __init__(self, owner, initial_balance):
        self.owner = owner
        self.__balance = initial_balance  # Name-mangled (Private)

    # Getter using @property
    @property
    def balance(self):
        return self.__balance

    # Setter using @balance.setter
    @balance.setter
    def balance(self, amount):
        if amount >= 0:
            self.__balance = amount
        else:
            print("Error: Balance cannot be negative!")

account = BankAccount("Alice", 1000)

# Using the getter (Looks like a field access, but calls the method)
print(account.balance)  # Output: 1000

# Using the setter (Looks like assignment, but runs validation)
account.balance = 500   
print(account.balance)  # Output: 500

account.balance = -100  # Output: Error: Balance cannot be negative!
```
*Notice how we don't use `account.getBalance()`. The `@property` decorator lets us access it like a normal attribute `account.balance`, but secretly runs a method behind the scenes.*

---

### Topic 3: Inheritance

Inheritance in Python is very similar to Java, but the syntax is different. We use parentheses `class Child(Parent):` instead of the `extends` keyword.

#### 1. Basic Inheritance and `super()`
In Java, you call `super(name)`. In Python, you call `super().__init__(name)`.

```python
# Parent Class
class Animal:
    def __init__(self, name):
        self.name = name

    def eat(self):
        print(f"{self.name} is eating.")

# Child Class inheriting from Animal
class Dog(Animal):
    def __init__(self, name, breed):
        # Call the parent constructor
        super().__init__(name) 
        self.breed = breed

    def bark(self):
        print(f"{self.name} says Woof!")

dog = Dog("Buddy", "Labrador")
dog.eat()  # Inherited from Animal
dog.bark() # Own method
```

#### 2. Multiple Inheritance (The Big Difference)
Unlike Java, **Python supports Multiple Inheritance**. A class can inherit from multiple parent classes at the same time.

```python
class Flyable:
    def fly(self):
        print("Flying high!")

class Swimmable:
    def swim(self):
        print("Swimming fast!")

# FlyingFish inherits from BOTH classes
class FlyingFish(Flyable, Swimmable):
    pass

fish = FlyingFish()
fish.fly()
fish.swim()
```
*(Note: If both parents have a method with the same name, Python uses the **MRO (Method Resolution Order)**—a left-to-right, depth-first search—to decide which one to use. You can view it by printing `FlyingFish.mro()`).*

---

### Topic 4: Polymorphism and Duck Typing

Polymorphism in Python is much more relaxed than in Java because Python is dynamically typed. 

#### 1. Duck Typing
Java requires interfaces and strict inheritance for polymorphism. Python uses a concept called **Duck Typing**: *"If it walks like a duck and quacks like a duck, it is a duck."*

Python doesn't care what type of object it is. It only cares if the object has the method being called.

```python
class Dog:
    def speak(self):
        return "Woof!"

class Cat:
    def speak(self):
        return "Meow!"

class Car:
    def speak(self):
        return "Vroom!"

# This function doesn't care what type 'animal' is.
# It just calls .speak(). If the object has it, it works.
def make_sound(animal):
    print(animal.speak())

dog = Dog()
cat = Cat()
car = Car()

make_sound(dog) # Woof!
make_sound(cat) # Meow!
make_sound(car) # Vroom! (Even though a Car is not an Animal!)
```

#### 2. Operator Overloading (Magic Methods)
In Java, `+` only works with numbers or Strings. In Python, you can redefine how operators (`+`, `-`, `==`) work on your custom objects using **Dunder Methods** (Double Underscore methods).

```python
class Vector:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    # This overloads the '+' operator
    def __add__(self, other):
        return Vector(self.x + other.x, self.y + other.y)

    # This overloads how the object looks when printed
    def __str__(self):
        return f"Vector({self.x}, {self.y})"

v1 = Vector(2, 3)
v2 = Vector(5, 7)

v3 = v1 + v2  # Calls v1.__add__(v2)
print(v3)     # Output: Vector(7, 10)
```

---

### Topic 5: Abstraction

Python doesn't have an `abstract` keyword built directly into the syntax. To create abstract classes and enforce implementation, you must import the `abc` (Abstract Base Class) module.

```python
from abc import ABC, abstractmethod

# ABC means this class is an Abstract Base Class
class Vehicle(ABC):
    
    @abstractmethod
    def start_engine(self):
        pass # No implementation

    # Can have concrete methods too
    def honk(self):
        print("Beep beep!")

# class Car(Vehicle):
#    pass

# car = Car() # ERROR! Can't instantiate because start_engine wasn't implemented.

class GasCar(Vehicle):
    def start_engine(self):
        print("Vroom! Gas engine starts.")

gas_car = GasCar()
gas_car.start_engine() # Valid, method is implemented
gas_car.honk()         # Inherited concrete method
```

---

### Summary of Java vs Python OOP:

| Feature | Java | Python |
| :--- | :--- | :--- |
| **Typing** | Static (Types checked at compile time) | Dynamic (Types checked at runtime) |
| **Instantiation** | `Car c = new Car();` | `c = Car()` |
| **Constructor** | Same name as class | `__init__(self, ...)` |
| **Encapsulation** | `private`, `protected`, `public` keywords | Conventions (`_`, `__`) and `@property` |
| **Inheritance** | Single only (extends), Interfaces | Multiple Inheritance allowed |
| **Polymorphism** | Requires Inheritance or Interfaces | Duck Typing (No inheritance required) |
| **Abstraction** | `abstract` keyword, `interface` keyword | `abc` module, `@abstractmethod` |

---

### Where to go from here?
You now have the complete theoretical and practical foundation for OOP in Python. 

If you want to practice this right now, I highly recommend building a **Library Management System** in Python:
1. Make an abstract class `Item` with an abstract method `display_info()`.
2. Make `Book` and `DVD` classes that inherit from `Item` and implement `display_info()`.
3. Use `__init__` to set their titles and IDs, and use private variables (`__`) with `@property` to handle their availability status (whether they are checked out or not).

Let me know if you want to see the solution to that practice project, or if you want to move on to Advanced Python topics like `@classmethod`, `@staticmethod`, or Metaclasses!