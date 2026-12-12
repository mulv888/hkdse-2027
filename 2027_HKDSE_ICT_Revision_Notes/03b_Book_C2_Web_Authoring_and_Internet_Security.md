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
