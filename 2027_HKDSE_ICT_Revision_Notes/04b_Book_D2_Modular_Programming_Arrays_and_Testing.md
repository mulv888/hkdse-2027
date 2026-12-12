# Book D2: Computational Thinking and Programming II — Arrays, Modularity & Testing (計算思維與程式編寫 二)

> **Paper 1 Compulsory Module D (Volume 2 of 2)** — Covers **1D Arrays & Parallel Arrays**, **All Examinable Paper 1 Array Algorithms (Max/Min/2nd Max, Frequency Counting, Linear Search, Swap/Reverse, Palindrome, Filtering)**, **Top-Down Modular Design & Structure Charts**, **Sub-programs (Functions vs. Procedures, Parameters, Scope, Built-in Modules)**, **Program Errors, Test Data Design & Debugging**, plus the exact **Paper 1 vs. Elective C Boundary Guide**.

---

## D2.1 1D Arrays (Python Lists) & Parallel Arrays (一維與平行陣列)

An **Array (陣列)** (implemented via `list` in Python) stores a collection of related items under a single identifier accessed by a **0-based index** (`0` to `len(arr) - 1`).

- **Essential List Operations:** `lst.append(x)` (add to end), `lst.insert(i, x)` (insert at index `i`), `lst.pop()` / `lst.pop(i)` (remove & return), `lst.remove(x)` (delete 1st match of value `x`), `len(lst)`, `x in lst`.
- **Parallel Arrays (平行陣列 — Classic Paper 1 Exam Pattern!):** Using two or more 1D arrays of equal length where the **same index `i`** links corresponding attributes of the same entity (e.g., `names[i]` and `scores[i]` belong to Student `i`!).

```python
names  = ["Amy", "Ben", "Chloe", "Dan"]
scores = [78,    92,    85,      92]

# Find the highest score AND print ALL students who achieved it (handles ties!)
highest = scores[0]
for s in scores:
    if s > highest:
        highest = s

for i in range(len(scores)):
    if scores[i] == highest:
        print(names[i], highest)    # Prints both Ben 92 and Dan 92!
```

---

## D2.2 Six Core Paper 1 Array Algorithms (必修六大必背演算法範本)

Master every one of these Paper 1 coding patterns — HKEAA tests them repeatedly in Section B!

```python
nums = [72, -5, 95, 64, 88, 95, 41]

# 1. Max & Min (⚠️ NEVER initialise max_val = 0 in case all numbers are negative!)
max_val = nums[0]
min_val = nums[0]
for x in nums[1:]:
    if x > max_val: max_val = x
    if x < min_val: min_val = x

# 2. Frequency Counting / Histogram Tallying via Array Indexing (O(n) direct bucket!)
# Count occurrences of integer grades 0..5
grades = [5, 3, 5, 4, 2, 5, 0, 4]
freq = [0] * 6                  # Buckets for 0, 1, 2, 3, 4, 5
for g in grades:
    freq[g] += 1                # Direct O(1) increment! Result: [1, 0, 1, 1, 2, 3]

# 3. Linear Search (線性搜尋) with Flag & Early Exit — Works on UNSORTED lists!
def linear_search(arr, target):
    found = False
    pos = -1
    i = 0
    while i < len(arr) and not found:
        if arr[i] == target:
            found = True
            pos = i
        else:
            i += 1
    return pos                  # Returns index if found, else -1

# 4. Swapping Two Values (using temp variable — standard pseudocode — or Python tuple swap)
a, b = 10, 25
temp = a; a = b; b = temp       # Classic 3-step swap (universal across pseudocode/C++/Python)
# Python shortcut: a, b = b, a

# 5. In-Place Array Reversal (two-pointer swap from both ends toward middle!)
arr = [10, 20, 30, 40, 50]
n = len(arr)
for i in range(n // 2):         # ⚠️ Loop ONLY up to n // 2 (if full n, it swaps back!)
    arr[i], arr[n - 1 - i] = arr[n - 1 - i], arr[i]
# Result: [50, 40, 30, 20, 10]

# 6. Palindrome Check (回文檢查 — e.g., "LEVEL" -> True, "HKDSE" -> False)
def is_palindrome(word):
    left, right = 0, len(word) - 1
    while left < right:
        if word[left] != word[right]:
            return False
        left += 1
        right -= 1
    return True
```

> **Exam Trap — In-Place Reversal Loop Limit:** If you write `for i in range(n):` instead of `range(n // 2)`, every pair gets swapped **TWICE**, leaving the array completely unchanged!

---

## D2.3 Modular Programming & Sub-programs (模組化設計與副程式)

### 1. Top-Down Design (由上而下設計) & Structure Charts (結構圖)
**Stepwise Refinement (逐步求精)** breaks a complex system into a hierarchy of small, single-purpose **Modules / Sub-programs** shown in a **Structure Chart**.

**Four Marking-Scheme Advantages of Modular Programming (必背四大優點):**
1. **Easier Debugging & Unit Testing:** Each module is short and tested independently, isolating bugs rapidly.
2. **Code Reusability (程式碼重用):** Common routines (e.g., `is_valid_hkid()`) are written once and reused across programs without copy-pasting.
3. **Parallel Team Development (團隊分工):** Different programmers code separate modules simultaneously once inputs/outputs are agreed.
4. **Improved Readability & Maintainability (可讀性與可維護性):** Updating one business rule requires editing only a single module.

### 2. Functions vs. Procedures, Parameters & Variable Scope

| Concept | Definition | Python / Pseudocode Example |
| :--- | :--- | :--- |
| **Function (函數)** | Sub-program that **computes and returns a value** to the caller via `return`. | `def area(r): return 3.14 * r * r` |
| **Procedure (程序)** | Sub-program that performs an action (e.g., printing a menu) and **returns no value** (`None` in Python). | `def show_menu(): print("1. Start")` |
| **Formal Parameters (形式參數)** | Placeholder variable names in the function **definition** header. | `price`, `qty` in `def calc(price, qty):` |
| **Actual Arguments (實際參數)** | Concrete values passed in when **calling** the function. | `50`, `3` in `calc(50, 3)` |
| **Local Variable (區域變數)** | Declared inside a function — exists **only during that call** and is invisible outside (prevents unintended side effects!). | `subtotal` inside `calc()` |
| **Global Variable (全域變數)** | Declared outside all functions — accessible everywhere; **minimise use** because any function can mutate it unpredictably! | `TAX_RATE = 0.10` at top of script |

> **Critical Python Sub-program Exam Traps:**
> 1. **`return` vs. `print`:** A function that ends with `print(ans)` instead of `return ans` returns **`None`**! Doing `x = f() + 10` will crash with `TypeError`!
> 2. **Global Shadowing:** Assigning `x = 5` inside a function creates a **brand-new local `x`** without altering global `x` unless `global x` is explicitly stated.
> 3. **Built-in Modules:**
>    - `import math` → `math.sqrt(x)`, `math.floor(x)`, `math.ceil(x)`, `math.pi`.
>    - `import random` → **`random.randint(1, 6)` INCLUDES BOTH `1` AND `6`!** (Unlike `range(1, 6)` which excludes `6`!)

---

## D2.4 Program Errors, Testing, Debugging & Documentation

### 1. Three Categories of Program Errors (三大程式錯誤)

| Error Type | Chinese Name | When Caught? | Cause & Concrete Python Example |
| :--- | :--- | :--- | :--- |
| **1. Syntax Error** | 語法錯誤 | Before execution (parsing/compile time) | Violates grammar rules: missing `:` in `if x > 5`, mismatched `)`, wrong indentation (`IndentationError`). Program cannot start. |
| **2. Runtime Error** | 執行時期錯誤 | **During execution** (crashes mid-run) | Legal syntax, illegal runtime action: `ZeroDivisionError` (`10 / 0`), `IndexError` (`arr[len(arr)]`), `ValueError` (`int("abc")`), `TypeError` (`"5" + 3`). |
| **3. Logic Error** | 邏輯錯誤 | **NOT flagged by Python!** Runs to completion but outputs **WRONG answer**! | Flawed algorithm/formula: `avg = a + b / 2` (missing brackets), off-by-one `range(1, n)` missing `n`, wrong `>` vs `>=`. Hardest to locate! |

### 2. Designing Complete Test Data Sets (測試數據設計 — Classic Paper 1 Question!)

Suppose a program accepts valid integer exam scores from **`0` to `100` inclusive**:

| Test Category | Chinese Name | Purpose | Recommended Test Cases | Expected Result |
| :--- | :--- | :--- | :--- | :--- |
| **Normal / Valid Data** | 正常數據 | Typical everyday inputs comfortably inside range. | `50`, `78` | Accepted & processed normally. |
| **Boundary / Extreme Data** | 邊界數據 | Exact edges of valid limits (`min`, `max`) and immediately adjacent values (`min-1`, `max+1`) to expose `<` vs `<=` off-by-one bugs! | **`0`, `100`** (valid edges);<br>**`-1`, `101`** (just outside!) | `0` & `100` accepted;<br>`-1` & `101` rejected. |
| **Abnormal / Invalid Data** | 異常／無效數據 | Completely out-of-range, wrong type, or blank inputs to verify validation & crash-resistance. | `-99`, `500`, `"ABC"`, `""`, `65.5` | Rejected cleanly with clear error message (NO crash!). |

### 3. IDE Debugging Tools & Documentation
- **Debugging Toolkit:** **Dry Run / Trace Table** (manual walkthrough), **Breakpoints (中斷點)** (pause execution at a target line), **Step Over / Step Into (單步執行)** (execute line-by-line or enter a function), **Watch Window (監看視窗)** (live variable inspection), and **Print Logging**.
- **Code Readability & Maintainability:** Meaningful variable/function names (`total_marks`, not `x1`), consistent indentation, concise inline `# comments`, modular functions, named constants.
- **Two Documentation Types:**
  - **User Manual (用戶手冊):** Installation steps, screenshots, how to operate features, FAQ & troubleshooting for **end-users**.
  - **Technical / System Documentation (技術文件):** Problem specs, IPO charts, flowcharts, structure charts, data dictionary, annotated source code, and test plans for **future developers/maintainers**.

---

## D2.5 Syllabus Boundary Map: Paper 1 (Books D1 & D2) vs. Paper 2 (Elective C)

Because you are sitting **Elective C**, knowing which topics belong to Paper 1 vs. Paper 2C keeps your revision razor-sharp:

| Topic | **Paper 1 Compulsory (Books D1 & D2)** | **Paper 2 Elective C ([Elective C Notes](07_Elective_C_Algorithm_and_Programming.md))** |
| :--- | :---: | :---: |
| Flowcharts, Pseudocode, Trace Tables, Selection, Loops & Nested Loops | ✅ Core | ✅ Advanced |
| Strings (`ord`/`chr`/slicing), 1D Arrays & Parallel Arrays | ✅ Core | ✅ Combined with 2D & DS |
| Basic Sub-programs (Functions/Procedures, Local vs. Global) | ✅ Core | ✅ Pass-by-Value vs. Reference & **Recursion** |
| **Linear Search**, Max/Min, Frequency Counting, Swap/Reverse | ✅ Core | ✅ Plus **Binary Search** & Complexity |
| **2D Arrays**, **External File Handling (CSV/Text)** | ❌ *(Elective C)* | ✅ **Core Elective C** |
| **Sorting (Bubble / Insertion / Selection / Merge)** & **Big-O** | ❌ *(Elective C)* | ✅ **Core Elective C** |
| **Data Structures (Stack, Circular Queue, Linked List)** & **Event-Driven / SDLC** | ❌ *(Elective C)* | ✅ **Core Elective C** |

---

## Book D2 Quick Revision Checklist
- [ ] Code & trace all **6 Core Paper 1 1D Array Algorithms** (Max/Min, Frequency Tally, Linear Search, Swap, In-Place Reverse `n // 2`, Palindrome) and **Parallel Arrays**.
- [ ] State all **4 Advantages of Modular Programming** and distinguish **Function vs. Procedure**, **Formal Parameters vs. Actual Arguments**, **`return` vs. `print`**, and **Local vs. Global Scope**.
- [ ] Distinguish **Syntax, Runtime, and Logic Errors**, and construct complete **Normal, Boundary (`0, 100, -1, 101`), and Abnormal** test cases.
- [ ] Explain **IDE Debugging tools** (Breakpoints, Stepping, Watch) and **User vs. Technical Documentation**.
