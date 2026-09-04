# Python: Control Flow — Complete Deep Dive

Here's a comprehensive, point-by-point guide covering every control flow concept in your outline.

---

## 1. CONDITIONAL STATEMENTS

### if Statement
Executes a block of code **only if** the condition is truthy.

```python
age = 20

if age >= 18:
    print("You are an adult.")
    print("You can vote.")

# Output: You are an adult.
#         You can vote.
```

> The colon `:` at the end of the `if` line is **mandatory**. The indented block that follows is the body of the `if`.

---

### if-else Statement
Provides an **alternative path** when the condition is falsy.

```python
age = 16

if age >= 18:
    print("You are an adult.")
else:
    print("You are a minor.")
    print("You cannot vote yet.")

# Output: You are a minor.
#         You cannot vote yet.
```

> `else` has **no condition** — it catches everything the `if` didn't.

---

### if-elif-else Statement
Checks **multiple conditions** in sequence. Stops at the **first** true condition.

```python
score = 85

if score >= 90:
    grade = "A"
elif score >= 80:
    grade = "B"
elif score >= 70:
    grade = "C"
elif score >= 60:
    grade = "D"
else:
    grade = "F"

print(f"Grade: {grade}")  # Grade: B
```

**Key behavior:**
- Conditions are checked **top to bottom**
- Only **one** block executes (the first matching one)
- `elif` is short for "else if"
- `else` is optional but recommended as a catch-all

```python
# ⚠️ Order matters!
number = 75

# Wrong order
if number > 50:
    print("Above 50")       # This prints (and stops)
elif number > 70:
    print("Above 70")       # Never reached!

# Correct order
if number > 70:
    print("Above 70")
elif number > 50:
    print("Above 50")
```

---

### Nested if
An `if` statement inside another `if` statement. Use sparingly — too much nesting hurts readability.

```python
age = 25
has_id = True

if age >= 18:
    if has_id:
        print("Entry granted.")
    else:
        print("Please show your ID.")
else:
    print("You are too young.")

# Output: Entry granted.
```

**Better alternative — combine conditions:**
```python
if age >= 18 and has_id:
    print("Entry granted.")
elif age >= 18 and not has_id:
    print("Please show your ID.")
else:
    print("You are too young.")
```

> **Rule of thumb:** If you nest more than 2-3 levels deep, refactor using functions or combined conditions.

---

### Ternary / Conditional Expression
A **one-line** `if-else` expression. Syntax: `value_if_true if condition else value_if_false`

```python
age = 20
status = "adult" if age >= 18 else "minor"
print(status)  # adult
```

**Equivalent to:**
```python
if age >= 18:
    status = "adult"
else:
    status = "minor"
```

**More examples:**
```python
# Nested ternary (use sparingly — hurts readability)
number = 5
result = "positive" if number > 0 else ("negative" if number < 0 else "zero")

# In function arguments
def greet(name, is_formal):
    prefix = "Mr." if is_formal else "Hey"
    return f"{prefix} {name}"

print(greet("Jayesh", True))   # Mr. Jayesh
print(greet("Jayesh", False))  # Hey Jayesh

# In return statements
def max_of_two(a, b):
    return a if a > b else b
```

> **Best practice:** Ternary expressions are great for simple assignments. Avoid nesting them or making them too long.

---

### Match Statement (Python 3.10+)
Structural pattern matching — Python's version of `switch-case`, but much more powerful.

#### Basic Match (like switch-case)
```python
http_status = 404

match http_status:
    case 200:
        print("OK")
    case 404:
        print("Not Found")      # This prints
    case 500:
        print("Server Error")
    case _:
        print("Unknown status")  # Default case (wildcard)
```

#### With Or Patterns
```python
day = "Saturday"

match day:
    case "Saturday" | "Sunday":
        print("Weekend")        # This prints
    case "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday":
        print("Weekday")
    case _:
        print("Invalid day")
```

#### Capturing Values
```python
match http_status:
    case 200:
        print("Success")
    case code if 400 <= code < 500:
        print(f"Client error: {code}")  # Captures the value
    case code if 500 <= code < 600:
        print(f"Server error: {code}")
    case _:
        print("Unknown")
```

#### Matching Data Structures (The Real Power)
```python
# Matching tuples
point = (3, 4)

match point:
    case (0, 0):
        print("Origin")
    case (x, 0):
        print(f"On x-axis at {x}")
    case (0, y):
        print(f"On y-axis at {y}")
    case (x, y):
        print(f"Point at ({x}, {y})")  # This prints

# Matching dictionaries
user = {"name": "Jayesh", "role": "admin"}

match user:
    case {"name": str(name), "role": "admin"}:
        print(f"Admin: {name}")  # This prints
    case {"name": str(name)}:
        print(f"User: {name}")
    case {}:
        print("Empty user")
    case _:
        print("Not a dict")

# Matching lists with specific patterns
data = [1, 2, 3, 4, 5]

match data:
    case []:
        print("Empty")
    case [single]:
        print(f"Single: {single}")
    case [first, *rest]:
        print(f"First: {first}, Rest: {rest}")  # This prints
    case _:
        print("Something else")

# Matching class instances (dataclasses)
from dataclasses import dataclass

@dataclass
class Point:
    x: int
    y: int

@dataclass  
class Circle:
    center: Point
    radius: float

shape = Circle(Point(0, 0), 5)

match shape:
    case Circle(Point(0, 0), radius):
        print(f"Circle at origin, radius {radius}")  # This prints
    case Circle(center, radius):
        print(f"Circle at {center}, radius {radius}")
    case _:
        print("Not a circle")
```

> **Note:** `match` requires Python 3.10+. It's not a simple replacement for `if-elif` — it shines with **data structure patterns**.

---

## 2. INDENTATION

### Why Indentation Matters
Python uses **indentation** (whitespace) to define code blocks instead of braces `{}` like C/Java/JavaScript.

```python
# Python
if x > 0:
    print("Positive")   # This indentation defines the block
    print("Greater than zero")

# vs JavaScript
if (x > 0) {
    console.log("Positive");
    console.log("Greater than zero");
}
```

**Why this design?**
- **Readability:** Code structure matches visual structure
- **Consistency:** No debates about brace placement (K&R vs Allman style)
- **Enforced clean code:** You can't write messy one-liners easily

> **Critical rule:** All lines in the same block must have the **exact same indentation** (same number of spaces/tabs).

---

### PEP 8 Indentation Rules

| Rule | Specification |
|------|---------------|
| **Use 4 spaces per indentation level** | Never tabs, never 2 spaces |
| **Spaces, not tabs** | Configure your editor to insert 4 spaces when you press Tab |
| **Continuation lines** | Align with opening delimiter or use hanging indent |
| **Closing brace/bracket/paren** | Can be on same line as last item or aligned with opening |

```python
# ✅ Correct: 4 spaces
def my_function():
    if True:
        print("Indented 4 spaces")
        if False:
            print("Nested, 8 spaces")

# ✅ Hanging indent for long lines
def long_function_name(
        var_one, var_two, var_three,
        var_four):
    print(var_one)

# ✅ Aligned with opening delimiter
foo = long_function_name(var_one, var_two,
                         var_three, var_four)

# ✅ Using implicit line continuation inside parentheses
result = (some_value + another_value +
          third_value + fourth_value)

# ❌ Wrong: tabs
def bad():
	print("Using tabs")  # Don't do this!

# ❌ Wrong: inconsistent indentation
def bad():
    if True:
      print("2 spaces")    # Mixed with 4 spaces!
        print("4 spaces")  # IndentationError!
```

---

### Common Mistakes

**1. Mixing tabs and spaces**
```python
def example():
    print("line 1")     # 4 spaces
	print("line 2")     # 1 tab — IndentationError!
```

> **Fix:** Configure your editor to use "spaces for tabs" (soft tabs).

**2. Inconsistent indentation within a block**
```python
if True:
    print("4 spaces")
      print("6 spaces")  # IndentationError!
```

**3. Missing indentation after colon**
```python
if True:
print("No indent")      # IndentationError!
```

**4. Extra indentation**
```python
def func():
    print("Inside function")
    print("Still inside")
print("This is outside")   # ✅ OK, but visually confusing
    print("Unexpected indent")  # IndentationError!
```

**5. Dedenting too far**
```python
def outer():
    def inner():
        print("Inner")
    print("Outer")      # ✅ Correctly dedented
print("Global")         # ✅ Correctly dedented
   print("Wrong")       # IndentationError!
```

---

## 3. PASS STATEMENT

### Placeholder
`pass` is a **null operation** — it does nothing. Used as a placeholder where Python syntactically requires a statement.

```python
def function_not_implemented_yet():
    pass  # TODO: implement later

class MyClass:
    pass  # Empty class definition

if some_condition:
    pass  # TODO: handle this case later
else:
    print("Else block")
```

### Syntax Requirement
Python requires at least one statement in indented blocks. `pass` satisfies this requirement.

```python
# ❌ SyntaxError: expected an indented block
def empty_function():

# ✅ Valid
def empty_function():
    pass

# ❌ SyntaxError
if True:

# ✅ Valid
if True:
    pass
```

**Common use cases:**

```python
# 1. Abstract methods in base classes
class Animal:
    def speak(self):
        pass  # Subclasses must override

# 2. Exception handling — do nothing on specific exception
try:
    risky_operation()
except SpecificError:
    pass  # Silently ignore this error

# 3. Empty loops
for i in range(10):
    pass  # Will iterate but do nothing

# 4. Placeholder in match/case
match value:
    case 1:
        handle_one()
    case 2:
        pass  # Explicitly do nothing for case 2
    case _:
        handle_default()

# 5. Creating minimal classes (e.g., exceptions)
class CustomError(Exception):
    pass

# 6. Empty context managers
class DummyContext:
    def __enter__(self):
        pass
    def __exit__(self, *args):
        pass
```

> **`pass` vs `...` (Ellipsis):** Both work as placeholders. `...` is often used in type stubs and abstract methods. `pass` is more common for general placeholders.

---

## 4. ASSERT STATEMENT

### Debugging Aid
`assert` is a **debugging tool** that tests a condition. If the condition is `False`, it raises an `AssertionError`.

```python
def divide(a, b):
    assert b != 0, "Divisor cannot be zero"
    return a / b

print(divide(10, 2))   # 5.0
print(divide(10, 0))   # AssertionError: Divisor cannot be zero
```

**Syntax:**
```python
assert condition
assert condition, "Optional error message"
```

### AssertionError
When an assertion fails, Python raises `AssertionError`:

```python
x = 5
assert x > 10  # AssertionError (no message)

y = -1
assert y >= 0, "y must be non-negative"  # AssertionError: y must be non-negative
```

**Catching assertions:**
```python
try:
    assert False, "Something went wrong"
except AssertionError as e:
    print(f"Caught: {e}")  # Caught: Something went wrong
```

### When to Use vs Avoid

| ✅ Use Assert | ❌ Avoid Assert |
|--------------|-----------------|
| Internal consistency checks | Input validation for users |
| Documenting assumptions | Critical error handling |
| Debugging during development | Conditions that must hold in production |
| Preconditions in private functions | Security checks |
| Unit tests | Data validation from external sources |

```python
# ✅ Good uses

# 1. Documenting invariants
def process_list(items):
    assert isinstance(items, list), "Expected a list"
    assert len(items) > 0, "List should not be empty"
    # ... process items

# 2. Checking postconditions
def square(x):
    result = x * x
    assert result >= 0, "Square should be non-negative"
    return result

# 3. Internal state validation
class BankAccount:
    def __init__(self, balance):
        self.balance = balance
    
    def withdraw(self, amount):
        assert amount > 0, "Withdrawal amount must be positive"
        assert amount <= self.balance, "Insufficient funds"
        self.balance -= amount
        assert self.balance >= 0, "Balance should never be negative"

# ❌ Bad uses

# 1. Never use assert for user input validation
def withdraw_money(account, amount):
    assert amount > 0  # ❌ BAD! User can bypass with -O flag
    # Use instead:
    if amount <= 0:
        raise ValueError("Amount must be positive")

# 2. Never use assert for security
def authenticate(user):
    assert user.is_admin  # ❌ DANGEROUS! Can be disabled
    # Use instead:
    if not user.is_admin:
        raise PermissionError("Admin access required")
```

> **⚠️ Critical:** Assertions can be **disabled globally** by running Python with the `-O` (optimize) flag:
> ```bash
> python -O myscript.py
> ```
> When `-O` is used, **all `assert` statements are stripped out** and never executed. This is why you must never rely on `assert` for critical runtime checks.

**Best practices:**
```python
# Use explicit exceptions for public API validation
def calculate_area(radius):
    if radius < 0:
        raise ValueError("Radius cannot be negative")
    return 3.14159 * radius ** 2

# Use assert for internal invariants (things that SHOULD never happen)
def internal_helper(data):
    assert data is not None, "Data should be set by caller"  # Internal contract
    # ... processing
```

---

## Quick Reference Cheat Sheet

```python
# if-elif-else
if x > 0:
    print("positive")
elif x < 0:
    print("negative")
else:
    print("zero")

# Ternary
result = "yes" if condition else "no"

# Match (Python 3.10+)
match value:
    case 1: print("one")
    case 2 | 3: print("two or three")
    case _: print("other")

# Pass
def todo():
    pass

# Assert
assert x > 0, "x must be positive"

# Indentation: Always 4 spaces, never mix tabs and spaces
```

---

This covers your entire Control Flow outline in detail. Ready for the next topic in your Python roadmap!