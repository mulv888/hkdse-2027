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
