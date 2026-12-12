# Elective C: Algorithm and Programming (選修單元 C：演算法與程式編寫)

> **Paper 2 Elective Option C** — Advanced computational problem-solving in **Python** & **Pseudocode** for the 2027 HKDSE: **2D Arrays**, **Parameter Passing**, **Recursion**, **File Handling**, **Linear Data Structures (Stack, Circular Queue, Singly Linked List)**, **Searching & Sorting Algorithms**, **Big-O Time/Space Complexity**, **Event-Driven Programming**, and **Software Engineering / Testing**.

---

## EC1. Advanced Programming Constructs (Python & Pseudocode)

### 1.1 Two-Dimensional (2D) Arrays / Nested Lists (二維陣列)

A 2D array stores tabular data indexed as `grid[row][col]` (0-indexed in Python):

```python
# ⚠️ CLASSIC PYTHON EXAM TRAP — Shallow Copy Aliasing!
bad = [[0] * 3] * 3     # WRONG! All 3 rows point to the EXACT SAME list object!
bad[0][1] = 9           # Mutates ALL 3 rows -> [[0,9,0], [0,9,0], [0,9,0]]!

# ✅ CORRECT 2D Array Creation (List Comprehension)
rows, cols = 3, 4
grid = [[0 for c in range(cols)] for r in range(rows)]

# Row-Major Traversal (逐行遍歷 — outer loop = row, inner loop = col)
for r in range(rows):
    row_sum = 0
    for c in range(cols):
        row_sum += grid[r][c]
    print(f"Row {r} sum = {row_sum}")

# Column-Major Traversal (逐列遍歷 — outer loop = col, inner loop = row)
for c in range(cols):
    col_max = grid[0][c]
    for r in range(1, rows):
        if grid[r][c] > col_max:
            col_max = grid[r][c]
```

### 1.2 Parameter Passing: Pass-by-Value vs. Pass-by-Reference (傳值 vs. 傳址)

| Mechanism | Chinese Name | Behaviour Inside Subprogram | Python Behaviour |
| :--- | :--- | :--- | :--- |
| **Pass-by-Value** | 傳值呼叫 | Passes a **copy** of the argument's value; modifying the parameter inside the function does **NOT** affect the caller's original variable. | Behaves this way for **immutable** types (`int`, `float`, `str`, `bool`, `tuple`) when reassigned (`x = x + 1`). |
| **Pass-by-Reference** | 傳址呼叫 | Passes the **memory address (reference)** of the original variable; modifications inside the function **directly mutate** the caller's variable! | Behaves this way for **mutable** types (`list`, `dict`) when mutated in-place (e.g., `arr[0] = 99`, `arr.append(5)`). |

### 1.3 Recursion (遞歸)

A **Recursive Function (遞歸函數)** solves a problem by calling **itself** on smaller sub-instances. Every valid recursion **MUST** have:
1. **Base Case (基本情況 / 終止條件):** Directly returns an answer without further recursive calls (prevents infinite recursion and **Stack Overflow 堆疊溢出**!).
2. **Recursive Case (遞歸情況):** Calls itself with input strictly converging toward the Base Case.

```python
def factorial(n):
    if n <= 1:              # Base Case
        return 1
    return n * factorial(n - 1)   # Recursive Case

# Recursion vs. Iteration (遞歸 vs 迭代):
# • Recursion: cleaner for naturally recursive problems (Merge Sort, Trees, DFS),
#   but uses extra O(depth) Call Stack memory and function-call overhead.
# • Iteration (loops): faster and O(1) stack memory; preferred for simple linear tasks!
```

### 1.4 External File Handling (外部檔案處理 — Text & CSV)

```python
# Reading a CSV file safely ('with' auto-closes the file even if an error occurs!)
# File modes: 'r' = read, 'w' = write (OVERWRITES!), 'a' = append to end
records = []
with open("scores.csv", "r", encoding="utf-8") as f:
    header = f.readline()           # Skip header line
    for line in f:                  # Stops automatically at EOF (End of File)
        parts = line.strip().split(",")
        name, score = parts[0], int(parts[1])
        records.append((name, score))

# Writing filtered results to a new file
with open("honours.txt", "w", encoding="utf-8") as out:
    for name, score in records:
        if score >= 85:
            out.write(f"{name},{score}\n")
```

---

## EC2. Linear Data Structures (線性數據結構)

![Elective C: Stack (LIFO), Circular Queue (FIFO), Linked List Insertion, Merge Sort & Big-O](images/12_data_structures_and_algorithms.svg)

- **Static Data Structure (靜態數據結構 — fixed-size Array):** Fixed memory size allocated at creation; fast $O(1)$ random access by index, but wastes space if oversized or overflows if undersized.
- **Dynamic Data Structure (動態數據結構 — Linked List):** Grows/shrinks dynamically at runtime; zero fixed capacity limit, efficient $O(1)$ insertion/deletion once position is known, but extra memory for pointers and $O(n)$ sequential access only.

### 2.1 Stack (堆疊 — LIFO: Last-In, First-Out 後入先出)

All insertions (**`push`**) and deletions (**`pop`**) occur at ONE end called **`top`**. All basic operations run in **$O(1)$** time!
- **Real-world Applications:** Function **Call Stack (呼叫堆疊)** & recursion, Undo/Redo history, Browser Back button, Balanced Brackets validation, Postfix/RPN expression evaluation, DFS backtracking.

```python
MAX = 5
stack = [None] * MAX
top = -1                      # -1 means EMPTY stack!

def push(item):
    global top
    if top == MAX - 1:        # Check Stack Overflow BEFORE pushing!
        print("Stack Overflow!")
    else:
        top += 1              # 1. Increment top FIRST
        stack[top] = item     # 2. Store item

def pop():
    global top
    if top == -1:             # Check Stack Underflow BEFORE popping!
        print("Stack Underflow!")
        return None
    item = stack[top]         # 1. Read item FIRST
    top -= 1                  # 2. Decrement top
    return item
```

### 2.2 Queue (佇列 — FIFO: First-In, First-Out 先入先出) & Circular Queue (環形佇列)

Insertions (**`enqueue`**) happen at **`rear`**; deletions (**`dequeue`**) happen at **`front`**.
- **Applications:** Printer **Spooling**, OS CPU task scheduling, keyboard/network buffers, Breadth-First Search (BFS).
- **Classic HKDSE Question — Linear Queue "False Overflow (假溢出)":** In a fixed-array linear queue, after several `enqueue` and `dequeue` calls, `rear` reaches `MAX - 1` even though empty slots exist at the front (`0 .. front - 1`), falsely reporting "Queue Full"!
- **Solution — Circular Queue (環形佇列):** Wrap pointers around to index `0` using **Modulo arithmetic**: `rear = (rear + 1) % MAX` and `front = (front + 1) % MAX`!

```python
MAX = 6
queue = [None] * MAX
front, rear, count = 0, -1, 0   # Keeping 'count' cleanly distinguishes FULL vs EMPTY!

def enqueue(item):
    global rear, count
    if count == MAX:
        print("Queue Overflow!")
    else:
        rear = (rear + 1) % MAX  # Wrap-around formula!
        queue[rear] = item
        count += 1

def dequeue():
    global front, count
    if count == 0:
        print("Queue Underflow!")
        return None
    item = queue[front]
    front = (front + 1) % MAX    # Wrap-around formula!
    count -= 1
    return item
```

### 2.3 Singly Linked List (單向鏈結串列)

Each **Node (節點)** stores **`data`** plus a **`next` pointer** referencing the following node (the last node points to **`NULL` / `-1`**). Entry starts at **`head`**.

> **CRITICAL HKEAA Exam Trap — Insertion Pointer Order!**  
> To insert `new_node` immediately after `curr`:
> 1. **FIRST:** `new_node.next = curr.next` *(connect new node to the rest of the list!)*
> 2. **SECOND:** `curr.next = new_node` *(link `curr` to the new node!)*  
> If you reverse Steps 1 and 2, `curr.next` is overwritten before being saved — permanently **orphaning (losing) the entire remainder of the list**!

```python
# === HKEAA Parallel-Array Linked List Format (data[] & next[]) ===
# Logical list: "Amy"(2) -> "Ben"(0) -> "Eva"(3) -> NULL(-1)
data = ["Ben", "Dan", "Amy", "Eva"]
nxt  = [3,     -1,    0,     -1]
head = 2

# 1. Traversal — O(n)
curr = head
while curr != -1:
    print(data[curr], end=" -> ")
    curr = nxt[curr]
print("NULL")

# 2. Insert "Dan"(idx 1) AFTER "Ben"(idx 0) — ORDER MATTERS!
nxt[1] = nxt[0]   # Step 1 FIRST: Dan.next -> Eva (3)
nxt[0] = 1        # Step 2 NEXT:  Ben.next -> Dan (1)

# 3. Delete "Ben"(idx 0) by bypassing it from predecessor "Amy"(idx 2)
nxt[2] = nxt[0]   # Amy.next -> Dan (1)  [Ben is unlinked!]
```

#### Array vs. Linked List Comparison (Must-Know Exam Table!)

| Criterion | **Array / Python List (陣列)** | **Singly Linked List (單向鏈結串列)** |
| :--- | :--- | :--- |
| **Memory Layout** | **Contiguous (連續記憶體)** block. | **Non-contiguous** nodes scattered in memory linked by pointers. |
| **Direct Access (`arr[i]`)** | **$O(1)$** instant random access! | **$O(n)$** must traverse sequentially from `head`. |
| **Insert / Delete at Middle** | **$O(n)$** must shift subsequent elements! | **$O(1)$** pointer rewiring *(once predecessor is found)*. |
| **Memory Overhead** | Minimal (stores data only); may waste unused reserved slots. | Extra memory required per node to store the `next` pointer. |
| **Binary Search Support?** | **YES** (supports $O(1)$ mid-index lookup). | **NO** (cannot jump directly to midpoint in $O(1)$!). |

---

## EC3. Searching Algorithms (搜尋演算法)

| Criterion | **Linear Search (線性搜尋)** | **Binary Search (二分搜尋)** |
| :--- | :--- | :--- |
| **Precondition** | Works on **UNSORTED or sorted** data! | **MUST be SORTED first!** *(Throws away half the search space each step.)* |
| **Best-Case Time** | $O(1)$ (target at index `0`) | $O(1)$ (target at initial `mid`) |
| **Worst-Case Time** | **$O(n)$** (checks all $n$ items) | **$O(\log_2 n)$** — max $\lfloor \log_2 n \rfloor + 1$ comparisons! *(For $n = 1,000,000$: max **20** checks vs. 1,000,000!)* |
| **When to Prefer** | Small lists, unsorted data searched only once, or Linked Lists. | Large sorted arrays searched repeatedly. *(Note: sorting costs $O(n \log n)$, so don't sort just for ONE single search!)* |

```python
# Iterative Binary Search (二分搜尋) on ASCENDING sorted list
def binary_search(arr, target):
    low = 0
    high = len(arr) - 1
    while low <= high:                 # ⚠️ Must be <= (handles 1-element range!)
        mid = (low + high) // 2        # Integer floor division
        if arr[mid] == target:
            return mid                 # Found at index mid!
        elif arr[mid] < target:
            low = mid + 1              # Discard left half INCLUDING mid
        else:
            high = mid - 1             # Discard right half INCLUDING mid
    return -1                          # Not found
```

**Worked Binary Search Trace:** `arr = [5, 12, 18, 25, 31, 40, 56]`, `target = 40`:
- Iter 1: `low=0, high=6` → `mid=3`, `arr[3]=25 < 40` → `low = 4`
- Iter 2: `low=4, high=6` → `mid=5`, `arr[5]=40 == 40` → **Returns `5`** (only **2 comparisons**!)

---

## EC4. Sorting Algorithms (排序演算法)

### 4.1 Complete Algorithm Comparison Table (High-Yield Paper 2 Table!)

| Algorithm | Chinese Name | Best Time | Average Time | Worst Time | Extra Space | Stable? | Best Use Case / Key Trait |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **Bubble Sort** | 冒泡排序 | $O(n)$ *(w/ flag)* | $O(n^2)$ | $O(n^2)$ | $O(1)$ | Yes | Simple teaching algorithm; largest unsorted value "bubbles" to the right each pass. |
| **Insertion Sort** | 插入排序 | **$O(n)$** | $O(n^2)$ | $O(n^2)$ | $O(1)$ | Yes | **Fastest for small or nearly-sorted lists** & online streaming insertions (like sorting playing cards). |
| **Selection Sort** | 選擇排序 | $O(n^2)$ | $O(n^2)$ | $O(n^2)$ | $O(1)$ | No | Performs **at most $n - 1$ swaps total** (minimises expensive memory/disk writes). |
| **Merge Sort** | 歸併排序 | **$O(n \log n)$** | **$O(n \log n)$** | **$O(n \log n)$** | **$O(n)$** | Yes | **Divide-and-Conquer**; guaranteed $O(n \log n)$ for massive datasets, needs auxiliary merge array. |

### 4.2 Clean HKDSE Python Implementations of All 4 Sorts

```python
# 1. Optimised Bubble Sort (early-exit 'swapped' flag!)
def bubble_sort(a):
    n = len(a)
    for i in range(n - 1):
        swapped = False
        for j in range(0, n - 1 - i):   # Last i elements already in final place!
            if a[j] > a[j + 1]:
                a[j], a[j + 1] = a[j + 1], a[j]
                swapped = True
        if not swapped:                 # Already sorted -> stop early! Best case O(n)
            break

# 2. Insertion Sort (shift elements right to insert 'key' into sorted prefix)
def insertion_sort(a):
    for i in range(1, len(a)):
        key = a[i]
        j = i - 1
        while j >= 0 and a[j] > key:
            a[j + 1] = a[j]             # Shift larger element right
            j -= 1
        a[j + 1] = key                  # Insert key in gap

# 3. Selection Sort (pick index of minimum in unsorted suffix; 1 swap per pass!)
def selection_sort(a):
    n = len(a)
    for i in range(n - 1):
        min_idx = i
        for j in range(i + 1, n):
            if a[j] < a[min_idx]:
                min_idx = j
        a[i], a[min_idx] = a[min_idx], a[i]

# 4. Merge Sort (Divide-and-Conquer + Two-Pointer Merge of Sorted Sublists)
def merge(left, right):
    res, i, j = [], 0, 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:         # '<=' preserves stability!
            res.append(left[i]); i += 1
        else:
            res.append(right[j]); j += 1
    res.extend(left[i:])                # Append remaining tail
    res.extend(right[j:])
    return res

def merge_sort(a):
    if len(a) <= 1:
        return a
    mid = len(a) // 2
    return merge(merge_sort(a[:mid]), merge_sort(a[mid:]))
```

**Pass-by-Pass Trace Comparison on `[29, 10, 14, 37, 13]` (Ascending):**
- **Bubble Sort:** Pass 1 → `[10, 14, 29, 13, | 37]` · Pass 2 → `[10, 14, 13, | 29, 37]` · Pass 3 → `[10, 13, | 14, 29, 37]` · Pass 4 (no swaps → stop!).
- **Insertion Sort:** Start `[29 | 10, 14, 37, 13]` → `i=1`: `[10, 29 | 14, 37, 13]` → `i=2`: `[10, 14, 29 | 37, 13]` → `i=3`: `[10, 14, 29, 37 | 13]` → `i=4`: `[10, 13, 14, 29, 37]`.
- **Selection Sort:** `i=0` swap `29↔10`: `[10 | 29, 14, 37, 13]` → `i=1` swap `29↔13`: `[10, 13 | 14, 37, 29]` → `i=2` min is `14`: `[10, 13, 14 | 37, 29]` → `i=3` swap `37↔29`: `[10, 13, 14, 29, 37]`.

---

## EC5. Algorithm Efficiency & Big-O Complexity (時間與空間複雜度)

**Big-O Notation (大 O 符號)** describes the **worst-case asymptotic growth rate** of operations as input size $n \to \infty$, dropping constant multipliers and lower-order terms (e.g., $3n^2 + 5n + 20 \Rightarrow O(n^2)$).

**Hierarchy from FASTEST to SLOWEST:**
$$O(1) \;<\; O(\log n) \;<\; O(n) \;<\; O(n \log n) \;<\; O(n^2) \;<\; O(2^n)$$

| Complexity | Name | Recognising Pattern in Code | Example Algorithm |
| :---: | :--- | :--- | :--- |
| **$O(1)$** | Constant (常數) | Fixed steps independent of $n$ (no loops over $n$). | Array lookup `a[i]`, Stack `push`/`pop`, Queue `enqueue`/`dequeue`. |
| **$O(\log n)$** | Logarithmic (對數) | Search space / loop variable **halves** (or doubles) each iteration (`n = n // 2`). | **Binary Search**. |
| **$O(n)$** | Linear (線性) | Single loop scanning all $n$ elements once. | **Linear Search**, finding min/max/sum, Linked List traversal. |
| **$O(n \log n)$** | Linearithmic (線性對數) | Halving recursively ($\log n$ levels) doing $O(n)$ work per level. | **Merge Sort**, Python's Timsort (`sorted()`). |
| **$O(n^2)$** | Quadratic (平方) | Two **nested loops** each proportional to $n$. | **Bubble / Insertion / Selection Sort**, comparing all pairs. |
| **$O(2^n)$** | Exponential (指數) | Branching into 2 recursive calls per step without memoisation. | Naïve recursive Fibonacci `fib(n-1) + fib(n-2)`, brute-force subsets. |

> **Space–Time Trade-Off (空間換時間):** Classic HKDSE design question! Example: Checking if an array of $n$ integers (range `0..1000`) has duplicates takes **$O(n^2)$ time, $O(1)$ space** using nested loops, OR **$O(n)$ time, $O(1001)$ space** using a Boolean/frequency array `seen[val]`!

---

## EC6. Event-Driven Programming & Software Engineering Practices

### 6.1 Event-Driven Programming (事件驅動程式編寫)
Unlike purely sequential console programs that follow one fixed path from top to bottom, an **Event-Driven Program** waits inside an **Event Loop (事件循環)** and executes **Event Handlers / Callback Functions (事件處理函數)** asynchronously whenever an **Event (事件)** fires (button click, keypress, timer tick, or IoT sensor trigger such as a temperature threshold on a microcontroller / GUI app):

```python
import tkinter as tk

def on_convert():                   # Event Handler (Callback)
    c = float(entry_c.get())
    lbl_out.config(text=f"{c * 9 / 5 + 32:.1f} °F")

root = tk.Tk()
entry_c = tk.Entry(root); entry_c.pack()
tk.Button(root, text="Convert", command=on_convert).pack()  # Bind click event
lbl_out = tk.Label(root); lbl_out.pack()
root.mainloop()                     # Event Loop listening continuously
```

### 6.2 Software Development Life Cycle (SDLC, 軟件開發生命週期)
1. **Problem Definition & Feasibility Study** → 2. **System Analysis** → 3. **System Design** → 4. **Implementation (Coding)** → 5. **Testing & Debugging** → 6. **Deployment / Conversion** → 7. **Maintenance**.
- **Waterfall Model (瀑布模型):** Strict sequential phases; great for stable, well-defined requirements with strong documentation, but inflexible to mid-project requirement changes.
- **Agile / Iterative Model (敏捷／迭代模型):** Short iterative sprints delivering working prototypes with continuous user feedback; adapts rapidly to changing requirements.

### 6.3 Software Testing Strategies & System Cutover (測試策略與系統轉換)

- **Four Levels of Testing (測試四階段 — Bottom-Up):**
  1. **Unit Testing (單元測試):** Developers test each individual function/module in isolation.
  2. **Integration Testing (整合測試):** Tests interfaces and data flow when modules are combined together.
  3. **System Testing (系統測試):** Tests the complete integrated system end-to-end against functional & performance specs.
  4. **User Acceptance Testing (UAT, 用戶驗收測試):** Real end-users verify the system meets business needs before sign-off.
- **Black-Box vs. White-Box Testing:**
  - **Black-Box Testing (黑盒測試):** Tests input → output behaviour against specification **without viewing internal code** (uses Equivalence Partitioning & Boundary Value Analysis).
  - **White-Box Testing (白盒測試):** Designs test cases by **inspecting internal code logic**, aiming for **Statement, Branch, and Path Coverage** (every `if`/`else` branch exercised).
- **Four System Conversion / Cutover Methods (系統轉換方式):**
  - **Direct Cutover (直接轉換):** Old system off, new system on immediately → cheapest/fastest, **highest risk** (no fallback if bugs appear!).
  - **Parallel Running (並行運作):** Run old & new systems simultaneously and cross-check outputs → **safest**, but doubles workload & hardware cost (used in banks!).
  - **Pilot Conversion (試點轉換):** Deploy new system in **one branch/department first** before full rollout → contains risk to 1 site.
  - **Phased Conversion (分階段轉換):** Roll out **one module at a time** (e.g., billing first, then inventory) → smooth learning curve, slower overall completion.

---

## Elective C Quick Revision Checklist
- [ ] Avoid the Python 2D shallow-copy trap (`[[0]*c]*r`) and distinguish **Pass-by-Value** vs. **Pass-by-Reference**.
- [ ] Write & trace **Recursive** functions (Base Case + Recursive Case) and **Text/CSV File I/O** (`with open`, `'r'/'w'/'a'`).
- [ ] Implement and trace **Stack (`push`/`pop`)**, **Circular Queue (`(rear+1)%MAX` solving False Overflow)**, and **Singly Linked List (`data[]`/`next[]`, insertion pointer order trap!)**.
- [ ] Trace **Binary Search** (sorted requirement, max $\lfloor \log_2 n \rfloor + 1$ checks) and **Bubble / Insertion / Selection / Merge Sort** pass-by-pass.
- [ ] Identify **Big-O Time/Space Complexity** ($O(1)$ to $O(2^n)$) and design **Space–Time Trade-offs** (e.g., frequency array).
- [ ] Explain **Event-Driven Programming**, **Unit/Integration/System/UAT**, **Black-Box vs. White-Box Testing**, and **Direct/Parallel/Pilot/Phased Cutover**.
