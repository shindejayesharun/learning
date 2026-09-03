In Python, **Descriptors** are one of the most powerful, yet least understood, features of the language. They are the underlying machinery that powers `property`, `classmethod`, `staticmethod`, and even the way standard methods receive `self`.

A **Descriptor** is simply any object that implements the **Descriptor Protocol**—specifically, the methods `__get__`, `__set__`, and/or `__delete__`. Descriptors allow you to customize what happens when an attribute is accessed, assigned, or deleted on a class.

Here is a detailed breakdown of how they work, from the foundational concepts to building your own.

---

### 1. The Descriptor Protocol

To be a descriptor, a class must implement one or more of the following methods:

*   `__get__(self, obj, objtype=None)`: Called when the attribute is accessed (e.g., `obj.attr`).
*   `__set__(self, obj, value)`: Called when the attribute is assigned (e.g., `obj.attr = value`).
*   `__delete__(self, obj)`: Called when the attribute is deleted (e.g., `del obj.attr`).

There are two categories of descriptors:
1.  **Data Descriptors:** Implement `__set__` and/or `__delete__`. They have the highest priority in Python's attribute lookup chain.
2.  **Non-Data Descriptors:** Implement *only* `__get__`. They have lower priority than instance variables.

---

### 2. The Foundation: How Methods Actually Work

To understand descriptors, look at how standard methods work in Python.

```python
class MyClass:
    def my_method(self):
        pass

obj = MyClass()
print(type(MyClass.my_method)) # <class 'function'>
print(type(obj.my_method))     # <class 'method'>
```

Why does `obj.my_method` become a bound method (where `self` is automatically passed), while `MyClass.my_method` is just a plain function?

**The answer is Descriptors.** 
Functions in Python are actually non-data descriptors. When you access a function via an instance, Python calls the function's `__get__` method, which returns a "bound method" object with the instance pre-filled as the first argument.

---

### 3. The Attribute Lookup Precedence

This is the most crucial concept to understand. When you access `obj.attr`, Python follows a specific order to find it:

1.  **Data Descriptors:** Look in the class (and its parents) for a data descriptor. If found, call its `__get__`.
2.  **Instance Dictionary:** Look in the instance's `__dict__` (`obj.__dict__['attr']`). If found, return it.
3.  **Non-Data Descriptors:** Look in the class for a non-data descriptor. If found, call its `__get__`.
4.  **Class Dictionary:** Look in the class's `__dict__`. Return the raw value.
5.  **`__getattr__`:** If everything above fails, call `__getattr__` if it exists.

*Why do Data Descriptors beat instance variables?* Because if a class defines a property (which is a data descriptor), and you try to override it by doing `obj.prop = 5`, Python intercepts it. It sees the data descriptor on the class and calls its `__set__` method instead of just putting `5` in the instance's `__dict__`.

---

### 4. Building a Custom Data Descriptor

Let's build a `ValidatedAge` descriptor. This ensures that an age attribute is always an integer and cannot be negative.

**The Storage Problem:**
A descriptor is a *class-level* attribute. There is only one instance of the descriptor object shared by all instances of the class. Therefore, you cannot store the actual value inside the descriptor using `self.value = value`—if you did, all instances would share the same age! 

The value must be stored in the *instance's* `__dict__`. In modern Python (3.6+), we use the `__set_name__` hook to figure out what name the descriptor was assigned to, so we know what key to use in the instance's `__dict__`.

```python
class ValidatedAge:
    def __set_name__(self, owner, name):
        # Python calls this automatically when the class is created.
        # 'name' is the variable name the descriptor was assigned to.
        print(f"Descriptor assigned to variable name: {name}")
        self.storage_name = name

    def __get__(self, obj, objtype=None):
        # 'obj' is the instance. If accessed via class, obj is None.
        if obj is None:
            return self
        # Retrieve from the instance's dictionary
        return obj.__dict__.get(self.storage_name, None)

    def __set__(self, obj, value):
        # Validate before storing in the instance's dictionary
        if not isinstance(value, int):
            raise TypeError("Age must be an integer.")
        if value < 0:
            raise ValueError("Age cannot be negative.")
        obj.__dict__[self.storage_name] = value

# --- Usage ---
class Person:
    age = ValidatedAge()  # Assign the descriptor instance

    def __init__(self, name, age_val):
        self.name = name
        self.age = age_val   # Triggers ValidatedAge.__set__

# 1. Creating instances
alice = Person("Alice", 30)
# Output: Descriptor assigned to variable name: age

print(alice.age)      # Output: 30 (Triggers __get__)

try:
    alice.age = -5     # Triggers __set__, raises ValueError
except ValueError as e:
    print(e) # Output: Age cannot be negative.

# 2. Checking the instance dictionary
print(alice.__dict__) 
# Output: {'name': 'Alice', 'age': 30}
# Notice the value is stored here, not in the descriptor!
```

---

### 5. `property` is Just a Descriptor

The built-in `@property` decorator is simply a pre-packaged data descriptor. When you use it, Python creates a descriptor object that calls your getter, setter, and deleter functions.

```python
# The @property syntax...
class Celsius:
    def __init__(self, temp=0):
        self.temp = temp
        
    @property
    def temp(self):
        return self._temp
        
    @temp.setter
    def temp(self, value):
        if value < -273.15:
            raise ValueError
        self._temp = value

# ...is completely equivalent to creating a data descriptor manually:
class CelsiusManual:
    def __init__(self, temp=0):
        self.temp = temp

    # Create the descriptor instance manually
    temp = property(
        fget=lambda self: self._temp,
        fset=lambda self, value: setattr(self, '_temp', value) if value >= -273.15 else (_ for _ in ()).throw(ValueError())
    )
```

---

### 6. Non-Data Descriptors: The Lazy Property

Because non-data descriptors (only `__get__`) have *lower* priority than the instance `__dict__`, they can be overwritten. This is highly useful for "lazy evaluation" or caching.

Once the value is computed and placed in the instance `__dict__`, the descriptor is bypassed on subsequent calls, making the code faster.

```python
import time

class LazyProperty:
    def __init__(self, func):
        self.func = func
        self.name = func.__name__

    def __get__(self, obj, objtype=None):
        if obj is None:
            return self
        
        print(f"Calculating {self.name}...")
        # Compute the value
        value = self.func(obj)
        # Store it directly in the instance's __dict__
        # Next time we access it, Python finds it here and ignores the descriptor!
        obj.__dict__[self.name] = value
        return value

class DataProcessor:
    @LazyProperty
    def expensive_calculation(self):
        time.sleep(2) # Simulate heavy computation
        return 42

proc = DataProcessor()

print("First access:")
print(proc.expensive_calculation()) 
# Output: First access: \n Calculating expensive_calculation... \n 42

print("Second access:")
print(proc.expensive_calculation()) 
# Output: Second access: \n 42  (Notice no "Calculating" print!)
```

---

### 7. Real-World Use Cases

Descriptors are heavily used in frameworks and libraries:

1.  **ORMs (Object-Relational Mappers):** In Django or SQLAlchemy, you define a model like `age = models.IntegerField()`. `IntegerField` is a data descriptor. When you access `user.age`, the descriptor goes to the database, fetches the value, and returns it.
2.  **Validations:** As shown in the `ValidatedAge` example, descriptors allow you to reuse validation logic across multiple classes and attributes without writing repetitive `@property` boilerplate.
3.  **Access Logging:** You can write a descriptor that logs every time a sensitive attribute is read or modified.

---

### Summary Cheat Sheet

| Feature | Data Descriptor | Non-Data Descriptor |
| :--- | :--- | :--- |
| **Methods Implemented** | `__get__` AND (`__set__` or `__delete__`) | `__get__` ONLY |
| **Lookup Priority** | **1st** (Beats instance variables) | **3rd** (Instance variables beat it) |
| **Can be overridden?** | No. `obj.attr = x` triggers `__set__`. | Yes. `obj.attr = x` puts `x` in `obj.__dict__`. |
| **Primary Use Cases** | Properties (`@property`), validation, ORMs. | Caching (lazy evaluation), bound methods. |
| **Storage location** | Instance `__dict__` (using a unique key). | Instance `__dict__` (once cached). |

**Rule of Thumb:** If you need to control both *reading* and *writing* an attribute, use a Data Descriptor. If you only need to intercept *reads* (and allow easy caching), use a Non-Data Descriptor. If you only need to protect an attribute inside a single class, `@property` is usually simpler than writing a custom descriptor.