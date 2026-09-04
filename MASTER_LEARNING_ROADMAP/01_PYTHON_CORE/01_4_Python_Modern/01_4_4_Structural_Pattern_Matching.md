**Structural Pattern Matching (SPM)** was introduced in Python 3.10 (via PEP 634). It is often compared to the `switch` or `match` statements found in other languages (like C, Java, or Rust), but it is significantly more powerful. 

Instead of just matching simple values, SPM allows you to match the **shape, structure, and content** of complex data types (like dictionaries, lists, tuples, and custom objects) and bind parts of that data to variables.

Here is a detailed breakdown of how it works.

---

### 1. Basic Syntax: `match` and `case`

The basic structure consists of a `match` statement followed by a subject, and one or more `case` blocks.

```python
def http_status(status):
    match status:
        case 200:
            return "OK"
        case 404:
            return "Not Found"
        case 500:
            return "Internal Server Error"
        case _:  # The wildcard
            return "Unknown Status"
```
* **No `break` needed:** Unlike C/C++, Python does not "fall through" to the next case. Once a match is found, the block executes, and the `match` statement ends.
* **The `_` (Wildcard):** The underscore matches *anything*. It acts as a default/catch-all case. It does not bind the matched value to a variable.

---

### 2. Literal Patterns & The `|` (OR) Operator

You can match multiple values in a single case using the bitwise OR operator (`|`).

```python
def handle_command(command):
    match command:
        case "quit" | "exit":
            print("Closing the app...")
        case "restart" | "reboot":
            print("Restarting...")
        case _:
            print("Unknown command")
```

---

### 3. Variable Binding (Capture Patterns)

This is where SPM becomes powerful. If you put a variable name in a `case` pattern, it will match *anything*, and it will bind the matched value to that variable.

```python
def process_point(point):
    # point is expected to be a tuple (x, y)
    match point:
        case (0, 0):
            print("Origin")
        case (0, y):
            # x is 0, y is captured
            print(f"On the Y axis at {y}")
        case (x, 0):
            # y is 0, x is captured
            print(f"On the X axis at {x}")
        case (x, y):
            # Both are captured
            print(f"Point at ({x}, {y})")
```
*Warning:* Because lowercase names are treated as variables, `case "OK":` matches a literal string, but `case OK:` captures any value and assigns it to a variable named `OK`.

---

### 4. Dotted Names (Constants and Enums)

Because of the rule above, how do you match against a constant or an Enum? You use **dotted names**. If a name contains a dot (`.`), Python treats it as a literal value to compare against, not a variable to capture.

```python
from enum import Enum

class Color(Enum):
    RED = 1
    GREEN = 2
    BLUE = 3

def handle_color(color):
    match color:
        case Color.RED:
            print("Stop")
        case Color.GREEN:
            print("Go")
        case _:
            print("Unknown")
```
Similarly, if you have a constant `MAX_RETRIES = 5`, you must match it as `case MAX_RETRIES:` (if it's a global/module variable) or `case MyConstants.MAX_RETRIES:`. But wait—if `MAX_RETRIES` is a global variable, `case MAX_RETRIES:` will actually capture the value into a variable named `MAX_RETRIES`. To force Python to evaluate a bare name as a constant, you must use a dot, or ensure it's capitalized (Python's SPM treats capitalized bare names like `MyEnum.RED` as values if they are looked up... wait, no).
*Correction/Clarification:* Python ONLY treats dotted names (e.g., `Enum.VALUE` or `module.CONSTANT`) as literals. Bare names (e.g., `CONSTANT`) are ALWAYS treated as capture variables, regardless of case.

---

### 5. Sequence Patterns (Lists and Tuples)

You can match against sequences (lists or tuples). You can also use `*` to capture the "rest" of a sequence.

```python
def parse_command(cmd_list):
    match cmd_list:
        case ["quit"]:
            print("Exiting")
        case ["go", direction]:
            print(f"Going {direction}")
        case ["drop", *items]:
            # *items captures any number of remaining elements
            print(f"Dropping: {', '.join(items)}")
        case [first, second, *rest]:
            print(f"First: {first}, Second: {second}, Rest: {rest}")
```
**Important Note:** Strings are iterable, but SPM does *not* treat them as sequences for pattern matching. `case "hello":` matches the literal string, not a list of characters.

---

### 6. Mapping Patterns (Dictionaries)

You can match dictionaries based on their keys. Mapping patterns only check the keys you specify; extra keys in the dictionary are ignored.

```python
def handle_response(response):
    match response:
        case {"status": 200, "data": data}:
            print(f"Success! Data: {data}")
        case {"status": 404}:
            print("Not found")
        case {"status": code, "error": err}:
            print(f"Error {code}: {err}")
        case {"type": "image", **rest}:
            # **rest captures all other key-value pairs
            print(f"Image with extra metadata: {rest}")
```

---

### 7. Class Patterns

You can match specific object types and destructure their attributes directly in the `case` statement.

#### A. Matching by Type
```python
def process_data(data):
    match data:
        case int():
            print(f"It's an integer: {data}")
        case str():
            print(f"It's a string: {data}")
        case list():
            print(f"It's a list: {data}")
```

#### B. Matching by Attributes
You can match specific attributes of an object. This uses keyword arguments syntax.
```python
class Point:
    def __init__(self, x, y):
        self.x = x
        self.y = y

def locate(point):
    match point:
        case Point(x=0, y=0):
            print("Origin")
        case Point(x=0, y=y):
            print(f"Y-axis at {y}")
        case Point(x=x, y=0):
            print(f"X-axis at {x}")
        case Point(x=x, y=y):
            print(f"Somewhere at ({x}, {y})")
```

#### C. Positional Class Matching (`__match_args__`)
To match class attributes positionally (e.g., `Point(0, y)` instead of `Point(x=0, y=y)`), you need to define `__match_args__` in your class.
```python
class Point:
    __match_args__ = ("x", "y") # Tells Python which attributes match which positions
    
    def __init__(self, x, y):
        self.x = x
        self.y = y

def locate(point):
    match point:
        case Point(0, 0):
            print("Origin")
        case Point(0, y):
            print(f"Y-axis at {y}")
        case Point(x, y):
            print(f"Point at ({x}, {y})")
```

---

### 8. Guards (`if` inside `case`)

You can add an `if` statement (a guard) to a `case`. The pattern must match first, and then the guard must evaluate to `True` for the block to execute.

```python
def categorize_age(age):
    match age:
        case age if age < 13:
            print("Child")
        case age if age < 20:
            print("Teenager")
        case age if age < 65:
            print("Adult")
        case _:
            print("Senior")
```

---

### 9. The `as` Keyword (Subpatterns)

Sometimes you want to match a complex structure, but you also want to capture the entire matched structure as a single variable. You use `as` for this.

```python
def analyze(data):
    match data:
        case [1, 2, *rest] as full_list:
            # Matches a list starting with 1, 2
            # full_list captures the ENTIRE list [1, 2, ...]
            # rest captures everything after 1, 2
            print(f"Matched list: {full_list}")
            print(f"Rest: {rest}")

analyze([1, 2, 3, 4]) 
# Output:
# Matched list: [1, 2, 3, 4]
# Rest: [3, 4]
```

---

### Summary of Best Practices and Gotchas

1.  **Always include a wildcard `_`:** If you don't, and no case matches, the code silently does nothing (like an `if/elif` with no `else`). Use `case _:` to catch unexpected states or explicitly ignore them.
2.  **Bare names = Variables:** `case x:` captures a value. `case "x":` matches a literal string. `case Color.RED:` matches an Enum value.
3.  **Immutability:** Matching on tuples works exactly like lists, but SPM respects immutability.
4.  **Performance:** SPM is highly optimized in CPython. For large chains of literal comparisons, it can be faster than `if/elif/else` chains.
5.  **Destructuring vs If/Else:** SPM is best used when you receive complex, nested data (like JSON from an API) and need to extract specific fields based on the data's shape. Replacing massive blocks of `if isinstance(data, dict) and "type" in data and data["type"] == "error"` with `case {"type": "error", "message": msg}` drastically improves readability.