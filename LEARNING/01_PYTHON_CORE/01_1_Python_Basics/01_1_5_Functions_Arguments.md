# 🐍 The Ultimate Deep Dive: Python Functions & Arguments

Functions are the primary way to package, reuse, and organize logic in Python. This guide exhaustively covers function definitions, parameter types, scoping, recursion, and functional programming concepts.

---

## 🔹 1. FUNCTION DEFINITION

A function is a named, reusable block of code designed to perform a single, specific task.

### 📌 Anatomy of a Function
```python
def calculate_area(width, height):
    """Calculate the area of a rectangle."""
    area = width * height
    return area
```

**1. `def` Keyword:**
Signals to Python that you are defining a function. Under the hood, `def` is an executable statement. When Python reaches it, it creates a new function object and binds it to the function name.

**2. Function Name:**
Follows standard `snake_case` PEP 8 naming conventions. Should be a verb if it performs an action (`calculate_area`), or a noun if it returns a value (`area`).

**3. Parameters (inside parentheses):**
The inputs the function expects. Variables listed here are local to the function.

**4. Docstrings (Documentation Strings):**
The first string literal inside the function. Enclosed in triple quotes `""" """`.
- Accessible via `function_name.__doc__`.
- Used by IDEs (IntelliSense) and tools like Sphinx/Doxygen.
- Follow formats like Google Style, NumPy, or reStructuredText.

*Google Style Example:*
```python
def fetch_data(url, timeout=10):
    """
    Fetches data from a given URL.

    Args:
        url (str): The endpoint to hit.
        timeout (int, optional): Timeout in seconds. Defaults to 10.

    Returns:
        dict: The parsed JSON response.

    Raises:
        ConnectionError: If the URL cannot be reached.
    """
    pass
```

**5. Function Body:**
The indented block of code that executes when the function is called.

**6. `return` Statement:**
Sends a result back to the caller and immediately terminates the function. 
```python
def add(a, b):
    return a + b
    print("This line never executes") # Dead code
```

**7. Implicit Return `None`:**
If a function reaches the end of its body without hitting a `return` statement, or if `return` is written without an expression, Python implicitly returns `None`.
```python
def greet(name):
    print(f"Hello, {name}")

result = greet("Alice")
print(result)  # None
print(result is None) # True
```

---

## 🔹 2. FUNCTION CALLING

How you pass data into a function.

### 📌 Positional Arguments
Arguments are matched to parameters based strictly on their order.
```python
def power(base, exponent):
    return base ** exponent

power(2, 3)  # base=2, exponent=3 -> 8
```

### 📌 Keyword Arguments
Arguments matched by name. This improves readability and allows skipping defaults.
```python
power(exponent=3, base=2)  # 8 (order doesn't matter)
```

### 📌 Mixing Positional and Keyword & Order Rules
You can mix them, but **Positional arguments MUST come before Keyword arguments**.
```python
power(2, exponent=3)  # ✅ Valid
power(base=2, 3)      # ❌ SyntaxError: positional argument follows keyword argument
```

---

## 🔹 3. PARAMETER TYPES (In Depth)

Python has a highly flexible parameter system. The full syntax of a function definition is:
`def f(pos_only, /, regular, *args, kw_only, **kwargs):`

### 📌 Positional-Only Parameters (`/`)
Introduced in PEP 570 (Python 3.8). Parameters before the `/` *must* be passed positionally. They cannot be passed by keyword.
*Use case:* API design where parameter names might change internally, but you don't want to break code that calls your function positionally; or when the keyword name has no real meaning.

```python
def read_file(filename, /, mode="r"):
    pass

read_file("data.txt", mode="w")  # ✅
read_file(filename="data.txt")   # ❌ TypeError: read_file() got some positional-only arguments passed as keyword arguments
```

### 📌 Regular Parameters
Standard parameters (between `/` and `*` or `*args`). Can be passed positionally or by keyword.

### 📌 Keyword-Only Parameters (`*`)
Parameters after a bare `*` (or after `*args`) *must* be passed by keyword.
*Use case:* Forcing explicit naming for flags or configuration to prevent ambiguity.

```python
def send_email(subject, *, body, cc=None, bcc=None):
    pass

send_email("Hello", body="Message text", cc="boss@corp.com") # ✅
send_email("Hello", "Message text") # ❌ TypeError: send_email() takes 1 positional argument but 2 were given
```

### 📌 Default Parameters
Parameters that assume a default value if not provided. **Defaults are evaluated ONCE at function definition time.**

#### ⚠️ The Mutable Default Pitfall
Because defaults are evaluated once, using a mutable object (list, dict, set) as a default causes state to persist across function calls.

```python
def add_item(item, my_list=[]):  # ❌ BAD!
    my_list.append(item)
    return my_list

print(add_item(1))  # [1]
print(add_item(2))  # [1, 2]  <- The list persisted!
print(add_item(3))  # [1, 2, 3]
```

#### ✅ `None` as Default (The Correct Idiom)
Always use `None` for mutable defaults and initialize inside the function.

```python
def add_item(item, my_list=None):  # ✅ GOOD!
    if my_list is None:
        my_list = []
    my_list.append(item)
    return my_list

print(add_item(1))  # [1]
print(add_item(2))  # [2]
```

### 📌 Variable Positional (`*args`)
Collects any number of extra positional arguments into a **tuple**.
*Note: `args` is just a convention; the `*` is what matters.*

```python
def calculate_sum(*args):
    print(type(args))  # <class 'tuple'>
    return sum(args)

calculate_sum(1, 2, 3)       # args = (1, 2, 3) -> 6
calculate_sum(10, 20, 30, 40) # args = (10, 20, 30, 40) -> 100
```

### 📌 Variable Keyword (`**kwargs`)
Collects any number of extra keyword arguments into a **dictionary**.
*Note: `kwargs` stands for "keyword arguments".*

```python
def create_user(name, **kwargs):
    print(type(kwargs)) # <class 'dict'>
    print(f"User: {name}")
    for key, value in kwargs.items():
        print(f"  {key}: {value}")

create_user("Alice", role="Admin", active=True, age=30)
# kwargs = {'role': 'Admin', 'active': True, 'age': 30}
```

### 📌 Unpacking in Function Calls
The `*` and `**` operators can be used to unpack iterables and dictionaries into function arguments.

```python
def math_ops(a, b, c):
    return a + b + c

numbers = [1, 2, 3]
math_ops(*numbers)  # Unpacks list into a=1, b=2, c=3

config = {"a": 10, "b": 20, "c": 30}
math_ops(**config)  # Unpacks dict into a=10, b=20, c=30
```

---

## 🔹 4. RETURN VALUES

### 📌 Single Return
Returns one object. (Even if it looks like multiple things, it's usually a collection).

### 📌 Multiple Return (Tuple Packing)
Python allows returning multiple values separated by commas. Under the hood, Python **packs them into a tuple**, and the caller **unpacks** the tuple.

```python
def get_user_info():
    name = "Alice"
    age = 30
    return name, age  # Actually returns ("Alice", 30)

# Unpacking
user_name, user_age = get_user_info()

# Or receiving as a tuple
info_tuple = get_user_info()
```

### 📌 Returning Early (Guard Clauses)
A best practice for avoiding deep nesting. Check for invalid conditions and return immediately.

```python
# BAD (Deep nesting)
def process_data(data):
    if data:
        if isinstance(data, list):
            if len(data) > 0:
                # do work
                pass

# GOOD (Early returns / Guard clauses)
def process_data(data):
    if not data:
        return None
    if not isinstance(data, list):
        return None
    if len(data) == 0:
        return None
    
    # do work
```

---

## 🔹 5. FUNCTION OBJECTS (First-Class Citizens)

In Python, functions are objects (instances of the `function` class). They are "First-Class Citizens," meaning they can be treated like any other variable.

### 📌 Assign to Variable
```python
def greet(name):
    return f"Hello, {name}"

say_hello = greet  # Aliasing
print(say_hello("Bob"))  # "Hello, Bob"
```

### 📌 Store in Data Structures
```python
operations = {
    "add": lambda a, b: a + b,
    "sub": lambda a, b: a - b,
    "mul": lambda a, b: a * b
}

operations["add"](5, 3)  # 8
```

### 📌 Pass as Argument (Higher-Order Functions)
Functions that accept other functions as arguments.
```python
def apply_twice(func, arg):
    return func(func(arg))

def add_5(x):
    return x + 5

apply_twice(add_5, 10)  # add_5(add_5(10)) -> 20
```

### 📌 Return from Function (Closures / Factories)
Functions that generate and return other functions.
```python
def make_multiplier(factor):
    def multiply(n):
        return n * factor
    return multiply

double = make_multiplier(2)
triple = make_multiplier(3)

print(double(5))  # 10
print(triple(5))  # 15
```

---

## 🔹 6. SCOPE (The LEGB Rule)

Scope determines the visibility (accessibility) of variables. Python resolves names using the **LEGB Rule**. It searches in this order:

1. **L - Local:** Inside the current function.
2. **E - Enclosing:** In the outer function (only for nested functions).
3. **G - Global:** At the top level of the script/module.
4. **B - Built-in:** Python's built-in keywords (`print`, `len`, `int`).

```python
x = "Global"  # G

def outer():
    y = "Enclosing"  # E
    
    def inner():
        z = "Local"  # L
        print(z)      # Finds Local
        print(y)      # Finds Enclosing
        print(x)      # Finds Global
        print(len)    # Finds Built-in
    inner()
```

### 📌 The `global` Keyword
If you want to **reassign** a global variable from inside a function, you must declare it as `global`. (Reading a global does not require the keyword, only modifying it does).

```python
counter = 0

def increment():
    global counter  # Binds the local name 'counter' to the global one
    counter += 1

increment()
print(counter)  # 1
```
*Note: Overusing `global` is considered bad practice as it makes code hard to test and debug.*

### 📌 The `nonlocal` Keyword
If you want to **reassign** a variable from an enclosing (outer) function, use `nonlocal`. It does not reach up to the global scope.

```python
def make_counter():
    count = 0
    def inner():
        nonlocal count  # Binds to outer's 'count'
        count += 1
        return count
    return inner

c = make_counter()
print(c())  # 1
print(c())  # 2
```

---

## 🔹 7. RECURSION

Recursion is when a function calls itself to solve a smaller instance of the same problem.

### 📌 Base Case & Recursive Case
- **Base Case:** The condition under which the recursion stops. Without it, you get infinite recursion.
- **Recursive Case:** The part where the function calls itself with modified arguments.

```python
def factorial(n):
    # Base case
    if n <= 1:
        return 1
    # Recursive case
    return n * factorial(n - 1)

factorial(5) # 5 * 4 * 3 * 2 * 1 = 120
```

### 📌 The Call Stack
When a function calls itself, Python pauses the current execution, pushes a new frame onto the "Call Stack", and executes the new call.

```text
factorial(3) 
  -> waits for 3 * factorial(2)
       -> waits for 2 * factorial(1)
            -> returns 1 (Base case hit)
       -> returns 2 * 1 = 2
  -> returns 3 * 2 = 6
```
Each frame consumes memory. Deep recursion can exhaust memory.

### 📌 Recursion Limit
Python has a built-in safety limit to prevent stack overflows (crashing the interpreter).

```python
import sys
print(sys.getrecursionlimit())  # Usually 1000

def infinite():
    infinite()
infinite()
# RecursionError: maximum recursion depth exceeded
```

### 📌 `sys.setrecursionlimit()`
You can change the limit, but it's dangerous and can crash the Python process (segfault). It's usually better to rewrite deep recursion as an iterative loop (using `while` or `for`).

```python
sys.setrecursionlimit(2000) # Allowed, but be careful.
```

---

## 🔹 8. LAMBDA FUNCTIONS

### 📌 Anonymous Functions
A `lambda` creates a small, unnamed function object in a single expression.
**Syntax:** `lambda arguments: expression`

```python
# Standard function
def square(x): return x * x

# Lambda equivalent
square_lambda = lambda x: x * x
```

### 📌 Single Expression
Lambdas can contain only **one expression**. They **cannot** contain statements (`if/elif/else` blocks, `for` loops, `while` loops, or `try/except`). They can use a ternary operator, though:

```python
check_even = lambda x: "Even" if x % 2 == 0 else "Odd"
```

### 📌 Use Cases
Lambdas shine when you need a tiny function for a short period, especially as arguments to Higher-Order Functions like `map()`, `filter()`, and `sorted()`.

```python
users = [{"name": "Alice", "age": 30}, {"name": "Bob", "age": 25}]

# Sorting a list of dictionaries by a specific key
sorted_users = sorted(users, key=lambda u: u["age"])
# [{'name': 'Bob', 'age': 25}, {'name': 'Alice', 'age': 30}]

# Map (apply function to all items)
nums = [1, 2, 3]
squared = list(map(lambda x: x**2, nums))  # [1, 4, 9]
```

### 📌 When to Avoid (PEP 8)
PEP 8 explicitly states: *"Always use a def statement instead of an assignment statement that binds a lambda expression directly to a name."*

```python
# ❌ BAD (PEP 8 violation)
func = lambda x: x + 1

# ✅ GOOD
def func(x): return x + 1
```
**Why?** Because `def` gives the function a proper `__name__` for stack traces, and makes it easier to read. If the logic is complex enough that you need to name the lambda, just use `def`.

---

## 🔹 9. COMMON PATTERNS

### 📌 Default Argument with `None`
(Revisiting the mutable default pitfall). This is the standard idiom for handling optional mutable arguments.

```python
def process_data(data, config=None):
    if config is None:
        config = {"timeout": 10, "retries": 3}
    
    # Use config...
```

### 📌 `*args` and `**kwargs` Forwarding (Decorator Pattern)
Used when you want to wrap another function but don't know what arguments it will receive. This is the foundation of Python Decorators.

```python
def log_execution(func):
    def wrapper(*args, **kwargs):
        print(f"Calling {func.__name__} with args: {args}, kwargs: {kwargs}")
        result = func(*args, **kwargs)  # Forward all arguments exactly as received
        print(f"Finished {func.__name__}")
        return result  # Return the result
    return wrapper

@log_execution
def add(a, b):
    return a + b

add(5, 7)
```

### 📌 Function Overloading (Type Hints)
Unlike Java or C++, Python does not support true function overloading (defining multiple functions with the same name but different parameter types). The last definition overwrites the previous ones.

**Workaround 1: `singledispatch`**
Python 3.4+ allows overloading based on the *type of the first argument*.

```python
from functools import singledispatch

@singledispatch
def process(data):
    raise NotImplementedError("Unsupported type")

@process.register
def _(data: int):
    print("Processing integer")

@process.register
def _(data: str):
    print("Processing string")

process(10)      # Processing integer
process("hello") # Processing string
```

**Workaround 2: `typing.overload` (Type Hints Only)**
This does NOT change runtime behavior, but helps IDEs and type checkers (like `mypy`) understand the function signature.

```python
from typing import overload, Union

@overload
def fetch(item: int) -> str: ...
@overload
def fetch(item: str) -> list: ...

def fetch(item: Union[int, str]) -> Union[str, list]:
    if isinstance(item, int):
        return "String result"
    elif isinstance(item, str):
        return ["list", "result"]
```

### 📌 Callback Functions
Passing a function to be executed later (usually upon an event like a timer finishing, a network request completing, or a button click in GUI).

```python
import threading

def background_task():
    print("Task running in background...")

def on_complete():
    print("Task finished! Executing callback.")

# Run task, then execute callback
thread = threading.Thread(target=background_task)
thread.start()
thread.join()  # Wait for it to finish
on_complete()  # This is the callback execution
```
*(In modern Python, callbacks are often replaced by `asyncio` Coroutines/Futures, but the conceptual pattern remains identical: passing logic to be executed when a condition is met).*