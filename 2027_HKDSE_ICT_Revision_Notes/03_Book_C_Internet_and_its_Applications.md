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
