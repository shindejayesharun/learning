# 00_4_3: Inheritance in Python

---

## 1. What is Inheritance?

**Inheritance** allows a child (derived) class to inherit attributes and methods from a parent (base) class. It promotes **code reusability** and creates hierarchical relationships between entities ("is-a" relationship).

```
   +-------------------+
   |   Parent: Animal  |
   | - name: str       |
   | - eat()           |
   +-------------------+
             ^
             | Inherits
   +-------------------+
   |    Child: Dog     |
   | - breed: str      |
   | - bark()          |
   +-------------------+
```

---

## 2. Syntax & Basic Inheritance

In Python, inheritance is declared by placing the parent class inside parentheses after the child class name: `class Child(Parent):`.

```python
class Animal:
    """Parent Class"""
    def __init__(self, name: str):
        self.name = name

    def eat(self) -> None:
        print(f"{self.name} is eating.")

# Dog inherits from Animal
class Dog(Animal):
    """Child Class"""
    def bark(self) -> None:
        print(f"{self.name} says: Woof! Woof!")

# Instantiating Child Class
dog = Dog("Buddy")

# Dog accesses method inherited from Animal
dog.eat()   # Output: Buddy is eating.
dog.bark()  # Output: Buddy says: Woof! Woof!
```

---

## 3. Extending Constructors with `super()`

When a child class defines its own `__init__` method, it overrides the parent's `__init__`. To initialize parent attributes properly, call the parent constructor using `super().__init__(...)`.

```python
class Employee:
    def __init__(self, name: str, emp_id: int):
        self.name = name
        self.emp_id = emp_id

class Developer(Employee):
    def __init__(self, name: str, emp_id: int, primary_language: str):
        # Delegate name & emp_id initialization to Employee base class
        super().__init__(name, emp_id)
        self.primary_language = primary_language

dev = Developer("Jayesh", 101, "Python")
print(f"Name: {dev.name}, ID: {dev.emp_id}, Language: {dev.primary_language}")
```

---

## 4. Types of Inheritance in Python

Python supports five forms of inheritance:

### 4.1 Single Inheritance
A child class inherits from a single parent class.

### 4.2 Multilevel Inheritance
A child class inherits from a parent class, which itself inherits from another base class. (`Grandparent -> Parent -> Child`).

```python
class Vehicle:
    def move(self): print("Moving...")

class Car(Vehicle):
    def drive(self): print("Driving on roads...")

class ElectricCar(Car):
    def charge(self): print("Charging battery...")

ev = ElectricCar()
ev.move()    # From Vehicle
ev.drive()   # From Car
ev.charge()  # From ElectricCar
```

### 4.3 Hierarchical Inheritance
Multiple child classes inherit from the same parent class. (`Parent -> ChildA`, `Parent -> ChildB`).

### 4.4 Multiple Inheritance (Key Difference from Java!)
Unlike Java (which restricts multiple class inheritance to prevent ambiguity), **Python natively allows a class to inherit from multiple parent classes simultaneously**.

```python
class Camera:
    def take_photo(self):
        print("Taking a 4K photo.")

class Phone:
    def make_call(self, number: str):
        print(f"Calling {number}...")

# Smartphone inherits from BOTH Camera and Phone
class Smartphone(Camera, Phone):
    pass

sp = Smartphone()
sp.take_photo()        # From Camera
sp.make_call("9876543210") # From Phone
```

---

## 5. Multiple Inheritance, Diamond Problem & MRO

### 5.1 The Diamond Problem
What happens when two parent classes inherit from the same grandparent, and a child class inherits from both parents?

```
        A (speak: "Base")
       / \
      /   \
     B     C  (B and C override speak)
      \   /
       \ /
        D
```

If class `D` calls `speak()`, which version is executed—`B`'s or `C`'s?

### 5.2 Method Resolution Order (MRO) & C3 Linearization Algorithm
Python resolves diamond inheritance deterministically using the **C3 Linearization Algorithm**.

MRO follows three key guarantees:
1. Children are evaluated before parents.
2. Multiple parents are evaluated in the exact order specified in the class definition (left-to-right).
3. Base classes are visited once without duplicates.

```python
class A:
    def speak(self):
        print("A: Base")

class B(A):
    def speak(self):
        print("B: Left Parent")

class C(A):
    def speak(self):
        print("C: Right Parent")

class D(B, C):  # Inherits from B first, then C
    pass

d = D()
d.speak()  # Output: B: Left Parent

# Inspecting the exact Method Resolution Order (MRO)
print([cls.__name__ for cls in D.__mro__])
# Output: ['D', 'B', 'C', 'A', 'object']
```

---

## 6. Type Verification Functions

Python provides built-in functions to verify class hierarchies at runtime:

```python
# 1. isinstance(object, ClassInfo)
print(isinstance(d, D))       # True
print(isinstance(d, B))       # True (d is an instance of subclass of B)
print(isinstance(d, Animal))  # False

# 2. issubclass(SubClass, SuperClass)
print(issubclass(D, A))       # True
print(issubclass(B, C))       # False
```

---

## 7. Summary Checklist

- [x] Use `class Child(Parent):` syntax for inheritance.
- [x] Call `super().__init__()` to initialize parent class state.
- [x] Python supports Multiple Inheritance natively.
- [x] Method Resolution Order (MRO) resolves method lookup using C3 Linearization.
- [x] Inspect lookup order with `ClassName.__mro__`.
- [x] Verify hierarchy with `isinstance()` and `issubclass()`.
