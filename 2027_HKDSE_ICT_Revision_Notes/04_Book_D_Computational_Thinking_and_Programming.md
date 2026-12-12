# Book D: Computational Thinking and Programming (計算思維與程式編寫)

> **Paper 1 Compulsory Module D** — Massively expanded in the revised 2025–2027 HKDSE ICT syllabus (~48 hours). Covers computational thinking, modular design, **flowcharts**, **pseudocode**, **control structures**, **trace tables (dry runs)**, core **Python** programming (data types, operators, strings, 1D lists, functions, scope), and systematic **testing & debugging**.

---

## D1. Computational Thinking & Problem Formulation (計算思維與問題分析)

### 1.1 Four Pillars of Computational Thinking (計算思維四大支柱)

![Book D: Computational Thinking Pillars, Flowchart Symbols & Control Structures](images/09_flowchart_symbols_and_control_structures.svg)

1. **Decomposition (問題分解):** Breaking a large, complex problem into smaller, manageable sub-problems that can be solved and tested independently.
2. **Pattern Recognition (模式識別):** Spotting similarities, trends, and recurring logic across sub-problems so reusable loops or functions can replace duplicated code.
3. **Abstraction (抽象化):** Filtering out irrelevant real-world details and focusing only on the essential attributes and rules needed to model the problem (e.g., an MTR route map hides exact street turns and shows only stations and interchanges).
4. **Algorithm Design (演算法設計):** Formulating a finite, unambiguous, step-by-step procedure that transforms valid inputs into the required output.

### 1.2 Problem Analysis, Top-Down Design & Modularity
- **IPO Chart (輸入–處理–輸出表):** Explicitly lists all **Inputs**, **Processing steps/rules**, and **Outputs** before writing a single line of code.
- **Top-Down Design / Stepwise Refinement (由上而下設計／逐步求精):** Starts from the main system goal and repeatedly subdivides it into finer **Modules / Subprograms (模組／副程式)** visualised in a **Structure Chart (結構圖)**.
- **Four Marking-Scheme Advantages of Modular Programming (模組化設計四大優點):**
  1. **Easier Debugging & Testing:** Each small module can be unit-tested independently; errors are isolated quickly.
  2. **Code Reusability (程式碼重用):** Common functions (e.g., `validate_date()`) can be called repeatedly without copy-pasting.
  3. **Team Collaboration (團隊分工):** Multiple programmers can develop different modules concurrently once interfaces (parameters/return values) are agreed.
  4. **Improved Readability & Maintainability (可讀性與可維護性):** Changes to one rule (e.g., new tax rate) only need to be updated inside one module.

---

## D2. Algorithm Design: Flowcharts, Pseudocode & Control Structures

### 2.1 Three Fundamental Control Structures (三大控制結構)

Every computable algorithm can be constructed from just three structures:
1. **Sequence (順序結構):** Statements execute strictly one after another in order from top to bottom.
2. **Selection / Branching (選擇結構):** Chooses between alternative paths based on a Boolean condition (`if` / `if-else` / `if-elif-else` / nested `if`).
3. **Iteration / Repetition (迴圈／重複結構):** Repeats a block of statements until a condition changes:

| Loop Type | Pseudocode | Python Equivalent | Runs How Many Times? | Best Use Case |
| :--- | :--- | :--- | :---: | :--- |
| **Count-Controlled Loop (計數式迴圈)** | `FOR i ← 1 TO 10 STEP 1` | `for i in range(1, 11):` | Exact known count ($N$ times) | Traversing arrays/lists, fixed repetitions. |
| **Pre-Test Loop (前測式迴圈)** | `WHILE cond DO ... ENDWHILE` | `while cond:` | **0 or more times** *(skips body if initially False)* | Reading until a **Sentinel Value (哨兵值)** like `-1`, unknown count. |
| **Post-Test Loop (後測式迴圈)** | `REPEAT ... UNTIL stop_cond` | `while True:`<br>`    ...`<br>`    if stop_cond: break` | **At least 1 time** *(body executes BEFORE condition check!)* | Menu prompts and input validation loops that must prompt at least once. |

> **Exam Trap — `WHILE` vs. `REPEAT...UNTIL` Logic Inversion!**  
> `WHILE` loops **while the condition is TRUE** (stops when False).  
> `REPEAT...UNTIL` loops **while the condition is FALSE** (stops when **TRUE**)!  
> Example: Accepting only marks in `0..100`:
> - **Pre-test (`WHILE`):** `while mark < 0 or mark > 100:` *(keep looping while INVALID)*
> - **Post-test (`REPEAT...UNTIL`):** `REPEAT input mark UNTIL mark >= 0 AND mark <= 100` *(stop once VALID)*

### 2.2 Dry Run & Trace Tables (乾跑與追蹤表)

A **Trace Table (追蹤表)** records the exact value of every variable, loop counter, condition, and printed output step-by-step to verify an algorithm manually without a computer.

#### Worked HKDSE Trace Table Example
Trace the following algorithm for input `n = 4`:
```python
s = 0
i = 1
while i <= 4:
    if i % 2 == 1:
        s = s + i * 2
    else:
        s = s - i
    i = i + 1
print(s)
```

| Step | `i` | `i <= 4` | `i % 2 == 1` | `s` | Output |
| :---: | :---: | :---: | :---: | :---: | :---: |
| Init | `1` | — | — | `0` | — |
| Iter 1 | `1 → 2` | `True` | `True` (`1%2==1`) | `0 + 2 = 2` | — |
| Iter 2 | `2 → 3` | `True` | `False` (`2%2==0`) | `2 - 2 = 0` | — |
| Iter 3 | `3 → 4` | `True` | `True` (`3%2==1`) | `0 + 6 = 6` | — |
| Iter 4 | `4 → 5` | `True` | `False` (`4%2==0`) | `6 - 4 = 2` | — |
| Exit | `5` | `False` | — | `2` | **`2`** |

> **5\*\* Tracing Discipline:** Always record the **final loop counter value AFTER exit** (`i = 5`, not `4`!) — HKEAA frequently awards marks specifically for showing the terminating counter value!

---

## D3. Core Programming in Python (2027 HKDSE Primary Language)

### 3.1 Data Types, Type Casting & Naming Rules

| Python Type | Keyword | Description & Examples |
| :--- | :---: | :--- |
| **Integer (整數)** | `int` | Whole numbers of arbitrary precision: `-42`, `0`, `2027`. |
| **Floating-Point (浮點數)** | `float` | Numbers with decimal parts: `3.14`, `-0.5`, `5.0`. *(Note: binary floating-point rounding means `0.1 + 0.2 == 0.30000000000000004`!)* |
| **String (字串)** | `str` | Immutable sequence of Unicode characters: `"HKDSE"`, `'6A'`. |
| **Boolean (布爾值)** | `bool` | Strictly `True` or `False` (capitalised!). |
| **List / 1D Array (串列／陣列)** | `list` | Ordered, mutable, 0-indexed sequence: `[85, 92, 78]`. |

- **CRITICAL `input()` Trap:** `input()` in Python **ALWAYS returns a `str` (string)**! You MUST cast with `int(input())` or `float(input())` before arithmetic, otherwise `"5" + "3"` concatenates to `"53"` instead of `8`!
- **Identifier Naming Rules:** Must start with a letter or `_`, contain only letters/digits/`_`, no spaces, case-sensitive (`score != Score`), and cannot be a reserved keyword (`if`, `for`, `def`, `class`, `return`, `and`, `or`, `not`).

### 3.2 Operators & Precedence (運算子與優先次序)

| Category | Operators | Key Python Exam Traps |
| :--- | :--- | :--- |
| **Arithmetic (算術)** | `**` (power) → `*`, `/`, `//`, `%` → `+`, `-` | • `/` **ALWAYS returns a `float`** (`10 / 2 == 5.0`)!<br>• `//` is **Floor / Integer Division (整數除法)** (`7 // 2 == 3`, **`-7 // 2 == -4`** — rounds toward $-\infty$!).<br>• `%` is **Modulo / Remainder (取餘數)** (`7 % 2 == 1`; great for even/odd `n % 2 == 0`, last digit `n % 10`, cyclic wrap-around!). |
| **Relational (關係)** | `==`, `!=`, `<`, `<=`, `>`, `>=` | `=` is **assignment**; `==` is **equality comparison**! Python supports chained comparisons: `0 <= x <= 100`. |
| **Logical (邏輯)** | `not` → `and` → `or` *(strict precedence!)* | **Short-Circuit Evaluation (短路求值):** In `A and B`, if `A` is `False`, `B` is **never evaluated** (prevents `ZeroDivisionError` in `x != 0 and 10 / x > 2`!). In `A or B`, if `A` is `True`, `B` is skipped. |

### 3.3 Strings & Slicing (字串操作與切片)

For `s = "HKDSE27"` (length 7, indices `0..6` or negative `-7..-1`):
- `s[0]` → `'H'` · `s[-1]` → `'7'` (last char) · `len(s)` → `7`
- **Slicing `s[start : stop : step]`** *(includes `start`, **EXCLUDES `stop`**!)*:
  - `s[0:5]` → `"HKDSE"` · `s[5:]` → `"27"` · `s[::-1]` → `"72ESDHK"` (reverses string!)
- **Essential String Methods & Functions:**
  - `.upper()`, `.lower()`, `.strip()` (trims leading/trailing whitespace), `.split(",")` (splits into list), `",".join(lst)`
  - `.find(sub)` (returns index or `-1` if absent), `sub in s` (Boolean membership check)
  - **`ord('A') == 65`**, **`chr(65) == 'A'`** — super frequent in Caesar cipher / ASCII shift questions!
  - **Formatted Output (f-strings):** `f"Average = {avg:.2f}"` rounds display to 2 decimal places.

### 3.4 1D Arrays / Python Lists & Classic Paper 1 Patterns

```python
scores = [72, 95, 64, 88, 95]

# 1. Find Maximum & Minimum (NEVER initialise max_val = 0 if scores can be negative!)
max_val = scores[0]
for x in scores:
    if x > max_val:
        max_val = x

# 2. Range & Traversal by Index
# range(start, stop, step): stop is EXCLUDED!
# range(5) -> 0, 1, 2, 3, 4  |  range(4, -1, -1) -> 4, 3, 2, 1, 0
for i in range(len(scores)):
    print(f"Student {i+1}: {scores[i]}")

# 3. Frequency Counting / Tallying using Array Indexing (SUPER HIGH-YIELD DSE PATTERN!)
# Count how many students got each grade level 0..5
freq = [0] * 6
levels = [5, 3, 5, 4, 2, 5, 0]
for lv in levels:
    freq[lv] += 1        # O(1) direct bucket increment!
# Result: freq = [1, 0, 1, 1, 1, 3]
```

**Key List Methods:** `lst.append(x)` (add to end), `lst.insert(i, x)` (insert at index `i`), `lst.pop()` / `lst.pop(i)` (remove & return), `lst.remove(x)` (remove first occurrence of value `x`), `len(lst)`.

### 3.5 Subprograms (Functions), `return` vs. `print` & Variable Scope

```python
TAX_RATE = 0.10   # Global variable (全域變數)

def calc_total(price, qty):   # price, qty = Formal Parameters (形式參數)
    subtotal = price * qty    # Local variable (區域變數) — exists ONLY inside calc_total!
    return subtotal * (1 + TAX_RATE)  # Sends value BACK to caller!

bill = calc_total(50, 3)      # 50, 3 = Actual Arguments (實際參數) -> bill = 165.0
```

> **Exam Traps on Functions & Scope:**
> 1. **`return` vs. `print`:** A function that only uses `print(ans)` instead of `return ans` actually returns **`None`** — assigning `x = f()` makes `x == None` and crashes later calculations!
> 2. **Local vs. Global Scope (區域變數 vs. 全域變數):** Modifying a variable inside a function creates a separate **local variable** unless `global var` is explicitly declared (best practice: pass values via parameters and return results instead of relying on global state!).
> 3. **Built-in Modules:** `import math` (`math.sqrt()`, `math.floor()`, `math.ceil()`); `import random` (`random.randint(a, b)` — **NOTE: `randint(1, 6)` INCLUDES BOTH `1` AND `6`!**).

---

## D4. Program Testing, Debugging & Documentation (測試、除錯與文件)

### 4.1 Three Types of Programming Errors (三大程式錯誤)

| Error Type | Chinese Name | When Detected? | Cause & Python Example |
| :--- | :--- | :--- | :--- |
| **1. Syntax Error** | 語法錯誤 | Before execution (parsing / compile time). | Violates language grammar rules: missing colon `if x > 5`, mismatched parentheses, wrong indentation (`IndentationError`). Program cannot run at all. |
| **2. Runtime Error** | 執行時期錯誤 | **During execution** (crashes mid-run!). | Valid syntax, but performs an illegal operation at runtime: `ZeroDivisionError` (`10 / 0`), `IndexError` (list index out of range), `ValueError` (`int("abc")`), `FileNotFoundError`. |
| **3. Logic Error** | 邏輯錯誤 | **NOT flagged by Python!** Program runs & finishes normally, but outputs the **WRONG answer**! | Flawed algorithm or wrong operator: writing `avg = a + b / 2` instead of `(a + b) / 2`, off-by-one loop `range(1, n)` missing `n`, using `>` instead of `>=`. Hardest error to detect! |

### 4.2 Test Data Design (測試數據設計 — Classic Marking-Scheme Question!)

Suppose a program accepts valid HKDSE scores from **`0` to `100` inclusive** (integer):

| Test Data Category | Purpose | Concrete Example Inputs | Expected Outcome |
| :--- | :--- | :--- | :--- |
| **Normal / Valid Data (正常數據)** | Typical valid inputs inside the expected range. | `50`, `78` | Accepted & processed normally. |
| **Boundary / Extreme Data (邊界數據)** | Exact edges of the valid range (and immediately adjacent values `min-1`, `max+1`) to catch off-by-one `<` vs. `<=` errors! | **`0`, `100`** (valid boundaries); **`-1`, `101`** (just outside boundaries) | `0` & `100` accepted; `-1` & `101` rejected. |
| **Abnormal / Invalid Data (異常／無效數據)** | Completely out-of-range, wrong type, or empty inputs to verify error handling / validation. | `-50`, `999`, `"ABC"`, `""` (blank), `65.5` | Rejected cleanly with an error prompt (must NOT crash!). |

### 4.3 Debugging Techniques & Documentation
- **IDE Debugging Tools:** **Breakpoints (中斷點)** pause execution at a chosen line; **Step Into / Step Over (單步執行)** runs one line at a time; **Watch Window (監看視窗)** tracks variable values live; **Print / Trace Logging** prints intermediate states.
- **Good Coding Style & Documentation:** Use meaningful variable names (`student_count` instead of `x1`), consistent indentation, clear inline comments (`#`), modular functions, **User Manual (用戶手冊)** (how end-users operate the app), and **Technical Documentation (技術文件)** (flowcharts, data dictionary, source listing for future maintainers).

---

## Book D Quick Revision Checklist
- [ ] Explain all **4 Pillars of Computational Thinking** and **4 Advantages of Modular Programming**.
- [ ] Recognise every **Flowchart Symbol** and convert fluently between **Flowchart, Pseudocode, and Python**.
- [ ] Distinguish **Count-controlled (`for`), Pre-test (`while`, ≥0 times), and Post-test (`repeat-until`, ≥1 time)** loops.
- [ ] Complete a **Dry-Run Trace Table** cleanly without missing the final loop-exit counter value.
- [ ] Avoid Python traps: `input()` returns `str`, `/` vs `//` vs `%`, `range(start, stop)` excludes `stop`, `random.randint(a, b)` includes both endpoints, `return` vs `print`, local vs global scope, `ord()` / `chr()`.
- [ ] Distinguish **Syntax, Runtime, and Logic Errors**, and design **Normal, Boundary, and Abnormal Test Data**.
