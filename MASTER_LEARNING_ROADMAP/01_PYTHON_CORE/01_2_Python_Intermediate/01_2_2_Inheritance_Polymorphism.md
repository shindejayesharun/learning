In Object-Oriented Programming (OOP), **Inheritance** and **Polymorphism** are two pillars that work hand-in-hand to promote code reuse, flexibility, and maintainability. 

*   **Inheritance** allows a new class to take on (inherit) the properties and behaviors of an existing class. It establishes an **"is-a"** relationship (e.g., a Car *is a* Vehicle).
*   **Polymorphism** (from Greek, meaning "many forms") allows objects of different classes to be treated as objects of a common superclass. It lets you call the same method on different objects, and each object responds in its own specific way.

Here is a detailed breakdown of how Python handles these concepts.

---

### 1. Inheritance in Detail

#### A. The Basics: Parent and Child Classes
The class being inherited from is called the **Parent** (or Base/Superclass). The class that inherits is the **Child** (or Derived/Subclass). The child receives all attributes and methods from the parent.

```python
# Parent Class
class Vehicle:
    def __init__(self, make, year):
        self.make = make
        self.year = year

    def start_engine(self):
        return f"The {self.make} engine starts...vroom!"

# Child Class (inherits from Vehicle)
class Car(Vehicle):
    def __init__(self, make, year, model):
        super().__init__(make, year)  # Call the parent's __init__
        self.model = model

# Usage
my_car = Car("Toyota", 2022, "Corolla")
print(my_car.start_engine()) # Inherited method!
print(my_car.model)           # Child's own attribute
```

#### B. Method Overriding
A child class can provide its own specific implementation of a method that is already provided by its parent. This is the first step toward Polymorphism.

```python
class Animal:
    def speak(self):
        return "Some generic animal sound"

class Dog(Animal):
    def speak(self): # Overrides the parent method
        return "Woof!"

class Cat(Animal):
    def speak(self): # Overrides the parent method
        return "Meow!"

print(Dog().speak()) # Output: Woof!
```

#### C. The `super()` Function
`super()` gives you access to methods of the parent class. It is most commonly used inside `__init__` to ensure the parent class is properly initialized, but it can be used to extend any overridden method.

```python
class Person:
    def __init__(self, name):
        self.name = name

    def greet(self):
        return f"Hello, my name is {self.name}."

class Employee(Person):
    def __init__(self, name, employee_id):
        super().__init__(name) # Initialize the Person part of the object
        self.employee_id = employee_id

    def greet(self):
        # Extend the parent's greet method
        parent_greeting = super().greet()
        return f"{parent_greeting} My employee ID is {self.employee_id}."

print(Employee("Alice", 101).greet())
# Output: Hello, my name is Alice. My employee ID is 101.
```

#### D. Multiple Inheritance
Unlike Java and C#, Python allows a class to inherit from *multiple* parent classes. While powerful, it can lead to complexity.

```python
class Swimmer:
    def swim(self):
        return "Swimming!"

class Flyer:
    def fly(self):
        return "Flying!"

# Duck inherits from both Swimmer and Flyer
class Duck(Swimmer, Flyer):
    pass

d = Duck()
print(d.swim()) # Output: Swimming!
print(d.fly())  # Output: Flying!
```

#### E. The Method Resolution Order (MRO)
If multiple parents have methods with the same name, Python needs a predictable way to decide which one to use. Python uses the **C3 Linearization** algorithm.

The MRO dictates that Python looks for a method:
1. In the current class.
2. In parent classes from left to right.
3. It searches depth-first, but ensures no class is searched twice.

You can view a class's MRO using `ClassName.mro()` or `ClassName.__mro__`.

```python
class A: pass
class B(A): pass
class C(A): pass
class D(B, C): pass

print([cls.__name__ for cls in D.mro()])
# Output: ['D', 'B', 'C', 'A', 'object']
```
*If B and C both had a `do_something()` method, D would use B's method.*

#### F. Mixins
To avoid the "diamond problem" (complex, unpredictable inheritance webs), Python developers heavily rely on **Mixins**. A Mixin is a class that is *not meant to stand on its own*; it exists solely to add a specific piece of functionality to a child class.

```python
class JsonSerializableMixin:
    def to_json(self):
        import json
        return json.dumps(self.__dict__)

class User(JsonSerializableMixin):
    def __init__(self, name):
        self.name = name

u = User("Alice")
print(u.to_json()) # Output: {"name": "Alice"}
```

---

### 2. Polymorphism in Detail

Polymorphism allows you to write code that works with objects of different types, as long as they share a common interface (methods).

#### A. Duck Typing (The Pythonic Way)
Python doesn't care what an object *is*; it only cares what an object *can do*. 

*"If it walks like a duck and quacks like a duck, it must be a duck."* This means you don't need inheritance to achieve polymorphism in Python. You just need objects with the same method names.

```python
class AudioFile:
    def play(self):
        print("Playing audio file...")

class VideoFile:
    def play(self):
        print("Playing video file...")

class LiveStream:
    def play(self):
        print("Buffering live stream...")

# Polymorphic Function
def play_media(media_item):
    # It doesn't matter what class media_item is,
    # as long as it has a play() method.
    media_item.play()

# Usage
play_media(AudioFile())  # Playing audio file...
play_media(VideoFile())  # Playing video file...
play_media(LiveStream()) # Buffering live stream...
```

#### B. Polymorphism via Inheritance
While Duck Typing is preferred, polymorphism is also achieved explicitly through Inheritance and Abstract Base Classes (ABCs). You can loop through a list of child objects and call a method, knowing they all share the same parent contract.

```python
from abc import ABC, abstractmethod

class Shape(ABC):
    @abstractmethod
    def area(self):
        pass

class Rectangle(Shape):
    def __init__(self, width, height):
        self.width = width
        self.height = height
    
    def area(self):
        return self.width * self.height

class Circle(Shape):
    def __init__(self, radius):
        self.radius = radius
    
    def area(self):
        return 3.14159 * self.radius ** 2

# Polymorphic iteration
shapes = [Rectangle(5, 10), Circle(4), Rectangle(3, 3)]

for shape in shapes:
    # Polymorphism: Same method call, different behavior
    print(f"Area: {shape.area()}")
```

#### C. Operator Polymorphism (Overloading)
Polymorphism isn't just about methods; it's also about operators. The `+` operator behaves differently depending on the objects it operates on. Python achieves this via Magic Methods (Dunder Methods).

```python
# The + operator calls __add__ under the hood

print(10 + 20)        # Output: 30 (Integer addition)
print("Hello" + "!")  # Output: Hello! (String concatenation)
print([1, 2] + [3])   # Output: [1, 2, 3] (List merging)

# You can make your own objects polymorphic with +
class Vector:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __add__(self, other):
        return Vector(self.x + other.x, self.y + other.y)

v1 = Vector(2, 3)
v2 = Vector(1, 5)
print((v1 + v2).x) # Output: 3
```

#### D. Function Polymorphism
Built-in Python functions are heavily polymorphic. `len()`, `print()`, `str()`, and `repr()` work on almost any object type because they rely on the object's internal magic methods.

```python
print(len("Hello"))   # String uses __len__
print(len([1, 2, 3])) # List uses __len__

# If you create a class with __len__, it becomes polymorphic with len()
class MyData:
    def __len__(self):
        return 42

data = MyData()
print(len(data)) # Output: 42
```

---

### 3. Checking Types & Hierarchy (Introspection)

Python provides built-in functions to check inheritance and polymorphic relationships.

*   `isinstance(object, Class)`: Checks if an object is an instance of a class, **OR** any of its subclasses. This is the recommended way to check types in Python.
*   `issubclass(ChildClass, ParentClass)`: Checks class inheritance.

```python
class Animal: pass
class Dog(Animal): pass

d = Dog()

print(isinstance(d, Dog))    # True
print(isinstance(d, Animal)) # True (Because Dog inherits from Animal)
print(issubclass(Dog, Animal)) # True
```
*Crucial Best Practice:* In Python, it is often better to ask forgiveness than permission (EAFP). Instead of checking `isinstance` before calling a method, just call the method. If the object doesn't support it, catch the `AttributeError`. This embraces Duck Typing fully.

---

### Summary Cheat Sheet

| Concept | Definition | Key Python Syntax / Mechanism |
| :--- | :--- | :--- |
| **Inheritance** | Creating a new class based on an existing one. | `class Child(Parent):` |
| **Method Overriding** | Child class redefines a parent's method. | Define same method name in child. |
| **`super()`** | Calling parent class methods from the child. | `super().__init__()` |
| **Multiple Inheritance** | Inheriting from more than one parent. | `class C(A, B):` |
| **MRO** | Order Python searches for methods. | `ClassName.mro()` |
| **Polymorphism** | Same interface, different underlying forms. | Duck Typing, Magic Methods (`__add__`) |
| **Duck Typing** | Polymorphism without inheritance (focus on methods). | `obj.method()` (without checking type) |