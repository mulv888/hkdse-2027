# Book D1: Computational Thinking and Programming I — Algorithms, Control Flow & Strings (計算思維與程式編寫 一)

> **Paper 1 Compulsory Module D (Volume 1 of 2)** — Covers the **Four Pillars of Computational Thinking**, **IPO Charts**, **Standard Flowcharts**, **Official HKEAA Pseudocode Conventions**, **Data Types & Operators (`DIV`/`MOD`, Short-Circuit, De Morgan)**, **Control Structures (Selection, Pre-test / Post-test / Count-Controlled & Nested Loops)**, **Dry-Run Trace Tables**, and **Core Python String & ASCII Manipulation**.

---

## D1.1 Computational Thinking & Problem Formulation (計算思維與問題分析)

![Book D1: Computational Thinking Pillars, Flowchart Symbols & Control Structures](images/09_flowchart_symbols_and_control_structures.svg)

### 1. Four Pillars of Computational Thinking (計算思維四大支柱)
1. **Decomposition (問題分解):** Breaking a complex task into smaller, independent sub-problems that are easier to solve, code, and test.
2. **Pattern Recognition (模式識別):** Identifying repeated structures, rules, or commonalities so loops and reusable functions replace duplicated code.
3. **Abstraction (抽象化):** Removing irrelevant details to focus solely on essential inputs, rules, and outputs (e.g., an MTR map hides exact geographic street bends to highlight stations and interchanges).
4. **Algorithm Design (演算法設計):** Specifying a finite, clear, step-by-step procedure that transforms valid inputs into the required output.

### 2. Problem Specification & IPO Chart (輸入–處理–輸出圖)
Before coding, analysts define an **IPO Chart**:
- **Input (輸入):** Exact data items, types, and valid ranges received from user/sensors.
- **Process (處理):** Formulas, validation checks, branching rules, and loop logic.
- **Output (輸出):** Required format, rounding precision, and display messages.

---

## D1.2 Flowcharts & Official HKEAA Pseudocode Conventions

### 1. Official HKEAA Pseudocode vs. Python Quick Reference

| Concept | HKEAA Pseudocode Convention | Python Equivalent (2027 HKDSE) |
| :--- | :--- | :--- |
| **Assignment (賦值)** | `total ← 0` | `total = 0` |
| **Input / Output** | `INPUT x` / `OUTPUT "Ans =", y` | `x = int(input())` / `print("Ans =", y)` |
| **Integer Div / Mod** | `7 DIV 2` (`= 3`), `7 MOD 2` (`= 1`) | `7 // 2` (`= 3`), `7 % 2` (`= 1`) |
| **Selection (`IF`)** | `IF cond THEN ... ELSE ... ENDIF` | `if cond: ... else: ...` |
| **Multi-way Branch** | `CASE OF grade` / `'A': ...` / `OTHERWISE: ...` / `ENDCASE` | `if grade == 'A': ... elif ...: ... else: ...` |
| **Count Loop (`FOR`)** | `FOR i ← 1 TO 10 STEP 2 ... NEXT i` *(inclusive of `10`!)* | `for i in range(1, 11, 2):` *(`11` is EXCLUDED!)* |
| **Pre-Test Loop** | `WHILE cond DO ... ENDWHILE` *(runs 0+ times)* | `while cond:` |
| **Post-Test Loop** | `REPEAT ... UNTIL stop_cond` *(runs ≥1 time; stops when TRUE!)* | `while True: ...; if stop_cond: break` |

> **CRITICAL Exam Trap — `FOR` Endpoint & `REPEAT...UNTIL` Inversion:**
> 1. Pseudocode `FOR i ← 1 TO N` **INCLUDES `N`**, whereas Python `range(1, N)` **STOPS at `N - 1`**! Always write `range(1, N + 1)` in Python!
> 2. `WHILE` repeats **while condition is TRUE**; `REPEAT...UNTIL` repeats **while condition is FALSE** (stops once condition becomes **TRUE**)!

---

## D1.3 Variables, Data Types & Operators in Python

### 1. Core Data Types, Constants & `input()` Casting

| Data Type | Python | Examples & Exam Notes |
| :--- | :---: | :--- |
| **Integer (整數)** | `int` | `-42`, `0`, `2027`. Exact arbitrary precision. |
| **Floating-Point (浮點數)** | `float` | `3.14`, `5.0`. Subject to binary rounding precision (`0.1 + 0.2 != 0.3` exactly — use `round()` or tolerance!). |
| **String (字串)** | `str` | `"HKDSE"`, `'6A'`. Immutable sequence of Unicode characters. |
| **Boolean (布爾值)** | `bool` | `True` or `False` (capitalised!). |

- **Constants (常數):** Named values that never change during execution (convention: `UPPER_SNAKE_CASE`, e.g., `PI = 3.14159`, `MAX_SCORE = 100`) → improves readability and prevents accidental modification.
- **Identifier Naming Rules:** Start with letter or `_`; letters/digits/`_` only; no spaces; case-sensitive; no reserved keywords (`if`, `for`, `def`, `and`, `or`, `not`, `return`).
- **`input()` Always Returns `str`:** Must wrap with `int(input())` or `float(input())` before arithmetic, otherwise `"5" + "3"` yields `"53"` instead of `8`!

### 2. Operators, Precedence, Short-Circuit & De Morgan's Laws

| Priority (High → Low) | Operators | Crucial Exam Notes |
| :---: | :--- | :--- |
| **1** | `()` | Parentheses override all precedence. |
| **2** | `**` | Exponentiation (right-associative: `2 ** 3 ** 2 == 2 ** 9 == 512`). |
| **3** | `*`, `/`, `//`, `%` | • `/` **ALWAYS returns `float`** (`8 / 2 == 4.0`).<br>• `//` floors toward $-\infty$ (`7 // 2 == 3`, **`-7 // 2 == -4`**).<br>• `%` (Modulo): even check `n % 2 == 0`, extract last digit `n % 10`, cyclic wrap `i % n`. |
| **4** | `+`, `-` | Addition / Subtraction (or string concatenation `"a" + "b"`). |
| **5** | `==`, `!=`, `<`, `<=`, `>`, `>=` | `=` assigns; `==` compares! Python allows chained `0 <= x <= 100`. |
| **6 → 7 → 8** | **`not`** → **`and`** → **`or`** | **Short-Circuit Evaluation (短路求值):** In `A and B`, if `A` is `False`, `B` is skipped (prevents crash in `x != 0 and 10/x > 2`!). In `A or B`, if `A` is `True`, `B` is skipped. |

- **De Morgan's Laws (Rewriting Loop/Validation Conditions!):**
  - `not (A and B)` $\equiv$ `(not A) or (not B)`
  - `not (A or B)` $\equiv$ `(not A) and (not B)`
  - *Example:* Negating valid score `0 <= s and s <= 100` gives invalid loop condition `s < 0 or s > 100`!

---

## D1.4 Loops, Nested Loops, Design Patterns & Dry-Run Trace Tables

### 1. Classic Core Algorithm Design Patterns (Paper 1 Must-Know Patterns)
- **Counter (計數器):** `count = count + 1` (initialised to `0`).
- **Accumulator (累加器):** `total = total + x` (initialised to `0`; for running product, initialise to `1`!).
- **Sentinel Value (哨兵值):** Special termination value outside valid data (e.g., enter `-1` to stop entering marks) handled via a `while` loop ("priming read" before loop + next read at end of loop).
- **Flag Variable (旗標變數):** Boolean (`found = False`) tracking whether an event occurred.
- **Input Validation Loop (輸入驗證迴圈):** Keeps prompting until input falls in valid range:
  ```python
  score = int(input("Enter score (0-100): "))
  while score < 0 or score > 100:       # Pre-test validation loop
      print("Invalid! Try again.")
      score = int(input("Enter score (0-100): "))
  ```

### 2. Nested Loops (巢狀迴圈) & Exact Iteration Counting

In a nested loop, the **inner loop runs completely from start to finish for EVERY single iteration of the outer loop**:

```python
# Example A: Rectangular Grid — Total inner executions = 3 × 4 = 12
for r in range(1, 4):          # r = 1, 2, 3
    for c in range(1, 5):      # c = 1, 2, 3, 4
        print(f"{r*c:3}", end="")
    print()                    # Newline after each row!

# Example B: Right-Angle Star Triangle — Inner count depends on outer variable!
# Total stars printed = 1 + 2 + 3 + 4 = 10
for i in range(1, 5):          # i = 1, 2, 3, 4
    for j in range(i):         # runs i times
        print("*", end="")
    print()
# Output:
# *
# **
# ***
# ****
```

### 3. Dry-Run Trace Tables (乾跑追蹤表 — Worked HKDSE Examples)

**Trace 1 (Loop + Selection):** Trace the output and final value of `i`:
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
| Iter 1 | `1 → 2` | `True` | `True` | `0 + 2 = 2` | — |
| Iter 2 | `2 → 3` | `True` | `False` | `2 - 2 = 0` | — |
| Iter 3 | `3 → 4` | `True` | `True` | `0 + 6 = 6` | — |
| Iter 4 | `4 → 5` | `True` | `False` | `6 - 4 = 2` | — |
| Exit | **`5`** | `False` | — | `2` | **`2`** |

> **5\*\* Tracing Tip:** Always show the **final terminating value of `i`** (`5`, not `4`) and keep careful track of `print(..., end="")` vs. newline `print()`!

---

## D1.5 Core Python String Manipulation & ASCII Coding (字串與 ASCII 操作)

For `s = "HKDSE27"` (length 7, indices `0..6` or `-7..-1`):
- **Indexing & Slicing `s[start : stop : step]`** (`stop` excluded!):
  - `s[0] == 'H'`, `s[-1] == '7'`, `s[0:5] == "HKDSE"`, `s[5:] == "27"`, `s[::-1] == "72ESDHK"` (reverse!).
- **Essential String Methods:** `len(s)`, `.upper()`, `.lower()`, `.strip()`, `.split(",")`, `",".join(lst)`, `.find(sub)` (returns index or `-1`), `.isdigit()`, `.isalpha()`, `sub in s`, f-strings (`f"{avg:.2f}"`).
- **ASCII Functions `ord()` & `chr()` (Super Frequent Paper 1 Pattern!):**
  - `ord('A') == 65`, `ord('Z') == 90`, `ord('a') == 97`, `ord('0') == 48`.
  - `chr(65) == 'A'`.

```python
# Worked Exam Pattern 1: Caesar Cipher Shift (+k wrap-around for uppercase A-Z)
def caesar_encrypt(text, k):
    ans = ""
    for ch in text:
        if 'A' <= ch <= 'Z':
            shifted = (ord(ch) - ord('A') + k) % 26 + ord('A')
            ans += chr(shifted)
        else:
            ans += ch
    return ans

# Worked Exam Pattern 2: Computing Weighted Mod-11 Check Digit in Python (links Book A1 + D1!)
code = "3528"
weights = [5, 4, 3, 2]
total = 0
for i in range(len(code)):
    total += int(code[i]) * weights[i]   # Convert digit char -> int!
rem = total % 11
check_char = "X" if rem == 10 else str(rem)
print("Full Code:", code + check_char)   # Outputs: 35282
```

---

## Book D1 Quick Revision Checklist
- [ ] Explain the **4 Pillars of Computational Thinking** and build an **IPO Chart**.
- [ ] Convert seamlessly between **Flowcharts**, **HKEAA Pseudocode (`DIV`/`MOD`/`CASE OF`/`REPEAT...UNTIL`)**, and **Python**.
- [ ] Avoid Python traps: `input()` returns `str`, `/` vs `//` vs `%`, `range(1, n+1)`, `not > and > or`, Short-Circuiting, and De Morgan's Laws.
- [ ] Trace **Nested Loops** accurately (counting exact inner-loop executions and tracking newlines).
- [ ] Write Python string algorithms using **slicing**, **`.split()` / `.strip()`**, and **`ord()` / `chr()`** ASCII shifts.
