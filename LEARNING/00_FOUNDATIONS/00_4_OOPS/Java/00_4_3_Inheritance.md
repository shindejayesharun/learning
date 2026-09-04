Here is an in-depth look at the second pillar of OOP: **Inheritance**.

---

### Topic 3: Inheritance (Code Reusability & Hierarchies)

#### 1. What is Inheritance?
Inheritance is a mechanism in Java where a new class (the **Child/Subclass**) derives properties (fields) and behaviors (methods) from an existing class (the **Parent/Superclass**). 

*   **Analogy:** In real life, you inherit traits like eye color or height from your parents. In Java, a `Car` inherits the ability to move and stop from a `Vehicle`. 
*   **The "IS-A" Relationship:** Inheritance is strictly used to model an "IS-A" relationship. A Dog IS-A Animal. A Car IS-A Vehicle. If the relationship is "HAS-A" (e.g., A Car HAS-A Engine), you should use *Composition* (making Engine a field inside Car), not Inheritance.

#### 2. Why do we need it?
1.  **Code Reusability:** You write common code once in the parent class, and multiple child classes can use it without rewriting it. (DRY Principle: Don't Repeat Yourself).
2.  **Hierarchical Organization:** It groups related classes together logically, making code easier to manage.
3.  **Foundation for Polymorphism:** You cannot do Runtime Polymorphism (which we will cover next) without Inheritance.

#### 3. Syntax and Basic Example
In Java, we use the `extends` keyword to inherit from a class.

```java
// 1. The Parent Class (Superclass)
public class Animal {
    String name;

    public Animal(String name) {
        this.name = name;
    }

    public void eat() {
        System.out.println(name + " is eating.");
    }

    public void sleep() {
        System.out.println(name + " is sleeping.");
    }
}

// 2. The Child Class (Subclass) using 'extends'
public class Dog extends Animal {
    String breed;

    // Constructor
    public Dog(String name, String breed) {
        super(name); // Calls the parent class constructor
        this.breed = breed;
    }

    // Specific behavior to Dog
    public void bark() {
        System.out.println(name + " says Woof!");
    }
}
```

**Testing it:**
```java
public class Main {
    public static void main(String[] args) {
        Dog myDog = new Dog("Buddy", "Golden Retriever");
        
        // Inherited methods from Animal
        myDog.eat();   // Output: Buddy is eating.
        myDog.sleep(); // Output: Buddy is sleeping.
        
        // Dog's own method
        myDog.bark();  // Output: Buddy says Woof!
    }
}
```
*Notice that `Dog` didn't have `eat()` or `sleep()` written inside it, but it can still use them because it `extends Animal`.*

---

#### 4. The `super` Keyword (Deep Dive)
The `super` keyword in Java is a reference variable that refers to the immediate parent class object. It is used for two main purposes:

**A. To call the Parent Constructor:**
When you create a child object, a parent object is created underneath it first. Java *forces* you to call the parent's constructor. 
*   If the parent has a no-argument constructor, Java calls `super()` invisibly for you.
*   If the parent only has a parameterized constructor (like `Animal(String name)`), you **must** explicitly call `super(name);` as the very first line inside the child's constructor.

```java
public Dog(String name, String breed) {
    super(name); // MUST be the first statement. Initializes the 'name' field in Animal.
    this.breed = breed; // Initializes the 'breed' field in Dog.
}
```

**B. To access Parent Methods (especially if overridden):**
If the child class has a method with the exact same name as the parent, the child's method overrides the parent's. If you still want to call the parent's version from inside the child, you use `super.methodName()`.

---

#### 5. Constructor Chaining
When an object of a child class is created, the constructors are called in a specific order: from the top of the hierarchy down to the bottom. This is called Constructor Chaining.

```java
class Grandparent {
    Grandparent() { System.out.println("Grandparent created"); }
}
class Parent extends Grandparent {
    Parent() { System.out.println("Parent created"); }
}
class Child extends Parent {
    Child() { System.out.println("Child created"); }
}

public class Main {
    public static void main(String[] args) {
        Child c = new Child();
    }
}
/* Output:
Grandparent created
Parent created
Child created
*/
```
This ensures that by the time the `Child` constructor runs, all the variables from `Parent` and `Grandparent` have been properly initialized.

---

#### 6. Types of Inheritance in Java
There are theoretically 5 types of inheritance, but Java only supports some of them directly:

1.  **Single Inheritance:** Class B extends Class A. *(Supported in Java)*
2.  **Multilevel Inheritance:** Class C extends Class B, which extends Class A. *(Supported in Java)*
3.  **Hierarchical Inheritance:** Class B and Class C both extend Class A. *(Supported in Java)*
4.  **Multiple Inheritance:** Class C extends Class A **AND** Class B simultaneously. *(NOT SUPPORTED in Java via classes)*
5.  **Hybrid Inheritance:** A mix of Multiple and Multilevel. *(NOT SUPPORTED in Java via classes)*

**Why doesn't Java support Multiple Inheritance? (The Diamond Problem)**
Imagine Class A has a method `fly()`. Class B extends A and overrides `fly()`. Class C extends A and overrides `fly()`. If Class D extends both B and C, and you call `d.fly()`, the compiler gets confused: *Which version of `fly()` should D use? B's or C's?*

To avoid this fatal ambiguity, the creators of Java banned multiple inheritance with classes. Java provides Interfaces to achieve a similar result safely, which we will cover later.

---

#### 7. Access Modifiers in Inheritance
What exactly does a child class inherit from its parent? It depends on the access modifiers of the members:

| Modifier | Inherited by Child? (Same Package) | Inherited by Child? (Different Package) |
| :--- | :--- | :--- |
| `public` | Yes | Yes |
| `protected` | Yes | Yes |
| `default` (no keyword) | Yes | **No** |
| `private` | **No** | **No** |

*Crucial Note:* A child class does *not* inherit the parent's `private` fields or methods. However, the `private` variables *do* exist inside the child object in memory (they are part of the parent object created within the child). The child just cannot access them directly. It must use the parent's `public` or `protected` getters/setters.

---

#### 8. The `final` Keyword in Inheritance
You can stop a class from being inherited by declaring it as `final`.
```java
final class SecureSystem { }
// class HackerSystem extends SecureSystem { } // ERROR: Cannot inherit from a final class
```
*Why do this?* For security (like Java's `String` class, which is immutable and `final` so nobody can create a malicious subclass of String) and to guarantee specific behaviors never change.

---

#### 9. The Universal Superclass: `java.lang.Object`
In Java, every single class you create implicitly inherits from a built-in class called `Object`. 

Even if you write `class Dog`, Java treats it as `class Dog extends Object`.
Because of this, every object in Java has access to a few core methods inherited from the `Object` class:
*   `toString()`: Returns a string representation of the object.
*   `equals(Object obj)`: Checks if two objects are equal.
*   `hashCode()`: Returns a unique memory-based integer for the object.
*   `getClass()`: Returns the runtime class of the object.

*(We will see how to "Override" these methods in the next topic: Polymorphism).*
