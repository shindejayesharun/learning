# 🐍 The Ultimate Deep Dive: Python Input & Output (I/O)

I/O is how Python interacts with the outside world—the terminal, files, and network streams. This guide exhaustively covers console I/O, string formatting, and file handling.

---

## 🔹 1. THE `print()` FUNCTION

The `print()` function is the primary way to output data to the standard output stream (`sys.stdout`).

### 📌 Parameters
`print(*objects, sep=' ', end='\n', file=sys.stdout, flush=False)`

- **`sep` (Separator):** String inserted between multiple objects. Default is a space.
  ```python
  print("2023", "10", "25", sep="-")  # 2023-10-25
  print("alice", "bob", "charlie", sep=" | ")  # alice | bob | charlie
  ```
- **`end` (Ending character):** String appended after the last object. Default is a newline `\n`.
  ```python
  # Building a loading bar effect
  for i in range(3):
      print("Loading...", end="\r") # \r returns cursor to start of line
  ```
- **`file` (Output stream):** Where to print. Must be an object with a `write(string)` method. Default is `sys.stdout`. You can use `sys.stderr` for errors, or a file object.
  ```python
  import sys
  print("This is an error!", file=sys.stderr)
  ```
- **`flush` (Force flush):** Whether to forcibly flush the stream buffer. Default is `False`. 
  *Under the hood:* Output is often buffered (stored in memory) and written in chunks for efficiency. `flush=True` forces it to write immediately. Crucial for real-time terminal animations or logging crashes.
  ```python
  import time
  for i in range(5):
      print(".", end="", flush=True)
      time.sleep(0.5)
  ```

### 📌 Printing Multiple Values
You can pass multiple arguments, and Python will convert them to strings and join them with `sep`.
```python
name = "Alice"
age = 30
print("Name:", name, "Age:", age)  # Name: Alice Age: 30
```

---

## 🔹 2. THE `input()` FUNCTION

The `input()` function reads a line from standard input (`sys.stdin`).

### 📌 Always Returns String
**Critical rule:** No matter what the user types, `input()` *always* returns a string (`str`). Even if they type `123`, it is the string `"123"`.

### 📌 Type Conversion
To do math with input, you must explicitly cast it.
```python
age_str = input("Enter age: ")  # User types 30
age = int(age_str)              # Converts to integer 30

# Common one-liner (risky if user enters text)
price = float(input("Enter price: "))
```

### 📌 Prompt Message
The first argument to `input()` is printed to the console *without* a newline. It acts as a prompt.
```python
name = input("Username: ")
```

### 📌 Input Validation Pattern
Because `int()` or `float()` will crash (`ValueError`) if the user types letters, you must validate input using a `while` loop and `try...except`.

```python
while True:
    try:
        age = int(input("Enter your age: "))
        if age < 0:
            print("Age cannot be negative.")
            continue
        break  # Valid input, exit loop
    except ValueError:
        print("Invalid input. Please enter a whole number.")

print(f"You are {age} years old.")
```

---

## 🔹 3. STRING FORMATTING DEEP DIVE

Formatting controls how strings, numbers, and dates are presented.

### 📌 The Format Specification Mini-Language
Python uses a standard syntax for formatting numbers inside strings. The format spec follows this pattern:
`[[fill]align][sign][#][0][width][grouping_option][.precision][type]`

**Format Specifiers Breakdown:**
- **Alignment:** `<` (left), `>` (right), `^` (center), `=` (padding after sign).
- **Width:** Minimum number of characters.
- **Precision:** `.N` (N digits after decimal for floats, or max length for strings).
- **Type:** `d` (int), `f` (float), `e` (scientific), `s` (string), `x`/`X` (hex), `o` (octal), `b` (binary), `%` (percentage).
- **Thousands Separator:** `,` or `_`.
- **Sign:** `+` (always show sign), `-` (only negative, default), ` ` (space for positive, minus for negative).

#### 1. f-strings (Python 3.6+)
The gold standard. Fast, readable, evaluated at runtime.
Prefix the string with `f` or `F` and put variables in `{}`.

```python
name = "Alice"
balance = 12345.6789
qty = 5

# Variable Interpolation
print(f"Hello, {name}")

# Expressions (Math, function calls)
print(f"Total: ${qty * 10.5:.2f}")

# Formatting Specifiers (after the colon :)
print(f"Balance: ${balance:,.2f}")  # Balance: $12,345.68
print(f"Hex: {255:#x}")             # Hex: 0xff
print(f"Binary: {5:08b}")           # Binary: 00000101

# Alignment
print(f"{name:>20}")   #               Alice (Right align, width 20)
print(f"{name:^20}")   #        Alice        (Center align)
print(f"{name:_<20}")  # Alice_______________ (Left align with fill char '_')

# Sign
print(f"{5:+}")  # +5
print(f"{-5:+}") # -5

# Debug Mode (Python 3.8+) - The '=' specifier
# Automatically prints the variable name and value
x = 10
y = 20
print(f"{x=}, {y=}")       # x=10, y=20
print(f"{x + y = }")       # x + y = 30
```

#### 2. `str.format()` Method
The older (but still valid) method used in Python 3.0-3.5. Uses `{}` placeholders.

```python
# Positional Arguments
"Hello, {} and {}".format("Alice", "Bob")  # Hello, Alice and Bob

# Indexing
"{1} comes before {0}".format("Bob", "Alice") # Alice comes before Bob

# Keyword Arguments
"{name} is {age}".format(name="Alice", age=30)

# Format Specifiers (same mini-language)
"{:.2f}".format(3.14159)          # 3.14
"{:,}".format(1000000)            # 1,000,000
```

#### 3. `%` Formatting (Legacy / C-style)
Found in old codebases. Not recommended for new code due to readability and type-safety issues (e.g., passing an int to `%s` works, but passing a string to `%d` crashes).

```python
name = "Alice"
age = 30
print("Name: %s, Age: %d" % (name, age))
# %s = string, %d = int, %f = float, %x = hex
```

---

## 🔹 4. FILE I/O BASICS

File I/O allows Python to persist data to a hard drive.

### 📌 The `open()` Function
`open(filepath, mode)` returns a file object.

### 📌 File Modes
| Mode | Name | Description | If file exists | If file doesn't exist |
|------|------|-------------|----------------|-----------------------|
| `r` | Read | Default. Read text. | Reads from start | Raises `FileNotFoundError` |
| `w` | Write | Overwrite text. | Truncates (erases) to 0 bytes | Creates new file |
| `a` | Append | Add text to end. | Appends to end | Creates new file |
| `x` | Exclusive| Create new text file. | Raises `FileExistsError` | Creates new file |
| `b` | Binary | Append to mode (e.g., `rb`, `wb`). Raw bytes, no newline translation. | - | - |
| `+` | Update | Read AND Write (e.g., `r+`, `w+`). | - | - |

### 📌 The `with` Statement (Context Manager)
**Always use `with` for files.** It guarantees the file is closed automatically, even if an exception occurs.

```python
# BAD: Manual close (what if an error happens before close()?)
f = open("data.txt", "r")
content = f.read()
f.close()

# GOOD: Context manager
with open("data.txt", "r") as f:
    content = f.read()
# File is automatically closed when the 'with' block ends
```

### 📌 Reading Methods
```python
with open("data.txt", "r") as f:
    # 1. read(): Reads entire file into one string. RAM heavy for big files.
    # text = f.read() 
    
    # 2. readline(): Reads one line at a time (keeps the \n character)
    # line1 = f.readline()
    
    # 3. readlines(): Reads entire file into a list of strings.
    # lines = f.readlines() 
    
    # 4. BEST PRACTICE: Iterate over the file object directly (Memory efficient)
    for line in f:
        print(line.strip()) # strip() removes the trailing \n
```

### 📌 Writing Methods
```python
with open("output.txt", "w") as f:
    # write(): Writes a string. Does NOT add newlines.
    f.write("Line 1\n")
    f.write("Line 2\n")
    
    # writelines(): Writes an iterable of strings. Does NOT add newlines.
    lines = ["Line 3\n", "Line 4\n"]
    f.writelines(lines)
```

### 📌 File Paths
Handling paths robustly across operating systems (Windows uses `\`, Mac/Linux uses `/`).

**1. `os.path` (Traditional)**
```python
import os
# Joins paths using the correct OS separator
file_path = os.path.join("folder", "subfolder", "data.txt") 
# folder/subfolder/data.txt (on Mac/Linux)
# folder\subfolder\data.txt (on Windows)

# Check if exists
if os.path.exists(file_path):
    print("Found!")
```

**2. `pathlib` (Modern, Object-Oriented - Python 3.4+)**
The modern, preferred way. Uses the `/` operator to join paths!
```python
from pathlib import Path

# Define current directory / folder / file
file_path = Path("folder") / "subfolder" / "data.txt"

if file_path.exists():
    # Can open directly from Path object
    with file_path.open("r") as f:
        print(f.read())
        
# Easy manipulation
print(file_path.name)      # data.txt
print(file_path.suffix)    # .txt
print(file_path.parent)    # folder/subfolder
```

---

## 🔹 5. CSV READING / WRITING

While you *can* parse CSV by splitting commas, you shouldn't (it breaks on fields containing commas, like `"Smith, John"`). Python has a built-in `csv` module.

### 📌 Reading CSV
```python
import csv

with open("data.csv", "r", newline="") as f:
    # 1. Basic Reader (returns lists)
    reader = csv.reader(f)
    header = next(reader) # Pulls the first row
    for row in reader:
        print(row[0], row[1]) # row is a list ['val1', 'val2']
        
    # 2. DictReader (Better: returns dictionaries)
    # Uses first row as keys
    f.seek(0) # Rewind file for demo
    dict_reader = csv.DictReader(f)
    for row in dict_reader:
        print(row["Name"], row["Age"]) # Access by column name
```

### 📌 Writing CSV
```python
import csv

headers = ["Name", "Age", "City"]
rows = [
    ["Alice", 30, "NYC"],
    ["Bob", 25, "LA"]
]

with open("output.csv", "w", newline="") as f:
    # 1. Basic Writer
    writer = csv.writer(f)
    writer.writerow(headers) # Write header
    writer.writerows(rows)   # Write multiple rows
    
    # 2. DictWriter
    f.seek(0)
    dict_writer = csv.DictWriter(f, fieldnames=headers)
    dict_writer.writeheader()
    dict_writer.writerow({"Name": "Charlie", "Age": 40, "City": "Chicago"})
```
*Note: Always use `newline=""` when opening CSV files in Python 3 to prevent double-spaced rows on Windows.*

---

## 🔹 6. JSON READING / WRITING

JSON (JavaScript Object Notation) is the universal standard for web APIs and config files. Python's `json` module translates between JSON strings/files and Python dictionaries/lists.

### 📌 JSON to Python Type Mapping
| JSON | Python |
|------|--------|
| Object `{}` | `dict` |
| Array `[]` | `list` |
| String `""` | `str` |
| Number | `int` / `float` |
| Boolean `true`/`false` | `True` / `False` |
| Null `null` | `None` |

### 📌 Reading JSON (`load` vs `loads`)
- `load()`: Reads from a file object.
- `loads()`: Reads from a string ("s" stands for string).

```python
import json

# From a file
with open("data.json", "r") as f:
    data = json.load(f) # Returns a Python dict/list
    print(data["key"])

# From a string
json_string = '{"name": "Alice", "age": 30}'
data = json.loads(json_string)
print(data["name"])
```

### 📌 Writing JSON (`dump` vs `dumps`)
- `dump()`: Writes to a file object.
- `dumps()`: Writes to a string.

```python
import json

data = {
    "name": "Alice",
    "age": 30,
    "active": True,
    "scores": [95, 87, 91]
}

# To a file
with open("output.json", "w") as f:
    # indent=4 makes it human-readable (pretty print)
    # sort_keys=True sorts the dictionary keys alphabetically
    json.dump(data, f, indent=4, sort_keys=True)

# To a string
json_string = json.dumps(data)
print(json_string)
```

**Handling non-serializable objects:**
JSON cannot handle Python sets, datetimes, or custom classes by default.
```python
import json
from datetime import datetime

data = {"time": datetime.now()}
# json.dump(data, f) # TypeError: Object of type datetime is not JSON serializable

# Workaround: Use the default parameter with a function
def convert(o):
    if isinstance(o, datetime):
        return o.isoformat()
    raise TypeError("Not serializable")

json.dumps(data, default=convert)
```