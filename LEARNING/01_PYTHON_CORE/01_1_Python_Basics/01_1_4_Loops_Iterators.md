# Python: Loops & Iterators — Complete Deep Dive

Here's a comprehensive, point-by-point guide covering every loop and iterator concept in your outline.

---

## 1. FOR LOOP

### Syntax
```python
for variable in iterable:
    # loop body (indented)
    statement(s)
```

The `for` loop in Python is a **foreach-style** loop — it iterates over items in a sequence, not by index.

---

### Iterating Over Sequences

```python
# List
for item in [1, 2, 3]:
    print(item)

# Tuple
for item in (1, 2, 3):
    print(item)

# Set
for item in {1, 2, 3}:
    print(item)

# String (iterates over characters)
for char in "Hello":
    print(char)  # H, e, l, l, o
```

---

### range() Function

`range()` generates a sequence of numbers. It's **lazy** — doesn't create the full list in memory.

#### range(stop)
Generates numbers from `0` to `stop-1`.

```python
for i in range(5):
    print(i)  # 0, 1, 2, 3, 4
```

#### range(start, stop)
Generates numbers from `start` to `stop-1`.

```python
for i in range(2, 6):
    print(i)  # 2, 3, 4, 5
```

#### range(start, stop, step)
Generates numbers from `start` to `stop-1`, incrementing by `step`.

```python
for i in range(0, 10, 2):
    print(i)  # 0, 2, 4, 6, 8

for i in range(10, 0, -2):
    print(i)  # 10, 8, 6, 4, 2
```

> **Negative step:** `stop` must be less than `start` when step is negative.

```python
for i in range(5, 0, -1):
    print(i)  # 5, 4, 3, 2, 1

# Common mistake
for i in range(0, 5, -1):
    print(i)  # Nothing! start < stop but step is negative
```

#### range() Memory Efficiency
`range()` returns a **range object**, not a list. It's memory-efficient even for huge ranges.

```python
r = range(1000000)
print(type(r))      # <class 'range'>
print(len(r))       # 1000000
print(r[500])       # 500 (supports indexing)
print(500 in r)     # True (membership check is O(1))

# Convert to list if needed (uses memory!)
nums = list(range(5))  # [0, 1, 2, 3, 4]
```

> `range` stores only `start`, `stop`, and `step`. It computes values on the fly.

---

### Iterating Over Strings

```python
text = "Python"

# By character
for char in text:
    print(char)  # P, y, t, h, o, n

# By index (not Pythonic, use enumerate instead)
for i in range(len(text)):
    print(i, text[i])

# By index and character (Pythonic)
for i, char in enumerate(text):
    print(i, char)
```

---

### Iterating Over Lists

```python
fruits = ["apple", "banana", "cherry"]

# By item
for fruit in fruits:
    print(fruit)

# By index and item
for i, fruit in enumerate(fruits):
    print(f"{i}: {fruit}")

# Modifying while iterating (⚠️ dangerous!)
# Never do this:
for fruit in fruits:
    if fruit == "banana":
        fruits.remove(fruit)  # Skips "cherry"! Iterator gets confused

# Instead, iterate over a copy
for fruit in fruits[:]:  # Slice creates a copy
    if fruit == "banana":
        fruits.remove(fruit)
```

---

### Iterating Over Dictionaries

```python
user = {"name": "Jayesh", "age": 30, "city": "Pune"}

# Iterate over keys (default)
for key in user:
    print(key)

# Explicit keys
for key in user.keys():
    print(key)

# Iterate over values
for value in user.values():
    print(value)

# Iterate over key-value pairs
for key, value in user.items():
    print(f"{key}: {value}")

# Unpacking in loop
for item in user.items():
    key, value = item  # Manual unpacking
    print(key, value)
```

---

### enumerate()

#### What it Returns
`enumerate()` returns an iterator that yields `(index, value)` pairs.

```python
fruits = ["apple", "banana", "cherry"]

for item in enumerate(fruits):
    print(item)  # (0, 'apple'), (1, 'banana'), (2, 'cherry')
```

#### Start Index Parameter
You can change the starting index (default is 0).

```python
for i, fruit in enumerate(fruits, start=1):
    print(f"{i}. {fruit}")
# 1. apple
# 2. banana
# 3. cherry
```

#### Unpacking
```python
# Direct unpacking
for index, fruit in enumerate(fruits):
    print(index, fruit)

# Creating a dict from enumerate
fruit_dict = dict(enumerate(fruits, start=1))
print(fruit_dict)  # {1: 'apple', 2: 'banana', 3: 'cherry'}
```

---

### zip()

#### What it Returns
`zip()` aggregates elements from multiple iterables into tuples. It stops at the **shortest** iterable.

```python
names = ["Alice", "Bob", "Charlie"]
ages = [25, 30, 35]

for item in zip(names, ages):
    print(item)
# ('Alice', 25)
# ('Bob', 30)
# ('Charlie', 35)
```

#### Multiple Iterables
```python
names = ["Alice", "Bob", "Charlie"]
ages = [25, 30, 35]
cities = ["NYC", "LA", "Chicago"]

for name, age, city in zip(names, ages, cities):
    print(f"{name} is {age} and lives in {city}")
```

#### Unequal Lengths
`zip()` stops at the shortest iterable. Use `zip_longest` from `itertools` to handle unequal lengths.

```python
names = ["Alice", "Bob", "Charlie", "David"]
ages = [25, 30]  # Shorter!

for name, age in zip(names, ages):
    print(name, age)
# Alice 25
# Bob 30
# Charlie and David are skipped!

# Using zip_longest
from itertools import zip_longest

for name, age in zip_longest(names, ages, fillvalue="N/A"):
    print(name, age)
# Alice 25
# Bob 30
# Charlie N/A
# David N/A
```

**Creating dicts with zip:**
```python
keys = ["a", "b", "c"]
values = [1, 2, 3]
d = dict(zip(keys, values))
print(d)  # {'a': 1, 'b': 2, 'c': 3}
```

---

### Nested for Loops

```python
# Multiplication table
for i in range(1, 4):
    for j in range(1, 4):
        print(f"{i} x {j} = {i*j}")
    print("---")

# Iterating over matrix
matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
]

for row in matrix:
    for item in row:
        print(item, end=" ")
    print()

# Flattening a matrix
flat = []
for row in matrix:
    for item in row:
        flat.append(item)
print(flat)  # [1, 2, 3, 4, 5, 6, 7, 8, 9]

# List comprehension equivalent
flat = [item for row in matrix for item in row]
```

---

## 2. WHILE LOOP

### Syntax
```python
while condition:
    # loop body
    statement(s)
```

The loop continues as long as the condition is truthy.

```python
count = 0
while count < 5:
    print(count)
    count += 1
# 0, 1, 2, 3, 4
```

---

### Condition Check
The condition is checked **before** each iteration. If false initially, the loop body never executes.

```python
count = 10
while count < 5:
    print(count)  # Never prints
    count += 1
```

---

### Infinite Loops

```python
# Intentional infinite loop with break
while True:
    user_input = input("Enter 'quit' to exit: ")
    if user_input == "quit":
        break
    print(f"You entered: {user_input}")

# Accidental infinite loop (DANGER!)
count = 0
while count < 5:
    print(count)
    # Forgot to increment! Runs forever.
```

> **To stop an infinite loop:** Press `Ctrl+C` (KeyboardInterrupt).

---

### while-else

```python
count = 0
while count < 5:
    print(count)
    count += 1
else:
    print("Loop completed normally")

# Output: 0, 1, 2, 3, 4, "Loop completed normally"
```

The `else` block executes when the loop condition becomes false (normal completion). If `break` is used, `else` is skipped.

---

## 3. LOOP CONTROL

### break

#### Exit Loop Immediately
`break` terminates the **innermost** loop immediately.

```python
for i in range(10):
    if i == 5:
        break
    print(i)  # 0, 1, 2, 3, 4
```

#### Nested Loops Behavior
`break` only exits the **innermost** loop it's in.

```python
for i in range(3):
    for j in range(3):
        if j == 1:
            break  # Only exits inner loop!
        print(f"i={i}, j={j}")
# i=0, j=0
# i=1, j=0
# i=2, j=0

# To break out of multiple loops, use a flag or function
found = False
for i in range(5):
    for j in range(5):
        if i * j == 6:
            found = True
            result = (i, j)
            break
    if found:
        break
print(result)  # (2, 3)
```

---

### continue

Skips the **rest of the current iteration** and moves to the next one.

```python
for i in range(5):
    if i == 2:
        continue  # Skip when i is 2
    print(i)  # 0, 1, 3, 4
```

```python
# Print only even numbers
for i in range(10):
    if i % 2 != 0:
        continue
    print(i)  # 0, 2, 4, 6, 8
```

---

### pass

Does nothing. Used as a placeholder.

```python
for i in range(5):
    if i == 2:
        pass  # TODO: handle this case
    print(i)  # 0, 1, 2, 3, 4 (pass doesn't skip)
```

> `pass` is **not** like `continue`. It does nothing and execution continues normally.

---

## 4. FOR-ELSE / WHILE-ELSE

### When else Executes
The `else` block runs when the loop completes **normally** (condition becomes false, not via `break`).

```python
# for-else: else runs when loop exhausts the iterable
for i in range(5):
    print(i)
else:
    print("Loop finished")  # This prints

# while-else: else runs when condition becomes false
count = 0
while count < 3:
    print(count)
    count += 1
else:
    print("While finished")  # This prints
```

### When else Does NOT Execute
If `break` is triggered, `else` is **skipped**.

```python
for i in range(5):
    if i == 3:
        break
    print(i)
else:
    print("Loop finished")  # This does NOT print!

# Output: 0, 1, 2
```

### Use Cases

**1. Search pattern — find if element exists:**
```python
# Without else
found = False
for item in [1, 2, 3, 4, 5]:
    if item == 10:
        found = True
        break

if not found:
    print("Not found")

# With else (cleaner!)
for item in [1, 2, 3, 4, 5]:
    if item == 10:
        print("Found!")
        break
else:
    print("Not found")  # Runs because break was not hit
```

**2. Prime number check:**
```python
def is_prime(n):
    if n < 2:
        return False
    for i in range(2, int(n**0.5) + 1):
        if n % i == 0:
            return False  # Found a divisor, not prime
    return True  # No divisors found, it's prime

# Using for-else
def is_prime(n):
    if n < 2:
        return False
    for i in range(2, int(n**0.5) + 1):
        if n % i == 0:
            break
    else:
        return True  # Only runs if no break occurred
    return False
```

> **Readability tip:** Many developers find `for-else` confusing. Use it only when it genuinely improves clarity.

---

## 5. ITERATORS

### Iterable vs Iterator

| | Iterable | Iterator |
|---|---|---|
| **Definition** | Can be looped over | Tracks position during iteration |
| **Methods** | Has `__iter__()` | Has `__iter__()` and `__next__()` |
| **Reusable?** | Yes | No (exhausted after one use) |
| **Examples** | list, tuple, str, dict, set, range, file | Result of `iter()`, generator |

```python
# Iterable
my_list = [1, 2, 3]
print(hasattr(my_list, '__iter__'))  # True

# Getting an iterator from an iterable
iterator = iter(my_list)
print(hasattr(iterator, '__next__'))  # True
```

---

### iter() Function
`iter()` returns an iterator object from an iterable.

```python
my_list = [1, 2, 3]
it = iter(my_list)

print(type(it))  # <class 'list_iterator'>
```

---

### next() Function
`next()` retrieves the next item from an iterator.

```python
it = iter([1, 2, 3])

print(next(it))  # 1
print(next(it))  # 2
print(next(it))  # 3
print(next(it))  # StopIteration exception!
```

**With default value:**
```python
it = iter([1, 2])

print(next(it, "No more"))  # 1
print(next(it, "No more"))  # 2
print(next(it, "No more"))  # "No more" (no exception!)
```

---

### StopIteration
Raised when an iterator is exhausted. Python handles this automatically in `for` loops.

```python
it = iter([1, 2])

try:
    while True:
        print(next(it))
except StopIteration:
    print("Done")  # Prints after 1, 2
```

---

### Iterator Protocol
To be an iterator, an object must implement:
1. `__iter__()` — returns `self`
2. `__next__()` — returns the next value or raises `StopIteration`

```python
class CountDown:
    def __init__(self, start):
        self.start = start
    
    def __iter__(self):
        return self  # An iterator must return itself
    
    def __next__(self):
        if self.start <= 0:
            raise StopIteration
        self.start -= 1
        return self.start + 1

# Usage
for num in CountDown(5):
    print(num)  # 5, 4, 3, 2, 1
```

---

### Custom Iterator

```python
class Fibonacci:
    """Iterator that generates Fibonacci numbers up to a limit."""
    
    def __init__(self, max_value):
        self.max_value = max_value
        self.a = 0
        self.b = 1
    
    def __iter__(self):
        return self
    
    def __next__(self):
        if self.a > self.max_value:
            raise StopIteration
        
        result = self.a
        self.a, self.b = self.b, self.a + self.b
        return result

# Usage
for num in Fibonacci(100):
    print(num, end=" ")  # 0 1 1 2 3 5 8 13 21 34 55 89

# Manual iteration
fib = Fibonacci(10)
print(next(fib))  # 0
print(next(fib))  # 1
print(next(fib))  # 1
```

**Generator version (simpler):**
```python
def fibonacci(max_value):
    a, b = 0, 1
    while a <= max_value:
        yield a
        a, b = b, a + b

for num in fibonacci(100):
    print(num, end=" ")
```

---

## 6. COMMON LOOP PATTERNS

### Accumulator Pattern
Build up a result by iterating and adding to it.

```python
# Sum of numbers
numbers = [1, 2, 3, 4, 5]
total = 0
for num in numbers:
    total += num
print(total)  # 15

# Building a string
words = ["Hello", "world", "from", "Python"]
sentence = ""
for word in words:
    sentence += word + " "
print(sentence.strip())  # "Hello world from Python"

# Better: use join()
sentence = " ".join(words)

# Building a list
squares = []
for num in range(1, 6):
    squares.append(num ** 2)
print(squares)  # [1, 4, 9, 16, 25]

# Better: list comprehension
squares = [num ** 2 for num in range(1, 6)]
```

---

### Search Pattern
Find an element that matches a condition.

```python
numbers = [3, 1, 4, 1, 5, 9, 2, 6]

# Find first even number
found = None
for num in numbers:
    if num % 2 == 0:
        found = num
        break
print(found)  # 4

# Check if any element satisfies condition
has_even = any(num % 2 == 0 for num in numbers)  # True

# Find index of element
target = 5
index = -1
for i, num in enumerate(numbers):
    if num == target:
        index = i
        break
print(index)  # 4

# Better: use list.index() with try-except
try:
    index = numbers.index(5)
except ValueError:
    index = -1
```

---

### Filter Pattern
Keep only elements that satisfy a condition.

```python
numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

# Keep only even numbers
evens = []
for num in numbers:
    if num % 2 == 0:
        evens.append(num)
print(evens)  # [2, 4, 6, 8, 10]

# Better: list comprehension
evens = [num for num in numbers if num % 2 == 0]

# Better: filter() with generator
evens = list(filter(lambda x: x % 2 == 0, numbers))
```

---

### Count Pattern
Count elements that satisfy a condition.

```python
numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

# Count even numbers
count = 0
for num in numbers:
    if num % 2 == 0:
        count += 1
print(count)  # 5

# Better: sum() with generator
count = sum(1 for num in numbers if num % 2 == 0)
```

---

### Nested Iteration
Iterate over nested structures.

```python
matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
]

# Sum all elements
total = 0
for row in matrix:
    for item in row:
        total += item
print(total)  # 45

# Find max in each row
for row in matrix:
    max_in_row = row[0]
    for item in row:
        if item > max_in_row:
            max_in_row = item
    print(f"Max in row: {max_in_row}")
# Max in row: 3
# Max in row: 6
# Max in row: 9

# Better: use built-in max()
for row in matrix:
    print(f"Max in row: {max(row)}")
```

---

## Quick Reference Cheat Sheet

```python
# for loop
for item in iterable:
    pass

# while loop
while condition:
    pass

# range
range(5)        # 0 to 4
range(2, 5)     # 2 to 4
range(0, 10, 2) # 0, 2, 4, 6, 8

# enumerate
for i, item in enumerate(items, start=1):
    pass

# zip
for a, b in zip(list1, list2):
    pass

# loop control
break      # Exit loop
continue   # Skip iteration
pass       # Do nothing

# for-else / while-else
for item in items:
    if condition:
        break
else:
    print("No break occurred")

# Iterator protocol
it = iter(iterable)
next(it)           # Get next item
next(it, default)  # Get next with default

# Custom iterator
class MyIter:
    def __iter__(self): return self
    def __next__(self): return value_or_raise_StopIteration
```

---