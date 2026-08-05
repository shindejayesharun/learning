# Complete DSA Roadmap: Beginner to Advanced 🚀

---

## 📋 Phase 0: Prerequisites (1-2 Weeks)

### Programming Language Fundamentals
```
├── Variables, Data Types
├── Operators (Arithmetic, Logical, Relational, Bitwise)
├── Control Flow (if-else, switch)
├── Loops (for, while, do-while)
├── Functions/Methods
├── Arrays basics
├── Strings basics
├── Recursion basics
└── OOP concepts (Classes, Objects, Inheritance, Polymorphism)
```

### Time & Space Complexity Basics
```
├── What is Algorithm?
├── Why analyze algorithms?
├── Big O Notation (Most Important)
├── Omega Notation (Ω) - Best case
├── Theta Notation (Θ) - Average case
└── Space Complexity understanding
```

### Common Complexities (Memorize These)
```
O(1)     → Constant    → Best
O(log n) → Logarithmic → Very Good
O(n)     → Linear      → Good
O(n log n)→ Linearithmic → Fair
O(n²)    → Quadratic   → Bad
O(2ⁿ)    → Exponential → Worst
O(n!)    → Factorial   → Horrible
```

---

## 📊 Phase 1: Basic Data Structures (3-4 Weeks)

### 1.1 Arrays
```
├── Static Arrays
│   ├── Declaration & Initialization
│   ├── Accessing elements (O(1))
│   ├── Insertion & Deletion (O(n))
│   ├── Traversal
│   └── Memory layout (Contiguous)
│
├── Dynamic Arrays (Vector, ArrayList)
│   ├── How resizing works
│   ├── Amortized O(1) analysis
│   └── Capacity vs Size
│
├── Important Array Operations
│   ├── Find minimum/maximum
│   ├── Reverse an array
│   ├── Rotate array (left/right)
│   ├── Find duplicates
│   ├── Find missing number
│   ├── Merge two sorted arrays
│   └── Subarray problems
│
└── Key Problems
    ├── Two Sum
    ├── Maximum Subarray (Kadane's)
    ├── Container With Most Water
    ├── Product of Array Except Self
    └── Next Permutation
```

### 1.2 Strings
```
├── String Basics
│   ├── Immutable nature
│   ├── String vs Char Array
│   └── Common operations
│
├── Important Algorithms
│   ├── Reverse a string
│   ├── Check Palindrome
│   ├── Anagram checking
│   ├── Find first non-repeating character
│   └── Remove duplicates
│
├── Pattern Matching
│   ├── Naive Pattern Matching
│   ├── Rabin-Karp Algorithm
│   ├── KMP Algorithm (Important!)
│   └── Z-Algorithm
│
└── Key Problems
    ├── Longest Palindromic Substring
    ├── Valid Parentheses
    ├── String to Integer (atoi)
    └── Implement strStr()
```

### 1.3 Linked Lists
```
├── Singly Linked List
│   ├── Node structure
│   ├── Traversal
│   ├── Insertion (head, tail, middle)
│   ├── Deletion (head, tail, middle)
│   ├── Search
│   └── Length calculation
│
├── Doubly Linked List
│   ├── Node structure (prev, next)
│   ├── Advantages over singly
│   └── All operations
│
├── Circular Linked List
│   ├── Detection
│   └── Operations
│
├── Important Operations
│   ├── Reverse linked list (Iterative + Recursive)
│   ├── Find middle (Slow-Fast pointer)
│   ├── Detect cycle (Floyd's algorithm)
│   ├── Remove cycle
│   ├── Merge two sorted lists
│   └── Add two numbers as lists
│
└── Key Problems
    ├── Reverse Nodes in k-Group
    ├── LRU Cache (uses DLL)
    ├── Flatten Multilevel DLL
    ├── Copy List with Random Pointer
    └── Palindrome Linked List
```

### 1.4 Stacks
```
├── Stack Basics
│   ├── LIFO Principle
│   ├── Push, Pop, Peek, isEmpty
│   ├── Implementation using Array
│   └── Implementation using Linked List
│
├── Stack Applications
│   ├── Balanced Parentheses
│   ├── Infix to Postfix conversion
│   ├── Postfix evaluation
│   ├── Infix to Prefix conversion
│   └── Prefix evaluation
│
├── Monotonic Stack (Important!)
│   ├── Next Greater Element
│   ├── Previous Greater Element
│   ├── Next Smaller Element
│   ├── Stock Span Problem
│   └── Largest Rectangle in Histogram
│
└── Key Problems
    ├── Min Stack (O(1) operations)
    ├── Valid Parentheses
    ├── Daily Temperatures
    ├── Remove K Digits
    └── Online Stock Span
```

### 1.5 Queues
```
├── Basic Queue
│   ├── FIFO Principle
│   ├── Enqueue, Dequeue, Front, Rear
│   ├── Implementation using Array
│   └── Implementation using Linked List
│
├── Circular Queue
│   ├── Concept
│   ├── Implementation
│   └── Edge cases
│
├── Deque (Double Ended Queue)
│   ├── Operations
│   └── Implementation
│
├── Priority Queue
│   ├── Concept
│   ├── Min Heap as PQ
│   ├── Max Heap as PQ
│   └── Operations complexity
│
└── Key Problems
    ├── Implement Queue using Stacks
    ├── Implement Stack using Queues
    ├── First Non-Repeating Character in Stream
    ├── Sliding Window Maximum
    └── Task Scheduler
```

---

## 🌳 Phase 2: Intermediate Data Structures (3-4 Weeks)

### 2.1 Trees
```
├── Binary Tree Basics
│   ├── Terminology (Root, Leaf, Height, Depth, Level)
│   ├── Node structure
│   ├── Types of trees
│   └── Properties
│
├── Tree Traversals (MUST KNOW)
│   ├── Inorder (Left, Root, Right)
│   ├── Preorder (Root, Left, Right)
│   ├── Postorder (Left, Right, Root)
│   ├── Level Order (BFS)
│   ├── Morris Traversal (O(1) space)
│   └── Boundary Traversal
│
├── Binary Search Tree (BST)
│   ├── Properties
│   ├── Search (O(log n) avg)
│   ├── Insert
│   ├── Delete (3 cases)
│   ├── Find Min/Max
│   ├── Inorder Successor/Predecessor
│   └── Validate BST
│
├── Self-Balancing BST
│   ├── AVL Tree
│   │   ├── Balance Factor
│   │   ├── Rotations (LL, RR, LR, RL)
│   │   └── Insertion & Deletion
│   │
│   └── Red-Black Tree
│       ├── Properties
│       ├── Rotations
│       └── Insertion & Deletion
│
└── Key Problems
    ├── Maximum Depth of Binary Tree
    ├── Lowest Common Ancestor
    ├── Binary Tree Maximum Path Sum
    ├── Serialize and Deserialize Binary Tree
    ├── Construct BST from Preorder/Inorder
    ├── Binary Tree Right Side View
    └── Kth Smallest Element in BST
```

### 2.2 Heaps
```
├── Heap Basics
│   ├── Complete Binary Tree property
│   ├── Min Heap
│   ├── Max Heap
│   └── Array representation
│
├── Heap Operations
│   ├── Heapify (Build Heap) - O(n)
│   ├── Insert - O(log n)
│   ├── Extract Min/Max - O(log n)
│   ├── Peek - O(1)
│   ├── Decrease Key
│   └── Delete
│
├── Heap Applications
│   ├── Priority Queue implementation
│   ├── Heap Sort
│   ├── Find Kth smallest/largest
│   ├── Median of data stream
│   └── Merge K sorted arrays
│
└── Key Problems
    ├── Kth Largest Element
    ├── Top K Frequent Elements
    ├── Find Median from Data Stream
    ├── Merge K Sorted Lists
    └── Reorganize String
```

### 2.3 Hashing
```
├── Hash Table Basics
│   ├── Key-Value pairs
│   ├── Hash Function
│   ├── Collision handling
│   └── Load Factor
│
├── Collision Resolution Techniques
│   ├── Separate Chaining
│   │   ├── Using Linked List
│   │   └── Using BST
│   │
│   └── Open Addressing
│       ├── Linear Probing
│       ├── Quadratic Probing
│       └── Double Hashing
│
├── Hash Map Implementation Details
│   ├── Rehashing
│   ├── Internal working in Java/Python
│   └── Time complexity analysis
│
├── Important Concepts
│   ├── Two Sum problem pattern
│   ├── Counting frequencies
│   ├── Subarray sum equals K
│   └── Group Anagrams pattern
│
└── Key Problems
    ├── Two Sum
    ├── Longest Consecutive Sequence
    ├── Subarray Sum Equals K
    ├── Group Anagrams
    ├── Valid Anagram
    ├── Find Duplicate Number
    └── Count Distinct Elements
```

---

## 🔀 Phase 3: Core Algorithms (4-5 Weeks)

### 3.1 Searching Algorithms
```
├── Linear Search
│   ├── Basic implementation
│   ├── Time: O(n)
│   └── When to use
│
├── Binary Search
│   ├── Basic Binary Search
│   ├── Binary Search on Answer
│   ├── Lower Bound
│   ├── Upper Bound
│   ├── Search in Rotated Sorted Array
│   ├── Search in Nearly Sorted Array
│   └── Floor and Ceil
│
├── Ternary Search
│   ├── Concept
│   └── Unimodal functions
│
└── Key Problems
    ├── Binary Search standard
    ├── Search Insert Position
    ├── Find First and Last Position
    ├── Search in Rotated Sorted Array I & II
    ├── Koko Eating Bananas
    ├── Split Array Largest Sum
    ├── Median of Two Sorted Arrays
    └── Minimum in Rotated Sorted Array
```

### 3.2 Sorting Algorithms
```
├── Comparison Based Sorting
│   ├── Bubble Sort
│   │   ├── How it works
│   │   ├── Optimized version
│   │   ├── Time: O(n²), Space: O(1)
│   │   └── Stable: Yes
│   │
│   ├── Selection Sort
│   │   ├── How it works
│   │   ├── Time: O(n²), Space: O(1)
│   │   └── Stable: No
│   │
│   ├── Insertion Sort
│   │   ├── How it works
│   │   ├── Time: O(n²), Space: O(1)
│   │   ├── Stable: Yes
│   │   └── Best for nearly sorted
│   │
│   ├── Merge Sort
│   │   ├── Divide and Conquer
│   │   ├── How it works
│   │   ├── Time: O(n log n), Space: O(n)
│   │   ├── Stable: Yes
│   │   └── Linked List sorting
│   │
│   ├── Quick Sort
│   │   ├── Divide and Conquer
│   │   ├── Partition schemes (Lomuto, Hoare)
│   │   ├── Time: O(n log n) avg, O(n²) worst
│   │   ├── Space: O(log n)
│   │   ├── Stable: No
│   │   └── Randomized Quick Sort
│   │
│   └── Heap Sort
│       ├── Using Max Heap
│       ├── Time: O(n log n), Space: O(1)
│       └── Stable: No
│
├── Non-Comparison Based Sorting
│   ├── Counting Sort
│   │   ├── When to use
│   │   ├── Time: O(n + k)
│   │   └── Stable version
│   │
│   ├── Radix Sort
│   │   ├── LSD Radix Sort
│   │   ├── Time: O(d * (n + k))
│   │   └── For integers/strings
│   │
│   └── Bucket Sort
│       ├── When to use
│       └── Time: O(n + k) avg
│
└── Sorting Stability Comparison Table
    ┌─────────────────┬────────┬────────┬─────────┐
    │ Algorithm       │ Time   │ Space  │ Stable  │
    ├─────────────────┼────────┼────────┼─────────┤
    │ Bubble Sort     │ O(n²)  │ O(1)   │ Yes     │
    │ Selection Sort  │ O(n²)  │ O(1)   │ No      │
    │ Insertion Sort  │ O(n²)  │ O(1)   │ Yes     │
    │ Merge Sort      │ O(nlogn)│ O(n)  │ Yes     │
    │ Quick Sort      │ O(nlogn)│ O(logn)│ No     │
    │ Heap Sort       │ O(nlogn)│ O(1)  │ No      │
    │ Counting Sort   │ O(n+k) │ O(k)   │ Yes     │
    │ Radix Sort      │ O(d(n+k))│ O(n+k)│ Yes    │
    └─────────────────┴────────┴────────┴─────────┘
```

### 3.3 Recursion & Backtracking
```
├── Recursion
│   ├── Base Case & Recursive Case
│   ├── Call Stack visualization
│   ├── Tree Recursion
│   ├── Tail Recursion
│   ├── Head vs Tail Recursion
│   └── Recursion to Iteration conversion
│
├── Backtracking
│   ├── What is Backtracking?
│   ├── When to use?
│   ├── Template/Pattern
│   └── Pruning techniques
│
├── Classic Backtracking Problems
│   ├── N-Queens Problem
│   ├── Sudoku Solver
│   ├── Rat in a Maze
│   ├── Word Search
│   ├── Combination Sum I, II, III
│   ├── Permutations
│   ├── Subsets (Power Set)
│   ├── Letter Combinations of Phone Number
│   ├── Palindrome Partitioning
│   └── Generate Parentheses
│
└── Key Problems
    ├── Subset Sum Problem
    ├── Knight's Tour
    ├── M-Coloring Problem
    ├── Print All Permutations
    └── Combination Sum problems
```

### 3.4 Greedy Algorithms
```
├── Greedy Strategy
│   ├── What is Greedy?
│   ├── When Greedy works?
│   ├── Greedy vs Dynamic Programming
│   └── Greedy choice property
│
├── Classic Greedy Problems
│   ├── Activity Selection Problem
│   ├── Fractional Knapsack
│   ├── Job Sequencing Problem
│   ├── Huffman Coding
│   ├── Minimum Spanning Tree
│   │   ├── Kruskal's Algorithm
│   │   └── Prim's Algorithm
│   ├── Dijkstra's Shortest Path
│   └── Interval Problems
│
├── Interval Problems (Very Common)
│   ├── Merge Intervals
│   ├── Insert Interval
│   ├── Non-overlapping Intervals
│   ├── Meeting Rooms I, II
│   └── Minimum Number of Arrows
│
└── Key Problems
    ├── Jump Game I, II
    ├── Gas Station
    ├── Assign Cookies
    ├── Minimum Platforms
    ├── Candy
    └── Partition Labels
```

---

## 🔁 Phase 4: Dynamic Programming (4-5 Weeks)

### 4.1 DP Fundamentals
```
├── What is Dynamic Programming?
│   ├── Overlapping Subproblems
│   ├── Optimal Substructure
│   └── When to use DP?
│
├── Approaches
│   ├── Top-Down (Memoization)
│   │   ├── Recursion + Caching
│   │   ├── Pros and Cons
│   │   └── Implementation
│   │
│   └── Bottom-Up (Tabulation)
│       ├── Iterative approach
│       ├── Space optimization
│       └── Implementation
│
├── DP Patterns Recognition
│   ├── 1D DP
│   ├── 2D DP
│   ├── String DP
│   ├── Subset/Knapsack DP
│   ├── Tree DP
│   ├── Interval DP
│   ├── Bitmask DP
│   └── DP on Graphs
```

### 4.2 1D DP Problems
```
├── Fibonacci Series
├── Climbing Stairs
├── Min Cost Climbing Stairs
├── House Robber I, II
├── Coin Change
├── Decode Ways
├── Longest Increasing Subsequence (LIS)
├── Partition Equal Subset Sum
├── Word Break
└── Palindrome Partitioning II (Min Cuts)
```

### 4.3 2D DP Problems
```
├── Unique Paths I, II
├── Minimum Path Sum
├── Triangle (Minimum Path)
├── Longest Common Subsequence (LCS)
├── Edit Distance
├── Longest Palindromic Subsequence
├── Matrix Chain Multiplication
├── Burst Balloons
├── Cherry Pickup
└── Out of Boundary Paths
```

### 4.4 Knapsack Problems
```
├── 0/1 Knapsack
│   ├── Basic version
│   ├── Subset Sum
│   ├── Equal Subset Sum Partition
│   └── Count of subsets with given sum
│
├── Unbounded Knapsack
│   ├── Basic version
│   ├── Coin Change (Min coins)
│   ├── Coin Change II (Count ways)
│   └── Rod Cutting Problem
│
└── Variations
    ├── Target Sum
    ├── Minimum Subset Sum Difference
    └── Number of subsets with given difference
```

### 4.5 String DP
```
├── Longest Common Subsequence
├── Longest Palindromic Subsequence
├── Longest Palindromic Substring
├── Edit Distance
├── Wildcard Matching
├── Regular Expression Matching
├── Shortest Common Supersequence
├── Print LCS
├── Distinct Subsequences
└── Interleaving String
```

### 4.6 Advanced DP
```
├── Tree DP
│   ├── Diameter of Binary Tree
│   ├── House Robber III
│   ├── Binary Tree Maximum Path Sum
│   └── Minimum Time to Burn Tree
│
├── Interval DP
│   ├── Matrix Chain Multiplication
│   ├── Burst Balloons
│   ├── Minimum Cost to Merge Stones
│   └── Strange Printer
│
├── Bitmask DP
│   ├── Traveling Salesman Problem
│   ├── Minimum Number of Work Sessions
│   └── Smallest Sufficient Team
│
└── DP on Grid with States
    ├── Knight Probability in Chessboard
    ├── Dungeon Game
    └── Cherry Pickup II
```

---

## 🕸️ Phase 5: Advanced Data Structures (3-4 Weeks)

### 5.1 Graphs
```
├── Graph Basics
│   ├── Types: Directed, Undirected, Weighted
│   ├── Representation
│   │   ├── Adjacency Matrix
│   │   ├── Adjacency List
│   │   └── Edge List
│   └── Terminology
│
├── Graph Traversals
│   ├── BFS (Breadth First Search)
│   │   ├── Algorithm
│   │   ├── Level order traversal
│   │   ├── Shortest path in unweighted
│   │   └── Applications
│   │
│   └── DFS (Depth First Search)
│       ├── Algorithm (Recursive)
│       ├── Algorithm (Iterative with Stack)
│       ├── Topological Sort
│       └── Applications
│
├── Shortest Path Algorithms
│   ├── BFS (Unweighted)
│   ├── Dijkstra's (Weighted, No negative)
│   ├── Bellman-Ford (With negative weights)
│   └── Floyd-Warshall (All pairs shortest path)
│
├── Minimum Spanning Tree
│   ├── Kruskal's Algorithm (Union-Find)
│   ├── Prim's Algorithm (Priority Queue)
│   └── When to use which?
│
├── Topological Sort
│   ├── Using DFS
│   ├── Using BFS (Kahn's Algorithm)
│   └── Cycle Detection
│
├── Strongly Connected Components
│   ├── Kosaraju's Algorithm
│   └── Tarjan's Algorithm
│
├── Union-Find (Disjoint Set Union)
│   ├── Find operation
│   ├── Union operation
│   ├── Path Compression
│   ├── Union by Rank/Size
│   └── Applications
│
└── Key Problems
    ├── Number of Islands
    ├── Clone Graph
    ├── Course Schedule I, II
    ├── Word Ladder I, II
    ├── Surrounded Regions
    ├── Pacific Atlantic Water Flow
    ├── Critical Connections (Bridges)
    ├── Cheapest Flights Within K Stops
    ├── Network Delay Time
    └── Alien Dictionary
```

### 5.2 Tries (Prefix Trees)
```
├── Trie Basics
│   ├── Node structure
│   ├── Insert operation
│   ├── Search operation
│   ├── StartsWith operation
│   └── Delete operation
│
├── Trie Variations
│   ├── Compressed Trie
│   ├── Suffix Trie
│   └── Ternary Search Trie
│
├── Applications
│   ├── Autocomplete system
│   ├── Spell checker
│   ├── IP Routing
│   └── T9 Dictionary
│
└── Key Problems
    ├── Implement Trie
    ├── Word Search II
    ├── Longest Word in Dictionary
    ├── Replace Words
    ├── Design Add and Search Words
    ├── Concatenated Words
    └── Palindrome Pairs
```

### 5.3 Segment Trees
```
├── Segment Tree Basics
│   ├── What is Segment Tree?
│   ├── Structure
│   ├── Building - O(n)
│   ├── Query - O(log n)
│   └── Update - O(log n)
│
├── Operations
│   ├── Range Sum Query
│   ├── Range Minimum Query
│   ├── Range Maximum Query
│   └── Lazy Propagation
│
├── Lazy Propagation
│   ├── Why needed?
│   ├── How it works?
│   └── Range Updates
│
└── Key Problems
    ├── Range Sum Query - Mutable
    ├── Range Minimum Query
    ├── Count of Smaller Numbers After Self
    ├── The Number of Weak Characters
    └── Create Sorted Array through Instructions
```

### 5.4 Binary Indexed Tree (Fenwick Tree)
```
├── BIT Basics
│   ├── What is BIT?
│   ├── Structure
│   ├── How it differs from Segment Tree
│   └── When to use?
│
├── Operations
│   ├── Point Update - O(log n)
│   ├── Prefix Sum Query - O(log n)
│   ├── Range Sum Query
│   └── Range Update Point Query
│
└── Key Problems
    ├── Range Sum Query - Mutable
    ├── Count of Smaller Numbers After Self
    ├── Reverse Pairs
    └── Find the Number of Good Pairs
```

### 5.5 Advanced Structures
```
├── Disjoint Set Union (Union-Find)
│   ├── Already covered, but practice more
│
├── Sparse Table
│   ├── For range queries (RMQ)
│   ├── O(1) query, O(n log n) build
│   └── No updates
│
├── Suffix Array
│   ├── Construction
│   ├── Applications
│   └── LCP Array
│
├── Sqrt Decomposition
│   ├── Concept
│   ├── When Segment Tree is overkill
│   └── Applications
│
└── Heavy Light Decomposition
    ├── Concept
    ├── Path queries in trees
    └── Applications
```

---

## 🎯 Phase 6: Problem Solving Patterns (2-3 Weeks)

### 6.1 Sliding Window
```
├── Fixed Size Window
│   ├── Maximum sum of k consecutive elements
│   ├── First negative in every window of size k
│   └── Average of all subarrays of size k
│
├── Variable Size Window
│   ├── Longest substring without repeating chars
│   ├── Longest subarray with sum k
│   ├── Minimum window substring
│   └── Maximum size subarray sum equals k
│
└── Key Problems
    ├── Best Time to Buy and Sell Stock (variants)
    ├── Permutation in String
    ├── Find All Anagrams in a String
    ├── Minimum Window Substring
    ├── Longest Repeating Character Replacement
    └── Subarrays with K Different Integers
```

### 6.2 Two Pointers
```
├── Same Direction
│   ├── Remove duplicates from sorted array
│   ├── Move zeros
│   └── Remove element
│
├── Opposite Direction
│   ├── Two Sum II (sorted)
│   ├── Container With Most Water
│   ├── Trapping Rain Water
│   └── 3Sum, 4Sum
│
└── Key Problems
    ├── Valid Palindrome II
    ├── Merge Sorted Arrays
    ├── Squares of Sorted Array
    ├── Boats to Save People
    └── Subarray Product Less Than K
```

### 6.3 Fast & Slow Pointers
```
├── Applications
│   ├── Cycle Detection
│   ├── Find Middle of Linked List
│   ├── Find Duplicate Number
│   ├── Happy Number
│   └── Palindrome Linked List
│
└── Pattern
    ├── Move fast by 2, slow by 1
    ├── When they meet, there's a cycle
    └── Reset one to head, move both by 1
```

### 6.4 Merge Intervals
```
├── Pattern
│   ├── Sort intervals by start time
│   ├── Compare with last merged
│   └── Merge or add new
│
└── Key Problems
    ├── Merge Intervals
    ├── Insert Interval
    ├── Non-overlapping Intervals
    ├── Meeting Rooms
    ├── Meeting Rooms II
    └── Minimum Number of Arrows to Burst Balloons
```

### 6.5 Cyclic Sort
```
├── Pattern
│   ├── For arrays with numbers 1 to n
│   ├── Place each number at correct index
│   └── O(n) time, O(1) space
│
└── Key Problems
    ├── Find the Missing Number
    ├── Find All Numbers Disappeared
    ├── Find the Duplicate Number
    ├── Find All Duplicates
    ├── Set Mismatch
    └── First Missing Positive
```

### 6.6 Top K Elements
```
├── Pattern
│   ├── Use Min Heap for K largest
│   ├── Use Max Heap for K smallest
│   └── O(n log k) time
│
└── Key Problems
    ├── Kth Largest Element
    ├── Top K Frequent Elements
    ├── K Closest Points to Origin
    ├── Sort Characters By Frequency
    └── Find K Pairs with Smallest Sums
```

### 6.7 Matrix Traversal
```
├── Spiral Traversal
├── Diagonal Traversal
├── Boundary Traversal
├── Wave Form Traversal
└── Snake Pattern
```

### 6.8 Subsets
```
├── Pattern
│   ├── Start with empty subset
│   ├── For each element, add to all existing subsets
│   └── Or use bitmask
│
└── Key Problems
    ├── Subsets
    ├── Subsets with Duplicates
    ├── Permutations
    ├── Permutations with Duplicates
    ├── Combination Sum
    └── Letter Combinations of Phone Number
```

### 6.9 Modified Binary Search
```
├── Search in Rotated Sorted Array
├── Find Minimum in Rotated Sorted Array
├── Search in Nearly Sorted Array
├── Floor and Ceiling of Number
├── Next Letter (Alphabet)
├── Single Element in Sorted Array
└── Peak Element
```

### 6.10 K-way Merge
```
├── Pattern
│   ├── Use Min Heap
│   ├── Push first elements of all arrays
│   ├── Pop min, add next from same array
│   └── O(n log k) time
│
└── Key Problems
    ├── Merge K Sorted Lists
    ├── Merge K Sorted Arrays
    ├── Kth Smallest Number in M Sorted Lists
    ├── Find K Pairs with Smallest Sums
    └── Kth Smallest Element in Sorted Matrix
```

---

## ⚔️ Phase 7: Advanced Algorithms (2-3 Weeks)

### 7.1 Advanced Graph Algorithms
```
├── Network Flow
│   ├── Ford-Fulkerson
│   ├── Edmonds-Karp
│   └── Dinic's Algorithm
│
├── Bipartite Graph
│   ├── Checking Bipartite (BFS/DFS)
│   ├── Maximum Bipartite Matching
│   └── Hungarian Algorithm
│
├── Minimum Cut
│   └── Max-Flow Min-Cut Theorem
│
├── Strongly Connected Components
│   ├── Kosaraju's Algorithm
│   └── Tarjan's Algorithm
│
└── Articulation Points & Bridges
    └── Tarjan's Algorithm
```

### 7.2 String Algorithms
```
├── Pattern Matching
│   ├── KMP Algorithm
│   ├── Rabin-Karp Algorithm
│   ├── Z-Algorithm
│   └── Aho-Corasick (Multiple patterns)
│
├── Suffix Structures
│   ├── Suffix Array
│   ├── Suffix Tree
│   └── LCP Array
│
└── Other
    ├── Manacher's Algorithm (Palindrome)
    ├── Rolling Hash
    └── String Hashing
```

### 7.3 Mathematical Algorithms
```
├── Number Theory
│   ├── GCD & LCM (Euclidean)
│   ├── Extended Euclidean
│   ├── Modular Arithmetic
│   ├── Modular Inverse
│   ├── Fermat's Little Theorem
│   └── Chinese Remainder Theorem
│
├── Prime Numbers
│   ├── Sieve of Eratosthenes
│   ├── Segmented Sieve
│   ├── Prime Factorization
│   └── Euler's Totient Function
│
├── Combinatorics
│   ├── nCr, nPr
│   ├── Pascal's Triangle
│   ├── Inclusion-Exclusion
│   └── Catalan Numbers
│
└── Other
    ├── Fast Exponentiation
    ├── Matrix Exponentiation
    ├── Fibonacci in O(log n)
    └── Gaussian Elimination
```

### 7.4 Computational Geometry
```
├── Basics
│   ├── Point, Line, Line Segment
│   ├── Vector operations
│   └── Convex Hull
│
├── Algorithms
│   ├── Graham Scan
│   ├── Andrew's Monotone Chain
│   ├── Line Intersection
│   └── Closest Pair of Points
│
└── Key Problems
    ├── Convex Hull
    ├── Line Segment Intersection
    ├── Area of Polygon
    └── Point in Polygon
```

---

## 📅 Phase 8: Practice & Mastery (Ongoing)

### 8.1 Practice Strategy
```
Week 1-2:   Arrays + Strings (30 problems each)
Week 3-4:   Linked Lists + Stacks + Queues (20 each)
Week 5-6:   Trees + Heaps (30 each)
Week 7-8:   Hashing + Two Pointers (20 each)
Week 9-10:  Sliding Window + Binary Search (20 each)
Week 11-13: Graphs (40 problems)
Week 14-17: Dynamic Programming (60 problems)
Week 18-20: Advanced Topics + Mixed Practice
```

### 8.2 Problem Difficulty Progression
```
Level 1: Easy (Build confidence)
    └── 100-150 problems

Level 2: Medium (Core practice)
    └── 200-250 problems

Level 3: Hard (Challenge yourself)
    └── 50-75 problems

Total: 350-475 quality problems
```

### 8.3 Company-Wise Preparation
```
┌─────────────────┬──────────────────────────────────┐
│ Company         │ Focus Areas                       │
├─────────────────┼──────────────────────────────────┤
│ Google          │ Graphs, DP, Trees, Arrays        │
│ Meta           │ Arrays, Strings, Trees, DP        │
│ Amazon         │ Trees, Graphs, Arrays, LL         │
│ Microsoft      │ Arrays, Strings, LL, Trees        │
│ Apple          │ Arrays, Strings, Trees, DP        │
│ Netflix        │ System Design + Core DSA          │
│ Uber           │ Graphs, Trees, Arrays             │
│ Goldman Sachs  │ Arrays, DP, Math, LL              │
│ Service Now    │ Arrays, Strings, Trees, HashMap   │
│ TCS/Wipro/etc  │ Arrays, Strings, Basic DS         │
└─────────────────┴──────────────────────────────────┘
```

---

## 📚 Resources

### Platforms for Practice
```
├── LeetCode (Primary)
│   ├── Start with Top Interview 150
│   ├── Then LeetCode 75
│   ├── Company-specific lists
│   └── Weekly contests
│
├── GeeksforGeeks
│   ├── For theory and standard problems
│   ├── Company-wise practice
│   └── Interview experiences
│
├── Codeforces
│   ├── For competitive programming
│   ├── Problem rating system
│   └── Contests
│
├── InterviewBit
│   ├── Structured learning path
│   └── Company-specific lists
│
└── HackerRank
    ├── Basic to intermediate
    └── Interview preparation kit
```

### Learning Resources
```
├── YouTube Channels
│   ├── NeetCode (⭐ Highly Recommended)
│   ├── Striver's SDE Sheet
│   ├── Abdul Bari (for concepts)
│   ├── take U forward
│   ├── Nick White (problem explanations)
│   └── Back To Back SWE
│
├── Books
│   ├── Introduction to Algorithms (CLRS)
│   ├── Cracking the Coding Interview
│   ├── Grokking Algorithms
│   ├── Algorithm Design Manual
│   └── Competitive Programming 3
│
├── Online Courses
│   ├── Coursera: Algorithms Specialization (Stanford)
│   ├── Udemy: Master the Coding Interview
│   ├── NPTEL: Data Structures (IIT)
│   └── freeCodeCamp DSA course
│
└── Important Sheets/Lists
    ├── Striver's SDE Sheet (190 problems)
    ├── NeetCode 150
    ├── Blind 75
    ├── Grind 75
    └── Sean Prashad's LeetCode Patterns
```

---

## ✅ Daily Study Routine Template

```
┌─────────────────────────────────────────────────────────┐
│ DAILY SCHEDULE (2-3 Hours)                              │
├─────────────────────────────────────────────────────────┤
│ 30 min  → Learn new concept (Video/Article)            │
│ 30 min  → Understand implementation (Code it yourself) │
│ 60 min  → Solve 2-3 related problems                   │
│ 15 min  → Review mistakes and optimize                  │
│ 15 min  → Note down learnings                          │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│ WEEKLY ROUTINE                                          │
├─────────────────────────────────────────────────────────┤
│ Mon-Fri → Learn + Practice (1 topic)                   │
│ Saturday → Revision + Contest participation            │
│ Sunday   → Rest or Light revision                      │
└─────────────────────────────────────────────────────────┘
```

---

## 🚨 Common Mistakes to Avoid

```
❌ Don't jump to solutions immediately
❌ Don't memorize solutions
❌ Don't skip basics for fancy problems
❌ Don't ignore time complexity analysis
❌ Don't only do easy problems
❌ Don't use same approach for every problem
❌ Don't skip revision
❌ Don't compare your progress with others

✅ Understand the problem completely first
✅ Try to solve for 20-30 minutes before looking
✅ Learn patterns, not individual problems
✅ Revisit problems after 1-2 weeks
✅ Track your progress
✅ Explain solutions to others (Rubber duck method)
✅ Focus on quality over quantity
```

---

## 📊 Progress Tracking Template

```
Topic          | Problems Done | Confidence (1-5) | Last Revised
---------------|---------------|-------------------|--------------
Arrays         |      /30      |        /5         |   __/__/____
Strings        |      /25      |        /5         |   __/__/____
Linked Lists   |      /20      |        /5         |   __/__/____
Stacks/Queues  |      /15      |        /5         |   __/__/____
Trees          |      /30      |        /5         |   __/__/____
Heaps          |      /15      |        /5         |   __/__/____
Hashing        |      /20      |        /5         |   __/__/____
Graphs         |      /40      |        /5         |   __/__/____
DP             |      /60      |        /5         |   __/__/____
Greedy         |      /20      |        /5         |   __/__/____
Binary Search  |      /20      |        /5         |   __/__/____
Tries          |      /10      |        /5         |   __/__/____
```

---

## 🎯 Final Tips

1. **Consistency > Intensity**: 2 hours daily > 14 hours on weekend
2. **Solve, Don't Watch**: Code yourself first
3. **One Platform Focus**: Stick to LeetCode primarily
4. **Follow a Sheet**: NeetCode 150 or Striver's SDE Sheet
5. **Mock Interviews**: Practice with peers or platforms
6. **Think Out Loud**: Important for interviews

---

**Estimated Total Time: 4-6 months (consistent study)**

Would you like me to:
1. Expand any specific section?
2. Provide problem links for any topic?
3. Create a weekly detailed plan?
4. Add coding examples for any concept?