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
