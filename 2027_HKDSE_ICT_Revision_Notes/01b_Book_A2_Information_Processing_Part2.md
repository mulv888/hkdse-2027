# Book A2: Information Processing II — Spreadsheets & Core Databases (資訊處理 二)

> **Paper 1 Compulsory Module A (Volume 2 of 2)** — Comprehensive coverage of **Data Manipulation, Modelling & Analysis** using **Spreadsheets** (all HKEAA functions, cell referencing, 7 error codes, conditional formatting, sorting, filtering, Pivot Tables, What-If analysis, charts) and **Compulsory Database Management** (relational tables, keys, forms, queries/QBE, reports, core SQL, and CSV/JSON/XML data exchange).

---

## A2.1 Spreadsheet Architecture & Cell Referencing (電子試算表與儲存格參照)

*(See Diagram 13 in Book A1 for the visual Cell Referencing & VLOOKUP guide.)*

### 1. Relative, Absolute & Mixed Cell Referencing (相對、絕對與混合參照)

| Type | Syntax | If Copied 2 Columns Right & 3 Rows Down | Mandatory Exam Use Case |
| :--- | :---: | :---: | :--- |
| **Relative (相對參照)** | `B2` | Becomes `D5` (both shift) | Row-by-row formulas (`=B2*C2`). |
| **Absolute (絕對參照)** | `$B$2` | Stays `$B$2` (both locked!) | Constant rate (tax/exchange rate), `VLOOKUP` table array (`$G$2:$H$6`), `RANK` reference range (`$E$2:$E$40`)! |
| **Mixed — Col Locked** | `$B2` | Becomes `$B5` (col locked, row shifts) | Multiplying a fixed left header column across a 2D table. |
| **Mixed — Row Locked** | `B$2` | Becomes `D$2` (row locked, col shifts) | Multiplying a fixed top header row down a 2D table. |

### 2. Seven Must-Know Spreadsheet Error Codes (試算表七大錯誤碼 — Classic Paper 1 Question!)

| Error Code | Exact Cause | Concrete Example & Fix |
| :---: | :--- | :--- |
| **`#DIV/0!`** | Division by zero or dividing by an empty cell. | `=A2/B2` where `B2` is `0` or blank → wrap with `=IF(B2=0, 0, A2/B2)` or `IFERROR(...)`. |
| **`#VALUE!`** | Wrong operand / argument **data type** (e.g., arithmetic on text). | `="ABC" + 5` or `=A2*B2` when `B2` contains `"N/A"`. |
| **`#NAME?`** | Unrecognised function name, undefined named range, or **missing quotes around text**. | Typing `=AVEREGE(A1:A5)` (typo!) or `=IF(A1=Pass, 1, 0)` (missing quotes around `"Pass"`!). |
| **`#REF!`** | Invalid cell reference because referenced row/column/sheet was **deleted**. | Formula pointed to `D2`, then Column D was deleted. |
| **`#N/A`** | Lookup value **Not Available / not found** in `VLOOKUP`/`HLOOKUP`/`MATCH`. | Exact-match `=VLOOKUP("X99", $A$2:$C$10, 2, FALSE)` when `"X99"` does not exist! |
| **`#NUM!`** | Invalid numeric operation or number out of representable range. | `=SQRT(-4)` or `=LARGE(A1:A3, 5)` (asking for 5th largest in 3 numbers). |
| **`#####`** | **NOT a formula error!** Column width is simply **too narrow** to display the number/date (or negative date/time). | **Fix:** Widen the column! |

---

## A2.2 Complete HKEAA Examinable Spreadsheet Functions

| Category | Function & Syntax | Exact Behaviour & HKDSE Exam Traps |
| :--- | :--- | :--- |
| **Basic Math & Stats** | `SUM(range)`, `AVERAGE(range)`, `MAX(range)`, `MIN(range)`, `MEDIAN(range)`, `MODE(range)` | • `AVERAGE` **ignores blank cells and text**, but **INCLUDES `0`**!<br>• `MEDIAN` = middle value (robust against outliers); `MODE` = most frequent value. |
| **Counting** | `COUNT(range)`<br>`COUNTA(range)`<br>`COUNTBLANK(range)` | • `COUNT` counts **numbers ONLY** (dates count as numbers; text is ignored!).<br>• `COUNTA` counts **all non-empty cells** (text + numbers — use for counting student names!).<br>• `COUNTBLANK` counts empty cells. |
| **Conditional Stats** | `COUNTIF(range, crit)`<br>`SUMIF(crit_range, crit, [sum_range])`<br>`AVERAGEIF(...)`<br>`COUNTIFS(...)`, `SUMIFS(...)` | • Operators MUST be in quotes: `COUNTIF($E$2:$E$40, ">=50")`, `"<>Absent"`.<br>• Wildcards supported: `COUNTIF(A2:A40, "Chan*")` (`*` = any chars, `?` = 1 char).<br>• **Trap:** In `SUMIFS(sum_range, crit_range1, crit1, ...)`, `sum_range` comes **FIRST** (opposite of `SUMIF` where `sum_range` is LAST!). |
| **Logical & Error** | `IF(cond, t_val, f_val)`<br>`AND(c1, c2, ...)`<br>`OR(c1, c2, ...)`, `NOT(c)`<br>`IFERROR(expr, fallback)` | • Nested `IF` evaluates left-to-right; first `True` condition stops further checks.<br>• `IFERROR(VLOOKUP(...), "Not Found")` cleanly replaces `#N/A` or `#DIV/0!`. |
| **Lookup & Reference** | `VLOOKUP(val, table, col_idx, [approx])`<br>`HLOOKUP(val, table, row_idx, [approx])`<br>`INDEX(range, row_num)`<br>`MATCH(val, range, 0)` | • **`VLOOKUP` searches ONLY the FIRST (leftmost) column** of `table`!<br>• **`FALSE` (0) = Exact Match** (unsorted OK; returns `#N/A` if missing).<br>• **`TRUE` (1, default!) = Approximate Match** (1st col **MUST be sorted ASC**; finds largest key `<= val` — used for Grade Bands / Tax Brackets!).<br>• **`INDEX` + `MATCH` advantage over `VLOOKUP`:** Can look up values to the **LEFT** of the search column and does not break if columns are inserted! |
| **Ranking & Rounding** | `RANK(num, ref, [order])`<br>`LARGE(range, k)`, `SMALL(range, k)`<br>`ROUND(n, d)`, `INT(n)`, `MOD(n, div)` | • `RANK`: `order = 0` (default) = **Descending** (highest mark = Rank 1); `order = 1` = **Ascending** (shortest 100m sprint time = Rank 1). Always lock `ref` with `$`!<br>• `INT(-3.2)` rounds **down** to `-4` (towards $-\infty$). |
| **Text Processing** | `LEFT(s, n)`, `RIGHT(s, n)`, `MID(s, start, n)`<br>`LEN(s)`, `FIND(sub, s)`, `TRIM(s)`<br>`UPPER(s)`, `LOWER(s)`, `CONCAT` / `&` | • Spreadsheet indices are **1-based**! (`MID("HKDSE", 3, 3)` → `"DSE"`).<br>• `FIND` is **case-sensitive** (whereas `SEARCH` is case-insensitive).<br>• Extract domain after `@`: `=RIGHT(A2, LEN(A2) - FIND("@", A2))`. |

#### High-Yield Worked Spreadsheet Formulas
```excel
' 1. Grade lookup from ascending boundary table $G$2:$H$6 (Approximate Match = TRUE)
=VLOOKUP(B2, $G$2:$H$6, 2, TRUE)

' 2. Product unit price lookup by ProductID A2 (Exact Match = FALSE + clean error fallback)
=IFERROR(VLOOKUP(A2, $J$2:$L$50, 3, FALSE), "Invalid ID")

' 3. Pass only if Chinese(B2), English(C2), Maths(D2) >= 50 AND Attendance(E2) >= 80%
=IF(AND(B2>=50, C2>=50, D2>=50, E2>=0.8), "Pass", "Fail")

' 4. Total ICT score for Class "6A" females (Multi-criteria SUMIFS — sum_range FIRST!)
=SUMIFS($E$2:$E$100, $A$2:$A$100, "6A", $C$2:$C$100, "F")

' 5. Reverse lookup (find Student Name in Col A who achieved the HIGHEST score in Col E!)
=INDEX($A$2:$A$40, MATCH(MAX($E$2:$E$40), $E$2:$E$40, 0))

' 6. Class ranking (highest = Rank 1)
=RANK(E2, $E$2:$E$40, 0)
```

---

## A2.3 Data Analysis, Modelling & Presentation in Spreadsheets

1. **Multi-Level Sorting (多層排序):** Sorts rows by a Primary Key (e.g., `Class ASC`) and breaks ties using a Secondary Key (e.g., `Score DESC`). **Exam Trap:** Always select the **entire table** before sorting — sorting only one column decouples student names from their scores and corrupts the dataset!
2. **Filtering (篩選):** Temporarily hides rows failing criteria without deleting data:
   - **AutoFilter (自動篩選):** Quick dropdown filters (top 10, `>= 50`, specific classes).
   - **Advanced Filter (進階篩選):** Supports complex `OR` criteria across different columns and extracts unique records to another range.
3. **Pivot Table (樞紐分析表 — Super High-Yield Exam Topic!):**
   - Dynamically groups, cross-tabulates, and summarises thousands of rows without manual formulas by dragging fields into **Rows (列)**, **Columns (欄)**, **Values (值: Sum/Count/Average)**, and **Filters (篩選器)**.
   - *Key Benefit:* Instant multidimensional slicing (e.g., Sales by `Region × Quarter`) and auto-updates with one click ("Refresh") when source data changes.
4. **Data Validation & Conditional Formatting (數據驗證與條件格式):**
   - **Spreadsheet Data Validation:** Restricts cell input via dropdown lists, integer ranges, or custom rules, displaying custom input/error alerts to prevent GIGO.
   - **Conditional Formatting:** Automatically highlights cells meeting rules (e.g., red fill if `Score < 50`, colour scales, data bars) for rapid visual outlier spotting.
   - **Freeze Panes (凍結窗格):** Keeps header rows/columns visible on screen while scrolling through large worksheets.
5. **What-If Analysis (假設分析):**
   - **Goal Seek (目標搜尋):** Works backwards to find the exact input value (e.g., required selling price) needed to achieve a target output (e.g., break-even profit = `\$0`).
   - **Scenario Manager (情境管理員):** Saves and compares multiple sets of input assumptions (Best / Expected / Worst case).
6. **Chart Selection Guide (圖表選用原則):**

| Chart Type | Best Used For | HKDSE Exam Example |
| :--- | :--- | :--- |
| **Bar / Column Chart (棒形圖)** | Comparing discrete categories side-by-side. | Comparing average ICT marks across 6A, 6B, 6C, 6D. |
| **Line Chart (折線圖)** | Showing continuous trends or rates of change over time. | Monthly electricity consumption from Jan to Dec. |
| **Pie Chart (圓形圖)** | Showing percentage/proportion share of **one single whole** (total = 100%). | Budget allocation breakdown across 5 school clubs. *(Avoid with >6 slices or negative values!)* |
| **Scatter Plot (散點圖)** | Revealing correlation/relationship between **two numerical variables**. | Study hours per week vs. HKDSE mock exam score. |
| **Combination Chart (複合圖表)** | Displaying two series with different units/scales using a secondary Y-axis. | Monthly rainfall (bars, mm) + average temperature (line, °C). |

---

## A2.4 Compulsory Database Management (Book A2 DBMS Fundamentals)

*(Advanced ER diagrams, 1NF–3NF normalisation, multi-table JOINs, subqueries, OLAP, and NoSQL are covered in [Elective A: Databases](06_Elective_A_Databases.md).)*

### 1. Flat-File vs. Relational Database & Spreadsheet vs. DBMS

| Feature | **Spreadsheet (試算表)** | **Relational Database / DBMS (關聯式數據庫)** |
| :--- | :--- | :--- |
| **Core Strength** | Complex numerical calculations, financial What-If modelling, quick charts & Pivot Tables. | Managing large volumes of structured records across linked tables with minimal redundancy. |
| **Data Redundancy & Integrity** | Flat tables repeat data (risk of update inconsistency); weak cross-table referential integrity. | Linked via **Primary Keys (PK)** and **Foreign Keys (FK)** enforcing Entity & Referential Integrity automatically. |
| **Multi-User Concurrency & Security** | Limited simultaneous editing & coarse file-level password. | Row/table locking for simultaneous multi-user transactions + fine-grained role-based access control. |

### 2. Four Core Database Objects in Compulsory DBMS (數據庫四大核心物件)

| Object | Chinese Name | Primary Purpose & Exam Advantage |
| :--- | :--- | :--- |
| **1. Table (資料表)** | 資料表 | Stores structured data in rows (**Records**) and columns (**Fields**) with defined data types (`INT`, `VARCHAR`, `DATE`, `BOOLEAN`), **Primary Key (PK)**, and **Foreign Key (FK)**. |
| **2. Form (表單)** | 表單 | User-friendly GUI screen displaying **one record at a time** for data entry/editing; embeds **validation rules, dropdown lists, and hides sensitive fields** to reduce human input error. |
| **3. Query (查詢 — SQL / QBE)** | 查詢 | Extracts, filters, sorts, and aggregates dynamic subsets of records matching criteria using **QBE (Query-by-Example, 範例查詢)** visual grids or **SQL (Structured Query Language)**. |
| **4. Report (報表)** | 報表 | Professionally formatted, read-only summary layout with headers, footers, groupings, subtotals, and page numbers ready for **printing or PDF distribution** (e.g., student report cards, monthly invoices). |

### 3. Paper 1 Core SQL Queries (Single-Table & Basic Aggregation)

```sql
-- 1. Filter, Logical Operators, Sorting (ASC / DESC)
SELECT StudentID, Name, Score
FROM STUDENT
WHERE Class = '6A' AND Score >= 80
ORDER BY Score DESC, Name ASC;

-- 2. Range (BETWEEN is INCLUSIVE!), List (IN), Wildcard (LIKE), Distinct Values
SELECT DISTINCT Class FROM STUDENT;
SELECT Name FROM STUDENT WHERE Score BETWEEN 60 AND 79;
SELECT Name FROM STUDENT WHERE Class IN ('6A', '6B') AND Name LIKE 'Chan%';

-- 3. Aggregate Functions & Grouping
SELECT Class, COUNT(*) AS NumStudents, AVG(Score) AS MeanScore, MAX(Score) AS TopScore
FROM STUDENT
GROUP BY Class
HAVING AVG(Score) >= 75;

-- 4. Core Data Modification (DML)
INSERT INTO STUDENT (StudentID, Name, Class, Score) VALUES ('S108', 'Lee Ka Ming', '6A', 88);
UPDATE STUDENT SET Score = Score + 2 WHERE Class = '6A';
DELETE FROM STUDENT WHERE StudentID = 'S108';
```

### 4. Data Interchange & Export/Import Formats (數據交換格式)
Moving data seamlessly between Spreadsheets, Databases, and Python programs requires open plain-text interchange formats:
- **CSV (Comma-Separated Values, 逗號分隔值):** Lightweight plain text where each line is a record and commas separate fields. Universally supported by Excel, DBMS, and Python, **but cannot preserve formulas, formatting, or multi-sheet structures** (and values containing commas must be enclosed in `"quotes"`).
- **TSV (Tab-Separated Values):** Uses Tab characters (`\t`) instead of commas — cleaner when text contains commas (like addresses).
- **JSON (JavaScript Object Notation) / XML (Extensible Markup Language):** Hierarchical self-describing text formats widely used in Web APIs and modern data exchange.

---

## Book A2 Quick Revision Checklist
- [ ] Apply **Relative (`B2`), Absolute (`$B$2`), and Mixed (`$B2`, `B$2`)** references flawlessly when copying formulas.
- [ ] Identify the exact cause & fix of all **7 Spreadsheet Error Codes** (`#DIV/0!`, `#VALUE!`, `#NAME?`, `#REF!`, `#N/A`, `#NUM!`, `#####`).
- [ ] Master `COUNT` vs `COUNTA`, `SUMIF` vs `SUMIFS`, **`VLOOKUP(..., TRUE/FALSE)`**, `INDEX/MATCH`, `RANK`, `LEFT/MID/RIGHT/FIND`, **Pivot Tables**, **Goal Seek**, and **Chart Selection**.
- [ ] Explain the roles of **Tables, Forms, Queries (QBE/SQL), and Reports** in a DBMS, write clean Paper 1 SQL, and explain **CSV/JSON** data exchange.
