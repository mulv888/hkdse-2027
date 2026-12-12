# 2027 HKDSE ICT Complete Revision Notes (Paper 1 Books A1–A2, B, C1–C2, D1–D2, E + Paper 2 Electives A & C)

> **Complete English Revision Guide with Official Abbreviations, Traditional Chinese Key-Term Annotations & 14 Vector Technical Diagrams**  
> Aligned strictly with the **Revised HKDSE ICT Curriculum (2025–2027 Cohorts)** — **8 Compulsory Textbook Volumes (A1, A2, B, C1, C2, D1, D2, E)** + **2 Paper 2 Electives (Elective A: Databases & Elective C: Algorithm and Programming)**.

## Quick Contents

| Part | Textbook Volume / Module | Key Diagrams |
| :--- | :--- | :--- |
| **00** | Syllabus Overview & Master A–Z Acronym Index | Exam Structure & Command Words |
| **Book A1** | Paper 1 · Information Processing I (資訊處理 一) | IPO & Validation (`01`), Two's Complement & Multimedia (`02`), Parity Check (`13`) |
| **Book A2** | Paper 1 · Information Processing II (資訊處理 二) | Cell Referencing, VLOOKUP & Error Codes (`13`) |
| **Book B** | Paper 1 · Computer System Fundamentals (電腦系統基礎) | **CPU & Buses (`03`)**, **Fetch–Decode–Execute (`04`)**, Memory/RAID (`05`), Logic Gates & OS (`06`) |
| **Book C1** | Paper 1 · Internet & Applications I (互聯網及其應用 一) | Topologies & Packet Switching (`07`), IPv4 Subnet Masking (`14`) |
| **Book C2** | Paper 1 · Internet & Applications II (互聯網及其應用 二) | Encryption, Digital Signature & CSS Box Model (`08`), Firewall/DMZ/Proxy/WPA3 (`14`) |
| **Book D1** | Paper 1 · Computational Thinking & Programming I (計算思維與程式編寫 一) | CT Pillars, Flowchart Symbols & Control Structures (`09`) |
| **Book D2** | Paper 1 · Computational Thinking & Programming II (計算思維與程式編寫 二) | 1D & Parallel Arrays, Core Algorithms, Modularity & Testing |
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

## 2. Complete Textbook-Aligned Roadmap (Books A1–A2, B, C1–C2, D1–D2, E + Electives A & C)

Structured strictly to match the **8 Compulsory HKDSE ICT Textbook Volumes** (A1, A2, B, C1, C2, D1, D2, E) plus **2 Paper 2 Electives** (Elective A & Elective C):

| Volume | Module / Paper | High-Yield Exam Focus | Included Diagrams |
| :--- | :--- | :--- | :--- |
| **[Book A1](01a_Book_A1_Information_Processing_Part1.md)** | Paper 1 · **Information Processing I** (資訊處理 一) | IPO cycle, Batch vs Real-Time, File Access, Auto-Capture (RFID/NFC/QR/OCR/OMR/MICR), Validation vs Verification, 9 Checks, **Mod-11 Check Digit**, **1D & 2D Parity Check**, Binary/Hex, **8-bit Two's Complement & Overflow**, ASCII/Big5/HKSCS/UTF-8 byte math, **Chinese Input Methods**, Bitmap/Vector, Audio/Video file size & Codec vs Container, Lossless vs Lossy | `01_ipo_and_data_validation.svg`<br>`02_twos_complement_and_multimedia.svg`<br>`13_book_a2_spreadsheets_and_parity.svg` |
| **[Book A2](01b_Book_A2_Information_Processing_Part2.md)** | Paper 1 · **Information Processing II** (資訊處理 二) | Complete Spreadsheets (Relative/Absolute/Mixed refs, **7 Error Codes `#DIV/0!`–`#####`**, all HKEAA functions incl. `VLOOKUP TRUE/FALSE`, `INDEX/MATCH`, `SUMIFS`, `IFERROR`, `RANK`, Conditional Formatting, Multi-level Sort, Auto/Advanced Filter, **Pivot Tables**, Goal Seek, Charts) + Compulsory DBMS (**Tables, Forms, QBE Queries, Reports**, Paper 1 SQL, CSV/JSON/XML) | `13_book_a2_spreadsheets_and_parity.svg` |
| **[Book B](02_Book_B_Computer_System_Fundamentals.md)** | Paper 1 · **Computer System Fundamentals** (電腦系統基礎) | Von Neumann Architecture, CPU internals (`CU`, `ALU`, `PC`, `IR`, `MAR`, `MDR`, `ACC`, `Cache`), GPU/Motherboard/CMOS, System Buses, **Fetch–Decode–Execute–Store cycle** & Assembly mnemonics, Memory Hierarchy, RAM/ROM, BIOS/POST/Bootstrap, Virtual Memory & Thrashing, HDD vs SSD, RAID 0/1/5, Backup types, Displays/Touchscreens, Serial/Parallel, Logic Gates, OS Process States, Compiler vs Interpreter & Hardware Upgrade Diagnostics | `03_cpu_architecture_and_buses.svg`<br>`04_cpu_fetch_decode_execute_cycle.svg`<br>`05_memory_hierarchy_and_virtual_memory.svg`<br>`06_logic_gates_and_os_architecture.svg` |
| **[Book C1](03a_Book_C1_Networking_and_Internet_Basics.md)** | Paper 1 · **Internet & Applications I** (互聯網及其應用 一) | PAN/LAN/WLAN/MAN/WAN/VPN, Client-Server vs P2P, Topologies, Guided/Unguided Media, Switch vs Hub vs Router vs Modem vs **Proxy Server**, Broadband (FTTH/ADSL/5G), Packet Switching, TCP/IP & OSI, TCP vs UDP, **IPv4 Subnet Masking (Bitwise AND)**, Private IPs/DHCP/NAT/IPv6, DNS/TLD/URL, Email (`SMTP`/`POP3`/`IMAP`), Cookies, Streaming vs Downloading, CDN, Search Engines, Cloud (`IaaS`/`PaaS`/`SaaS`), E-Commerce (`B2C`/`B2B`/`C2C`/`O2O`) | `07_network_topologies_and_packet_switching.svg`<br>`14_book_c_subnetting_and_wifi_security.svg` |
| **[Book C2](03b_Book_C2_Web_Authoring_and_Internet_Security.md)** | Paper 1 · **Internet & Applications II** (互聯網及其應用 二) | Complete **HTML5** (semantic tags, links/`mailto:`, tables, `GET`/`POST` forms, `<audio>`/`<video>`), **CSS Box Model**, **Responsive Web Design (RWD / `@media`)**, Client vs Server Scripting, WCAG Accessibility + Full **Internet Security**: CIA Triad, **Wi-Fi (`WEP`/`WPA2`/`WPA3`, MAC Filtering)**, **Firewall / DMZ / IDS / IPS**, Malware & Cyber Attacks, MFA & Biometrics (**FAR vs FRR**), Salted Hashing, Symmetric vs Asymmetric Encryption, **Digital Signature, CA Digital Certificate & HTTPS TLS Handshake** | `08_cybersecurity_encryption_and_digital_signature.svg`<br>`14_book_c_subnetting_and_wifi_security.svg` |
| **[Book D1](04a_Book_D1_Computational_Thinking_and_Core_Programming.md)** | Paper 1 · **Computational Thinking & Programming I** (計算思維與程式編寫 一) | 4 Pillars of CT, IPO Charts, Flowcharts & **Official HKEAA Pseudocode (`DIV`/`MOD`/`CASE OF`/`REPEAT...UNTIL`)**, Data Types, `input()` cast trap, Operator Precedence, Short-Circuit & De Morgan's Laws, Pre-test vs Post-test Loops, **Nested Loops & Iteration Counting**, Sentinel/Flag/Accumulator Patterns, Dry-Run Trace Tables, Core **Python String & `ord()`/`chr()` ASCII Coding** | `09_flowchart_symbols_and_control_structures.svg` |
| **[Book D2](04b_Book_D2_Modular_Programming_Arrays_and_Testing.md)** | Paper 1 · **Computational Thinking & Programming II** (計算思維與程式編寫 二) | **1D Arrays & Parallel Arrays**, **6 Core Paper 1 Array Algorithms** (Max/Min, Frequency Tally, **Linear Search**, Swap, In-Place Reverse, Palindrome), Top-Down Modular Design & Structure Charts, **Functions vs Procedures**, `return` vs `print`, Local vs Global Scope, `math`/`random`, **Syntax/Runtime/Logic Errors**, **Normal/Boundary/Abnormal Test Data**, IDE Debugging & Paper 1 vs Elective C Boundary Map | `09_flowchart_symbols_and_control_structures.svg` |
| **[Book E](05_Book_E_Social_Implications.md)** | Paper 1 · **Social Implications** (社會影響) | Digital Divide, **Emerging Tech** (GenAI, Deepfakes, Algorithmic Bias, Big Data 5Vs, Blockchain, **HK Smart City: iAM Smart, eHealth, FPS, HKeToll, Open Data**), **Assistive Tech**, Ergonomics (RSI/CTS/CVS/20-20-20), Green Computing & E-Waste, IP (Copyright 50 yrs, DRM, Fair Dealing, Creative Commons, EULA/OSS), **HK PDPO (DPP1–DPP6)**, Digital Footprint, Echo Chambers & Computer Crimes | `10_ergonomics_and_pdpo_framework.svg` |
| **[Elective A](06_Elective_A_Databases.md)** | Paper 2 · **Databases** (選修 A：數據庫) | DBMS & 3-Schema, 6 Key Types, Integrity Constraints & ACID, ER Diagrams (`1:1`, `1:M`, `M:N` Junction Table), **UNF → 1NF → 2NF → 3NF** Worked Case Study, Full **SQL** (DDL, DML, 3-Table `JOIN`, `LEFT JOIN IS NULL`, `GROUP BY`/`HAVING`, Subqueries, `UNION`, Views, Indexes), OLTP vs OLAP, Data Warehouse (ETL), Data Mining & NoSQL | `11_er_diagram_and_normalisation_3nf.svg` |
| **[Elective C](07_Elective_C_Algorithm_and_Programming.md)** | Paper 2 · **Algorithm and Programming** (選修 C：演算法與程式編寫) | 2D Arrays (shallow-copy trap), Pass-by-Value vs Reference, Recursion, Text/CSV File Handling, **Stack (LIFO)**, **Circular Queue (`(rear+1)%MAX`)**, **Singly Linked List (`data[]`/`next[]`)**, **Binary Search**, **Bubble/Insertion/Selection/Merge Sort**, **Big-O Complexity**, Event-Driven Programming, SDLC, Testing (Unit/Integration/System/UAT, Black/White-Box) & Cutover | `12_data_structures_and_algorithms.svg` |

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
| **DHCP** | Dynamic Host Configuration Protocol | 動態主機組態協定 | Book C1 |
| **DMZ** | Demilitarised Zone | 非軍事區（網絡安全隔離區） | Book C2 |
| **DNS** | Domain Name System | 域名系統 | Book C1 |
| **DPI / PPI** | Dots Per Inch / Pixels Per Inch | 每吋點數／每吋像素數 | Book A1 |
| **DPP** | Data Protection Principle (under Hong Kong PDPO) | 保障資料原則（《私隱條例》） | Book E |
| **DRAM / SRAM** | Dynamic RAM / Static RAM | 動態／靜態隨機存取記憶體 | Book B |
| **DRM** | Digital Rights Management | 數碼版權管理 | Book E |
| **EEPROM** | Electrically Erasable Programmable Read-Only Memory | 電子抹除式可複寫唯讀記憶體 | Book B |
| **EOF** | End of File | 檔案結尾 | Elective C |
| **ER / ERD** | Entity-Relationship / Entity-Relationship Diagram | 實體關係／實體關係圖 | Elective A |
| **ETL** | Extract, Transform, Load | 擷取、轉換與載入（數據倉庫） | Elective A |
| **EULA** | End-User Licence Agreement | 最終用戶授權協議 | Book E |
| **FAR / FRR** | False Acceptance Rate / False Rejection Rate | 錯誤接受率／錯誤拒絕率（生物特徵） | Book C2 |
| **FD** | Functional Dependency | 函數依賴 | Elective A |
| **FIFO / LIFO** | First-In, First-Out / Last-In, First-Out | 先入先出（佇列）／後入先出（堆疊） | Elective C |
| **FK / PK** | Foreign Key / Primary Key | 外鍵／主鍵 | Book A2 / EA |
| **FPS** | Frames Per Second *(Video)* / Faster Payment System *(HK)* | 每秒影格數／轉數快 | Book A1 / E |
| **FTP / SFTP** | File Transfer Protocol / SSH File Transfer Protocol | 檔案傳輸協定／安全檔案傳輸協定 | Book C1 |
| **FTTH** | Fibre-to-the-Home | 光纖入屋 | Book C1 |
| **GIGO** | Garbage In, Garbage Out | 垃圾進，垃圾出 | Book A1 |
| **GPU** | Graphics Processing Unit | 圖形處理器 | Book B |
| **HDD / SSD** | Hard Disk Drive / Solid-State Drive | 機械硬碟／固態硬碟 | Book B |
| **HDMI** | High-Definition Multimedia Interface | 高畫質多媒體介面 | Book B |
| **HKSCS** | Hong Kong Supplementary Character Set | 香港增補字符集 | Book A1 |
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
| **QBE** | Query-by-Example | 範例查詢 | Book A2 |
| **QR Code** | Quick Response Code | 二維碼 | Book A1 |
| **RAID** | Redundant Array of Independent Disks | 獨立磁碟冗餘陣列 | Book B |
| **RAM / ROM** | Random Access Memory / Read-Only Memory | 隨機存取記憶體／唯讀記憶體 | Book B |
| **RDBMS** | Relational Database Management System | 關聯式數據庫管理系統 | Elective A |
| **RGB** | Red, Green, Blue (Additive Colour Model) | 紅綠藍三原色模型 | Book A1 |
| **RLE** | Run-Length Encoding | 行程長度編碼（無損壓縮） | Book A1 |
| **RSA** | Rivest–Shamir–Adleman (Asymmetric Encryption) | RSA 非對稱加密演算法 | Book C2 |
| **RSI** | Repetitive Strain Injury | 重複性勞損 | Book E |
| **RWD** | Responsive Web Design | 響應式網頁設計 | Book C2 |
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
| **WCAG** | Web Content Accessibility Guidelines | 無障礙網頁內容指引 | Book C2 |
| **WEP / WPA2 / WPA3** | Wired Equivalent Privacy / Wi-Fi Protected Access 2 & 3 | 無線網絡加密協定（WEP 已淘汰；WPA3 最強） | Book C2 |
| **WWW** | World Wide Web | 萬維網 | Book C1 |
| **XSS** | Cross-Site Scripting | 跨站腳本攻擊 | Book C2 |

---

# Book A1: Information Processing I — Data Organisation, Control & Representation (資訊處理 一)

> **Paper 1 Compulsory Module A (Volume 1 of 2)** — Covers **Introduction to Information Processing & IPO Cycle**, **Data Organisation & File Access**, **Data Control (Validation, Verification, Check Digits & Parity Bits)**, **Number Systems & Two's Complement**, **Character Encodings & Chinese Input Methods**, and **Multimedia Representation & Compression**.

---

## A1.1 Introduction to Information Processing & IPO Cycle

### 1. Data vs. Information vs. Knowledge

| Concept | Definition | Concrete Example |
| :--- | :--- | :--- |
| **Data (數據)** | Raw, unorganised facts, figures, or symbols with no context or meaning on their own. | `85`, `92`, `78`, `6A` |
| **Information (資訊)** | Processed, organised, and structured data that carries meaning and supports decision-making. | "Class 6A's mean ICT score is `85.0`, 7 marks above the form average." |
| **Knowledge (知識)** | Insights, rules, and actionable judgement derived from experience and interpreting information. | "Class 6A has mastered Book A1 calculations and should allocate extra time to SQL joins." |

### 2. Components of an Information System (IS, 資訊系統) & The IPO Cycle

![Book A1: IPO Cycle, Data Hierarchy, and Validation vs Verification](images/01_ipo_and_data_validation.svg)

An **Information System (IS, 資訊系統)** integrates five elements: **Purposes (目的)**, **Data (數據)**, **Processes (流程)**, **Technologies (Hardware/Software)**, and **Personnel (人員)** across **seven processing stages**:
1. **Collection (收集):** Capturing raw data via manual input or automatic capture devices.
2. **Organisation (組織):** Structuring raw inputs into fields, records, and tables; removing duplicates.
3. **Storage (儲存):** Saving data/programs into primary or secondary storage.
4. **Processing (處理):** Sorting, calculating, validating, filtering, and transforming data into information.
5. **Analysis (分析):** Discovering patterns, summaries, and trends (Pivot Tables, SQL queries, charts).
6. **Transmission (傳輸):** Distributing information over networks (LAN/WAN/Internet).
7. **Presentation (展示):** Communicating information clearly via reports, dashboards, graphs, or multimedia.

> **Garbage In, Garbage Out (GIGO, 垃圾進，垃圾出):** If input data is inaccurate, outdated, or corrupted, even a bug-free computer produces unreliable, misleading output.

### 3. Five Attributes of Quality Information (優質資訊五大特質)
1. **Accuracy (準確性):** Error-free and faithful to reality.
2. **Completeness (完整性):** Contains all facts needed for the decision.
3. **Timeliness (及時性):** Delivered before the decision deadline (e.g., real-time stock quotes, MTR arrival times).
4. **Relevance (相關性):** Directly applicable to the user's task without irrelevant clutter.
5. **Conciseness / Clarity (簡潔清晰):** Presented in a readable format (e.g., charts rather than 10,000 raw rows).

### 4. Processing Modes: Batch vs. Real-Time vs. Interactive Processing

| Feature | **Batch Processing (批次處理)** | **Real-Time Processing (實時處理)** | **Interactive Processing (互動處理)** |
| :--- | :--- | :--- | :--- |
| **Mechanism** | Transactions are accumulated over time into a batch and processed all at once, usually off-peak (overnight). | Every input is processed immediately with guaranteed rapid response; output immediately affects the system state. | Continuous two-way dialogue waiting for user commands. |
| **Human Intervention** | Minimal during execution (automated). | Automated sensor/transaction response with instant feedback. | High (user drives each step). |
| **Hardware / Cost** | Lower cost; maximises off-peak CPU usage. | Expensive (dedicated redundant hardware, 24/7 uptime). | Moderate (standard PCs / web servers). |
| **HKDSE Examples** | Monthly payroll (薪金計算), utility/credit card billing, bank cheque clearing. | Airline/cinema seat booking (prevents double booking!), Octopus tap-in, ATM withdrawal, ICU/autopilot monitors. | Spreadsheets, online shopping cart, video games. |

---

## A1.2 Data Organisation, Collection & Data Control

### 1. Data Hierarchy (數據層次結構) & File Types

$$\text{Bit (位元)} \rightarrow \text{Byte (位元組, 8 bits)} \rightarrow \text{Field (欄位)} \rightarrow \text{Record (記錄)} \rightarrow \text{File / Table (檔案 / 資料表)} \rightarrow \text{Database (數據庫)}$$

- **Master File (主檔案):** Stores relatively permanent authoritative records (e.g., `CUSTOMERS`, `INVENTORY`).
- **Transaction File (交易檔案):** Stores temporary day-to-day events (e.g., daily sales) used to update the Master File.

### 2. File Access Modes (檔案存取模式)

| Mode | How Records Are Retrieved | Best Media / Scenario |
| :--- | :--- | :--- |
| **Sequential Access (順序存取)** | Scans records strictly one-by-one from the start until the target is reached. | Magnetic tape; batch payroll where almost every record must be processed. |
| **Direct / Random Access (直接／隨機存取)** | Jumps directly to a record's address via key/hash without reading earlier records. | SSD, HDD, RAM; ATM banking, flight booking (fast single-record lookup). |
| **Indexed Sequential Access (索引順序存取)** | Uses an **Index Table (索引表)** mapping key ranges to disk addresses; supports both fast direct lookup and sequential batch scans. | Large enterprise databases and library catalogues. |

### 3. Automatic Data Collection Technologies (自動數據收集技術)
Faster and far less error-prone than manual keyboard typing:
- **Barcode (條碼, 1D):** Parallel bars storing a short product ID (e.g., EAN-13); actual price/description is retrieved from the POS database.
- **QR Code (Quick Response Code, 二維碼, 2D):** Matrix barcode storing URLs, payment payloads, or UTF-8 text; readable at any angle with built-in **Reed–Solomon error correction**.
- **RFID (Radio-Frequency Identification, 射頻識別):** Uses radio waves between tag (microchip + antenna) and reader. **No line-of-sight needed**; reads multiple tags simultaneously at distance (Octopus cards, HKeToll, warehouse logistics, library self-checkout).
- **NFC (Near Field Communication, 近場通訊):** Ultra-short-range (~4 cm) secure two-way subset of RFID (Apple Pay, Google Pay, contactless credit cards).
- **OCR (Optical Character Recognition, 光學字元辨識):** Converts scanned text images into editable characters (licence plates, digitising documents).
- **OMR (Optical Mark Recognition, 光學標記辨識):** Detects pencil/pen marks in fixed grid boxes (**HKDSE MC answer sheets**, Mark Six tickets) — ultra-fast & accurate.
- **MICR (Magnetic Ink Character Recognition, 磁墨字元辨識):** Reads iron-oxide magnetic ink digits on bank cheques; smudge-resistant and hard to forge.

### 4. Critical Exam Distinction: Data Validation vs. Data Verification

| Criterion | **Data Validation (數據有效性檢驗)** | **Data Verification (數據校驗)** |
| :--- | :--- | :--- |
| **Goal** | Ensures input data is **reasonable, complete, and obeys predefined rules**. | Ensures entered data **accurately matches the original source document**. |
| **Performed By** | **Computer software** automatically at entry time. | **Humans** (or computer comparing two separate entries). |
| **Guarantees Truth?** | **NO!** Typing age `19` instead of `17` passes a Range Check (`0–120`) despite being wrong. | Minimises **transcription errors (抄寫錯誤)**, though it cannot fix errors already present on the original paper form. |
| **Methods** | 9 Automated Validation Checks (table below). | **1. Double Entry (雙重輸入):** Two operators (or retyping a new password twice) enter data; system compares both.<br>**2. Proofreading / Visual Check (人工核對):** Operator visually compares screen against source document. |

### 5. Nine Essential Data Validation Checks (九大數據有效性檢驗)

| Check | Chinese Name | Rule Enforced | Concrete Example |
| :--- | :--- | :--- | :--- |
| **1. Presence Check** | 存在檢驗 | Mandatory field cannot be empty / `NULL`. | `StudentName` or `HKID` cannot be blank. |
| **2. Range Check** | 範圍檢驗 | Numeric/date value lies within valid min–max bounds. | Exam score: `0 <= score <= 100`. |
| **3. Data Type Check** | 數據類型檢驗 | Input matches expected type (integer, float, date). | Rejecting `"ABC"` in an integer `Age` field. |
| **4. Format Check** | 格式檢驗 | Input obeys a fixed pattern/mask. | HKID (`1–2 letters + 6 digits + check char`), email (`@` + domain), date `YYYY-MM-DD`. |
| **5. Length Check** | 長度檢驗 | Exact or bounded character count. | Hong Kong phone number = exactly `8` digits; password ≥ `8` chars. |
| **6. Fixed Value / Lookup** | 固定值／查表檢驗 | Matches an item from a predefined valid list. | Gender in `{'M','F'}`; Class in `{'6A','6B','6C','6D'}`. |
| **7. Consistency Check** | 一致性檢驗 | Logical relationship across **two or more fields** holds. | `ReturnDate >= BorrowDate`; `Age` agrees with `DateOfBirth`. |
| **8. Uniqueness Check** | 唯一性檢驗 | Value does not already exist in the table. | `StudentID`, `HKID`, `Email` primary key. |
| **9. Check Digit** | 檢驗數位 | Mathematical digit appended to catch transcription & transposition errors. | ISBN-13, HKID bracket char, EAN-13, Credit Card (Luhn). |

#### Worked Exam Example: Weighted Modulus-11 Check Digit
Compute the Mod-11 check digit for `3528` with positional weights `5, 4, 3, 2` (`Check Digit = Weighted Sum mod 11`, `'X'` if `10`):
1. Weighted sum $= (3 \times 5) + (5 \times 4) + (2 \times 3) + (8 \times 2) = 15 + 20 + 6 + 16 = 57$
2. $57 \bmod 11 = 2$ (since $11 \times 5 = 55$) → Validated code: **`35282`**.

> **Exam Trap — Why Distinct Positional Weights?** Without distinct weights, a **Transposition Error (對調錯誤)** (swapping adjacent digits, e.g., `3528` → `5328`) produces the exact same unweighted sum (`18`) and escapes detection! Distinct weights change `5328` to `(5×5)+(3×4)+(2×3)+(8×2) = 59`, giving `59 mod 11 = 4 ≠ 2`.

### 6. Error Detection in Data Transmission: Parity Check (奇偶校驗位 — 1D & 2D)

![Book A1 & A2: Parity Bit Error Detection, Cell Referencing & VLOOKUP](images/13_book_a2_spreadsheets_and_parity.svg)

A **Parity Bit (奇偶校驗位)** is an extra bit added to a binary data unit before transmission so the total count of `1`s obeys an agreed rule:
- **Even Parity (偶校驗):** Set parity bit (`0` or `1`) so the total number of `1`s in the byte is **EVEN**.  
  *Example:* 7-bit ASCII `'A'` = `1000001` (two `1`s — already even) → Parity bit = **`0`** → transmitted byte = **`01000001`**.
- **Odd Parity (奇校驗):** Set parity bit so the total number of `1`s is **ODD**.  
  *Example:* `'A'` = `1000001` (two `1`s) → Parity bit = **`1`** → transmitted byte = **`11000001`**.
- **Limitations of 1D Parity Check (Frequently Tested!):**
  1. Detects any **odd** number of bit flips (1, 3, 5 bits), requesting retransmission.
  2. **CANNOT detect an EVEN number of bit flips** (e.g., if 2 bits flip simultaneously, parity stays unchanged!).
  3. **CANNOT identify which specific bit was corrupted** (cannot self-correct).
- **2D Parity Check (Parity Block, 二維奇偶校驗):** Adds both **Row Parity** and **Column Parity** bits across a block of bytes. If a single bit flips, **exactly one row AND one column fail parity** — their intersection pinpoints the exact corrupted bit so the receiver can **automatically flip and correct it**!

---

## A1.3 Data Representation (數據表示法)

### 1. Analogue vs. Digital Data & Number Systems

- **Analogue Data (類比數據):** Continuous physical wave varying smoothly over infinite values (e.g., natural sound, mercury thermometer). Degrades permanently with noise when copied/transmitted.
- **Digital Data (數碼數據):** Discrete binary states (`0` and `1`). **Immune to minor noise** (signals can be regenerated cleanly), easily compressed, encrypted, searched, and copied losslessly!

| Number System | Base | Symbols | Example | Binary Grouping |
| :--- | :---: | :--- | :--- | :--- |
| **Denary / Decimal (十進制)** | 10 | `0–9` | `173₁₀` | Human standard |
| **Binary (二進制)** | 2 | `0, 1` | `10101101₂` | Transistor ON/OFF states |
| **Octal (八進制)** | 8 | `0–7` | `255₈` | 1 octal digit = **3 bits** |
| **Hexadecimal (十六進制)** | 16 | `0–9, A–F` (`A=10..F=15`) | `AD₁₆` (`0xAD`) | 1 hex digit = **4 bits (1 nibble)** |

- **Why Hexadecimal?** (1) Much **shorter & less error-prone** for humans to read/write than long binary strings; (2) **Exact 1-to-4 bit mapping** makes binary↔hex conversion effortless (MAC addresses, IPv6, RAM addresses, RGB `#FF5733`).
- **Storage vs. Network Units:**
  - **IEC Binary:** `1 KiB = 1024 B`, `1 MiB = 1024 KiB`, `1 GiB = 1024 MiB` *(in HKDSE exam file-size questions, check whether `1 KB = 1024 B` is stated!)*.
  - **SI Decimal:** `1 KB = 1000 B`, `1 MB = 1000 KB` (disk labels & network bandwidth).
  - **Bits vs. Bytes Trap:** `1 Byte (B) = 8 bits (b)` → `100 Mbps = 12.5 MB/s`! Always divide `bps` by `8` to obtain `B/s`.

### 2. Signed Integers: Two's Complement & Overflow

![Book A1: Two's Complement, Overflow, Bitmap vs Vector, and Audio Sampling](images/02_twos_complement_and_multimedia.svg)

| Representation | Zero Duplicate? | $n$-bit Range | 8-bit Range | Key Property |
| :--- | :---: | :---: | :---: | :--- |
| **Unsigned Binary (無符號二進制)** | N/A | $0$ to $2^n - 1$ | `0` to `255` | Non-negative only. |
| **Sign-and-Magnitude (符號與數值)** | Yes (`+0`, `-0`) | $-(2^{n-1}-1)$ to $+(2^{n-1}-1)$ | `-127` to `+127` | MSB `0`=`+`, `1`=`-`. |
| **One's Complement (一進制補碼)** | Yes (`+0`, `-0`) | $-(2^{n-1}-1)$ to $+(2^{n-1}-1)$ | `-127` to `+127` | Invert all bits to negate. |
| **Two's Complement (二進制補碼)** | **NO (unique `0`)** | $-2^{n-1}$ to $+(2^{n-1}-1)$ | **`-128` to `+127`** | **Standard in CPUs:** $A - B = A + (-B)$ using one adder circuit! |

- **Bit-Weight Method (8-bit):** MSB has weight **$-128$**; remaining bits $+64, +32, +16, +8, +4, +2, +1$.  
  *Example:* `11101011₂` $= -128 + 64 + 32 + 8 + 2 + 1 = -21_{10}$.
- **Negation Method ("Invert & Add 1"):** $+21 = \texttt{00010101} \rightarrow \text{Invert: } \texttt{11101010} \rightarrow +1 = \texttt{11101011}$.

> **Classic Exam Trap — Overflow Detection (溢出判斷):**  
> - `(+ve) + (+ve) = (-ve)` → **OVERFLOW!** (e.g., `80 + 60 = 140 > 127`)  
> - `(-ve) + (-ve) = (+ve)` → **OVERFLOW!** (e.g., `-90 + (-50) = -140 < -128`)  
> - `(+ve) + (-ve)` → **CAN NEVER OVERFLOW!**  
> - A **carry-out beyond MSB** is simply **discarded** and does **NOT** imply overflow! (`(-1)+(+1) = 11111111 + 00000001 = (1)00000000 = 0`, valid!).

### 3. Character Encoding Standards & Chinese Input Methods (字符編碼與中文輸入法)

| Encoding | Bytes / Char | Coverage | Exam Notes |
| :--- | :--- | :--- | :--- |
| **ASCII** *(American Standard Code for Information Interchange)* | **7-bit** (stored in 1 byte; Extended ASCII = 8-bit) | 128 English letters, digits, punctuation, control chars. | Memorise: `'0' = 48`, `'A' = 65`, `'a' = 97` (`'a' - 'A' = 32`). Cannot encode Chinese! |
| **Big5 (大五碼) / HKSCS** | **2 bytes** per Chinese char (1 byte for ASCII) | ~13,000 Traditional Chinese (+ **HKSCS 香港增補字符集** for Cantonese chars like 邨、嘅、喺). | Incompatible with GB2312/GBK! |
| **GB2312 / GBK / GB18030** | **2 bytes** (GB18030: 1–4 B) | Simplified Chinese (Mainland China; GB18030 covers Traditional too). | Mixing Big5 & GBK causes **Mojibake / Garbled Text (亂碼)**! |
| **Unicode (萬國碼) — UTF-8 / UTF-16 / UTF-32** | **UTF-8:** 1 B (ASCII), **3 B** (common Chinese), 4 B (emojis)<br>**UTF-16:** 2 or 4 B<br>**UTF-32:** Fixed 4 B | **Universal** (>149,000 chars: Traditional + Simplified + English + Japanese + Emojis together!). | **UTF-8** is the web standard (ASCII-compatible, compact for HTML/English, eliminates garbled text). |

#### Worked Exam Calculation — Text Byte Size Comparison
How many bytes are needed to store the string **`"ICT香港27"`** (5 ASCII chars + 2 Chinese chars)?
- **Big5:** $(5 \times 1) + (2 \times 2) = \mathbf{9\text{ bytes}}$
- **UTF-8:** $(5 \times 1) + (2 \times 3) = \mathbf{11\text{ bytes}}$
- **UTF-16 (BMP):** $7 \times 2 = \mathbf{14\text{ bytes}}$

#### Chinese Input Methods (中文輸入法 — Book A1 Exam Comparison!)

| Category | Input Method | Mechanism | Pros | Cons |
| :--- | :--- | :--- | :--- | :--- |
| **Shape / Radical-Based (字形碼)** | **Cangjie (倉頡)** / **Sucheng / Quick (速成)** / **Stroke (筆劃)** | Breaks characters into structural radicals or stroke order. | Very **fast** once mastered; **few homophone candidates**; works even if you don't know pronunciation! | **Steep learning curve** (must memorise radical keyboard mapping); fails if you forget how to write the character. |
| **Phonetic-Based (語音碼)** | **Pinyin (拼音)** / **Jyutping (粵拼)** | Types Mandarin or Cantonese romanised pronunciation. | Easy to learn if fluent in speech; no need to remember exact stroke structure. | **Many homophones (同音字)** requiring candidate selection; fails if pronunciation is unknown. |
| **Non-Keyboard (非鍵盤)** | **Handwriting (手寫)** / **Speech-to-Text (語音)** / **OCR** | Draws on touchscreen, speaks into mic, or scans printed text. | Extremely **intuitive for elderly/beginners**; zero coding rules to learn. | Handwriting is slow; speech fails in noisy environments or with accents/homophones. |

### 4. Multimedia Representation, File Sizes & Compression

- **Bitmap / Raster (點陣圖):** 2D grid of **Pixels (像素)** with **Colour Depth** (e.g., 24-bit RGB = $2^{24} \approx 16.7\text{M}$ colours). Enlarging causes **pixelation/jagged edges**; best for photos (`BMP`, `PNG`, `JPEG`, `GIF`, `WebP`). **DPI/PPI** = pixels per inch ($4\text{"}\times 6\text{"}$ at $300\text{ DPI} = 1200 \times 1800\text{ px}$).
- **Vector Graphics (向量圖):** Mathematical definitions of lines, curves, shapes (`SVG`, `AI`, `EPS`). **Resolution-independent** (never blurs when zoomed), tiny file size; best for logos, icons, maps, diagrams; poor for realistic photographs.
- **Digital Audio (數碼音訊):** Converted via **ADC (Analogue-to-Digital Converter)** using **Sampling Rate (取樣率, Hz)** (CD = $44.1\text{ kHz}$), **Bit Depth (位元深度, bits)** (CD = 16-bit → $2^{16}$ quantisation levels), and **Channels** (Mono=1, Stereo=2). **PCM/WAV** stores sampled waveforms (any sound/voice); **MIDI** stores musical event commands (tiny, editable tempo/instruments, **cannot store human vocals**).
- **Digital Video — Codec vs. Container (編解碼器 vs. 容器格式):**
  - **Codec (編解碼器 — e.g., `H.264 / AVC`, `H.265 / HEVC`, `AV1`, `AAC`):** Algorithm that compresses and decompresses raw video/audio streams.
  - **Container (容器 — e.g., `.mp4`, `.mkv`, `.mov`, `.avi`):** Wrapper file bundling compressed video track, audio track, subtitles, and metadata together.

#### Uncompressed File Size Formulas (in **Bytes** — MUST MEMORISE!)

| Media | Formula (Bytes) | Worked Example |
| :--- | :--- | :--- |
| **Bitmap Image** | $\dfrac{\text{Width} \times \text{Height} \times \text{Colour Depth (bits)}}{8}$ | $1920 \times 1080$, 24-bit → $6,220,800\text{ B} \approx 5.93\text{ MiB}$ |
| **Digital Audio** | $\dfrac{\text{Sampling Rate (Hz)} \times \text{Bit Depth (bits)} \times \text{Channels} \times \text{Duration (s)}}{8}$ | 3 min (180 s), 44.1 kHz, 16-bit Stereo → $31,752,000\text{ B} \approx 30.28\text{ MiB}$ |
| **Digital Video** | $\dfrac{W \times H \times \text{Colour Depth} \times \text{FPS} \times \text{Duration (s)}}{8}$ | 10 s, $1280\times 720$, 24-bit, 30 fps → $829,440,000\text{ B} \approx 791.0\text{ MiB}$ |

- **Compression Ratio (壓縮比):** $\dfrac{\text{Original File Size}}{\text{Compressed File Size}}$
- **Lossless Compression (無損壓縮 — `ZIP`, `PNG`, `FLAC`, `GIF`, RLE `AAAAABBB`→`5A3B`):** 100% exact reconstruction, moderate compression ratio — **mandatory for text, source code, executables, databases, medical scans**.
- **Lossy Compression (有損壓縮 — `JPEG`, `MP3`, `AAC`, `MP4/H.264`):** Permanently discards imperceptible details for huge size savings (10:1–50:1) — ideal for streaming media & web photos.

---

## Book A1 Quick Revision Checklist
- [ ] Distinguish **Data vs. Information**, **Batch vs. Real-Time**, and **Sequential / Direct / Indexed Sequential** file access.
- [ ] Compare **Validation vs. Verification**, all **9 Validation Checks**, **Mod-11 Check Digit**, and **1D/2D Parity Checks**.
- [ ] Master **Binary / Hex / Denary**, **8-bit Two's Complement & Overflow**, **Big5/UTF-8/UTF-16 byte math**, and **Chinese Input Methods**.
- [ ] Compute uncompressed **Image / Audio / Video** file sizes accurately and distinguish **Lossless vs. Lossy** & **Codec vs. Container**.

---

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

#### Common Assembly / Machine-Code Instruction Set (常見組合語言助記符 — Exam Trace Reference)
| Mnemonic | Meaning | Register / Memory Effect |
| :--- | :--- | :--- |
| **`LOAD addr`** | Load value from RAM into ACC | `ACC ← Memory[addr]` |
| **`STORE addr`** | Store ACC value into RAM | `Memory[addr] ← ACC` |
| **`ADD addr` / `SUB addr`** | Add / Subtract RAM value with ACC | `ACC ← ACC ± Memory[addr]` |
| **`JMP addr` (`BRA`)** | Unconditional Jump / Branch | `PC ← addr` |
| **`BRZ addr` / `BRP addr`** | Branch if `ACC == 0` / if `ACC >= 0` | Conditional `PC ← addr` (implements `if` & loops!) |
| **`INP` / `OUT` / `HLT`** | Input to ACC / Output ACC / Halt CPU | I/O transfer or stop program |

> **Pipelining (管線處理) & Complementary Hardware:** Modern CPUs overlap stages of consecutive instructions like a factory assembly line (fetching Instruction 3 while decoding Instruction 2 and executing Instruction 1). Meanwhile, the **Motherboard (主機板)** links the CPU, RAM, and **Chipset (晶片組)**, a **CMOS Battery (CMOS 電池)** preserves real-time clock & BIOS settings when powered off, and a **GPU (Graphics Processing Unit, 圖形處理器)** uses thousands of small parallel cores to accelerate 3D graphics rendering, video encoding, and AI/machine-learning matrix math!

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
- **Display & Touchscreen Technologies (顯示器與觸控屏規格):**
  - **Monitor Key Specs:** **Resolution** (e.g., `1920×1080` Full HD, `3840×2160` 4K), **Refresh Rate (更新率, Hz — 60/120/144 Hz)** for smooth motion, **Response Time (反應時間, ms)** to prevent ghosting, **Aspect Ratio** (`16:9`), and **Panel Type**: **OLED (Organic LED)** offers self-lit pixels (true blacks, infinite contrast, thin/flexible, risk of burn-in) vs. **LCD/LED** (uses backlight, cheaper, durable, lower contrast).
  - **Touchscreens:** **Capacitive (電容式 — smartphones/tablets)** detects human finger's electrical conductivity → supports **multi-touch**, sharp glass, fails with thick gloves; **Resistive (電阻式 — legacy POS/ATMs)** detects physical pressure between two layers → works with stylus/gloves, cheap, single-touch only.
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

### 4.1 Operating System (OS, 作業系統) — Six Core Functions & Process States
1. **Process Management & Scheduling (行程管理與排程):** Allocates CPU time slices among running programs to achieve **Multitasking (多工處理)**; performs **Context Switching (上下文切換)** across process states (**New → Ready → Running ↔ Waiting/Blocked → Terminated**).
   - *Key Distinction:* **Multitasking (多工)** = OS rapidly switches 1+ CPU cores among multiple programs; **Multithreading (多執行緒)** = one program runs multiple concurrent threads (e.g., browser rendering + downloading); **Multiprocessing (多處理器並行)** = using multiple physical CPU cores simultaneously!
2. **Memory Management (記憶體管理):** Allocates and frees RAM blocks for active processes, prevents one app from overwriting another's memory, and manages **Virtual Memory**.
3. **File Management (檔案管理):** Organises hierarchical folders/directories, file naming, read/write permissions, and tracks physical storage allocation on SSD/HDD.
4. **Device / I/O Management (裝置管理):** Communicates with hardware peripherals via **Device Drivers (驅動程式)**, manages interrupts, buffers, and print **spooling**.
5. **User Interface (用戶介面):** Provides interaction via **GUI (Graphical User Interface, 圖形介面 — WIMP: Windows, Icons, Menus, Pointer)** (intuitive, beginner-friendly, uses more RAM/CPU) or **CLI (Command-Line Interface, 命令列介面)** (text commands, low resource usage, fast & scriptable for experts/admins), plus Touch/Voice UI.
6. **Security & Account Management (保安與帳戶管理):** User authentication (passwords/biometrics), access privileges (Admin vs. Standard user), and file encryption.

#### Classic Paper 1 Scenario — Diagnosing Hardware Bottlenecks & Upgrade Decisions
| Observed Symptom | Root Hardware Bottleneck | Most Effective Upgrade |
| :--- | :--- | :--- |
| Severe lag & constant disk noise when opening 20 browser tabs + Photoshop | **Insufficient physical RAM** (causing Virtual Memory **Thrashing**) | **Add more RAM** (e.g., 8 GB → 16/32 GB) |
| Slow OS boot-up & slow loading of large files/games on an older PC | Slow mechanical **HDD** (seek time + rotational latency) | **Upgrade HDD to NVMe/SATA SSD** |
| Slow 3D gaming FPS, choppy 4K video editing, or slow AI rendering | Underpowered integrated graphics | **Install a dedicated GPU** |
| Slow batch video encoding / compiling huge codebases with CPU at 100% | Limited CPU cores / clock speed | **Upgrade to faster multi-core CPU** |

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

# Book C1: Internet and its Applications I — Networking, Protocols & Internet Services (互聯網及其應用 一)

> **Paper 1 Compulsory Module C (Volume 1 of 2)** — Covers **Network Types & Architectures**, **Topologies & Transmission Media**, **Network Hardware (Switch, Router, Modem, Proxy)**, **Internet Access & Broadband**, **Packet Switching**, **TCP/IP & OSI Models**, **IPv4 Subnet Masking / DHCP / NAT / IPv6**, **DNS & URL Anatomy**, **Email / Web / Streaming Protocols**, **Search Engines**, **Cloud Computing**, and **E-Commerce**.

---

## C1.1 Network Types, Architectures & Topologies

### 1. Network Classification by Geographic Scope (按覆蓋範圍分類)

| Type | Full Name & Chinese | Coverage & Characteristics | Concrete Example |
| :--- | :--- | :--- | :--- |
| **PAN** | **Personal Area Network (個人區域網絡)** | Short range (~1–10 m) around one person via Bluetooth / NFC / USB. | Smartphone paired with wireless earbuds & smartwatch. |
| **LAN** | **Local Area Network (區域網絡)** | Single building/campus; high speed (1–10 Gbps), privately managed switches/cables. | School computer lab connected via Cat6 Ethernet. |
| **WLAN** | **Wireless LAN (無線區域網絡)** | LAN using **Wi-Fi (IEEE 802.11)** radio waves via **WAPs**; high mobility, more interference & security exposure than wired LAN. | Campus Wi-Fi network. |
| **MAN** | **Metropolitan Area Network (都會區域網絡)** | Spans a city or university district connecting multiple LANs via fibre rings. | MTR station inter-branch backbone / HK academic network. |
| **WAN** | **Wide Area Network (廣域網絡)** | Spans countries/continents via leased telecom lines, undersea fibre, satellites. | **The Internet** (largest public WAN); multinational bank WAN. |
| **VPN** | **Virtual Private Network (虛擬私人網絡)** | Creates an **encrypted tunnel** over the public Internet so remote staff safely access a private LAN and conceal IP traffic. | Remote employee accessing company intranet over café Wi-Fi. |

### 2. Network Architectures: Client–Server vs. Peer-to-Peer (P2P)

| Criterion | **Client–Server (主從式架構)** | **Peer-to-Peer — P2P (點對點架構)** |
| :--- | :--- | :--- |
| **Roles** | Dedicated **Server** serves centralised files/apps; **Clients** send requests. | Every node (**Peer**) acts as **both client and server**, sharing directly. |
| **Management & Security** | **Centralised** user accounts, access control, and backups — easy to secure. | Decentralised — hard to enforce permissions, backups, or block malware. |
| **Cost & Fault Tolerance** | Higher hardware/admin cost; **Server = single point of failure (單點故障)** & bottleneck. | Low setup cost (no server); aggregate upload bandwidth scales as more peers join. |
| **Examples** | WWW (HTTP/S), school LMS, banking, email servers. | BitTorrent, blockchain networks, small home workgroups. |

### 3. Network Topologies & Packet Switching

![Book C1: Network Topologies, Packet Switching & TCP/IP 4-Layer Model](images/07_network_topologies_and_packet_switching.svg)

| Topology | Advantages | Disadvantages |
| :--- | :--- | :--- |
| **Star (星型)** *(Standard LAN)* | One broken cable isolates only 1 PC; easy expansion & fault diagnosis; dedicated switch bandwidth (no collisions). | More cable required; **central Switch is a single point of failure**. |
| **Bus (匯流排型)** | Minimal cable, lowest upfront cost. | Backbone cable break kills entire LAN; collisions slow heavy traffic; requires **terminators** at both ends to prevent signal reflection. |
| **Ring (環狀)** | Token-passing eliminates collisions even under heavy traffic. | Single cable/node break halts unidirectional ring; adding a node disrupts traffic. |
| **Mesh (網狀)** | **Highest fault tolerance** (multiple redundant paths; basis of the Internet). | Extremely costly & complex cabling (full mesh = $\frac{n(n-1)}{2}$ links). |

---

## C1.2 Transmission Media, Network Hardware & Broadband Access

### 1. Guided (Wired) vs. Unguided (Wireless) Transmission Media

- **Twisted Pair Cable — UTP / STP (雙絞線 — Cat5e / Cat6 / Cat6a):** Twisted copper pairs cancel **Electromagnetic Interference (EMI)**; cheap, flexible, standard for LANs (max ~100 m per run).
- **Coaxial Cable (同軸電纜):** Shielded copper core; better EMI shielding than UTP; used in cable TV / broadband.
- **Optical Fibre (光纖):** Transmits **light pulses** via total internal reflection inside glass/plastic core. **Ultra-high bandwidth, long distance (km without repeaters), completely immune to EMI, difficult to wiretap**; higher cost & fragile to sharp bending.
- **Wi-Fi (IEEE 802.11 — 2.4 GHz / 5 GHz / 6 GHz):** 2.4 GHz travels farther through walls but suffers congestion/slower speeds; 5/6 GHz delivers much faster speeds over shorter distances.
- **Bluetooth / Cellular (4G LTE / 5G) / Satellite / Microwave:** Bluetooth = low-power PAN; 5G = ultra-low latency & high IoT density; Satellite = remote/maritime coverage (higher propagation latency for geostationary orbits).

### 2. Core Network Devices (核心網絡硬件)

| Device | Chinese Name | Key Function & HKEAA Exam Distinction |
| :--- | :--- | :--- |
| **NIC** *(Network Interface Card)* | 網絡介面卡 | Connects a host to a network; carries a globally unique **48-bit MAC Address (媒體存取控制位址)** (e.g., `00:1A:2B:3C:4D:5E`). |
| **Switch** | 交換器 | Connects devices **within the SAME LAN**; reads destination **MAC address** and forwards frames **ONLY to the target port** (prevents collisions & eavesdropping unlike a legacy **Hub 集線器**, which blindly broadcasts to all ports!). |
| **Router** | 路由器 | Connects **DIFFERENT networks** (e.g., LAN ↔ ISP WAN); inspects destination **IP address**, uses its **Routing Table (路由表)** to pick the best path, and runs **NAT** & **DHCP**. |
| **Modem** *(Modulator–Demodulator)* | 數據機 | Converts digital LAN signals into analogue/optical carrier signals for ISP lines (fibre/telephone/coax) and vice versa. |
| **WAP** *(Wireless Access Point)* | 無線存取點 | Bridges Wi-Fi wireless clients into a wired Ethernet LAN. |
| **Proxy Server** | 代理伺服器 | Intermediary between internal clients and the Internet providing **(1) Web Caching** (faster repeat loads, saves bandwidth), **(2) Content Filtering** (blocks restricted sites), and **(3) IP Anonymity** (hides internal client IPs). |
| **Repeater / Gateway** | 中繼器／閘道器 | **Repeater** amplifies/regenerates weak signals over long cables; **Gateway** translates between dissimilar network protocols/architectures. |

### 3. Broadband & Internet Access Technologies (寬頻與互聯網接入方式)
- **FTTH (Fibre-to-the-Home, 光纖入屋):** Direct optical fibre to home/school — symmetrical gigabit speeds (`1000 Mbps+`), ultra-low latency, immune to EMI.
- **ADSL (Asymmetric Digital Subscriber Line):** Uses existing copper telephone lines; download speed >> upload speed; speed degrades sharply with distance from exchange.
- **Mobile Broadband (4G LTE / 5G) & Tethering (手機熱點分享):** Connects anywhere with cellular coverage; subject to data caps, signal congestion, and battery drain.

---

## C1.3 Packet Switching, TCP/IP, IP Addressing & Subnetting

### 1. Packet Switching (封包交換) vs. Circuit Switching (電路交換)
- **Circuit Switching (legacy phone):** Reserves an exclusive dedicated physical circuit for the whole call → constant quality, wastes idle capacity, disconnects if the line breaks.
- **Packet Switching (the Internet):** Splits messages into **Packets (封包)**, each with:
  1. **Header (標頭):** Source IP, Destination IP, **Sequence Number (序號)**, Protocol.
  2. **Payload (有效載荷):** Chunk of user data.
  3. **Trailer (尾端):** Error-checking code (**CRC — Cyclic Redundancy Check** / Checksum).
  - Packets travel **independently** via dynamic router paths around congestion/outages, may arrive **out of order**, and are **reassembled** in order by TCP at the destination (missing/corrupted packets are retransmitted).

### 2. TCP/IP 4-Layer Model (& OSI 7-Layer Reference)

| TCP/IP Layer | Corresponding OSI Layers | Protocols | Responsibility |
| :--- | :--- | :--- | :--- |
| **4. Application** | Application, Presentation, Session | `HTTP/S`, `DNS`, `SMTP`, `POP3`, `IMAP`, `FTP`, `SSH` | Interfaces with user software & formats messages. |
| **3. Transport** | Transport | **`TCP`**, **`UDP`** | Port numbers, segmentation, reliability, flow control. |
| **2. Internet** | Network | **`IP`** (`IPv4`, `IPv6`) | Logical IP addressing & cross-network routing. |
| **1. Network Access** | Data Link, Physical | `Ethernet`, `Wi-Fi`, `MAC` | Physical medium transmission & local MAC frame delivery. |

#### TCP vs. UDP (Classic Exam Comparison)
- **TCP (Transmission Control Protocol, 傳輸控制協定):** Connection-oriented (3-way handshake), **reliable** (`ACK` acknowledgements, retransmits lost packets, **guarantees in-order delivery**). Higher overhead → **web browsing, email, banking, file downloads**.
- **UDP (User Datagram Protocol, 用戶數據報協定):** Connectionless, **unreliable** (no handshake, no retransmission, may drop/reorder packets). **Minimal latency** → **live video streaming, VoIP calls, online gaming, DNS queries**.

### 3. IPv4 Subnet Masking, Private IPs, DHCP, NAT & IPv6

![Book C1 & C2: IPv4 Subnet Masking & Secure LAN Architecture](images/14_book_c_subnetting_and_wifi_security.svg)

- **IPv4 vs. IPv6:**
  - **IPv4:** **32-bit** (4 decimal octets `0–255`, e.g., `192.168.1.20`) → $2^{32} \approx 4.3\text{ billion}$ addresses (**exhausted**).
  - **IPv6:** **128-bit** (8 groups of 4 hex digits, e.g., `2001:0db8::1`) → $2^{128} \approx 3.4 \times 10^{38}$ addresses (virtually limitless for IoT, built-in IPsec, simpler header).
- **Subnet Mask (子網絡遮罩) & Same-LAN Bitwise `AND` Check:**
  - Applying **Bitwise `AND`** between an IP address and its **Subnet Mask** (e.g., `255.255.255.0` or `/24`) extracts the **Network ID** (`192.168.1.0`), separating it from the **Host ID** (`.20`).
  - **Usable Hosts in `/24`:** $2^8 - 2 = 254$ hosts (`.1` to `.254`), because `.0` is reserved as the **Network Address** and `.255` is reserved as the **Broadcast Address**!
  - **Routing Rule:** If Source & Destination share the **same Network ID**, traffic goes **directly via the LAN Switch**; if **different**, the host sends packets to its **Default Gateway (預設閘道 — Router)**!
- **Private IP + NAT (Network Address Translation) + DHCP:**
  - Private IP blocks (`10.x.x.x`, `172.16–31.x.x`, `192.168.x.x`) are reused inside every private LAN. **NAT** on the router maps many internal Private IPs onto **one shared Public IP** (conserves IPv4 & conceals internal device IPs).
  - **DHCP (Dynamic Host Configuration Protocol)** automatically leases IP, Subnet Mask, Default Gateway, and DNS settings to connecting devices (eliminates manual config errors & IP conflicts). **Static IPs** are reserved for servers & network printers.
- **DNS (Domain Name System, 域名系統):** Distributed directory translating human-friendly domain names (e.g., `www.hkeaa.edu.hk`) into numerical IP addresses. **Top-Level Domains (TLDs)** indicate type/region (`.com`, `.org`, `.hk`, `.edu.hk`, `.gov.hk`).
- **URL Anatomy:** `https://www.hkeaa.edu.hk:443/en/hkdse/index.html?year=2027#ict` → Protocol · Domain/Host · Port · Path · Query String · Anchor/Fragment.

---

## C1.4 Internet Services, Streaming, Cloud Computing & E-Commerce

### 1. Core Application Protocols & Default Ports

| Protocol | Port | Function |
| :--- | :---: | :--- |
| **HTTP / HTTPS** | `80` / `443` | Web page transfer; **HTTPS** encrypts via TLS/SSL. |
| **DNS** | `53` | Domain Name → IP resolution. |
| **SMTP** *(Simple Mail Transfer Protocol)* | `25` / `587` | **Sends (pushes)** outgoing emails client → server and server → server. |
| **POP3** *(Post Office Protocol v3)* | `110` / `995` | **Downloads** emails to 1 local device & usually deletes from server → works offline, **no multi-device sync**. |
| **IMAP** *(Internet Message Access Protocol)* | `143` / `993` | **Synchronises** emails & folders on the server → read/sent status synced across phone, tablet & PC. |
| **FTP / SFTP** | `21` / `22` | File transfer; **SFTP** runs encrypted over **SSH (Port 22)** (never send credentials over plaintext FTP/Telnet!). |

### 2. Cookies, Caching, Streaming & Search Engines
- **Cookies (小型文字檔案):** Small browser-stored text files maintaining state over stateless HTTP (logins, shopping carts, preferences):
  - **Session Cookie** (deleted when browser closes) vs. **Persistent Cookie** (stored until expiry date — "Remember Me").
  - **First-Party Cookie** (set by visited site) vs. **Third-Party Cookie** (set by external ad trackers across multiple sites → privacy concern!).
- **Streaming vs. Downloading:** **Downloading** saves the complete file before playback (offline replay, consumes local storage); **Streaming** plays media continuously while downloading ahead into a **Buffer (緩衝區)** (instant start, saves storage, requires stable bandwidth; **Adaptive Bitrate Streaming** dynamically lowers resolution on slow links to prevent stalls!).
- **CDN (Content Delivery Network, 內容傳遞網絡):** Geographically distributed edge servers caching static web assets & videos near users → slashes latency and offloads the origin server.
- **Search Engines:** (1) **Crawling / Spidering** follows links → (2) **Indexing** builds inverted keyword index → (3) **Ranking** orders results by relevance/authority (**SEO — Search Engine Optimisation**).

### 3. Cloud Computing Models & E-Commerce
- **Cloud Service Models:**
  - **IaaS (Infrastructure as a Service):** Virtual servers, storage, networks (AWS EC2, Azure VMs) — user manages OS & apps.
  - **PaaS (Platform as a Service):** Managed runtime/database for developers (Google App Engine, Supabase, Heroku).
  - **SaaS (Software as a Service):** Browser-ready apps (Google Docs, Microsoft 365, Canva, Gmail) — zero install, auto-updates.
  - *Deployment:* **Public Cloud** (shared, cheapest) · **Private Cloud** (dedicated, highest compliance/security) · **Hybrid Cloud** (sensitive data private + burst workloads public).
- **E-Commerce Models:** **B2C** (Business-to-Consumer: HKTVmall, Amazon), **B2B** (Business-to-Business: Alibaba wholesale), **C2C** (Consumer-to-Consumer: Carousell, eBay), **O2O** (Online-to-Offline: food delivery / online booking picked up in physical store).

---

## Book C1 Quick Revision Checklist
- [ ] Compare **PAN/LAN/WLAN/MAN/WAN/VPN**, **Client–Server vs. P2P**, **Star/Bus/Ring/Mesh**, and **Optical Fibre vs. UTP**.
- [ ] Distinguish **NIC/MAC**, **Switch vs. Hub**, **Router**, **Modem**, **WAP**, and **Proxy Server**.
- [ ] Explain **Packet Switching**, **TCP/IP 4 layers**, and **TCP vs. UDP**.
- [ ] Perform a **Subnet Mask Bitwise AND** check, explain **NAT & DHCP**, **IPv4 vs. IPv6**, **DNS**, and **SMTP vs. POP3 vs. IMAP**.
- [ ] Contrast **Cookies (Session/Persistent, 1st/3rd-party)**, **Streaming vs. Downloading**, **CDN**, **IaaS/PaaS/SaaS**, and **B2C/B2B/C2C/O2O**.

---

# Book C2: Internet and its Applications II — Web Authoring & Internet Security (互聯網及其應用 二)

> **Paper 1 Compulsory Module C (Volume 2 of 2)** — Covers **Elementary Web Authoring (HTML5, Forms, Multimedia, CSS Box Model, Responsive Web Design, Client vs. Server-Side Scripting, WCAG Accessibility)** and **Comprehensive Internet Security (CIA Triad, Wi-Fi WPA3/MAC Filtering, Firewall/DMZ/IDS, Malware & Attacks, Authentication/Biometrics FAR/FRR, Encryption, Digital Signatures, CA Certificates & HTTPS)**.

---

## C2.1 Elementary Web Authoring: HTML5 & CSS (基礎網頁編寫)

### 1. Complete HTML5 Structure, Tables, Forms & Multimedia

**HTML (HyperText Markup Language, 超文本標記語言)** structures web page content semantically:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"> <!-- Prevents Chinese Mojibake! -->
  <meta name="viewport" content="width=device-width, initial-scale=1.0"> <!-- Enables RWD! -->
  <title>2027 HKDSE ICT Notes</title>
  <link rel="stylesheet" href="style.css"> <!-- External CSS -->
</head>
<body>
  <header><h1>ICT Portal</h1></header>
  <nav>
    <a href="#sec1">Jump to Section 1</a> |
    <a href="https://www.hkeaa.edu.hk" target="_blank">HKEAA</a> |
    <a href="mailto:ict@school.edu.hk">Email Us</a>
  </nav>
  <main id="sec1">
    <img src="images/cpu.svg" alt="Von Neumann CPU Diagram" width="600">
    <!-- Native HTML5 Multimedia -->
    <audio controls><source src="clip.mp3" type="audio/mpeg"></audio>
    <video controls width="480"><source src="demo.mp4" type="video/mp4"></video>

    <!-- Table with colspan & rowspan -->
    <table border="1">
      <tr><th colspan="2">2027 HKDSE ICT</th></tr>
      <tr><td rowspan="2">Papers</td><td>Paper 1 (55%)</td></tr>
      <tr><td>Paper 2 (25%)</td></tr>
    </table>

    <!-- Form: POST hides sensitive payload from URL; radio shares same 'name' -->
    <form action="/register" method="POST">
      <label for="u">Email:</label>
      <input type="email" id="u" name="email" required>
      <input type="password" name="pwd" minlength="8" required>
      <input type="radio" name="elec" value="A"> Elective A
      <input type="radio" name="elec" value="C"> Elective C
      <input type="checkbox" name="agree" required> Agree to Privacy Policy
      <button type="submit">Register</button>
    </form>
  </main>
</body>
</html>
```

- **Relative URL (`images/cpu.svg`, `../index.html`) vs. Absolute URL (`https://domain.hk/img/a.png`):** Relative URLs stay intact when moving an entire website directory to another server or testing offline; Absolute URLs are required for external sites.
- **Form `GET` vs. `POST`:**
  - **`GET`:** Appends key-value pairs to the URL (`?q=cpu&sort=asc`); bookmarkable & cacheable, length-limited, **exposed in URL bar & browser history (NEVER use for passwords or personal data!)**.
  - **`POST`:** Sends form data inside the HTTP request body; supports large uploads, not visible in URL — mandatory for logins, registrations, and database writes.

### 2. CSS (Cascading Style Sheets), Box Model & Responsive Web Design (RWD)

- **Why Separate CSS from HTML?** Consistent site-wide styling from a single external `.css` file, easier maintenance, cleaner HTML readability, and faster page loads (browser caches `.css` once).
- **Three CSS Application Methods (Priority Highest → Lowest):**
  1. **Inline CSS:** `<p style="color:red">` *(highest priority, worst maintainability)*
  2. **Internal CSS:** `<style> ... </style>` in `<head>` *(applies to 1 page)*
  3. **External CSS:** `<link rel="stylesheet" href="style.css">` *(best practice — shared across all pages!)*
- **Selector Specificity:** **ID (`#banner`)** > **Class (`.card`)** > **Element (`p`)**; pseudo-classes like `a:hover` add interactive feedback.
- **CSS Box Model (see Diagram 08 below):** Innermost to outermost → **`Content`** → **`Padding` (內邊距)** → **`Border` (邊框)** → **`Margin` (外邊距)**.
- **Responsive Web Design (RWD, 響應式網頁設計):** Adapts one single website layout seamlessly across phones, tablets, and desktops using:
  1. `<meta name="viewport" content="width=device-width, initial-scale=1.0">`
  2. Fluid layouts & relative CSS units (`%`, `vw`, `rem`, Flexbox / CSS Grid) + `max-width: 100%` on images.
  3. **CSS Media Queries** (e.g., `@media (max-width: 768px) { .sidebar { display: none; } }`).

### 3. Static vs. Dynamic Pages, Client vs. Server Scripting & Web Accessibility (WCAG)

| Aspect | **Client-Side Scripting (客戶端腳本 — JavaScript)** | **Server-Side Scripting (伺服器端腳本 — Python / PHP / Node.js)** |
| :--- | :--- | :--- |
| **Runs On** | User's **web browser** immediately without round-trip to server. | Remote **web server** before sending generated HTML to browser. |
| **Strengths** | Instant UI feedback, animations, form pre-validation; reduces server CPU load. | Securely accesses **databases**, hides business logic/API keys, enforces **unbypassable security validation**. |
| **Limitation** | Source code is visible to user and **can be bypassed/disabled** — NEVER trust client-side validation alone! | Requires network round-trip; increases server load under heavy traffic. |

- **Good Web Design Principles:** Clear navigation hierarchy, visual consistency, readable typography, fast loading (optimised/compressed WebP/JPEG images), mobile responsiveness.
- **Web Accessibility (無障礙網頁 — W3C WCAG):** Meaningful **`alt` text** on images for **Screen Readers (螢幕閱讀器)**, high text-background **colour contrast**, never relying on colour alone (colour-blind users), video **captions/transcripts**, keyboard-only `Tab` navigation, semantic headings (`<h1>`–`<h6>`), and resizable text.

---

## C2.2 Threats and Security on the Internet (網絡威脅與安全)

![Book C2: Encryption, Digital Signatures, CIA Triad & CSS Box Model](images/08_cybersecurity_encryption_and_digital_signature.svg)

### 1. The CIA Triad (資訊安全鐵三角)
- **Confidentiality (保密性):** Only authorised users can read data → protected by **Encryption**, Access Control, MFA.
- **Integrity (完整性):** Data stays accurate & untampered → protected by **Hashing**, **Digital Signatures**, Checksums.
- **Availability (可用性):** Authorised users can access systems reliably → protected by **Backups**, **RAID**, **UPS**, **Anti-DDoS / Redundancy**.

### 2. Complete Malware & Cyber Attack Taxonomy (惡意軟件與網絡攻擊大全)

| Threat / Attack | Chinese Name | Mechanism & Primary Countermeasure |
| :--- | :--- | :--- |
| **Virus** | 電腦病毒 | Infects host executable/document; requires **human action** to spread. → Updated antivirus, avoid unknown attachments. |
| **Worm** | 蠕蟲 | **Self-replicating** standalone malware spreading automatically across networks via OS bugs, choking bandwidth. → **OS security patches**, firewall. |
| **Trojan Horse** | 木馬程式 | Masquerades as legitimate/free software to install a secret backdoor (does NOT self-replicate). → Download only from trusted stores. |
| **Ransomware** | 勒索軟件 | **Encrypts** victim's files and demands ransom for decryption key. → **Offline/immutable 3-2-1 backups**, patching, least privilege. |
| **Spyware / Keylogger / Adware / Rootkit** | 間諜軟件／鍵盤記錄器／廣告軟件／Rootkit | Secretly logs keystrokes/credentials, injects ads, or hides deep inside the OS kernel (**Rootkit**). → Anti-malware, OS integrity checks. |
| **Phishing / Smishing** | 網絡釣魚／短訊釣魚 | Fake emails/SMS impersonating banks/gov luring users to spoofed login pages. → Check exact URL/domain, enable **2FA**, user awareness training. |
| **Pharming** | 網址嫁接 | Corrupts local hosts file or DNS cache so typing the **correct URL** silently redirects to a fake site! → Verify **HTTPS Digital Certificate**, secure DNS. |
| **Social Engineering** | 社交工程 | Exploits human psychology (urgency, authority, fear) to trick people into leaking passwords or wiring funds. → Staff training, out-of-band verification. |
| **DoS / DDoS** | 阻斷服務／分散式阻斷服務 | Floods a server with massive traffic (in DDoS, from thousands of hijacked **Botnet / Zombie** devices) exhausting bandwidth/CPU → attacks **Availability**! → Rate limiting, Anti-DDoS scrubbing/CDN. |
| **MITM & Packet Sniffing** | 中間人攻擊與封包嗅探 | Intercepting/eavesdropping or altering unencrypted traffic (especially on public Wi-Fi). → **HTTPS (TLS)**, **VPN**, **WPA3**. |
| **SQL Injection (SQLi)** | SQL 注入攻擊 | Typing SQL code (e.g., `' OR '1'='1`) into web forms to bypass auth or dump/drop tables. → **Parameterised Queries (Prepared Statements)** & strict input validation! |
| **XSS** *(Cross-Site Scripting)* | 跨站腳本攻擊 | Injecting malicious `<script>` into a site viewed by other users to steal session cookies. → **HTML output escaping/sanitisation**, `HttpOnly` cookies. |
| **Spoofing (IP / Email / MAC)** | 欺騙／偽造位址 | Forging sender IP, email header, or MAC address to bypass filters or impersonate trusted sources. → SPF/DKIM email checks, cryptographic auth (not MAC-only!). |
| **Clickjacking / Credential Stuffing / Zero-Day** | 點擊劫持／撞庫攻擊／零日漏洞 | Invisible overlay tricking clicks (**Clickjacking**); replaying leaked passwords from another site (**Credential Stuffing** → unique passwords + 2FA); exploiting an **unpatched unknown bug (Zero-Day)** → timely updates & Defence-in-Depth. |

### 3. Network, Wi-Fi & Access Security Controls (網絡、Wi-Fi 與驗證防護)

*(See Diagram 14 in Book C1 for the visual Firewall / DMZ / Proxy / WPA3 architecture.)*

- **Wi-Fi Security Standards Comparison (Book C2 High-Frequency Topic!):**
  - **WEP (Wired Equivalent Privacy):** Obsolete & completely broken (crackable in minutes) — **NEVER use!**
  - **WPA2 (Wi-Fi Protected Access 2):** Uses strong **AES** encryption — widely deployed baseline standard.
  - **WPA3 (Latest Standard):** Strongest protection using **SAE (Simultaneous Authentication of Equals)** — resists offline dictionary attacks and protects open public Wi-Fi traffic!
  - **MAC Address Filtering (MAC 地址過濾) & Hidden SSID (隱藏無線名稱):** Useful extra layers restricting allowed hardware NICs, **BUT easily bypassed by MAC Spoofing and Wi-Fi packet sniffers** — must ALWAYS be paired with **WPA2/WPA3**!
- **Firewall, DMZ, IDS & IPS:**
  - **Firewall (防火牆):** Filters inbound/outbound packets by IP, port, and protocol rules (note: does NOT stop a user voluntarily opening a malicious email attachment!).
  - **DMZ (Demilitarised Zone, 非軍事區):** Isolated buffer subnet hosting public-facing servers (Web/Mail). If compromised, attackers still cannot directly reach the protected internal LAN & database!
  - **IDS (Intrusion Detection System, 入侵偵測系統)** passively monitors and alerts admins to suspicious traffic; **IPS (Intrusion Prevention System, 入侵防禦系統)** actively blocks attacks in real time.
- **Authentication, MFA & Biometrics (FAR vs. FRR):**
  - **3 Authentication Factors:** **Knowledge** (password/PIN), **Possession** (OTP app, hardware token, smart card), **Inherence / Biometrics** (fingerprint, Face ID, iris). **2FA / MFA** requires ≥2 distinct factors.
  - **CAPTCHA:** Blocks automated bots from brute-forcing logins or spamming forms.
  - **Biometric Accuracy Trade-off:** **FAR (False Acceptance Rate, 錯誤接受率)** = probability an impostor is wrongly granted access (**security risk**); **FRR (False Rejection Rate, 錯誤拒絕率)** = probability a genuine user is wrongly denied (**inconvenience**). Tightening security threshold lowers FAR but raises FRR!
- **Password Storage Best Practice:** Store a **one-way Cryptographic Hash** (**SHA-256**) combined with a unique random **Salt (加鹽)** per user — prevents reversing leaked passwords and defeats precomputed **Rainbow Tables (彩虹表)**!

### 4. Cryptography, Digital Signatures, CA Certificates & HTTPS

| Criterion | **Symmetric Encryption (對稱加密 — AES)** | **Asymmetric / Public-Key Encryption (非對稱加密 — RSA)** |
| :--- | :--- | :--- |
| **Keys** | **1 shared secret key** encrypts & decrypts. | **Key Pair:** **Public Key (公鑰)** + **Private Key (私鑰)**. |
| **Speed** | **Very fast** — ideal for bulk files & live traffic. | **Much slower** — used for key exchange & signing hashes. |
| **Key Exchange** | Risky to share the secret key over an insecure channel. | **Solves key exchange:** Encrypt with **Receiver's Public Key**; ONLY **Receiver's Private Key** can decrypt! |

- **Digital Signature (數碼簽署):**
  1. Sender hashes message $M \rightarrow H_1$, then encrypts $H_1$ with **SENDER's PRIVATE Key** = Digital Signature.
  2. Receiver decrypts signature with **SENDER's PUBLIC Key** $\rightarrow H_1$, independently hashes $M \rightarrow H_2$, checks **$H_1 == H_2$**.
  3. **Guarantees:** **Authentication (身分驗證)**, **Integrity (完整性)**, and **Non-repudiation (不可否認性)** *(does NOT encrypt message confidentiality by itself!)*.
- **Digital Certificate (數碼證書) & Certificate Authority (CA, 核證機關):** Digitally signed credential issued by a trusted **CA** proving a website's Public Key genuinely belongs to its stated owner (defeats MITM fake-key impersonation!).
- **HTTPS (TLS/SSL Hybrid Handshake):**
  1. Server sends its **Digital Certificate** (with Server's **Public Key**); browser verifies CA signature.
  2. Browser creates a random **Symmetric Session Key**, encrypts it with Server's **Public Key**, and sends it back (only Server's **Private Key** can decrypt it).
  3. Both sides now encrypt all web traffic rapidly with that shared **Symmetric Session Key**!

---

## Book C2 Quick Revision Checklist
- [ ] Write clean **HTML5** (semantic tags, links/`mailto:`/anchors, `colspan`/`rowspan`, `GET` vs `POST` forms, `<audio>`/`<video>`), **CSS priority & Box Model**, **RWD (`viewport`, `@media`)**, and **WCAG Accessibility**.
- [ ] Compare **Client-Side (JS)** vs. **Server-Side** scripting and explain why server-side validation is mandatory.
- [ ] Distinguish **WEP / WPA2 / WPA3**, **MAC Filtering**, **Firewall vs. DMZ vs. IDS/IPS**, **FAR vs. FRR**, and **Salted Hashing**.
- [ ] Trace **Asymmetric Encryption** vs. **Digital Signature** vs. **CA Digital Certificate** vs. **HTTPS Hybrid Handshake** without mixing up whose key is used!

---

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

---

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
| **Smart City & IoT (智慧城市與物聯網)** | Interconnected sensors, cameras, smart grids, and **Autonomous Vehicles (自動駕駛汽車)** optimising urban services.<br>*Hong Kong Smart City Blueprint Examples:* **iAM Smart (智方便)** unified e-government ID, **eHealth (醫健通)** shared medical records, **FPS (轉數快)** instant interbank payments, **HKeToll (易通行)** RFID tolling, and **Open Data (`data.gov.hk`)**. | Smart traffic lights cut congestion; paperless 24/7 e-government; instant e-payments; remote elderly fall-detection sensors; public APIs spark innovation. | Massive attack surface (unsecured IoT hijacked into DDoS **Botnets**); ubiquitous citizen tracking & surveillance; legal liability in autonomous crashes; exclusion of non-digital elderly citizens. |
| **E-Commerce, Remote Work & Telemedicine** | Digital transformation of retail, work (**WFH**), education, and healthcare. | 24/7 global reach, lower shop rent, flexible commute-free work, remote access to specialists. | Closure of traditional retail jobs; blurred work-life boundaries; reduced face-to-face social bonding; shipping packaging waste; e-commerce scams. |

### 1.3 Assistive Technologies (輔助科技 — Bridging Disability Barriers)
- **Visual Impairment:** **Screen Readers (螢幕閱讀器)** (text-to-speech), **Refreshable Braille Displays (點字顯示器)**, Screen Magnifiers, High-Contrast OS modes.
- **Hearing Impairment:** Automated Closed Captions, Visual/Vibration alert notifications, Sign-language video relay.
- **Motor Impairment:** **Voice Recognition / Dictation**, **Eye-Tracking Systems (眼動追蹤)**, Sip-and-Puff switches, On-Screen Predictive Keyboards, Head-mounted pointers.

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
| **Copyright** | 版權 | Original creative works (software source code, music, videos, books, artwork, websites). **Automatic upon creation** (no registration needed!). In Hong Kong, literary/artistic copyright typically lasts **life of the author + 50 years**! | Copying a commercial textbook PDF, sharing cracked games, or bypassing **DRM (Digital Rights Management, 數碼版權管理)** violates copyright. |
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
| **Commercial / Proprietary (商業專有軟件)** | Paid — **Single-User**, **Site/Volume Licence** (whole school), or **Concurrent User Licence** (max $N$ simultaneous users) governed by an **EULA (End-User Licence Agreement, 最終用戶授權協議)** | Closed | Cannot copy, modify, or redistribute; unauthorised copying = **Software Piracy (軟件盜版)**. |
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
  - **Digital Footprint (數碼足跡):** Permanent trail of data left behind online — **Active** (social posts, comments, emails) and **Passive** (cookies, IP logs, browsing/location history) — which can impact future university admissions or employment checks!
  - **Echo Chamber / Filter Bubble (回音室／過濾氣泡):** Recommendation algorithms feed users content confirming existing beliefs, intensifying polarisation and narrowing perspectives.
  - **Netiquette & Online Safety (網絡禮儀與安全):** Respectful online communication, preventing **Cyberbullying (網絡欺凌)** and **Online Grooming**, obtaining consent before posting others' photos.
  - **Misinformation & Fact-Checking (假新聞與事實查核):** Cross-check authoritative sources, inspect URLs/publication dates, verify reverse-image origins, watch for AI deepfakes and clickbait bias before forwarding!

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
