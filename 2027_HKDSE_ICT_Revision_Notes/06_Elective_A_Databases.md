# Elective A: Databases (選修單元 A：數據庫)

> **Paper 2 Elective Option A** — Deep mastery of **Relational Database Management Systems (RDBMS)**, Keys & Integrity Constraints, **Entity-Relationship (ER) Modelling**, **Database Normalisation (UNF → 1NF → 2NF → 3NF)**, **Advanced SQL** (DDL, DML, Multi-table JOINs, `GROUP BY`/`HAVING`, Subqueries, Views, Indexes), **Data Warehousing / OLAP / Data Mining**, and **NoSQL** concepts for the 2027 HKDSE.

---

## EA1. Database Architecture, Relational Model & Integrity Constraints

### 1.1 File-Based Systems vs. DBMS (數據庫管理系統)

Limitations of traditional flat-file systems solved by a **DBMS (Database Management System, 數據庫管理系統)**:
1. **Eliminates Data Redundancy (減少數據冗餘):** Stores each fact once across normalised tables instead of duplicating it in every department's separate file.
2. **Prevents Data Inconsistency (防止數據不一致):** Updating a student's address in one table automatically reflects everywhere (no conflicting copies).
3. **Program–Data Independence (程式與數據獨立性):** Modifying a table schema (e.g., adding a new column) does not break existing application programs — enabled by the **3-Schema Architecture (三層架構)**:
   - **External Schema (外部層 / Views):** Customised user views hiding sensitive columns.
   - **Conceptual Schema (概念層 / Logical):** Whole logical structure (tables, keys, relationships).
   - **Internal Schema (內部層 / Physical):** Physical file storage, B-tree indexes, disk layout.
4. **Concurrency Control & Security (並行控制與保安):** Allows hundreds of simultaneous users via locking/transactions, enforces role-based access control, and automates backups & crash recovery.
- **Data Dictionary (數據字典 / Metadata):** System catalogue storing definitions of all tables, field names, data types, lengths, keys, constraints, and access rights.
- **Database Administrator (DBA, 數據庫管理員):** Responsible for schema design, performance tuning (indexing), user privilege management, security auditing, and backup/recovery planning.

### 1.2 Relational Model Terminology & Keys (關聯模型與鍵)

| Formal Relational Term | Practical Table Equivalent | Chinese Annotation |
| :--- | :--- | :--- |
| **Relation** | Table | 關聯／資料表 |
| **Tuple** | Row / Record | 元組／記錄 |
| **Attribute** | Column / Field | 屬性／欄位 |
| **Domain** | Set of valid values for an attribute | 值域 |
| **Degree** | Number of columns (attributes) | 度數／屬性數目 |
| **Cardinality** | Number of rows (tuples) | 基數／記錄數目 |

**Six Key Types (六大鍵定義 — Frequently Tested in Paper 2!):**
- **Superkey (超鍵):** Any attribute or combination of attributes that uniquely identifies every row (may contain redundant extra attributes).
- **Candidate Key (候選鍵):** A **minimal Superkey** — uniquely identifies every row with **no redundant attributes** (e.g., both `StudentID` and `HKID` are Candidate Keys).
- **Primary Key (PK, 主鍵):** The **one** Candidate Key chosen to uniquely identify every record in a table. Must be **Unique** and **NOT NULL**.
- **Alternate Key (替代鍵):** Any Candidate Key that was **not** chosen as the Primary Key (e.g., `HKID` if `StudentID` is PK).
- **Composite Key (複合主鍵):** A Primary Key composed of **two or more attributes combined** (e.g., `(StudentID, CourseID)` in an `ENROLMENT` table).
- **Foreign Key (FK, 外鍵):** An attribute (or set of attributes) in one table that **references the Primary Key** of another (or the same) table to establish a relationship. Unlike a PK, an FK **may contain duplicate values** and (unless `NOT NULL`) **may contain `NULL`**.

### 1.3 Data Integrity Constraints (數據完整性約束) & ACID Transactions

| Constraint | Chinese Name | Rule Enforced by DBMS |
| :--- | :--- | :--- |
| **Entity Integrity** | 實體完整性 | No part of a **Primary Key** can ever be **`NULL`**, and all PK values must be unique. |
| **Referential Integrity** | 參照完整性 | Every non-null **Foreign Key** value must match an **existing Primary Key** value in the referenced parent table (prevents **orphan records**!).<br>*Actions when a parent PK is deleted/updated:* **`RESTRICT / NO ACTION`** (block deletion if child rows exist), **`CASCADE`** (automatically delete/update matching child rows), or **`SET NULL`** (set child FK to `NULL`). |
| **Domain Integrity** | 值域完整性 | Every column value must obey its defined data type, length, `NOT NULL`, `CHECK` range, or allowed list (e.g., `CHECK (Score BETWEEN 0 AND 100)`). |

- **ACID Properties of a Database Transaction (交易四大特性 — e.g., Bank Transfer):**
  - **Atomicity (原子性):** "All or nothing" — if debiting Account A succeeds but crediting Account B fails, the entire transaction **rolls back (回滾)**.
  - **Consistency (一致性):** Every completed transaction leaves the database satisfying all integrity constraints.
  - **Isolation (隔離性):** Concurrent transactions do not see each other's uncommitted intermediate states (prevented via **Locking 鎖定**).
  - **Durability (持久性):** Once **committed (提交)**, changes survive power loss or system crashes via transaction logs.

---

## EA2. Conceptual Modelling: Entity-Relationship (ER) Diagrams

![Elective A: ER Diagram M:N Resolution, Normalisation 1NF to 3NF, and SQL JOINs](images/11_er_diagram_and_normalisation_3nf.svg)

### 2.1 ER Diagram Components & Cardinality
- **Entity (實體 — Rectangle):** A distinct real-world object or concept (e.g., `STUDENT`, `COURSE`, `ORDER`).
- **Attribute (屬性 — Oval in Chen notation):** Property of an entity: **Key Attribute** (underlined), **Composite Attribute** (`FullName` = `FirstName` + `LastName`), **Derived Attribute** (`Age` computed from `DOB` — dashed oval; usually NOT stored to avoid staleness!), **Multi-valued Attribute** (`PhoneNumbers` — double oval).
- **Relationship (關係 — Diamond in Chen / Line in Crow's Foot):** Association between entities with **Cardinality (基數)**:
  - **One-to-One (`1:1`):** E.g., `PRINCIPAL` `1 : 1` `SCHOOL` → Place PK of one side as a `UNIQUE FK` in the other (or merge tables).
  - **One-to-Many (`1:M`):** E.g., `CLASS` `1 : M` `STUDENT` → Place the PK of the **`1` side** (`ClassID`) as a **Foreign Key** on the **`M` side** (`STUDENT`)! *(NEVER put a list of StudentIDs inside `CLASS`!)*
  - **Many-to-Many (`M:N`):** E.g., `STUDENT` `M : N` `COURSE` → **Cannot be implemented directly in an RDBMS!** Must be resolved by inserting an **Associative / Junction / Bridge Entity (關聯／橋接實體)** (e.g., `ENROLMENT`) breaking `M:N` into **two `1:M` relationships**:
    - `STUDENT (StudentID [PK], Name, Class)`
    - `COURSE (CourseID [PK], Title, Credits)`
    - `ENROLMENT (StudentID [PK, FK], CourseID [PK, FK], Grade, EnrolDate)`

---

## EA3. Database Normalisation (數據庫正規化: UNF → 1NF → 2NF → 3NF)

### 3.1 Why Normalise? Eliminating Three Data Anomalies (三大數據異常)
An unnormalised table mixing Student, Course, and Instructor details causes:
1. **Insertion Anomaly (插入異常):** Cannot record a brand-new `Course` unless at least one `Student` has enrolled in it!
2. **Deletion Anomaly (刪除異常):** Deleting the last student enrolled in `ICT301` accidentally wipes out the only record of `ICT301`'s course title and teacher!
3. **Update Anomaly (更新異常):** Changing Teacher Chan's office phone requires updating 50 separate rows; missing even 1 row creates **data inconsistency**!

### 3.2 Functional Dependency (函數依賴) & Step-by-Step Normalisation Rules

- **Functional Dependency ($X \rightarrow Y$):** Knowing the value of $X$ uniquely determines the value of $Y$ (e.g., `StudentID → StudentName`).
- **Partial Dependency (部分依賴):** Occurs **ONLY when the PK is a Composite Key** — a non-key attribute depends on only **part** of the composite PK (e.g., in `(OrderID, ProdID)`, `ProdName` depends ONLY on `ProdID`, NOT on `OrderID`).
- **Transitive Dependency (傳遞依賴):** A non-key attribute determines another non-key attribute (`PK → NonKey1 → NonKey2`, e.g., `OrderID → CustID → CustPhone`).

### 3.3 Full Worked HKDSE Normalisation Case Study (`ORDER_REPORT`)

**Given UNF (Unnormalised Form — repeating order items inside 1 row):**
> `ORDER_UNF (OrderID, OrderDate, CustID, CustName, {ProdID, ProdName, UnitPrice, Qty})`

1. **UNF → 1NF (First Normal Form — 第一正規化):**
   - *Rule:* Eliminate all **repeating groups** and ensure every cell holds an **atomic (single) value**; assign a Primary Key.
   - `ORDER_1NF (OrderID [PK], ProdID [PK], OrderDate, CustID, CustName, ProdName, UnitPrice, Qty)`
   - *Check FDs:*
     - `OrderID → OrderDate, CustID, CustName` *(Partial Dependency on `OrderID`!)*
     - `ProdID → ProdName, UnitPrice` *(Partial Dependency on `ProdID`!)*
     - `(OrderID, ProdID) → Qty` *(Full Functional Dependency ✓)*

2. **1NF → 2NF (Second Normal Form — 第二正規化):**
   - *Rule:* Must be in 1NF AND **remove all Partial Dependencies** (split off attributes depending on only part of the composite PK into their own tables).
   - `ORDERS_2NF (OrderID [PK], OrderDate, CustID, CustName)`
   - `PRODUCT (ProdID [PK], ProdName, UnitPrice)`
   - `ORDER_ITEM (OrderID [PK, FK], ProdID [PK, FK], Qty)`
   - *Check Transitive FD in `ORDERS_2NF`:* `OrderID → CustID → CustName` *(Transitive Dependency!)*

3. **2NF → 3NF (Third Normal Form — 第三正規化):**
   - *Rule:* Must be in 2NF AND **remove all Transitive Dependencies** (`NonKey → NonKey`).
   - `CUSTOMER (CustID [PK], CustName)`
   - `ORDERS (OrderID [PK], OrderDate, CustID [FK])`
   - `PRODUCT (ProdID [PK], ProdName, UnitPrice)`
   - `ORDER_ITEM (OrderID [PK, FK], ProdID [PK, FK], Qty)`

> **Exam Note — Denormalisation (反正規化):** Occasionally (e.g., high-traffic analytics or historical invoices where `UnitPriceAtPurchase` must be frozen even if `PRODUCT.UnitPrice` rises later!), designers intentionally keep controlled redundancy to **avoid expensive multi-table `JOIN`s** and speed up reads — trading off higher storage and write complexity.

---

## EA4. Structured Query Language (SQL, 結構化查詢語言)

### 4.1 DDL (Data Definition Language — 數據定義語言)

```sql
CREATE TABLE DEPARTMENT (
    DeptID   CHAR(3) PRIMARY KEY,
    DeptName VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE EMPLOYEE (
    EmpID    INT PRIMARY KEY,
    EmpName  VARCHAR(60) NOT NULL,
    Salary   DECIMAL(10, 2) DEFAULT 18000.00 CHECK (Salary > 0),
    DeptID   CHAR(3),
    FOREIGN KEY (DeptID) REFERENCES DEPARTMENT(DeptID)
        ON DELETE RESTRICT ON UPDATE CASCADE
);

ALTER TABLE EMPLOYEE ADD Email VARCHAR(100);
DROP TABLE TEMP_LOG;   -- Permanently deletes table structure AND all data!
```

### 4.2 DML (Data Manipulation Language — 數據操作語言)

```sql
-- INSERT a new row (always list columns explicitly for safety)
INSERT INTO EMPLOYEE (EmpID, EmpName, Salary, DeptID)
VALUES (105, 'Wong Tai Man', 28500.00, 'ICT');

-- UPDATE existing rows (⚠️ NEVER forget WHERE or EVERY row gets updated!)
UPDATE EMPLOYEE
SET Salary = Salary * 1.05
WHERE DeptID = 'ICT' AND Salary < 30000;

-- DELETE specific rows (⚠️ Without WHERE, deletes ALL rows in table!)
DELETE FROM EMPLOYEE
WHERE EmpID = 105;
```

### 4.3 DQL (Data Query Language — Complete `SELECT` Mastery)

**Logical Execution Order (Memorise to avoid syntax traps!):**
`FROM` → `JOIN ... ON` → `WHERE` → `GROUP BY` → `HAVING` → `SELECT` / `DISTINCT` → `ORDER BY` → `LIMIT`

```sql
-- 1. Multi-Table JOIN (3 Tables) + GROUP BY + HAVING + ORDER BY
-- Find courses with >= 20 enrolled students whose average score exceeds 75
SELECT C.CourseID, C.Title,
       COUNT(E.StudentID) AS NumStudents,
       ROUND(AVG(E.Score), 1) AS AvgScore
FROM COURSE C
INNER JOIN ENROLMENT E ON C.CourseID = E.CourseID
INNER JOIN STUDENT S   ON E.StudentID = S.StudentID
WHERE S.Form = 'S6'                 -- Filters individual ROWS BEFORE grouping!
GROUP BY C.CourseID, C.Title        -- Every non-aggregated SELECT col must be in GROUP BY!
HAVING COUNT(E.StudentID) >= 20     -- Filters GROUPS AFTER aggregation!
   AND AVG(E.Score) > 75
ORDER BY AvgScore DESC, C.CourseID ASC;

-- 2. LEFT OUTER JOIN — Find students who have NOT enrolled in ANY course! (CLASSIC 5** QUESTION!)
SELECT S.StudentID, S.Name
FROM STUDENT S
LEFT JOIN ENROLMENT E ON S.StudentID = E.StudentID
WHERE E.CourseID IS NULL;           -- ⚠️ Must use IS NULL, NEVER '= NULL'!

-- 3. Scalar Subquery — Find students scoring strictly ABOVE the overall mean
SELECT Name, Score
FROM ENROLMENT
WHERE Score > (SELECT AVG(Score) FROM ENROLMENT);

-- 4. IN / NOT IN Subquery — Same "un-enrolled students" using subquery
SELECT StudentID, Name
FROM STUDENT
WHERE StudentID NOT IN (SELECT DISTINCT StudentID FROM ENROLMENT);

-- 5. Correlated Subquery — Students scoring above THEIR OWN CLASS average
SELECT S1.Name, S1.Class, S1.Score
FROM STUDENT S1
WHERE S1.Score > (
    SELECT AVG(S2.Score)
    FROM STUDENT S2
    WHERE S2.Class = S1.Class
);

-- 6. Self-Join — List each employee alongside their manager's name
SELECT E.EmpName AS Employee, M.EmpName AS Manager
FROM EMPLOYEE E
LEFT JOIN EMPLOYEE M ON E.ManagerID = M.EmpID;

-- 7. Set Operations — UNION (removes duplicates) vs UNION ALL (keeps duplicates)
SELECT Name FROM TEACHER
UNION
SELECT Name FROM STUDENT;
```

> **Top 5 Paper 2 SQL Exam Traps:**
> 1. **`WHERE` vs. `HAVING`:** You **CANNOT** put aggregate functions (`COUNT`, `AVG`, `SUM`) inside `WHERE`! Use `WHERE` to filter raw rows first, and `HAVING` to filter grouped aggregates.
> 2. **`COUNT(*)` vs. `COUNT(col)`:** `COUNT(*)` counts **ALL rows including `NULL`s**; `COUNT(col)` counts only **non-NULL** values in `col`; `COUNT(DISTINCT col)` counts unique non-NULL values!
> 3. **`= NULL` is ALWAYS UNKNOWN (False)!** Always write `col IS NULL` or `col IS NOT NULL`.
> 4. **Missing `JOIN` condition (`ON` / `WHERE`):** Joining two tables of 100 and 50 rows without a join condition produces a **Cartesian Product (笛卡兒積)** of $100 \times 50 = 5,000$ meaningless rows!
> 5. **SQL Wildcards (`LIKE`):** `%` matches **0 or more characters**; `_` matches **exactly 1 character** (e.g., `LIKE '_a%'` means 2nd letter is `'a'`).

### 4.4 Views & Indexing (視圖與索引)
- **View (`CREATE VIEW ... AS SELECT ...`, 視圖):** A **virtual saved query** that stores no physical copy of rows. *Benefits:* Enhances **security** (hides sensitive columns like `Salary` or `HKID`), simplifies complex multi-table queries, and maintains logical data independence.
- **Index (`CREATE INDEX idx_name ON STUDENT(Name)`, 索引):** Auxiliary lookup structure (typically **B-Tree**) created on frequently searched/joined columns. *Trade-off:* **Dramatically accelerates `SELECT` / `WHERE` / `ORDER BY`**, but **uses extra disk space** and **slows down `INSERT`, `UPDATE`, and `DELETE`** because every write must also update the index!

---

## EA5. OLTP vs. OLAP, Data Warehousing, Data Mining & NoSQL (2025–2027 Syllabus!)

| Criterion | **OLTP (Online Transaction Processing, 線上交易處理)** | **OLAP (Online Analytical Processing, 線上分析處理)** |
| :--- | :--- | :--- |
| **Purpose** | Day-to-day operational transactions (ATM, POS checkout, seat booking). | Strategic decision-making, trend forecasting, multidimensional reporting. |
| **Operations** | Massive short `INSERT`, `UPDATE`, `DELETE`, single-record lookups. | Complex read-only `SELECT` aggregations over millions of historical rows. |
| **Schema Design** | **Highly normalised (3NF)** for fast consistent writes. | **Denormalised** (e.g., **Star Schema** in a **Data Warehouse**). |
| **Data Horizon** | Current live data. | Historical consolidated multi-year snapshots. |

- **Data Warehouse (數據倉庫):** Subject-oriented, integrated, time-variant, non-volatile central repository populated from operational databases via **ETL (Extract, Transform, Load — 擷取、轉換、載入)**.
- **Data Mining (數據採礦):** Discovering hidden, actionable patterns from large datasets using:
  - **Association Rules (關聯規則):** Market-basket analysis ("Customers buying diapers often buy milk → place nearby").
  - **Classification (分類):** Labelling records into predefined categories (spam vs. non-spam, loan default risk).
  - **Clustering (分群):** Grouping unlabelled customers into natural market segments by purchasing habits.
  - **Anomaly Detection (異常偵測):** Flagging unusual credit card transactions as potential fraud.
- **SQL (Relational) vs. NoSQL (Non-Relational, 非關聯式數據庫):**
  - **SQL (MySQL, PostgreSQL):** Fixed tabular schema, strict **ACID** transactions, complex `JOIN`s → ideal for banking, inventory, ERP.
  - **NoSQL (MongoDB Document, Redis Key-Value, Neo4j Graph):** **Schema-less / flexible** JSON documents, handles **unstructured / semi-structured Big Data**, easy **horizontal scaling (sharding)** across commodity servers → ideal for social feeds, IoT sensor logs, real-time chat, product catalogues.

---

## Elective A Quick Revision Checklist
- [ ] Distinguish **Candidate Key, Primary Key, Alternate Key, Composite Key, Foreign Key** and **Entity / Referential / Domain Integrity**.
- [ ] Draw clean **ER Diagrams** and resolve every **`M:N` relationship** with an **Associative/Junction Table**.
- [ ] Normalise any UNF table step-by-step through **1NF → 2NF → 3NF**, explicitly naming **Repeating Groups**, **Partial Dependencies**, and **Transitive Dependencies**.
- [ ] Write flawless **3-table `JOIN`s**, **`LEFT JOIN ... IS NULL`**, **`GROUP BY` + `HAVING`**, **Subqueries**, **`CREATE TABLE`**, **`INSERT`/`UPDATE`/`DELETE`**.
- [ ] Explain **Views**, **Index read/write trade-offs**, **OLTP vs. OLAP**, **Data Warehouse (ETL)**, **Data Mining**, and **SQL vs. NoSQL**.
