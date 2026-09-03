Introduced in Python 3.10 (PEP 634), the **`match` statement** and **Pattern Matching** is one of the most significant syntactical additions to Python in a decade. 

While it is often compared to the `switch` statement found in C, Java, or JavaScript, Python's implementation is vastly more powerful. It is designed not just to match values, but to match the **structure** of data, destructure it (extract parts of it), and bind those parts to variables.

Here is a detailed breakdown of pattern matching in Python, from basic value matching to advanced structural destructuring.

---

### 1. The Basics: Value Matching

At its simplest, it behaves like a `switch` statement. It evaluates a subject (the variable after `match`) and compares it against patterns (after `case`).

```python
def handle_http_status(status):
    match status:
        case 200:
            print("OK")
        case 404:
            print("Not Found")
        case 500:
            print("Server Error")
        case _:  # The Wildcard (default case)
            print("Unknown status")
```
**Crucial Detail:** Unlike C/Java, there is no **fall-through**. If a `case` matches, Python executes its block and exits the `match` statement entirely. You do not need `break` statements.

The `_` is a wildcard that matches absolutely anything. It is conventionally used as the final "catch-all" case.

---

### 2. The Literal vs. Variable Trap (Crucial Detail)

The most common pitfall for beginners is understanding that `case` patterns are **not variable assignments**. 

*   **Uppercase/Enums:** Python treats names starting with an Uppercase letter (or Enums) as "Literals" (values to compare against).
*   **Lowercase:** Python treats names starting with a lowercase letter as "Capture Patterns" (variables to bind data into).

```python
RED = "red"
GREEN = "green"

def check_color(color):
    match color:
        case RED:    # WARNING! Python thinks 'RED' is a variable to capture!
            print("Matched RED variable")
        case "red":  # Literal string match
            print("Matched literal red")
        case c:      # Capture pattern: binds 'color' to 'c' and ALWAYS matches
            print(f"Captured color: {c}")

check_color("red") 
# Output: Matched literal red

check_color("blue") 
# Output: Captured color: blue
```
**Rule of Thumb:** If you want to match a specific constant value, use a literal (`"red"`, `200`, `True`) or an Enum. Never use a variable name starting with a lowercase letter in a `case` statement unless you intend to capture the value.

---

### 3. Structural Matching: Destructuring Sequences

This is where `match` becomes powerful. You can match the *shape* of lists or tuples and extract elements simultaneously.

*   `[a, b]` matches a sequence of exactly two items.
*   `[a, *rest]` matches a sequence of at least one item, capturing the first as `a` and the rest as a list called `rest`.

```python
def parse_command(command):
    match command.split():
        case ["quit"]:
            print("Exiting...")
        case ["load", filename]:
            print(f"Loading {filename}")
        case ["save", filename]:
            print(f"Saving {filename}")
        # Matches a command starting with 'drop', followed by anything
        case ["drop", *items]: 
            print(f"Dropping items: {items}")
        case _:
            print("Unknown command")

parse_command("load game.dat")  # Output: Loading game.dat
parse_command("drop sword shield potion") 
# Output: Dropping items: ['sword', 'shield', 'potion']
```
*Note:* Sequence patterns match both lists and tuples, but they **do not match** strings or byte arrays (because strings are conceptually characters, not a sequence of tokens for this purpose).

---

### 4. Structural Matching: Destructuring Dictionaries

You can match dictionaries based on specific keys. **Crucial detail:** Dictionary patterns ignore extra keys. If your pattern matches keys that exist in the dictionary, it succeeds, even if the dictionary has other keys you didn't mention.

```python
def process_event(event):
    match event:
        # Requires 'type' and 'target'
        case {"type": "click", "target": target}:
            print(f"Clicked on {target}")
        
        # Requires 'type', 'x', and 'y'. 'target' is optional and defaults to None
        case {"type": "drag", "x": x, "y": y, "target": target}:
            print(f"Dragged {target} to {x}, {y}")
            
        # Unpacking a dictionary: **rest captures remaining key-value pairs
        case {"type": "keypress", "key": key, **rest}:
            print(f"Pressed {key}. Extra data: {rest}")

event = {"type": "click", "target": "button1", "timestamp": 12345}
process_event(event) 
# Output: Clicked on button1 (timestamp is ignored)
```

---

### 5. Matching Custom Classes (Class Patterns)

You can match objects and extract their attributes directly in the `case` statement. This is heavily used in modern Python for parsing ASTs (Abstract Syntax Trees) or dataclasses.

#### A. Positional Attributes (Requires `__match_args__`)
For standard classes, you can use positional matching if the class defines `__match_args__` (Dataclasses and NamedTuples generate this automatically).

```python
from dataclasses import dataclass

@dataclass
class Point:
    x: int
    y: int

def get_direction(point):
    match point:
        case Point(0, 0):
            print("Origin")
        case Point(0, y):
            print(f"On the Y-axis at {y}")
        case Point(x, 0):
            print(f"On the X-axis at {x}")
        case Point(x, y):
            print(f"Somewhere else at ({x}, {y})")

get_direction(Point(0, 5)) # Output: On the Y-axis at 5
```

#### B. Keyword Attributes
If you don't want to use positional arguments, you can explicitly name the attributes. This works on *any* class with accessible attributes, no `__match_args__` required.

```python
class User:
    def __init__(self, name, is_admin):
        self.name = name
        self.is_admin = is_admin

def check_access(user):
    match user:
        # Matches any User instance where is_admin is True
        case User(is_admin=True, name=name):
            print(f"Welcome Admin {name}")
        case User(name=name):
            print(f"Welcome standard user {name}")

check_access(User("Alice", True)) # Output: Welcome Admin Alice
```

---

### 6. Combining Patterns

You can make patterns much more expressive using `|` (Or) and `if` (Guards).

#### A. OR Patterns (`|`)
Matches if any of the patterns separated by `|` are true. 
*Rule:* All alternatives must bind the same variables.

```python
def is_vowel(char):
    match char:
        case 'a' | 'e' | 'i' | 'o' | 'u':
            return True
        case _:
            return False
```

#### B. Guard Clauses (`if`)
A guard adds a condition to a `case`. The pattern must match *and* the condition must evaluate to True. If the condition fails, Python falls through to the next case.

```python
def classify_point(point):
    match point:
        case Point(x, y) if x == y:
            print("On diagonal line")
        case Point(x, y) if x > 0 and y > 0:
            print("First quadrant")
        case _:
            print("Elsewhere")
```

#### C. AS Patterns (Sub-patterns)
Sometimes you want to match a complex pattern but also bind the whole matched object to a single variable.

```python
match command:
    # Matches a 2-item sequence, but also binds the whole sequence to 'cmd'
    case [action, target] as cmd:
        print(f"Executing {cmd}")
        print(f"Action: {action}, Target: {target}")
```

---

### 7. Exhaustiveness Checking (Python 3.11+)

In Python 3.11, Python introduced `typing.Never` and `assert_never` to help ensure your `match` statements cover every possible case (Exhaustiveness checking).

If you are matching Enums or Literals, a static type checker (like `mypy` or `pyright`) will warn you if you missed a case.

```python
from typing import assert_never
from enum import Enum

class Color(Enum):
    RED = 1
    GREEN = 2
    BLUE = 3

def handle_color(c: Color):
    match c:
        case Color.RED:
            print("Red")
        case Color.GREEN:
            print("Green")
        # If we forget Color.BLUE, mypy will complain!
        case _: # Catch-all
            # If a specific case is missed, execution hits here.
            # assert_never forces a runtime error and a static type error.
            assert_never(c)
```

---

### Summary Cheat Sheet

| Pattern Type | Syntax Example | What it Matches |
| :--- | :--- | :--- |
| **Literal** | `case 200:` | Exact value match. |
| **Capture** | `case my_var:` | Matches anything, binds value to `my_var`. |
| **Wildcard** | `case _:` | Matches anything, binds to nothing. (Default case). |
| **Sequence** | `case [a, b, *rest]:` | Lists/Tuples of specific shapes. |
| **Dict** | `case {"key": val}:` | Dicts containing specific keys (ignores extras). |
| **Class** | `case Point(x=0, y=y):` | Object type and attribute values. |
| **OR** | `case 1 \| 2 \| 3:` | Matches if any pattern is true. |
| **Guard** | `case x if x > 0:` | Pattern + conditional statement. |
| **AS** | `case [a, b] as seq:` | Matches pattern, binds whole object to `seq`. |

**When to use it:** Pattern matching shines when you are parsing complex, nested data structures (like JSON from an API, ASTs, or database records), implementing state machines, or handling command-line arguments. For simple `if/elif` chains of booleans, standard control flow is still preferred.