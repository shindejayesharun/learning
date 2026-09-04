Great. Now that you understand how to create a Class and an Object, let's move to the first major pillar of OOP.

---

### Topic 2: Encapsulation (Data Hiding)

#### 1. What is Encapsulation?
Encapsulation is the practice of **bundling the data (variables)** and **the methods that operate on that data** into a single unit (a Class). Furthermore, it involves restricting direct access to the data by hiding the fields inside the class.

*   **Analogy:** Think of a car. The engine, the wiring, and the transmission are complex and dangerous. The car manufacturer hides all of this inside a metal body. As a driver, you don't interact with the spark plugs directly. Instead, you interact with the **interface** (the steering wheel, the gas pedal, the ignition). The internal state is hidden and protected.

#### 2. Why do we need Encapsulation?
Imagine you are writing a Bank Account system. If you leave the account balance variable open for anyone to modify, a malicious user or a careless programmer could do this:
```java
account.balance = -5000; // This shouldn't be allowed!
```
Encapsulation solves this by:
1.  **Protecting Data:** Preventing unauthorized or accidental modification of an object's state.
2.  **Adding Validation:** Forcing all changes to go through a method where you can write logic to check if the change is valid.
3.  **Flexibility:** You can change the internal logic of the class later without breaking the code that uses the class.

#### 3. How to Implement Encapsulation in Java
There is a standard 3-step process:
1.  Declare class fields/variables as `private`.
2.  Provide `public` methods to read the value (Getters).
3.  Provide `public` methods to update the value (Setters).

#### 4. Code Example: Step-by-Step

Let's model a `BankAccount`.

**Without Encapsulation (Bad Practice):**
```java
public class BankAccount {
    public double balance; // Anyone can access and change this
}

public class Main {
    public static void main(String[] args) {
        BankAccount acc = new BankAccount();
        acc.balance = -1000; // Disaster! Invalid state.
    }
}
```

**With Encapsulation (Good Practice):**
```java
public class BankAccount {
    // 1. Make fields PRIVATE
    private double balance;
    private String accountHolder;

    // Constructor (We will cover constructors in depth later, but we need it to set the initial state)
    public BankAccount(String accountHolder, double initialBalance) {
        this.accountHolder = accountHolder;
        // We can use the setter inside the constructor too!
        setBalance(initialBalance); 
    }

    // 2. GETTER: Allows reading the balance safely
    public double getBalance() {
        return this.balance;
    }

    // 3. SETTER: Allows updating the balance with VALIDATION
    public void setBalance(double newBalance) {
        // Validation logic: Ensure balance cannot go negative
        if (newBalance >= 0) {
            this.balance = newBalance;
        } else {
            System.out.println("Error: Balance cannot be negative!");
        }
    }

    // Often, instead of a direct setter for the whole balance, we provide specific business logic methods:
    public void deposit(double amount) {
        if (amount > 0) {
            this.balance += amount;
            System.out.println("Deposited: " + amount);
        } else {
            System.out.println("Error: Deposit amount must be positive.");
        }
    }

    public void withdraw(double amount) {
        if (amount > 0 && amount <= this.balance) {
            this.balance -= amount;
            System.out.println("Withdrew: " + amount);
        } else {
            System.out.println("Error: Insufficient funds or invalid amount.");
        }
    }
}
```

**Testing our Encapsulated Class:**
```java
public class Main {
    public static void main(String[] args) {
        BankAccount myAccount = new BankAccount("Alice", 1000.0);
        
        // Trying to access balance directly will cause a compile error:
        // myAccount.balance = 5000; // ERROR: balance has private access in BankAccount

        // Reading the balance (Getter)
        System.out.println("Current Balance: " + myAccount.getBalance()); // Output: 1000.0

        // Trying to set a negative balance via Setter (Blocked by our logic!)
        myAccount.setBalance(-500); // Output: Error: Balance cannot be negative!
        
        // Using safe methods to modify state
        myAccount.deposit(500);
        System.out.println("Current Balance: " + myAccount.getBalance()); // Output: 1500.0
        
        myAccount.withdraw(2000); // Output: Error: Insufficient funds or invalid amount.
    }
}
```

#### 5. A Note on Access Modifiers
Encapsulation relies heavily on Access Modifiers in Java. You've seen `public` and `private`. Here is the full hierarchy:

1.  **`private`**: Accessible *only* within the same class. (Used heavily for encapsulation).
2.  **`default`** (no keyword written): Accessible *only* within classes in the same package/folder.
3.  **`protected`**: Accessible within the same package, AND by subclasses (child classes) in other packages. (We will see this in Inheritance).
4.  **`public`**: Accessible from *anywhere* in the program. (Used for getters, setters, and general methods).

#### 6. The Hidden Benefit of Encapsulation: "Implementation Hiding"
Suppose later you decide to change how the balance is stored. Instead of a simple `double`, you want to use a complex database connection or an encrypted string to prevent hacking. Because the `balance` variable is `private`, and the outside world only interacts with it via `getBalance()` and `withdraw()`, **you can change the internal workings of the class completely, and no other code in your entire application will break.** The outside world just sees the same public methods.

---
