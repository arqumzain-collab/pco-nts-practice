# Punjab Safe Cities Authority (PSCA) — Police Communication Officer (PCO)

## NTS Practice Test Bank — Set 3 of 5 (MCQs 501–750)

**Exam Alignment:** PSCA PCO Syllabus, NTS Analytical/Subject Pattern, HEC 16-Year Computing & Telecom Outlines (BCS, BBIT, BS Telecom, MCS, MSc IT, MBA-IT), and MS Office Suite.

**Difficulty Progression:** Normal (40%) $\rightarrow$ Moderate (40%) $\rightarrow$ Difficult/Scenario-Based (20%).

**Formatting Standard:** Structured Markdown for direct JSON/Web-App parser ingestion (Zero overlap with Sets 1 & 2).

### Distribution Matrix (Set 3: 250 Questions)

| Section | Core Area | Official Weightage | Normalized Share | Questions in Set 3 | 
| ----- | ----- | ----- | ----- | ----- | 
| **Section A** | Information Technology & Telecom (HEC Core) | 40% | 33.3% | Q501 – Q584 (84 MCQs) | 
| **Section B** | Basic Computer Knowledge & MS Office | 30% | 25.0% | Q585 – Q646 (62 MCQs) | 
| **Section C** | English (Grammar, Vocabulary, Comprehension) | 20% | 16.7% | Q647 – Q688 (42 MCQs) | 
| **Section D** | Artificial Intelligence | 10% | 8.3% | Q689 – Q709 (21 MCQs) | 
| **Section E** | Data Sciences | 10% | 8.3% | Q710 – Q730 (21 MCQs) | 
| **Section F** | General Knowledge (Pakistan & Current Affairs) | 10% | 8.3% | Q731 – Q750 (20 MCQs) | 

## Section A: Information Technology & Telecom (HEC 16-Year Core)

*Covers Optical & Wireless Telecommunications, RF Engineering, Network Protocols & Security, Operating Systems, Databases, Software Engineering, Theory of Computation, and Distributed Systems.*

**Q501.** In optical fiber transmission, which wavelength window experiences the lowest attenuation in standard silica single-mode fiber (approximately $0.2\text{ dB/km}$) and is universally used for long-haul DWDM networks?

* A) $850\text{ nm}$ (First Window)

* B) $1310\text{ nm}$ (Second Window)

* C) $1550\text{ nm}$ (Third Window / C-Band)

* D) $650\text{ nm}$ (Visible Red Window)

* **Answer:** C

* **Difficulty:** Moderate

* **Explanation:** The $1550\text{ nm}$ C-band exhibits minimal Rayleigh scattering and infrared absorption loss ($\approx 0.18\text{–}0.20\text{ dB/km}$) and aligns with Erbium-Doped Fiber Amplifiers (EDFAs).

**Q502.** Which optical device amplifies weak $1550\text{ nm}$ optical signals directly in the optical domain without converting them into electrical signals first?

* A) PIN Photodiode

* B) EDFA (Erbium-Doped Fiber Amplifier)

* C) Mach-Zehnder Modulator

* D) Optical Time-Domain Reflectometer (OTDR)

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** EDFAs pump erbium-doped fiber sections with a $980\text{ nm}$ or $1480\text{ nm}$ laser to amplify multiple DWDM wavelengths simultaneously in the optical domain.

**Q503.** What is the primary purpose of an **OTDR (Optical Time-Domain Reflectometer)** in maintaining Safe City fiber-optic camera rings?

* A) To encrypt video frames over GPON

* B) To inject optical pulses and measure Rayleigh backscattering and Fresnel reflections to locate fiber breaks, bends, and splice losses

* C) To convert analog CCTV signals into IP packets

* D) To assign VLAN IDs to optical line terminals

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** An OTDR characterizes optical fiber attenuation profiles and pinpoints the exact distance to splices, connectors, and fiber cuts.

**Q504.** In GPON (Gigabit Passive Optical Network) architectures widely deployed for Safe City street-level camera backhaul, which component sits at the central office/exchange and connects to passive optical splitters?

* A) ONT / ONU

* B) OLT (Optical Line Terminal)

* C) DSLAM

* D) BSC (Base Station Controller)

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** The OLT resides at the central aggregation node and communicates over passive unpowered splitters to multiple field ONUs/ONTs near camera poles.

**Q505.** In RF and microwave link engineering, what is the **Fresnel Zone**?

* A) The dead zone directly beneath an omnidirectional antenna

* B) A series of concentric ellipsoidal regions between the transmitter and receiver antennas that must remain largely free of obstructions to prevent phase-canceling diffraction losses

* C) The thermal noise floor of a low-noise amplifier

* D) The frequency guard band between adjacent FM radio stations

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** Obstructions intruding into more than 20–40% of the first Fresnel zone cause destructive phase interference and severe signal attenuation even when visual line-of-sight exists.

**Q506.** In radio communications, if a transmitter outputs $1\text{ Watt}$ ($30\text{ dBm}$) into an antenna with $10\text{ dBi}$ gain over a path with $100\text{ dB}$ free-space path loss (ignoring cable losses), what is the received signal power in $\text{dBm}$?

* A) $-60\text{ dBm}$

* B) $-70\text{ dBm}$

* C) $-90\text{ dBm}$

* D) $-110\text{ dBm}$

* **Answer:** A

* **Difficulty:** Difficult

* **Explanation:** Using the link budget equation: $P_{\text{rx}} = P_{\text{tx}} + G_{\text{tx}} - L_{\text{path}} = 30\text{ dBm} + 10\text{ dBi} - 100\text{ dB} = -60\text{ dBm}$.

**Q507.** Which TETRA / DMR (Digital Mobile Radio) voice codec standard is widely used in mission-critical police two-way digital radio systems for intelligible low-bitrate speech compression?

* A) MP3

* B) AMBE+2 / ACELP

* C) FLAC

* D) PCM-64

* **Answer:** B

* **Difficulty:** Difficult

* **Explanation:** Algebraic Code-Excited Linear Prediction (ACELP, used in TETRA) and AMBE+2 (used in DMR/P25) compress voice down to $\approx 2.4\text{–}4.8\text{ kbps}$ with strong error resilience.

**Q508.** In TCP/IP networking, what is the **Three-Way Handshake** sequence used to establish a reliable TCP connection?

* A) `SYN` $\rightarrow$ `ACK` $\rightarrow$ `FIN`

* B) `SYN` $\rightarrow$ `SYN-ACK` $\rightarrow$ `ACK`

* C) `HELLO` $\rightarrow$ `SYN` $\rightarrow$ `OK`

* D) `RST` $\rightarrow$ `SYN` $\rightarrow$ `ACK`

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** The client sends `SYN`, the server responds with `SYN-ACK`, and the client completes synchronization with `ACK`.

**Q509.** Which TCP vulnerability occurs when an attacker floods a server with half-open connections (`SYN` packets with spoofed source IPs) without ever sending the final `ACK`, exhausting the server's connection backlog table?

* A) Smurf Attack

* B) TCP SYN Flood Attack

* C) ARP Spoofing

* D) DNS Cache Poisoning

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** A SYN flood consumes kernel TCB (Transmission Control Block) memory with incomplete handshakes; SYN cookies mitigate this attack.

**Q510.** What is the purpose of **DHCP Snooping** on enterprise Layer 2 switches?

* A) To accelerate DHCP lease renewals

* B) To prevent rogue/unauthorized DHCP servers from distributing malicious IP/gateway configurations by classifying switch ports as trusted or untrusted

* C) To convert IPv4 DHCP packets into IPv6

* D) To assign static MAC addresses to routers

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** DHCP snooping drops DHCP `Offer` and `ACK` messages arriving on untrusted access ports while building a binding table for Dynamic ARP Inspection (DAI).

**Q511.** Which Layer 2 security mechanism validates ARP packets against the DHCP snooping binding database to block Man-in-the-Middle ARP spoofing attacks?

* A) Port Security

* B) Dynamic ARP Inspection (DAI)

* C) 802.1X EAP

* D) BPDU Guard

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** DAI intercepts ARP requests/replies on untrusted ports and drops any packet whose IP-to-MAC mapping violates the trusted DHCP snooping binding table.

**Q512.** In Quality of Service (QoS) for VoIP and live video traffic over IP networks, which Differentiated Services (DiffServ) DSCP marking is universally recommended for ultra-low-latency voice media (`EF`)?

* A) Best Effort (`BE` / DSCP 0)

* B) Expedited Forwarding (`EF` / DSCP 46)

* C) Assured Forwarding (`AF11` / DSCP 10)

* D) Class Selector 1 (`CS1` / DSCP 8)

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** Expedited Forwarding (`EF`, DSCP 46) places voice packets into a strict priority queue to minimize delay, jitter, and packet loss.

**Q513.** What is the maximum transmission unit (MTU) payload size of a standard untagged Ethernet II frame?

* A) 512 bytes

* B) 1,500 bytes

* C) 4,096 bytes

* D) 9,000 bytes

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Standard Ethernet II carries an MTU of 1,500 bytes (excluding the 14-byte header and 4-byte FCS; 9,000 bytes applies to Jumbo Frames).

**Q514.** Which network protocol uses UDP port `514` (or TCP/TLS `6514`) to forward system and security event logs from routers, firewalls, and servers to a centralized SIEM collector?

* A) NTP

* B) Syslog

* C) TFTP

* D) SNMP

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Syslog standardizes severity levels (`0` Emergency to `7` Debug) and transports log messages to centralized monitoring/SIEM platforms.

**Q515.** Why is **NTP (Network Time Protocol)** synchronization critical across all Safe City cameras, NVR servers, and CAD dispatch consoles?

* A) To reduce video bitrate

* B) To ensure accurate, forensically admissible timestamps across distributed devices when reconstructing incident timelines

* C) To prevent IP address collisions

* D) To balance CPU core temperatures

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Sub-millisecond clock synchronization via NTP ensures events recorded across disparate cameras and call logs correlate accurately in investigations and court evidence.

**Q516.** In relational databases, which type of database recovery technique writes modified data pages to a new physical location on disk while keeping the original shadow pages intact until transaction commit?

* A) Write-Ahead Logging (WAL)

* B) Shadow Paging

* C) ARIES Fuzzy Checkpointing

* D) Two-Phase Commit

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** Shadow paging maintains a shadow page table pointing to unmodified pre-transaction pages, enabling atomic commit by switching the current page table pointer.

**Q517.** Under the **Write-Ahead Logging (WAL)** protocol in DBMS recovery, what strict rule must be obeyed before a modified data page is flushed to non-volatile disk storage?

* A) All indexes must be rebuilt

* B) The corresponding undo/redo log records must be flushed to stable log storage **before** the dirty data page is written to disk

* C) The database must enter read-only mode

* D) All active users must log out

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** WAL guarantees atomicity and durability by ensuring log records describing a change reach stable storage prior to the modified data block itself.

**Q518.** In SQL, what is the difference between `UNION` and `UNION ALL`?

* A) `UNION` combines columns horizontally; `UNION ALL` combines rows vertically

* B) `UNION` removes duplicate rows (requiring a sort/distinct step), whereas `UNION ALL` retains all rows including duplicates and executes faster

* C) `UNION` works only on numeric columns

* D) `UNION ALL` requires a foreign key relationship

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** `UNION` performs duplicate elimination, while `UNION ALL` concatenates result sets directly without deduplication overhead.

**Q519.** Which SQL constraint ensures that every value in a column (or set of columns) is unique across all rows, while still allowing `NULL` values (unlike a `PRIMARY KEY`)?

* A) `CHECK`

* B) `UNIQUE`

* C) `FOREIGN KEY`

* D) `DEFAULT`

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** A `UNIQUE` constraint enforces uniqueness across non-null values and permits `NULL` entries, whereas a `PRIMARY KEY` enforces both `UNIQUE` and `NOT NULL`.

**Q520.** In Data Warehousing dimensional modeling, which schema design features a central **Fact Table** surrounded directly by denormalized **Dimension Tables**, resembling a star?

* A) Snowflake Schema

* B) Star Schema

* C) Galaxy Schema

* D) Entity-Attribute-Value Schema

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** The Star Schema minimizes join depth for OLAP queries by keeping dimension tables denormalized around a central quantitative fact table (whereas Snowflake normalizes dimensions into sub-tables).

**Q521.** In Operating Systems, what is **Priority Inversion**, and how is it classically resolved in real-time operating systems?

* A) When a high-priority task is indirectly preempted by a medium-priority task because a low-priority task holds a needed lock; resolved via **Priority Inheritance Protocol**

* B) When two processes have identical PIDs; resolved by rebooting

* C) When a background thread uses 100% disk I/O; resolved by defragmentation

* D) When round-robin quantum is set to zero; resolved by FCFS

* **Answer:** A

* **Difficulty:** Difficult

* **Explanation:** Priority inheritance temporarily elevates the low-priority lock-holder's priority to that of the highest-priority blocked waiter so it finishes quickly and releases the lock.

**Q522.** Which memory allocation strategy in dynamic storage management searches the free list and allocates the **smallest** free hole that is large enough to satisfy the request?

* A) First Fit

* B) Best Fit

* C) Worst Fit

* D) Next Fit

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Best Fit minimizes wasted space per allocation by choosing the tightest-fitting free block, though it often leaves tiny unusable external fragments.

**Q523.** In Unix/Linux file systems (such as `ext4`), what metadata structure stores a file's permissions, ownership, size, timestamps, and pointers to disk data blocks—but **not** the file's name?

* A) Superblock

* B) Inode (Index Node)

* C) Boot Sector

* D) File Allocation Table

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** Inodes store all file metadata and block pointers indexed by an inode number; directory entries map human-readable filenames to inode numbers.

**Q524.** What happens in Linux when you create a **Hard Link** versus a **Symbolic (Soft) Link** to a file, and the original filename is deleted (`rm`)?

* A) Both links break immediately

* B) The hard link continues to access the intact file data because the inode link count is still $\ge 1$, whereas the symbolic link becomes a broken dangling pointer

* C) The symbolic link keeps the data alive, while the hard link breaks

* D) Both links automatically delete themselves

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** Hard links point directly to the underlying inode; disk blocks are reclaimed only when the inode's link count drops to zero and no process holds the file open.

**Q525.** What is the time complexity of finding the Strongly Connected Components (SCCs) of a directed graph $G = (V, E)$ using **Kosaraju's** or **Tarjan's** algorithm?

* A) $O(V + E)$

* B) $O(V^2)$

* C) $O(E \log V)$

* D) $O(V^3)$

* **Answer:** A

* **Difficulty:** Moderate

* **Explanation:** Both Kosaraju's two-pass DFS and Tarjan's single-pass low-link DFS identify all SCCs in linear $O(V + E)$ time.

**Q526.** Which algorithm computes **all-pairs shortest paths** in a weighted directed graph in $O(V^3)$ time using dynamic programming?

* A) Dijkstra's Algorithm

* B) Floyd-Warshall Algorithm

* C) Prim's Algorithm

* D) Kruskal's Algorithm

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Floyd-Warshall iteratively considers every vertex $k \in \{1..V\}$ as an intermediate vertex to update shortest distances between all pairs $(i, j)$ in $O(V^3)$ time.

**Q527.** What is the amortized time complexity of performing `push` or `append` onto a dynamically resizing array (such as `std::vector` in C++ or `list` in Python) that doubles its capacity when full?

* A) $O(1)$

* B) $O(\log n)$

* C) $O(n)$

* D) $O(n^2)$

* **Answer:** A

* **Difficulty:** Moderate

* **Explanation:** By geometric capacity doubling ($1, 2, 4, 8, \dots, n$), the total copy cost across $n$ insertions is $\sum_{i=0}^{\log n} 2^i < 2n$, giving $O(1)$ amortized time per insertion.

**Q528.** Which data structure supports prefix-based string lookups and autocomplete suggestions in $O(L)$ time, where $L$ is the length of the query string, independent of the dictionary size?

* A) Binary Search Tree

* B) Trie (Prefix Tree)

* C) Min-Heap

* D) Circular Queue

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** A Trie branches character-by-character along paths from the root, enabling $O(L)$ prefix searches and auto-completion.

**Q529.** In Object-Oriented Design, which structural design pattern allows incompatible interfaces to work together by wrapping an existing class with a new interface expected by the client?

* A) Adapter Pattern

* B) Builder Pattern

* C) Prototype Pattern

* D) Flyweight Pattern

* **Answer:** A

* **Difficulty:** Normal

* **Explanation:** The Adapter (Wrapper) pattern translates calls from a client-expected interface into calls on an incompatible legacy or third-party interface.

**Q530.** Which creational design pattern separates the construction of a complex object from its representation so that the same construction process can create different representations step-by-step?

* A) Singleton

* B) Builder Pattern

* C) Facade Pattern

* D) Proxy Pattern

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** The Builder pattern constructs complex objects incrementally (avoiding telescoping constructors) before returning the finalized product.

**Q531.** In Software Engineering, what is **Regression Testing**?

* A) Testing only the user interface colors

* B) Re-running previously passed functional and non-functional tests after code modifications to ensure new changes have not introduced unintended defects into existing features

* C) Predicting future software costs using linear regression

* D) Testing software exclusively on end-user mobile phones

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Regression testing verifies that bug fixes, refactoring, or feature additions have not broken previously working functionality.

**Q532.** Which software process model explicitly incorporates **Risk Analysis** at every iterative cycle (Objective setting, Risk assessment, Development/Validation, Planning)?

* A) Waterfall Model

* B) Spiral Model (Boehm's Model)

* C) V-Model

* D) Big Bang Model

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Barry Boehm's Spiral Model combines iterative prototyping with systematic risk identification and mitigation in each quadrant loop.

**Q533.** In Capability Maturity Model Integration (**CMMI**), what are the five maturity levels in ascending order from Level 1 to Level 5?

* A) Initial, Managed, Defined, Quantitatively Managed, Optimizing

* B) Planned, Coded, Tested, Deployed, Retired

* C) Ad-hoc, Agile, Scrum, Kanban, DevOps

* D) Basic, Standard, Intermediate, Advanced, Expert

* **Answer:** A

* **Difficulty:** Moderate

* **Explanation:** CMMI Staged Representation defines Levels 1–5 as: 1. Initial, 2. Managed, 3. Defined, 4. Quantitatively Managed, and 5. Optimizing.

**Q534.** In Theory of Computation, which class of formal languages is recognized by a **Deterministic Finite Automaton (DFA)** and generated by **Regular Expressions**?

* A) Context-Free Languages

* B) Regular Languages (Type-3 in Chomsky Hierarchy)

* C) Context-Sensitive Languages

* D) Recursively Enumerable Languages

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** DFAs, NFAs, and Regular Expressions are mathematically equivalent formalisms defining Regular Languages.

**Q535.** Which abstract computational machine adds an unbounded LIFO stack to a finite state automaton, enabling it to recognize **Context-Free Languages** (such as balanced parentheses and programming language syntax)?

* A) Turing Machine

* B) Pushdown Automaton (PDA)

* C) Mealy Machine

* D) Moore Machine

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** A Pushdown Automaton (PDA) uses an auxiliary stack to recognize Type-2 Context-Free Grammars.

**Q536.** In Cybersecurity, what is a **Zero-Day Vulnerability**?

* A) A bug discovered on January 1st

* B) A previously unknown software security flaw for which the vendor has had zero days to create or distribute a patch, leaving systems exposed to active exploitation

* C) A password that expires in 24 hours

* D) A firewall rule that blocks all traffic

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Zero-day flaws are unknown to the software vendor and lack official patches at the time of discovery or exploitation.

**Q537.** Which authentication mechanism combines something the user **knows** (password), something the user **has** (hardware token/authenticator app), and/or something the user **is** (fingerprint/iris)?

* A) Single Sign-On (SSO)

* B) Multi-Factor Authentication (MFA)

* C) Role-Based Access Control (RBAC)

* D) CAPTCHA

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** MFA requires credentials from at least two independent authentication categories (knowledge, possession, inherence).

**Q538.** What is **Steganography**?

* A) Breaking RSA keys using prime factorization

* B) The practice of concealing secret messages or files inside an ordinary, non-secret carrier medium (such as an image, audio, or video file) so the very existence of the message is hidden

* C) Hashing passwords with bcrypt

* D) Scanning open ports on a firewall

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Unlike cryptography (which scrambles message content visibly), steganography hides the existence of the communication itself within benign carriers (e.g., LSB pixel manipulation).

**Q539.** In Digital Logic Design, which combinational circuit converts $2^n$ input lines into an $n$-bit binary code output (for example, an $8\text{-to-}3$ line circuit)?

* A) Decoder

* B) Encoder

* C) Multiplexer

* D) Demultiplexer

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** An encoder compresses $2^n$ active input lines into an $n$-bit binary representation (the inverse of a decoder).

**Q540.** How many flip-flops are required to construct a **MOD-64** asynchronous or synchronous binary counter?

* A) 5

* B) 6

* C) 8

* D) 64

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Each flip-flop stores 1 bit; $2^6 = 64$ distinct states (`0` through `63`), requiring 6 flip-flops.

**Q541.** In Computer Architecture, what is **SIMD** (Single Instruction, Multiple Data) in Flynn's Taxonomy?

* A) Multiple processors executing completely different programs on separate memories

* B) A single control unit broadcasting the same instruction simultaneously to multiple processing elements operating on different data elements (used in GPUs and AVX vector units)

* C) A single processor executing one instruction on a single scalar value

* D) A fault-tolerant triple-modular redundant CPU

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** SIMD exploits data-level parallelism (such as pixel array math or matrix multiplication) by applying one instruction across a vector of data elements concurrently.

**Q542.** What is the primary purpose of **RAID 10 (1+0)** in mission-critical database servers?

* A) Maximum disk capacity with zero redundancy

* B) Combining mirrored pairs (RAID 1) striped together (RAID 0) to deliver both high random read/write IOPS performance and rapid rebuild fault tolerance

* C) Storing parity on a single dedicated drive

* D) Compressing archival files onto tape

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** RAID 10 stripes data across mirrored disk pairs, offering fast IOPS without parity calculation penalties and surviving multiple drive failures as long as both drives in the same mirror pair do not fail simultaneously.

**Q543.** In Linux, which command searches recursively for a regular expression text pattern inside files?

* A) `find`

* B) `grep -rn`

* C) `awk`

* D) `tar`

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** `grep -rn "pattern" /path` recursively searches file contents and displays matching line numbers.

**Q544.** Which Linux signal sent via `kill -9 <PID>` (`SIGKILL`) forces immediate kernel termination of a process and **cannot** be caught, blocked, or ignored by the application?

* A) `SIGINT` (2)

* B) `SIGTERM` (15)

* C) `SIGKILL` (9)

* D) `SIGHUP` (1)

* **Answer:** C

* **Difficulty:** Normal

* **Explanation:** Unlike `SIGTERM` (15), which requests graceful shutdown, `SIGKILL` (9) is handled directly by the OS kernel to terminate an unresponsive process immediately.

**Q545.** In Cloud Computing and Microservices, what is an **API Gateway**?

* A) A physical fiber patch panel

* B) A single entry-point reverse proxy that handles request routing, rate limiting, authentication/JWT validation, and protocol translation for backend microservices

* C) A local SQLite database driver

* D) A desktop antivirus client

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** An API Gateway decouples external clients from internal microservice topologies while enforcing cross-cutting concerns like throttling and auth.

**Q546.** What is **Idempotency** in distributed systems and message queues?

* A) Processing every message at most once by dropping half the traffic

* B) The property that executing an operation multiple times produces the exact same system state as executing it once, preventing duplicate side effects upon retries

* C) Encrypting messages with symmetric keys

* D) Compressing JSON payloads with Brotli

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** Idempotent consumers (e.g., deduplicating by unique `incident_id`) allow safe network retries under at-least-once delivery guarantees.

**Q547.** In telecommunications, what does **VoLTE** stand for, and over which network architecture does it carry voice calls?

* A) Voice over Long-Term Evolution; carries packet-switched voice over 4G LTE IP networks using IMS (IP Multimedia Subsystem)

* B) Video over Local Telephone Exchange; uses analog copper lines

* C) Virtual Optical Line Transmission Engine; uses submarine cables

* D) Voice over Legacy Trunk Equipment; uses 2G circuit switching

* **Answer:** A

* **Difficulty:** Normal

* **Explanation:** VoLTE transmits high-definition voice as IP packets over 4G LTE via IMS, eliminating Circuit-Switched Fallback (CSFB) to 2G/3G.

**Q548.** Which electromagnetic wave propagation mode relies on reflection/refraction from ionized layers of the Earth's upper atmosphere (**Ionosphere**) to achieve long-distance beyond-line-of-sight HF radio communication?

* A) Ground Wave Propagation

* B) Sky Wave Propagation

* C) Space Wave (Line-of-Sight) Propagation

* D) Tropospheric Ducting

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Sky wave propagation bounces High Frequency ($3\text{–}30\text{ MHz}$) radio waves off the ionosphere back to Earth over hundreds or thousands of kilometers.

**Q549.** In digital modulation, how many bits per symbol are encoded by **64-QAM** (Quadrature Amplitude Modulation)?

* A) 4 bits

* B) 6 bits

* C) 8 bits

* D) 16 bits

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Since $2^6 = 64$ constellation points, each 64-QAM symbol represents $\log_2(64) = 6$ bits.

**Q550.** What is the main drawback of higher-order modulation schemes like **256-QAM** or **1024-QAM** compared to **QPSK**?

* A) Lower spectral efficiency

* B) Closer spacing of constellation points requires a significantly higher Signal-to-Noise Ratio (SNR) to avoid symbol decoding errors

* C) Inability to work with OFDM

* D) Higher carrier frequency requirement

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** Packing more bits into the same amplitude-phase plane shrinks Euclidean distance between symbols, making higher-order QAM much more sensitive to noise and distortion.

**Q551.** Which protocol is used to automatically discover directly connected neighboring network devices (such as IP phones, wireless APs, and switches) at Layer 2 in a vendor-neutral IEEE standard manner?

* A) CDP (Cisco Discovery Protocol)

* B) LLDP (Link Layer Discovery Protocol — IEEE 802.1AB)

* C) OSPF

* D) BGP

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** LLDP (IEEE 802.1AB) is the open vendor-neutral Layer 2 neighbor discovery protocol (unlike proprietary CDP).

**Q552.** In network troubleshooting, if a host can ping `127.0.0.1` and its own LAN IP address, can ping another host on the **same** VLAN, but **cannot** reach hosts on remote subnets, which configuration parameter is most likely missing or incorrect?

* A) Subnet Mask

* B) Default Gateway

* C) NIC MAC Address

* D) Switch Port Speed

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Local subnet communication succeeds without a router, whereas off-subnet traffic requires a valid Default Gateway IP address.

**Q553.** Which HTTP/2 feature eliminates application-layer Head-of-Line (HoL) blocking present in HTTP/1.1 by allowing multiple concurrent requests and responses to be interleaved over a single TCP connection?

* A) Chunked Transfer Encoding

* B) Stream Multiplexing over Binary Framing

* C) Long Polling

* D) Basic Authentication

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** HTTP/2 splits communications into independent bidirectional streams of binary frames multiplexed over one TCP connection (and HTTP/3 moves to QUIC/UDP to eliminate TCP-level HoL blocking too).

**Q554.** In Database Management Systems, what is **Denormalization**, and when is it intentionally applied?

* A) Deleting foreign keys by accident

* B) Deliberately introducing controlled redundancy into a normalized schema to reduce expensive multi-table joins and accelerate read-heavy reporting/OLAP queries

* C) Encrypting primary keys

* D) Converting a relational table into flat text files

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Denormalization trades increased storage and write maintenance for faster read query performance in analytical or high-throughput read workloads.

**Q555.** Which SQL operator checks whether a subquery returns **at least one** row, short-circuiting as soon as the first matching tuple is found?

* A) `IN`

* B) `EXISTS`

* C) `BETWEEN`

* D) `LIKE`

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** `EXISTS` returns `TRUE` immediately upon finding the first row in the correlated subquery, often outperforming `IN` on large subquery sets.

**Q556.** In Operating Systems, what is a **Race Condition**?

* A) Two CPUs competing in a benchmark test

* B) A concurrency bug where the final outcome depends unpredictably on the relative execution timing/interleaving of multiple threads accessing shared mutable state without proper synchronization

* C) A process running faster than its parent

* D) A network packet arriving before its ACK

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Race conditions occur when unsynchronized concurrent reads/writes interleave unpredictably on shared variables or resources.

**Q557.** Which algorithm solves the **All-Pairs Shortest Path** problem faster than Floyd-Warshall on **sparse** graphs by reweighting edges (using Bellman-Ford) and running Dijkstra from every vertex?

* A) Prim's Algorithm

* B) Johnson's Algorithm

* C) Kruskal's Algorithm

* D) Ford-Fulkerson Algorithm

* **Answer:** B

* **Difficulty:** Difficult

* **Explanation:** Johnson's algorithm eliminates negative edge weights via potential functions in $O(VE)$ and runs Dijkstra $V$ times in $O(V^2 \log V + VE)$, beating $O(V^3)$ on sparse graphs.

**Q558.** In Data Structures, what is a **Bloom Filter**?

* A) A lossless image compression format

* B) A space-efficient probabilistic data structure used to test whether an element is a member of a set—allowing false positives, but **never** false negatives

* C) A balanced binary search tree

* D) A sorting algorithm for linked lists

* **Answer:** B

* **Difficulty:** Difficult

* **Explanation:** Bloom filters map elements via $k$ hash functions onto a compact bit array; if any bit is `0`, the element is definitely absent (zero false negatives).

**Q559.** In Software Engineering, what is **Technical Debt**?

* A) Unpaid cloud hosting invoices

* B) The implied future cost of additional rework caused by choosing an expedient, suboptimal design or quick workaround now instead of a cleaner, maintainable solution

* C) The depreciation of server hardware over 5 years

* D) Software licensing fees owed to vendors

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Technical debt accumulates when shortcuts in architecture, testing, or code quality slow down future development velocity until refactored.

**Q560.** Which black-box software testing technique partitions input domains into valid and invalid classes under the assumption that all values within a partition behave similarly?

* A) Statement Coverage

* B) Equivalence Class Partitioning

* C) Mutation Testing

* D) Fuzzing

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Equivalence partitioning reduces redundant test cases by selecting representative test inputs from each behavioral equivalence class (often paired with Boundary Value Analysis).

**Q561.** In Information Security, what is the difference between **Authentication** and **Authorization**?

* A) Authentication determines what permissions a user has; Authorization verifies who the user is

* B) Authentication verifies the identity of a user/entity; Authorization determines what resources and actions that authenticated identity is permitted to access

* C) Both terms mean encrypting network traffic

* D) Authentication applies only to databases; Authorization applies only to routers

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Authentication (`AuthN`) answers "Who are you?", whereas Authorization (`AuthZ`) answers "What are you allowed to do?"

**Q562.** Which access control model restricts system access based on clearance levels assigned to subjects (e.g., Top Secret, Secret) and classification labels assigned to objects, enforced strictly by the OS kernel rather than resource owners?

* A) Discretionary Access Control (DAC)

* B) Mandatory Access Control (MAC)

* C) Role-Based Access Control (RBAC)

* D) Attribute-Based Access Control (ABAC)

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** Mandatory Access Control (used in military/intelligence systems and SELinux) enforces centralized security policies that even object owners cannot override.

**Q563.** What is a **Rainbow Table Attack** in password security, and how is it defeated?

* A) Flooding a login form with random passwords; defeated by CAPTCHA

* B) Using precomputed lookup tables of plaintext-to-hash mappings to reverse unsalted password hashes; defeated by adding a unique random **Salt** to every password before hashing

* C) Sniffing passwords over HTTP; defeated by TLS

* D) Exploiting buffer overflows; defeated by ASLR

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Per-user cryptographic salts ensure identical passwords produce completely different hashes, rendering precomputed rainbow tables useless.

**Q564.** In Web Security, what does the `HttpOnly` flag on a browser session cookie prevent?

* A) Sending the cookie over HTTPS

* B) Client-side JavaScript (`document.cookie`) from reading the cookie, mitigating session hijacking via XSS

* C) The browser from storing the cookie on disk

* D) The server from updating the cookie

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** Marking session cookies `HttpOnly` blocks JavaScript access via DOM APIs while still sending the cookie automatically in HTTP requests.

**Q565.** In Computer Organization, what is **Branch Prediction** in modern superscalar processors?

* A) Predicting hard drive failures before they happen

* B) Hardware circuitry that guesses the outcome of conditional jump instructions (`if/else`, loops) before evaluation completes so instruction pipelines remain full without stalling

* C) Predicting network congestion in routers

* D) Allocating heap memory dynamically

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Branch predictors speculatively fetch and execute instructions along the predicted branch target to avoid control-hazard pipeline bubbles.

**Q566.** Which logic gate outputs `1` if and only if **all** of its inputs are `0` (universally functional gate)?

* A) NAND Gate

* B) NOR Gate

* C) XOR Gate

* D) XNOR Gate

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** A NOR gate outputs HIGH (`1`) exclusively when every input is LOW (`0`), and like NAND, is functionally complete.

**Q567.** In Python, what is the **GIL (Global Interpreter Lock)** in CPython?

* A) A firewall rule blocking Python sockets

* B) A mutex that protects access to Python objects, preventing multiple native threads from executing Python bytecode simultaneously within a single CPython process

* C) A garbage collection algorithm for circular references

* D) A syntax checker for indentation

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** Because of the GIL, CPU-bound Python workloads use `multiprocessing` (separate processes) to achieve true multi-core parallelism, whereas `threading`/`asyncio` excels at I/O-bound tasks.

**Q568.** Which HTTP header instructs browsers and intermediate CDNs how long a fetched resource may be cached locally before revalidation?

* A) `Content-Type`

* B) `Cache-Control` (e.g., `max-age=3600`)

* C) `Authorization`

* D) `User-Agent`

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** `Cache-Control` directives (`max-age`, `no-store`, `no-cache`, `public`, `private`) govern HTTP caching behavior.

**Q569.** In Git, what is the difference between `git merge` and `git rebase` when integrating changes from a main branch into a feature branch?

* A) `git merge` deletes commit history; `git rebase` creates merge commits

* B) `git merge` preserves exact chronological history via a new merge commit, whereas `git rebase` replays feature commits onto the tip of the target branch to produce a clean linear commit history

* C) `git rebase` works only on remote GitHub servers

* D) Both commands perform identical operations

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** Rebase rewrites commit parents to create a linear history (never rebase shared public branches), while merge preserves branching topology.

**Q570.** In telecommunications, what is **Cross-Talk (NEXT / FEXT)** in twisted-pair copper cabling?

* A) Two operators speaking simultaneously on a radio channel

* B) Unwanted electromagnetic capacitive/inductive coupling of signals from one wire pair onto an adjacent wire pair inside the same cable

* C) Attenuation caused by excessive cable length

* D) Echo returned from a satellite dish

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Near-End Crosstalk (NEXT) and Far-End Crosstalk (FEXT) occur when signals bleed between adjacent wire pairs; varying twist rates per pair mitigates crosstalk.

**Q571.** What is **PoE (Power over Ethernet — IEEE 802.3af/at/bt)**, extensively used in Safe City camera poles?

* A) Transmitting Ethernet packets over high-voltage AC power lines

* B) Delivering both DC electrical power and high-speed Ethernet data simultaneously over a single Cat5e/Cat6 twisted-pair cable to powered devices like PTZ IP cameras and VoIP phones

* C) Converting solar energy directly into fiber-optic light

* D) Encrypting Ethernet frames with AES

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** PoE simplifies edge device installation by supplying up to $15.4\text{ W}$ (802.3af), $30\text{ W}$ (802.3at PoE+), or $60\text{–}90\text{ W}$ (802.3bt PoE++) over standard Ethernet cabling.

**Q572.** Which video compression standard (also known as MPEG-4 Part 10) is the universal baseline codec for IP surveillance cameras, and which successor improves compression efficiency by roughly 50%?

* A) MJPEG and GIF

* B) H.264 (AVC) and H.265 (HEVC)

* C) MP3 and AAC

* D) PNG and WebP

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** H.264 (AVC) and H.265 (HEVC) dramatically reduce bandwidth and NVR storage footprints for 24/7 Safe City video streams.

**Q573.** In networking, what is **Split Horizon** in distance-vector routing protocols (like RIP)?

* A) Splitting a router into two virtual routers

* B) A loop-prevention rule prohibiting a router from advertising a route back out of the same interface through which that route was learned

* C) Dividing an IPv6 address into network and host halves

* D) Load-balancing traffic across two ISP links

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** Split horizon prevents two-node routing loops and mitigates the count-to-infinity problem.

**Q574.** Which BGP message type is exchanged periodically between established BGP neighbors to verify that the peer connection remains alive?

* A) `OPEN`

* B) `KEEPALIVE`

* C) `NOTIFICATION`

* D) `HELLO`

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** BGP peers exchange 19-byte `KEEPALIVE` messages (default every 60 seconds) to maintain session liveness (`HELLO` is used by OSPF/EIGRP).

**Q575.** In Relational Algebra, which operation produces all combinations of tuples from two relations $R$ and $S$ where attributes with the **same name** have equal values, automatically eliminating duplicate join columns?

* A) Cartesian Product ($R \times S$)

* B) Natural Join ($R \bowtie S$)

* C) Set Difference ($R - S$)

* D) Left Outer Join

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Natural join equates all identically named attributes across both relations and projects out redundant duplicate attributes.

**Q576.** In SQL, which `ACID` property is primarily enforced by concurrency control mechanisms (such as locks and MVCC) so that concurrent transactions do not interfere with each other?

* A) Atomicity

* B) Consistency

* C) Isolation

* D) Durability

* **Answer:** C

* **Difficulty:** Normal

* **Explanation:** Isolation ensures concurrent transaction executions produce results equivalent to some serial execution order.

**Q577.** In Operating Systems, what is **External Fragmentation**?

* A) Unused memory inside an allocated fixed-size page frame

* B) When total free physical memory is sufficient to satisfy a request, but it is scattered across many small non-contiguous blocks that cannot satisfy a contiguous allocation

* C) Corruption of the hard drive's partition table

* D) Overheating of external USB drives

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Variable-partition contiguous allocation suffers from external fragmentation, which paging eliminates by allowing non-contiguous physical frame mapping (at the cost of minor internal fragmentation on the last page).

**Q578.** Which algorithm is used in **Public-Key Cryptography** and relies on the computational intractability of factoring the product of two large prime numbers?

* A) AES

* B) RSA (Rivest–Shamir–Adleman)

* C) ChaCha20

* D) HMAC-SHA1

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** RSA security rests on the practical difficulty of prime factorization of a large composite modulus $n = p \cdot q$.

**Q579.** What is the primary performance advantage of **Elliptic Curve Cryptography (ECC)** over **RSA**?

* A) ECC requires no keys

* B) ECC achieves equivalent cryptographic strength with much smaller key sizes (e.g., 256-bit ECC $\approx$ 3072-bit RSA), reducing CPU, memory, and bandwidth overhead

* C) ECC is immune to quantum computers

* D) ECC only works for symmetric encryption

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** Compact ECC key sizes yield faster TLS handshakes and lower power consumption on mobile and IoT edge devices.

**Q580.** In Software Engineering, what is **Dependency Injection (DI)**?

* A) Injecting SQL payloads into login forms

* B) A design technique implementing Inversion of Control where an object receives its required collaborating dependencies from an external assembler/framework rather than instantiating them internally

* C) Compiling external libraries statically into the OS kernel

* D) Removing all third-party packages from a project

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** Dependency Injection decouples components, making classes modular, configurable, and easy to unit-test with mock objects.

**Q581.** Which Big-O notation characterizes the worst-case time complexity of **Binary Search** on a sorted array of $n$ elements?

* A) $O(1)$

* B) $O(\log n)$

* C) $O(n)$

* D) $O(n \log n)$

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Binary search halves the search interval on every comparison, taking at most $\lfloor \log_2 n \rfloor + 1$ steps.

**Q582.** In Computer Networks, what is **MTU Path Discovery (PMTUD)**?

* A) Counting the total number of switches in a data center

* B) A technique using ICMP "Fragmentation Needed" messages with the IP `Don't Fragment (DF)` bit set to dynamically determine the largest packet size that can traverse an end-to-end path without fragmentation

* C) Measuring Wi-Fi signal strength in dBm

* D) Discovering rogue DHCP servers

* **Answer:** B

* **Difficulty:** Difficult

* **Explanation:** PMTUD avoids costly router fragmentation by probing path MTU using packets marked `DF=1` and adjusting TCP MSS accordingly.

**Q583.** Which protocol translates human-readable domain names into IP addresses, and what transport layer protocol/port does it primarily use for standard queries?

* A) DHCP; TCP port 67

* B) DNS; UDP port 53 (falling back to TCP port 53 for large responses/zone transfers)

* C) ARP; Ethernet EtherType `0x0806`

* D) SNMP; UDP port 161

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** DNS uses UDP port 53 for low-latency single-packet resolution and TCP port 53 when payloads exceed standard UDP limits or for DNSSEC/zone transfers.

**Q584.** In Linux systems, which file stores local static hostname-to-IP address mappings checked before querying external DNS servers?

* A) `/etc/passwd`

* B) `/etc/hosts`

* C) `/etc/fstab`

* D) `/etc/resolv.conf`

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** `/etc/hosts` maps static IP addresses to hostnames locally (`/etc/resolv.conf` specifies the nameserver IP addresses to query).

## Section B: Basic Computer Knowledge & MS Office

*Covers MS Word, MS Excel, MS PowerPoint, MS Access, Hardware Fundamentals, Storage Systems, Peripherals, and Windows Operating System.*

**Q585.** In Microsoft Word, which feature automatically replaces common typing abbreviations or misspelled words as you type (such as changing `teh` to `the` or `(c)` to `©`)?

* A) AutoFormat

* B) AutoCorrect

* C) Mail Merge

* D) Smart Lookup

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** AutoCorrect automatically fixes common typos and expands text shortcuts immediately upon pressing Space or Enter.

**Q586.** In MS Word, what is the **Format Painter** (`Ctrl + Shift + C` / `Ctrl + Shift + V`) used for?

* A) Changing page background watermarks

* B) Copying all formatting attributes (font, size, color, borders, paragraph style) from one selection and applying them to another selection

* C) Drawing freehand shapes on a page

* D) Compressing embedded photographs

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Format Painter clones visual formatting between text or objects; double-clicking the paintbrush icon locks it for multiple applications.

**Q587.** In MS Word, what happens when you double-click a word, and what happens when you triple-click inside a paragraph?

* A) Double-click selects the line; triple-click selects the entire document

* B) Double-click selects the single word; triple-click selects the entire paragraph

* C) Double-click opens Thesaurus; triple-click deletes the paragraph

* D) Double-click bolds the word; triple-click italicizes it

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Double-clicking selects a word; `Ctrl + Click` selects a sentence; triple-clicking selects the whole paragraph.

**Q588.** In MS Word, which keyboard shortcut inserts a **Hyperlink** onto selected text or an object?

* A) `Ctrl + H`

* B) `Ctrl + K`

* C) `Ctrl + L`

* D) `Alt + H`

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** `Ctrl + K` opens the Insert Hyperlink dialog across Word, Excel, PowerPoint, and Outlook (`Ctrl + H` opens Find and Replace).

**Q589.** In MS Word, what is a **Thesaurus** (`Shift + F7`) used for?

* A) Translating English into French

* B) Looking up synonyms, antonyms, and related words for a selected word

* C) Counting total syllables in a document

* D) Generating a bibliography automatically

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Pressing `Shift + F7` opens the built-in Thesaurus pane to suggest alternative vocabulary.

**Q590.** In MS Word, which section or header/footer option allows Page 1 (such as a cover page) to have **no** page number or a unique header distinct from the rest of the document?

* A) Mirror Margins

* B) Different First Page

* C) Different Odd & Even Pages

* D) Link to Previous

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Checking "Different First Page" under Header & Footer Tools separates the first page's header/footer from subsequent pages in that section.

**Q591.** In MS Word, what is the minimum and maximum zoom percentage supported by the document zoom slider?

* A) 10% to 500%

* B) 25% to 400%

* C) 50% to 200%

* D) 10% to 1000%

* **Answer:** A

* **Difficulty:** Moderate

* **Explanation:** Microsoft Word supports zoom scaling from 10% up to 500% (Excel and PowerPoint support 10% to 400%).

**Q592.** In MS Word, what is a **Bookmark**?

* A) A colored ribbon placed at the top of printed pages

* B) A named invisible marker assigned to a specific location or text selection in a document so you can jump or cross-reference directly to it later

* C) A password-protected paragraph

* D) An automatic page border

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Bookmarks tag specific points in long documents for instant navigation (`Ctrl + G`) or dynamic `Cross-reference` fields.

**Q593.** In Microsoft Excel, what will the formula `=RIGHT("Lahore-15", 2)` return?

* A) `La`

* B) `15`

* C) `-15`

* D) `re`

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** `RIGHT(text, num_chars)` extracts the rightmost 2 characters (`"15"`).

**Q594.** In MS Excel, what is the output of `=MID("PSCA-LHR-01", 6, 3)`?

* A) `PSCA`

* B) `LHR`

* C) `-LH`

* D) `01`

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Starting at character position 6 (`L`), `MID` extracts 3 characters: `"LHR"`.

**Q595.** Which Excel error value occurs when a formula references a cell or range that was subsequently deleted (invalid cell reference)?

* A) `#NAME?`

* B) `#REF!`

* C) `#VALUE!`

* D) `#N/A`

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** `#REF!` indicates a broken cell reference, typically caused by deleting rows, columns, or sheets referenced by a formula.

**Q596.** In MS Excel, what does **Conditional Formatting** do?

* A) Prevents users from editing cells unless a condition is met

* B) Automatically changes cell appearance (fill color, font color, data bars, icon sets) dynamically based on whether cell values meet specified rules

* C) Sorts rows alphabetically every time the workbook opens

* D) Deletes duplicate rows automatically

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Conditional Formatting visually highlights thresholds, outliers, duplicates, and KPIs dynamically as data changes.

**Q597.** In MS Excel, which keyboard shortcut selects the **entire column** of the active cell, and which shortcut selects the **entire row**?

* A) Column: `Ctrl + Spacebar`; Row: `Shift + Spacebar`

* B) Column: `Shift + Spacebar`; Row: `Ctrl + Spacebar`

* C) Column: `Alt + Spacebar`; Row: `Ctrl + Enter`

* D) Column: `Ctrl + C`; Row: `Ctrl + R`

* **Answer:** A

* **Difficulty:** Normal

* **Explanation:** `Ctrl + Spacebar` highlights the entire column, while `Shift + Spacebar` highlights the entire row.

**Q598.** What does the Excel function `=COUNTA(A1:A6)` return if cells `A1:A6` contain: `10`, `"Active"`, `0`, `""` (empty cell), `TRUE`, and `25`?

* A) 3

* B) 5

* C) 6

* D) 4

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** `COUNTA` counts all non-blank cells (numbers, text, logical values, zero), skipping only the 1 genuinely blank cell $\rightarrow 5$.

**Q599.** In MS Excel, which feature allows you to split full names in a single column (e.g., `"Ali Raza"`) into separate `"First Name"` and `"Last Name"` columns based on a delimiter like a space or comma?

* A) Consolidate

* B) Text to Columns

* C) Goal Seek

* D) Remove Duplicates

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Under the `Data` tab, `Text to Columns` parses single-column strings into multiple columns using delimiters or fixed widths.

**Q600.** In MS Excel, what is the purpose of a **Slicer**?

* A) To split one workbook into multiple CSV files

* B) A visual, interactive button-based filter control used with PivotTables and Excel Tables to filter data intuitively

* C) To trim excess spaces from text strings

* D) To cut cells to the clipboard

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Slicers provide clickable visual filter buttons that clearly show the current filtering state on dashboards and PivotTables.

**Q601.** In MS Excel, what does `=NETWORKDAYS(start_date, end_date)` calculate?

* A) Total calendar days including weekends

* B) The number of whole working days between two dates, automatically excluding weekends (and optional holidays)

* C) Network latency in milliseconds

* D) Total hours worked in a year

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** `NETWORKDAYS` counts business days between start and end dates, excluding Saturdays/Sundays and any specified holiday range.

**Q602.** In MS PowerPoint, which feature allows you to create non-linear navigation links (such as jumping to a summary slide, opening a file, or running a macro) when clicking a shape or text during a slide show?

* A) Slide Transitions

* B) Action Buttons / Action Settings

* C) Animation Painter

* D) Slide Sorter

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Action Buttons (`Insert > Shapes > Action Buttons`) attach interactive hyperlink or navigation triggers to slide objects.

**Q603.** In MS PowerPoint, what is the **Animation Pane** used for?

* A) Selecting slide background themes

* B) Viewing, reordering, grouping, and fine-tuning the start triggers and duration timings of all animations on the current slide

* C) Recording audio voiceovers

* D) Checking slide contrast accessibility

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** The Animation Pane displays the timeline sequence of object animations (`On Click`, `With Previous`, `After Previous`) and delays.

**Q604.** In Microsoft Access, what is a **Primary Key**?

* A) A password required to open the `.accdb` file

* B) One or more fields that uniquely identify every single record in a database table and cannot contain `NULL` or duplicate values

* C) The first column in an Excel spreadsheet

* D) A macro that runs on startup

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** A Primary Key guarantees entity integrity by uniquely identifying every row in a table.

**Q605.** In MS Access, which query type modifies existing data, deletes records, or appends records to a table rather than simply displaying a select result set?

* A) Select Query

* B) Action Query (`Update`, `Delete`, `Append`, `Make-Table`)

* C) Crosstab Query

* D) Parameter Query

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** Action queries alter stored records in bulk (marked with an exclamation icon `!` in Access Query Design).

**Q606.** Which computer hardware component converts alternating current (AC) from the wall outlet into regulated low-voltage direct current (DC: $+3.3\text{V}$, $+5\text{V}$, $+12\text{V}$) for internal PC components?

* A) UPS

* B) SMPS / PSU (Switched-Mode Power Supply Unit)

* C) Motherboard VRM

* D) CMOS Battery

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** The PC Power Supply Unit (SMPS) rectifies and steps down mains AC voltage into regulated DC rails for the motherboard, CPU, GPU, and drives.

**Q607.** What is the function of **Thermal Paste** applied between a CPU Integrated Heat Spreader (IHS) and a heatsink?

* A) To glue the CPU permanently to the motherboard

* B) To fill microscopic air gaps between metal surfaces and maximize thermal conductivity for efficient heat dissipation

* C) To insulate the CPU from static electricity

* D) To lubricate cooling fan bearings

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Air is a poor thermal conductor; thermal compound displaces microscopic air pockets to transfer heat efficiently into the heatsink.

**Q608.** Which of the following memory types is **volatile** (loses its stored contents immediately when electrical power is removed)?

* A) ROM

* B) DRAM (Dynamic Random Access Memory)

* C) NAND Flash SSD

* D) Blu-ray Disc

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** DRAM stores bits as charges in tiny capacitors that require constant power and periodic refresh cycles.

**Q609.** How many bits make up **1 Nibble**, and how many nibbles make up **1 Byte**?

* A) 2 bits = 1 Nibble; 4 Nibbles = 1 Byte

* B) 4 bits = 1 Nibble; 2 Nibbles = 1 Byte

* C) 8 bits = 1 Nibble; 2 Nibbles = 1 Byte

* D) 4 bits = 1 Nibble; 8 Nibbles = 1 Byte

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** 1 Nibble = 4 bits (representable by a single hexadecimal digit `0`–`F`), and 2 Nibbles = 8 bits = 1 Byte.

**Q610.** Which type of monitor panel technology is renowned for the widest viewing angles and highest color accuracy, making it preferred for control-room video walls and graphic workstations?

* A) TN (Twisted Nematic)

* B) IPS (In-Plane Switching)

* C) CRT (Cathode Ray Tube)

* D) Monochrome LCD

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** IPS LCD panels align liquid crystals parallel to the glass substrate, delivering $178^\circ$ viewing angles and consistent color reproduction.

**Q611.** In Windows 10/11, what does pressing `Win + E` open?

* A) Microsoft Edge

* B) File Explorer

* C) Windows Settings

* D) Emoji Picker

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** `Win + E` launches Windows File Explorer immediately.

**Q612.** In Windows, what is the **Clipboard History** shortcut (`Win + V`) used for?

* A) Pasting plain unformatted text only

* B) Viewing and selecting from multiple recently copied text/image items stored in clipboard history rather than just the single most recent item

* C) Opening Volume Mixer

* D) Verifying disk errors

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** `Win + V` opens Windows Clipboard History, letting users pin frequently pasted templates or choose earlier copied items.

**Q613.** Which Windows administrative tool displays all installed hardware components, checks driver status, and allows enabling, disabling, or updating device drivers?

* A) Disk Management

* B) Device Manager (`devmgmt.msc`)

* C) Task Scheduler

* D) Resource Monitor

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Device Manager inspects hardware controllers, flags driver conflicts (yellow exclamation icons), and manages driver installations.

**Q614.** What is **Disk Defragmentation** (or TRIM optimization on SSDs)?

* A) Erasing all files on a partition

* B) Reorganizing fragmented file clusters into contiguous physical sectors on HDDs to reduce read/write head seek times

* C) Converting NTFS to FAT32

* D) Compressing user folders into ZIP archives

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Defragmentation consolidates scattered file fragments on mechanical hard disks (whereas modern OSes run `TRIM` instead of defragmentation on SSDs to preserve flash lifespan).

**Q615.** Which type of malicious software records every keystroke typed by a user to silently capture passwords, PINs, and confidential messages?

* A) Adware

* B) Keylogger

* C) Worm

* D) Botnet

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Keyloggers (software or hardware inline adapters) log keystrokes covertly for credential theft.

**Q616.** What is **Two-Factor Authentication (2FA)** via **TOTP** (Time-based One-Time Password, such as Google Authenticator)?

* A) Receiving an email link once a year

* B) Generating a 6-digit temporary passcode every 30 seconds derived from a shared secret seed and the current Unix timestamp

* C) Answering a security question about your pet's name

* D) Using the same password on two websites

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** TOTP (RFC 6238) computes a rolling 6-digit HMAC code synchronized with current time, working offline without SMS interception risks.

**Q617.** Which protocol is used to securely transfer files over an encrypted SSH channel?

* A) FTP

* B) TFTP

* C) SFTP (SSH File Transfer Protocol)

* D) HTTP

* **Answer:** C

* **Difficulty:** Normal

* **Explanation:** SFTP encrypts both authentication credentials and file payloads over a single SSH connection (port 22), unlike plaintext FTP.

**Q618.** What does **URL** stand for?

* A) Universal Resource Link

* B) Uniform Resource Locator

* C) Unified Routing Layer

* D) User Reference List

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** A Uniform Resource Locator specifies the web address and retrieval protocol for a resource on the internet.

**Q619.** Which part of a URL `https://psca.gop.pk:443/alerts/traffic?city=lahore` represents the **Protocol (Scheme)** and which represents the **Domain Name (Host)**?

* A) Protocol: `psca.gop.pk`; Host: `https`

* B) Protocol: `https`; Host: `psca.gop.pk`

* C) Protocol: `443`; Host: `/alerts/traffic`

* D) Protocol: `city=lahore`; Host: `https`

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** `https` is the scheme/protocol, `psca.gop.pk` is the hostname, `443` is the port, `/alerts/traffic` is the path, and `?city=lahore` is the query string.

**Q620.** In MS Excel, which function returns the **largest** numeric value in a range, while ignoring text and logical values?

* A) `=LARGE(range, 1)`

* B) `=MAX(range)`

* C) `=UPPER(range)`

* D) Both A and B return the maximum value

* **Answer:** D

* **Difficulty:** Moderate

* **Explanation:** Both `=MAX(range)` and `=LARGE(range, 1)` return the 1st largest number in a numeric range (`LARGE` additionally retrieves the $k$-th largest value).

**Q621.** In MS Excel, what is the default horizontal alignment of **numbers** versus **text** entered into an unformatted cell?

* A) Numbers align Left; Text aligns Right

* B) Numbers align Right; Text aligns Left

* C) Both align Center

* D) Both align Justify

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** By default, Excel right-aligns numeric values/dates and left-aligns text strings (a helpful visual clue if a number is accidentally stored as text).

**Q622.** In MS Word, which shortcut moves the cursor immediately to the **very beginning** of the entire document, and which moves it to the **very end**?

* A) Beginning: `Ctrl + Home`; End: `Ctrl + End`

* B) Beginning: `Home`; End: `End`

* C) Beginning: `Alt + Home`; End: `Alt + End`

* D) Beginning: `Ctrl + Page Up`; End: `Ctrl + Page Down`

* **Answer:** A

* **Difficulty:** Normal

* **Explanation:** `Home`/`End` jump to the start/end of the current line, whereas `Ctrl + Home`/`Ctrl + End` jump to the start/end of the entire document.

**Q623.** Which barcode technology encodes data in two dimensions (horizontally and vertically) using black-and-white square modules, enabling rapid smartphone scanning of URLs, e-challans, or IDs?

* A) UPC-A Barcode

* B) QR Code (Quick Response Code)

* C) Code 39

* D) Magnetic Stripe

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** QR Codes store significantly more alphanumeric/binary data than 1D linear barcodes and include Reed-Solomon error correction.

**Q624.** What is the purpose of **ECC (Error-Correcting Code) RAM** in enterprise servers?

* A) To double gaming frame rates

* B) To detect and automatically correct single-bit memory corruption caused by cosmic rays or electrical interference, preventing silent data corruption and kernel crashes

* C) To compress files stored on RAM

* D) To cool memory modules automatically

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** ECC memory adds extra parity/syndrome bits per 64-bit word to detect and correct single-bit errors on the fly in mission-critical servers.

**Q625.** Which of the following is an example of **Open-Source** office productivity software comparable to Microsoft Office?

* A) Adobe Creative Cloud

* B) LibreOffice

* C) CorelDRAW

* D) AutoCAD

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** LibreOffice (Writer, Calc, Impress, Base) is a widely adopted free and open-source office suite using the OpenDocument (`ODF`) standard.

**Q626.** In MS PowerPoint, which key combination duplicates the currently selected slide or object immediately?

* A) `Ctrl + D`

* B) `Ctrl + M`

* C) `Ctrl + K`

* D) `Ctrl + J`

* **Answer:** A

* **Difficulty:** Normal

* **Explanation:** `Ctrl + D` duplicates the selected slide (in the thumbnail pane) or selected shape/object (on the canvas).

**Q627.** What does **OCR** stand for, and what does **OMR** stand for?

* A) Optical Character Recognition; Optical Mark Recognition

* B) Online Computer Reader; Offline Memory Register

* C) Optical Code Router; Optical Media Reader

* D) Output Character Routine; Output Mark Register

* **Answer:** A

* **Difficulty:** Normal

* **Explanation:** OCR recognizes alphanumeric text glyphs; OMR detects shaded bubbles/marks on standardized forms.

**Q628.** In Windows, what is the **Registry** (`regedit`)?

* A) A website where Windows licenses are purchased

* B) A hierarchical database that stores low-level configuration settings for the Windows OS, hardware drivers, installed applications, and user preferences

* C) A folder containing deleted Recycle Bin files

* D) A log of internet browsing history

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** The Windows Registry organizes configuration hives (such as `HKEY_LOCAL_MACHINE` and `HKEY_CURRENT_USER`).

**Q629.** Which keyboard shortcut permanently deletes a selected file in Windows **without** sending it to the Recycle Bin?

* A) `Ctrl + Delete`

* B) `Shift + Delete`

* C) `Alt + Delete`

* D) `Win + Delete`

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** `Shift + Delete` bypasses the Recycle Bin and deletes the file entry directly.

**Q630.** What is the hexadecimal equivalent of the decimal number `255`?

* A) `EE`

* B) `FF`

* C) `F0`

* D) `100`

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** $255 = 15 \times 16 + 15 = \text{FF}_{16}$ (the maximum unsigned value of a single 8-bit byte).

**Q631.** In MS Excel, what does the `TODAY()` function return compared to the `NOW()` function?

* A) `TODAY()` returns current date and time; `NOW()` returns date only

* B) `TODAY()` returns only the current system date; `NOW()` returns both the current system date and current time

* C) Both return static text strings

* D) `TODAY()` returns yesterday's date

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Both are volatile functions that recalculate dynamically: `TODAY()` yields the date serial number, whereas `NOW()` includes the fractional time of day.

**Q632.** In MS Word, what is the shortcut to **Select All** text and objects in the main document body?

* A) `Ctrl + S`

* B) `Ctrl + A`

* C) `Ctrl + E`

* D) `Alt + A`

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** `Ctrl + A` selects the entire main document content.

**Q633.** Which storage device has **no moving mechanical parts**, making it silent, shock-resistant, and drastically faster in random access times than a traditional HDD?

* A) Floppy Disk

* B) Solid-State Drive (SSD)

* C) Magnetic Tape Cartridge

* D) DVD-RW

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** SSDs store data electronically in NAND flash memory cells without spinning platters or moving actuator arms.

**Q634.** What does **GUI** stand for?

* A) General Utility Integration

* B) Graphical User Interface

* C) Global User Identifier

* D) Guided Unit Instruction

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** A Graphical User Interface enables user interaction via visual windows, icons, menus, and pointers (WIMP) rather than text-only CLI.

**Q635.** Which wireless standard enables short-range ($< 10\text{ cm}$) contactless communication used in smart police ID cards, tap-to-pay cards, and access control badges?

* A) WiMAX

* B) NFC (Near Field Communication)

* C) LoRaWAN

* D) Zigbee

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** NFC operates at $13.56\text{ MHz}$ over distances of a few centimeters for secure contactless authentication and payments.

**Q636.** In MS Excel, which chart type displays hierarchical data as nested rectangles whose sizes are proportional to each category's quantitative value?

* A) Radar Chart

* B) Treemap Chart

* C) Scatter Plot

* D) Combo Line Chart

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** Treemaps visualize hierarchical part-to-whole proportions using space-filling nested rectangles.

**Q637.** In MS Word, what is **Mail Merge's** "Data Source"?

* A) The printer driver

* B) The structured table or spreadsheet (such as Excel, Access, or CSV) containing recipient records and merge fields (`<<Name>>`, `<<BadgeNo>>`, `<<District>>`)

* C) The cover page template

* D) The internet search engine

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Mail Merge combines a static template document with rows from an external tabular Data Source to generate individualized outputs.

**Q638.** Which key combination in Windows switches between open applications in reverse order?

* A) `Alt + Shift + Tab`

* B) `Ctrl + Alt + Tab`

* C) `Win + Shift + D`

* D) `Alt + Esc`

* **Answer:** A

* **Difficulty:** Normal

* **Explanation:** Adding `Shift` reverses the cycling direction of `Alt + Tab`.

**Q639.** What does **BIOS POST** stand for during computer startup?

* A) Power-On Self-Test

* B) Peripheral Output System Transfer

* C) Primary Operating Software Task

* D) Processor Optimization Speed Test

* **Answer:** A

* **Difficulty:** Normal

* **Explanation:** POST (Power-On Self-Test) verifies essential hardware (CPU, RAM, GPU, keyboard) before handing control over to the OS bootloader.

**Q640.** Which file compression format is natively built into Windows File Explorer and uses lossless DEFLATE compression?

* A) `.exe`

* B) `.zip`

* C) `.mp4`

* D) `.iso`

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** `.zip` archives bundle and losslessly compress multiple files and folders natively in Windows.

**Q641.** In MS Excel, what is the purpose of **Data Bars** in Conditional Formatting?

* A) Drawing border lines around printed pages

* B) Rendering a horizontal colored bar inside each cell whose length visually represents the cell's value relative to other cells in the range

* C) Locking formula bars from editing

* D) Plotting stock candlestick charts

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Data bars act as inline horizontal bar charts directly inside numeric cells for rapid visual comparison.

**Q642.** Which input device captures live video frames and is integrated into Safe City operator workstations for video conferencing and biometric verification?

* A) Webcam

* B) Plotter

* C) Speaker

* D) Barcode Reader

* **Answer:** A

* **Difficulty:** Normal

* **Explanation:** Webcams capture real-time digital video input.

**Q643.** What is **Phishing via SMS** (text messages) specifically called in cybersecurity terminology?

* A) Vishing

* B) Smishing

* C) Pharming

* D) Whaling

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Smishing = SMS Phishing; Vishing = Voice/Phone Phishing; Whaling = Phishing targeting high-profile executives.

**Q644.** In MS Word, what happens if you press `Ctrl + Enter`?

* A) Saves the document

* B) Inserts a manual Page Break, forcing subsequent text onto the top of the next page

* C) Closes Word immediately

* D) Inserts a footnote

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** `Ctrl + Enter` inserts a hard page break.

**Q645.** Which unit measures the clock speed (number of cycles per second) of a modern CPU?

* A) Megabytes (MB)

* B) Gigahertz (GHz)

* C) Megabits per second (Mbps)

* D) Dots per inch (DPI)

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** $1\text{ GHz} = 10^9$ clock cycles per second.

**Q646.** What is **Spam** in electronic communications?

* A) Encrypted government intelligence

* B) Unsolicited, bulk commercial or malicious electronic messages sent indiscriminately to large lists of recipients

* C) Automated system backup notifications

* D) High-priority emergency alerts

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Spam refers to unsolicited bulk emails/messages, often used as a vector for malware or phishing.

## Section C: English (Grammar, Vocabulary, Comprehension)

*Covers NTS Verbal Reasoning, Grammar Correction, Prepositions, Synonyms/Antonyms, Analogies, Idioms, Active/Passive, and Reading Comprehension.*

**Q647.** Choose the correct preposition: "The new facial recognition algorithm is capable \_____\_ identifying suspects even under low-light conditions."

* A) to

* B) of

* C) for

* D) with

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** The adjective "capable" always takes the preposition "of" followed by a gerund (`capable of identifying`).

**Q648.** Identify the grammatically correct sentence:

* A) The number of cybercrime complaints have risen sharply this year.

* B) The number of cybercrime complaints has risen sharply this year.

* C) A number of cybercrime complaints has risen sharply this year.

* D) The number of cybercrime complaints are rising sharply this year.

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** "The number of + plural noun" takes a singular verb ("has risen"), whereas "A number of + plural noun" takes a plural verb ("have risen").

**Q649.** Select the synonym most nearly similar in meaning to **DILIGENT**:

* A) Indolent

* B) Assiduous

* C) Negligent

* D) Perfidious

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** Both "diligent" and "assiduous" describe showing great care, effort, and perseverance in one's work.

**Q650.** Select the antonym most nearly opposite in meaning to **CONCISE**:

* A) Succinct

* B) Verbose

* C) Terse

* D) Pithy

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** "Concise" means brief and clearly expressed; "verbose" means using more words than necessary (wordy).

**Q651.** Complete the sentence: "If the patrol car \_____\_ equipped with GPS telemetry, the control room would have tracked its exact route."

* A) is

* B) were / had been (past unreal) — choose **had been**

* C) will be

* D) has been

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** The main clause uses "would have tracked" (Third Conditional), requiring the past perfect "had been" in the `if`-clause.

**Q652.** Choose the correct meaning of the idiom **"To burn the midnight oil"**:

* A) To waste valuable resources recklessly

* B) To work or study late into the night

* C) To destroy confidential files

* D) To start a fire accidentally

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** "Burning the midnight oil" means working diligently late at night.

**Q653.** Select the word that is spelled **correctly**:

* A) Occurence

* B) Occurrence

* C) Ocurrence

* D) Occurrance

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** **Occurrence** has double `c` and double `r` (`o-c-c-u-r-r-e-n-c-e`).

**Q654.** Identify the error in the sentence: "Hardly had the technician (A) / rebooted the router (B) / than (C) / the network traffic resumed normally. (D)"

* A) Part A

* B) Part B

* C) Part C

* D) Part D

* **Answer:** C

* **Difficulty:** Moderate

* **Explanation:** "Hardly" pairs with "when" (or "before"), never "than" ("Hardly had... when").

**Q655.** Choose the correct passive voice: "Who authorized this emergency lockdown?"

* A) By whom was this emergency lockdown authorized?

* B) By whom this emergency lockdown was authorized?

* C) Who was this emergency lockdown authorized?

* D) By who was this emergency lockdown authorized?

* **Answer:** A

* **Difficulty:** Moderate

* **Explanation:** Interrogative "Who" becomes "By whom" followed by auxiliary inversion (`was + subject + past participle`).

**Q656.** Select the synonym most nearly similar in meaning to **EQUIVOCAL**:

* A) Unambiguous

* B) Ambiguous

* C) Explicit

* D) Transparent

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** "Equivocal" means open to more than one interpretation; vague or ambiguous.

**Q657.** Select the antonym most nearly opposite in meaning to **AUDACIOUS**:

* A) Bold

* B) Timid

* C) Intrepid

* D) Valiant

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** "Audacious" means showing a willingness to take bold risks; "timid" means showing a lack of courage or confidence.

**Q658.** Complete the analogy: **FIREWALL : INTRUSION :: \_**\_ : \_**\_**

* A) Vaccine : Infection

* B) Engine : Gasoline

* C) Compass : North

* D) Telescope : Star

* **Answer:** A

* **Difficulty:** Normal

* **Explanation:** A firewall protects a system against intrusion; similarly, a vaccine protects an organism against infection.

**Q659.** Fill in the blank: "The witness gave a \_____\_ account of the robbery, recalling the exact license plate digits and vehicle color without hesitation."

* A) lucid

* B) convoluted

* C) nebulous

* D) dubious

* **Answer:** A

* **Difficulty:** Normal

* **Explanation:** "Lucid" means expressed clearly and easy to understand.

**Q660.** Choose the correct preposition: "All dispatch officers must abide \_____\_ the standard operating procedures issued by the authority."

* A) with

* B) by

* C) to

* D) on

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** "Abide by" is the fixed phrasal verb meaning to accept or act in accordance with a rule or decision.

**Q661.** Select the indirect speech: The commander said to the team, "Bravo! You have averted a major traffic gridlock."

* A) The commander exclaimed with applause that they had averted a major traffic gridlock.

* B) The commander asked if they averted a major traffic gridlock.

* C) The commander said bravo they averted a major traffic gridlock.

* D) The commander ordered them to avert a major traffic gridlock.

* **Answer:** A

* **Difficulty:** Moderate

* **Explanation:** Exclamations of praise ("Bravo!") convert into reported speech using "applauded" or "exclaimed with applause/praise that..." and shifting present perfect ("have averted") to past perfect ("had averted").

**Q662.** Select the synonym most nearly similar in meaning to **OBSOLETE**:

* A) Modern

* B) Antiquated / Outdated

* C) Cutting-edge

* D) Perennial

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** "Obsolete" means no longer produced or used; out of date.

**Q663.** Select the antonym most nearly opposite in meaning to **TRANSIENT**:

* A) Fleeting

* B) Permanent

* C) Momentary

* D) Brief

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** "Transient" means lasting only for a short time; "permanent" is its direct opposite.

**Q664.** Identify the one-word substitution for: **"Something that is certain to happen and cannot be avoided."**

* A) Inevitable

* B) Fallible

* C) Implausible

* D) Contingent

* **Answer:** A

* **Difficulty:** Normal

* **Explanation:** "Inevitable" means unavoidable or bound to occur.

**Q665.** Choose the grammatically correct sentence:

* A) Despite of heavy rain, the wireless relay tower remained operational.

* B) Despite heavy rain, the wireless relay tower remained operational.

* C) In spite heavy rain, the wireless relay tower remained operational.

* D) Although heavy rain, the wireless relay tower remained operational.

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** "Despite" never takes "of" ("Despite + noun phrase" or "In spite of + noun phrase").

**Q666.** Fill in the blank: "The forensic analyst scrutinized the metadata to \_____\_ whether the video clip had been altered."

* A) ascertain

* B) obfuscate

* C) fabricate

* D) squander

* **Answer:** A

* **Difficulty:** Normal

* **Explanation:** "Ascertain" means to find something out for certain; make sure of.

**Q667.** Select the synonym most nearly similar in meaning to **CANDOR**:

* A) Deceit

* B) Frankness

* C) Malice

* D) Hesitation

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** "Candor" means the quality of being open, honest, and sincere in expression ("frankness").

**Q668.** Select the antonym most nearly opposite in meaning to **PROSPERITY**:

* A) Affluence

* B) Adversity

* C) Opulence

* D) Abundance

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** "Prosperity" means wealth and good fortune; "adversity" means hardship, misfortune, or difficulty.

**Q669.** Choose the correct spelling:

* A) Conscientious

* B) Consciencious

* C) Consientious

* D) Conscientous

* **Answer:** A

* **Difficulty:** Difficult

* **Explanation:** **Conscientious** (`c-o-n-s-c-i-e-n-t-i-o-u-s`) is built from "conscience" + `-tious`.

**Q670.** Identify the part of speech of the bold word: "The patrol unit arrived **within** four minutes of the emergency broadcast."

* A) Adverb

* B) Preposition

* C) Conjunction

* D) Pronoun

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** "Within" governs the noun phrase "four minutes," functioning as a preposition of time.

**Q671.** Complete the sentence: "I prefer analyzing structured telemetry logs \_____\_ sifting through unindexed paper files."

* A) than

* B) to

* C) over

* D) from

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** In formal English, "prefer [gerund/noun] **to** [gerund/noun]" is the standard idiomatic structure.

**Q672.** What is the meaning of the Latin phrase **"Bona fide"**?

* A) In bad faith; fraudulent

* B) Genuine, authentic, and in good faith

* C) At first sight

* D) By the law itself

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** "Bona fide" literally means "in good faith," denoting genuine or legitimate status.

**Q673.** Choose the word that best completes the sentence: "Because the evidence was purely \_____\_, the prosecutor could not establish guilt beyond a reasonable doubt."

* A) irrefutable

* B) circumstantial

* C) conclusive

* D) tangible

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** "Circumstantial" evidence relies on inference rather than direct observation, fitting the inability to prove guilt beyond a reasonable doubt.

**Q674.** Select the synonym most nearly similar in meaning to **ZEALOUS**:

* A) Apathetic

* B) Fervent

* C) Indifferent

* D) Sluggish

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Both "zealous" and "fervent" mean having or showing great energy, passion, or enthusiasm in pursuit of a cause or objective.

**Q675.** Identify the error in the sentence: "The newly deployed sensors (A) / are much more accurate (B) / than (C) / the previous generation. (D)"

* A) Part A

* B) Part B

* C) Part C

* D) Part D (Illogical comparison: compares "sensors" to "generation" instead of "those of the previous generation")

* **Answer:** D

* **Difficulty:** Difficult

* **Explanation:** Faulty comparison: sensors must be compared with *the sensors of* the previous generation ("than those of the previous generation").

**Q676.** Choose the correct preposition: "The city's optical network is resilient \_____\_ single-point fiber cuts thanks to its redundant ring topology."

* A) at

* B) to / against (choose **to**)

* C) into

* D) by

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** "Resilient to" (or "resilient against") describes the ability to withstand or recover quickly from disruptions.

**Q677.** Complete the sentence: "Had I known the arterial highway was flooded, I \_____\_ an alternate route."

* A) will take

* B) would take

* C) would have taken

* D) had taken

* **Answer:** C

* **Difficulty:** Normal

* **Explanation:** Third conditional ("Had I known...") takes "would have + past participle" ("would have taken").

**Q678.** Select the antonym most nearly opposite in meaning to **FRUGAL**:

* A) Thrifty

* B) Extravagant

* C) Economical

* D) Prudent

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** "Frugal" means sparing or economical with money/resources; "extravagant" means lacking restraint in spending.

**Q679.** Choose the correct meaning of the idiom **"A blessing in disguise"**:

* A) A hidden curse

* B) An apparent misfortune or setback that eventually results in something good

* C) A secret agent

* D) An unexpected financial bonus

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** "A blessing in disguise" refers to an initially unfavorable event that yields unforeseen benefits.

**Q680.** Fill in the blank: "Ten kilometers \_____\_ a relatively short patrol sector for a motorized rapid-response unit."

* A) are

* B) is

* C) were

* D) have been

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Measurements of distance, time, weight, or money treated as a single unit take a singular verb ("is").

#### Reading Comprehension Passage (Q681 – Q688)

*Read the following passage carefully and answer the questions below:*

> As municipalities expand their digital surveillance footprints, cybersecurity becomes inseparable from physical public safety. An unpatched Internet of Things (IoT) street camera or an unencrypted wireless backhaul link does not merely risk video downtime; it can serve as an entry pivot for adversaries attempting to infiltrate core municipal networks. Consequently, modern Safe City architectures implement defense-in-depth strategies: segregating field camera traffic onto isolated Virtual Local Area Networks (VLANs), enforcing mutual TLS authentication via hardware Trusted Platform Modules (TPMs), and continuously monitoring packet flows through Security Operations Centers (SOCs). By treating every edge sensor as a critical cyber-physical asset, agencies safeguard both operational continuity and citizen privacy against evolving digital threats.

**Q681.** According to the passage, why is an unpatched street camera a serious security concern beyond simple video downtime?

* A) It consumes excessive electricity from the city grid

* B) It can serve as an entry point (pivot) for attackers trying to breach core municipal networks

* C) It interferes with commercial FM radio broadcasts

* D) It causes physical traffic accidents

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** The second sentence notes that an unpatched camera or unencrypted link "can serve as an entry pivot for adversaries attempting to infiltrate core municipal networks."

**Q682.** Which of the following is mentioned in the passage as part of a "defense-in-depth" strategy?

* A) Connecting all cameras directly to the public internet without firewalls

* B) Isolating field camera traffic onto separate Virtual Local Area Networks (VLANs)

* C) Storing passwords in plain text files

* D) Replacing fiber cables with unencrypted Wi-Fi

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** The passage explicitly cites "segregating field camera traffic onto isolated Virtual Local Area Networks (VLANs)" as a key control.

**Q683.** What hardware component is mentioned as supporting mutual TLS authentication on edge devices?

* A) Graphics Processing Units (GPUs)

* B) Trusted Platform Modules (TPMs)

* C) Solid-State Drives (SSDs)

* D) Uninterruptible Power Supplies (UPS)

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** The text states agencies enforce "mutual TLS authentication via hardware Trusted Platform Modules (TPMs)."

**Q684.** As used in the passage, the phrase **"cyber-physical asset"** implies that Safe City devices:

* A) Exist solely as virtual software in the cloud

* B) Combine networked digital computing/communication with direct real-world physical operations

* C) Are immune to software vulnerabilities

* D) Require no human maintenance

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** Cyber-physical systems bridge digital networks and physical infrastructure/safety operations.

**Q685.** What two overarching goals does securing edge sensors protect, according to the final sentence?

* A) Hardware resale value and advertising revenue

* B) Operational continuity and citizen privacy

* C) Satellite bandwidth and fuel efficiency

* D) Software licensing and tax collection

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** The closing sentence states agencies "safeguard both operational continuity and citizen privacy against evolving digital threats."

**Q686.** The word **"inseparable"** in the first sentence means:

* A) Completely unrelated

* B) Unable to be separated or treated independently

* C) Easily replaced

* D) Temporarily suspended

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** "Inseparable" means intrinsically linked so that one cannot be detached from the other.

**Q687.** Which organization/unit is cited in the passage as continuously monitoring network packet flows?

* A) Traffic Engineering Agency

* B) Security Operations Centers (SOCs)

* C) Municipal Water Board

* D) Civil Aviation Authority

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** The text mentions "continuously monitoring packet flows through Security Operations Centers (SOCs)."

**Q688.** What is the primary purpose of the passage?

* A) To argue against installing surveillance cameras in cities

* B) To explain why robust cybersecurity controls are essential for protecting modern Safe City infrastructure and public trust

* C) To compare different brands of CCTV lenses

* D) To describe the history of the internet

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** The passage explains the cyber risks facing networked Safe City sensors and outlines defense-in-depth measures to secure them.

## Section D: Artificial Intelligence

*Covers Knowledge Representation, Search, Machine Learning, Deep Learning, Computer Vision, NLP, and AI Evaluation.*

**Q689.** Which uninformed search algorithm explores as deeply as possible along each branch before backtracking, using $O(b \cdot m)$ linear memory where $b$ is the branching factor and $m$ is maximum depth?

* A) Breadth-First Search (BFS)

* B) Depth-First Search (DFS)

* C) Uniform-Cost Search

* D) Iterative Deepening $A^*$

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** DFS uses a LIFO stack (or recursion) storing only the current path and sibling nodes, requiring $O(bm)$ space compared to BFS's exponential $O(b^d)$ memory.

**Q690.** Which search algorithm combines the space efficiency of Depth-First Search ($O(bd)$) with the completeness and shortest-path optimality of Breadth-First Search (for unit step costs)?

* A) Hill Climbing

* B) Iterative Deepening Depth-First Search (IDDFS)

* C) Simulated Annealing

* D) Beam Search

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** IDDFS repeatedly runs depth-limited DFS with increasing depth limits ($0, 1, 2, \dots, d$), achieving BFS completeness/optimality with linear memory.

**Q691.** What is the main weakness of simple **Hill Climbing** local search algorithms?

* A) Exponential memory consumption

* B) Getting trapped in local maxima, plateaus, or ridges where no immediate neighbor improves the objective function

* C) Guaranteeing global optimality too slowly

* D) Inability to evaluate heuristic functions

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Because pure Hill Climbing only moves uphill greedily, it stalls at local optima or flat plateaus unless enhanced with random restarts or Simulated Annealing.

**Q692.** In **Simulated Annealing**, what role does the "Temperature" parameter $T$ play during optimization?

* A) It measures GPU core heat

* B) High initial $T$ allows the algorithm to occasionally accept worse moves to escape local optima, gradually cooling $T \rightarrow 0$ so it converges greedily to a global optimum

* C) It fixes the learning rate at $1.0$

* D) It deletes suboptimal features from the dataset

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** Inspired by metallurgical annealing, worse moves are accepted with probability $e^{-\Delta E / T}$, which shrinks as $T$ cools down.

**Q693.** In Supervised Machine Learning, what is the mathematical difference between **Classification** and **Regression**?

* A) Classification predicts continuous real-valued quantities; Regression predicts discrete categorical class labels

* B) Classification predicts discrete categorical class labels; Regression predicts continuous numerical quantities

* C) Classification is unsupervised; Regression is supervised

* D) Classification uses neural networks; Regression uses only SQL

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Classification outputs discrete categories (e.g., `Vehicle`, `Pedestrian`, `Cyclist`), while regression outputs continuous numbers (e.g., predicted traffic speed in $\text{km/h}$).

**Q694.** Why is **Logistic Regression** a classification algorithm despite having "Regression" in its name?

* A) It predicts continuous house prices

* B) It passes a linear combination of inputs through the **Logistic (Sigmoid)** function $\sigma(z) = \frac{1}{1 + e^{-z}}$ to output class probabilities in $(0, 1)$

* C) It uses K-Means centroids internally

* D) It only works on time-series forecasting

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Logistic regression models the log-odds of binary class membership via the sigmoid activation function.

**Q695.** What is **Cross-Entropy Loss (Log Loss)** used for in training neural network classifiers?

* A) Measuring the Euclidean distance between bounding box centers

* B) Measuring the dissimilarity between the true target probability distribution and the predicted class probability distribution

* C) Computing the number of hidden layers

* D) Pruning inactive neurons

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Cross-entropy heavily penalizes confident wrong probability predictions, providing smooth gradients for gradient-based optimization.

**Q696.** In Convolutional Neural Networks (CNNs), what does **Batch Normalization** accomplish?

* A) Compresses training images to 1-bit monochrome

* B) Normalizes layer inputs across each mini-batch to zero mean and unit variance (with learned scale/shift parameters), stabilizing and accelerating training

* C) Reduces the dataset size by 50%

* D) Replaces convolutional kernels with fully connected layers

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** BatchNorm mitigates internal covariate shift, permits higher learning rates, and acts as a mild regularizer.

**Q697.** What is **Non-Maximum Suppression (NMS)** in object detection pipelines (such as YOLO or Faster R-CNN)?

* A) Deleting all detected objects with confidence above 90%

* B) A post-processing algorithm that eliminates redundant, overlapping bounding boxes around the same object by retaining only the highest-confidence box and suppressing neighbors exceeding an IoU threshold

* C) Upsampling low-resolution CCTV frames

* D) Converting RGB images to grayscale

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** Object detectors routinely generate multiple overlapping candidate boxes per object; NMS prunes duplicates cleanly using confidence scores and IoU overlap.

**Q698.** In Natural Language Processing, what are **Word Embeddings** (such as Word2Vec or GloVe)?

* A) Sparse one-hot vectors of size 100,000 filled mostly with zeros

* B) Dense, low-dimensional continuous vector representations where semantically similar words occupy nearby points in vector space

* C) Alphabetical indexes at the back of textbooks

* D) Audio waveform recordings of spoken words

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Dense word embeddings capture semantic and syntactic relationships geometrically (e.g., $\vec{\text{king}} - \vec{\text{man}} + \vec{\text{woman}} \approx \vec{\text{queen}}$).

**Q699.** What is **Positional Encoding** in Transformer models, and why is it necessary?

* A) Compressing model weights onto disk

* B) Injecting sequence order information into token embeddings because self-attention processes all tokens simultaneously in parallel without inherent recurrence or convolution

* C) Translating GPS coordinates into text

* D) Sorting output tokens alphabetically

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** Since pure self-attention is permutation-equivariant, sinusoidal or learned positional encodings (like RoPE) inform the Transformer of token order.

**Q700.** In Large Language Models, what does **Fine-Tuning** (or **LoRA — Low-Rank Adaptation**) do?

* A) Deletes the pre-trained weights completely

* B) Adapts a general-purpose pre-trained foundation model to a specialized domain or instruction-following task by updating weights (or compact low-rank adapter matrices) on domain-specific examples

* C) Increases the screen brightness of the operator monitor

* D) Converts PDF files into Word documents

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** LoRA freezes pre-trained weights and injects small trainable low-rank decomposition matrices, drastically lowering GPU memory requirements for domain adaptation.

**Q701.** In Bayesian Networks (Probabilistic Graphical Models), what is a **Directed Acyclic Graph (DAG)** used to represent?

* A) Infinite feedback loops in control circuits

* B) Random variables as nodes and conditional probabilistic dependencies as directed edges without cycles

* C) Sorting algorithms

* D) Relational database primary keys

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Bayesian networks encode joint probability distributions compactly using conditional independence assumptions over a DAG.

**Q702.** Which hyperparameter controls the step size taken along the negative gradient direction during **Gradient Descent** optimization?

* A) Batch Size

* B) Learning Rate ($\eta$ or $\alpha$)

* C) Dropout Rate

* D) Number of Epochs

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** $\theta_{t+1} = \theta_t - \eta \nabla_\theta J(\theta_t)$; too large a learning rate causes divergence, while too small a rate causes sluggish convergence.

**Q703.** What is **Early Stopping** during neural network training?

* A) Terminating training after the very first batch

* B) Monitoring validation loss during training and halting training once validation performance stops improving (before overfitting degrades generalization)

* C) Turning off the computer abruptly

* D) Removing hidden layers mid-training

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Early stopping prevents overfitting by checkpointing the model weights at the point of lowest validation error.

**Q704.** In Computer Vision for Safe City traffic analytics, what is **Optical Flow**?

* A) Measuring light attenuation inside fiber-optic cables

* B) Estimating the apparent 2D motion field of pixels/objects between consecutive video frames to track vehicle trajectories and speeds

* C) Filtering dust from camera lenses

* D) Compressing JPEG thumbnails

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** Optical flow tracks pixel brightness patterns across sequential frames to estimate velocity vectors and detect wrong-way driving or crowd movement.

**Q705.** Which AI evaluation scenario measures a model's ability to classify classes it has **never** seen during training by leveraging semantic text descriptions or attribute embeddings?

* A) Supervised Overfitting

* B) Zero-Shot Learning (ZSL)

* C) K-Means Clustering

* D) Linear Interpolation

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** Zero-shot models (like CLIP) align visual and textual embedding spaces so unseen categories can be recognized from natural language prompts.

**Q706.** In Multi-Agent Systems and Game Theory, what is a **Nash Equilibrium**?

* A) A state where every player receives zero payoff

* B) A strategic profile where no player can unilaterally improve their own payoff by changing only their own strategy while other players keep theirs unchanged

* C) A cooperative agreement enforced by a central referee

* D) A depth-first search cutoff

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** At a Nash Equilibrium, each player's strategy is a best response to the strategies chosen by all other players.

**Q707.** What is **Data Augmentation** in Computer Vision training?

* A) Deleting blurry images from disk

* B) Artificially expanding training dataset diversity by applying label-preserving transformations (random flips, crops, rotations, brightness/contrast shifts) to existing images

* C) Buying additional hard drives

* D) Converting video into text logs

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Data augmentation improves model invariance to lighting, camera angle, and scale variations without requiring extra manual labeling.

**Q708.** Which metric is standardly used to evaluate the quality of machine-translated text against human reference translations by comparing $n$-gram overlap?

* A) IoU

* B) BLEU Score

* C) Gini Impurity

* D) Silhouette Score

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** BLEU (Bilingual Evaluation Understudy) measures modified $n$-gram precision with a brevity penalty against reference translations.

**Q709.** In **Fuzzy Logic** systems (used in adaptive traffic signal control), how do truth values differ from classical Boolean logic?

* A) Fuzzy logic only allows `0` or `1`

* B) Fuzzy logic allows continuous degrees of membership in the real interval $[0, 1]$ (e.g., "traffic density is 0.75 High") to handle imprecision and linguistic rules

* C) Fuzzy logic ignores sensor inputs

* D) Fuzzy logic requires quantum processors

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Lotfi Zadeh's fuzzy set theory models partial truth and smooth transitions across linguistic variables (`Low`, `Medium`, `High`).

## Section E: Data Sciences

*Covers Statistical Inference, Hypothesis Testing, Clustering Validation, Time Series, Feature Selection, Data Pipelines, and Visualization.*

**Q710.** Which statistical metric measures the dispersion of data points around the mean in the **same units** as the original variable?

* A) Variance ($\sigma^2$)

* B) Standard Deviation ($\sigma$)

* C) Skewness

* D) Kurtosis

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Standard deviation $\sigma = \sqrt{\text{Variance}}$ restores the original measurement units (e.g., seconds or kilometers).

**Q711.** What does **Kurtosis** describe about the shape of a probability distribution?

* A) Left-to-right asymmetry

* B) The "tailedness" and propensity for extreme outliers relative to a normal distribution

* C) The arithmetic median

* D) The sample size $n$

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** High kurtosis (leptokurtic) indicates heavy tails with more frequent extreme outliers than a Gaussian distribution.

**Q712.** In clustering validation, what does the **Silhouette Score** ($s \in [-1, +1]$) measure?

* A) Execution speed in milliseconds

* B) How similar an object is to its own cluster (cohesion) compared to other clusters (separation), where values near $+1$ indicate well-separated clusters

* C) The number of missing values in a column

* D) Linear regression slope

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** $s(i) = \frac{b(i) - a(i)}{\max(a(i), b(i))}$ evaluates cluster quality without requiring ground-truth labels.

**Q713.** Which heuristic visual method plots the Within-Cluster Sum of Squares (WCSS / Inertia) against increasing values of $K$ to help select the optimal number of clusters in K-Means?

* A) ROC Curve

* B) Elbow Method

* C) Q-Q Plot

* D) Confusion Matrix

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** The "elbow" inflection point indicates where adding more clusters yields diminishing reductions in inertia.

**Q714.** What is the purpose of a **Q-Q (Quantile-Quantile) Plot** in exploratory data analysis?

* A) Counting SQL queries per second

* B) Visually assessing whether a dataset follows a theoretical probability distribution (such as a Normal distribution) by plotting sample quantiles against theoretical quantiles

* C) Comparing two pie charts

* D) Visualizing geographic maps

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** If sample points lie closely along the $45^\circ$ reference diagonal on a Q-Q plot, the data matches the target distribution.

**Q715.** Which missing-data mechanism occurs when the probability that a value is missing depends **neither** on observed data **nor** on the missing values themselves (completely random sensor glitch)?

* A) MNAR (Missing Not At Random)

* B) MAR (Missing At Random)

* C) MCAR (Missing Completely At Random)

* D) Censored Truncation

* **Answer:** C

* **Difficulty:** Moderate

* **Explanation:** Under MCAR, missingness is independent of all variables, so complete-case analysis remains unbiased (though with reduced sample size).

**Q716.** Why is **Median Imputation** generally preferred over **Mean Imputation** when filling missing values in a skewed numerical feature (such as emergency response times with rare extreme delays)?

* A) Median is always equal to zero

* B) The median is robust against extreme outliers, whereas the mean is pulled heavily toward the skewed tail

* C) Mean imputation works only on text columns

* D) Median imputation creates new columns automatically

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Because the 50th percentile ignores tail magnitudes, median imputation preserves central tendency cleanly in skewed distributions.

**Q717.** In Feature Selection, what is the difference between **Filter Methods** and **Wrapper Methods**?

* A) Filter methods evaluate feature relevance using fast statistical metrics (e.g., Pearson correlation, Mutual Information, Chi-Square) independent of any ML model; Wrapper methods evaluate feature subsets by repeatedly training and scoring an actual predictive model (e.g., Recursive Feature Elimination)

* B) Filter methods are slower than Wrapper methods

* C) Wrapper methods ignore model accuracy

* D) Filter methods only work on images

* **Answer:** A

* **Difficulty:** Moderate

* **Explanation:** Filter methods are computationally fast and model-agnostic, while Wrapper methods capture feature interactions with a specific estimator at higher computational cost.

**Q718.** What does **Variance Inflation Factor (VIF)** diagnose in regression modeling?

* A) Target class imbalance

* B) The severity of multicollinearity among independent predictor variables (typically $\text{VIF} > 5$ or $10$ signals problematic collinearity)

* C) Hardware memory leaks

* D) Residual autocorrelation

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** $\text{VIF}_j = \frac{1}{1 - R_j^2}$ quantifies how much the variance of regression coefficient $\hat{\beta}_j$ is inflated due to linear dependence on other predictors.

**Q719.** In time-series analysis, what does **Seasonality** refer to?

* A) Long-term multi-year upward or downward drift

* B) Regular, predictable periodic fluctuations that repeat over fixed calendar intervals (such as hourly rush-hour traffic peaks or weekly weekend patterns)

* C) Unpredictable white noise shocks

* D) Sudden permanent structural breaks

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Seasonality captures recurring cycles of fixed, known periodicity (daily, weekly, monthly, annual).

**Q720.** Which exponential smoothing or forecasting decomposition model splits a time series into **Trend ($T_t$)**, **Seasonality ($S_t$)**, and **Residual/Irregular ($R_t$)** components?

* A) K-Nearest Neighbors

* B) STL (Seasonal-Trend decomposition using Loess) / Classical Decomposition

* C) Naive Bayes

* D) Apriori Association Rules

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Additive ($Y_t = T_t + S_t + R_t$) or multiplicative ($Y_t = T_t \times S_t \times R_t$) decomposition isolates underlying trend and seasonal cycles from noise.

**Q721.** In Association Rule Mining (Market Basket Analysis), what does the **Lift** metric of a rule $A \rightarrow B$ indicate when $\text{Lift}(A \rightarrow B) > 1$?

* A) Items $A$ and $B$ never appear together

* B) Items $A$ and $B$ occur together more frequently than expected if they were statistically independent (positive association)

* C) Item $A$ causes item $B$ to be deleted

* D) The dataset has zero transactions

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** $\text{Lift}(A \rightarrow B) = \frac{P(A \cap B)}{P(A) P(B)}$; values $> 1$ indicate positive co-occurrence beyond random chance.

**Q722.** In Data Engineering, what is **Change Data Capture (CDC)**?

* A) Capturing screenshots of user monitors

* B) A design pattern that tracks and streams incremental row-level inserts, updates, and deletes from an operational OLTP database to downstream warehouses or Kafka topics in near real-time

* C) Compressing historical backups once a decade

* D) Encrypting database passwords

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** Log-based CDC (e.g., Debezium) reads database transaction logs to propagate real-time data mutations without heavy polling queries.

**Q723.** Which SQL/OLAP operation aggregates data upward along a dimensional hierarchy (for example, summarizing incident counts from `Beat` $\rightarrow$ `Police Station` $\rightarrow$ `District` $\rightarrow$ `Province`)?

* A) Drill-Down

* B) Roll-Up

* C) Slice

* D) Pivot

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Roll-Up climbs up a concept hierarchy to coarser granularity, whereas Drill-Down navigates from summary data down to finer detail.

**Q724.** What is **Simpson's Paradox** in statistical data analysis?

* A) When a larger sample produces wider confidence intervals

* B) A phenomenon in which a trend or association appears within several individual subgroups of data but disappears or reverses direction when those subgroups are aggregated together

* C) When the mean equals the mode

* D) When two variables have zero variance

* **Answer:** B

* **Difficulty:** Difficult

* **Explanation:** Simpson's Paradox arises from confounding variables and unequal subgroup sizes, underscoring the need for stratified domain analysis.

**Q725.** In Bayesian statistics, what is a **Prior Distribution**?

* A) The final accuracy score on the test set

* B) The probability distribution expressing one's initial belief or domain knowledge about a parameter before observing new evidence

* C) The noise floor of a sensor

* D) The uniform random seed in Python

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Bayes' rule combines the prior distribution with the data likelihood to yield the updated posterior distribution.

**Q726.** Which distance metric measures the angle (orientation similarity) between two non-zero vectors rather than their Euclidean magnitude, making it standard for comparing high-dimensional text TF-IDF or embedding vectors?

* A) Manhattan Distance ($L_1$)

* B) Cosine Similarity

* C) Hamming Distance

* D) Chebyshev Distance

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** $\cos(\theta) = \frac{\mathbf{A} \cdot \mathbf{B}}{\|\mathbf{A}\| \|\mathbf{B}\|}$ measures directional alignment independent of document length/vector norm.

**Q727.** What is **Stratified K-Fold Cross-Validation**, and when is it essential?

* A) Shuffling rows completely randomly without checking class labels

* B) Ensuring that every fold preserves the exact same percentage of samples of each target class as the complete dataset—essential for imbalanced classification datasets

* C) Using only 1 fold for training

* D) Grouping columns alphabetically

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Stratified K-Fold prevents folds from accidentally omitting rare minority classes in skewed datasets.

**Q728.** In data visualization, why should **3D Pie Charts** generally be avoided in analytical dashboards and executive briefings?

* A) They cannot be exported to PDF

* B) Perspective tilt distorts slice angles and surface areas visually, misleading human perception of relative proportions

* C) They require GPU acceleration

* D) They only support two categories

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** 3D perspective foreshortens rear slices and exaggerates foreground slices; clean horizontal bar charts or 2D dot plots communicate proportions far more accurately.

**Q729.** What is **Schema-on-Read** versus **Schema-on-Write**?

* A) Schema-on-Write validates and enforces rigid table structure during data ingestion (traditional RDBMS/Data Warehouse); Schema-on-Read stores raw flexible data first and applies structure dynamically when queried (Data Lake)

* B) Both terms mean deleting database schemas

* C) Schema-on-Read works only on printed paper

* D) Schema-on-Write requires no data types

* **Answer:** A

* **Difficulty:** Normal

* **Explanation:** Schema-on-Write ensures clean, structured ingestion upfront, whereas Schema-on-Read provides agility for raw semi-structured/unstructured logs and media.

**Q730.** Which non-parametric statistical test is the distribution-free alternative to the two-sample independent Student's $t$-test when data is heavily skewed or ordinal?

* A) Pearson Correlation Test

* B) Mann-Whitney $U$ Test (Wilcoxon Rank-Sum Test)

* C) One-Way ANOVA

* D) Durbin-Watson Test

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** The Mann-Whitney $U$ test compares rank distributions between two independent groups without assuming normality.

## Section F: General Knowledge (Pakistan Affairs & Current Affairs)

*Covers Pakistan Studies, Geography, Constitutional Law, National Security & Policing, Science/Tech in Pakistan, and Global Affairs.*

**Q731.** Who was the first Prime Minister of Pakistan, serving from August 1947 until his assassination in October 1951?

* A) Khawaja Nazimuddin

* B) Nawabzada Liaquat Ali Khan

* C) Muhammad Ali Bogra

* D) Hussain Shaheed Suhrawardy

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Liaquat Ali Khan served as Pakistan's first Prime Minister and was assassinated at Company Bagh (now Liaquat Bagh), Rawalpindi, on October 16, 1951.

**Q732.** Which constitutional body in Pakistan resolves disputes over financial resource distribution between the Federal Government and the four Provinces?

* A) Election Commission of Pakistan (ECP)

* B) National Finance Commission (NFC)

* C) Council of Islamic Ideology (CII)

* D) Federal Public Service Commission (FPSC)

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Constituted under Article 160 of the 1973 Constitution, the NFC formulates the NFC Award distributing divisible-pool taxes vertically and horizontally.

**Q733.** Under which article of the 1973 Constitution of Pakistan is the **Council of Common Interests (CCI)** established to resolve inter-provincial and federal-provincial policy matters?

* A) Article 153

* B) Article 184

* C) Article 243

* D) Article 58

* **Answer:** A

* **Difficulty:** Moderate

* **Explanation:** Article 153 establishes the Council of Common Interests (CCI), chaired by the Prime Minister with all four Chief Ministers and three federal ministers.

**Q734.** Which desert in Punjab lies between the Indus River and the Jhelum/Chenab rivers (Sindh Sagar Doab)?

* A) Cholistan Desert

* B) Thal Desert

* C) Thar Desert

* D) Kharan Desert

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** The Thal Desert spans Bhakkar, Khushab, Mianwali, Layyah, and Muzaffargarh districts in the Sindh Sagar Doab.

**Q735.** What is the name of the region between the **Ravi** and **Chenab** rivers in Punjab?

* A) Bari Doab

* B) Rechna Doab

* C) Chaj Doab

* D) Sindh Sagar Doab

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Rechna Doab (**R**avi + **Ch**enab); Chaj Doab (**Ch**enab + **J**helum); Bari Doab (**B**eas + **R**avi).

**Q736.** Which city in Punjab is famously known as the "City of Saints" (*Madinat-ul-Auliya*) and hosts one of the major regional Safe City command centers?

* A) Sialkot

* B) Multan

* C) Gujranwala

* D) Sargodha

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Multan is historically known as the City of Saints and is a major Safe City hub in South Punjab.

**Q737.** Which Pakistani federal agency is mandated to investigate cybercrimes, human trafficking, corporate fraud, and immigration offenses nationwide?

* A) NAB

* B) FIA (Federal Investigation Agency)

* C) PEMRA

* D) NEPRA

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** The FIA (and its specialized Cyber Crime Wing / NCCIA) enforces federal laws including PECA 2016.

**Q738.** In which year was the **1973 Constitution of Pakistan** enforced?

* A) March 23, 1973

* B) August 14, 1973

* C) April 10, 1973

* D) July 5, 1977

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Passed by the National Assembly on April 10, 1973, and authenticated on April 12, the Constitution came into force on August 14, 1973.

**Q739.** Which plateau in northern Punjab encompasses Rawalpindi, Attock, Chakwal, and Jhelum districts and is bordered by the Salt Range to the south?

* A) Balochistan Plateau

* B) Pothohar Plateau

* C) Deccan Plateau

* D) Pamir Plateau

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** The Pothohar Plateau lies between the Indus and Jhelum rivers, bounded on the north by the Margalla/Kala Chitta hills and on the south by the Salt Range.

**Q740.** Which Pakistani national space agency launched Pakistan's first satellite **Badr-1** in July 1990?

* A) PAEC

* B) SUPARCO (Space and Upper Atmosphere Research Commission)

* C) NESCOM

* D) PCSIR

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Founded in 1961 (with Dr. Abdus Salam as founding director), SUPARCO is Pakistan's national space agency.

**Q741.** Which mountain range separates Pakistan from Afghanistan in the northwest and contains the famous Khyber Pass?

* A) Karakoram Range

* B) Hindu Kush / Safed Koh (Spin Ghar)

* C) Kirthar Range

* D) Sulaiman Range

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** The Hindu Kush and Safed Koh (Spin Ghar) ranges form the rugged northwestern frontier between Pakistan and Afghanistan.

**Q742.** What is the total length of Pakistan's coastline along the Arabian Sea (spanning Sindh and Balochistan)?

* A) Approximately $450\text{ km}$

* B) Approximately $1,046\text{ km}$ (approx. $990\text{–}1,058\text{ km}$)

* C) Approximately $2,200\text{ km}$

* D) Approximately $3,100\text{ km}$

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** Pakistan's coastline stretches roughly $1,046\text{ km}$ ($650\text{ miles}$) from Sir Creek in Sindh to Jiwani near the Iranian border in Balochistan.

**Q743.** Which international strait located between Oman and Iran is the world's most critical oil transit chokepoint, lying just west of Pakistan's Gwadar coast?

* A) Strait of Malacca

* B) Strait of Hormuz

* C) Bab-el-Mandeb

* D) Bosphorus Strait

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Roughly one-fifth of global petroleum liquids pass through the Strait of Hormuz connecting the Persian Gulf to the Gulf of Oman and Arabian Sea.

**Q744.** Which specialized UN agency headquartered in Geneva, Switzerland, sets global standards for telecommunications, radio spectrum allocation, and satellite orbital slots?

* A) UNESCO

* B) ITU (International Telecommunication Union)

* C) WHO

* D) ILO

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** The ITU (founded in 1865, headquartered in Geneva) coordinates global radio-frequency spectrum, satellite orbits, and international telecom standards.

**Q745.** Who was the author of Pakistan's national anthem lyrics, and in what language are the lyrics primarily composed?

* A) Allama Iqbal; Urdu

* B) Hafeez Jalandhari; Persianized Urdu (predominantly Persian vocabulary with Urdu grammatical particles)

* C) Faiz Ahmed Faiz; Punjabi

* D) Josh Malihabadi; Arabic

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Hafeez Jalandhari wrote the lyrics in highly Persianized Urdu (only one word, *"ka"*, is exclusively Urdu).

**Q746.** Which historic fort in Lahore, inscribed as a UNESCO World Heritage Site alongside Shalimar Gardens, houses the famous *Sheesh Mahal* (Palace of Mirrors)?

* A) Rohtas Fort

* B) Lahore Fort (Shahi Qila)

* C) Derawar Fort

* D) Ranikot Fort

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Built and expanded by Mughal emperors Akbar, Jahangir, and Shah Jahan, Lahore Fort contains the iconic Sheesh Mahal.

**Q747.** What does **NADRA's e-Sahulat / Verisys** integration allow law enforcement and Safe City operators to perform in real time?

* A) Issue international passports at traffic signals

* B) Verify citizen identity credentials and CNIC records instantaneously during field checks and emergency dispatch verification

* C) Collect provincial agricultural tax

* D) Monitor weather satellites

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Verisys APIs enable real-time biometric and CNIC verification for police and authorized institutions.

**Q748.** Which lake in Sindh is the largest natural freshwater lake in Pakistan?

* A) Saif-ul-Muluk Lake

* B) Manchar Lake

* C) Hanna Lake

* D) Attabad Lake

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Manchar Lake, located west of the Indus River in Jamshoro/Dadu districts of Sindh, is Pakistan's largest natural freshwater lake.

**Q749.** Which Pakistani constitutional amendment merged the Federally Administered Tribal Areas (FATA) into Khyber Pakhtunkhwa province in May 2018?

* A) 18th Amendment

* B) 21st Amendment

* C) 25th Amendment

* D) 26th Amendment

* **Answer:** C

* **Difficulty:** Normal

* **Explanation:** The 25th Constitutional Amendment (May 2018) integrated FATA into Khyber Pakhtunkhwa, extending regular constitutional, judicial, and policing jurisdiction.

**Q750.** Which global cybersecurity and law enforcement organization, headquartered in Lyon, France, facilitates international police cooperation and issues Red Notices?

* A) Europol

* B) INTERPOL (International Criminal Police Organization)

* C) NATO

* D) UNODC

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** INTERPOL (headquartered in Lyon, France; Pakistan's NCB is hosted at FIA Headquarters, Islamabad) connects 196 member countries for cross-border policing cooperation.

*End of Set 3 (MCQs 501–750). Ready for Set 4 (MCQs 751–1000) upon your prompt.*