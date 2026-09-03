In Python, **Magic Methods** (also known as **Dunder Methods**, short for "Double Underscore") are special methods that begin and end with double underscores, like `__init__` or `__str__`. 

They are not meant to be called directly by you (e.g., you rarely write `obj.__init__()`). Instead, Python calls them implicitly in response to built-in operations or syntax. For example, when you use the `+` operator, Python calls the `__add__` method; when you use `len()`, Python calls `__len__`.

This mechanism is known as **Operator Overloading** and implementing the **Python Data Model**. By defining these methods in your classes, your custom objects can behave exactly like built-in types (lists, dicts, integers).

Here is a detailed breakdown of the most important magic methods, grouped by category.

---

### 1. Construction, Initialization, and Destruction

These methods control how an object is created, initialized, and destroyed.

*   `__new__(cls, ...)`: This is the *actual* constructor. It creates and returns a new instance of the class. It's rarely overridden unless you are creating immutable types (like tuples or strings), singletons, or subclassing built-in types.
*   `__init__(self, ...)`: The *initializer*. It receives the already-created object from `__new__` and sets up its initial state (attributes).
*   `__del__(self)`: The *destructor*. Called when the object's reference count drops to zero and it is about to be garbage collected. **Warning:** Don't rely on this for critical cleanup (like closing files), as Python's garbage collector doesn't guarantee *when* it will run. Use Context Managers (`__exit__`) instead.

```python
class Person:
    def __new__(cls, *args, **kwargs):
        print("1. __new__: Creating instance...")
        instance = super().__new__(cls) # Actually creates the object
        return instance

    def __init__(self, name):
        print("2. __init__: Initializing instance...")
        self.name = name

    def __del__(self):
        print(f"3. __del__: {self.name} is being destroyed.")

p = Person("Alice")
# Output:
# 1. __new__: Creating instance...
# 2. __init__: Initializing instance...

del p
# Output:
# 3. __del__: Alice is being destroyed.
```

---

### 2. String Representation

When you print an object or inspect it in the REPL, Python needs to convert it to a string. 

*   `__str__(self)`: Called by `str(object)`, `print(object)`, and `f"{object}"`. It should return a **readable, user-friendly** string.
*   `__repr__(self)`: Called by `repr(object)` or when you just type the object in the interactive console. It should return an **unambiguous, developer-friendly** string. Ideally, it should look like a valid Python expression that could recreate the object (e.g., `Person(name='Alice')`).
*   *Rule:* If you only implement one, implement `__repr__`. Python will use `__repr__` as a fallback if `__str__` is missing.

```python
class Point:
    def __init__(self, x, y):
        self.x, self.y = x, y

    def __str__(self):
        return f"Point at ({self.x}, {self.y})"

    def __repr__(self):
        return f"Point(x={self.x}, y={self.y})"

p = Point(3, 4)
print(p)       # Output: Point at (3, 4)  [Uses __str__]
print(repr(p)) # Output: Point(x=3, y=4)   [Uses __repr__]
```

---

### 3. Arithmetic Operators

You can make your objects respond to math operators like `+`, `-`, `*`, etc.

*   `__add__(self, other)`: Handles `self + other`
*   `__sub__(self, other)`: Handles `self - other`
*   `__mul__(self, other)`: Handles `self * other`
*   `__truediv__(self, other)`: Handles `self / other`

**Reflected Arithmetic:** If you do `5 + obj`, Python tries `int.__add__(5, obj)`. If that returns `NotImplemented`, Python tries `obj.__radd__(5)`. 
**In-Place Arithmetic:** Handles operators like `+=` using `__iadd__`, `__isub__`, etc. If not defined, Python falls back to regular `__add__`.

```python
class Vector:
    def __init__(self, x, y):
        self.x, self.y = x, y

    def __add__(self, other):
        # Returns a NEW Vector object
        return Vector(self.x + other.x, self.y + other.y)

    def __repr__(self):
        return f"Vector({self.x}, {self.y})"

v1 = Vector(2, 3)
v2 = Vector(1, 5)
print(v1 + v2)  # Output: Vector(3, 8)
```

---

### 4. Comparison Operators

These allow your objects to be compared using `==`, `!=`, `<`, `>`, `<=`, `>=`.

*   `__eq__(self, other)`: `==`
*   `__ne__(self, other)`: `!=` (defaults to the inverse of `__eq__` if not defined)
*   `__lt__(self, other)`: `<`
*   `__le__(self, other)`: `<=`
*   `__gt__(self, other)`: `>`
*   `__ge__(self, other)`: `>=`

*Pro-Tip:* Use the `@functools.total_ordering` decorator. If you define `__eq__` and just one of `__lt__` or `__gt__`, it automatically generates the rest for you.

```python
from functools import total_ordering

@total_ordering
class Student:
    def __init__(self, name, grade):
        self.name, self.grade = name, grade

    def __eq__(self, other):
        return self.grade == other.grade

    def __lt__(self, other):
        return self.grade < other.grade

alice = Student("Alice", 90)
bob = Student("Bob", 85)
print(alice > bob) # True, automatically generated by @total_ordering
```

---

### 5. Container & Sequence Protocols

If you want your object to behave like a list, tuple, or dictionary, implement these methods. This allows the use of `len()`, `obj[key]`, `in`, and `for item in obj:`.

*   `__len__(self)`: Returns an integer. Called by `len(obj)`.
*   `__getitem__(self, key)`: Called by `obj[key]`. Handles indexing and slicing.
*   `__setitem__(self, key, value)`: Called by `obj[key] = value`.
*   `__delitem__(self, key)`: Called by `del obj[key]`.
*   `__contains__(self, item)`: Called by `item in obj`. If not defined, Python falls back to iterating via `__iter__` or `__getitem__`.
*   `__iter__(self)`: Returns an iterator object (which must have a `__next__` method). Allows `for item in obj:`.
*   `__next__(self)`: Returns the next item in an iteration. Raises `StopIteration` when finished.

```python
class CustomList:
    def __init__(self, data):
        self.data = data

    def __len__(self):
        return len(self.data)

    def __getitem__(self, index):
        if isinstance(index, slice):
            return CustomList(self.data[index])
        return self.data[index]

    def __setitem__(self, index, value):
        self.data[index] = value

    def __contains__(self, item):
        return item in self.data

clist = CustomList([10, 20, 30])
print(len(clist))    # 3
print(clist[1])      # 20
clist[0] = 99
print(20 in clist)   # True
```

---

### 6. Making Objects Callable (`__call__`)

By defining `__call__`, you make an instance of a class behave like a regular function. This is heavily used in decorators, machine learning models (like PyTorch's forward pass), and stateful functions.

```python
class Multiplier:
    def __init__(self, factor):
        self.factor = factor

    def __call__(self, x):
        return x * self.factor

double = Multiplier(2)
triple = Multiplier(3)

# Instances are now "callable" like functions
print(double(5))  # Output: 10
print(triple(5))  # Output: 15
print(callable(double)) # Output: True
```

---

### 7. Attribute Access Control (Advanced)

These methods intercept how attributes are accessed, set, or deleted. They are powerful but can cause infinite recursion if not handled carefully.

*   `__getattr__(self, name)`: Called **only** when an attribute is *not* found via normal means. Great for dynamic attributes or default values.
*   `__getattribute__(self, name)`: Called for **every** attribute access. Must be used with extreme caution (always call `super().__getattribute__(name)` to avoid infinite recursion).
*   `__setattr__(self, name, value)`: Called when assigning a value to an attribute (`obj.name = value`). To avoid recursion, you must assign via `super().__setattr__()` or `self.__dict__[name] = value`.
*   `__delattr__(self, name)`: Called when deleting an attribute (`del obj.name`).

```python
class DynamicObject:
    def __init__(self, **kwargs):
        # Bypasses __setattr__ to initialize the dict directly
        self.__dict__.update(kwargs)

    def __getattr__(self, name):
        # Only called if 'name' is not in self.__dict__
        print(f"Warning: '{name}' not found. Returning default.")
        return "Default Value"

obj = DynamicObject(color="red", size=10)
print(obj.color)     # Output: red
print(obj.weight)   # Output: Warning: 'weight' not found. Returning default. \n Default Value
```

---

### 8. Context Manager Protocol

As detailed in the Context Managers module, these two methods allow an object to be used with the `with` statement.

*   `__enter__(self)`: Sets up the resource and returns the object to use inside the `with` block.
*   `__exit__(self, exc_type, exc_val, exc_tb)`: Tears down the resource. Handles exceptions if they occurred inside the `with` block.

---

### Summary Cheat Sheet

| Operation | Syntax / Built-in | Magic Method |
| :--- | :--- | :--- |
| **Construction** | `MyClass()` | `__new__`, `__init__` |
| **String Rep** | `print(obj)`, `str(obj)` | `__str__` |
| **Developer Rep** | `repr(obj)` | `__repr__` |
| **Addition** | `obj1 + obj2` | `__add__` |
| **Equality** | `obj1 == obj2` | `__eq__` |
| **Less Than** | `obj1 < obj2` | `__lt__` |
| **Length** | `len(obj)` | `__len__` |
| **Indexing** | `obj[key]` | `__getitem__` |
| **Assignment** | `obj[key] = val` | `__setitem__` |
| **Membership** | `item in obj` | `__contains__` |
| **Iteration** | `for x in obj:` | `__iter__`, `__next__` |
| **Callable** | `obj(args)` | `__call__` |
| **Context Mgr** | `with obj as x:` | `__enter__`, `__exit__` |
| **Attr Access** | `obj.missing_attr` | `__getattr__` |

**Golden Rule of Magic Methods:** Never call them directly. Use the built-in syntax or built-in functions (e.g., use `len(obj)` not `obj.__len__()`). Python's internals will handle the rest.