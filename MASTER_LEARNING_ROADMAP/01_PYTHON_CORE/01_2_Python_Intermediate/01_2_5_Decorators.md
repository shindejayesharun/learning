# 🐍 Python OOP: Decorators — Detailed Guide

Decorators are one of Python's most powerful and elegant features. They allow you to modify or enhance functions and methods without changing their actual source code.

---

## 1️⃣ Functions as First-Class Objects (Review)
In Python, functions are objects just like strings or integers. This is the foundation that makes decorators possible.

### 🔹 Assign to Variable
```python
def greet(): return "Hello"
say_hello = greet
print(say_hello())  # Hello
```

### 🔹 Pass as Argument
```python
def shout(func):
    return func().upper()
print(shout(greet))  # HELLO
```

### 🔹 Return from Function
```python
def make_greeter():
    def inner(): return "Hi!"
    return inner
new_greeter = make_greeter()
```

### 🔹 Store in Data Structure
```python
operations = {'add': lambda x,y: x+y, 'sub': lambda x,y: x-y}
print(operations['add'](5, 3))  # 8
```

---

## 2️⃣ Higher-Order Functions
A higher-order function is any function that does at least one of the following:
1. Takes one or more functions as arguments.
2. Returns a function as its result.

`map()`, `filter()`, and `sorted()` (with a `key` argument) are built-in higher-order functions. Decorators are essentially custom higher-order functions.

---

## 3️⃣ Closures
### 🔹 What is a Closure?
A closure is a function object that remembers values from its enclosing lexical scope even after the scope has finished executing.

### 🔹 Free Variables
Variables referenced inside a nested function that are not defined in that nested function (they come from the outer function).

```python
def multiplier_factory(factor): # Outer function
    def multiply(n):            # Inner function
        return n * factor       # 'factor' is a free variable
    return multiply

double = multiplier_factory(2)
triple = multiplier_factory(3)
print(double(5))  # 10
print(triple(5))  # 15
# 'factor' (2 and 3) is "remembered" by the closures
```

### 🔹 `__closure__` Attribute
You can inspect the captured free variables.
```python
print(double.__closure__[0].cell_contents)  # 2
```

### 🔹 Use Cases
- Data hiding (lightweight encapsulation without classes).
- State retention between function calls.
- **The core mechanism behind decorators.**

---

## 4️⃣ Nested Functions
### 🔹 Function Inside Function
Defined using `def` inside another `def`.

### 🔹 Scope Access
Inner functions can read variables from the outer function's scope (Closure) and the global scope. To *modify* them, they need the `nonlocal` or `global` keyword.

```python
def outer():
    count = 0
    def inner():
        nonlocal count # Required to modify outer variable
        count += 1
        return count
    return inner
```

---

## 5️⃣ Decorator Basics
### 🔹 What is a Decorator?
A function that takes another function as an argument, adds some kind of functionality, and returns a new function—without altering the original source code.

### 🔹 Syntax (`@decorator_name`)
Syntactic sugar applied directly above the function definition.

```python
@my_decorator
def my_func():
    pass
```

### 🔹 Without `@` Syntax
What Python actually does under the hood:
```python
def my_func():
    pass
my_func = my_decorator(my_func) # Reassigning the function
```

### 🔹 Decorator Takes Function, Returns Wrapper
The decorator defines a `wrapper` (nested) function, adds behavior, calls the original function, and returns the wrapper.

---

## 6️⃣ Building a Decorator Step by Step

### 🔹 1. Wrapper Function
```python
def simple_logger(func):
    def wrapper():
        print(f"Executing {func.__name__}...")
        func() # Call original
        print("Done.")
    return wrapper

@simple_logger
def say_hi():
    print("Hi!")

say_hi()
# Executing say_hi...
# Hi!
# Done.
```

### 🔹 2. Preserving Metadata (`functools.wraps`)
The problem with the above: `say_hi.__name__` now returns `"wrapper"`, not `"say_hi"`. It loses its identity and docstrings.
**Fix:** Always use `@functools.wraps` inside the wrapper.

```python
import functools

def simple_logger(func):
    @functools.wraps(func) # Copies metadata from func to wrapper
    def wrapper():
        print(f"Executing {func.__name__}...")
        func()
    return wrapper
```

### 🔹 3. Accepting Arguments
To make a decorator work on functions with *any* arguments, use `*args` and `**kwargs`.

```python
def smart_logger(func):
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        print(f"Calling {func.__name__} with {args}, {kwargs}")
        result = func(*args, **kwargs) # Must capture return value!
        return result
    return wrapper
```

---

## 7️⃣ Decorators with Arguments
Sometimes you need to pass arguments to the decorator itself (e.g., `@repeat(num_times=3)`). This requires three levels of nesting.

### 🔹 Decorator Factory
The outermost function is a "factory" that takes the arguments and returns the actual decorator.

```python
def repeat(n_times):          # Level 1: Factory (takes args)
    def decorator(func):      # Level 2: The actual decorator (takes func)
        @functools.wraps(func)
        def wrapper(*args, **kwargs): # Level 3: The wrapper
            for _ in range(n_times):
                result = func(*args, **kwargs)
            return result
        return wrapper
    return decorator

@repeat(n_times=3)
def greet(name):
    print(f"Hello {name}")

greet("Alice") # Prints "Hello Alice" 3 times
```
### 🔹 When to Use
When decorator behavior needs to be configurable (e.g., retry counts, access levels, API rate limits).

---

## 8️⃣ Common Built-in Decorators (Class Level)

### 🔹 `@staticmethod`
- **No `self` or `cls`**: It doesn't know about the instance or the class.
- **Usage**: Utility functions that logically belong to the class namespace but don't need instance state.
```python
class MathUtils:
    @staticmethod
    def add(a, b): return a + b
MathUtils.add(1, 2) # Called without instance
```

### 🔹 `@classmethod`
- **First Parameter: `cls`**: Receives the class itself, not an instance.
- **Alternative Constructor / Factory Pattern**: The most common use case.
```python
class User:
    def __init__(self, name, age):
        self.name, self.age = name, age

    @classmethod
    def from_string(cls, data_str):
        name, age = data_str.split(',')
        return cls(name, int(age)) # Creates new instance

u = User.from_string("Bob,30")
```

---

## 9️⃣ Practical Decorator Examples

### 🔹 Timing Decorator
```python
import time, functools

def timer(func):
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        start = time.perf_counter()
        result = func(*args, **kwargs)
        end = time.perf_counter()
        print(f"{func.__name__} took {end - start:.4f} seconds")
        return result
    return wrapper
```

### 🔹 Retry Decorator (with arguments)
```python
def retry(max_retries=3):
    def decorator(func):
        @functools.wraps(func)
        def wrapper(*args, **kwargs):
            for attempt in range(max_retries):
                try:
                    return func(*args, **kwargs)
                except Exception as e:
                    print(f"Attempt {attempt+1} failed: {e}")
                    time.sleep(1)
            raise Exception("All retries failed.")
        return wrapper
    return decorator
```

### 🔹 Cache / Memoize Decorator
Speeds up recursive or heavy functions by storing results.
```python
def memoize(func):
    cache = {}
    @functools.wraps(func)
    def wrapper(*args):
        if args not in cache:
            cache[args] = func(*args)
        return cache[args]
    return wrapper

# Note: Python has this built-in as @functools.lru_cache
```

*(Other examples like Validation, Rate Limiting, and Permission Checks follow the exact same pattern, usually checking arguments or environment variables before calling `func()`).*

---

## 🔟 Class as Decorator
Instead of a function, you can use a class to decorate a function by implementing the `__call__` method.

### 🔹 `__call__` Method
```python
class CountCalls:
    def __init__(self, func):
        self.func = func
        self.count = 0
        functools.update_wrapper(self, func) # Preserve metadata

    def __call__(self, *args, **kwargs):
        self.count += 1
        print(f"Call #{self.count} to {self.func.__name__}")
        return self.func(*args, **kwargs)

@CountCalls
def say_hi():
    print("Hi!")

say_hi() # Call #1
say_hi() # Call #2
```

### 🔹 When to Use vs Function Decorator
Use a class decorator when you need to maintain complex state (like a counter or an LRU cache structure) more cleanly than using closures with `nonlocal`.

---

## 1️⃣1️⃣ Stacking Decorators
You can apply multiple decorators to a single function.

### 🔹 Order of Execution
```python
@decorator_one
@decorator_two
def my_func():
    pass
```

### 🔹 Bottom-Up Application (Creation)
Decorators are applied **bottom-up** (closest to the function first).
Python executes: `my_func = decorator_one(decorator_two(my_func))`

### 🔹 Top-Down Execution (Calling)
When you call `my_func()`, the execution order is **top-down**.
`decorator_one`'s wrapper runs first, which eventually calls `decorator_two`'s wrapper, which eventually calls the real `my_func`.

```python
@timer      # Runs first (outermost)
@logger     # Runs second
def process_data():
    pass
```

---

## 1️⃣2️⃣ Common Mistakes

### ❌ 1. Forgetting `functools.wraps`
**Mistake:** The decorated function loses its `__name__`, `__doc__`, and becomes useless for debugging tools.
**Fix:** Always use `@functools.wraps(func)` on your wrapper.

### ❌ 2. Not Handling Return Value
**Mistake:** The wrapper calls the function but doesn't return its result, so the caller gets `None`.
**Fix:**
```python
def wrapper(*args, **kwargs):
    result = func(*args, kwargs) # Must capture
    return result                # Must return
```

### ❌ 3. Not Handling Arguments
**Mistake:** Hardcoding `def wrapper():` means the decorator only works on functions with no arguments.
**Fix:** Always use `def wrapper(*args, **kwargs):` and `func(*args, **kwargs)`.

### ❌ 4. Modifying Original Function
**Mistake:** Trying to rewrite the original function's bytecode or altering its behavior permanently in memory.
**Fix:** Decorators should *wrap* and *delegate*, not mutate the original function object.

---

## 🧠 Summary Cheat Sheet

| Concept | Key Point |
|---------|-----------|
| **First-Class Functions** | Functions can be passed, returned, and stored. |
| **Closure** | Inner function remembers outer function's variables. |
| **Decorator Definition** | Function that takes a function and returns a wrapper. |
| **`@` Syntax** | Syntactic sugar for `func = decorator(func)` |
| **`functools.wraps`** | Mandatory for preserving function metadata. |
| **`*args, **kwargs`** | Essential for flexible, universal decorators. |
| **Decorator with Args** | Requires 3 levels of nesting (Factory -> Decorator -> Wrapper). |
| **`@classmethod`** | Factory methods (alternative constructors). Takes `cls`. |
| **`@staticmethod`** | Utility functions. Takes neither `self` nor `cls`. |
| **Stacking** | Applied bottom-up, executed top-down. |

---

Would you like to continue with the next topic (e.g., **Metaclasses & Descriptors**, **Data Classes & `attrs`**, or **Asynchronous OOP in Python**) in the same detailed format?