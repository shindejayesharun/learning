# Python: Input / Output & Formatting

This document details how Python handles user input, console output, string formatting, and basic file I/O operations.

---

## 1. `print()` FUNCTION

The `print()` function writes output to the console.

### Parameters
While usually called just with arguments to print, it has several optional keyword parameters:
- **`sep`**: The separator between multiple arguments. Defaults to a space `' '`.
- **`end`**: What to print at the very end. Defaults to a newline `'\n'`.
- **`file`**: Where to write the output. Defaults to `sys.stdout` (the console), but can be a file object.
- **`flush`**: Whether to forcibly flush the output buffer (useful for real-time progress bars).

```python
# Default behavior
print("Hello", "World") # Output: Hello World\n

# Changing separator and end
print("Hello", "World", sep="-", end="!!!\n") # Output: Hello-World!!!
```

---

## 2. `input()` FUNCTION

The `input()` function prompts the user for text input via the console.

### Always Returns a String
No matter what the user types (even numbers), `input()` returns a `str`.

```python
age = input("Enter your age: ")
print(type(age)) # <class 'str'>
```

### Type Conversion & Validation Pattern
Because it returns a string, you must explicitly cast (convert) it to other types. A `while` loop is commonly used to validate input.

```python
while True:
    try:
        age_str = input("Enter your age: ")
        age = int(age_str) # Conversion
        if age < 0:
            print("Age cannot be negative.")
            continue
        break # Valid input, exit loop
    except ValueError:
        print("Invalid input. Please enter a number.")
        
print(f"You are {age} years old.")
```

---

## 3. STRING FORMATTING DEEP DIVE

Python has three main ways to format strings.

### 1. f-strings (Python 3.6+)
The most modern, readable, and fastest way to format strings. Add an `f` or `F` before the string quotes.

```python
name = "Jayesh"
age = 30

# Variable interpolation
print(f"My name is {name} and I am {age} years old.")

# Expressions inside braces
print(f"Next year I will be {age + 1}.")

# Debug Mode (=) (Python 3.8+)
# Extremely useful for debugging, prints the variable name and its value
print(f"{age=}") # Output: age=30
```

### 2. `str.format()`
The previous standard (Python 3.0+). Still useful when you want to define a format string once and reuse it later with different variables.

```python
template = "My name is {} and I am {} years old."
print(template.format("Alice", 25))

# Positional and Keyword arguments
print("{1} {0}".format("World", "Hello")) # Output: Hello World
print("My name is {name}".format(name="Bob"))
```

### 3. `%` Formatting (Legacy)
The oldest method, derived from C's `printf`. Avoid for new code, but you will see it in older codebases.
```python
print("My name is %s and I am %d years old." % ("Charlie", 35))
```

### Format Specifiers
Inside f-strings or `str.format()`, you can add a `:` followed by format specifiers.

- **Alignment**: `<` (left), `>` (right), `^` (center)
- **Width**: Number of characters
- **Type**: `d` (int), `f` (float), `e` (scientific), `x` (hex), `b` (binary)
- **Precision**: `.N` (number of decimal places)
- **Thousands Separator**: `,` or `_`

```python
pi = 3.14159265
num = 1000000

# Precision (2 decimal places)
print(f"Pi is approximately {pi:.2f}") # 3.14

# Thousands separator
print(f"One million: {num:,}") # 1,000,000

# Alignment & Width (center aligned in 10 spaces)
print(f"|{'Hi':^10}|") # |    Hi    |

# Binary, Hex, Octal
print(f"10 in binary: {10:b}") # 1010
print(f"255 in hex: {255:x}")  # ff
```

---

## 4. FILE I/O BASICS

### `open()` Function
Used to open files. It returns a file object.
```python
# file = open("filename.txt", "mode")
```

### File Modes
- `'r'`: Read (default). Fails if file doesn't exist.
- `'w'`: Write. Creates new file or **truncates** (overwrites) existing.
- `'a'`: Append. Writes to the end of the file.
- `'x'`: Exclusive create. Fails if file already exists.
- `'b'`: Binary mode (e.g., `'rb'`, `'wb'`). For images/non-text.
- `'+'`: Update mode (read and write, e.g., `'r+'`).

### `with` Statement (Context Manager)
**Always** use the `with` statement to open files. It guarantees the file is automatically closed when the block ends, even if an error occurs.

```python
with open("data.txt", "w") as file:
    file.write("Hello, World!\n")
    # No need to call file.close(), the 'with' block handles it
```

### Reading Files
```python
with open("data.txt", "r") as file:
    # Read entire file into one string
    content = file.read()
    
    # Read one line at a time
    line = file.readline()
    
    # Read all lines into a list of strings
    lines_list = file.readlines()

# Most Pythonic way to read line by line (memory efficient)
with open("data.txt", "r") as file:
    for line in file:
        print(line.strip()) # strip() removes the trailing newline
```

### Writing Files
```python
lines = ["First line\n", "Second line\n"]

with open("data.txt", "w") as file:
    file.write("Header\n")     # Write a single string
    file.writelines(lines)     # Write a list of strings
```

### File Paths
Use the `pathlib` module (modern Python) or `os.path` (older) to construct file paths safely across Windows/Mac/Linux.

```python
from pathlib import Path

# Create path relative to current directory
file_path = Path("my_folder") / "data.txt"

# Check if exists
if file_path.exists():
    print("File exists!")
```

### JSON Reading/Writing
JSON is the standard format for data exchange. Python has a built-in `json` module.

```python
import json

data = {"name": "Jayesh", "skills": ["Python", "AWS"]}

# Write dict to JSON file
with open("user.json", "w") as f:
    json.dump(data, f, indent=4) # indent makes it pretty

# Read JSON file to dict
with open("user.json", "r") as f:
    loaded_data = json.load(f)
    print(loaded_data["skills"]) # ['Python', 'AWS']
```
