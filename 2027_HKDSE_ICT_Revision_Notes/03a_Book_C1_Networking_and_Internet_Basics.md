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
