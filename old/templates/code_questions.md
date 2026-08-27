 I'll provide you with a massive, topic-wise collection of Python coding questions — from fundamentals to advanced/expert level. This will serve as a comprehensive practice bank.

---

## 1. Python Basics & Syntax

1. Write a program to swap two variables without using a third variable.
2. Check if a number is positive, negative, or zero using a single line of code (ternary/conditional expression).
3. Write a program to find the ASCII value of a character and vice versa.
4. Create a program that takes multiple inputs in a single line and stores them in separate variables.
5. Write a Python script to check if a year is a leap year.
6. Build a simple calculator that handles addition, subtraction, multiplication, division, and modulus.
7. Write a program to convert temperature from Celsius to Fahrenheit and vice versa.
8. Create a program to find the greatest of three numbers using nested if-else.
9. Write a program to check if a character is a vowel or consonant.
10. Implement a number guessing game where the user guesses a random number between 1 and 100.
*11. Write a program to reverse a number (e.g., 1234 → 4321).
12. Check if a number is an Armstrong number (sum of cubes of digits equals the number).
*13. Write a program to find the factorial of a number using both iterative and recursive approaches.
14. Generate the Fibonacci sequence up to n terms using iteration, recursion, and generator.
15. Write a program to check if a number is prime. Optimize it using the Sqrt(n) approach.
16. Print all prime numbers in a given range using the Sieve of Eratosthenes.
17. Write a program to find the GCD and LCM of two numbers using Euclidean algorithm.
18. Convert a decimal number to binary, octal, and hexadecimal without using built-in functions.
19. Write a program to find the sum of digits of a number until it becomes a single digit.
20. Create a program to print the multiplication table of a given number in a formatted way.

---

## 2. Strings & String Manipulation

*1. Reverse a string without using slicing or the `reversed()` function.
*2. Check if a string is a palindrome (case-insensitive, ignoring spaces/punctuation).
3. Count the number of vowels, consonants, digits, and special characters in a string.
4. Write a program to check if two strings are anagrams of each other (optimal O(n) solution).
5. Find the first non-repeating character in a string.
6. Remove all duplicates from a string while maintaining the order of characters.
7. Find the longest substring without repeating characters (Sliding Window approach).
8. Implement a function to check if one string is a rotation of another (e.g., "waterbottle" and "erbottlewat").
9. Write a program to perform basic string compression (e.g., "aabcccccaaa" → "a2b1c5a3").
10. Check if a string follows a given pattern (e.g., pattern "abba", string "dog cat cat dog" → True).
11. Find all permutations of a given string using recursion and iteration.
12. Implement a function to find the longest common prefix among an array of strings.
13. Write a program to convert a string to an integer (like `atoi` in C) handling all edge cases.
14. Implement the Knuth-Morris-Pratt (KMP) algorithm for pattern matching in strings.
15. Find the minimum window in a string containing all characters of another string.
16. Write a program to validate if a string has balanced parentheses (using a stack).
17. Implement run-length encoding and decoding for strings.
18. Replace all spaces in a string with `%20` (URL encoding) in-place if possible.
19. Check if a string can be rearranged into a palindrome.
20. Find the most frequent word in a given paragraph (handle punctuation and case insensitivity).
21. Implement a Caesar cipher encoder and decoder.
22. Write a program to check if a string contains only unique characters (without using additional data structures).
23. Reverse the order of words in a sentence without using built-in split/reverse.
24. Find all substrings of a given string that are palindromes.
25. Implement a function to match strings with wildcard patterns (`?` and `*`).

---

## 3. Lists, Arrays & Collections

1. Find the second largest and second smallest element in a list.
2. Rotate a list to the right by k positions (in-place O(1) space solution).
3. Find the intersection and union of two lists without using set operations.
4. Write a program to merge two sorted lists into a single sorted list.
5. Find the majority element in a list (element appearing more than n/2 times) — Boyer-Moore Voting.
6. Find all elements that appear more than n/3 times in a list.
7. Implement the Dutch National Flag problem (sort 0s, 1s, and 2s in a list).
8. Find the maximum sum subarray (Kadane's Algorithm).
9. Find the maximum product subarray.
10. Find the contiguous subarray with a sum equal to k.
11. Find the length of the longest increasing subsequence.
12. Find the median of two sorted lists of different sizes.
13. Write a program to remove duplicates from a sorted list in-place.
14. Move all zeros to the end of a list while maintaining the relative order of non-zero elements.
15. Find the missing number in an array containing numbers from 1 to n.
16. Find the duplicate number in an array containing numbers from 1 to n (Floyd's Cycle Detection).
17. Find the first and last position of a target element in a sorted list (Binary Search).
18. Search in a rotated sorted array (Binary Search variant).
19. Find the peak element in a mountain array.
20. Implement a program to find the k-th largest element in an unsorted list (QuickSelect).
21. Find all pairs in a list that sum up to a target value (Two Pointer approach).
22. Find three numbers in a list that sum to zero (3Sum problem).
23. Find the container with the most water (Two Pointer problem).
24. Trapping rain water problem — calculate total water trapped.
25. Write a program to flatten a nested list of arbitrary depth.
26. Implement a custom list class with dynamic resizing (like Python's list internals).
27. Find the spiral order traversal of a 2D matrix.
28. Rotate a 2D matrix by 90 degrees clockwise (in-place).
29. Set entire row and column to zero if an element in a matrix is zero.
30. Search for a word in a 2D grid of characters (Backtracking/DFS).

---

## 4. Dictionaries, Sets & Hash Maps

1. Write a program to merge two dictionaries and sum values of common keys.
2. Find the key with the maximum value in a dictionary.
3. Group a list of strings by their anagrams using a dictionary.
4. Implement a LRU (Least Recently Used) Cache using OrderedDict.
5. Write a program to find the first repeating element in a list using a hash set.
6. Find two numbers in a list that add up to a target using a hash map (O(n) solution).
7. Implement a frequency counter for elements in a list and return elements sorted by frequency.
8. Write a program to invert a dictionary (swap keys and values), handling duplicate values.
9. Find the longest consecutive sequence in an unsorted list of integers.
10. Implement a hash map from scratch using separate chaining for collision resolution.
11. Design a data structure that supports insert, delete, and getRandom in O(1) time.
12. Find the top k frequent elements in a list.
13. Check if two lists are equal in terms of element frequencies.
14. Write a program to find all words that can be formed from a set of characters.
15. Implement a Trie (Prefix Tree) for efficient string storage and retrieval.
16. Find the longest word in a dictionary that can be built one character at a time.
17. Write a program to detect if a list contains a cycle (Floyd's algorithm on linked list concept).
18. Implement a consistent hashing algorithm.
19. Design a rate limiter using a sliding window log algorithm.
20. Find the intersection of multiple lists efficiently using sets.

---

## 5. Object-Oriented Programming (OOP)

1. Design a `BankAccount` class with deposit, withdraw, and balance check. Handle overdraft protection.
2. Create a `Rectangle` class and implement methods to calculate area, perimeter, and check if it's a square.
3. Design a `Stack` class from scratch using OOP principles.
4. Design a `Queue` class from scratch, then implement a `Deque`.
5. Create a `LinkedList` class with methods: append, prepend, delete, find, reverse, and detect cycle.
6. Design a `BinarySearchTree` class with insert, delete, search, and traversal methods.
7. Implement a `ParkingLot` system with multiple levels, spots, and vehicle types.
8. Design a `Library Management System` with Books, Members, and Transactions.
9. Create a `ChessGame` with pieces, board, and move validation.
10. Design an `ATM` system with states, cash dispensing, and transaction logging.
11. Implement the Singleton pattern using `__new__`, metaclass, and decorator approaches.
12. Implement the Factory pattern to create different types of database connections.
13. Implement the Observer pattern for a notification system.
14. Implement the Strategy pattern for different sorting algorithms.
15. Design a `Deck of Cards` class with shuffle and deal methods.
16. Create an `Employee` hierarchy with Manager, Engineer, and Intern using inheritance and polymorphism.
17. Implement a `Shape` abstract base class with Circle, Triangle, and Square subclasses.
18. Design a `Cache` system with eviction policies (FIFO, LIFO, LRU, LFU).
19. Create a `Command` pattern implementation for an undo/redo system.
20. Design a `SocialNetwork` with Users, Posts, Comments, and Likes.
21. Implement method chaining (fluent interface) for a `QueryBuilder` class.
22. Create a `ContextManager` class that properly handles resource cleanup.
23. Design a `ThreadPool` using OOP and threading.
24. Implement a `Document` class with versioning and change tracking.
25. Design a `ChatRoom` mediator pattern for user messaging.

---

## 6. Functional Programming

1. Write a pure function to calculate the sum of squares of a list.
2. Implement `map`, `filter`, and `reduce` from scratch without using built-ins.
3. Use `functools.partial` to create a specialized function from a general one.
4. Write a decorator that memoizes function results (implement `lru_cache` from scratch).
5. Create a pipeline of functions to process data (function composition).
6. Implement currying in Python — convert a function `f(a, b, c)` to `f(a)(b)(c)`.
7. Write a program using only list comprehensions and lambda functions.
8. Implement a lazy evaluation sequence generator.
9. Use `functools.singledispatch` to implement function overloading.
10. Write a decorator that converts any function into a pure function (no side effects).
11. Implement the Y-combinator for recursion in lambda calculus style.
12. Create a function that returns a closure maintaining state.
13. Write a program to transpose a matrix using `zip` and functional style.
14. Implement `groupby` functionality from scratch.
15. Use `operator` module to write functional-style data processing.
16. Create a function that takes another function and returns its negation.
17. Implement `any` and `all` from scratch using reduce.
18. Write a functional-style program to calculate Fibonacci using `reduce`.
19. Implement a lazy infinite stream (like Haskell lists) using generators and closures.
20. Create a function decorator that adds logging without modifying the original function.

---

## 7. Iterators, Generators & Comprehensions

1. Create a custom iterator class that iterates over a range with a custom step.
2. Write a generator that produces an infinite sequence of prime numbers.
3. Implement a generator that reads a large file line by line without loading it into memory.
4. Create a generator expression that yields the running average of a stream of numbers.
5. Write a recursive generator to flatten a deeply nested list.
6. Implement `itertools.cycle` from scratch.
7. Create a generator that produces combinations of a list (like `itertools.combinations`).
8. Write a generator that implements the Fibonacci sequence with a memory-efficient approach.
9. Create a custom range-like object that supports negative steps and slicing.
10. Implement a generator pipeline: read → filter → transform → aggregate.
11. Write a program using generator expressions to find Pythagorean triplets up to n.
12. Create a bidirectional iterator (supports both `next` and `prev`).
13. Implement `itertools.groupby` behavior using a generator.
14. Write a generator that yields chunks of a specified size from a large iterable.
15. Create an iterator that skips every n-th element.
16. Implement a generator that produces the Cartesian product of multiple iterables.
17. Write a generator-based approach to implement the Sieve of Eratosthenes.
18. Create a context manager using a generator and `@contextmanager`.
19. Implement a generator that merges multiple sorted iterables (like heapq.merge).
20. Write a generator that implements a look-ahead iterator (peek at next element without consuming).

---

## 8. Decorators & Metaclasses

1. Write a decorator that measures the execution time of a function.
2. Create a decorator that retries a function n times on failure with exponential backoff.
3. Implement a decorator that caches function results with a TTL (time-to-live).
4. Write a decorator that validates the types of function arguments.
5. Create a decorator that converts the return value to a specified type.
6. Implement a decorator that ensures a function runs only once (singleton execution).
7. Write a decorator that adds rate limiting to a function.
8. Create a decorator that makes a function asynchronous (runs in a thread pool).
9. Implement a decorator that profiles memory usage of a function.
10. Write a decorator that automatically generates documentation from type hints.
11. Create a class decorator that adds logging to all methods of a class.
12. Implement a decorator that enforces preconditions and postconditions.
13. Write a decorator that implements access control (role-based) for methods.
14. Create a metaclass that automatically registers all subclasses in a registry.
15. Implement a metaclass that enforces naming conventions for methods.
16. Write a metaclass that adds a `created_at` timestamp to all instances.
17. Create a metaclass that makes all attributes private by default.
18. Implement a metaclass that generates `__repr__` and `__eq__` automatically.
19. Write a metaclass that implements the Abstract Base Class pattern without `abc` module.
20. Create a metaclass that tracks the number of instances created for each class.

---

## 9. File Handling & I/O

1. Write a program to read a file and count the frequency of each word.
2. Read a large file (GBs) efficiently without loading it entirely into memory.
3. Write a program to find and replace a substring in a file without loading the entire file.
4. Implement a tail -f equivalent in Python that monitors a log file for new lines.
5. Write a CSV processor that handles malformed data and large files.
6. Create a program to merge multiple CSV files with different schemas.
7. Write a JSON parser that handles deeply nested structures and streaming.
8. Implement a file-based key-value store with ACID properties.
9. Write a program to recursively find all files matching a pattern in a directory.
10. Implement a file watcher that triggers actions on file changes.
11. Write a program to split a large file into chunks and merge them back.
12. Create a log rotator that archives logs based on size or time.
13. Implement a memory-mapped file reader for binary files.
14. Write a program to compare two directories and find differences.
15. Create a temporary file manager that auto-cleans on context exit.
16. Implement a file lock mechanism for cross-process synchronization.
17. Write a program to serialize and deserialize custom objects to JSON.
18. Create a streaming XML parser for large XML files.
19. Implement a binary file format reader with proper endianness handling.
20. Write a program to monitor disk usage and alert when thresholds are exceeded.

---

## 10. Error Handling & Exceptions

1. Write a custom exception hierarchy for a banking application.
2. Create a context manager that suppresses specific exceptions.
3. Implement a retry mechanism with specific exception handling.
4. Write a program that handles multiple exception types in a single block.
5. Create an exception class that carries additional context data.
6. Implement a function that converts exceptions to error codes.
7. Write a program that chains exceptions (raise from) for better debugging.
8. Create a decorator that catches and logs all exceptions.
9. Implement a circuit breaker pattern using exceptions.
10. Write a program that handles resource cleanup using `try-finally` and `with`.
11. Create a custom warning class and implement warning filters.
12. Implement exception handling in a multithreaded environment.
13. Write a program that gracefully handles keyboard interrupts.
14. Create an assertion-based testing framework using exceptions.
15. Implement a fallback mechanism that tries multiple functions until one succeeds.
16. Write a program that validates configuration files with detailed error messages.
17. Create an exception handler that sends alerts (email/Slack) on critical errors.
18. Implement a timeout mechanism using signals and exceptions.
19. Write a program that handles encoding errors while reading files.
20. Create a sandboxed execution environment that catches all exceptions.

---

## 11. Concurrency & Parallelism

1. Write a program that downloads multiple files concurrently using threading.
2. Implement a producer-consumer problem using `queue.Queue` and threading.
3. Create a thread pool executor from scratch using `threading` module.
4. Write a program that finds prime numbers in a range using multiprocessing.
5. Implement a parallel map-reduce function using `multiprocessing`.
6. Write an async/await program that fetches multiple URLs concurrently.
7. Implement a web scraper that handles thousands of pages using `aiohttp`.
8. Create a concurrent file processor that processes files in parallel.
9. Implement a readers-writers lock for shared resource access.
10. Write a program that demonstrates deadlock and how to prevent it.
11. Implement a barrier synchronization primitive.
12. Create a concurrent merge sort using multiprocessing.
13. Write a program that uses `concurrent.futures` for CPU-bound tasks.
14. Implement a pub-sub system using asyncio queues.
15. Write a program that demonstrates race conditions and fixes them with locks.
16. Create a concurrent web server using `asyncio` and `socket`.
17. Implement a parallel matrix multiplication using multiprocessing.
18. Write a program that uses `select` for I/O multiplexing.
19. Create a concurrent pipeline using asyncio (producer → processor → consumer).
20. Implement a semaphore-based resource pool.
21. Write a program that demonstrates the Global Interpreter Lock (GIL) impact.
22. Create a process pool that handles shared state using `Manager`.
23. Implement a concurrent hash map using fine-grained locking.
24. Write an async database connection pool.
25. Create a concurrent task scheduler with priority support.

---

## 12. Memory Management & Performance

1. Write a program to profile memory usage of different data structures.
2. Implement a memory-efficient large array using `array` module.
3. Write a program that demonstrates reference counting and circular references.
4. Create a weak reference cache that doesn't prevent garbage collection.
5. Implement a memory pool allocator for fixed-size objects.
6. Write a program to detect memory leaks using `tracemalloc`.
7. Create a generator-based approach to process billion-record datasets.
8. Implement `__slots__` to reduce memory footprint of a class.
9. Write a program comparing list vs deque performance for different operations.
10. Create a string interning mechanism for memory-efficient string storage.
11. Implement a bloom filter for memory-efficient existence checking.
12. Write a program that uses `mmap` for memory-efficient file access.
13. Create a memory-mapped circular buffer for inter-process communication.
14. Implement object pooling to reuse expensive objects.
15. Write a program to optimize dictionary lookups for large datasets.
16. Create a compact data structure using `__slots__` and `dataclasses`.
17. Implement a memory-efficient trie for string storage.
18. Write a program that demonstrates fragmentation and compaction.
19. Create a custom garbage collection trigger strategy.
20. Implement a memory-efficient LRU cache with size-based eviction.

---

## 13. Standard Library Deep Dive

1. Use `collections.Counter` to find the most common elements in a list.
2. Implement a priority queue using `heapq` module.
3. Write a program that uses `bisect` for maintaining a sorted list.
4. Create a state machine using `enum.Enum`.
5. Implement a configuration parser using `configparser`.
6. Write a program that uses `argparse` for complex CLI applications.
7. Create a regular expression engine for validating email addresses.
8. Implement a template engine using `string.Template`.
9. Write a program that uses `datetime` to handle timezone conversions.
10. Create a UUID generator and implement collision detection.
11. Write a program using `inspect` to introspect function signatures.
12. Implement a plugin system using `importlib`.
13. Create a unit test framework using `unittest` and `mock`.
14. Write a program that uses `pickle` for object serialization with security.
15. Implement a logging system with rotation and multiple handlers.
16. Create a URL parser and validator using `urllib`.
17. Write a program that uses `sqlite3` for database operations with transactions.
18. Implement a TCP client-server using `socket` module.
19. Create a program that uses `subprocess` for process management.
20. Write a program using `tempfile` for secure temporary file handling.
21. Implement a signal handler using `signal` module.
22. Create a program that uses `functools` for function caching and overloading.
23. Write a program using `itertools` for combinatorial generation.
24. Implement a decimal arithmetic system using `decimal` module.
25. Create a program that uses `typing` for static type checking with `mypy`.

---

## 14. Data Structures from Scratch

1. Implement a dynamic array (like Python's list) with amortized O(1) append.
2. Create a singly linked list with reverse, cycle detection, and merge.
3. Implement a doubly linked list with O(1) insertions and deletions.
4. Create a circular buffer (ring buffer) with overwrite capability.
5. Implement a stack with O(1) min retrieval.
6. Create a queue using two stacks.
7. Implement a deque using a doubly linked list.
8. Create a binary heap (min-heap and max-heap) with heapify.
9. Implement a hash table with open addressing collision resolution.
10. Create a binary search tree with AVL self-balancing.
11. Implement a Red-Black tree.
12. Create a B-Tree for disk-based storage.
13. Implement a Trie with autocomplete functionality.
14. Create a segment tree for range queries.
15. Implement a Fenwick tree (Binary Indexed Tree).
16. Create a disjoint set (Union-Find) with path compression.
17. Implement a graph using adjacency list and matrix.
18. Create a minimum spanning tree using Kruskal's and Prim's algorithms.
19. Implement shortest path algorithms: Dijkstra, Bellman-Ford, Floyd-Warshall.
20. Create a topological sort using Kahn's algorithm and DFS.
21. Implement an LRU cache using a hash map + doubly linked list.
22. Create a skip list for O(log n) search.
23. Implement a bloom filter with configurable false positive rate.
24. Create a consistent hash ring for distributed caching.
25. Implement a rope data structure for efficient string concatenation.

---

## 15. Algorithms in Python

1. Implement binary search iteratively and recursively.
2. Write quicksort with in-place partitioning.
3. Implement mergesort with O(n) space optimization.
4. Create heapsort from scratch.
5. Implement counting sort, radix sort, and bucket sort.
6. Write a program to find the longest common subsequence using DP.
7. Implement the 0/1 Knapsack problem with space optimization.
8. Create a solution for the coin change problem (minimum coins).
9. Implement matrix chain multiplication using DP.
10. Write a program to find the longest palindromic substring.
11. Implement edit distance (Levenshtein distance) algorithm.
12. Create a solution for the N-Queens problem using backtracking.
13. Implement the traveling salesman problem using dynamic programming.
14. Write a program to solve Sudoku using backtracking.
15. Implement the A* pathfinding algorithm.
16. Create a regex matcher using dynamic programming.
17. Implement the KMP string matching algorithm.
18. Write a program to find strongly connected components (Kosaraju's algorithm).
19. Implement the Ford-Fulkerson method for maximum flow.
20. Create a solution for the subset sum problem.
21. Implement the activity selection problem (greedy approach).
22. Write a program for Huffman coding compression.
23. Implement the weighted interval scheduling problem.
24. Create a solution for the rod cutting problem.
25. Implement the word break problem using DP and backtracking.

---

## 16. Web Development & APIs

1. Create a REST API using Flask/FastAPI with CRUD operations.
2. Implement JWT authentication and authorization middleware.
3. Write a rate limiter middleware for a web application.
4. Create a WebSocket server for real-time communication.
5. Implement a GraphQL API with schema validation.
6. Write a custom WSGI/ASGI middleware.
7. Create a web scraper that handles pagination and rate limiting.
8. Implement an OAuth2 client for third-party authentication.
9. Write a program that consumes a paginated API and aggregates results.
10. Create a webhook handler with signature verification.
11. Implement API versioning in a web framework.
12. Write a caching middleware for API responses.
13. Create a request/response logging system for APIs.
14. Implement CORS handling for a web application.
15. Write a program that implements server-sent events (SSE).
16. Create a load balancer with health checks.
17. Implement a reverse proxy using Python.
18. Write a program that handles file uploads with progress tracking.
19. Create a REST API with HATEOAS principles.
20. Implement API request validation using Pydantic models.

---

## 17. Database & ORM

1. Write raw SQL queries for complex joins and aggregations.
2. Implement a connection pool for database connections.
3. Create an ORM-like system using metaclasses.
4. Write a program that handles database migrations.
5. Implement optimistic locking for concurrent updates.
6. Create a query builder that prevents SQL injection.
7. Write a program that implements database sharding logic.
8. Implement full-text search using SQLite.
9. Create a caching layer that sits between app and database.
10. Write a program that handles database transactions with savepoints.
11. Implement batch processing for large dataset imports.
12. Create a program that generates database schemas from Python classes.
13. Write a program that implements event sourcing.
14. Implement CQRS (Command Query Responsibility Segregation) pattern.
15. Create a database replication monitor.

---

## 18. Testing & Quality Assurance

1. Write comprehensive unit tests for a calculator class.
2. Implement property-based testing using `hypothesis`.
3. Create integration tests for a database-backed application.
4. Write mock-based tests for external API calls.
5. Implement a fixture system for test data setup.
6. Create performance benchmarks using `pytest-benchmark`.
7. Write mutation testing to verify test quality.
8. Implement code coverage analysis.
9. Create a continuous integration pipeline script.
10. Write tests for concurrent code using thread safety checks.
11. Implement snapshot testing for API responses.
12. Create load tests using `locust` or similar tools.
13. Write contract tests for microservices.
14. Implement chaos engineering tests.
15. Create visual regression tests.

---

## 19. System Design & Architecture (Python)

1. Design a URL shortener service (like bit.ly).
2. Implement a distributed task queue (like Celery).
3. Design a real-time chat application architecture.
4. Create a distributed rate limiter.
5. Implement a search autocomplete system.
6. Design a video streaming service.
7. Create a distributed logging system.
8. Implement a configuration management service.
9. Design a recommendation engine.
10. Create a distributed cache system.
11. Implement a message broker (like RabbitMQ).
12. Design a payment processing system.
13. Create a real-time analytics pipeline.
14. Implement a file storage service (like S3).
15. Design a social media feed system.

---

## 20. Advanced & Expert-Level

1. Implement a Python interpreter for a subset of Python (meta-circular).
2. Write a bytecode optimizer for Python.
3. Create a C extension module for performance-critical code.
4. Implement a JIT compiler using `numba`.
5. Write a program that modifies Python's import system.
6. Create a domain-specific language (DSL) using Python.
7. Implement a garbage collector for a simple language.
8. Write a program that uses `ctypes` to interface with C libraries.
9. Create a Python debugger using `sys.settrace`.
10. Implement a profiler using `sys.setprofile`.
11. Write a program that manipulates Python bytecode directly.
12. Create a sandboxed Python execution environment.
13. Implement a coroutine scheduler from scratch.
14. Write a program that implements green threads.
15. Create a distributed computing framework (like Ray).
16. Implement a neural network from scratch using only NumPy.
17. Write a program that uses `asyncio` to implement a protocol.
18. Create a custom Python package with Cython extensions.
19. Implement a type checker for a subset of Python.
20. Write a program that generates Python code programmatically (AST manipulation).

---

## How to Use This List

**Practice Strategy:**
- Start with **Basics** → **Strings** → **Lists** → **Dictionaries** → **OOP**
- Move to **Algorithms** and **Data Structures from Scratch**
- Tackle **Concurrency**, **Decorators/Metaclasses**, and **Memory Management**
- Finish with **System Design** and **Expert-Level** topics

**For each question:**
1. Try to solve it in 25–35 minutes (interview style)
2. Optimize for time complexity first, then space complexity
3. Write clean, Pythonic code with type hints
4. Add edge case handling and docstrings
5. Write unit tests for your solution

Would you like me to provide **detailed solutions** for any specific topic, or create a **structured 30/60/90-day practice plan** based on this list?