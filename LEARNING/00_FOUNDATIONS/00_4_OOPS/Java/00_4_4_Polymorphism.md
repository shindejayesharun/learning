Here is an in-depth look at the third, and arguably most powerful, pillar of OOP: **Polymorphism**.

---

### Topic 4: Polymorphism (Many Forms)

#### 1. What is Polymorphism?
The word "Polymorphism" comes from Greek: *Poly* means "many" and *Morph* means "form." In Java, Polymorphism allows a single action to be performed in different ways depending on the specific object acting upon it. 

*   **Analogy:** Think of a person. 
    *   When they are at home, they act as a "Husband/Wife". 
    *   When they are at work, they act as an "Employee". 
    *   When they are at the bank, they act as a "Customer". 
    The same person exhibits different behaviors depending on the situation.

#### 2. The Two Types of Polymorphism
In Java, Polymorphism is divided into two distinct categories based on *when* the decision is made about which method to execute:
1.  **Compile-Time Polymorphism (Static Binding / Early Binding)**
2.  **Runtime Polymorphism (Dynamic Binding / Late Binding)**

---

#### 3. Compile-Time Polymorphism: Method Overloading
This occurs when multiple methods in the *same class* share the same name but have different parameters. The Java compiler decides which method to call based on the arguments you pass when you write the code (hence, "compile-time").

**Rules for Overloading:**
1.  Methods must have the same name.
2.  Methods must have a **different parameter list** (different number of parameters, different types of parameters, or a different order of parameters).
3.  Changing just the *return type* is NOT enough to overload a method (it causes an ambiguity error).

**Code Example:**
```java
public class Calculator {
    
    // Method 1: Adds two integers
    public int add(int a, int b) {
        return a + b;
    }

    // Method 2: Adds three integers (Different number of parameters)
    public int add(int a, int b, int c) {
        return a + b + c;
    }

    // Method 3: Adds two doubles (Different type of parameters)
    public double add(double a, double b) {
        return a + b;
    }
}

public class Main {
    public static void main(String[] args) {
        Calculator calc = new Calculator();
        
        System.out.println(calc.add(5, 10));        // Calls Method 1 -> Output: 15
        System.out.println(calc.add(5, 10, 15));   // Calls Method 2 -> Output: 30
        System.out.println(calc.add(2.5, 3.5));     // Calls Method 3 -> Output: 6.0
    }
}
```

---

#### 4. Runtime Polymorphism: Method Overriding
This occurs when a subclass (child) has a method with the exact same signature (name, parameters, return type) as a method in its superclass (parent). 

The decision of *which* version of the method to execute is made at runtime based on the actual type of the object created, not the type of the reference variable.

**Rules for Overriding:**
1.  There must be an IS-A relationship (Inheritance).
2.  The method name, parameter list, and return type must exactly match the parent method.
3.  The access modifier in the child cannot be more restrictive than the parent (e.g., if the parent method is `public`, the child cannot make it `private`).
4.  You cannot override `static`, `final`, or `private` methods. 

**Code Example:**
```java
// Parent Class
class Animal {
    public void sound() {
        System.out.println("Animal makes a generic sound");
    }
}

// Child Class 1
class Dog extends Animal {
    @Override // Annotation telling the compiler we are overriding
    public void sound() {
        System.out.println("Dog barks: Woof Woof!");
    }
}

// Child Class 2
class Cat extends Animal {
    @Override
    public void sound() {
        System.out.println("Cat meows: Meow!");
    }
}
```

---

#### 5. The Core of Runtime Polymorphism: Upcasting & Dynamic Dispatch
This is where beginners get confused, so let's break it down. You are allowed to use a Parent class reference variable to point to a Child class object. This is called **Upcasting**.

```java
Animal myAnimal = new Dog(); // Upcasting: Parent reference, Child object
```
When you call `myAnimal.sound();` on this object, which version runs? The parent's or the child's?
**Answer:** The child's version runs. 

This mechanism—where the JVM looks at the *actual object* in memory (the Dog) at runtime, rather than the *reference type* (Animal) at compile time—is called **Dynamic Method Dispatch**.

**The Power of Polymorphism:**
Why is this useful? It allows you to write highly flexible code. Look at this example:

```java
public class Main {
    public static void main(String[] args) {
        // Array of Parent type
        Animal[] animals = new Animal[3];
        
        // Storing different child objects in a parent array
        animals[0] = new Animal();
        animals[1] = new Dog();
        animals[2] = new Cat();
        
        // Looping through and calling the same method
        for (Animal a : animals) {
            a.sound(); // Dynamic Dispatch happens here!
        }
    }
}
/* Output:
Animal makes a generic sound
Dog barks: Woof Woof!
Cat meows: Meow!
*/
```
*Imagine if you had 50 different animal classes. Without polymorphism, you would need a massive `if-else` statement checking what type of animal it is before calling the right method. With polymorphism, you just call `a.sound()` and Java figures it out automatically.*

---

#### 6. The `@Override` Annotation
You saw the `@Override` keyword above. While technically optional, you should **always** use it.
It tells the compiler: "I am trying to override a parent method. If I made a typo in the method name or parameters, please throw an error."
Without it, if you accidentally named your method `soun()`, Java would think you created a brand new method, and your override would silently fail.

---

#### 7. A Common Interview Trap: Overriding vs. Hiding (Static Methods)
You **cannot** override static methods. If a child class has a static method with the same signature as a parent static method, it is called **Method Hiding**, not Overriding.

```java
class Parent {
    public static void greet() { System.out.println("Parent greet"); }
    public void talk() { System.out.println("Parent talk"); }
}

class Child extends Parent {
    public static void greet() { System.out.println("Child greet"); } // Method Hiding
    @Override
    public void talk() { System.out.println("Child talk"); } // Method Overriding
}

public class Main {
    public static void main(String[] args) {
        Parent obj = new Child();
        obj.greet(); // Output: Parent greet (Hiding uses Reference type at compile time)
        obj.talk();  // Output: Child talk (Overriding uses Object type at runtime)
    }
}
```

---

#### 8. Another Interview Trap: Data Members are NOT Polymorphic
Method calls are resolved at runtime based on the object. Variable access is resolved at compile time based on the reference type.

```java
class A { int x = 10; }
class B extends A { int x = 20; }

public class Main {
    public static void main(String[] args) {
        A obj = new B();
        System.out.println(obj.x); // Output: 10 ! 
    }
}
```
*Variables are never overridden.* Because the reference type is `A`, it looks at the variable in class `A`.

---

### Checkpoint
Polymorphism allows one interface (like a parent class reference) to represent many different underlying implementations (child classes).
*   **Overloading** gives us compile-time polymorphism.
*   **Overriding** gives us runtime polymorphism via Dynamic Method Dispatch.