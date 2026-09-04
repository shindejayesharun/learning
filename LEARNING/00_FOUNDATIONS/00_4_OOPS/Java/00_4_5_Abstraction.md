Here is an in-depth look at the fourth and final pillar of OOP: **Abstraction**.

---

### Topic 5: Abstraction (Hiding Implementation)

#### 1. What is Abstraction?
While Encapsulation is about hiding *data* (protecting variables inside a class), Abstraction is about hiding *implementation details* (how a method actually works internally). 

It shows the user only the **"what"** (the essential features) and hides the **"how"** (the complex background logic).

*   **Analogy:** Think of a Coffee Machine. You see a button that says "Make Espresso". You press it, and coffee comes out. That is the interface (Abstraction). You don't need to know how the pump pressurizes the water, how the heating element reaches 90°C, or how the grinder measures 18 grams of beans. The internal mechanics are hidden from you to make the machine easy to use.

#### 2. Why do we need Abstraction?
1.  **Reduces Complexity:** The programmer using the class doesn't have to understand the complex algorithms inside it; they just need to know which method to call.
2.  **Security:** Prevents outside code from accidentally messing up internal logic by relying on undocumented behaviors.
3.  **Flexibility (Decoupling):** You can change the internal "how" later without breaking the code that relies on the "what". 

In Java, Abstraction is achieved using two tools: **Abstract Classes** and **Interfaces**.

---

#### 3. Tool 1: Abstract Classes (`abstract` keyword)
An abstract class is a restricted class that cannot be instantiated (you cannot use `new AbstractClassName()`). It is designed to be a parent class.

**Rules for Abstract Classes:**
1.  Declared using the `abstract` keyword.
2.  Can have both **abstract methods** (methods without a body) and **concrete methods** (regular methods with a body).
3.  If a class has even one abstract method, the whole class must be declared `abstract`.
4.  When a child class extends an abstract class, it **must** implement (write the body for) all the abstract methods, unless the child class is also abstract.

**Code Example:**
```java
// Abstract Parent Class
abstract class Vehicle {
    
    // Abstract Method: No body! Just the signature.
    // It tells the child: "You MUST have a way to start, but I don't care how you do it."
    abstract void startEngine();

    // Concrete Method: A method with a body. Inherited normally.
    public void honk() {
        System.out.println("Beep beep!");
    }
}

// Child Class 1
class GasCar extends Vehicle {
    @Override
    void startEngine() {
        System.out.println("Turning ignition key... Spark plugs ignite fuel. Engine starts.");
    }
}

// Child Class 2
class ElectricCar extends Vehicle {
    @Override
    void startEngine() {
        System.out.println("Pressing power button... High voltage battery sends current to motor. Motor hums.");
    }
}
```
**Testing it:**
```java
public class Main {
    public static void main(String[] args) {
        // Vehicle v = new Vehicle(); // ERROR! Cannot instantiate abstract class
        
        GasCar gas = new GasCar();
        gas.startEngine(); // Specific implementation
        gas.honk();        // Inherited concrete method

        ElectricCar elec = new ElectricCar();
        elec.startEngine(); // Different specific implementation
    }
}
```

**Can Abstract Classes have Constructors?**
Yes! Even though you cannot create an object of an abstract class directly, its constructor is called when a child class object is created (via the `super()` call in constructor chaining, as we learned in Inheritance).

---

#### 4. Tool 2: Interfaces (`interface` keyword)
An interface is a pure abstraction. Historically, it was a 100% abstract class. Think of an interface as a **contract**. If a class signs the contract (implements the interface), it promises to provide the bodies for all the methods listed in the interface.

**Rules for Interfaces:**
1.  Declared using the `interface` keyword.
2.  Classes use the `implements` keyword to use an interface.
3.  All methods in an interface are implicitly `public` and `abstract` (until Java 8).
4.  All fields (variables) in an interface are implicitly `public`, `static`, and `final` (essentially, constants).
5.  A class can implement **multiple interfaces** (this is how Java solves the multiple inheritance problem).

**Code Example:**
```java
// Contract 1
interface Flyable {
    // implicitly public and abstract
    void fly(); 
}

// Contract 2
interface Swimmable {
    void swim();
}

// A class implementing multiple interfaces
class Duck implements Flyable, Swimmable {
    @Override
    public void fly() {
        System.out.println("Duck is flapping its wings and flying.");
    }

    @Override
    public void swim() {
        System.out.println("Duck is paddling in the water.");
    }
}
```

---

#### 5. Modern Java (Java 8+): Default and Static Methods in Interfaces
Before Java 8, if you added a new method to an interface, every single class that implemented it would break until you added the new method to those classes. 

To solve this, Java introduced **Default Methods** and **Static Methods** in interfaces.

*   **Default Method:** Has a body. Uses the `default` keyword. Allows you to add new functionality to an interface without breaking older code.
*   **Static Method:** Has a body. Belongs to the interface itself, not the implementing classes.

```java
interface Vehicle {
    void start(); // Abstract method

    // Default method (Java 8+)
    default void playRadio() {
        System.out.println("Playing music on the radio...");
    }

    // Static method (Java 8+)
    static String getDefaultColor() {
        return "Black";
    }
}

class Motorcycle implements Vehicle {
    @Override
    public void start() {
        System.out.println("Kick-starting the motorcycle.");
    }
    // Note: I don't have to implement playRadio(), it comes for free!
}
```

---

#### 6. Abstract Class vs. Interface: When to use which?
This is one of the most common interview questions. 

**Use an Abstract Class when:**
*   Classes share a core identity and you want to share common *state* (fields/variables) or *code* (concrete methods).
*   You need non-public members (protected/private).
*   You are building a hierarchy where "IS-A" applies strongly (e.g., `Dog` extends `Animal`).
*   *Example:* An abstract `Employee` class with fields like `name`, `salary`, and a concrete method `calculateTax()`.

**Use an Interface when:**
*   You want to define a capability or role that can be adopted by completely unrelated classes.
*   You want to take advantage of multiple inheritance (a class implementing multiple contracts).
*   You only need to define *what* a class should do, not *how* it does it.
*   *Example:* A `Comparable` interface (the ability to compare two objects), which could be implemented by an `Employee` class, a `Student` class, and a `House` class (which have nothing else in common).

---

### The 4 Pillars Summary
Congratulations, you have now learned all 4 pillars of OOP in Java!
1.  **Encapsulation:** Protecting data (`private` variables, `public` getters/setters).
2.  **Inheritance:** Reusing code (`extends`, child inherits from parent).
3.  **Polymorphism:** Many forms (Overloading compile-time, Overriding runtime via Upcasting).
4.  **Abstraction:** Hiding complex implementation (`abstract` classes, `interfaces`).

---