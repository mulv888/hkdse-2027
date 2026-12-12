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
