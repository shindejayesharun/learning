# Python: Variables & Data Types — Complete Deep Dive

Here's a comprehensive, point-by-point guide covering every topic in your outline with explanations, examples, and practical insights.

---

## 1. VARIABLES

### What is a Variable?
A variable is a **named reference** (or label) pointing to an object in memory. In Python, variables don't store data directly — they store **references** to objects.

```python
x = 10      # x is a name that references the integer object 10
y = x       # y now references the SAME object as x
```

> **Key Insight:** Python is **pass-by-object-reference**. Variables are names bound to objects, not boxes that hold values.

---

### Naming Conventions (PEP 8)
PEP 8 is Python's official style guide.

| Convention | Use Case | Example |
|------------|----------|---------|
| `snake_case` | Variables, functions, methods | `user_name`, `calculate_total()` |
| `PascalCase` | Classes | `UserProfile`, `HttpResponse` |
| `UPPER_SNAKE_CASE` | Constants | `MAX_SIZE`, `PI` |
| `_single_leading_underscore` | Internal use / "private" | `_internal_var` |
| `__double_leading_underscore` | Name mangling (avoid conflicts) | `__private_method` |
| `__double_underscores__` | Dunder methods (special) | `__init__`, `__str__` |

**Rules:**
- Must start with a letter or underscore
- Can contain letters, digits, underscores
- Case-sensitive (`Age` ≠ `age`)
- Cannot use **keywords** (`if`, `class`, `return`, etc.)

```python
import keyword
print(keyword.kwlist)   # List of all reserved keywords
```

---

### Dynamic Typing
Python is **dynamically typed** — you don't declare types. The type is determined at runtime based on the assigned value.

```python
x = 10          # x is int
x = "hello"     # x is now str — same variable, different type!
x = [1, 2, 3]   # x is now list
```

> **Trade-off:** Flexibility vs. runtime errors. Type hints (`x: int = 10`) help but don't enforce.

---

### Variable Assignment
Assignment uses `=`. It **binds** a name to an object.

```python
a = 5           # Bind 'a' to integer 5
b = a + 3       # Evaluate right side first, then bind result to 'b'
```

**Assignment is an expression in Python 3.8+** (walrus operator `:=`):
```python
if (n := len(data)) > 10:
    print(f"Length is {n}")
```

---

### Multiple Assignment
Assign the same value to multiple variables:

```python
a = b = c = 0       # All reference the same object 0
a = 5               # a now references 5; b and c still reference 0
```

> ⚠️ **Caution with mutable objects:**
> ```python
> a = b = []          # Both reference the SAME list!
> a.append(1)
> print(b)            # [1] — surprise!
> ```

---

### Swap Variables
Pythonic swap using **tuple unpacking** — no temporary variable needed:

```python
a, b = 10, 20
a, b = b, a         # Swapped! a=20, b=10
```

**How it works:** Python evaluates the right side first (creates tuple `(b, a)`), then unpacks to left side.

---

### Unpacking
Extract values from iterables into variables.

```python
# Basic unpacking
a, b, c = [1, 2, 3]

# Extended unpacking (Python 3+)
first, *rest = [1, 2, 3, 4, 5]      # first=1, rest=[2,3,4,5]
*init, last = [1, 2, 3, 4, 5]       # init=[1,2,3,4], last=5
first, *mid, last = [1,2,3,4,5]     # first=1, mid=[2,3,4], last=5

# Ignoring values
a, _, c = (1, 2, 3)                 # _ is convention for "don't care"

# Nested unpacking
(a, b), c = (1, 2), 3
```

---

## 2. PRIMITIVE DATA TYPES

### int — Integer

#### Definition
Whole numbers, positive or negative, including zero.

```python
x = 42
y = -7
z = 0
```

#### Size (Arbitrary Precision)
Unlike C/Java, Python `int` has **unlimited precision** (arbitrary precision). It automatically allocates more memory as needed.

```python
# No overflow!
big = 2 ** 10000
print(len(str(big)))    # 3011 digits
```

> Internally, Python uses a dynamic array of "digits" (base 2³⁰ on 64-bit systems) to represent large integers.

#### Operations
```python
a, b = 17, 5

print(a + b)        # 22  (Addition)
print(a - b)        # 12  (Subtraction)
print(a * b)        # 85  (Multiplication)
print(a / b)        # 3.4 (True division → float)
print(a // b)       # 3   (Floor division)
print(a % b)        # 2   (Modulo/remainder)
print(a ** b)       # 1419857 (Exponentiation)
print(divmod(a, b)) # (3, 2) — returns (quotient, remainder)
```

#### Base Conversions
```python
x = 255

print(bin(x))       # '0b11111111'  (Binary)
print(oct(x))       # '0o377'       (Octal)
print(hex(x))       # '0xff'        (Hexadecimal)

# Reverse: string to int with base
print(int('11111111', 2))   # 255
print(int('ff', 16))        # 255
print(int('377', 8))        # 255
```

---

### float — Floating Point

#### Definition
Real numbers with decimal points. Implemented using C's `double` (64-bit).

```python
x = 3.14
y = -0.001
z = 2.0
```

#### IEEE 754
Python `float` follows the **IEEE 754 double-precision standard** (64 bits):
- 1 bit: sign
- 11 bits: exponent
- 52 bits: mantissa (significand)

This gives ~15-17 significant decimal digits of precision.

```python
import sys
print(sys.float_info)
# max=1.7976931348623157e+308, min=2.2250738585072014e-308, 
# dig=15, mant_dig=53, epsilon=2.220446049250313e-16
```

#### Precision Issues
Binary floating-point cannot exactly represent many decimal fractions:

```python
print(0.1 + 0.2)        # 0.30000000000000004  (!)
print(0.1 + 0.2 == 0.3) # False (!)

# Never compare floats with ==
# Instead:
import math
print(math.isclose(0.1 + 0.2, 0.3))  # True
```

**Why?** `0.1` in binary is a repeating fraction (like 1/3 in decimal).

#### Decimal Module
For **exact** decimal arithmetic (money, scientific calculations):

```python
from decimal import Decimal, getcontext

getcontext().prec = 6     # Set precision to 6 digits

a = Decimal('0.1')        # Use string, not float!
b = Decimal('0.2')
print(a + b)              # 0.3  (exact!)
print(a + b == Decimal('0.3'))  # True

# Financial calculation
price = Decimal('19.99')
tax_rate = Decimal('0.08')
total = price + (price * tax_rate)
print(total)              # 21.5892
```

> **Rule of thumb:** Use `Decimal` for money, `float` for science/engineering.

---

### complex — Complex Numbers

#### Definition
Numbers with real and imaginary parts. Imaginary part suffixed with `j` (engineering convention).

```python
z = 3 + 4j          # 3 is real, 4 is imaginary
w = 2j              # Pure imaginary
v = 5 + 0j          # Real number as complex
```

#### Real and Imaginary Parts
```python
z = 3 + 4j
print(z.real)       # 3.0
print(z.imag)       # 4.0
print(z.conjugate()) # (3-4j)
```

#### Operations
```python
z1 = 3 + 4j
z2 = 1 + 2j

print(z1 + z2)      # (4+6j)
print(z1 - z2)      # (2+2j)
print(z1 * z2)      # (-5+10j)
print(z1 / z2)      # (2.2-0.4j)
print(abs(z1))      # 5.0  (magnitude: sqrt(3² + 4²))
print(z1 ** 2)      # (-7+24j)

# Using cmath for complex math functions
import cmath
print(cmath.phase(z1))      # 0.927... (angle in radians)
print(cmath.polar(z1))      # (5.0, 0.927...) (magnitude, phase)
print(cmath.exp(z1))        # e^(3+4j)
```

---

### bool — Boolean

#### Definition
A subtype of `int` with only two values: `True` (1) and `False` (0).

```python
flag = True
print(type(flag))   # <class 'bool'>
print(isinstance(flag, int))  # True! bool is a subclass of int
```

#### Truthy and Falsy Values

**Falsy values** (evaluate to `False` in boolean context):
```python
False
0          # int zero
0.0        # float zero
0j         # complex zero
""         # empty string
[]         # empty list
{}         # empty dict
()         # empty tuple
set()      # empty set
None       # NoneType
```

**Everything else is Truthy.**

```python
if []:
    print("Won't print")
if "hello":
    print("Will print")     # Non-empty string is truthy
if [0]:                     # Non-empty list is truthy!
    print("Will print")     # Even [0], [None], [False] are truthy
```

#### bool() Constructor
```python
print(bool(0))          # False
print(bool(1))          # True
print(bool(""))         # False
print(bool(" "))        # True
print(bool(None))       # False
print(bool([]))         # False
print(bool([False]))    # True
```

#### Implicit Conversion (Boolean Context)
Python automatically converts to bool in conditional expressions:

```python
name = ""
if name:                # Implicitly: bool(name) → False
    print("Has name")

count = 0
while count:            # Implicitly: bool(count) → False
    print("Running")
```

**Boolean operations:**
```python
print(True + True)      # 2  (because True == 1)
print(True * 5)         # 5
print(False * 100)      # 0
```

---

## 3. TYPE CHECKING

### type() Function
Returns the exact type of an object.

```python
x = 42
print(type(x))          # <class 'int'>

y = "hello"
print(type(y))          # <class 'str'>

z = 3.14
print(type(z) == float) # True
```

### isinstance() Function
Checks if an object is an instance of a class (or tuple of classes). Supports **inheritance**.

```python
x = 42
print(isinstance(x, int))           # True
print(isinstance(x, (int, float)))  # True — matches any in tuple

# With inheritance
print(isinstance(True, bool))       # True
print(isinstance(True, int))        # True! bool inherits from int
```

### type() vs isinstance()

| Aspect | `type()` | `isinstance()` |
|--------|----------|----------------|
| Inheritance | Ignores inheritance | Respects inheritance |
| Multiple types | No | Yes (pass tuple) |
| Use case | Exact type check | Type compatibility check |

```python
class Animal: pass
class Dog(Animal): pass

d = Dog()

print(type(d) == Animal)        # False — exact type is Dog
print(isinstance(d, Animal))    # True — Dog IS-A Animal

# Best practice: Always prefer isinstance() for type checking
```

> **Pythonic advice:** Avoid excessive type checking. Use duck typing: *"If it walks like a duck and quacks like a duck, it's a duck."*

---

## 4. TYPE CONVERSION

### Implicit Conversion (Coercion)
Python automatically converts types during operations when safe:

```python
# int → float
result = 5 + 3.2      # 8.2 (int 5 implicitly converted to float)

# int → complex
result = 3 + 4j       # (3+4j) (3 converted to complex)

# bool → int
result = True + 5     # 6 (True → 1)
```

**No implicit conversion** that loses data:
```python
# This does NOT work:
result = "5" + 3      # TypeError! Must explicitly convert
```

### Explicit Conversion (Casting)
Manually convert using type constructors:

```python
# int()
print(int(3.7))         # 3  (truncates toward zero)
print(int("42"))        # 42
print(int("1010", 2))   # 10 (binary string)
print(int(True))        # 1
print(int(False))       # 0

# float()
print(float(42))        # 42.0
print(float("3.14"))    # 3.14
print(float("inf"))     # inf

# str()
print(str(42))          # "42"
print(str(3.14))        # "3.14"
print(str([1, 2, 3]))   # "[1, 2, 3]"

# bool()
print(bool(1))          # True
print(bool(0))          # False
print(bool("hello"))    # True
print(bool(""))         # False
```

### Loss of Precision
```python
# float → int: loses decimal part
print(int(3.9))         # 3 (not rounded!)

# int → float: may lose precision for very large integers
big = 2 ** 100
print(float(big))       # 1.2676506e+30 — approximation

# Complex → anything: only real/imag parts separately
z = 3 + 4j
print(int(z.real))      # 3
# int(z) would raise TypeError!
```

---

## 5. NONE TYPE

### What is None
`None` is a singleton object of type `NoneType`. It represents the **absence of a value** or a **null** value.

```python
x = None
print(type(x))          # <class 'NoneType'>
```

**Common uses:**
- Default return value of functions with no `return`
- Optional parameter default
- Placeholder for "not yet set"

```python
def func():
    pass

result = func()
print(result)           # None

# Optional parameter
def greet(name=None):
    if name is None:
        name = "World"
    print(f"Hello, {name}!")
```

### None vs 0 vs "" vs []

| Value | Type | Meaning | bool() |
|-------|------|---------|--------|
| `None` | `NoneType` | No value / null | `False` |
| `0` | `int` | Zero (numeric) | `False` |
| `""` | `str` | Empty string | `False` |
| `[]` | `list` | Empty list | `False` |

```python
# They are all falsy, but NOT equal:
print(None == 0)        # False
print(None == "")       # False
print(None == [])       # False
print(None == False)    # False

# Only None is None:
print(None is None)     # True
```

### Checking for None (is vs ==)

**Always use `is` (identity), not `==` (equality):**

```python
x = None

# ✅ Correct
if x is None:
    print("x is None")

if x is not None:
    print("x has a value")

# ❌ Avoid
if x == None:           # Works but not recommended
    pass
```

**Why `is`?**
- `is` checks **identity** (same object in memory)
- `==` checks **equality** (could be overridden by `__eq__`)
- `None` is a singleton — there's only one `None` object

```python
class Weird:
    def __eq__(self, other):
        return True     # Claims equal to everything!

w = Weird()
print(w == None)        # True (!) — equality overridden
print(w is None)        # False — correct identity check
```

---

## Quick Reference Cheat Sheet

```python
# Variables & Assignment
a = b = c = 0
a, b = b, a             # Swap
first, *rest = [1,2,3,4] # Unpacking

# Type checking
type(x)                 # Exact type
isinstance(x, (int, float))  # With inheritance

# Type conversion
int("42"), float("3.14"), str(42), bool(1)

# None check
if x is None:           # Always use 'is'
```

---

This covers your entire outline in detail. Would you like me to dive deeper into any specific section, or shall I move on to the next topic in your Python roadmap?