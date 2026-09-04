# Python: Operators & Expressions — Complete Deep Dive

Here's a comprehensive, point-by-point guide covering every operator and expression concept in your outline.

---

## 1. ARITHMETIC OPERATORS

### Addition (+)
```python
print(5 + 3)        # 8
print("Hello " + "World")   # "Hello World" (string concatenation)
print([1, 2] + [3, 4])      # [1, 2, 3, 4] (list concatenation)
```

### Subtraction (-)
```python
print(10 - 3)       # 7
print(-5)           # -5 (unary negation)
# print("a" - "b")  # TypeError! Subtraction not defined for strings
```

### Multiplication (*)
```python
print(4 * 3)        # 12
print("Hi" * 3)     # "HiHiHi" (string repetition)
print([0] * 5)      # [0, 0, 0, 0, 0] (list repetition)
```

### Division (/) — Always Returns Float
```python
print(10 / 2)       # 5.0  (always float, even if divisible)
print(7 / 2)        # 3.5
print(5 / 2.0)      # 2.5
# Division by zero raises ZeroDivisionError
```

### Floor Division (//)
Divides and rounds **down** to the nearest integer (toward negative infinity).

```python
print(7 // 2)       # 3
print(7 // 2.0)     # 3.0 (returns float if either operand is float)
print(-7 // 2)      # -4  (not -3! rounds down toward -infinity)
print(7.0 // 2)     # 3.0
```

### Modulus (%)
Returns the **remainder** of division. Follows the rule: `a == (a // b) * b + (a % b)`

```python
print(7 % 2)        # 1
print(10 % 3)       # 1
print(-7 % 2)       # 1  (Python's modulo always has sign of divisor)
print(7 % -2)       # -1
```

**Practical use cases:**
```python
# Check even/odd
print(10 % 2 == 0)  # True (even)

# Cycling through values
for i in range(10):
    print(i % 3)    # 0, 1, 2, 0, 1, 2, ...

# Extract last digit
print(123 % 10)     # 3
```

### Exponentiation (**)
```python
print(2 ** 3)       # 8
print(2 ** 0.5)     # 1.414... (square root)
print(2 ** -1)      # 0.5
print(8 ** (1/3))   # 2.0 (cube root)
print((-1) ** 2)    # 1
# print(-1 ** 2)    # -1! (unary minus has lower precedence)
```

### Operator Precedence (PEMDAS in Python)
Highest to lowest precedence:

| Precedence | Operator | Description |
|------------|----------|-------------|
| 1 | `()` | Parentheses |
| 2 | `**` | Exponentiation (right-to-left) |
| 3 | `+x`, `-x`, `~x` | Unary plus, minus, bitwise NOT |
| 4 | `*`, `@`, `/`, `//`, `%` | Multiplication, division, floor div, modulo |
| 5 | `+`, `-` | Addition, subtraction |
| 6 | `<<`, `>>` | Bitwise shifts |
| 7 | `&` | Bitwise AND |
| 8 | `^` | Bitwise XOR |
| 9 | `\|` | Bitwise OR |
| 10 | `==`, `!=`, `>`, `<`, `>=`, `<=`, `is`, `is not`, `in`, `not in` | Comparisons |
| 11 | `not` | Logical NOT |
| 12 | `and` | Logical AND |
| 13 | `or` | Logical OR |
| 14 | `:=` | Walrus operator |
| 15 | `=`, `+=`, `-=`, etc. | Assignment |

```python
# Examples showing precedence
print(2 + 3 * 4)            # 14 (not 20)
print(2 ** 3 ** 2)          # 512 (not 64) — right to left: 2**(3**2)
print(10 / 2 * 5)           # 25.0 (left to right for same precedence)
print(-3 ** 2)              # -9 (exponent before unary minus)
print((-3) ** 2)            # 9
```

> **Best practice:** Use parentheses for clarity, even when not strictly needed.

---

## 2. COMPARISON OPERATORS

### Equal (==)
```python
print(5 == 5)       # True
print(5 == "5")     # False (different types)
print([1, 2] == [1, 2])  # True (value comparison)
```

### Not Equal (!=)
```python
print(5 != 3)       # True
print(5 != 5)       # False
```

### Greater Than (>)
```python
print(10 > 5)       # True
print("abc" > "abd") # False (lexicographic comparison)
```

### Less Than (<)
```python
print(3 < 7)        # True
print("apple" < "banana")  # True (dictionary order)
```

### Greater Than or Equal (>=)
```python
print(5 >= 5)       # True
print(7 >= 5)       # True
```

### Less Than or Equal (<=)
```python
print(3 <= 5)       # True
print(5 <= 5)       # True
```

### Chained Comparisons
Python allows elegant chained comparisons:

```python
x = 5

# Instead of: x > 2 and x < 10
print(2 < x < 10)           # True

# Even more complex chains
print(1 < 2 < 3 < 4 < 5)    # True
print(1 < 5 < 3)            # False (5 < 3 is False)

# Equivalent to: (1 < 2) and (2 < 3) and (3 < 4) and (4 < 5)
# Each comparison is evaluated left to right, and each intermediate 
# result is compared with the next value
```

### Comparing Different Types
Python 3 does **not** allow arbitrary comparisons between different types:

```python
# print(5 < "10")     # TypeError! '<' not supported between int and str
# print([1] > (1,))   # TypeError!

# But equality works (always False for different types)
print(5 == "5")     # False
print(5 != "5")     # True

# Exceptions: numeric types can be compared
print(5 < 5.5)      # True (int vs float)
print(5 == 5.0)     # True
```

---

## 3. LOGICAL OPERATORS

### and
Returns the **first falsy** value, or the **last truthy** value if all are truthy.

```python
print(True and True)    # True
print(True and False)   # False
print(False and True)   # False

# With non-boolean values
print(5 and 3)          # 3 (both truthy, returns last)
print(0 and 5)          # 0 (first falsy)
print("hello" and "")   # "" (empty string is falsy)
print([] and "hi")      # [] (empty list is falsy)
```

### or
Returns the **first truthy** value, or the **last falsy** value if all are falsy.

```python
print(True or False)    # True
print(False or True)    # True
print(False or False)   # False

# With non-boolean values
print(5 or 3)           # 5 (first truthy)
print(0 or 5)           # 5 (first truthy)
print("" or "hello")    # "hello"
print([] or [1, 2])     # [1, 2]
print(0 or "" or None)  # None (all falsy, returns last)
```

### not
Returns the boolean negation.

```python
print(not True)         # False
print(not False)        # True
print(not 0)            # True
print(not 5)            # False
print(not "")           # True
print(not "hello")      # False
```

### Short-circuit Evaluation
Logical operators evaluate left to right and **stop as soon as the result is determined**.

```python
# 'and' short-circuits: stops at first falsy
result = False and expensive_function()  # expensive_function() NEVER called!

# 'or' short-circuits: stops at first truthy
result = True or expensive_function()    # expensive_function() NEVER called!

# Practical use case: default values
name = user_input or "Anonymous"         # If user_input is falsy, use default

# Guard pattern
user and user.is_active and user.login() # If user is None, stops immediately
```

### Truth Tables

| A | B | A and B | A or B | not A |
|---|---|---------|--------|-------|
| True | True | True | True | False |
| True | False | False | True | False |
| False | True | False | True | True |
| False | False | False | False | True |

---

## 4. BITWISE OPERATORS

Work on integers at the **binary level**.

### AND (&)
Sets each bit to 1 if **both** bits are 1.

```
  5 = 0b0101
& 3 = 0b0011
  -----------
      0b0001 = 1
```

```python
print(5 & 3)        # 1
```

### OR (|)
Sets each bit to 1 if **at least one** bit is 1.

```
  5 = 0b0101
| 3 = 0b0011
  -----------
      0b0111 = 7
```

```python
print(5 | 3)        # 7
```

### XOR (^)
Sets each bit to 1 if **only one** of the bits is 1.

```
  5 = 0b0101
^ 3 = 0b0011
  -----------
      0b0110 = 6
```

```python
print(5 ^ 3)        # 6

# Practical: XOR swap (don't use in Python, but good to know)
a, b = 5, 3
a = a ^ b
b = a ^ b
a = a ^ b
# Now a=3, b=5
```

### NOT (~)
Flips all bits (one's complement). Result is `-(x + 1)`.

```
~5 = ~0b0101 = 0b1010 (in infinite bits) = -6
```

```python
print(~5)           # -6
print(~-5)          # 4
print(~0)           # -1
```

### Left Shift (<<)
Shifts bits to the left, filling with 0. Equivalent to multiplying by 2ⁿ.

```
5 << 1 = 0b0101 << 1 = 0b1010 = 10
```

```python
print(5 << 1)       # 10  (5 * 2)
print(5 << 2)       # 20  (5 * 4)
print(1 << 10)      # 1024 (2^10)
```

### Right Shift (>>)
Shifts bits to the right, filling with sign bit. Equivalent to floor division by 2ⁿ.

```
5 >> 1 = 0b0101 >> 1 = 0b0010 = 2
```

```python
print(5 >> 1)       # 2   (5 // 2)
print(20 >> 2)      # 5   (20 // 4)
print(-5 >> 1)      # -3  (arithmetic shift, preserves sign)
```

**Practical use case — Permission flags:**
```python
READ = 0b001    # 1
WRITE = 0b010   # 2
EXECUTE = 0b100 # 4

permissions = READ | WRITE   # 0b011 = 3
print(permissions & READ)    # 1 (has read permission)
print(permissions & EXECUTE) # 0 (no execute permission)
print(bool(permissions & WRITE))  # True
```

---

## 5. ASSIGNMENT OPERATORS

### Simple Assignment (=)
```python
x = 5
```

### Augmented Assignment Operators
Combine operation with assignment. These can be more efficient (in-place modification for mutable types).

| Operator | Example | Equivalent To |
|----------|---------|---------------|
| `+=` | `x += 3` | `x = x + 3` |
| `-=` | `x -= 3` | `x = x - 3` |
| `*=` | `x *= 3` | `x = x * 3` |
| `/=` | `x /= 3` | `x = x / 3` |
| `//=` | `x //= 3` | `x = x // 3` |
| `%=` | `x %= 3` | `x = x % 3` |
| `**=` | `x **= 3` | `x = x ** 3` |
| `&=` | `x &= 3` | `x = x & 3` |
| `\|=` | `x \|= 3` | `x = x \| 3` |
| `^=` | `x ^= 3` | `x = x ^ 3` |
| `<<=` | `x <<= 3` | `x = x << 3` |
| `>>=` | `x >>= 3` | `x = x >> 3` |

```python
x = 10
x += 5      # x = 15
x *= 2      # x = 30
x //= 4     # x = 7

# With mutable types (in-place modification)
lst = [1, 2, 3]
lst += [4, 5]       # Extends list in place (different from lst = lst + [4,5])
print(lst)          # [1, 2, 3, 4, 5]

# BUT:
lst = lst + [6, 7]  # Creates NEW list, rebinds name
```

> **Note:** `a += b` is **not always** identical to `a = a + b`. For mutable types, `+=` often modifies in place.

---

## 6. IDENTITY OPERATORS

### is
Returns `True` if both operands are the **same object** in memory.

```python
a = [1, 2, 3]
b = a
c = [1, 2, 3]

print(a is b)       # True (same object)
print(a is c)       # False (different objects, same values)
print(a == c)       # True (same values)
```

### is not
Returns `True` if operands are **different objects**.

```python
print(a is not c)   # True
```

### is vs ==
| Operator | Checks | Use Case |
|----------|--------|----------|
| `is` | Identity (same memory address) | `None` checks, singletons |
| `==` | Equality (same value) | Value comparison |

```python
# Always use 'is' for None
x = None
if x is None:
    pass

# Use '==' for value comparison
if a == b:
    pass

# Singletons that should use 'is'
a = True
b = True
print(a is b)       # True (True is a singleton)

# Small integers are cached
x = 5
y = 5
print(x is y)       # True (Python caches -5 to 256)

# But not large integers
x = 1000
y = 1000
print(x is y)       # May be False (implementation dependent)
```

### Memory Identity
```python
a = [1, 2, 3]
b = a

print(id(a))        # Memory address of a
print(id(b))        # Same as id(a)
print(id(a) == id(b))  # True (same as 'a is b')

# Copy creates new object
c = a.copy()
print(id(c))        # Different address
```

---

## 7. MEMBERSHIP OPERATORS

### in
Returns `True` if value is found in the sequence/iterable.

```python
print(3 in [1, 2, 3, 4])        # True
print('a' in 'banana')          # True
print('key' in {'key': 'value'}) # True (checks keys in dict)
print(2 in (1, 2, 3))           # True
print(2 in {1, 2, 3})           # True

# For strings
print('ana' in 'banana')        # True (substring check)
```

### not in
Returns `True` if value is **not** found.

```python
print(5 not in [1, 2, 3])       # True
print('z' not in 'hello')       # True
```

### Works on Iterables
```python
# Lists
print(1 in [1, 2, 3])           # True

# Tuples
print(1 in (1, 2, 3))           # True

# Sets (O(1) lookup - fastest)
print(1 in {1, 2, 3})           # True

# Dictionaries (checks keys)
d = {'a': 1, 'b': 2}
print('a' in d)                 # True
print(1 in d)                   # False (checks keys, not values)
print(1 in d.values())          # True

# Strings
print('lo' in 'hello')          # True

# Ranges
print(5 in range(10))           # True

# Custom objects (needs __contains__ method)
class Container:
    def __contains__(self, item):
        return item == 42

c = Container()
print(42 in c)                  # True
```

> **Performance tip:** For frequent lookups, use `set` instead of `list` — `O(1)` vs `O(n)`.

---

## 8. WALRUS OPERATOR (:=)

Introduced in Python 3.8. Allows **assignment inside an expression**.

### Assignment Expression
```python
# Without walrus
n = len(data)
if n > 10:
    print(f"Length is {n}")

# With walrus
if (n := len(data)) > 10:
    print(f"Length is {n}")
```

### Use Cases

**1. While loop with input:**
```python
# Without walrus
line = input()
while line != "quit":
    process(line)
    line = input()

# With walrus
while (line := input()) != "quit":
    process(line)
```

**2. List comprehension with side effect:**
```python
# Compute expensive value once, use multiple times
results = [y for x in data if (y := expensive_func(x)) > 0]
```

**3. Regex matching:**
```python
import re

# Without walrus
match = re.search(pattern, text)
if match:
    print(match.group(1))

# With walrus
if (match := re.search(pattern, text)):
    print(match.group(1))
```

**4. Multiple checks:**
```python
# Read file and process non-empty lines
with open('data.txt') as f:
    while (line := f.readline().strip()):
        process(line)
```

### When to Use vs Avoid

| ✅ Use Walrus | ❌ Avoid Walrus |
|--------------|-----------------|
| Avoid repeated computations | Simple assignments (`x = 5`) |
| While loops with input | When it hurts readability |
| Regex matching in conditions | Nested complex expressions |
| List comprehensions needing reuse | When regular assignment is clearer |

```python
# ❌ Bad: hurts readability
if (x := 1) + (y := 2) > (z := 3):
    pass

# ✅ Good: clear and useful
if (count := len(items)) > 0:
    print(f"Processing {count} items")
```

---

## 9. EXPRESSIONS

### Expression vs Statement

| Expression | Statement |
|------------|-----------|
| Evaluates to a **value** | Performs an **action** |
| Can be printed/assigned | Cannot be printed directly |
| Examples: `2 + 3`, `len("hi")`, `x > 5` | Examples: `x = 5`, `if`, `for`, `def`, `return` |

```python
# Expressions (have values)
result = 2 + 3          # 2 + 3 is an expression
value = len("hello")    # len("hello") is an expression
flag = x > 5            # x > 5 is an expression

# Statements (actions, no value)
x = 5                   # Assignment statement
if x > 5:               # if statement
    print("big")        # print is a statement (in Python 2) / function call (Python 3)
for i in range(5):      # for statement
    pass
def func():             # def statement
    return 42           # return statement
```

> **Key distinction:** Every expression is a statement, but not every statement is an expression. `x = 5` is a statement; you can't do `y = (x = 5)` (except with walrus: `y = (x := 5)`).

### Evaluation Order
Python evaluates expressions **left-to-right** for same-precedence operators, except for `**` which is right-to-left.

```python
# Left to right
print(10 - 5 - 2)       # 3, not 7  ((10-5)-2)

# Right to left (exponentiation)
print(2 ** 3 ** 2)      # 512, not 64  (2**(3**2))

# Function arguments evaluated left to right
def func(a, b):
    return a, b

x = 0
def inc():
    global x
    x += 1
    return x

print(func(inc(), inc()))  # (1, 2) — left to right
```

### Lazy Evaluation
Python uses **short-circuit evaluation** for logical operators and **generators** for lazy sequences.

```python
# Short-circuit (lazy) evaluation
result = False and expensive()  # expensive() never called

# Generator expressions (lazy)
squares = (x**2 for x in range(1000000))  # Nothing computed yet!
print(next(squares))        # 0 (computed on demand)
print(next(squares))        # 1 (computed on demand)

# vs list comprehension (eager)
squares_list = [x**2 for x in range(1000000)]  # All computed immediately!

# Lazy file reading
with open('huge_file.txt') as f:
    for line in f:          # Reads one line at a time (lazy)
        process(line)
```

**Lazy `all()` and `any()`:**
```python
# all() stops at first False
print(all([True, True, False, True]))   # Stops at 3rd element

# any() stops at first True
print(any([False, False, True, False])) # Stops at 3rd element
```

---

## Quick Reference Cheat Sheet

```python
# Arithmetic
5 + 3, 5 - 3, 5 * 3, 5 / 3, 5 // 3, 5 % 3, 5 ** 3

# Comparison
5 == 3, 5 != 3, 5 > 3, 5 < 3, 5 >= 3, 5 <= 3
2 < x < 10  # Chained

# Logical
True and False, True or False, not True

# Bitwise
5 & 3, 5 | 3, 5 ^ 3, ~5, 5 << 1, 5 >> 1

# Assignment
x = 5; x += 3; x *= 2

# Identity
a is b, a is not b

# Membership
3 in [1, 2, 3], 'a' not in 'xyz'

# Walrus
if (n := len(data)) > 10: pass
```

---

This covers your entire Operators & Expressions outline. Ready for the next topic in your Python roadmap!