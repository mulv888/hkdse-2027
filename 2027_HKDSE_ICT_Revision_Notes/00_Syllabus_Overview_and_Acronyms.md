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
