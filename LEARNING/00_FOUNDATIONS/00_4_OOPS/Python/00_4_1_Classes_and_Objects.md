# 00_4_1: Classes and Objects in Python

---

## 1. Introduction: What is a Class and an Object?

In Object-Oriented Programming (OOP), we organize programs around **objects** rather than action-oriented functions.

*   **Class**: A **blueprint** or template that defines the state (attributes) and behavior (methods) that objects created from it will possess. A class definition occupies no memory until instantiated.
*   **Object**: A physical **instance** of a class residing in memory, containing concrete values for attributes.

```
       +------------------------+
       |      Class Blueprint   |
       |  - brand: str          |
       |  - start_engine()      |
       +------------------------+
                  |
    +-------------+-------------+
    | Instantiation (`Car(...)`)|
    v                           v
+------------------+    +------------------+
| Object: car1     |    | Object: car2     |
| brand = "Toyota" |    | brand = "Tesla"  |
+------------------+    +------------------+
```

---

## 2. Defining a Class and Instantiating Objects

In Python, classes are created using the `class` keyword (PascalCase by PEP 8 guidelines).

```python
class Car:
    """Represents a Motor Vehicle."""

    # Constructor method
    def __init__(self, brand: str, color: str):
        self.brand = brand  # Instance variable
        self.color = color  # Instance variable

    def drive(self) -> None:
        """Instance method representing behavior."""
        print(f"The {self.color} {self.brand} is driving.")

# Instantiating objects (Note: No 'new' keyword in Python!)
car1 = Car("Toyota", "Red")
car2 = Car("Tesla", "Black")

# Calling methods
car1.drive()  # Output: The Red Toyota is driving.
car2.drive()  # Output: The Black Tesla is driving.
```

---

## 3. Demystifying `self` and Object Creation Lifecycle

### 3.1 What is `self`?
In Python, `self` is an explicit reference to the current instance of the class. Unlike languages like Java or C++ where `this` is implicit:
* Python passes the object instance as the **first argument** to any instance method automatically.
* Calling `car1.drive()` is internally translated by CPython to `Car.drive(car1)`.

```python
# These two calls are functionally identical:
car1.drive()
Car.drive(car1)
```

### 3.2 Object Lifecycle: `__new__` vs `__init__`

Object creation in Python is a two-step process:

1.  `__new__(cls, ...)`: The **creator**. Allocates raw memory for the object and returns the newly created instance.
2.  `__init__(self, ...)`: The **initializer**. Receives the instance returned by `__new__` and sets up initial attributes.

```python
class DatabaseConnection:
    def __new__(cls, *args, **kwargs):
        print("1. [__new__]: Memory allocated for object.")
        instance = super().__new__(cls)
        return instance

    def __init__(self, db_name: str):
        print(f"2. [__init__]: Initializing attributes with db_name='{db_name}'.")
        self.db_name = db_name

db = DatabaseConnection("production_db")
```

**Output:**
```text
1. [__new__]: Memory allocated for object.
2. [__init__]: Initializing attributes with db_name='production_db'.
```

---

## 4. Attributes: Instance vs Class Attributes

### 4.1 Instance Attributes
Defined inside methods using `self.<attribute_name>`. Bound to a specific instance.

### 4.2 Class Attributes
Defined directly inside the class body, outside any methods. Shared across **all instances** of the class.

```python
class Employee:
    # Class attribute (shared by all employees)
    company_name = "TechCorp"
    employee_count = 0

    def __init__(self, name: str, salary: float):
        # Instance attributes (unique to each employee)
        self.name = name
        self.salary = salary
        Employee.employee_count += 1

emp1 = Employee("Alice", 85000)
emp2 = Employee("Bob", 92000)

print(emp1.company_name)   # Output: TechCorp
print(emp2.company_name)   # Output: TechCorp
print(Employee.employee_count) # Output: 2
```

> ⚠️ **Critical Pitfall: Mutable Class Attributes**  
> Never use mutable types (lists, dictionaries) as class attributes unless you intentionally want all instances to share and mutate the exact same object!

```python
# ❌ INCORRECT (Shared mutable state bug)
class Student:
    courses = [] # Class attribute list!

s1 = Student()
s2 = Student()
s1.courses.append("Python 101")
print(s2.courses) # Output: ['Python 101'] (s2 was affected!)

# ✅ CORRECT
class Student:
    def __init__(self):
        self.courses = [] # Fresh list per instance
```

---

## 5. Types of Methods: Instance, Class, and Static Methods

Python supports three types of methods within a class:

| Method Type | Decorator | First Parameter | Access Level | Common Use Case |
| :--- | :--- | :--- | :--- | :--- |
| **Instance Method** | None | `self` | Instance & Class state | Operations on specific object instance state |
| **Class Method** | `@classmethod` | `cls` | Class state only | Factory methods, alternative constructors |
| **Static Method** | `@staticmethod` | None | No instance/class state | Pure utility helper functions related to class |

```python
class DateFormatter:
    def __init__(self, year: int, month: int, day: int):
        self.year = year
        self.month = month
        self.day = day

    # 1. Instance Method
    def format_iso((self) -> str:
        return f"{self.year:04d}-{self.month:02d}-{self.day:02d}"

    # 2. Class Method (Factory Constructor)
    @classmethod
    def from_string(cls, date_str: str):
        """Constructs DateFormatter object from 'YYYY-MM-DD' string."""
        year, month, day = map(int, date_str.split("-"))
        return cls(year, month, day)

    # 3. Static Method (Utility)
    @staticmethod
    def is_valid_year(year: int) -> bool:
        return 1900 <= year <= 2100


# Usage:
date1 = DateFormatter(2026, 9, 5)
print(date1.format_iso()) # 2026-09-05

# Factory usage:
date2 = DateFormatter.from_string("2025-12-31")
print(date2.format_iso()) # 2025-12-31

# Static utility usage:
print(DateFormatter.is_valid_year(2026)) # True
```

---

## 6. Under the Hood: Memory Model & `__dict__`

In CPython:
1. Everything is an object (derived from `PyObject` structure in C).
2. By default, an instance stores its attributes dynamically in a dictionary named `__dict__`.
3. Object memory identity can be inspected using `id(obj)`.

```python
class Laptop:
    def __init__(self, brand, ram_gb):
        self.brand = brand
        self.ram_gb = ram_gb

lap = Laptop("Dell", 16)

# Inspecting instance dictionary
print(lap.__dict__)
# Output: {'brand': 'Dell', 'ram_gb': 16}

# Dynamic attribute addition at runtime (Python flexibility)
lap.storage_gb = 512
print(lap.__dict__)
# Output: {'brand': 'Dell', 'ram_gb': 16, 'storage_gb': 512}
```

---

## 7. Summary Checklist

- [x] Class = Blueprint, Object = Instance in Heap Memory.
- [x] `__new__` allocates memory, `__init__` initializes instance state.
- [x] `self` explicitly references the current instance (`car.drive()` == `Car.drive(car)`).
- [x] Class attributes are shared; Instance attributes are unique per object.
- [x] Instance methods use `self`, `@classmethod` uses `cls`, `@staticmethod` takes neither.
- [x] Instance attributes live inside `__dict__` by default.
