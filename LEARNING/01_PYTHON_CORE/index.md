

# 📚 PYTHON CORE — Complete Book-Style Master Index

> A comprehensive, restructured, and expanded reference covering Python from foundations to advanced internals and tooling. Organized like a book — Part → Chapter → Section → Topic — with missing topics added for completeness.

---

# 📖 PART I — FOUNDATIONS
*The building blocks: syntax, types, control flow, functions, data structures, and I/O.*

---

## Chapter 1 · Introduction to Python
- 1.1 What is Python?
  - History & Origin (Guido van Rossum, 1991)
  - Philosophy (Zen of Python, PEP 20)
  - Interpreted vs Compiled
  - Bytecode & VM Concept (preview)
  - Python 2 vs Python 3 (EOL)
- 1.2 Python Implementations
  - CPython (reference)
  - PyPy, Jython, IronPython, MicroPython
- 1.3 Installing & Running Python
  - python.org installers
  - pyenv (version manager)
  - REPL & Interactive Shell
  - Running scripts (`python file.py`)
  - `-c`, `-i`, `-m` flags
  - Shebang lines (`#!/usr/bin/env python3`)
- 1.4 Python Enhancement Proposals (PEPs)
  - PEP 8 (Style Guide)
  - PEP 20 (Zen)
  - PEP 484 (Type Hints)
  - How to read PEPs

---

## Chapter 2 · Variables & Primitive Data Types
- 2.1 Variables
  - What is a Variable
  - Naming Conventions (PEP 8)
  - Dynamic Typing
  - Variable Assignment
  - Multiple Assignment (`a, b = 1, 2`)
  - Swap Variables
  - Sequence Unpacking
- 2.2 Numeric Types
  - `int`
    - Definition & Arbitrary Precision
    - Integer Operations
    - Base Conversions (`bin`, `oct`, `hex`, `int(x, base)`)
    - Bit Length & `int.bit_length()`
  - `float`
    - IEEE 754 Double Precision
    - Precision Issues (`0.1 + 0.2`)
    - `math.isclose()`, `math.fsum()`
    - `decimal.Decimal` for Precision
    - `fractions.Fraction` for Rationals
  - `complex`
    - Real & Imaginary Parts
    - Operations & `cmath` module
  - `bool`
    - Subclass of `int` (True=1, False=0)
    - Truthy & Falsy Values
    - `bool()` Constructor
    - Implicit Conversion
- 2.3 Type Checking & Conversion
  - `type()` Function
  - `isinstance()` Function
  - `type()` vs `isinstance()`
  - Implicit Conversion (Coercion)
  - Explicit Conversion (Casting)
  - `int()`, `float()`, `str()`, `bool()`, `complex()`
  - Loss of Precision in Conversion
- 2.4 `None` Type
  - What is `None`
  - `None` vs `0` vs `""` vs `[]` vs `False`
  - Checking for None (`is` vs `==`)

---

## Chapter 3 · Operators & Expressions
- 3.1 Arithmetic Operators (`+`, `-`, `*`, `/`, `//`, `%`, `**`)
  - Operator Precedence & Associativity
  - `/` Always Returns Float
  - Floor Division Behavior with Negatives
  - `divmod()` Function
- 3.2 Comparison Operators (`==`, `!=`, `>`, `<`, `>=`, `<=`)
  - Chained Comparisons (`a < b < c`)
  - Comparing Different Types
  - `__eq__` & `__lt__` Backing
- 3.3 Logical Operators (`and`, `or`, `not`)
  - Short-circuit Evaluation
  - Truth Tables
  - Returning Values (not just bool)
- 3.4 Bitwise Operators (`&`, `|`, `^`, `~`, `<<`, `>>`)
  - Two's Complement
  - Bit Masking Patterns
- 3.5 Assignment Operators (`=`, `+=`, `-=`, `*=`, `/=`, `//=`, `%=`, `**=`, `&=`, `|=`, `^=`, `<<=`, `>>=`)
- 3.6 Identity Operators (`is`, `is not`)
  - `is` vs `==`
  - Memory Identity (`id()`)
  - Object Interning (Small Integers, Strings)
- 3.7 Membership Operators (`in`, `not in`)
  - Works on Iterables
  - Performance: list O(n) vs set O(1)
- 3.8 Walrus Operator (`:=`) — *preview, see Ch. 38*
- 3.9 Expressions vs Statements
  - Expression Evaluation Order
  - Lazy Evaluation
  - Operator Overloading Hook (preview)

---

## Chapter 4 · Control Flow
- 4.1 Conditional Statements
  - `if` Statement
  - `if-else` Statement
  - `if-elif-else` Ladder
  - Nested `if`
  - Ternary / Conditional Expression (`x if cond else y`)
  - `match` Statement — *see Ch. 37*
- 4.2 Indentation
  - Why Indentation Matters in Python
  - PEP 8 Indentation Rules (4 spaces)
  - Common Mistakes (Tabs vs Spaces)
- 4.3 `pass`, `break`, `continue` — *control keywords overview*
- 4.4 `assert` Statement
  - Debugging Aid
  - `AssertionError`
  - When to Use vs Avoid
  - Optimization Flag (`python -O`)

---

## Chapter 5 · Loops & Iteration
- 5.1 `for` Loop
  - Syntax & Iterating Sequences
  - `range(stop)`, `range(start, stop, step)`
  - Memory Efficiency of `range()`
  - Iterating Strings, Lists, Dicts, Files
  - `enumerate()` — start index, unpacking
  - `zip()` — multiple iterables, unequal lengths
  - `itertools.zip_longest()`
  - Nested `for` Loops
- 5.2 `while` Loop
  - Syntax & Condition Check
  - Infinite Loops
  - `while-else`
- 5.3 Loop Control
  - `break` — exit loop, nested behavior
  - `continue` — skip iteration
  - `pass` — placeholder
- 5.4 `for-else` / `while-else`
  - When `else` Executes
  - Use Cases (Search Patterns)
- 5.5 Iterators (Introduction)
  - Iterable vs Iterator
  - `iter()` & `next()`
  - `StopIteration`
  - Iterator Protocol
  - Custom Iterator Class (preview, Ch. 29)
- 5.6 Common Loop Patterns
  - Accumulator, Search, Filter, Count
  - Nested Iteration, Map-Reduce style

---

## Chapter 6 · Functions
- 6.1 Function Definition
  - `def` Keyword
  - Naming Conventions
  - Docstrings (PEP 257)
  - Function Body
  - `return` Statement
  - Implicit Return `None`
- 6.2 Function Calling
  - Positional Arguments
  - Keyword Arguments
  - Mixing Positional & Keyword
  - Order Rules
- 6.3 Parameter Types
  - Positional-Only (`/`)
  - Regular Parameters
  - Keyword-Only (`*`)
  - Default Parameters
    - Mutable Default Pitfall
    - `None` as Default Idiom
  - Variable Positional (`*args`) — tuple packing/unpacking
  - Variable Keyword (`**kwargs`) — dict packing/unpacking
- 6.4 Return Values
  - Single Return
  - Multiple Return (Tuple)
  - Returning Early (Guard Clauses)
  - No Return (None)
- 6.5 Function Objects
  - Functions are First-Class
  - Assign to Variable
  - Store in List/Dict
  - Pass as Argument
  - Return from Function
- 6.6 Scope & LEGB Rule
  - Local, Enclosing, Global, Built-in
  - `global` Keyword
  - `nonlocal` Keyword
- 6.7 Recursion
  - Base Case & Recursive Case
  - Call Stack Visualization
  - `sys.setrecursionlimit()`
  - Tail Recursion (Not Optimized in Python)
- 6.8 Lambda Functions
  - Anonymous Functions
  - Single Expression
  - Use Cases (`sorted(key=)`, `map`, `filter`)
  - When to Avoid
- 6.9 Built-in Functions Overview (Cheat Sheet)
  - `len`, `range`, `print`, `input`, `type`, `isinstance`
  - `abs`, `round`, `min`, `max`, `sum`, `any`, `all`
  - `sorted`, `reversed`, `enumerate`, `zip`
  - `map`, `filter`, `iter`, `next`
  - `id`, `dir`, `vars`, `help`
  - `eval`, `exec` (with caution)
- 6.10 Common Function Patterns
  - Default `None` Argument
  - `*args`/`**kwargs` Forwarding
  - Function Overloading (via `singledispatch`)
  - Callback Functions

---

## Chapter 7 · Strings & Text Processing
> *NEW chapter — was missing.*
- 7.1 String Fundamentals
  - `str` Type
  - Immutable & Sequence Properties
  - Single, Double, Triple Quotes
  - Raw Strings (`r""`)
  - Byte Strings (`b""`) vs Strings
- 7.2 String Operations
  - Concatenation (`+`, `+=`, `join`)
  - Repetition (`*`)
  - Indexing & Slicing (positive, negative, step)
  - Membership (`in`, `not in`)
- 7.3 String Methods
  - Case: `upper`, `lower`, `title`, `capitalize`, `swapcase`, `casefold`
  - Search: `find`, `rfind`, `index`, `rindex`, `count`
  - Test: `startswith`, `endswith`, `isalpha`, `isdigit`, `isalnum`, `isspace`, `isupper`, `islower`
  - Transform: `strip`, `lstrip`, `rstrip`, `replace`, `removeprefix`, `removesuffix`
  - Split & Join: `split`, `rsplit`, `splitlines`, `partition`, `rpartition`, `join`
  - Align: `center`, `ljust`, `rjust`, `zfill`
  - Encode/Decode: `encode`, `decode`
- 7.4 String Formatting (Deep Dive)
  - f-strings (Python 3.6+)
    - Variable Interpolation
    - Expressions & Function Calls
    - Format Specifiers
    - Nested f-strings
    - Debug Mode (`=`)
    - Python 3.12 Improvements (quotes, multiline)
  - `str.format()` — positional, keyword, specifiers
  - `%` Formatting (Legacy)
  - Format Specification Mini-Language
    - Alignment (`<`, `>`, `^`, `=`)
    - Width, Precision, Fill
    - Type codes (`d`, `f`, `e`, `s`, `x`, `o`, `b`, `c`, `%`)
    - Thousands Separator (`,`, `_`)
    - Sign (`+`, `-`, ` `)
  - `string.Template` (substitute, safe_substitute)
- 7.5 Unicode & Encoding
  - ASCII vs Unicode vs UTF-8/16/32
  - `ord()`, `chr()`
  - `codecs` Module
  - Normalization (`unicodedata.normalize`)
  - Common Encoding Pitfalls
- 7.6 Bytes & Bytearray
  - `bytes` (immutable) vs `bytearray` (mutable)
  - `memoryview`
  - `struct` Module (binary packing)
- 7.7 Text Processing Tips
  - String Builder Pattern (avoid `+=` in loops)
  - `io.StringIO` / `io.BytesIO`
  - `textwrap`, `difflib`, `unicodedata`

---

## Chapter 8 · Core Data Structures
> *Expanded — was scattered/missing.*
- 8.1 Lists
  - Creation: literal, `list()`, comprehension
  - Indexing & Slicing (deep)
  - Mutability & Shared References
  - Methods: `append`, `extend`, `insert`, `remove`, `pop`, `clear`, `index`, `count`, `sort`, `reverse`, `copy`
  - `del` statement
  - List vs Tuple Performance
- 8.2 Tuples
  - Immutable Sequences
  - Single-element Tuple Pitfall `(x,)`
  - Packing & Unpacking
  - Named Tuples (`collections.namedtuple`, `typing.NamedTuple`)
  - Tuple Use Cases (Heterogeneous, Hashable, Records)
- 8.3 Sets
  - `set` & `frozenset`
  - Hashability Requirement
  - Operations: union, intersection, difference, symmetric_difference
  - Methods: `add`, `remove`, `discard`, `pop`, `clear`, `update`
  - Set Comprehensions
  - Use Cases (Deduplication, Membership, Math)
- 8.4 Dictionaries
  - Creation: literal, `dict()`, comprehension, `fromkeys()`
  - Access: `[]` vs `get()`
  - Methods: `keys`, `values`, `items`, `update`, `pop`, `popitem`, `setdefault`, `clear`, `copy`
  - Insertion-Ordered (Python 3.7+ guarantee)
  - Iterating Dicts
  - `|` Merge Operator (Python 3.9+)
  - Nested Dictionaries
  - Hashability of Keys
- 8.5 Advanced Slicing & Sequences
  - Slice Object `slice(start, stop, step)`
  - Extended Slicing
  - `__getitem__` with Slices
  - Sequence Protocol (`__len__`, `__getitem__`)
- 8.6 Copying & Aliasing
  - Shallow Copy (`copy.copy`, `list.copy()`, slicing)
  - Deep Copy (`copy.deepcopy`)
  - Aliasing Pitfalls
- 8.7 Sorting
  - `sorted()` vs `list.sort()`
  - `key` Function
  - `reverse` Parameter
  - Stable Sort Guarantee
  - `functools.cmp_to_key()`
  - Sorting Complex Objects (attrs, multiple keys)
- 8.8 Specialized Containers (Preview — Ch. 22)
  - `collections` module overview
  - `array`, `heapq`, `bisect`

---

## Chapter 9 · Comprehensions & Generator Expressions
- 9.1 List Comprehension Basics
  - Syntax: `[expr for item in iterable if cond]`
  - Readability vs `map`/`filter`
  - When to Use
- 9.2 Components
  - Expression, `for` Clause, `if` Filter, Nested `for`, Nested `if`
- 9.3 Common Examples
  - Squares, Filter Even, Flatten 2D, Matrix Transpose, Conditional Transform
- 9.4 Nested Comprehensions
  - 2D List Creation
  - Readability Concerns
- 9.5 Dict Comprehension `{k: v for ...}`
- 9.6 Set Comprehension `{x for ...}`
- 9.7 Generator Expressions
  - Syntax (Parentheses)
  - Lazy Evaluation
  - Memory Efficiency
  - vs List Comprehension
- 9.8 Comprehension vs Loop
  - Performance, Readability, Debugging
- 9.9 Async Comprehensions (preview — Ch. 42)
  - `[x async for x in agen]`

---

## Chapter 10 · Input / Output
- 10.1 `print()` Function
  - Parameters: `sep`, `end`, `file`, `flush`
  - Printing Multiple Values
- 10.2 `input()` Function
  - Always Returns String
  - Type Conversion
  - Prompt Message
  - Input Validation Pattern
- 10.3 File I/O Basics
  - `open()` Function
  - File Modes (`r`, `w`, `a`, `x`, `b`, `+`, `t`)
  - `with` Statement (Context Manager)
  - `read()`, `readline()`, `readlines()`
  - `write()`, `writelines()`
  - Buffering & `flush()`
- 10.4 File Paths
  - `os.path`
  - `pathlib.Path` (modern, preferred)
- 10.5 Working with File Formats (preview — Part VI)
  - CSV (`csv` module)
  - JSON (`json` module)
  - TOML (`tomllib`)
  - Pickle (caveats)
- 10.6 Standard Streams
  - `sys.stdin`, `sys.stdout`, `sys.stderr`
  - Redirecting Output

---

# 📖 PART II — INTERMEDIATE
*OOP, exceptions, modules, files, and key standard libraries.*

---

## Chapter 11 · Object-Oriented Programming Fundamentals
- 11.1 OOP Fundamentals
  - What is OOP
  - Four Pillars (Encapsulation, Abstraction, Inheritance, Polymorphism)
  - When to Use OOP
- 11.2 Class Definition
  - `class` Keyword
  - Class Name Convention (PascalCase)
  - Class Body & Namespace
- 11.3 Objects / Instances
  - Creating Objects
  - `__new__` vs `__init__`
  - Object Identity (`id()`)
- 11.4 Instance Attributes
  - Defined in `__init__`
  - Dynamic Attribute Addition
  - `__dict__`
- 11.5 Class Attributes
  - Defined at Class Level
  - Shared Across Instances
  - `self` vs `ClassName` Access
  - Mutable Class Attribute Pitfall
- 11.6 Methods
  - Instance Methods (`self`)
  - `@staticmethod`
  - `@classmethod` (`cls`)
- 11.7 `__init__` Constructor
  - Purpose, Called Automatically
  - Default `__init__`
- 11.8 Object Lifecycle
  - `__new__` → `__init__` → `__del__`
  - Garbage Collection Overview

---

## Chapter 12 · Inheritance & Polymorphism
- 12.1 Inheritance Fundamentals
  - Parent/Child Relationship
  - IS-A Relationship
  - Code Reuse
- 12.2 Single Inheritance
  - Syntax
  - `super()` Function
  - Method Resolution
- 12.3 Method Overriding
  - Redefining Parent Method
  - Partial Override with `super()`
- 12.4 `super()` Deep Dive
  - What `super()` Returns
  - In `__init__`, Other Methods
  - With Multiple Inheritance (MRO)
- 12.5 Polymorphism
  - Duck Typing in Python
  - Method Overriding
  - Polymorphic Functions & Collections
- 12.6 `isinstance()` and `issubclass()`
  - When to Use vs Avoid
- 12.7 Diamond Problem Preview → *Ch. 24*

---

## Chapter 13 · Encapsulation & Abstraction
- 13.1 Encapsulation
  - Data Hiding
  - Python's Convention-Based Approach
- 13.2 Access Modifiers (Convention)
  - Public (no prefix)
  - Protected (`_single_underscore`) — convention only
  - Private (`__double_underscore`) — name mangling
    - How Mangling Works
    - Accessing Private Members
- 13.3 Properties (`@property`)
  - Getter, Setter (`@x.setter`), Deleter (`@x.deleter`)
  - Computed Attributes
  - Validation
  - Backing Store Pattern
- 13.4 Abstraction
  - Hiding Implementation Details
  - Abstract Classes (preview — Ch. 27)

---

## Chapter 14 · Magic / Dunder Methods
- 14.1 What are Dunder Methods
  - Naming Convention (`__name__`)
  - Called Implicitly
- 14.2 Object Representation
  - `__str__` — user-friendly
  - `__repr__` — developer-friendly (ideally `eval()`-able)
  - `__format__`, `__bytes__`
- 14.3 Comparison Methods
  - `__eq__`, `__ne__`, `__lt__`, `__le__`, `__gt__`, `__ge__`
  - `functools.total_ordering`
- 14.4 Arithmetic Methods
  - `__add__`, `__sub__`, `__mul__`, `__truediv__`, `__floordiv__`, `__mod__`, `__pow__`
  - Reflected (`__radd__`, etc.)
  - In-Place (`__iadd__`, etc.)
- 14.5 Type Conversion
  - `__int__`, `__float__`, `__bool__`, `__complex__`
- 14.6 Container Methods
  - `__len__`, `__getitem__`, `__setitem__`, `__delitem__`
  - `__contains__` (`in`)
  - `__iter__`, `__next__`, `__reversed__`
- 14.7 Callable Objects (`__call__`)
- 14.8 Context Manager (`__enter__`, `__exit__`) — *Ch. 17*
- 14.9 Attribute Access
  - `__getattr__`, `__getattribute__`, `__setattr__`, `__delattr__`, `__dir__`
- 14.10 Other Useful Dunders
  - `__hash__` & Relationship to `__eq__`
  - `__slots__` — Memory Optimization
  - `__class__`, `__doc__`, `__name__`, `__mro__`

---

## Chapter 15 · Decorators
- 15.1 Functions as First-Class Objects (Review)
- 15.2 Higher-Order Functions
- 15.3 Closures (Introduction → Ch. 28 deep dive)
  - Free Variables
  - `__closure__` Attribute
- 15.4 Nested Functions & Scope Access
- 15.5 Decorator Basics
  - What is a Decorator
  - `@decorator_name` Syntax
  - Without `@` Syntax
  - Decorator Takes Function, Returns Wrapper
- 15.6 Building a Decorator Step by Step
  - Wrapper Function
  - Preserving Metadata (`functools.wraps`)
  - Accepting Arguments (`*args, **kwargs`)
- 15.7 Decorators with Arguments
  - Decorator Factory
  - Three Levels of Nesting
- 15.8 Common Built-in Decorators
  - `@staticmethod`, `@classmethod`, `@property`
  - `@functools.lru_cache`, `@functools.wraps`, `@functools.singledispatch`
  - `@contextlib.contextmanager`, `@dataclasses.dataclass`
- 15.9 Practical Examples
  - Timing, Logging, Retry, Memoization, Validation, Rate Limiting, Permission Check
- 15.10 Class as Decorator (`__call__`)
- 15.11 Stacking Decorators
  - Order of Execution (Bottom-Up Application, Top-Down Execution)
- 15.12 Common Mistakes
  - Forgetting `functools.wraps`
  - Not Handling Return Value / Arguments

---

## Chapter 16 · Generators & Iterators (Intermediate)
- 16.1 Iterator Protocol Review
- 16.2 Iterators Deep Dive
  - Iterator vs Iterable
  - `iter()`, `next()`, `StopIteration`
  - Iterator Exhaustion (Single-Use)
- 16.3 Generator Functions
  - `yield` Keyword
  - How `yield` Works (State Suspension & Resume)
  - Generator Object
- 16.4 Generator vs Regular Function
  - `return` vs `yield`
  - Lazy vs Eager Evaluation
  - Memory Efficiency
- 16.5 Generator Expressions (recap — Ch. 9)
- 16.6 Generator Methods
  - `send()`, `throw()`, `close()`
- 16.7 Coroutines Preview (`yield` as Expression, Two-Way Communication)
- 16.8 `yield from`
  - Delegating to Sub-generator
  - Flattening Nested Iterables
- 16.9 Practical Uses
  - Reading Large Files
  - Processing Streams
  - Infinite Sequences
  - Pipeline Processing
  - Chaining Generators (`itertools.chain`)

---

## Chapter 17 · Context Managers
- 17.1 Resource Management Problem
  - Files Not Closed, Locks Not Released, Connections Not Closed
  - `try-finally` Approach
- 17.2 `with` Statement
  - Syntax & How it Works
  - Multiple Context Managers
- 17.3 Context Manager Protocol
  - `__enter__` (Setup, Return Value)
  - `__exit__` (Parameters `exc_type, exc_val, exc_tb`, Return `True` to Suppress)
- 17.4 `contextlib` Module
  - `@contextmanager` Decorator (yield-based)
  - `closing()`, `suppress()`, `redirect_stdout()`, `redirect_stderr()`, `ExitStack`
- 17.5 Practical Examples
  - File Handling, DB Connection, Lock Management, Timer, Temporary Directory, Environment Variable Changes
- 17.6 Async Context Managers (preview — Ch. 42)
  - `async with`, `__aenter__`, `__aexit__`

---

## Chapter 18 · Exception Handling
- 18.1 Exception vs Error
  - `SyntaxError` (compile-time)
  - `Exception` (runtime)
- 18.2 Exception Hierarchy
  - `BaseException` → `Exception` → Built-ins
  - Common Built-ins: `ValueError`, `TypeError`, `KeyError`, `IndexError`, `AttributeError`, `RuntimeError`, `StopIteration`, `FileNotFoundError`, `ImportError`, `ZeroDivisionError`, `OSError`, `LookupError`, `NameError`
- 18.3 `try-except` Block
  - Catching Specific Exception
  - Multiple `except` Blocks
  - Catching Multiple Types (tuple)
  - `Exception as e` Binding
  - Order Matters (Specific First)
- 18.4 `else` Clause (Executes if No Exception)
- 18.5 `finally` Clause (Always Executes — Cleanup)
- 18.6 Raising Exceptions
  - `raise` Keyword
  - With Message
  - Re-raising (`raise` without argument)
  - Exception Chaining (`raise from`)
- 18.7 Custom Exceptions
  - Inheriting from `Exception`
  - Custom Attributes
  - Exception Hierarchy Design
- 18.8 `ExceptionGroup` & `except*` (Python 3.11+) — *preview Ch. 39*
- 18.9 Best Practices
  - Be Specific, Don't Catch Everything
  - Don't Use for Control Flow
  - Log Exceptions, Clean Up Resources, Fail Fast
- 18.10 Common Anti-patterns
  - Bare `except`, Catching and Ignoring, Too Broad Catch
- 18.11 `warnings` Module
  - `warnings.warn()`, Warning Categories, Filters

---

## Chapter 19 · Modules & Packages
- 19.1 Modules
  - Any `.py` File is a Module
  - Module Namespace
- 19.2 Import Statements
  - `import module`
  - `from module import name`
  - `from module import *` (discouraged)
  - `import module as alias`
  - `from module import name as alias`
- 19.3 Module Search Path
  - `sys.path`
  - Current Directory, `PYTHONPATH`, Site-packages
- 19.4 Module Attributes
  - `__name__`, `__file__`, `__doc__`, `__package__`
- 19.5 `if __name__ == "__main__":`
  - Purpose, Script vs Import
- 19.6 Reloading Modules (`importlib.reload()`)
- 19.7 Packages
  - What is a Package
  - `__init__.py` (Regular vs Namespace Packages)
  - Relative Imports (`.` and `..`)
  - Absolute Imports
  - Import Style Guidelines (PEP 8)
- 19.8 `__all__`
  - Purpose, `from module import *` Behavior
- 19.9 Common Built-in Modules Overview
  - `os`, `sys`, `json`, `datetime`, `math`, `random`, `collections`, `itertools`, `functools`, `pathlib`, `re`, `io`, `logging`, `argparse`, `enum`, `typing`

---

## Chapter 20 · Working with Files & Directories
> *NEW chapter — was missing.*
- 20.1 File I/O Recap (from Ch. 10)
- 20.2 `pathlib` — Modern Path Handling
  - `Path` Object, `PurePath` vs `Path`
  - Operators (`/`), Methods (`exists`, `is_file`, `is_dir`, `mkdir`, `rmdir`, `unlink`, `rename`, `glob`, `rglob`, `read_text`, `write_text`, `read_bytes`, `write_bytes`, `open`, `parent`, `name`, `stem`, `suffix`, `cwd`, `home`)
- 20.3 `os` & `os.path` Module
  - Environment variables, `getcwd`, `chdir`, `listdir`, `walk`, `mkdir`, `remove`, `rename`
  - `os.path.join`, `split`, `basename`, `dirname`, `exists`, `isfile`, `isdir`
- 20.4 `shutil` — High-level File Operations
  - `copy`, `copy2`, `copytree`, `rmtree`, `move`, `disk_usage`, `make_archive`, `unpack_archive`
- 20.5 `glob` & `fnmatch` — Pattern Matching
- 20.6 `tempfile` — Temporary Files & Directories
- 20.7 File Metadata & Permissions
  - `os.stat`, `os.chmod`, `os.chown`
- 20.8 Watching Files (preview — `watchdog`)

---

## Chapter 21 · Regular Expressions
> *NEW chapter — was missing.*
- 21.1 What are Regular Expressions
- 21.2 `re` Module API
  - `re.match`, `re.search`, `re.fullmatch`, `re.findall`, `re.finditer`, `re.sub`, `re.subn`, `re.split`, `re.compile`
- 21.3 Pattern Syntax
  - Literals, Metacharacters (`.`, `^`, `$`, `*`, `+`, `?`, `{m,n}`)
  - Character Classes (`[abc]`, `[^abc]`, `\d`, `\w`, `\s`, `\D`, `\W`, `\S`)
  - Anchors (`\b`, `\B`)
  - Groups & Capturing (`(...)`, `(?:...)`, `(?P<name>...)`)
  - Alternation (`|`)
  - Lookahead / Lookbehind (`(?=...)`, `(?!...)`, `(?<=...)`, `(?<!...)`)
- 21.4 Flags
  - `re.IGNORECASE`, `re.MULTILINE`, `re.DOTALL`, `re.VERBOSE`, `re.ASCII`
- 21.5 Match Objects
  - `.group()`, `.groups()`, `.groupdict()`, `.start()`, `.end()`, `.span()`
- 21.6 Greedy vs Non-Greedy (`*?`, `+?`)
- 21.7 Performance Considerations
  - Pre-compiling, Catastrophic Backtracking
- 21.8 When NOT to Use Regex (use string methods)

---

## Chapter 22 · Date & Time
> *NEW chapter — was missing.*
- 22.1 Concepts
  - UTC, Time Zones, DST, Unix Epoch
- 22.2 `time` Module
  - `time.time()`, `time.perf_counter()`, `time.monotonic()`, `time.sleep()`, `time.localtime()`, `time.gmtime()`, `time.strftime()`, `time.strptime()`
- 22.3 `datetime` Module
  - `date`, `time`, `datetime`, `timedelta`
  - `datetime.now()`, `datetime.utcnow()` (deprecated), `datetime.now(timezone.utc)`
  - Formatting: `strftime`, `strptime`
  - ISO Format (`isoformat`, `fromisoformat`)
- 22.4 Time Zones
  - `datetime.timezone`
  - `zoneinfo` Module (Python 3.9+)
  - `pytz` (third-party, legacy)
- 22.5 `calendar` Module
- 22.6 Third-Party Libraries
  - `dateutil` (relativedelta, parser)
  - `arrow`, `pendulum`
- 22.7 Common Patterns
  - Time Differences, Adding/Subtracting Time, Business Days

---

## Chapter 23 · `collections` Module
> *NEW chapter — was missing.*
- 23.1 `namedtuple` — Lightweight Immutable Records
- 23.2 `deque` — Double-Ended Queue
  - O(1) append/pop from both ends
  - `maxlen` for Sliding Window
- 23.3 `ChainMap` — Multiple Dicts as One
- 23.4 `Counter` — Counting Hashable Items
  - `most_common()`, Arithmetic on Counters
- 23.5 `OrderedDict` (Legacy, mostly replaced by dict ordering)
- 23.6 `defaultdict` — Auto-Initializing Dict
- 23.7 `UserDict`, `UserList`, `UserString` — Easier Subclassing

---

## Chapter 24 · Other Essential Standard Libraries
> *NEW chapter — was missing.*
- 24.1 `math` & `cmath`
  - Constants, Functions, `isclose`, `fsum`, `gcd`, `lcm`, `isqrt`
- 24.2 `statistics`
  - `mean`, `median`, `mode`, `stdev`, `variance`
- 24.3 `random`
  - `random()`, `randint`, `choice`, `choices`, `shuffle`, `sample`, `seed`
  - `secrets` for Cryptographic Randomness
- 24.4 `fractions` — Rational Numbers
- 24.5 `decimal` — Arbitrary Precision Decimal
- 24.6 `array` — Typed Arrays (compact storage)
- 24.7 `heapq` — Min-Heap Operations
- 24.8 `bisect` — Binary Search / Sorted Insertion
- 24.9 `enum` — Enumerations
  - `Enum`, `IntEnum`, `Flag`, `IntFlag`, `auto()`
- 24.10 `copy` — `copy` & `deepcopy` (recap from Ch. 8)
- 24.11 `weakref` — Weak References
- 24.12 `pprint` & `textwrap` & `difflib`
- 24.13 `argparse` — Command-Line Argument Parsing
- 24.14 `logging` (introduction, deep dive in Part VI)

---

# 📖 PART III — ADVANCED
*Metaprogramming, internals, performance, advanced OOP & FP.*

---

## Chapter 25 · Advanced OOP — Multiple Inheritance & MRO
- 25.1 Multiple Inheritance Syntax — `class C(A, B)`
- 25.2 Diamond Problem Visualized
- 25.3 Method Resolution Order (MRO)
  - Why MRO Matters
  - C3 Linearization Algorithm
  - MRO Rules
- 25.4 Viewing MRO — `ClassName.__mro__`, `ClassName.mro()`
- 25.5 `super()` with Multiple Inheritance
  - Cooperative Multiple Inheritance
  - Calling `super()` in All Classes
- 25.6 Diamond Problem Solution
- 25.7 Mixin Classes
  - Naming Convention (`XxxMixin`)
  - Single Responsibility, No Own State
  - Mixin Composition
- 25.8 Practical Patterns
  - Logging Mixin, Serialization Mixin, Validation Mixin, Comparison Mixin
- 25.9 When to Avoid Multiple Inheritance
  - Composition Over Inheritance

---

## Chapter 26 · Metaclasses
- 26.1 Class Creation Process
  - `type()` as Class Creator
  - Classes are Objects
  - `type(name, bases, dict)`
- 26.2 What is a Metaclass
  - Class of a Class
  - `type` is Default Metaclass
- 26.3 Defining Metaclass
  - Inheriting from `type`
  - `__new__`, `__init__`, `__prepare__`, `__call__`
- 26.4 Using Metaclass
  - `metaclass=` Keyword Argument
  - Metaclass Inheritance
  - Metaclass Conflict Resolution
- 26.5 Use Cases
  - Singleton Pattern
  - Automatic Property Generation
  - Interface Enforcement, Validation
  - Register Subclasses
  - ORM Field Definition
- 26.6 Metaclass vs Class Decorator
  - When to Use Which
- 26.7 Practical Considerations
  - Complexity, Debugging, When to Avoid

---

## Chapter 27 · Descriptors
- 27.1 What is a Descriptor
  - Protocol-based Attribute Access Control
  - Foundation for `@property`
- 27.2 Descriptor Protocol
  - `__get__(self, obj, objtype)`
  - `__set__(self, obj, value)`
  - `__delete__(self, obj)`
- 27.3 Types of Descriptors
  - Data Descriptor (has `__set__` or `__delete__`)
  - Non-Data Descriptor (only `__get__`)
  - Priority Difference
- 27.4 Descriptor Usage
  - Managed Attributes, Validation, Lazy Computation, Computed Properties
- 27.5 `@property` as Descriptor
- 27.6 Practical Examples
  - Type-Checked, Range-Checked, Lazy Loading, Cached Property
- 27.7 `__set_name__` (Python 3.6+)
- 27.8 `functools.cached_property`

---

## Chapter 28 · Abstract Base Classes
- 28.1 What is ABC
  - Abstract Methods, Cannot Instantiate, Enforce Interface
- 28.2 `abc` Module
  - `ABC` Class
  - `@abstractmethod`
  - `@abstractclassmethod`, `@abstractstaticmethod` (deprecated forms)
- 28.3 Defining ABC
  - Inheriting from `ABC`, Abstract Method Declaration, Concrete Methods
- 28.4 Subclassing ABC
  - Must Implement All Abstract Methods
- 28.5 Checking ABC
  - `isinstance()`, `issubclass()`, `register()` for Virtual Subclass
- 28.6 ABC vs Interface
  - Python Doesn't Have Interfaces
  - ABC vs Protocol (typing) — *see Ch. 31*
- 28.7 ABC vs Mixin
- 28.8 Practical Examples
  - Plugin System, Strategy Pattern, Template Method Pattern
- 28.9 `collections.abc` Module
  - `Iterable`, `Sequence`, `Mapping`, `Callable`, etc.

---

## Chapter 29 · Closures Deep Dive
- 29.1 What is Closure
  - Nested Function Remembering Scope
  - Free Variables
  - Function + Referenced Environment
- 29.2 How Closures Work
  - `__closure__` Attribute, Cell Objects
  - Lifetime of Variables
- 29.3 Closure Use Cases
  - Data Encapsulation, Callbacks with State
  - Factory Functions, Decorators Foundation
  - Delayed Execution
- 29.4 Closure vs Class — When to Use Which
- 29.5 Common Pitfalls
  - Late Binding (Loop Variable Capture)
  - Mutable Default Workaround
  - Variable Shadowing

---

## Chapter 30 · Functional Programming
- 30.1 What is Functional Programming
  - Pure Functions, No Side Effects, Immutability
  - First-Class & Higher-Order Functions
- 30.2 Python's FP Support
  - Not Pure FP, but FP Features Available
- 30.3 Pure Functions — Benefits (Testability, Predictability, Parallelizable)
- 30.4 Immutability
  - Tuples vs Lists, `frozenset` vs `set`
  - Named Tuples, `dataclasses(frozen=True)`
- 30.5 `map()`, `filter()`, `reduce()`
  - `functools.reduce()`
  - vs List Comprehensions
- 30.6 `functools` Module Deep Dive
  - `partial()`, `wraps()`, `lru_cache()`, `cache()`
  - `total_ordering()`, `singledispatch()`, `reduce()`
- 30.7 `operator` Module
  - `itemgetter()`, `attrgetter()`, `methodcaller()`
  - Arithmetic Operators as Functions (`add`, `mul`, etc.)
- 30.8 `itertools` Module Deep Dive
  - Infinite: `count`, `cycle`, `repeat`
  - Finite: `chain`, `islice`, `takewhile`, `dropwhile`, `compress`, `filterfalse`
  - Combinatoric: `combinations`, `permutations`, `product`, `combinations_with_replacement`
  - Grouping: `groupby`, `accumulate`, `starmap`, `zip_longest`
  - `tee`, `pairwise` (3.10+)
- 30.9 When to Use FP in Python (and When Not To)

---

## Chapter 31 · Type Hinting & Protocols
- 31.1 Type Hints Introduction
  - Why Type Hints, Not Enforced at Runtime
  - Tooling Support, PEP 484
- 31.2 Basic Type Annotations
  - Variable, Function Parameter, Return Type
  - `None` Return Type
- 31.3 Type Hinting Built-in Types
  - `int`, `float`, `str`, `bool`
  - `list[T]`, `dict[K, V]`, `set[T]`, `tuple[T, ...]`
  - `Optional[X]`, `Union[X, Y]`, `Literal[...]`
- 31.4 `collections.abc` for Type Hints
  - `Iterable`, `Sequence`, `Mapping`, `MutableMapping`, `Callable`, `Iterator`
- 31.5 Type Aliases
  - `type` Keyword (Python 3.12+, PEP 695)
  - `TypeAlias` (Legacy)
- 31.6 Generic Types
  - `TypeVar`, Generic Class, Generic Function
  - Bound TypeVar, Constrained TypeVar
  - Variance (Covariance, Contravariance, Invariance)
- 31.7 Protocols (Structural Subtyping)
  - What is Protocol
  - vs ABC (Nominal Subtyping)
  - `@runtime_checkable`
  - When to Use Protocol vs ABC
- 31.8 Advanced Type Hints
  - `Any`, `NoReturn`, `Never` (3.11+), `Self` (3.11+)
  - `TypeGuard`, `TypeIs` (3.13+)
  - `ParamSpec`, `Concatenate`, `Unpack`, `TypeVarTuple`
- 31.9 `typing` Module Reference
- 31.10 Function Overloading (`@overload`)

---

## Chapter 32 · Memory Management & Garbage Collection
- 32.1 Memory Allocation
  - Stack vs Heap Memory
  - `PyObject` Structure
  - Reference Counting
- 32.2 Memory Pool (`pymalloc`)
  - Small Object Allocation, Arena, Blocks
- 32.3 Memory Optimization
  - `__slots__`, `__weakref__`
  - Interning (Small Integers, Strings)
  - Tuple vs List Memory
- 32.4 Reference Counting
  - `sys.getrefcount()`, Increment/Decrement
  - Immediate Deallocation
- 32.5 Circular References
- 32.6 Garbage Collector
  - `gc` Module, Generational GC (Gen 0, 1, 2)
  - Thresholds, `gc.collect()`, `gc.get_objects()`, `gc.get_referrers()`
- 32.7 Weak References
  - `weakref.ref()`, `WeakValueDictionary`, `WeakKeyDictionary`, `finalize()`
  - Use Cases (Cache, Observer)
- 32.8 Memory Leaks
  - Common Causes (Globals, Closures, Circular Refs)
  - Debugging Tools: `tracemalloc`, `objgraph`, `memray`

---

## Chapter 33 · CPython Internals
- 33.1 CPython Overview
  - Reference Implementation, Written in C
  - Other Implementations (PyPy, Jython, Cython)
- 33.2 Compilation Process
  - Source → AST → Bytecode → Machine Code
  - Python is Both Compiled AND Interpreted
- 33.3 Object Model
  - Everything is an Object
  - `PyObject` Header (`ob_refcnt`, `ob_type`)
  - Type Object, Object Layout
- 33.4 Type vs Instance
  - `type()` vs `isinstance()`
  - Class is Type Object, Object is Instance
- 33.5 Attribute Access Internals
  - `__dict__`, `__slots__`, Descriptor Protocol
  - MRO for Method Lookup
- 33.6 Method Resolution Priority
  - Data Descriptor → Instance Dict → Non-Data Descriptor

---

## Chapter 34 · Bytecode & Disassembly
- 34.1 `dis` Module
  - `dis.dis()`, `dis.disassemble()`
  - Bytecode Instructions
- 34.2 Common Bytecodes
  - `LOAD_CONST`, `LOAD_NAME`, `STORE_NAME`
  - `LOAD_FAST`, `STORE_FAST`
  - `LOAD_ATTR`, `STORE_ATTR`
  - `CALL_FUNCTION`, `BINARY_ADD`, `BINARY_MULTIPLY`
  - `COMPARE_OP`, `POP_JUMP_IF_FALSE`, `JUMP_FORWARD`, `RETURN_VALUE`
- 34.3 Reading Bytecode
  - Stack Effect, Argument Interpretation
- 34.4 Python 3.11+ Adaptations
  - Specializing Adaptive Interpreter
  - Inline Caches, Faster Calls
- 34.5 Python 3.12+ Changes
  - Faster CPython Project

---

## Chapter 35 · Performance & Profiling
- 35.1 Time Profiling
  - `time.perf_counter()`, `timeit` Module
  - Context Manager Timer
- 35.2 Profiling Tools
  - `cProfile`, `pstats`, `profile` Module
  - `line_profiler`, `memory_profiler`
  - `py-spy`, `scalene`
- 35.3 Profiling Workflow
  - Measure → Find Bottleneck → Optimize → Measure Again
- 35.4 Common Optimizations
  - Algorithm Change, Data Structure Choice
  - Caching/Memoization
  - Built-in Functions, Local Variable Access
  - String Joining, List Comprehension vs Loop
  - Generator vs List
  - `__slots__`, `intern()`
- 35.5 Going Faster
  - Cython, Numba, PyPy
  - C Extensions, ctypes, cffi
- 35.6 Big-O & Python Data Structure Costs (Cheat Sheet)

---

# 📖 PART IV — MODERN PYTHON
*Python 3.10+ features: modern type hints, dataclasses, pattern matching.*

---

## Chapter 36 · Modern Type Hints (3.10 → 3.13)
- 36.1 Python 3.10 Changes
  - Union Syntax (`X | Y`)
  - `TypeAlias` Syntax, `ParamSpec`
- 36.2 Python 3.11 Changes
  - `Self` Type, `Never` Type, `ExceptionGroup` Type
  - `tomllib`, `tomli` migration
- 36.3 Python 3.12 Changes (PEP 695)
  - `type` Statement
  - Type Parameter Syntax: `def func[T](x: T) -> T`, `class MyClass[T]:`
- 36.4 Python 3.13 Changes
  - `TypeIs`, Default Type Parameters
- 36.5 Modern Type Hint Style — Old vs New Syntax, Migration Guide

---

## Chapter 37 · Dataclasses
- 37.1 What is `dataclass`
  - `@dataclass` Decorator
  - Auto-generates `__init__`, `__repr__`, `__eq__`
  - Reduces Boilerplate
- 37.2 Basic Usage
  - Defining Fields, Type Annotations Required
  - Default Values, Field Order (Defaults Last)
- 37.3 `field()` Function
  - `default_factory`, `init`, `repr`, `compare`, `hash`, `metadata`
- 37.4 Generated Methods
  - `__init__`, `__repr__`, `__eq__`
  - `__lt__`, `__le__` (with `order=True`)
  - `__hash__` (with `frozen=True` or `unsafe_hash=True`)
- 37.5 `frozen` Parameter
- 37.6 `slots` Parameter (Python 3.10+)
- 37.7 `kw_only` Parameter (Python 3.10+)
- 37.8 `match_args` Parameter (Python 3.10+)
- 37.9 Inheritance with Dataclasses
- 37.10 `dataclass` vs `namedtuple`
- 37.11 `dataclass` vs Pydantic
- 37.12 Practical Patterns
  - Configuration Objects, DTOs, Immutable Value Objects
  - Nested Dataclasses, `asdict()`, `astuple()`

---

## Chapter 38 · Pattern Matching (`match` Statement)
- 38.1 `match` Statement Basics (Python 3.10+)
  - Syntax, vs `if-elif-else`
- 38.2 Literal Patterns & Multiple Values (`|`)
- 38.3 Capture Patterns & Wildcard (`_`)
- 38.4 Sequence Patterns
  - List/Tuple Matching, Length Matching, Unpacking, `*rest`
- 38.5 Mapping Patterns
  - Dict Matching, Partial Matching, `**rest`
- 38.6 Class Patterns
  - Positional, Keyword, Nested Patterns
- 38.7 As Patterns (`pattern as name`)
- 38.8 Guard Clauses (`if` After Pattern)
- 38.9 Structural Pattern Matching Concepts
- 38.10 Custom Pattern Matching (`__match_args__`, `__class_getitem__`)
- 38.11 Practical Examples
  - AST Processing, Command Parsing, Data Validation, State Machines, Protocol Handling
- 38.12 Common Mistakes
  - Non-exhaustive Matches, Variable Shadowing

---

## Chapter 39 · Walrus Operator (`:=`)
- 39.1 Assignment Expression — Syntax
- 39.2 Use Cases
  - `while` Loop Condition
  - `if` Condition with Assignment
  - List Comprehension with Computation
  - Filter with Assignment
  - Multiple Walrus in One Expression
- 39.3 When to Use — Reduces Duplication, Improves Readability
- 39.4 When to Avoid — Over-complex Expressions, Simple Cases

---

## Chapter 40 · Python 3.12 & 3.13 New Features
- 40.1 Python 3.12 Highlights
  - `type` Statement, Type Parameter Syntax (PEP 695)
  - Improved Error Messages
  - Buffered Protocol
  - f-string Improvements (PEP 701)
  - Per-Interpreter GIL (Preview)
- 40.2 Python 3.13 Highlights
  - `TypeIs` (PEP 742)
  - Default Type Parameters (PEP 696)
  - Free-Threaded Mode (No-GIL, PEP 703 — Preview)
  - Improved REPL (multiline edit, colors)
  - JIT (experimental)
  - Deprecations & Removals

---

# 📖 PART V — CONCURRENCY & PARALLELISM
*Threading, multiprocessing, asyncio, and how to choose.*

---

## Chapter 41 · Concurrency Concepts
- 41.1 Concurrency vs Parallelism
- 41.2 I/O-Bound vs CPU-Bound
- 41.3 Synchronous vs Asynchronous
- 41.4 Threads, Processes, Coroutines — Mental Model
- 41.5 The GIL (Brief Overview → Ch. 44 Deep Dive)

---

## Chapter 42 · Threading
- 42.1 Thread Creation & Management
  - `threading` Module
  - `threading.Thread(target=)` vs Subclassing
  - `start()`, `join()`, Daemon Threads
  - `ident`, `name`, `active_count()`, Main Thread
- 42.2 Thread Synchronization
  - Why Synchronization Needed, Race Conditions, Critical Section
- 42.3 Locks, RLocks, Semaphores
  - `Lock` — `acquire()`, `release()`, `with`, deadlock risk
  - `RLock` — Reentrant Lock
  - `Semaphore` — Bounded vs Unbounded, Connection Pool
- 42.4 Events, Conditions, Barriers
  - `Event` — `set()`, `wait()`
  - `Condition` — `notify()`, `notify_all()`, Producer-Consumer
  - `Barrier` — Wait for N Threads
- 42.5 `ThreadPoolExecutor`
  - `concurrent.futures.ThreadPoolExecutor`
  - `submit()` vs `map()` vs `as_completed()`
  - `Future` Object (`result()`, `done()`, `cancel()`, `add_done_callback()`)
  - `max_workers`, Shutdown, Context Manager
- 42.6 Common Pitfalls — GIL, Deadlocks, Race Conditions

---

## Chapter 43 · Multiprocessing
- 43.1 Process Creation
  - `multiprocessing` Module
  - `Process(target=)` vs Subclassing
  - `start()`, `join()`, Daemon Processes
  - `pid`, `name`, Process vs Thread
- 43.2 Inter-Process Communication (IPC)
  - `Pipe()` — duplex, `send()`, `recv()`
  - `Queue()` — thread-safe, `put()`, `get()`
  - `JoinableQueue` — `task_done()`, `join()`
- 43.3 Process Pool
  - `multiprocessing.Pool`
  - `apply()`, `apply_async()`, `map()`, `map_async()`, `imap()`, `imap_unordered()`
- 43.4 Shared Memory
  - `Value()`, `Array()`, `RawValue()`, `RawArray()`
  - `Manager()` — `dict()`, `list()`, `Namespace()`, Proxy Objects
- 43.5 Process Synchronization — Same API as Threading
- 43.6 Start Methods (`fork`, `spawn`, `forkserver`)

---

## Chapter 44 · Asyncio
- 44.1 Async/Await Fundamentals
  - What is Async Programming
  - Event Loop, Coroutines
  - `async def`, `await`, `asyncio.run()`
  - Coroutine Object vs Running Coroutine
- 44.2 Event Loop Internals
  - What Event Loop Does, Scheduling Tasks, I/O Multiplexing
  - `get_event_loop()`, `new_event_loop()`, `set_event_loop()`
- 44.3 Async Generators
  - `async def` with `yield`, `async for`, `anext()`, `athrow()`, `aclose()`
- 44.4 Async Comprehensions (`[x async for x in ...]`)
- 44.5 Async Context Managers
  - `async with`, `__aenter__`/`__aexit__`, `@asynccontextmanager`
- 44.6 `TaskGroup` (Python 3.11+)
  - Structured Concurrency, Automatic Exception Handling, vs `gather()`
- 44.7 `asyncio.Queue` — Producer-Consumer, Priority, LIFO
- 44.8 `asyncio.Semaphore`, `asyncio.Lock`, Limiting Concurrency
- 44.9 Real-World Patterns
  - Concurrent HTTP Requests (`aiohttp`, `httpx`)
  - Batch Processing, Timeouts, Cancellation, Retry Logic, Rate Limiting
- 44.10 Async Subprocess (`asyncio.create_subprocess_exec`)

---

## Chapter 45 · Choosing the Right Concurrency Model
- 45.1 Decision Flowchart
  - I/O Bound → Threading or Asyncio
  - CPU Bound → Multiprocessing
  - Mixed → Hybrid
- 45.2 GIL Deep Dive
  - What is GIL Exactly, History, How It Works
  - Impact on Different Operations
  - Releasing GIL (C Extensions, I/O)
  - Future of GIL (PEP 703, Free-Threaded Mode)
- 45.3 Performance Benchmarks
  - Thread vs Process vs Asyncio
  - I/O Bound, CPU Bound, Memory Usage, Startup Overhead

---

# 📖 PART VI — STANDARD LIBRARY & ECOSYSTEM
*Deep-dive into essential standard library modules and ecosystem tools.*

---

## Chapter 46 · Built-in Functions Reference
> *NEW — consolidated.*
- 46.1 Type & Identity: `type`, `isinstance`, `issubclass`, `id`, `callable`
- 46.2 Attributes & Inspection: `dir`, `vars`, `getattr`, `setattr`, `hasattr`, `delattr`, `help`
- 46.3 Iteration: `iter`, `next`, `enumerate`, `zip`, `map`, `filter`, `reversed`, `sorted`
- 46.4 Math: `abs`, `round`, `min`, `max`, `sum`, `pow`, `divmod`
- 46.5 Logic: `all`, `any`, `bool`
- 46.6 Sequences & Collections: `len`, `range`, `list`, `tuple`, `set`, `frozenset`, `dict`, `frozenset`
- 46.7 Numeric Conversion: `int`, `float`, `complex`, `bin`, `oct`, `hex`, `ord`, `chr`
- 46.8 I/O: `print`, `input`, `open`, `format`, `repr`, `str`, `ascii`
- 46.9 Code Execution: `eval`, `exec`, `compile`
- 46.10 Object Creation: `object`, `super`, `classmethod`, `staticmethod`, `property`
- 46.11 Misc: `globals`, `locals`, `hash`, `slice`, `memoryview`, `__import__`

---

## Chapter 47 · Data Serialization & File Formats
> *NEW chapter — was missing.*
- 47.1 JSON (`json` module)
  - `dump`, `dumps`, `load`, `loads`
  - Custom Encoders/Decoders
  - `json.JSONEncoder`, `default` parameter
- 47.2 CSV (`csv` module)
  - `reader`, `writer`, `DictReader`, `DictWriter`
  - `csv.QUOTE_*` constants
- 47.3 TOML (`tomllib` Python 3.11+, `tomli`/`tomli_w`)
- 47.4 INI / Config (`configparser`)
- 47.5 XML (`xml.etree.ElementTree`, `lxml`)
- 47.6 YAML (`PyYAML` — third-party)
- 47.7 Pickle (caveats — security)
  - `pickle.dump`, `pickle.load`, `__getstate__`/`__setstate__`
- 47.8 `shelve` — Persistent Dict-Like Storage
- 47.9 `sqlite3` — Built-in Relational DB
  - Connection, Cursor, Parameterized Queries, Row Factory

---

## Chapter 48 · Logging & Warnings
> *NEW chapter — was missing.*
- 48.1 Why Logging (vs `print`)
- 48.2 `logging` Module
  - Log Levels (DEBUG, INFO, WARNING, ERROR, CRITICAL)
  - `basicConfig()`, Loggers, Handlers, Formatters, Filters
  - `getLogger()`, Hierarchy
  - `StreamHandler`, `FileHandler`, `RotatingFileHandler`, `TimedRotatingFileHandler`
  - DictConfig, FileConfig
- 48.3 Structured Logging
  - `json` logs, `structlog` (third-party)
- 48.4 `warnings` Module — Recap
- 48.5 Best Practices
  - Don't Log Sensitive Data, Use `__name__` as Logger
  - Lazy Logging (`logger.info("x=%s", x)`)

---

## Chapter 49 · Testing
> *NEW chapter — was missing.*
- 49.1 Why Testing
- 49.2 `unittest` Module (Built-in)
  - `TestCase`, `setUp`/`tearDown`, `setUpClass`/`tearDownClass`
  - Assertions, `assertRaises`, `skipTest`
  - Test Discovery
- 49.3 `pytest` (Third-Party, De Facto Standard)
  - Plain `assert` Statements, Fixtures, Parameterization
  - `conftest.py`, Plugins, Coverage (`pytest-cov`)
- 49.4 `doctest` — Tests in Docstrings
- 49.5 Mocking & Patching
  - `unittest.mock` — `Mock`, `MagicMock`, `patch`, `side_effect`, `return_value`
  - `AsyncMock`
- 49.6 Property-Based Testing (`hypothesis`)
- 49.7 Test Types — Unit, Integration, Functional, E2E
- 49.8 TDD (Test-Driven Development) Overview
- 49.9 Coverage (`coverage.py`)

---

## Chapter 50 · Debugging
> *NEW chapter — was missing.*
- 50.1 Debugging Techniques Overview
  - Print Debugging, Logging, Interactive Debugging
- 50.2 `pdb` — Python Debugger
  - Running: `python -m pdb file.py`, `breakpoint()` (3.7+)
  - Commands: `n`, `s`, `c`, `b`, `p`, `pp`, `l`, `w`, `q`, `a`, `r`, `until`, `j`
  - Post-Mortem Debugging (`pdb.pm()`)
- 50.3 `ipdb`, `pudb` — Enhanced Debuggers
- 50.4 IDE Debuggers (VS Code, PyCharm)
- 50.5 Common Bugs & How to Find Them
  - `NameError`, `AttributeError`, `TypeError`, `IndexError`, `KeyError`
  - Off-by-one, Mutable Default, Late Binding, Circular References
- 50.6 `traceback` Module — Programmatic Stack Traces
- 50.7 Profiling-Guided Debugging (recap from Ch. 35)

---

## Chapter 51 · Documentation
> *NEW chapter — was missing.*
- 51.1 Docstrings (PEP 257)
  - One-line, Multi-line, Module, Class, Function
  - Styles: Sphinx (reST), Google, NumPy
- 51.2 `help()` & `pydoc`
- 51.3 Type Hints as Documentation
- 51.4 Documentation Generators
  - Sphinx (with autodoc)
  - MkDocs (with mkdocstrings)
  - pdoc
- 51.5 README, CHANGELOG, CONTRIBUTING
- 51.6 `doctest` — Executable Documentation
- 51.7 API Documentation Best Practices

---

# 📖 PART VII — TOOLING & PACKAGING
*Modern Python toolchain: environments, linters, type checkers, packaging.*

---

## Chapter 52 · Virtual Environments
- 52.1 Why Virtual Environments
  - Dependency Isolation, Project-specific Packages, Reproducibility
- 52.2 `venv` Module
  - `python -m venv`, `activate`/`deactivate`, Structure
- 52.3 `virtualenv` (Third-party) — vs `venv`, When to Use
- 52.4 Managing Multiple Envs
  - `pyenv-virtualenv`, `conda`, `uv venv`
- 52.5 Environment Variables
  - `.env` files, `python-dotenv`
  - `os.environ`, `os.getenv`

---

## Chapter 53 · Package Management — pip, Poetry, uv
- 53.1 `pip`
  - `install`, `uninstall`, `freeze`, `list`, `show`
  - `install -r requirements.txt`, `install -e .`
  - `pip cache`, `pip config`
  - `requirements.txt` Format
- 53.2 Poetry
  - Installation, `init`, `add`, `remove`, `install`, `run`, `build`, `publish`
  - `pyproject.toml`, `poetry.lock`
  - Virtual Env Management
- 53.3 uv (Astral)
  - Why uv (Fast, Rust-based)
  - `uv pip`, `uv venv`, `uv tool`, `uv run`, `uv lock`
  - vs pip, vs poetry
- 53.4 Other Tools: pip-tools, hatch, pdm, conda

---

## Chapter 54 · `pyproject.toml`
- 54.1 PEP 518 & PEP 621
- 54.2 Sections
  - `[project]` (metadata, dependencies, optional-dependencies)
  - `[build-system]`
  - `[tool.pytest.ini_options]`
  - `[tool.ruff]`
  - `[tool.mypy]`
  - `[tool.coverage]`
  - `[tool.black]`, `[tool.isort]`
- 54.3 Migration from `setup.py` / `setup.cfg`
- 54.4 Example Configurations

---

## Chapter 55 · Linting & Formatting
- 55.1 Ruff
  - Rust-based, Replaces Flake8 + isort + Black (optional)
  - Very Fast
  - Installation, Configuration (`pyproject.toml`)
  - Linting: `ruff check`, Rules, Select/Ignore, Per-file Ignores
  - Formatting: `ruff format`
  - Integration: Pre-commit, VS Code, CI/CD
- 55.2 Black (Opinionated Formatter)
  - Configuration, When to Use vs Ruff
- 55.3 isort (Import Sorting)
  - Configuration, When to Use vs Ruff
- 55.4 Flake8 (Legacy, replaced by Ruff for most)
- 55.5 pylint (Deeper Static Analysis)

---

## Chapter 56 · Type Checking
- 56.1 Why Static Type Checking
- 56.2 MyPy
  - Installation, Running: `mypy file.py`, `mypy directory/`
  - Configuration (`pyproject.toml`)
  - `strict` Mode, Disallow Untyped, Warn Return Any
  - Common Config Options
  - Ignoring Errors: `# type: ignore`, `@no_type_check`
  - Integration: VS Code, Pre-commit, CI/CD
- 56.3 Pyright / Pylance (Faster, used by VS Code)
- 56.4 Pytype (Google, inferred types)
- 56.5 Comparing Type Checkers

---

## Chapter 57 · Pre-commit Hooks
- 57.1 What is Pre-commit — Runs Checks Before Commit
- 57.2 Installation — `pre-commit install`
- 57.3 `.pre-commit-config.yaml`
  - `repos`, `hooks`, `args`, `stages`
- 57.4 Common Hooks
  - ruff, mypy, trailing-whitespace, end-of-file-fixer
  - check-yaml, check-json, detect-private-key
- 57.5 Custom Hooks
- 57.6 Bypassing (`git commit --no-verify`)

---

## Chapter 58 · Packaging & Distribution
- 58.1 Package Structure
  - `src/` Layout (recommended) vs Flat Layout
- 58.2 Building Packages
  - `build` Module: `python -m build`
- 58.3 Distribution Formats
  - Source Distribution (`sdist`)
  - Wheel (`.whl`) — Built Distribution
- 58.4 Publishing
  - PyPI, TestPyPI, `twine`, `poetry publish`, `uv publish`
  - Trusted Publishers (OIDC)
- 58.5 Build Systems (`pyproject.toml`)
  - setuptools, hatchling, flit-core, poetry-core
- 58.6 Versioning (SemVer, Calendar Versioning)
- 58.7 CLI Tools via `pipx` / `uv tool`
- 58.8 Docker for Python Apps (overview)

---

# 📖 APPENDICES

---

## Appendix A · PEP Quick Reference
- PEP 0 — Index of PEPs
- PEP 8 — Style Guide
- PEP 20 — Zen of Python
- PEP 257 — Docstrings
- PEP 484 — Type Hints
- PEP 518 — Build System (`pyproject.toml`)
- PEP 621 — Project Metadata
- PEP 695 — Type Parameter Syntax
- PEP 703 — Free-Threaded CPython (No GIL)
- PEP 742 — `TypeIs`

## Appendix B · Python Version Feature Matrix
| Version | Release | Key Features |
|--------|---------|--------------|
| 3.9 | 2020 | Dict union `|`, `removeprefix/removesuffix`, `typing.Annotated` |
| 3.10 | 2021 | `match` statement, `X \| Y` types, parenthesized context managers |
| 3.11 | 2022 | Faster CPython, `ExceptionGroup`, `Self`, `tomllib`, `TaskGroup` |
| 3.12 | 2023 | PEP 695 types, f-string improvements, per-interpreter GIL (preview) |
| 3.13 | 2024 | Free-threaded mode (preview), JIT (experimental), `TypeIs`, improved REPL |

## Appendix C · Big-O Cheat Sheet for Python Data Structures
| Operation | list | dict | set | tuple |
|-----------|------|------|-----|-------|
| Index access | O(1) | — | — | O(1) |
| Lookup (`in`) | O(n) | O(1) | O(1) | O(n) |
| Insert (end) | O(1) amortized | O(1) | O(1) | — |
| Insert (front) | O(n) | — | — | — |
| Delete | O(n) | O(1) | O(1) | — |

## Appendix D · Glossary of Python Terms
- Iterable, Iterator, Generator, Coroutine, Decorator, Descriptor, Metaclass, Closure, Dunder, MRO, GIL, ABC, Protocol, Mixin, Walrus, Dataclass, Context Manager, etc.

## Appendix E · Recommended Reading & Resources
- Official Docs: `docs.python.org`
- PEPs: `peps.python.org`
- Books: *Fluent Python*, *Effective Python*, *Python Tricks*, *High Performance Python*
- Real Python, Talk Python To Me podcast, Python Bytes
- Awesome Python: `awesome-python.com`

## Appendix F · Cheat Sheets
- F.1 String Methods
- F.2 List/Dict/Set Methods
- F.3 `re` Patterns
- F.4 `datetime` Format Codes
- F.5 `functools` & `itertools` Recipes
- F.6 Type Hint Cheat Sheet
- F.7 F-string Format Specifiers
- F.8 Common Dunder Methods

---

## 📌 Summary of Major Improvements vs Original

| Area | Original | Restructured |
|------|----------|--------------|
| **Organization** | 7 sections | 7 Parts → 58 Chapters → Sections/Topics |
| **Book-style** | Flat lists | Hierarchical TOC with chapter numbers |
| **Strings** | ❌ Missing | ✅ Full Chapter 7 |
| **Data Structures deep dive** | Scattered | ✅ Chapter 8 |
| **Collections module** | ❌ Missing | ✅ Chapter 23 |
| **Files/Pathlib/shutil** | ❌ Missing | ✅ Chapter 20 |
| **Regex** | ❌ Missing | ✅ Chapter 21 |
| **Date/Time** | ❌ Missing | ✅ Chapter 22 |
| **Standard libs (math/random/enum/etc.)** | ❌ Missing | ✅ Chapter 24 |
| **Serialization (JSON/CSV/TOML/Pickle)** | ❌ Missing | ✅ Chapter 47 |
| **Logging** | ❌ Missing | ✅ Chapter 48 |
| **Testing** | ❌ Missing | ✅ Chapter 49 |
| **Debugging** | ❌ Missing | ✅ Chapter 50 |
| **Documentation** | ❌ Missing | ✅ Chapter 51 |
| **Built-in Functions** | Scattered | ✅ Chapter 46 |
| **Appendices** | ❌ None | ✅ 6 Appendices (PEPs, versions, Big-O, glossary, resources, cheatsheets) |
| **Concurrency** | Good | Enhanced with Concepts chapter & GIL deep dive |

This restructuring turns the original into a **complete, book-grade Python Core curriculum** suitable for a textbook, self-study guide, or course syllabus.