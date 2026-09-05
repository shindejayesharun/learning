# 00_4_2: Encapsulation in Python

---

## 1. What is Encapsulation?

**Encapsulation** is the OOP principle of bundling attributes (data) and methods (behavior) into a single unit (a class) while restricting direct external access to internal state representation.

### Primary Goals:
1. **Data Protection**: Prevent external code from directly modifying critical variables into invalid states.
2. **Implementation Hiding**: Allow internal data structures to change without breaking external consumers.
3. **Controlled Access**: Expose controlled interfaces (properties/methods) with built-in validation logic.

---

## 2. Python's Philosophy: "We Are All Consenting Adults Here"

In languages like Java or C++, keywords like `private` and `protected` enforce hard compiler locks preventing outside access.

In Python:
* **There are no strict access modifiers.**
* Accessibility is governed by **naming conventions** and mutual trust among developers.
* Python trusts developers to respect naming conventions while providing mechanism mechanisms like **Name Mangling** to prevent accidental overrides.

---

## 3. Access Conventions in Python

Python defines three tiers of attribute visibility based on naming:

| Access Type | Syntax Example | Meaning & Scope | Enforced By |
| :--- | :--- | :--- | :--- |
| **Public** | `self.name` | Accessible from anywhere (inside & outside class). | Public Access |
| **Protected** | `self._balance` | **Convention**: Internal use only. Should not be accessed directly outside the class or subclasses. | Developer Honor System |
| **Private** | `self.__ssn` | **Name Mangling**: Python transforms `__ssn` to `_ClassName__ssn` to prevent access/accidental subclass overrides. | Name Mangling |

```python
class Account:
    def __init__(self, owner: str, balance: float, ssn: str):
        self.owner = owner          # Public attribute
        self._balance = balance      # Protected attribute (convention)
        self.__ssn = ssn            # Private attribute (Name Mangled)

acc = Account("Alice", 1000.0, "123-45-6789")

# 1. Public Access
print(acc.owner)  # Output: Alice

# 2. Protected Access (Works, but breaks convention!)
print(acc._balance) # Output: 1000.0 (Warning: Bad practice!)

# 3. Private Access (Direct access raises AttributeError)
# print(acc.__ssn)  # ❌ AttributeError: 'Account' object has no attribute '__ssn'

# Accessing Private attribute via Name Mangling (Under the Hood)
print(acc._Account__ssn)  # Output: 123-45-6789
```

---

## 4. The Pythonic Way: `@property` Decorator

In Java, encapsulation is typically achieved using explicit methods:
```java
// Java style (Verbose)
account.setBalance(500);
System.out.println(account.getBalance());
```

In Python, writing explicit getters/setters like `get_balance()` and `set_balance()` is considered **unpythonic**. Instead, Python provides the `@property` decorator to make method calls look and feel like natural attribute access while running validation logic behind the scenes.

### 4.1 Structure of `@property`

An encapsulated attribute managed by `@property` consists of three parts:
1. **Getter** (`@property`): Executed when reading the attribute.
2. **Setter** (`@<attribute>.setter`): Executed when writing/assigning to the attribute.
3. **Deleter** (`@<attribute>.deleter`): Executed when deleting the attribute using `del`.

```python
class BankAccount:
    def __init__(self, owner: str, initial_balance: float):
        self.owner = owner
        self._balance = initial_balance  # Encapsulated state variable

    # 1. GETTER
    @property
    def balance(self) -> float:
        """The balance property getter."""
        print("[Getter called]: Fetching balance...")
        return self._balance

    # 2. SETTER
    @balance.setter
    def balance(self, amount: float) -> None:
        """The balance property setter with validation."""
        print(f"[Setter called]: Attempting to set balance to {amount}...")
        if amount < 0:
            raise ValueError("Invalid operation: Balance cannot be negative!")
        self._balance = amount

    # 3. DELETER
    @balance.deleter
    def balance(self) -> None:
        """The balance property deleter."""
        print("[Deleter called]: Resetting/Deleting balance...")
        del self._balance


# Demonstration:
acc = BankAccount("Bob", 500.0)

# Reading balance (Invokes Getter)
print(acc.balance)

# Setting valid balance (Invokes Setter)
acc.balance = 750.0

# Setting invalid balance (Raises ValueError)
try:
    acc.balance = -100.0
except ValueError as e:
    print(f"Error caught: {e}")

# Deleting attribute (Invokes Deleter)
del acc.balance
```

**Output:**
```text
[Getter called]: Fetching balance...
500.0
[Setter called]: Attempting to set balance to 750.0...
[Getter called]: Fetching balance...
750.0
[Setter called]: Attempting to set balance to -100.0...
Error caught: Invalid operation: Balance cannot be negative!
[Deleter called]: Resetting/Deleting balance...
```

---

## 5. Read-Only Properties

To create a **read-only property**, simply define the `@property` getter without providing a corresponding `@<attribute>.setter`.

```python
class Circle:
    def __init__(self, radius: float):
        self._radius = radius

    @property
    def radius(self) -> float:
        return self._radius

    @property
    def area(self) -> float:
        """Computed read-only property."""
        import math
        return math.pi * (self._radius ** 2)

c = Circle(5.0)
print(f"Radius: {c.radius}")
print(f"Area: {c.area:.2f}")

# Attempting to assign to a read-only property:
# c.area = 100.0  # ❌ AttributeError: can't set attribute 'area'
```

---

## 6. Summary Checklist

- [x] Encapsulation restricts direct state access to preserve system invariants.
- [x] Python relies on naming conventions: `_protected` (honor system) and `__private` (name mangling).
- [x] Avoid Java-style `get_x()` and `set_x()` methods in Python.
- [x] Use `@property` for getters, `@prop.setter` for setters, and `@prop.deleter` for deleters.
- [x] Omit the setter to make an attribute read-only.
