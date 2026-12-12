# 2027 HKDSE ICT Complete Revision Notes (Paper 1 Books A–E + Paper 2 Electives A & C)

> **Complete English Revision Guide with Official Abbreviations, Traditional Chinese Key-Term Annotations & 12 Vector Technical Diagrams**  
> Aligned with the **Revised HKDSE ICT Curriculum (2025–2027 Cohorts)** — Paper 1 Compulsory Part (**Books A to E**) + Paper 2 Elective Part (**Elective A: Databases** & **Elective C: Algorithm and Programming**).

## Quick Contents

| Part | Module / Volume | Key Diagrams |
| :--- | :--- | :--- |
| **00** | Syllabus Overview & Master A–Z Acronym Index | Exam Structure & Command Words |
| **Book A** | Paper 1 · Information Processing (資訊處理) | IPO & Validation (`01`), Two's Complement & Multimedia (`02`) |
| **Book B** | Paper 1 · Computer System Fundamentals (電腦系統基礎) | **CPU & System Buses (`03`)**, **Fetch–Decode–Execute (`04`)**, Memory/RAID (`05`), Logic Gates & OS (`06`) |
| **Book C** | Paper 1 · Internet and its Applications (互聯網及其應用) | Topologies & Packet Switching (`07`), Encryption, Digital Signature & CSS Box Model (`08`) |
| **Book D** | Paper 1 · Computational Thinking & Programming (計算思維與程式編寫) | CT Pillars, Flowchart Symbols & Control Structures (`09`) |
| **Book E** | Paper 1 · Social Implications (社會影響) | Ergonomics, HK PDPO (DPP1–6) & Creative Commons (`10`) |
| **Elective A** | Paper 2 · Databases (數據庫) | ER Diagram M:N Resolution, 1NF→3NF & SQL JOINs (`11`) |
| **Elective C** | Paper 2 · Algorithm and Programming (演算法與程式編寫) | Stack, Circular Queue, Linked List, Merge Sort & Big-O (`12`) |

---
# 2027 HKDSE ICT Complete Revision Notes — Syllabus Overview & Master Acronym Guide

> **Target Examination:** 2027 Hong Kong Diploma of Secondary Education (**HKDSE**, 香港中學文憑試) — **Information and Communication Technology (ICT, 資訊及通訊科技)**  
> **Curriculum Alignment:** Revised Senior Secondary ICT Curriculum (implemented from 2025 HKDSE onwards)  
> **Scope Covered:** **Paper 1 Compulsory Part (Books A–E)** + **Paper 2 Elective Part (Elective A: Databases & Elective C: Algorithm and Programming)**  
> **Language Style:** Complete English examination notes with official English abbreviations and Hong Kong standard Traditional Chinese annotations for key terminology.

---

## 1. 2027 HKDSE ICT Public Assessment Structure

Under the revised **HKDSE ICT** framework (2025–2027 cohorts), candidates take **Paper 1** (Compulsory Part covering Books A–E), **Paper 2** (choosing **two** out of three Elective Options — this guide covers **Elective A** and **Elective C**), and complete **School-based Assessment (SBA, 校本評核)**.

| Component | Paper / Part | Scope | Format | Duration | Weighting |
| :--- | :--- | :--- | :--- | :---: | :---: |
| **Paper 1** | **Compulsory Part (必修部分)** | **Books A, B, C, D, E** | **Section A:** Multiple-Choice Questions (MCQs, ~40 Qs)<br>**Section B:** Short & Structured Questions (~5–6 Qs) | **2 hours** | **55%** |
| **Paper 2** | **Elective Part (選修部分)** | Choose **2** of 3:<br>• **Elective A:** Databases (數據庫)<br>• *(Elective B: Web App Dev — omitted)*<br>• **Elective C:** Algorithm & Programming (演算法與程式編寫) | Structured Questions covering both chosen electives (equal weighting per elective) | **1 hour 30 mins** | **25%** |
| **SBA** | **School-based Assessment (校本評核)** | Practical problem-solving & system development project | Guided tasks & project report across S5–S6 | Ongoing | **20%** |

> **5\*\* Exam Strategy:** Paper 1 carries **55%** of the total subject grade and spans an enormous breadth of factual, analytical, calculation, and coding topics across Books A–E. Mastering exact **HKEAA marking-scheme keywords**, **English acronyms**, **numerical calculations** (Two's Complement, Check Digit, Multimedia file size), **hardware/networking diagrams**, and **Python tracing** is the single fastest path to Level 5\*\*.

---

## 2. Content Roadmap (Book A – Book E + Electives A & C)

| Volume | Module / Paper | High-Yield Exam Focus | Included Diagrams |
| :--- | :--- | :--- | :--- |
| **[Book A](01_Book_A_Information_Processing.md)** | Paper 1 · **Information Processing** (資訊處理) | IPO cycle, Batch vs Real-Time, 9 Validation checks, Mod-11 Check Digit, Number Systems, 8-bit Two's Complement & Overflow, ASCII/Big5/GB/Unicode, Bitmap/Audio/Video file sizes, Spreadsheets (`VLOOKUP`, `IF`, `SUMIF`, Pivot Tables), Core single-table SQL | `01_ipo_and_data_validation.svg`<br>`02_twos_complement_and_multimedia.svg` |
| **[Book B](02_Book_B_Computer_System_Fundamentals.md)** | Paper 1 · **Computer System Fundamentals** (電腦系統基礎) | Von Neumann Architecture, CPU internals (`CU`, `ALU`, `PC`, `IR`, `MAR`, `MDR`, `ACC`), System Buses, Fetch–Decode–Execute–Store cycle, Memory Hierarchy, RAM vs ROM, Virtual Memory & Thrashing, HDD vs SSD, RAID, I/O & Serial/Parallel, Logic Gates, OS functions, Compiler vs Interpreter | `03_cpu_architecture_and_buses.svg`<br>`04_cpu_fetch_decode_execute_cycle.svg`<br>`05_memory_hierarchy_and_virtual_memory.svg`<br>`06_logic_gates_and_os_architecture.svg` |
| **[Book C](03_Book_C_Internet_and_its_Applications.md)** | Paper 1 · **Internet and its Applications** (互聯網及其應用) | LAN/WAN/WLAN/VPN, Topologies, Switch vs Router vs Modem, Packet Switching, TCP/IP 4-layer model, TCP vs UDP, IPv4/IPv6, DHCP, NAT, DNS, HTTP/HTTPS, Email (SMTP/POP3/IMAP), Cloud (IaaS/PaaS/SaaS), HTML5 & CSS Box Model, Accessibility, CIA Triad, Malware/Attacks, Encryption, Digital Signature & CA | `07_network_topologies_and_packet_switching.svg`<br>`08_cybersecurity_encryption_and_digital_signature.svg` |
| **[Book D](04_Book_D_Computational_Thinking_and_Programming.md)** | Paper 1 · **Computational Thinking and Programming** (計算思維與程式編寫) | 4 Pillars of Computational Thinking, Top-down Modular Design, Flowcharts & Pseudocode, Sequence/Selection/Iteration (Pre-test vs Post-test), Dry-run Trace Tables, Python (types, operators, slicing, 1D lists, frequency counting, functions, scope), Errors & Normal/Boundary/Abnormal Test Data | `09_flowchart_symbols_and_control_structures.svg` |
| **[Book E](05_Book_E_Social_Implications.md)** | Paper 1 · **Social Implications** (社會影響) | Digital Divide, Emerging Tech (GenAI, Deepfakes, Algorithmic Bias, Big Data, Blockchain, Smart City), Ergonomics (RSI, CTS, CVS, 20-20-20 rule), Green Computing & E-Waste, IP (Copyright, Fair Dealing, Creative Commons, OSS vs Proprietary), HK **PDPO** (DPP1–DPP6), Computer Crimes & Cyber Ethics | `10_ergonomics_and_pdpo_framework.svg` |
| **[Elective A](06_Elective_A_Databases.md)** | Paper 2 · **Databases** (數據庫) | DBMS vs File Systems, Keys (PK/FK/Candidate/Composite), Integrity Constraints, ACID, ER Diagrams (1:1, 1:M, M:N Junction Table), Normalisation (**UNF → 1NF → 2NF → 3NF**), Full **SQL** (DDL, DML, `JOIN`, `GROUP BY`, `HAVING`, Subqueries, `UNION`, Views, Indexes), OLTP vs OLAP, Data Warehousing, Data Mining & NoSQL | `11_er_diagram_and_normalisation_3nf.svg` |
| **[Elective C](07_Elective_C_Algorithm_and_Programming.md)** | Paper 2 · **Algorithm and Programming** (演算法與程式編寫) | 2D Arrays (shallow-copy trap), Pass-by-Value vs Pass-by-Reference, Recursion, Text/CSV File Handling, Linear Data Structures (**Stack**, **Circular Queue**, **Linked List** `data[]`/`next[]`), **Linear & Binary Search**, **Bubble / Insertion / Selection / Merge Sort**, **Big-O Complexity**, Event-Driven Programming & Software Testing | `12_data_structures_and_algorithms.svg` |

---

## 3. HKEAA Command Words Decoding Guide

Understanding the exact action verb in HKDSE ICT questions prevents losing easy marks:

| Command Word | Expected Response Depth |
| :--- | :--- |
| **State / Name / List** | Brief factual recall (1 phrase or keyword per mark; no long explanation required). |
| **Give an example** | Provide a concrete, real-world scenario or sample input (e.g., `"2027-02-30"` for an invalid date). |
| **Describe** | Detail **how** a process or mechanism works step-by-step (e.g., how the CPU fetches an instruction using PC/MAR/MDR/IR). |
| **Explain / Suggest why** | Provide **cause-and-effect reasoning** ("Because X happens, Y results..."). Always connect back to the context in the question! |
| **Compare / Distinguish** | Explicitly state **both sides** on the **same criterion** using comparative words (*whereas*, *while*, *faster than*). Never describe only one item! |
| **Trace / Dry-run** | Fill in exact variable values and printed output step-by-step as the algorithm executes; pay strict attention to loop boundaries and `print` formatting. |
| **Justify / Evaluate** | Weigh advantages and limitations against the scenario's requirements, then state a clear conclusion. |

---

## 4. Master A–Z Acronym & Key Terminology Quick Index

Every high-frequency acronym tested in **2027 HKDSE ICT** across Paper 1 and Paper 2 (A & C):

| Acronym | Full English Term | Chinese Annotation | Primary Book |
| :--- | :--- | :--- | :---: |
| **1NF / 2NF / 3NF** | First / Second / Third Normal Form | 第一／二／三正規化 | Elective A |
| **2FA / MFA** | Two-Factor / Multi-Factor Authentication | 雙重／多因素身分驗證 | Book C |
| **ACC** | Accumulator | 累加器 | Book B |
| **ACID** | Atomicity, Consistency, Isolation, Durability | 交易四大特性（原子性、一致性、隔離性、持久性） | Elective A |
| **ADC / DAC** | Analogue-to-Digital / Digital-to-Analogue Converter | 類比數碼轉換器／數碼類比轉換器 | Book A |
| **AES** | Advanced Encryption Standard | 進階加密標準（對稱加密） | Book C |
| **AI / GenAI** | Artificial Intelligence / Generative AI | 人工智能／生成式人工智能 | Book E |
| **ALU** | Arithmetic and Logic Unit | 算術及邏輯運算器 | Book B |
| **API** | Application Programming Interface | 應用程式介面 | Book C / EC |
| **ASCII** | American Standard Code for Information Interchange | 美國資訊交換標準碼 | Book A |
| **BIOS / UEFI** | Basic Input/Output System / Unified Extensible Firmware Interface | 基本輸入輸出系統／統一可延伸韌體介面 | Book B |
| **bps / Bps** | Bits per second / Bytes per second | 每秒位元數／每秒位元組數 | Book A / C |
| **CA** | Certificate Authority | 核證機關 | Book C |
| **CAPTCHA** | Completely Automated Public Turing test to tell Computers and Humans Apart | 全自動區分電腦和人類的公開圖靈測試（驗證碼） | Book C |
| **CC** | Creative Commons | 共享創意授權 | Book E |
| **CIA** | Confidentiality, Integrity, Availability | 資訊安全鐵三角（保密性、完整性、可用性） | Book C |
| **CLI / GUI** | Command-Line Interface / Graphical User Interface | 命令列介面／圖形用戶介面 | Book B |
| **CPU** | Central Processing Unit | 中央處理器 | Book B |
| **CRC** | Cyclic Redundancy Check | 循環冗餘校驗 | Book C |
| **CSS** | Cascading Style Sheets | 層疊樣式表 | Book C |
| **CSV** | Comma-Separated Values | 逗號分隔值檔案 | Book A / EC |
| **CTS** | Carpal Tunnel Syndrome | 腕管綜合症 | Book E |
| **CU** | Control Unit | 控制單元 | Book B |
| **CVS** | Computer Vision Syndrome | 電腦視覺綜合症 | Book E |
| **DBA** | Database Administrator | 數據庫管理員 | Elective A |
| **DBMS** | Database Management System | 數據庫管理系統 | Book A / EA |
| **DDL / DML / DQL** | Data Definition / Manipulation / Query Language | 數據定義／操作／查詢語言 | Elective A |
| **DDoS / DoS** | Distributed Denial-of-Service / Denial-of-Service | 分散式阻斷服務攻擊／阻斷服務攻擊 | Book C |
| **DHCP** | Dynamic Host Configuration Protocol | 動態主機組態協定 | Book C |
| **DNS** | Domain Name System | 域名系統 | Book C |
| **DPI / PPI** | Dots Per Inch / Pixels Per Inch | 每吋點數／每吋像素數 | Book A |
| **DPP** | Data Protection Principle (under Hong Kong PDPO) | 保障資料原則（《私隱條例》） | Book E |
| **DRAM / SRAM** | Dynamic RAM / Static RAM | 動態／靜態隨機存取記憶體 | Book B |
| **EEPROM** | Electrically Erasable Programmable Read-Only Memory | 電子抹除式可複寫唯讀記憶體 | Book B |
| **EOF** | End of File | 檔案結尾 | Elective C |
| **ER / ERD** | Entity-Relationship / Entity-Relationship Diagram | 實體關係／實體關係圖 | Elective A |
| **ETL** | Extract, Transform, Load | 擷取、轉換與載入（數據倉庫） | Elective A |
| **FD** | Functional Dependency | 函數依賴 | Elective A |
| **FIFO / LIFO** | First-In, First-Out / Last-In, First-Out | 先入先出（佇列）／後入先出（堆疊） | Elective C |
| **FK / PK** | Foreign Key / Primary Key | 外鍵／主鍵 | Book A / EA |
| **FPS** | Frames Per Second | 每秒影格數 | Book A |
| **FTP / SFTP** | File Transfer Protocol / SSH File Transfer Protocol | 檔案傳輸協定／安全檔案傳輸協定 | Book C |
| **GIGO** | Garbage In, Garbage Out | 垃圾進，垃圾出 | Book A |
| **GPU** | Graphics Processing Unit | 圖形處理器 | Book B |
| **HDD / SSD** | Hard Disk Drive / Solid-State Drive | 機械硬碟／固態硬碟 | Book B |
| **HDMI** | High-Definition Multimedia Interface | 高畫質多媒體介面 | Book B |
| **HTML** | HyperText Markup Language | 超文本標記語言 | Book C |
| **HTTP / HTTPS** | HyperText Transfer Protocol (Secure) | 超文本傳輸協定（安全版） | Book C |
| **IaaS / PaaS / SaaS** | Infrastructure / Platform / Software as a Service | 基礎設施／平台／軟件即服務 | Book C |
| **IDE** | Integrated Development Environment | 整合開發環境 | Book D |
| **IDS / IPS** | Intrusion Detection / Prevention System | 入侵偵測／防禦系統 | Book C |
| **IMAP / POP3 / SMTP** | Internet Message Access / Post Office / Simple Mail Transfer Protocol | 互聯網訊息存取／郵局／簡單郵件傳輸協定 | Book C |
| **IoT** | Internet of Things | 物聯網 | Book C / E |
| **IP / IPv4 / IPv6** | Internet Protocol (version 4 / version 6) | 互聯網協定（第 4 版／第 6 版） | Book C |
| **IPO** | Input–Process–Output | 輸入–處理–輸出 | Book A / D |
| **IR** | Instruction Register | 指令暫存器 | Book B |
| **ISP** | Internet Service Provider | 互聯網服務供應商 | Book C |
| **LAN / MAN / WAN / PAN** | Local / Metropolitan / Wide / Personal Area Network | 區域／都會／廣域／個人區域網絡 | Book C |
| **LSB / MSB** | Least Significant Bit / Most Significant Bit | 最低有效位元／最高有效位元 | Book A |
| **MAC** | Media Access Control (Address) | 媒體存取控制（位址） | Book C |
| **MAR / MDR** | Memory Address Register / Memory Data Register | 記憶體位址暫存器／記憶體數據暫存器 | Book B |
| **MICR / OCR / OMR** | Magnetic Ink Character / Optical Character / Optical Mark Recognition | 磁墨字元／光學字元／光學標記辨識 | Book A / B |
| **MITM** | Man-in-the-Middle (Attack) | 中間人攻擊 | Book C |
| **NAT** | Network Address Translation | 網絡位址轉換 | Book C |
| **NFC / RFID** | Near Field Communication / Radio-Frequency Identification | 近場通訊／射頻識別 | Book A / B |
| **NIC** | Network Interface Card | 網絡介面卡 | Book C |
| **NoSQL** | Not Only SQL (Non-relational Database) | 非關聯式數據庫 | Elective A |
| **NVMe / SATA** | Non-Volatile Memory Express / Serial ATA | 非易失性記憶體主機控制器介面／序列進階技術附接 | Book B |
| **OLAP / OLTP** | Online Analytical / Transaction Processing | 線上分析處理／線上交易處理 | Elective A |
| **OS / RTOS** | Operating System / Real-Time Operating System | 作業系統／實時作業系統 | Book B |
| **OSI** | Open Systems Interconnection (Model) | 開放式系統互連模型 | Book C |
| **OSS** | Open-Source Software | 開源軟件 | Book B / E |
| **P2P** | Peer-to-Peer | 點對點（網絡） | Book C |
| **PC** | Program Counter *(in CPU)* / Personal Computer | 程式計數器／個人電腦 | Book B |
| **PCM** | Pulse-Code Modulation | 脈衝編碼調變 | Book A |
| **PDPO** | Personal Data (Privacy) Ordinance *(Hong Kong)* | 《個人資料（私隱）條例》 | Book E |
| **POST** | Power-On Self-Test | 開機自檢 | Book B |
| **QR Code** | Quick Response Code | 二維碼 | Book A |
| **RAID** | Redundant Array of Independent Disks | 獨立磁碟冗餘陣列 | Book B |
| **RAM / ROM** | Random Access Memory / Read-Only Memory | 隨機存取記憶體／唯讀記憶體 | Book B |
| **RDBMS** | Relational Database Management System | 關聯式數據庫管理系統 | Elective A |
| **RGB** | Red, Green, Blue (Additive Colour Model) | 紅綠藍三原色模型 | Book A |
| **RLE** | Run-Length Encoding | 行程長度編碼（無損壓縮） | Book A |
| **RSA** | Rivest–Shamir–Adleman (Asymmetric Encryption) | RSA 非對稱加密演算法 | Book C |
| **RSI** | Repetitive Strain Injury | 重複性勞損 | Book E |
| **SDLC** | Software Development Life Cycle | 軟件開發生命週期 | Elective C |
| **SEO** | Search Engine Optimisation | 搜尋引擎優化 | Book C |
| **SHA** | Secure Hash Algorithm | 安全雜湊演算法 | Book C |
| **SQL** | Structured Query Language | 結構化查詢語言 | Book A / EA |
| **SSH** | Secure Shell | 安全外殼協定 | Book C |
| **SSL / TLS** | Secure Sockets Layer / Transport Layer Security | 安全通訊端層／傳輸層安全協定 | Book C |
| **SVG** | Scalable Vector Graphics | 可縮放向量圖形 | Book A |
| **TCP / UDP** | Transmission Control Protocol / User Datagram Protocol | 傳輸控制協定／用戶數據報協定 | Book C |
| **UAT** | User Acceptance Testing | 用戶驗收測試 | Elective C |
| **UNF** | Unnormalised Form | 未正規化形式 | Elective A |
| **URL** | Uniform Resource Locator | 統一資源定位符（網址） | Book C |
| **USB** | Universal Serial Bus | 通用序列匯流排 | Book B |
| **UTF-8 / UTF-16** | Unicode Transformation Format (8-bit / 16-bit) | 萬國碼轉換格式 | Book A |
| **UTP / STP** | Unshielded / Shielded Twisted Pair | 非屏蔽／屏蔽雙絞線 | Book C |
| **VM** | Virtual Machine | 虛擬機 | Book B |
| **VoIP** | Voice over Internet Protocol | 互聯網語音協定（網絡電話） | Book C |
| **VPN** | Virtual Private Network | 虛擬私人網絡 | Book C |
| **WAP / WLAN** | Wireless Access Point / Wireless Local Area Network | 無線存取點／無線區域網絡 | Book C |
| **WCAG** | Web Content Accessibility Guidelines | 無障礙網頁內容指引 | Book C |
| **WWW** | World Wide Web | 萬維網 | Book C |
| **XSS** | Cross-Site Scripting | 跨站腳本攻擊 | Book C |

---

# Book A: Information Processing (資訊處理)

> **Paper 1 Compulsory Module A** — Covers how raw data is collected, organised, validated, represented digitally (numbers, text, images, audio, video), compressed, and analysed using spreadsheets and basic databases.

---

## A1. Introduction to Information Processing & IPO Cycle

### 1.1 Data vs. Information vs. Knowledge

| Concept | Definition | Example |
| :--- | :--- | :--- |
| **Data (數據)** | Raw, unorganised facts, figures, or symbols without context or meaning on their own. | `85`, `92`, `78`, `6A` |
| **Information (資訊)** | Processed, organised, and structured data that carries meaning and supports decision-making. | "Class 6A's mean ICT score is `85.0`, which is 7 marks above the form average." |
| **Knowledge (知識)** | Insights, rules, and understanding derived by applying experience and judgement to information. | "Students in 6A have mastered Paper 1 theory and should focus next on Elective C tracing." |

### 1.2 The Input–Process–Output (IPO, 輸入–處理–輸出) Cycle

![Book A: IPO Cycle, Data Hierarchy, and Validation vs Verification](images/01_ipo_and_data_validation.svg)

An **Information System (IS, 資訊系統)** executes seven information processing stages across the **IPO Cycle**:
1. **Collection (收集):** Capturing raw data via manual input or automatic sensors/scanners.
2. **Organisation (組織):** Structuring data into fields, records, and tables; removing duplicates.
3. **Storage (儲存):** Saving data and programs in primary or secondary storage for retrieval.
4. **Processing (處理):** Sorting, calculating, filtering, validating, and transforming data into information.
5. **Analysis (分析):** Discovering patterns, summaries, and trends (e.g., via Pivot Tables or SQL queries).
6. **Transmission (傳輸):** Sending data/information across networks (LAN/Internet).
7. **Presentation (展示):** Displaying results clearly via reports, charts, dashboards, or audio-visual output.

> **Garbage In, Garbage Out (GIGO, 垃圾進，垃圾出):** If the input data is inaccurate, incomplete, or corrupted, even a bug-free computer system will produce unreliable output.

### 1.3 Five Attributes of Quality Information (優質資訊五大特質)
1. **Accuracy (準確性):** Free from errors and distortion.
2. **Completeness (完整性):** Contains all relevant details needed for the decision.
3. **Timeliness (及時性):** Available when needed (e.g., live stock prices or real-time MTR arrival times).
4. **Relevance (相關性):** Directly applicable to the user's specific task without irrelevant noise.
5. **Conciseness / Clarity (簡潔清晰):** Easy to interpret (e.g., summary graphs instead of 10,000 raw rows).

### 1.4 Processing Modes: Batch vs. Real-Time vs. Interactive Processing

| Feature | **Batch Processing (批次處理)** | **Real-Time Processing (實時處理)** | **Interactive Processing (互動處理)** |
| :--- | :--- | :--- | :--- |
| **Mechanism** | Transactions are collected over time into a batch and processed all at once, usually off-peak (overnight). | Input is processed immediately with guaranteed rapid response; output affects the ongoing event. | Continuous two-way dialogue between user and system; waits for user commands. |
| **Human Intervention** | Minimal during execution (automated). | Minimal once automated (sensor-driven) or immediate feedback to operator. | High (user drives each action). |
| **Hardware / Cost** | Lower cost; maximises off-peak CPU utilisation. | Expensive (dedicated fault-tolerant hardware & continuous uptime). | Moderate (standard PCs / web servers). |
| **Examples** | Monthly payroll (薪金計算), utility/credit card billing, cheque clearing. | Airline ticket booking (prevents double booking!), Octopus tap-in, ATM withdrawal, autopilot/ICU monitors. | Word processing, online shopping cart browsing, video games. |

---

## A2. Data Organisation & Data Control

### 2.1 Data Hierarchy (數據層次結構)

Ordered strictly from smallest to largest:
$$\text{Bit (位元)} \rightarrow \text{Byte (位元組, 8 bits)} \rightarrow \text{Field (欄位)} \rightarrow \text{Record (記錄)} \rightarrow \text{File / Table (檔案 / 資料表)} \rightarrow \text{Database (數據庫)}$$

- **Master File (主檔案):** Stores relatively permanent, authoritative records (e.g., `CUSTOMERS`, `INVENTORY`).
- **Transaction File (交易檔案):** Stores temporary day-to-day events (e.g., daily sales orders) used to update the Master File.

### 2.2 File Access Modes (檔案存取模式)

| Access Mode | How Records Are Accessed | Suitable Media / Use Case |
| :--- | :--- | :--- |
| **Sequential Access (順序存取)** | Must read records one by one from the beginning in order until the target is reached. | Magnetic tape; batch payroll processing (when nearly every record is processed). |
| **Direct / Random Access (直接／隨機存取)** | Jumps directly to a record's address using a key or hash calculation without scanning prior records. | SSD, HDD, RAM; ATM banking, flight reservations (fast single-record lookup). |
| **Indexed Sequential Access (索引順序存取)** | Maintains an **Index Table (索引表)** mapping key ranges to disk addresses; supports both fast direct lookup and sequential traversal. | Large enterprise databases and library catalogues. |

### 2.3 Automatic Data Collection Technologies (自動數據收集技術)

Automatic capture is **faster** and **eliminates manual typing errors** compared to keyboard entry:
- **Barcode (條碼, 1D):** Parallel dark/light bars read by laser/optical scanner; stores numeric/short alphanumeric product IDs (e.g., EAN-13 in supermarkets); actual price is fetched from the database.
- **QR Code (Quick Response Code, 二維碼, 2D):** Matrix barcode storing far more data (URLs, payment payloads, UTF-8 text), readable from any angle, with built-in **Reed–Solomon error correction** (works even if partially damaged).
- **RFID (Radio-Frequency Identification, 射頻識別):** Uses radio waves between a tag (microchip + antenna) and reader. **No line-of-sight required**, reads multiple tags simultaneously at a distance (e.g., Octopus cards, library self-checkout, warehouse logistics, HKeToll).
- **NFC (Near Field Communication, 近場通訊):** Short-range (~4 cm) subset of RFID enabling secure two-way communication (e.g., Apple Pay, Google Pay, contactless credit cards).
- **OCR (Optical Character Recognition, 光學字元辨識):** Converts scanned images of printed/handwritten text into editable digital characters (e.g., car licence plate recognition, digitising books).
- **OMR (Optical Mark Recognition, 光學標記辨識):** Detects pencil/pen marks in fixed positions on pre-printed forms (e.g., **HKDSE MC answer sheets**, lottery tickets). Extremely fast and accurate.
- **MICR (Magnetic Ink Character Recognition, 磁墨字元辨識):** Reads characters printed in iron-oxide magnetic ink at the bottom of bank cheques; resistant to smudges/folds and hard to forge.

### 2.4 Critical Exam Distinction: Data Validation vs. Data Verification

| Dimension | **Data Validation (數據有效性檢驗)** | **Data Verification (數據校驗)** |
| :--- | :--- | :--- |
| **Purpose** | Checks whether input data is **reasonable, complete, and obeys predefined rules**. | Checks whether entered data **accurately matches the original source document**. |
| **Performed By** | **Computer software** automatically at input time. | **Humans** (or computer comparing two human entries). |
| **Can it guarantee truth/correctness?** | **NO!** E.g., typing age `19` instead of `17` passes a Range Check (`0–120`) even though it is factually wrong. | **Minimises transcription errors**, though if the original source paper itself had an error, verification cannot catch it. |
| **Methods** | 9 Automated Validation Checks (see table below). | **1. Double Entry (雙重輸入):** Two operators (or one user entering password twice) input data; system compares both.<br>**2. Proofreading / Visual Check (人工核對):** Operator visually compares screen data against the source document. |

### 2.5 Nine Essential Data Validation Checks (九大數據有效性檢驗)

| Validation Check | Chinese Name | Rule Checked | Concrete Example |
| :--- | :--- | :--- | :--- |
| **1. Presence Check** | 存在檢驗 | Mandatory field cannot be left blank (`NULL` / empty). | Student Name or HKID cannot be empty. |
| **2. Range Check** | 範圍檢驗 | Numeric/date value falls within an allowed lower and upper bound. | Exam mark must satisfy `0 <= score <= 100`. |
| **3. Data Type Check** | 數據類型檢驗 | Input matches the required data type (integer, float, date, boolean). | Rejecting `"ABC"` in a numeric `Age` field. |
| **4. Format Check** | 格式檢驗 | Input follows a fixed character pattern (mask / regex). | HKID: `1–2 letters + 6 digits + (1 check char)`; Email must contain `@` and domain. |
| **5. Length Check** | 長度檢驗 | Exact number (or min/max range) of characters. | Hong Kong phone number must be exactly `8` digits; password ≥ `8` characters. |
| **6. Fixed Value / Lookup Check** | 固定值／查表檢驗 | Value must match an entry in a predefined valid list. | Gender must be `'M'` or `'F'`; Class must exist in `{'6A','6B','6C','6D'}`. |
| **7. Consistency Check** | 一致性檢驗 | Logical relationship between **two or more fields** must hold. | `ReturnDate >= BorrowDate`; `Age` must match `DateOfBirth`. |
| **8. Uniqueness Check** | 唯一性檢驗 | Value does not already exist in the database (prevents duplicates). | `StudentID`, `Email`, or `HKID` primary key must be unique. |
| **9. Check Digit** | 檢驗數位 | Extra digit computed mathematically from the preceding digits and appended to detect transcription/transposition errors. | ISBN-13, HKID bracket character, EAN-13 barcode, Credit Card (Luhn algorithm). |

#### Worked Exam Example: Weighted Modulus-11 Check Digit
**Question:** Calculate the Modulus-11 check digit for code `3528` using weights `5, 4, 3, 2` respectively, where `Check Digit = Weighted Sum mod 11` (use `'X'` if remainder is `10`).

1. **Multiply each digit by its positional weight:**  
   $$(3 \times 5) + (5 \times 4) + (2 \times 3) + (8 \times 2) = 15 + 20 + 6 + 16 = 57$$
2. **Take remainder modulo 11:**  
   $$57 \bmod 11 = 2 \quad (\text{since } 11 \times 5 = 55,\; 57 - 55 = 2)$$
3. **Final Validated Code:** `35282`.

> **Exam Trap — Why use DISTINCT positional weights (5, 4, 3, 2) instead of simple digit sum?**  
> Without distinct weights, a **Transposition Error (對調錯誤)** — accidentally swapping two adjacent digits such as typing `5328` instead of `3528` — produces the exact same unweighted sum (`3+5+2+8 = 5+3+2+8 = 18`) and goes **undetected**! With distinct weights, `5328` gives `(5×5)+(3×4)+(2×3)+(8×2) = 59`, and `59 mod 11 = 4 ≠ 2`, catching the swap immediately.

---

## A3. Data Representation (數據表示法)

### 3.1 Number Systems & Conversions (進制與轉換)

Computers use **Binary (Base-2, 二進制)** because electronic circuits (transistors) reliably represent two stable voltage states: `ON (1)` and `OFF (0)`.

| Number System | Base (Radix) | Digits Used | Example | Relationship to Binary |
| :--- | :---: | :--- | :--- | :--- |
| **Denary / Decimal (十進制)** | 10 | `0–9` | `173₁₀` | Standard human counting |
| **Binary (二進制)** | 2 | `0, 1` | `10101101₂` | Native machine representation |
| **Octal (八進制)** | 8 | `0–7` | `255₈` | 1 octal digit = **3 bits** |
| **Hexadecimal (十六進制)** | 16 | `0–9, A–F` (`A=10 … F=15`) | `AD₁₆` (`0xAD`) | 1 hex digit = **4 bits (1 nibble)** |

**Quick Conversion Rules:**
- **Denary → Binary:** Repeatedly divide by `2` and read remainders from **bottom to top**.
- **Binary ↔ Hexadecimal:** Split binary into **4-bit groups from right to left** (pad leading zeros on the left if needed), and map each 4-bit group directly to `0–F`.  
  *Example:* `1010 1101₂` → `1010₂ = 10 = A`, `1101₂ = 13 = D` → **`AD₁₆`**.
- **Why do programmers use Hexadecimal?**
  1. Much **shorter and easier for humans to read/write** than long strings of `0`s and `1`s (reduces human error).
  2. **Exact 1-to-4 mapping** between 1 hex digit and 4 bits makes conversion to/from binary trivial (used in MAC addresses, IPv6, memory addresses, RGB colour codes like `#FF5733`).

### 3.2 Storage & Transmission Units (儲存與傳輸單位)

| Prefix Type | Units | Exact Multiplier | Usage Context |
| :--- | :--- | :--- | :--- |
| **Binary Prefixes (IEC)** | **KiB, MiB, GiB, TiB** (often written KB/MB/GB in HKDSE file-size calculations!) | $1024 = 2^{10}$ per step (`1 KiB = 1024 B`, `1 MiB = 1024² B`) | OS memory/RAM & HKDSE exam calculations *(check question note: `1 KB = 1024 B` vs `1000 B`)*. |
| **Decimal Prefixes (SI)** | **KB, MB, GB, TB** | $1000 = 10^3$ per step | Hard drive/SSD manufacturers, network speeds. |
| **Bandwidth vs. Transfer Rate** | **bps** (bits/s) vs. **Bps** (Bytes/s) | $1\text{ Byte} = 8\text{ bits} \Rightarrow 100\text{ Mbps} = 12.5\text{ MB/s}$ | **Trap:** Lowercase `b` = bits; uppercase `B` = Bytes! Always divide `bps` by `8` to get `B/s`. |

### 3.3 Signed Integer Representation: Two's Complement & Overflow

![Book A: Two's Complement, Overflow, Bitmap vs Vector, and Audio Sampling](images/02_twos_complement_and_multimedia.svg)

For an **$n$-bit** representation:

| Representation | Positive `+0` / `-0` Issue? | $n$-bit Range | 8-bit Range | Notes |
| :--- | :---: | :---: | :---: | :--- |
| **Unsigned Binary (無符號二進制)** | N/A | $0$ to $2^n - 1$ | `0` to `255` | Non-negative integers only. |
| **Sign-and-Magnitude (符號與數值)** | Yes (`00000000` & `10000000`) | $-(2^{n-1}-1)$ to $+(2^{n-1}-1)$ | `-127` to `+127` | MSB `0`=`+`, `1`=`-`; awkward for ALU subtraction. |
| **One's Complement (一進制補碼)** | Yes (`00000000` & `11111111`) | $-(2^{n-1}-1)$ to $+(2^{n-1}-1)$ | `-127` to `+127` | Invert all bits to negate. |
| **Two's Complement (二進制補碼)** | **NO (unique zero!)** | $-2^{n-1}$ to $+(2^{n-1}-1)$ | **`-128` to `+127`** | **Standard in all modern CPUs!** Subtraction becomes addition: $A - B = A + (-B)$. |

**Fast Two's Complement Rules (8-bit):**
1. **Bit Weights Method:** The **MSB (Most Significant Bit, 最高有效位元)** carries weight **$-128$**; remaining bits carry $+64, +32, +16, +8, +4, +2, +1$.  
   *Example:* `11101011₂` = $-128 + 64 + 32 + 8 + 2 + 1 = -21_{10}$.
2. **Negation ("Flip & Add 1"):** To represent $-21$: write $+21$ (`00010101`) → invert all bits (`11101010`) → add `1` (`11101011`).
3. **Shortcut ("Copy from right up to first `1`, flip the rest"):** Starting from LSB of `00010101`, keep the rightmost `1`, then invert every bit to its left → `11101011`.

> **Classic HKDSE Exam Trap — Overflow Error (溢出錯誤) in Two's Complement:**  
> Overflow happens when the mathematical result exceeds the representable range (`[-128, +127]` for 8-bit):
> - `(+ve) + (+ve)` yields a `(-ve)` result (MSB becomes `1`) → **OVERFLOW!** (e.g., `80 + 60 = 140 > 127`)
> - `(-ve) + (-ve)` yields a `(+ve)` result (MSB becomes `0`) → **OVERFLOW!** (e.g., `-90 + (-50) = -140 < -128`)
> - `(+ve) + (-ve)` → **CAN NEVER OVERFLOW!**  
> - **CRITICAL:** A **carry-out bit** past the 8th bit is **simply discarded** in Two's Complement and does **NOT** automatically mean overflow! E.g., `(-1) + (+1) = 11111111 + 00000001 = (1)00000000 = 0` (discard carry `1`; result `0` is completely valid with NO overflow!).

### 3.4 Character Encoding Standards (字符編碼標準)

| Standard | Bit Length / Bytes | Character Set Supported | Key HKDSE Exam Facts |
| :--- | :--- | :--- | :--- |
| **ASCII** *(American Standard Code for Information Interchange)* | **7-bit** (128 chars; stored in 1 byte / 8-bit extended = 256) | English letters (`A–Z`, `a–z`), digits (`0–9`), punctuation, control chars. | Memorise anchor codes: `'0' = 48`, `'A' = 65`, `'a' = 97` (`'a' - 'A' = 32`). Cannot represent Chinese! |
| **Big5 (大五碼)** | **2 bytes (16-bit)** per Chinese char | ~13,000 **Traditional Chinese** characters (Hong Kong / Taiwan). | Backwards compatible with 1-byte ASCII; does NOT cover Simplified Chinese or HKSCS without extension. |
| **GB2312 / GBK / GB18030** | **2 bytes** (GB18030: 1–4 bytes) | **Simplified Chinese** (Mainland China; GB18030 also covers Traditional & minority scripts). | Incompatible with Big5 code points! |
| **Unicode (萬國碼) — UTF-8 / UTF-16 / UTF-32** | **UTF-8:** Variable **1–4 bytes** (ASCII=1B, Chinese=3B)<br>**UTF-16:** 2 or 4 bytes<br>**UTF-32:** Fixed 4 bytes | **Universal** (>149,000 characters: Traditional + Simplified Chinese, English, Japanese, Arabic, Emojis in ONE document!). | **UTF-8** is the global web standard because it is ASCII-compatible, space-efficient for English/HTML tags, and prevents **Mojibake / Garbled Text (亂碼)**. |

> **Why does Garbled Text (亂碼) occur?** When a text file encoded in one standard (e.g., **Big5**) is opened and decoded by software assuming a different standard (e.g., **GBK** or **UTF-8**), the same binary byte sequences are mapped to completely wrong characters. **Solution:** Standardise on **Unicode (UTF-8)** across both sender and receiver.

### 3.5 Multimedia Representation & Uncompressed File Size Formulas

#### A. Digital Images: Bitmap (Raster) vs. Vector Graphics

| Criterion | **Bitmap / Raster Graphics (點陣圖)** | **Vector Graphics (向量圖)** |
| :--- | :--- | :--- |
| **Representation** | 2D grid of coloured **Pixels (像素)**; each pixel stores a colour code (e.g., 24-bit RGB = 8 bits each for R, G, B → $2^{24} \approx 16.7\text{M}$ colours). | Mathematical formulas defining geometric primitives (lines, curves, polygons, coordinates, stroke, fill). |
| **Scaling / Zooming** | Loses sharpness; exhibits **pixelation / jagged edges (起格／鋸齒)** when enlarged. | **Resolution-independent** — scales to billboard size with razor-sharp edges! |
| **File Size** | Depends on **Resolution ($W \times H$)** and **Colour Depth (色彩深度, bits/pixel)**; generally larger. | Depends on **number of geometric objects** (independent of display dimensions); generally very small. |
| **Best Use Cases** | Realistic photographs, scanned artwork, complex textures. | Company logos, icons, maps, fonts, technical CAD diagrams. |
| **Common Formats** | `BMP` (uncompressed), `PNG` (lossless + transparency), `JPEG` (lossy), `GIF` (256 colours, animation), `WebP`. | `SVG`, `AI`, `EPS`, `PDF` (vector elements). |

- **DPI (Dots Per Inch, 每吋點數) / PPI (Pixels Per Inch, 每吋像素數):** Measures physical print/display density. A $4\text{"} \times 6\text{"}$ photo scanned at $300\text{ DPI}$ has pixel dimensions $(4 \times 300) \times (6 \times 300) = 1200 \times 1800\text{ pixels}$.

#### B. Digital Audio (數碼音訊)
Converting continuous **Analogue Sound Waves (類比聲波)** into digital binary via an **ADC (Analogue-to-Digital Converter, 類比數碼轉換器)** requires:
1. **Sampling (取樣):** Measuring wave amplitude at regular time intervals. **Sampling Rate (取樣率, Hz)** = samples per second (CD quality = $44.1\text{ kHz} = 44,100\text{ Hz}$). Higher rate captures higher frequencies more faithfully.
2. **Quantisation (量化):** Rounding each sample's amplitude to the nearest discrete binary level. **Bit Depth / Sample Size (位元深度 / 取樣大小, bits)** = bits per sample (CD = $16\text{-bit} \rightarrow 2^{16} = 65,536$ levels). Higher bit depth improves dynamic range and reduces quantisation noise.
3. **Channels (聲道):** Mono (`1` channel) vs. Stereo (`2` channels).
- **Waveform Audio (PCM/WAV, MP3, FLAC)** stores actual recorded sound samples (large, supports vocals/any sound). **MIDI (Musical Instrument Digital Interface)** stores musical performance instructions (note pitch, duration, instrument ID, velocity) — tiny file size, easy to edit tempo/instrument, but **cannot record human voice** and playback depends on the device's synthesiser.

#### C. Digital Video (數碼視訊)
A sequence of bitmap frames displayed rapidly (**Frame Rate — FPS, 每秒影格數**, typically 24, 30, or 60 fps) synchronised with an audio track.

#### D. Essential Uncompressed File Size Formulas (MUST MEMORISE!)

| Media Type | Uncompressed Size Formula (in **Bytes**) | Worked HKDSE Example |
| :--- | :--- | :--- |
| **Bitmap Image** | $\text{Size (B)} = \dfrac{\text{Width} \times \text{Height} \times \text{Colour Depth (bits)}}{8}$ | $1920 \times 1080$ image, 24-bit colour:<br>$\frac{1920 \times 1080 \times 24}{8} = 6,220,800\text{ B} \approx 5.93\text{ MiB}$ |
| **Digital Audio** | $\text{Size (B)} = \dfrac{\text{Sampling Rate (Hz)} \times \text{Bit Depth (bits)} \times \text{Channels} \times \text{Duration (s)}}{8}$ | 3-min (180 s) Stereo CD audio ($44,100\text{ Hz}$, 16-bit):<br>$\frac{44100 \times 16 \times 2 \times 180}{8} = 31,752,000\text{ B} \approx 30.28\text{ MiB}$ |
| **Digital Video** *(video track)* | $\text{Size (B)} = \dfrac{W \times H \times \text{Colour Depth} \times \text{FPS} \times \text{Duration (s)}}{8}$ | 10-sec 720p ($1280 \times 720$), 24-bit, 30 fps:<br>$\frac{1280 \times 720 \times 24 \times 30 \times 10}{8} = 829,440,000\text{ B} \approx 791.0\text{ MiB}$ |

### 3.6 Data Compression: Lossless vs. Lossy (無損壓縮 vs. 有損壓縮)

$$\text{Compression Ratio (壓縮比)} = \dfrac{\text{Original File Size}}{\text{Compressed File Size}}$$

| Criterion | **Lossless Compression (無損壓縮)** | **Lossy Compression (有損壓縮)** |
| :--- | :--- | :--- |
| **Data Fidelity** | **100% exact bit-for-bit reconstruction** upon decompression; zero data lost. | **Permanently discards** less-perceptible details (e.g., frequencies outside human hearing, subtle colour differences). |
| **Compression Ratio** | Lower (moderate reduction, e.g. 2:1). | Much higher (dramatic reduction, e.g. 10:1 to 50:1). |
| **Algorithms / Formats** | **RLE (Run-Length Encoding, 行程長度編碼)** (e.g., `AAAAABBB` → `5A3B`), Huffman/LZ77; `ZIP`, `PNG`, `FLAC`, `GIF`. | Psychoacoustic masking / DCT transform; `JPEG`, `MP3`, `AAC`, `MP4 (H.264 / H.265)`. |
| **Mandatory Uses** | **Text documents, program executables, source code, databases, medical X-rays** (losing even 1 bit corrupts the file!). | Streaming video/audio, web photos where small size and fast loading outweigh imperceptible quality loss. |

---

## A4. Data Manipulation & Analysis: Spreadsheets & Core Databases

### 4.1 Spreadsheet Cell Referencing (儲存格參照)

| Reference Type | Syntax | Behaviour When Copied Across Rows / Columns | Typical Use |
| :--- | :---: | :--- | :--- |
| **Relative Reference (相對參照)** | `A1` | Both column and row adjust relative to new position. | Row-by-row calculations (`=B2*C2`). |
| **Absolute Reference (絕對參照)** | `$A$1` | Both column and row stay **locked**. | Tax rate, exchange rate, `VLOOKUP` table array, `RANK` range! |
| **Mixed Reference (混合參照)** | `$A1` or `A$1` | Only the column (`$A`) or only the row (`$1`) stays locked. | Multiplication tables / 2D cross-tables. |

### 4.2 High-Yield HKDSE Spreadsheet Functions

| Category | Function & Syntax | Exam Traps & Notes |
| :--- | :--- | :--- |
| **Aggregation** | `SUM(range)`, `AVERAGE(range)`, `MAX(range)`, `MIN(range)` | `AVERAGE` **ignores empty cells and text**, but **includes `0`**! |
| **Counting** | `COUNT(range)` — numbers only<br>`COUNTA(range)` — non-empty cells (numbers + text)<br>`COUNTBLANK(range)` — empty cells | **Trap:** Using `COUNT` on a column of student names returns `0`! Use `COUNTA` for text. |
| **Conditional** | `COUNTIF(range, criteria)`<br>`SUMIF(criteria_range, criteria, sum_range)`<br>`COUNTIFS(...)`, `SUMIFS(...)` | Criteria with operators MUST be in quotes: `">=50"`, `"<>0"`, `"6A"`. |
| **Logical** | `IF(cond, val_true, val_false)`<br>`AND(c1, c2, ...)`, `OR(c1, c2, ...)`, `NOT(c)` | Nested `IF` evaluates left-to-right; first true branch stops evaluation. |
| **Lookup** | `VLOOKUP(lookup_val, table_array, col_idx, [range_lookup])`<br>`HLOOKUP(...)` | **CRITICAL TRAP:**<br>• `FALSE` (0) = **Exact Match** (table need NOT be sorted; returns `#N/A` if not found).<br>• `TRUE` (1, default!) = **Approximate Match** (1st column **MUST be sorted ascending**, finds largest value `<= lookup_val`, used for Grade Bands!).<br>• Always lock `table_array` with `$` (e.g., `$G$2:$H$6`)! |
| **Ranking & Math** | `RANK(num, ref, [order])`<br>`ROUND(n, d)`, `INT(n)`, `MOD(n, div)` | `order = 0` (or omitted) = **Descending** (highest score is Rank 1); `order = 1` = **Ascending** (fastest race time is Rank 1). Lock `ref` with `$`! |
| **Text** | `LEFT(s, n)`, `RIGHT(s, n)`, `MID(s, start, n)`, `LEN(s)`, `FIND(sub, s)`, `UPPER(s)`, `LOWER(s)` | Spreadsheet string positions are **1-indexed** (unlike Python's 0-indexed!). E.g., extract username from email `A2`: `=LEFT(A2, FIND("@", A2)-1)`. |

### 4.3 Data Analysis Tools in Spreadsheets
- **Sorting (排序):** Reorders rows by primary key (and secondary tie-breaker key) in ascending/descending order.
- **Filtering (篩選):** Temporarily hides rows that do not satisfy criteria without deleting underlying data.
- **Pivot Table (樞紐分析表):** Interactive summary tool that dynamically groups, cross-tabulates, counts, sums, and averages large datasets by dragging fields into **Rows, Columns, Values, and Filters** without writing complex formulas.
- **What-If Analysis (假設分析):** Tests how changing input assumptions affects outcomes (e.g., **Goal Seek 目標搜尋** finds the input needed to reach a target profit).
- **Chart Selection Guide:**
  - **Bar / Column Chart:** Compare discrete categories (e.g., sales by branch).
  - **Line Chart:** Show continuous trends over time (e.g., monthly temperature/revenue).
  - **Pie Chart:** Show proportions/percentages of a single whole (total = 100%).
  - **Scatter Plot:** Show correlation between two continuous numerical variables.

### 4.4 Core Database Concepts & Paper 1 Single-Table SQL

*(Full ER modelling, 1NF–3NF normalisation, multi-table JOINs, and subqueries are detailed in [Elective A: Databases](06_Elective_A_Databases.md).)*

| Criterion | **Spreadsheet (電子試算表)** | **Relational Database / DBMS (關聯式數據庫)** |
| :--- | :--- | :--- |
| **Best Used For** | Financial modelling, complex numerical formulas, charts, small single-user datasets. | Large structured datasets, multiple linked tables, multi-user concurrent access, strict validation & security. |
| **Data Redundancy** | High (flat tables force repeating data). | Minimised through normalisation & Foreign Key links. |
| **Concurrency & Access Control** | Limited (usually one editor at a time or coarse permissions). | Fine-grained user privileges & simultaneous multi-user transactions. |

**Paper 1 Core Single-Table SQL Syntax:**
```sql
-- Retrieve Class 6A students scoring >= 80, sorted highest score first
SELECT StudentID, Name, Score
FROM STUDENT
WHERE Class = '6A' AND Score >= 80
ORDER BY Score DESC;

-- Pattern matching with wildcards: '%' (0 or more chars), '_' (exactly 1 char)
SELECT Name FROM STUDENT
WHERE Name LIKE 'Chan%';

-- Summary statistics using aggregate functions
SELECT COUNT(*) AS TotalStudents, AVG(Score) AS MeanScore, MAX(Score) AS Highest
FROM STUDENT
WHERE Class IN ('6A', '6B');
```

---

## Book A Quick Revision Checklist
- [ ] Explain **Data vs. Information** and trace the **IPO Cycle** with feedback.
- [ ] Contrast **Batch Processing** vs. **Real-Time Processing** with concrete Hong Kong examples.
- [ ] Distinguish **Data Validation** vs. **Data Verification**, and name all **9 validation checks**.
- [ ] Compute a **Weighted Modulus-11 Check Digit** and explain why distinct weights catch transposition errors.
- [ ] Convert fluently between **Denary, Binary, and Hexadecimal**, and explain why Hex is used.
- [ ] Convert negative integers to **8-bit Two's Complement** and apply the **Overflow** rule accurately.
- [ ] Contrast **ASCII, Big5, GBK, and Unicode (UTF-8)** and explain **garbled text (亂碼)**.
- [ ] Compute **uncompressed file sizes** for Bitmap Image, Digital Audio, and Video (watching bits vs. Bytes!).
- [ ] Master `$A$1` locking, `VLOOKUP(..., FALSE/TRUE)`, `SUMIF`, `COUNTIF`, `RANK`, `LEFT/FIND`, and Pivot Tables.

---

# Book B: Computer System Fundamentals (電腦系統基礎)

> **Paper 1 Compulsory Module B** — Covers computer architecture (**Von Neumann Model**, **CPU internals**, **ALU**, **CU**, **PC/IR/MAR/MDR/ACC**, **System Buses**, **Fetch–Decode–Execute Cycle**), memory hierarchy, primary/secondary storage, I/O peripherals, logic gates, operating systems, and software translators.

---

## B1. Basic Machine Organisation, CPU Architecture & Machine Cycle

### 1.1 Von Neumann Architecture (馮紐曼架構) & Stored-Program Concept (儲存程式概念)

![Book B Hero 1: CPU Internal Architecture, Von Neumann Model & System Buses](images/03_cpu_architecture_and_buses.svg)

All general-purpose modern computers are built upon the **Von Neumann Architecture (馮紐曼架構)**, whose defining principle is the **Stored-Program Concept (儲存程式概念)**:
- **Both program instructions AND data are stored together in the same Main Memory (RAM)** in binary form.
- The **Central Processing Unit (CPU, 中央處理器)** fetches instructions sequentially from Main Memory, decodes them, and executes them one by one via shared **System Buses (系統匯流排)**.
- **Advantage:** The computer can run completely different software simply by loading a new program into RAM — no physical rewiring of hardware is needed!
- **Limitation (Von Neumann Bottleneck, 馮紐曼瓶頸):** Because instructions and data share the same Data Bus, the CPU cannot fetch an instruction and read/write data over the bus simultaneously. Modern CPUs mitigate this using high-speed on-chip **Cache Memory (快取記憶體)**.

### 1.2 Internal Components of the CPU (CPU 內部核心組件)

| Component | Abbreviation | Chinese Name | Core Function |
| :--- | :---: | :--- | :--- |
| **Control Unit** | **CU** | 控制單元 | Fetches instructions from RAM, **decodes** the opcode, and generates **control signals** along the Control Bus to coordinate the ALU, registers, memory, and I/O devices in sync with the **System Clock (系統時脈)**. |
| **Arithmetic and Logic Unit** | **ALU** | 算術及邏輯運算器 | Performs all **arithmetic operations** (`+`, `-`, `×`, `÷`, bit shifting) and **logical/comparison operations** (`AND`, `OR`, `NOT`, `=`, `<`, `>`). Updates **Status Flags** (Zero, Carry, Overflow, Negative). |
| **Program Counter** | **PC** | 程式計數器 | Register storing the memory address of the **NEXT instruction** to be fetched. Auto-increments (`PC ← PC + 1`) after each fetch, unless overwritten by a `JUMP` / `BRANCH` instruction. |
| **Instruction Register** | **IR** | 指令暫存器 | Register holding the **CURRENT instruction** being decoded and executed (consisting of an **Opcode 操作碼** and an **Operand 操作數**). |
| **Memory Address Register** | **MAR** | 記憶體位址暫存器 | Register holding the specific RAM address that the CPU wants to **read from or write to**; connected directly to the **Address Bus**. |
| **Memory Data Register** *(also MBR)* | **MDR** *(MBR)* | 記憶體數據暫存器 | Register acting as a two-way buffer holding data or instructions **just read from** or **about to be written to** RAM; connected directly to the **Data Bus**. |
| **Accumulator** | **ACC** | 累加器 | Register temporarily holding **intermediate results** calculated by the ALU, minimising slow round-trips to RAM. |
| **Cache Memory** | **L1 / L2 / L3** | 快取記憶體 | Ultra-fast on-chip **SRAM** storing frequently accessed instructions and data to reduce CPU idle time waiting for slower DRAM. |

### 1.3 System Buses (系統匯流排)

A **Bus (匯流排)** is a set of parallel electrical wires carrying binary signals between the CPU, Main Memory, and I/O controllers:

| System Bus | Direction | Carries What? | Width / Capacity Impact |
| :--- | :---: | :--- | :--- |
| **Address Bus (位址匯流排)** | **Unidirectional (單向)**<br>`CPU → RAM / I/O` | Memory addresses from **MAR** specifying *where* to read or write. | An $n$-bit Address Bus can address up to **$2^n$ memory locations** (e.g., 32-bit addresses $2^{32}\text{ B} = 4\text{ GiB}$ max; 64-bit addresses vastly more). |
| **Data Bus (數據匯流排)** | **Bidirectional (雙向)**<br>`CPU ↔ RAM / I/O` | Actual binary **instructions and data** moving to/from **MDR**. | Wider Data Bus (e.g., 64-bit vs. 32-bit) transfers **more bits per clock cycle**, increasing throughput. |
| **Control Bus (控制匯流排)** | **Bidirectional (雙向)**<br>`CPU ↔ RAM / I/O` | Timing & command signals: `Memory Read`, `Memory Write`, `Clock pulses`, `Interrupt Request (IRQ)`, `Reset`. | Coordinates *when* and *how* devices use the Address and Data Buses without conflict. |

### 1.4 The Machine Cycle: Fetch–Decode–Execute–Store (機器週期全流程)

![Book B Hero 2: CPU Machine Cycle Fetch-Decode-Execute-Store Workflow](images/04_cpu_fetch_decode_execute_cycle.svg)

Every machine-code instruction executes through four repeating stages synchronised by the **System Clock**:

1. **Fetch (提取):**
   - `MAR ← PC` — The address of the next instruction is copied from the **Program Counter (PC)** into the **Memory Address Register (MAR)**.
   - The address is placed on the **Address Bus**; the **CU** sends a `READ` signal via the **Control Bus**.
   - `MDR ← Memory[MAR]` — Main Memory sends the instruction back along the **Data Bus** into the **Memory Data Register (MDR)**.
   - `IR ← MDR` — The instruction is copied into the **Instruction Register (IR)**.
   - `PC ← PC + 1` — The **PC** increments automatically to point to the next instruction in memory.
2. **Decode (解碼):**
   - The **Control Unit (CU)** examines the binary instruction in **IR**, separating the **Opcode (操作碼)** (what action to perform, e.g., `ADD`) from the **Operand (操作數)** (the value or memory address of the data, e.g., `0x0051`).
   - If the operand is a memory address, the CPU fetches that operand from RAM via `MAR` and `MDR`.
3. **Execute (執行):**
   - The **CU** dispatches control signals to the appropriate hardware unit.
   - For arithmetic/logic instructions, the **ALU** computes the operation (e.g., adding the value in `MDR` to `ACC`).
   - For branch/jump instructions (e.g., `if` / loops), the **CU** overwrites `PC` with the target jump address.
4. **Store / Write-Back (寫回儲存):**
   - The **ALU** writes the result into the **Accumulator (ACC)**, or (for a `STORE` instruction) copies the destination address to `MAR`, data to `MDR`, and issues a `WRITE` signal on the Control Bus to save it into RAM.

> **Pipelining (管線處理):** Modern CPUs overlap stages of consecutive instructions like a factory assembly line — while Instruction 1 is being **Executed**, Instruction 2 is being **Decoded**, and Instruction 3 is being **Fetched** — dramatically boosting instruction throughput!

### 1.5 Five Key Factors Affecting CPU Performance (影響 CPU 效能五大因素)

| Factor | Unit / Example | How It Improves Performance | Trade-Off / Caveat |
| :--- | :--- | :--- | :--- |
| **1. Clock Speed (時脈頻率)** | **GHz** (e.g., `3.6 GHz` = 3.6 billion cycles/s) | More fetch-decode-execute cycles completed per second. | Higher power consumption & heat dissipation; cannot compare solely across different CPU architectures. |
| **2. Number of Cores (核心數目)** | Dual / Quad / Octa-core (`8-core`) | Enables **Parallel Processing (並行處理)** — executing multiple independent threads/programs simultaneously. | Only speeds up a single task if the software is written to support **multi-threading (多執行緒)**. |
| **3. Cache Size (快取容量)** | L1 (KB), L2 (MB), L3 (MB) | Larger cache raises the **Cache Hit Rate (快取命中率)**, reducing slow waits for RAM. | SRAM is very expensive and takes up silicon die area. |
| **4. Word Size (字長)** | `32-bit` vs. `64-bit` | Number of bits the CPU processes in one single operation (register & ALU width). 64-bit handles larger numbers natively and supports $>4\text{ GiB}$ RAM. | Requires a 64-bit OS and 64-bit applications for full benefit. |
| **5. Bus Width & Speed (匯流排寬度)** | 64-bit Data Bus; 48-bit Address Bus | Transfers more data per cycle and addresses larger physical RAM capacities. | Requires matching motherboard chipset & high-speed RAM modules. |

---

## B2. Memory Hierarchy, Primary & Secondary Storage

![Book B: Memory Hierarchy Pyramid, Virtual Memory & RAID Levels](images/05_memory_hierarchy_and_virtual_memory.svg)

### 2.1 Primary Memory (主記憶體): RAM vs. ROM

| Feature | **RAM (Random Access Memory, 隨機存取記憶體)** | **ROM (Read-Only Memory, 唯讀記憶體)** |
| :--- | :--- | :--- |
| **Volatility (易失性)** | **Volatile (易失性):** All contents are lost immediately when power is turned off. | **Non-volatile (非易失性):** Permanently retains contents without power. |
| **Read / Write** | Read and write freely at very high speed. | Normally read-only during operation (**EEPROM / Flash ROM** allows controlled firmware updates). |
| **Main Types** | **DRAM (Dynamic RAM):** Used as Main Memory (cheaper, denser, needs constant refreshing).<br>**SRAM (Static RAM):** Used as **CPU Cache** (much faster, no refresh needed, expensive). | Mask ROM, PROM, EPROM, **EEPROM / Flash ROM** (reprogrammable electrically). |
| **Primary Role** | Temporarily holds the **running OS**, active applications, and currently processed data. | Permanently stores **BIOS / UEFI** firmware, **POST (Power-On Self-Test, 開機自檢)**, and **Bootstrap Loader (開機引導程式)**. |

#### Computer Boot-Up Sequence (電腦啟動流程 — Classic DSE Question!)
1. Power ON → CPU executes firmware stored in **ROM (BIOS / UEFI)**.
2. **POST (Power-On Self-Test, 開機自檢)** checks that critical hardware (RAM, keyboard, storage, GPU) is working properly.
3. **Bootstrap Loader (開機引導程式)** locates the **Operating System (OS)** on secondary storage (SSD/HDD) and loads the OS kernel into **RAM**.
4. Control passes to the OS, which displays the desktop/login screen.

### 2.2 Virtual Memory (虛擬記憶體) & Thrashing (過度置換)

- **How it works:** When physical **RAM** becomes full and cannot hold all open applications, the OS reserves a portion of secondary storage (SSD/HDD) as a **Page File / Swap Space (虛擬記憶體分頁檔)**. Inactive memory pages are moved (**Swapped Out / Paged Out**) to disk, freeing RAM for active tasks; when needed again, they are **Swapped In**.
- **Benefit:** Allows running larger or more simultaneous programs than physical RAM alone permits.
- **Drawback — Thrashing (過度置換 / 磁碟顛簸):** Because secondary storage is orders of magnitude slower than RAM, severe RAM shortage causes the OS to spend almost all its time constantly swapping pages back and forth instead of executing user tasks — causing extreme slowdown and heavy disk activity.
- **Exam Solution:** **Install more physical RAM** (upgrading HDD to SSD helps reduce swap latency, but adding RAM eliminates thrashing!).

### 2.3 Secondary Storage (輔助儲存裝置): HDD vs. SSD vs. Optical vs. Cloud

| Criterion | **HDD (Hard Disk Drive, 機械硬碟)** | **SSD (Solid-State Drive, 固態硬碟)** |
| :--- | :--- | :--- |
| **Technology** | Magnetic spinning **platters (磁碟片)** organised into **tracks (磁軌)** and **sectors (磁區)** with moving read/write heads. | **NAND Flash Memory** semiconductor chips (solid-state; **NVMe PCIe** or **SATA** interface). |
| **Moving Parts & Shock Resistance** | Has mechanical moving parts → **fragile to drops/vibrations**, audible noise, heavier. | **No moving parts** → shock-resistant, completely silent, lightweight, lower power (ideal for laptops). |
| **Access Speed** | Slower — bottlenecked by **Seek Time (尋道時間)** and **Rotational Latency (旋轉延遲)**. | **Dramatically faster** random access and boot/load times (especially NVMe SSDs). |
| **Fragmentation & Maintenance** | Suffers performance loss from file fragmentation → benefits from **Disk Defragmentation (磁碟重組)**. | Random access is equally fast regardless of location → **NEVER defragment an SSD** (wastes limited **Program/Erase P/E write cycles**!). Uses **TRIM** command instead. |
| **Cost per TB** | **Lower cost per TB** → economical for bulk archival / NAS storage. | Higher cost per TB (though prices have fallen). |

- **Optical Storage (光碟儲存 — CD 700 MB / DVD 4.7 GB / Blu-ray 25–50 GB):** Uses laser beam reading pits/lands; portable and cheap per disc, slow access, easily scratched, declining usage.
- **Magnetic Tape (磁帶):** Sequential access only; extremely low cost per TB and long archival lifespan (used for enterprise off-site cold backups).
- **Cloud Storage (雲端儲存):** Remote servers accessed over the Internet (Google Drive, OneDrive, iCloud); accessible anywhere with automatic sync/backup, but requires Internet connectivity, raises privacy/security concerns, and incurs recurring subscription fees.

### 2.4 RAID & Backup Strategies (磁碟陣列與備份策略)

- **RAID (Redundant Array of Independent Disks, 獨立磁碟冗餘陣列):**
  - **RAID 0 (Striping, 條帶化):** Splits data across ≥2 drives for maximum speed and 100% capacity, but **ZERO fault tolerance** (if 1 drive fails, ALL data is lost!).
  - **RAID 1 (Mirroring, 鏡像):** Writes identical copy to 2 drives; **50% usable capacity**, survives 1 drive failure immediately.
  - **RAID 5 (Striping with Distributed Parity, 條帶化＋分散式奇偶校驗):** Requires ≥3 drives; usable capacity is $\frac{N-1}{N}$; survives **any 1 drive failure** by reconstructing missing blocks from parity.
- **Backup Types (備份類型):**
  - **Full Backup (完整備份):** Copies all selected files every time → **fastest restore**, slowest backup & largest storage.
  - **Incremental Backup (增量備份):** Copies only files changed since the **last backup (full or incremental)** → **fastest backup & smallest storage**, slowest restore (needs full + every incremental in order).
  - **Differential Backup (差異備份):** Copies all files changed since the **last FULL backup** → balanced backup speed and faster restore (needs only last full + latest differential).
- **3-2-1 Backup Rule:** Keep **3** total copies of data, on **2** different storage media types, with **1** copy stored **off-site** (e.g., cloud or remote location to survive fire/flood/ransomware).

---

## B3. I/O Peripherals, Data Transmission, Computer Systems & Logic Gates

### 3.1 Peripherals, Interfaces & Data Transmission

- **Printer Comparison (打印機比較):**
  - **Laser Printer (雷射打印機):** Uses laser + toner powder + fuser; **fast, sharp text, low cost per page**, higher upfront cost (ideal for offices/schools).
  - **Inkjet Printer (噴墨打印機):** Sprays liquid ink droplets; **cheap upfront, vivid photo quality**, slower, expensive ink cartridges, ink smears if wet.
  - **Thermal Printer (熱感打印機):** Heats special coated paper without ink/toner; compact and fast (POS receipts, shipping labels), fades over time.
  - **3D Printer (三維打印機):** Additive manufacturing laying melted filament/resin layer-by-layer (prototyping, medical models).
- **Common Interfaces / Ports:** **USB-C / USB 3.x** (universal data + power delivery), **Thunderbolt** (ultra-high-speed data + video), **HDMI / DisplayPort** (digital HD audio+video), **RJ-45 Ethernet** (wired LAN), **Bluetooth** (short-range low-power PAN peripherals).
- **Serial vs. Parallel Data Transmission (序列傳輸 vs. 並行傳輸):**
  - **Serial (序列):** Sends **1 bit at a time** over a single wire/pair (e.g., USB, SATA, PCIe, Ethernet). Reliable over long distances and at **ultra-high clock speeds** because it avoids **Data Skew (數據偏移 — bits arriving out of sync)** and **Crosstalk (串擾)**.
  - **Parallel (並行):** Sends **multiple bits simultaneously** across multiple parallel wires (e.g., internal CPU buses, legacy LPT printer ports). Fast over **very short distances** (millimetres inside a motherboard), but unreliable over long cables due to skew and crosstalk.
- **Transmission Direction Modes:**
  - **Simplex (單工):** One-way only (e.g., TV/radio broadcast, keyboard → PC).
  - **Half-Duplex (半雙工):** Both ways, but **only one direction at a time** (e.g., walkie-talkie).
  - **Full-Duplex (全雙工):** Both ways **simultaneously** (e.g., telephone call, modern Gigabit Ethernet).
- **Spooling (Simultaneous Peripheral Operations Online, 假脫機 / 緩衝列印):** Print jobs are temporarily written to a fast disk queue (print spool) so the fast CPU is immediately freed for other tasks while the slow printer prints jobs in **FIFO** order in the background.
- **Interrupt (中斷):** Signal sent by hardware/software to the CPU requesting immediate attention (more efficient than **Polling 輪詢**, where the CPU wastes cycles constantly checking devices).

### 3.2 Classification of Computer Systems (電腦系統分類)

| System Type | Characteristics | Typical Applications |
| :--- | :--- | :--- |
| **Embedded System (嵌入式系統)** | Dedicated microprocessor built into a larger machine for a specific fixed task; low power, high reliability, often runs firmware/RTOS. | Washing machines, smart TVs, microwave ovens, car ABS braking, Octopus readers. |
| **Mobile Device / PC** | General-purpose personal computing (smartphones, tablets, laptops, desktops). | Everyday productivity, web browsing, gaming, coding. |
| **Server (伺服器)** | High-reliability multi-core system with ECC RAM, RAID storage, and redundant power supplies providing services to network clients 24/7. | Web servers, school file/database servers, cloud hosts. |
| **Mainframe (大型主機)** | Massive I/O throughput, ultra-high reliability & security for processing millions of simultaneous transactions. | Banks, airlines, government census & tax systems. |
| **Supercomputer (超級電腦)** | Thousands of CPUs/GPUs performing massive parallel floating-point calculations (**FLOPS**). | Weather forecasting, climate modelling, AI LLM training, drug discovery. |

### 3.3 Digital Logic Gates & Boolean Logic (邏輯門與布爾代數)

![Book B: Logic Gates, OS Architecture & Compiler vs Interpreter](images/06_logic_gates_and_os_architecture.svg)

| Logic Gate | Symbol / Expression | Output `Q = 1` When... | Truth Table (`A,B → Q`) |
| :--- | :---: | :--- | :--- |
| **AND (與門)** | $Q = A \cdot B$ | **ALL** inputs are `1` | `0,0→0` · `0,1→0` · `1,0→0` · `1,1→1` |
| **OR (或門)** | $Q = A + B$ | **AT LEAST ONE** input is `1` | `0,0→0` · `0,1→1` · `1,0→1` · `1,1→1` |
| **NOT (非門 / 反相器)** | $Q = \overline{A}$ | Input is `0` (inverts bit) | `0→1` · `1→0` |
| **NAND (與非門)** | $Q = \overline{A \cdot B}$ | NOT all inputs are `1` (Universal gate!) | `0,0→1` · `0,1→1` · `1,0→1` · `1,1→0` |
| **NOR (或非門)** | $Q = \overline{A + B}$ | **ALL** inputs are `0` (Universal gate!) | `0,0→1` · `0,1→0` · `1,0→0` · `1,1→0` |
| **XOR (異或門)** | $Q = A \oplus B$ | Inputs are **DIFFERENT** (`A ≠ B`) | `0,0→0` · `0,1→1` · `1,0→1` · `1,1→0` |

> **De Morgan's Laws (德摩根定律 — Useful for both Book B Logic & Book D Python Conditions!):**  
> $\overline{A \cdot B} = \overline{A} + \overline{B}$ (`not (A and B) == (not A) or (not B)`)  
> $\overline{A + B} = \overline{A} \cdot \overline{B}$ (`not (A or B) == (not A) and (not B)`)

---

## B4. System Software & Application Software (系統軟件與應用軟件)

### 4.1 Operating System (OS, 作業系統) — Six Core Functions
1. **Process Management & Scheduling (行程管理與排程):** Allocates CPU time slices among running programs to achieve **Multitasking (多工處理)**; manages process states (Ready, Running, Waiting).
2. **Memory Management (記憶體管理):** Allocates and frees RAM blocks for active processes, prevents one app from overwriting another's memory, and manages **Virtual Memory**.
3. **File Management (檔案管理):** Organises hierarchical folders/directories, file naming, read/write permissions, and tracks physical storage allocation on SSD/HDD.
4. **Device / I/O Management (裝置管理):** Communicates with hardware peripherals via **Device Drivers (驅動程式)**, manages interrupts, buffers, and print **spooling**.
5. **User Interface (用戶介面):** Provides interaction via **GUI (Graphical User Interface, 圖形介面 — WIMP: Windows, Icons, Menus, Pointer)** (intuitive, beginner-friendly, uses more RAM/CPU) or **CLI (Command-Line Interface, 命令列介面)** (text commands, low resource usage, fast & scriptable for experts/admins), plus Touch/Voice UI.
6. **Security & Account Management (保安與帳戶管理):** User authentication (passwords/biometrics), access privileges (Admin vs. Standard user), and file encryption.

### 4.2 Utility Programs (公用程式) & Device Drivers (驅動程式)
- **Device Driver (驅動程式):** Translates generic OS commands into hardware-specific control instructions for a particular device (e.g., printer, GPU, network card).
- **Utility Programs (公用程式):** Maintenance tools supporting the OS — **Antivirus / Anti-malware**, **Backup software**, **File Compression (ZIP)**, **Disk Cleanup**, **Disk Defragmenter** *(HDD only!)*, **Task / System Monitor**.

### 4.3 Programming Languages & Translators (語言翻譯程式)

- **Low-Level Languages (低階語言):**
  - **Machine Code (機器碼):** Pure binary (`0`s and `1`s) executed directly by the CPU; fastest execution, hardware-specific, extremely hard for humans to write/debug.
  - **Assembly Language (組合語言):** Human-readable mnemonics (`LOAD`, `ADD`, `JMP`) translated 1-to-1 into machine code by an **Assembler (組譯器)**.
- **High-Level Languages (高階語言):** English-like syntax (Python, C++, Java, SQL) that is portable across platforms and far easier to write/maintain; requires a **Compiler** or **Interpreter**:

| Criterion | **Compiler (編譯器 — e.g., C, C++)** | **Interpreter (直譯器 — e.g., Python, JS)** |
| :--- | :--- | :--- |
| **Translation Method** | Translates the **entire source code** into standalone **machine/object code** (`.exe`) before execution. | Translates and executes source code **line by line** on the fly; produces no standalone executable. |
| **Execution Speed** | **Much faster** at runtime (already native machine code). | **Slower** (must re-translate lines every time — especially inside loops!). |
| **Error Reporting & Debugging** | Reports **all syntax errors together** after scanning the whole file; must recompile after every edit. | Stops **immediately at the first syntax/runtime error** encountered → ideal for rapid learning & debugging! |
| **Distribution & IP Protection** | End users do **NOT** need the compiler; **source code stays hidden** (protects trade secrets). | End users **MUST** have the interpreter installed; source code is generally visible. |
| **Cross-Platform Portability** | Compiled binary is **platform-dependent** (Windows `.exe` won't run natively on macOS/ARM). | Source script is **platform-independent** wherever the interpreter is installed. |

### 4.4 Application Software Categories & Virtualisation

| Comparison | Option A | Option B |
| :--- | :--- | :--- |
| **Source** | **Off-the-Shelf / Packaged Software (現成套裝軟件):** E.g., MS Excel, Photoshop. Cheap, immediately available, well-tested, wide community support; may include unneeded features or lack exact niche workflows. | **Custom-Built / Tailor-Made Software (度身訂造軟件):** Built specifically for one organisation (e.g., MTR signalling, bank core system). Fits exact requirements & competitive edge; very expensive, long development time, ongoing maintenance cost. |
| **Licence** | **Proprietary / Commercial Software (專有軟件):** Closed source code, paid licence, cannot modify/redistribute (e.g., Windows, Adobe CC). | **Open-Source Software (OSS, 開源軟件):** Source code publicly inspectable, modifiable, and shareable under licences like GPL/MIT (e.g., Linux, Python, LibreOffice); no licence fee, community-audited security, but official vendor support may require paid contracts. |

- **Virtualisation (虛擬化) & Virtual Machine (VM, 虛擬機):** Software (**Hypervisor**) emulates complete virtual hardware so one physical computer can run **multiple isolated Operating Systems simultaneously** (e.g., running Linux and Windows servers on one physical host → consolidates hardware, saves power/cost, enables safe malware sandboxing and cloud computing!).

---

## Book B Quick Revision Checklist
- [ ] Label every component of the **Von Neumann CPU** (`CU`, `ALU`, `PC`, `IR`, `MAR`, `MDR`, `ACC`, `Cache`) and the **3 System Buses** (including unidirectional vs. bidirectional!).
- [ ] Trace all 4 stages of the **Fetch–Decode–Execute–Store Cycle** using exact register transfers (`MAR ← PC`, `MDR ← Memory[MAR]`, `IR ← MDR`, `PC ← PC + 1`).
- [ ] Explain all **5 CPU performance factors** (Clock Speed, Cores, Cache, Word Size, Bus Width).
- [ ] Compare **RAM vs. ROM**, **SRAM vs. DRAM**, and trace the **BIOS/POST/Bootstrap** boot sequence.
- [ ] Explain **Virtual Memory**, **Thrashing**, and why adding RAM fixes it.
- [ ] Compare **HDD vs. SSD** (and explain why SSDs should NEVER be defragmented) and distinguish **RAID 0 / 1 / 5**.
- [ ] Distinguish **Serial vs. Parallel** transmission, **Simplex/Half/Full-Duplex**, and **Spooling**.
- [ ] Draw truth tables for **AND, OR, NOT, NAND, NOR, XOR** and list the **6 OS functions**.
- [ ] Compare **Compiler vs. Interpreter** across 5 marking-scheme criteria.

---

# Book C: Internet and its Applications (互聯網及其應用)

> **Paper 1 Compulsory Module C** — Covers computer networking, topologies, packet switching, **TCP/IP**, **IPv4/IPv6**, **DNS**, Internet services & cloud computing, elementary web authoring (**HTML5**, **CSS Box Model**, **Web Accessibility**), and **Internet Security** (CIA Triad, Malware, Cyber Attacks, Encryption, Digital Signatures, Digital Certificates, HTTPS).

---

## C1. Networking & Internet Basics (網絡與互聯網基礎)

### 1.1 Network Types by Geographic Scope (按覆蓋範圍分類)

| Type | Full Name & Chinese | Coverage & Characteristics | Example |
| :--- | :--- | :--- | :--- |
| **PAN** | **Personal Area Network (個人區域網絡)** | Short range (~1–10 m) around one individual via Bluetooth/USB/NFC. | Smartphone paired with wireless earbuds & smartwatch. |
| **LAN** | **Local Area Network (區域網絡)** | Single room, school campus, or office building; high speed (1–10 Gbps), privately owned cables/switches. | School computer lab connected via Ethernet. |
| **WLAN** | **Wireless LAN (無線區域網絡)** | LAN using **Wi-Fi (IEEE 802.11)** radio waves via **WAPs (Wireless Access Points)**; high mobility, slightly lower security/stability than wired Ethernet. | Campus Wi-Fi network. |
| **MAN** | **Metropolitan Area Network (都會區域網絡)** | Spans a city or large university district, linking multiple LANs via fibre-optic rings. | City-wide university backbone or MTR station network. |
| **WAN** | **Wide Area Network (廣域網絡)** | Spans countries/continents using leased telecom lines, undersea fibre cables, and satellites. | **The Internet** (the largest public WAN); multinational bank network. |
| **VPN** | **Virtual Private Network (虛擬私人網絡)** | Creates an **encrypted tunnel** over the public Internet so remote users securely access a private LAN and hide IP traffic. | Staff working from home accessing company intranet safely over public Wi-Fi. |

### 1.2 Network Architectures: Client–Server vs. Peer-to-Peer (P2P)

| Criterion | **Client–Server (主從式架構)** | **Peer-to-Peer — P2P (點對點架構)** |
| :--- | :--- | :--- |
| **Role of Nodes** | Dedicated **Server (伺服器)** provides centralised resources/services; **Clients (客戶端)** send requests. | Every computer (**Peer**) acts as **both client and server**, sharing files/bandwidth directly. |
| **Security & Management** | **Centralised** user accounts, access control, and backups — easy to manage and secure. | Decentralised — difficult to control permissions, enforce backups, or prevent malware spread. |
| **Cost & Scalability** | Higher initial hardware/admin cost; **Server is a single point of failure (單點故障)** and bandwidth bottleneck. | Low setup cost (no dedicated server); scales bandwidth well as more peers seed files (e.g., BitTorrent). |
| **Examples** | Web browsing (HTTP), school LMS, banking, email servers. | BitTorrent file sharing, blockchain networks, small home workgroups. |

### 1.3 Network Topologies & Packet Switching (網絡拓撲與封包交換)

![Book C: Network Topologies, Packet Switching & TCP/IP 4-Layer Model](images/07_network_topologies_and_packet_switching.svg)

| Topology | Pros | Cons |
| :--- | :--- | :--- |
| **Star (星型)** *(Most common in LANs)* | One broken cable affects only 1 node; easy to add devices & diagnose faults; dedicated switch bandwidth (no collisions). | Requires more cabling; **central Switch is a single point of failure**. |
| **Bus (匯流排型)** | Cheapest, minimal cable needed. | Single backbone break downs entire LAN; heavy collisions under high traffic; requires **terminators** at both ends to prevent signal reflection. |
| **Ring (環狀)** | Orderly token-passing avoids collisions even under heavy load. | A single cable/node break disrupts the entire unidirectional ring; hard to add/remove nodes without downtime. |
| **Mesh (網狀)** | **Highest fault tolerance** (multiple redundant paths); traffic reroutes automatically (backbone of the Internet). | Extremely expensive and complex cabling (full mesh requires $\frac{n(n-1)}{2}$ links). |

### 1.4 Transmission Media (傳輸媒介)

- **Guided (Wired, 有線):**
  - **Twisted Pair Cable — UTP / STP (雙絞線 — Cat5e / Cat6 / Cat6a):** Twisted copper pairs cancel **Electromagnetic Interference (EMI)**; cheap, flexible, standard for Ethernet LANs (max ~100 m per segment).
  - **Coaxial Cable (同軸電纜):** Shielded copper core; better EMI resistance than UTP; used in cable TV / broadband.
  - **Optical Fibre (光纖):** Transmits **pulses of light** via total internal reflection inside glass/plastic fibres. **Ultra-high bandwidth, very long distance (km without repeaters), completely immune to EMI, hard to tap (high security)**; more expensive and fragile to sharp bends.
- **Unguided (Wireless, 無線):**
  - **Wi-Fi (IEEE 802.11 — 2.4 GHz / 5 GHz / 6 GHz):** 2.4 GHz has wider range/wall penetration but slower speed & more interference; 5/6 GHz gives much faster throughput over shorter range.
  - **Bluetooth:** Short-range (~10 m), low-power PAN peripherals.
  - **Cellular (4G LTE / 5G):** Wide mobile broadband coverage; 5G offers ultra-low latency and high device density for IoT/autonomous vehicles.
  - **Satellite / Microwave:** Line-of-sight long-distance transmission for remote/rural areas and maritime/aviation links (higher latency for geostationary satellites).

### 1.5 Core Network Hardware Devices (核心網絡硬件)

| Device | Chinese Name | Key Function & Exam Distinction |
| :--- | :--- | :--- |
| **NIC** *(Network Interface Card)* | 網絡介面卡 | Hardware enabling a device to connect to a network; burned-in globally unique **48-bit MAC Address (媒體存取控制位址)** (e.g., `00:1A:2B:3C:4D:5E`). |
| **Switch** | 交換器 | Connects devices **within a LAN**; inspects destination **MAC address** and forwards frames **ONLY to the intended target port** (reduces collisions & improves security compared to a legacy **Hub 集線器**, which blindly broadcasts to all ports!). |
| **Router** | 路由器 | Connects **different networks** (e.g., home LAN to ISP WAN/Internet); inspects destination **IP address**, consults its **Routing Table (路由表)** to choose the best path for packets, and performs **NAT** & **DHCP**. |
| **Modem** *(Modulator-Demodulator)* | 數據機 | Converts digital computer signals to analogue/optical carrier signals for ISP transmission lines (fibre/telephone/coax) and vice versa. |
| **WAP** *(Wireless Access Point)* | 無線存取點 | Bridges wireless Wi-Fi devices into a wired Ethernet LAN. |

### 1.6 Packet Switching (封包交換) vs. Circuit Switching (電路交換)

- **Circuit Switching (電路交換 — legacy telephone):** Reserves a dedicated physical path exclusively between caller and receiver for the entire call → steady quality, but wastes bandwidth during silences and drops call if the link breaks.
- **Packet Switching (封包交換 — the Internet):** Splits messages into small **Packets (封包)**, each containing:
  1. **Header (標頭):** Source IP, Destination IP, **Sequence Number (序號)**, Protocol.
  2. **Payload (有效載荷):** Chunk of actual user data.
  3. **Trailer (尾端):** Error-checking code such as **CRC (Cyclic Redundancy Check, 循環冗餘校驗)** / Checksum.
  - Packets travel **independently** across different router paths around congestion or broken links, may arrive **out of order**, and are **reassembled** in sequence by TCP at the destination (corrupted/missing packets are automatically retransmitted).

### 1.7 TCP/IP 4-Layer Model, TCP vs. UDP & IP Addressing

| TCP/IP Layer | Protocols | Core Responsibility |
| :--- | :--- | :--- |
| **4. Application Layer (應用層)** | `HTTP/HTTPS`, `DNS`, `SMTP`, `POP3`, `IMAP`, `FTP`, `SSH` | Interfaces directly with user applications and formats application messages. |
| **3. Transport Layer (傳輸層)** | **`TCP`**, **`UDP`** | Breaks data into segments, assigns **Port Numbers**, manages reliability & flow control. |
| **2. Internet Layer (網際層)** | **`IP`** (`IPv4`, `IPv6`) | Assigns logical **IP Addresses** and routes packets across interconnected networks. |
| **1. Network Access Layer (網絡存取層)** | `Ethernet`, `Wi-Fi`, `MAC` | Physical transmission over cables/radio and local LAN frame delivery via MAC addresses. |

#### TCP vs. UDP (Classic DSE Comparison!)
- **TCP (Transmission Control Protocol, 傳輸控制協定):** **Connection-oriented** (3-way handshake), **reliable** (acknowledgements `ACK`, retransmits lost packets, guarantees **in-order delivery**). Higher overhead/latency → used for **web pages (HTTP/S), email, file downloads, banking**.
- **UDP (User Datagram Protocol, 用戶數據報協定):** **Connectionless**, **unreliable** (no handshake, no retransmission, may arrive out of order or drop packets). **Very low latency / fast** → used for **live video streaming, VoIP calls, online gaming, DNS lookups**.

#### IP Addressing, DHCP, NAT & DNS
- **IPv4 vs. IPv6:**
  - **IPv4:** **32-bit** (4 octets `0–255` separated by dots, e.g., `192.168.1.10`) → $2^{32} \approx 4.3\text{ billion}$ addresses (**exhausted!**).
  - **IPv6:** **128-bit** (8 groups of 4 hex digits separated by colons, e.g., `2001:0db8::1`) → $2^{128} \approx 3.4 \times 10^{38}$ addresses (virtually inexhaustible for IoT, built-in IPsec security, simpler header).
- **Public IP vs. Private IP & NAT (Network Address Translation, 網絡位址轉換):**
  - Private IP ranges (`10.x.x.x`, `172.16–31.x.x`, `192.168.x.x`) are reused inside every LAN and are **not routable** on the public Internet.
  - A home/school Router uses **NAT** to translate multiple internal Private IPs into **one shared Public IP** — conserving scarce IPv4 addresses and hiding internal device IPs!
- **Static IP vs. Dynamic IP (DHCP — Dynamic Host Configuration Protocol, 動態主機組態協定):**
  - **Static IP:** Manually fixed permanently — essential for **web servers, DNS servers, network printers**.
  - **Dynamic IP (via DHCP Server):** Automatically leased temporarily to connecting devices — eliminates manual configuration errors and prevents IP conflicts!
- **Subnet Mask (子網絡遮罩, e.g., `255.255.255.0`):** Splits an IP address into **Network ID** and **Host ID** to determine whether a destination is on the same LAN or must be sent to the **Default Gateway (預設閘道 — Router)**.
- **DNS (Domain Name System, 域名系統):** Distributed directory translating human-friendly **Domain Names** (e.g., `www.hkeaa.edu.hk`) into numerical **IP Addresses** (e.g., `202.x.x.x`) so browsers can connect to the server.
- **URL (Uniform Resource Locator, 統一資源定位符) Anatomy:**  
  `https://www.hkeaa.edu.hk:443/en/hkdse/index.html?year=2027#ict`
  - `https` = **Protocol / Scheme** · `www.hkeaa.edu.hk` = **Domain Name (Host)** · `:443` = **Port** · `/en/hkdse/index.html` = **File Path** · `?year=2027` = **Query String** · `#ict` = **Fragment/Anchor**.

---

## C2. Internet Services, Email Protocols & Cloud Computing

### 2.1 Common Application Protocols & Default Ports

| Protocol | Port | Purpose |
| :--- | :---: | :--- |
| **HTTP / HTTPS** | `80` / `443` | Transfers web pages; **HTTPS** encrypts traffic via **TLS/SSL** to prevent eavesdropping & tampering. |
| **DNS** | `53` | Translates domain names into IP addresses. |
| **SMTP** *(Simple Mail Transfer Protocol)* | `25` / `587` | **Sends (pushes)** outgoing emails from client to mail server and between mail servers. |
| **POP3** *(Post Office Protocol v3)* | `110` / `995` | **Downloads** emails to a single local device and typically **deletes** them from the server → offline access, saves server space, **does NOT sync across multiple devices**. |
| **IMAP** *(Internet Message Access Protocol)* | `143` / `993` | **Synchronises** emails & folders directly on the mail server → read/sent status stays synced across phone, tablet, and PC (requires more server storage). |
| **FTP / SFTP** | `21` / `22` | Transfers files between client and server; **SFTP** runs encrypted over **SSH (Secure Shell, Port 22)** (unlike plain FTP/Telnet which send passwords in plaintext!). |

### 2.2 Web Mechanics, Search Engines & Cloud Computing
- **Cookies (小型文字檔案):** Small key-value files stored on the **client's browser** by a website to remember login sessions, shopping carts, language preferences, and tracking analytics (since HTTP is **stateless**).
- **Web Caching (網頁快取):** Temporarily stores static web assets (images, CSS, JS) locally in the browser or on a **Proxy Server / CDN (Content Delivery Network)** → speeds up repeat loads and reduces server/ISP bandwidth!
- **Search Engines (搜尋引擎):** Operate in 3 phases: (1) **Web Crawling / Spidering (網絡爬蟲)** follows links to discover pages → (2) **Indexing (建立索引)** extracts keywords into a massive inverted index → (3) **Ranking (排序)** scores relevance & authority (**SEO — Search Engine Optimisation** improves organic ranking).
- **Cloud Computing (雲端運算) Service Models:**
  - **IaaS (Infrastructure as a Service, 基礎設施即服務):** Rents raw virtual servers, storage, and networking (e.g., AWS EC2, Azure VMs). Maximum control; user manages OS & apps.
  - **PaaS (Platform as a Service, 平台即服務):** Provides managed runtime/database environment for developers to deploy code without managing OS patches (e.g., Heroku, Google App Engine, Supabase).
  - **SaaS (Software as a Service, 軟件即服務):** Ready-to-use applications accessed via web browser on subscription (e.g., Google Docs, Microsoft 365, Canva, Gmail). Zero installation, automatic updates, cross-device collaboration.
  - **Trade-offs of Cloud:** *Pros:* Elastic scalability, anywhere access, lower upfront CapEx, automatic backups. *Cons:* Dependent on Internet speed/uptime, ongoing subscription cost, data sovereignty & third-party security/privacy risks, vendor lock-in.

---

## C3. Elementary Web Authoring (HTML5, CSS & Accessibility)

### 3.1 HTML5 Document Structure & Essential Tags

**HTML (HyperText Markup Language, 超文本標記語言)** defines the **structure and content** of a web page using nested tags:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"> <!-- Prevents Chinese Mojibake! -->
  <title>2027 HKDSE ICT Revision</title>
  <link rel="stylesheet" href="style.css"> <!-- External CSS -->
</head>
<body>
  <header><h1>ICT Study Portal</h1></header>
  <main>
    <p>Visit <a href="https://www.hkeaa.edu.hk" target="_blank">HKEAA</a>.</p>
    <img src="images/cpu.svg" alt="Von Neumann CPU Diagram" width="600">

    <!-- Table with colspan & rowspan -->
    <table border="1">
      <tr><th colspan="2">2027 ICT Exam</th></tr>
      <tr><td>Paper 1</td><td>55%</td></tr>
    </table>

    <!-- Form: POST hides sensitive payload from URL; GET puts params in URL -->
    <form action="/submit" method="POST">
      <label for="u">Username:</label>
      <input type="text" id="u" name="username" required>
      <button type="submit">Login</button>
    </form>
  </main>
</body>
</html>
```

- **Relative URL vs. Absolute URL:**
  - **Absolute URL:** Full address including protocol and domain (`https://example.com/images/cpu.svg`) — required for external websites.
  - **Relative URL:** Path relative to current HTML file (`images/cpu.svg` or `../index.html`) — **portable** when moving an entire website folder to a new domain or local disk!
- **Form Methods — `GET` vs. `POST`:**
  - **`GET`:** Appends data to URL query string (`?q=cpu`); bookmarkable & cacheable, length-limited, **visible in browser history/URL (NEVER use for passwords!)**.
  - **`POST`:** Sends data inside the HTTP request body; no practical size limit, not shown in URL — mandatory for logins, file uploads, and database updates.

### 3.2 CSS (Cascading Style Sheets, 層疊樣式表) & Box Model

**CSS** separates **visual presentation (styling)** from HTML structure — changing one external `.css` file updates the appearance of an entire multi-page website consistently!
- **Three Ways to Apply CSS (Priority from HIGHEST to LOWEST):**
  1. **Inline CSS:** `<p style="color: red;">` *(highest priority, poor maintainability)*
  2. **Internal CSS:** `<style> p { color: blue; } </style>` inside `<head>` *(applies to 1 page)*
  3. **External CSS:** `<link rel="stylesheet" href="style.css">` *(best practice — reusable across all pages + browser-cached!)*
- **Selector Specificity:** **ID (`#header`)** > **Class (`.highlight`)** > **Element (`p`)**.
- **CSS Box Model (盒模型 — see Diagram 08 below):** From innermost to outermost: **`Content` → `Padding` (inner space) → `Border` → `Margin` (outer transparent spacing)**.

### 3.3 Static vs. Dynamic Web Pages & Web Accessibility (WCAG)

| Feature | **Static Web Page (靜態網頁)** | **Dynamic Web Page (動態網頁)** |
| :--- | :--- | :--- |
| **Content** | Fixed pre-written HTML files; identical for every visitor until manually edited. | Generated on-the-fly based on user input, login state, or database queries (e.g., e-commerce, social media). |
| **Execution** | **Client-Side Scripting (JavaScript)** handles instant UI validation & animations in the browser (fast response, reduces server load, but code is visible & bypassable!). | **Server-Side Scripting (Python / PHP / Node.js)** queries databases & validates securely on the server (hides business logic & credentials). |

- **Web Accessibility (無障礙網頁設計 — W3C WCAG):** Ensures users with visual, hearing, motor, or cognitive disabilities can use the site effectively:
  - Provide meaningful **`alt` text** on all `<img>` elements (read aloud by **Screen Readers 螢幕閱讀器**).
  - Ensure **high colour contrast** between text and background (and never convey meaning by colour alone for colour-blind users).
  - Provide **captions/transcripts** for videos and audio.
  - Support full **keyboard navigation** (`Tab` order), resizable text, and proper semantic headings (`<h1>`–`<h6>`).

---

## C4. Threats and Security on the Internet (網絡威脅與安全)

![Book C: Encryption, Digital Signatures, CIA Triad & CSS Box Model](images/08_cybersecurity_encryption_and_digital_signature.svg)

### 4.1 The CIA Triad (資訊安全鐵三角)
1. **Confidentiality (保密性):** Ensuring data is accessible **only to authorised users** (protected by **Encryption**, strong authentication, Access Control Lists).
2. **Integrity (完整性):** Ensuring data remains **accurate, complete, and unaltered** in transit or storage (protected by **Hashing**, **Digital Signatures**, checksums).
3. **Availability (可用性):** Ensuring systems and data remain **accessible when needed** by legitimate users (protected by **Redundancy/RAID**, **Backups**, **UPS**, **Anti-DDoS** filtering).

### 4.2 Malware (惡意軟件) & Common Cyber Attacks (網絡攻擊)

| Threat | Chinese Name | Mechanism & Impact |
| :--- | :--- | :--- |
| **Virus** | 電腦病毒 | Attaches itself to legitimate executable/host files; requires **human action** (opening/running) to spread and damage/corrupt files. |
| **Worm** | 蠕蟲 | **Self-replicating** standalone malware that spreads automatically across networks via OS vulnerabilities without human interaction, saturating bandwidth. |
| **Trojan Horse** | 木馬程式 | Disguises itself as useful/legitimate software (e.g., free game crack) to trick users into installing a backdoor; does NOT self-replicate. |
| **Ransomware** | 勒索軟件 | **Encrypts** the victim's files/drives and demands cryptocurrency ransom for the decryption key. *(Best defence: offline immutable backups!)* |
| **Spyware / Keylogger** | 間諜軟件／鍵盤記錄器 | Secretly monitors user activity and records keystrokes to steal banking passwords and personal data. |
| **Phishing** | 網絡釣魚 | Fraudulent emails/SMS (**Smishing**) pretending to be trusted institutions (banks, HK Post) luring victims to fake websites to steal credentials. |
| **Pharming** | 網址嫁接 | Poisons local hosts file or DNS cache so typing a **genuine URL** silently redirects the victim to a counterfeit site! |
| **Social Engineering** | 社交工程 | Manipulating human psychology (urgency, fear, authority) to trick staff into disclosing confidential passwords or wiring money. |
| **DoS / DDoS** | 阻斷服務／分散式阻斷服務攻擊 | Floods a target server with massive fake traffic (in DDoS, coordinated from thousands of infected **Botnet / Zombie** devices) until legitimate users cannot connect — attacks **Availability**! |
| **MITM** *(Man-in-the-Middle)* | 中間人攻擊 | Attacker intercepts and secretly reads or alters communications between two parties (common on unsecured public Wi-Fi) — prevented by **HTTPS / VPN**. |
| **SQL Injection (SQLi)** | SQL 注入攻擊 | Injecting malicious SQL syntax (e.g., `' OR '1'='1`) into unvalidated web input fields to bypass login or dump/delete database tables — prevented by **Parameterised Queries (Prepared Statements)** & input validation! |
| **XSS** *(Cross-Site Scripting)* | 跨站腳本攻擊 | Injecting malicious `<script>` code into web pages viewed by other users to hijack session cookies — prevented by **HTML output escaping/sanitisation**. |
| **Brute-Force / Dictionary Attack** | 暴力破解／字典攻擊 | Systematically trying every character combination or common password list — mitigated by **long complex passwords, account lockout, rate limiting, CAPTCHA, and 2FA/MFA**. |

### 4.3 Security Controls, Cryptography & HTTPS

- **Firewall (防火牆):** Monitors and filters incoming/outgoing network traffic based on predefined rules (IP addresses, port numbers, protocols) to block unauthorised access. *(Note: a firewall alone cannot stop malware opened voluntarily from an email attachment!)*
- **Authentication (身分驗證 — 2FA / MFA):** Combines ≥2 independent factors: **Something you know** (password/PIN), **Something you have** (SMS/Authenticator OTP, hardware key, smart card), **Something you are** (biometrics: fingerprint, Face ID).
- **Password Storage Best Practice:** Websites must **NEVER** store passwords in plaintext — store a **Salted Cryptographic Hash** (e.g., **SHA-256** + unique random **Salt** per user). Because hashing is **one-way (irreversible)**, even if the database leaks, attackers cannot reverse hashes or use precomputed rainbow tables!

#### Symmetric vs. Asymmetric Encryption (對稱加密 vs. 非對稱加密)

| Criterion | **Symmetric Encryption (對稱加密 — e.g., AES)** | **Asymmetric / Public-Key Encryption (非對稱加密 — e.g., RSA)** |
| :--- | :--- | :--- |
| **Keys Used** | **One single shared secret key** for both encryption and decryption. | **Key Pair (一對密鑰):** mathematically linked **Public Key (公鑰, shared openly)** + **Private Key (私鑰, kept strictly secret)**. |
| **Speed** | **Very fast** — ideal for encrypting large files and streaming traffic. | **Much slower** (heavy prime-number math) — used for small payloads (keys, hashes). |
| **Key Distribution** | **Major weakness:** How to transmit the secret key safely over an insecure network? | **Solves key distribution:** Anyone can encrypt using Receiver's **Public Key**; ONLY Receiver's **Private Key** can decrypt! |

#### Digital Signature (數碼簽署) vs. Digital Certificate (數碼證書) — MUST MASTER!
- **Digital Signature Process:**
  1. Sender computes a fixed-length **Hash / Message Digest ($H_1$)** of the message using a hash algorithm (e.g., SHA-256).
  2. Sender encrypts $H_1$ with **SENDER's PRIVATE Key** → this encrypted hash is the **Digital Signature**.
  3. Receiver decrypts the signature using **SENDER's PUBLIC Key** to recover $H_1$, independently hashes the received message to get $H_2$, and checks if **$H_1 == H_2$**.
  4. **Three Guarantees Provided:** **Authentication (身分驗證)** (only sender has that private key), **Integrity (完整性)** (any 1-bit tampering changes $H_2 \neq H_1$), and **Non-repudiation (不可否認性)** (sender cannot deny signing it). *(Note: A digital signature by itself does NOT encrypt the message body for confidentiality!)*
- **Digital Certificate (數碼證書) & Certificate Authority (CA, 核證機關):** An electronic "passport" digitally signed by a trusted third-party **CA** binding a website's domain/identity to its genuine **Public Key** — preventing an attacker from impersonating a bank with a fake public key in a MITM attack.
- **How HTTPS (TLS/SSL Handshake) Works (Hybrid Encryption):**
  1. Browser connects to `https://` server; server sends its **Digital Certificate** (containing its **Public Key**).
  2. Browser verifies the certificate signature against its built-in trusted **CA** list.
  3. Browser generates a random **Symmetric Session Key**, encrypts it with the server's **Public Key**, and sends it to the server (only the server's Private Key can decrypt it).
  4. Both sides now encrypt all webpage data quickly using that shared **Symmetric Session Key**!

---

## Book C Quick Revision Checklist
- [ ] Compare **LAN, WLAN, WAN, VPN**, **Client-Server vs. P2P**, and **Star / Bus / Ring / Mesh** topologies.
- [ ] Distinguish **Switch (MAC, LAN)**, **Router (IP, between networks)**, **Modem**, and **NIC (MAC address)**.
- [ ] Describe **Packet Switching** (Header, Payload, Trailer/CRC, independent routing, reassembly) and **TCP vs. UDP**.
- [ ] Explain **IPv4 vs. IPv6**, **DHCP**, **NAT**, **DNS resolution**, and **SMTP vs. POP3 vs. IMAP**.
- [ ] Contrast **IaaS, PaaS, SaaS** cloud models with concrete examples.
- [ ] Know **HTML5 forms (`GET` vs. `POST`)**, **relative vs. absolute URLs**, **CSS priority & Box Model**, and **WCAG Accessibility**.
- [ ] Distinguish every malware/attack (**Virus, Worm, Trojan, Ransomware, Phishing vs. Pharming, DDoS, MITM, SQLi, XSS**).
- [ ] Trace **Asymmetric Encryption** (Receiver's Public → Receiver's Private) vs. **Digital Signature** (Sender's Private → Sender's Public) + **CA Digital Certificate** + **HTTPS Hybrid Handshake**!

---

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

---

# Book E: Social Implications (社會影響)

> **Paper 1 Compulsory Module E** — Covers the **Digital Divide**, **Emerging Technological Innovations** (AI, Generative AI, Big Data, Blockchain, Smart City — expanded in the 2025–2027 syllabus!), **Health & Ergonomics**, **Green Computing & E-Waste**, **Intellectual Property & Software Licensing**, **Hong Kong PDPO (DPP1–DPP6)**, and **Computer Crimes & Digital Ethics**.

---

## E1. Digital Divide, Digital Citizenship & Emerging Technologies

### 1.1 The Digital Divide (數碼鴻溝)

The **Digital Divide (數碼鴻溝)** is the socio-economic gap between individuals, households, or regions who have ready access to modern ICT infrastructure and digital literacy versus those who do not.

| Root Causes (成因) | Societal Impacts (影響) | Concrete Solutions (縮窄方法) |
| :--- | :--- | :--- |
| • **Economic:** Inability to afford computers, tablets, or high-speed broadband.<br>• **Age / Generation:** Elderly citizens unfamiliar with smartphones/e-government apps.<br>• **Geographic:** Rural/developing areas lacking 5G or fibre infrastructure.<br>• **Disability:** Non-accessible websites lacking screen-reader support.<br>• **Education / Language:** Lack of digital literacy or English proficiency. | • Unequal access to **online learning (e-learning)** and academic resources.<br>• Reduced employability & wage stagnation for digitally excluded workers.<br>• Difficulty accessing essential **e-government, e-banking, telemedicine, and e-payment** services (social exclusion of elderly). | • Government/NGO **hardware subsidies & laptop loan schemes** for low-income students.<br>• **Free public Wi-Fi** (e.g., Wi-Fi.HK) and community computer centres.<br>• **Digital literacy training** workshops tailored for elderly citizens.<br>• Enforcing **Web Accessibility (WCAG)** and retaining physical/human service counters alongside digital channels. |

### 1.2 Emerging Technological Innovations (2025–2027 Revised Curriculum Highlight!)

| Innovation | Key Concept | Positive Impacts (益處) | Risks & Ethical Concerns (風險與倫理挑戰) |
| :--- | :--- | :--- | :--- |
| **Artificial Intelligence (AI) & Generative AI (人工智能／生成式 AI)** | Machine Learning & Large Language Models (LLMs) that recognise patterns and generate text, code, images, and video. | Automates repetitive work; personalised tutoring; rapid medical diagnosis & drug discovery; boosts software productivity. | • **Hallucinations (幻覺):** Plausible-sounding false facts.<br>• **Algorithmic Bias (演算法偏見):** Biased training data causes unfair hiring/lending decisions.<br>• **Deepfakes (深度偽造):** Impersonation scams & disinformation.<br>• **Job Displacement** & **Copyright / Academic Integrity (plagiarism)** concerns. |
| **Big Data (大數據)** | Analysing massive datasets characterised by the **5 Vs**: **Volume (數據量), Velocity (速度), Variety (多樣性), Veracity (真實性), Value (價值)**. | Evidence-based healthcare, smart traffic optimisation, fraud detection, personalised recommendations. | Mass surveillance, **re-identification** of anonymised records, price discrimination, filter bubbles / echo chambers. |
| **FinTech & E-Payment (金融科技與電子支付)** | Contactless/instant payment platforms (Octopus, FPS, PayMe, AlipayHK, Apple Pay) & **Blockchain (區塊鏈)** decentralised ledgers. | Fast, hygienic, cashless convenience; lower transaction cost; transparent tamper-evident records (Blockchain). | Exclusion of elderly/unbanked citizens; cyber fraud & account hijacking; complete loss of financial anonymity; high energy use in Proof-of-Work crypto. |
| **Smart City & IoT (智慧城市與物聯網)** | Interconnected sensors, cameras, smart grids, and **Autonomous Vehicles (自動駕駛汽車)** optimising urban services. | Smart traffic lights reduce congestion; smart energy meters cut waste; remote elderly fall-detection sensors. | Massive attack surface (unsecured IoT devices hijacked into DDoS **Botnets**); ubiquitous citizen tracking; legal liability in autonomous crashes. |
| **E-Commerce, Remote Work & Telemedicine** | Digital transformation of retail, work (**WFH**), education, and healthcare. | 24/7 global reach, lower shop rent, flexible commute-free work, remote access to specialists. | Closure of traditional retail jobs; blurred work-life boundaries; reduced face-to-face social bonding; shipping packaging waste; e-commerce scams. |

---

## E2. Health, Safety, Ergonomics & Green Computing (健康、人體工學與綠色運算)

![Book E: Ergonomic Workstation Setup, Hong Kong PDPO 6 Principles & Creative Commons](images/10_ergonomics_and_pdpo_framework.svg)

### 2.1 ICT-Related Health Hazards & Ergonomic Prevention (健康危害與人體工學預防)

**Ergonomics (人體工學)** is the science of designing workplaces and equipment to fit human anatomy safely and comfortably.

| Health Hazard | Abbreviation & Chinese | Symptoms / Causes | Specific Preventive Measures (Exam Keywords!) |
| :--- | :--- | :--- | :--- |
| **Repetitive Strain Injury / Carpal Tunnel Syndrome** | **RSI (重複性勞損)** / **CTS (腕管綜合症)** | Wrist/hand pain, numbness, tingling caused by repetitive typing/mouse clicking with bent wrists. | • Keep elbows at **90°** and **wrists straight/neutral**.<br>• Use an **ergonomic split keyboard**, vertical mouse, and padded **wrist rest**.<br>• Take regular stretching breaks. |
| **Computer Vision Syndrome / Eye Strain** | **CVS (電腦視覺綜合症)** | Dry eyes, blurred vision, headaches from staring at bright/glaring screens continuously. | • Place monitor at **arm's length (50–70 cm)** with **top of screen at eye level**.<br>• Follow the **20-20-20 Rule** (every 20 mins, look 20 feet away for 20 seconds).<br>• Use **anti-glare filters**, proper ambient lighting, blue-light/dark mode, and adequate text size. |
| **Back & Neck Strain** *(Musculoskeletal Disorders)* | 頸背痛／肌肉骨骼勞損 | Slouching, looking down at laptops/phones ("tech neck"), unsupported lower back. | • Use an **adjustable ergonomic chair with lumbar support (腰部支撐)**.<br>• Keep thighs parallel to floor, knees at ~90°, feet flat on floor or **footrest**.<br>• Use a laptop stand + external keyboard/mouse. |
| **Physical Electrical Hazards** | 電力與環境安全 | Tripping over trailing cables, overloaded power strips (fire), overheating blocked vents. | Use cable trays/trunking, surge-protected sockets without daisy-chaining, keep drinks away from hardware, maintain clear ventilation. |
| **Psychological Risks** | 心理健康風險 | **Internet / Gaming Addiction (沉迷上網)**, sleep deprivation, cyberbullying, social media anxiety. | Enforce screen-time limits, digital detox before sleep, healthy offline hobbies, seek parental/counsellor support. |

### 2.2 Green Computing & E-Waste Management (綠色運算與電子廢物)
- **E-Waste (Electronic Waste, 電子廢物):** Rapid obsolescence ("planned obsolescence") leads to millions of discarded devices containing **toxic heavy metals** (**Lead 鉛, Mercury 汞, Cadmium 鎘**) that leach into soil and groundwater when dumped in landfills or burned informally.
- **Green Computing Practices (綠色運算實踐):**
  - **Reduce:** Print duplex (double-sided) or go paperless; enable OS **Sleep/Hibernate power management**; purchase **Energy Star** certified energy-efficient hardware; consolidate physical servers using **Virtualisation (虛擬化)**.
  - **Reuse:** Upgrade RAM/SSD instead of discarding working PCs; donate functional computers to schools/charities.
  - **Recycle:** Dispose of old electronics via licensed recyclers (e.g., Hong Kong **WEEE·PARK** under the Producer Responsibility Scheme) to recover precious metals safely.

---

## E3. Intellectual Property (IP), Privacy Law (PDPO) & Computer Ethics

### 3.1 Intellectual Property (IP, 知識產權) & Licensing

| IP Protection | Chinese Name | What It Protects | Example |
| :--- | :--- | :--- | :--- |
| **Copyright** | 版權 | Original creative works (software source code, music, videos, books, artwork, websites). **Automatic upon creation** (no registration needed!). | Copying a commercial textbook PDF or pirating software violates copyright. |
| **Patent** | 專利 | Novel technical **inventions, hardware mechanisms, or processes** (must be formally registered; granted exclusive monopoly for ~20 years). | Apple's Face ID depth-sensing hardware mechanism. |
| **Trademark** | 商標 | Distinctive brand names, **logos, slogans**, or symbols identifying a business. | The Nike swoosh, Apple logo, Octopus brand mark. |

- **Fair Dealing (公平處理 — Hong Kong Copyright Ordinance):** Permits limited copying of copyrighted material **without permission** strictly for: **(1) Research or private study, (2) Education/teaching, (3) Criticism or review, (4) Reporting current events** — provided copying is reasonable in amount, does **not harm the commercial market**, and gives proper **acknowledgement (citation)**!
- **Plagiarism (抄襲) vs. Copyright Infringement:** Plagiarism is an **academic/ethical offence** (passing off someone else's ideas/words as your own without citation — even for public-domain works!). Copyright infringement is a **legal offence** (reproducing/distributing protected works without authorisation).
- **Creative Commons (CC, 共享創意):** Standardised public licences letting creators specify exactly how others may legally reuse their work using 4 modular conditions:
  - **`BY` (Attribution 署名):** Must credit the original author.
  - **`NC` (Non-Commercial 非商業):** Cannot use for commercial profit.
  - **`ND` (No Derivatives 禁止改作):** Must share unmodified verbatim.
  - **`SA` (ShareAlike 相同方式分享):** Derivative works must carry the exact same licence. *(Note: `ND` and `SA` are mutually exclusive!)*

#### Software Licensing Models (軟件授權模式)

| Licence Model | Cost | Source Code | Rights & Restrictions |
| :--- | :--- | :---: | :--- |
| **Commercial / Proprietary (商業專有軟件)** | Paid (per seat or **Site/Volume Licence** for schools) | Closed | Cannot copy, modify, or redistribute; unauthorised copying = **Software Piracy (軟件盜版)**. |
| **Freeware (免費軟件)** | Free (\$0) | Closed | Free to use (often for personal use), but still copyrighted — **cannot reverse-engineer, modify, or resell**. |
| **Shareware (共享／試用軟件)** | Free trial period | Closed | "Try before you buy" — limited time (e.g. 30 days) or disabled features until paid licence purchased. |
| **Open-Source Software (OSS, 開源軟件)** | Usually Free | **Open** | Users may inspect, modify, and redistribute source code under licences like **GPL** (copyleft) or **MIT**. |
| **Public Domain (公有領域)** | Free | Open / No copyright | Author explicitly waived all rights or copyright expired; unrestricted use by anyone. |

### 3.2 Hong Kong Personal Data (Privacy) Ordinance — PDPO (《個人資料（私隱）條例》)

Enforced by the **PCPD (Office of the Privacy Commissioner for Personal Data, 個人資料私隱專員公署)**. Personal data means any data relating directly or indirectly to a living individual from which their identity can be practically ascertained (e.g., name, HKID, phone, photo, CCTV footage, IP address linked to user).

**All Six Data Protection Principles (DPP1–DPP6, 六項保障資料原則 — MUST MEMORISE FOR PAPER 1!):**

| Principle | Title | Core Legal Requirement | Common Exam Violation Scenario |
| :--- | :--- | :--- | :--- |
| **DPP 1** | **Purpose and Manner of Collection (收集目的及方式)** | Collect only **necessary (not excessive)** data by **lawful & fair** means; inform users of the purpose, classes of transferees, and whether supply is mandatory/voluntary. | A bakery membership form demanding your **HKID number and monthly salary** (excessive!). |
| **DPP 2** | **Accuracy and Duration of Retention (準確性及保留期間)** | Take practicable steps to ensure data is **accurate** and **NOT kept longer than necessary** to fulfil its purpose. | Keeping unsuccessful job applicants' CVs indefinitely for 10 years. |
| **DPP 3** | **Use of Personal Data (資料的使用)** | Personal data shall **ONLY be used for the original stated purpose** (or directly related purpose), unless **voluntary, explicit consent** is obtained! | Selling school/shop customer phone numbers to a third-party telemarketing firm without opt-in consent! |
| **DPP 4** | **Security of Personal Data (資料的保安)** | Take practicable security steps (encryption, passwords, access control, shredding paper) to prevent **unauthorised access, processing, erasure, loss, or leakage**. | Leaving an unencrypted USB drive with 5,000 customer records on the MTR; storing plaintext passwords; accidentally emailing with `CC` instead of `BCC`! |
| **DPP 5** | **Openness / Information to be Generally Available (資訊須在一般情況下可提供)** | Make privacy policies, data types held, and main purposes **publicly accessible**. | Hiding the company's privacy policy so users cannot find out what data is collected. |
| **DPP 6** | **Access to and Correction of Personal Data (查閱及改正個人資料)** | Data subjects have the legal right to **request a copy** of their stored personal data and demand **correction** of inaccurate entries. | Refusing a customer's request to fix an incorrect credit/medical record. |

### 3.3 Computer Crimes, Legal Context & Digital Ethics
- **Key Hong Kong Legal Provisions (Conceptual Awareness):**
  - **Unauthorised Access to Computer by Telecommunications** (*Telecommunications Ordinance s.27A*): Hacking into another system over a network without permission.
  - **Access to Computer with Criminal or Dishonest Intent** (*Crimes Ordinance s.161*): Using a computer to commit fraud, steal confidential data, or cause dishonest gain/loss.
  - **Anti-Doxxing Offence (起底罪行 — 2021 PDPO Amendment):** Criminalises disclosing someone's personal data (address, phone, workplace) online without consent with intent or recklessness to cause psychological/physical harm.
- **Digital Citizenship & Online Ethics:**
  - **Netiquette (網絡禮儀):** Respectful online communication, avoiding flaming/cyberbullying, respecting others' privacy before posting photos.
  - **Misinformation & Fact-Checking (假新聞與事實查核):** Cross-check sources, inspect URLs/publication dates, verify reverse-image origins, watch for deepfakes and clickbait bias before forwarding!

---

## Book E Quick Revision Checklist
- [ ] Explain causes, impacts, and practical solutions to the **Digital Divide**.
- [ ] Evaluate both **benefits and ethical risks** of **Generative AI, Big Data (5Vs), Smart Cities/IoT, FinTech, and E-Commerce**.
- [ ] Identify **RSI/CTS, CVS, Back/Neck Strain** and specify exact **ergonomic workstation guidelines** (eye level, 50–70 cm, 90° elbows/knees, lumbar support, 20-20-20 rule).
- [ ] Explain **E-Waste** hazards and **Green Computing** (Reduce, Reuse, Recycle, Virtualisation).
- [ ] Distinguish **Copyright, Patent, Trademark**, **Fair Dealing**, **Plagiarism vs. Piracy**, **Creative Commons (`BY/NC/ND/SA`)**, and **Freeware vs. Shareware vs. Open Source**.
- [ ] Apply all **6 Data Protection Principles (DPP1–DPP6)** of the Hong Kong **PDPO** to real-world exam scenarios!

---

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

---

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
