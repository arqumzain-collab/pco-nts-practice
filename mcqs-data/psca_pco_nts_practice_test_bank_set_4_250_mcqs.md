# Punjab Safe Cities Authority (PSCA) — Police Communication Officer (PCO)

## NTS Practice Test Bank — Set 4 of 5 (MCQs 751–1,000)

**Exam Alignment:** PSCA PCO Syllabus, NTS Analytical/Subject Pattern, HEC 16-Year Computing & Telecom Outlines (BCS, BBIT, BS Telecom, MCS, MSc IT, MBA-IT), and MS Office Suite.

**Difficulty Progression:** Normal (40%) $\rightarrow$ Moderate (40%) $\rightarrow$ Difficult/Scenario-Based (20%).

**Formatting Standard:** Structured Markdown for direct JSON/Web-App parser ingestion (Zero overlap with Sets 1–3).

### Distribution Matrix (Set 4: 250 Questions)

| Section | Core Area | Official Weightage | Normalized Share | Questions in Set 4 | 
| ----- | ----- | ----- | ----- | ----- | 
| **Section A** | Information Technology & Telecom (HEC Core) | 40% | 33.3% | Q751 – Q834 (84 MCQs) | 
| **Section B** | Basic Computer Knowledge & MS Office | 30% | 25.0% | Q835 – Q896 (62 MCQs) | 
| **Section C** | English (Grammar, Vocabulary, Comprehension) | 20% | 16.7% | Q897 – Q938 (42 MCQs) | 
| **Section D** | Artificial Intelligence | 10% | 8.3% | Q939 – Q959 (21 MCQs) | 
| **Section E** | Data Sciences | 10% | 8.3% | Q960 – Q980 (21 MCQs) | 
| **Section F** | General Knowledge (Pakistan & Current Affairs) | 10% | 8.3% | Q981 – Q1000 (20 MCQs) | 

## Section A: Information Technology & Telecom (HEC 16-Year Core)

*Covers Cellular & Optical Telecommunications, Enterprise Networking, Operating Systems, Databases, Data Structures, Software Engineering, Computer Architecture, and Cybersecurity.*

**Q751.** In 5G New Radio (NR) network architecture, which core network design paradigm replaces legacy point-to-point interfaces with cloud-native microservices communicating over HTTP/2 RESTful APIs?

* A) Circuit-Switched Core (CS Core)

* B) Service-Based Architecture (SBA)

* C) Asynchronous Transfer Mode (ATM) Core

* D) Frame Relay Mesh

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** The 5G Core (5GC) utilizes a Service-Based Architecture (SBA) where network functions (AMF, SMF, UPF, AUSF) expose standardized HTTP/2 REST APIs.

**Q752.** Which 5G use-case category is specifically engineered for mission-critical public safety, remote emergency dispatch, and autonomous vehicles requiring sub-millisecond latency and $99.999\%$ reliability?

* A) eMBB (Enhanced Mobile Broadband)

* B) URLLC (Ultra-Reliable Low-Latency Communication)

* C) mMTC (Massive Machine-Type Communications)

* D) Narrowband IoT (NB-IoT)

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** ITU IMT-2020 divides 5G into eMBB (high throughput), mMTC (massive IoT density), and URLLC (mission-critical ultra-low latency and high reliability).

**Q753.** In cellular radio network planning, what does **Frequency Reuse** achieve?

* A) Eliminating all base station antennas

* B) Increasing total network subscriber capacity across a metropolitan area by assigning identical frequency channels to geographically separated non-adjacent cells

* C) Boosting transmitter power to $10\text{ kW}$

* D) Converting analog voice into Morse code

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Cellular frequency reuse repeats spectrum channels across distant cells separated by a reuse distance $D$ sufficient to keep co-channel interference below acceptable thresholds.

**Q754.** What is **Massive MIMO** in modern 4G-Advanced and 5G base stations?

* A) Installing a single giant omnidirectional whip antenna

* B) Equipping base stations with large two-dimensional arrays of dozens or hundreds of antenna elements to perform 3D beamforming and spatial multiplexing (MU-MIMO)

* C) Transmitting over underwater copper cables

* D) Using frequency modulation on AM bands

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Massive MIMO focuses narrow RF energy beams directly toward individual users (beamforming) and serves multiple users simultaneously on the same time-frequency resource.

**Q755.** In optical fiber communications, what is the **Numerical Aperture (NA)** of an optical fiber?

* A) The physical length of the fiber spool in kilometers

* B) A dimensionless measure of the light-gathering ability of the fiber, defined by the maximum acceptance angle $\sin(\theta_{\max}) = \sqrt{n_{\text{core}}^2 - n_{\text{cladding}}^2}$

* C) The laser wavelength in nanometers

* D) The attenuation loss per fusion splice

* **Answer:** B

* **Difficulty:** Difficult

* **Explanation:** Numerical Aperture depends on the refractive indices of the core ($n_1$) and cladding ($n_2$) and determines the cone of light rays undergoing total internal reflection.

**Q756.** Which multiplexing technology combines multiple optical carrier wavelengths (colors of laser light) onto a single strand of single-mode optical fiber to multiply capacity into terabits per second?

* A) TDM

* B) DWDM (Dense Wavelength Division Multiplexing)

* C) CDMA

* D) CSMA/CA

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** DWDM packs dozens of tightly spaced optical wavelengths (typically $50\text{ GHz}$ or $100\text{ GHz}$ channel spacing in the C-band) onto a single fiber core.

**Q757.** In IPv4 subnetting, two routers are connected via a point-to-point WAN serial/fiber link. Which subnet mask wastes **zero** usable IP addresses according to RFC 3021?

* A) `255.255.255.252` (`/30`)

* B) `255.255.255.254` (`/31`)

* C) `255.255.255.248` (`/29`)

* D) `255.255.255.0` (`/24`)

* **Answer:** B

* **Difficulty:** Difficult

* **Explanation:** RFC 3021 allows `/31` prefixes on point-to-point links without network/broadcast overhead, providing exactly 2 usable host addresses (`0` and `1`).

**Q758.** Which protocol allows multiple physical Ethernet switch ports between two switches to be bundled into a single logical high-bandwidth link with automatic load balancing and failover?

* A) STP (Spanning Tree Protocol)

* B) LACP (Link Aggregation Control Protocol — IEEE 802.3ad / 802.1AX)

* C) VTP (VLAN Trunking Protocol)

* D) LLDP

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** LACP dynamically negotiates EtherChannel / link aggregation bundles across parallel physical links for higher aggregate throughput and link-level redundancy.

**Q759.** On a Cisco or enterprise Layer 2 switch running Spanning Tree Protocol, what does **BPDU Guard** do when enabled on an access port configured with `PortFast`?

* A) Accelerates DHCP IP assignment

* B) Immediately shuts down (`err-disable`) the port if a BPDU frame is received, preventing rogue switches from altering the STP topology

* C) Encrypts all VLAN tags

* D) Converts the access port into a trunk port

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** Access ports connected to PCs or cameras should never emit Spanning Tree BPDUs; BPDU Guard protects network stability by disabling any edge port receiving a BPDU.

**Q760.** In TCP flow control, what is the purpose of the **Receive Window (`rwnd`)** advertised in the TCP header?

* A) To limit the number of routers a packet can traverse

* B) To inform the sender how many bytes of free buffer space the receiver currently has available, preventing buffer overflow at the receiver

* C) To measure round-trip propagation delay

* D) To negotiate TLS cipher suites

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Flow control ensures a fast sender does not overwhelm a slow receiver's socket receive buffer (`Effective Window = min(cwnd, rwnd)`).

**Q761.** Which transport layer protocol is connection-oriented, multistreamed, message-oriented, and natively supports **multi-homing** (used in telecom SS7-over-IP / SIGTRAN signaling)?

* A) UDP

* B) SCTP (Stream Control Transmission Protocol)

* C) RTP

* D) TFTP

* **Answer:** B

* **Difficulty:** Difficult

* **Explanation:** SCTP combines TCP's reliability with message framing, multi-streaming (avoiding head-of-line blocking), and multi-homing redundancy for carrier-grade telecom signaling.

**Q762.** What does **Anycast** routing (widely used by Root DNS servers and global CDNs) do?

* A) Broadcasts packets to every host on the internet

* B) Assigns the exact same IP address to multiple geographically distributed servers so BGP routes client traffic to the topologically nearest healthy node

* C) Sends packets exclusively over IPv6 tunnels

* D) Encrypts multicast video streams

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** Anycast improves latency and DDoS resilience by routing packets to the closest instance advertising the shared IP prefix.

**Q763.** Which DNS security extension adds cryptographic digital signatures to DNS records so resolvers can verify authenticity and prevent DNS cache poisoning/spoofing?

* A) DNS-over-HTTP

* B) DNSSEC

* C) Dynamic DNS

* D) Reverse DNS

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** DNSSEC signs resource record sets (`RRSIG`) using public-key cryptography (`DNSKEY`) to guarantee origin authenticity and data integrity.

**Q764.** In Relational Database Management Systems, what is **MVCC (Multi-Version Concurrency Control)**?

* A) Storing backups in multiple cloud regions

* B) A concurrency method (used by PostgreSQL, Oracle, InnoDB) that keeps multiple timestamped snapshots of modified rows so readers never block writers and writers never block readers

* C) Running multiple SQL servers on one CPU core

* D) Encrypting database tables with multiple keys

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** MVCC provides snapshot isolation by serving consistent historical row versions to active read transactions without acquiring read locks.

**Q765.** In SQL, which phenomenon occurs when Transaction $T_1$ executes a range query twice (`WHERE district = 'Lahore'`), and between the two reads Transaction $T_2$ inserts a new matching row that suddenly appears in $T_1$'s second query?

* A) Dirty Read

* B) Non-Repeatable Read

* C) Phantom Read

* D) Lost Update

* **Answer:** C

* **Difficulty:** Normal

* **Explanation:** A Phantom Read occurs when newly inserted (or deleted) rows satisfy a `WHERE` search predicate upon re-execution within the same transaction.

**Q766.** Which normal form eliminates **non-trivial multi-valued dependencies** ($X \twoheadrightarrow Y$) when a table stores two or more independent multi-valued facts about an entity?

* A) 2NF

* B) 3NF

* C) 4NF (Fourth Normal Form)

* D) 1NF

* **Answer:** C

* **Difficulty:** Moderate

* **Explanation:** 4NF requires a relation to be in BCNF and contain no non-trivial multi-valued dependencies unless the determinant is a superkey.

**Q767.** In SQL query execution plans, what is the difference between an **Index Seek** and an **Index Scan**?

* A) Index Seek scans the entire table from row 1 to the end; Index Scan jumps directly to one row

* B) Index Seek navigates the B-Tree directly to matching key ranges ($O(\log N)$), whereas Index Scan reads every leaf page across the entire index ($O(N)$)

* C) Index Seek works only on `TEXT` columns

* D) Both operations have identical I/O cost

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** An Index Seek uses selective search predicates (`WHERE incident_id = 5042`) to traverse the B-Tree root-to-leaf efficiently, avoiding a full scan.

**Q768.** In Operating Systems, what is **Copy-on-Write (CoW)** used for during `fork()` process creation?

* A) Copying the entire parent RAM immediately before starting the child

* B) Allowing parent and child processes to share the same physical memory pages read-only initially, duplicating a page only when either process attempts to modify it

* C) Writing all memory pages to a USB flash drive

* D) Preventing processes from writing to disk files

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** Copy-on-Write makes `fork()` nearly instantaneous and memory-efficient by deferring physical page copying until a write page fault occurs.

**Q769.** Which CPU scheduling algorithm dynamically adjusts process priorities based on execution history—demoting CPU-bound processes to lower-priority queues while keeping interactive I/O-bound processes in higher-priority queues?

* A) Non-Preemptive SJF

* B) Multilevel Feedback Queue (MLFQ)

* C) First-Come, First-Served (FCFS)

* D) Batch FIFO

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** MLFQ learns process behavior without a priori burst-time knowledge, favoring short/interactive tasks while preventing starvation via periodic priority aging.

**Q770.** In OS Deadlock handling, what is **Aging** used to prevent?

* A) Hardware capacitor degradation

* B) Indefinite blocking (Starvation) of low-priority processes by gradually increasing their priority the longer they wait in the ready queue

* C) Thrashing in virtual memory

* D) Buffer overflows in C programs

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Aging ensures every waiting process eventually accumulates enough priority to be scheduled, preventing starvation.

**Q771.** What is a **Hypervisor Type 1 (Bare-Metal Hypervisor)** compared to a **Type 2 (Hosted Hypervisor)**?

* A) Type 1 runs directly on the host server hardware without an underlying general-purpose OS (e.g., VMware ESXi, Microsoft Hyper-V, KVM), whereas Type 2 runs as an application on top of a host OS (e.g., VirtualBox)

* B) Type 1 can only run one virtual machine at a time

* C) Type 2 is faster and used exclusively in enterprise data centers

* D) Type 1 requires Windows 11 Home

* **Answer:** A

* **Difficulty:** Normal

* **Explanation:** Type 1 bare-metal hypervisors control physical CPU, memory, and I/O scheduling directly for maximum enterprise virtualization performance and isolation.

**Q772.** What is the worst-case time complexity of **HeapSort** on an array of $n$ elements, and how much auxiliary space does it require?

* A) Time: $O(n^2)$; Space: $O(n)$

* B) Time: $O(n \log n)$; Space: $O(1)$ (in-place)

* C) Time: $O(n \log n)$; Space: $O(n)$

* D) Time: $O(n)$; Space: $O(\log n)$

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** HeapSort builds a max-heap in $O(n)$ and performs $n$ extract-max heapify operations in $O(n \log n)$ worst-case time using $O(1)$ in-place space.

**Q773.** Which graph algorithm finds a **Topological Ordering** of vertices in a Directed Acyclic Graph (DAG), useful for scheduling dependent tasks or resolving build dependencies?

* A) Kahn's Algorithm (in-degree BFS) or DFS finish-time reverse ordering

* B) Prim's Algorithm

* C) Floyd-Warshall Algorithm

* D) K-Means Clustering

* **Answer:** A

* **Difficulty:** Normal

* **Explanation:** Both Kahn's in-degree queue algorithm and reverse DFS post-order produce valid topological sorts in $O(V + E)$ time iff the directed graph has no cycles.

**Q774.** What is the key difference between a **Stack** and a **Queue** data structure?

* A) Stack operates on FIFO (First-In, First-Out); Queue operates on LIFO (Last-In, First-Out)

* B) Stack operates on LIFO (Last-In, First-Out); Queue operates on FIFO (First-In, First-Out)

* C) Both allow random $O(1)$ indexing by position

* D) Stacks can only store integers

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Stacks push/pop at one end (LIFO, used in function call frames and DFS), while queues enqueue at the rear and dequeue at the front (FIFO, used in BFS and packet buffers).

**Q775.** In Hash Tables, what is **Open Addressing (Linear Probing)** as a collision resolution technique?

* A) Storing colliding keys in a linked list attached to each bucket

* B) Storing all elements directly inside the hash table array itself and probing subsequent slots sequentially until an empty slot is found

* C) Rebuilding the entire database from scratch on every collision

* D) Ignoring colliding keys

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Open addressing resolves collisions inside the primary array via deterministic probe sequences (linear probing, quadratic probing, or double hashing) rather than external linked lists (separate chaining).

**Q776.** In Object-Oriented Programming, what is the **Dependency Inversion Principle (DIP)** (the 'D' in SOLID)?

* A) Subclasses should never inherit from abstract classes

* B) High-level policy modules should not depend on low-level implementation details; both should depend on abstractions (interfaces)

* C) Every class must have a global static instance

* D) Databases must be designed before writing user stories

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** DIP decouples high-level business logic from concrete infrastructure drivers (such as specific SMS gateways or SQL engines) through abstract interfaces.

**Q777.** Which structural design pattern provides a simplified, unified high-level interface to a complex subsystem of multiple classes and APIs?

* A) Facade Pattern

* B) Singleton Pattern

* C) Iterator Pattern

* D) State Pattern

* **Answer:** A

* **Difficulty:** Normal

* **Explanation:** A Facade hides subsystem complexity behind a clean, convenient entry-point interface.

**Q778.** In Software Engineering, what is **Boundary Value Analysis (BVA)**?

* A) Testing only the middle values of an input range

* B) A black-box testing technique focusing test cases on the exact edges/boundaries of valid and invalid input partitions (e.g., $\min - 1, \min, \min + 1, \max - 1, \max, \max + 1$), where off-by-one defects cluster

* C) Measuring network bandwidth limits

* D) Checking CSS margin borders

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Defects frequently occur at range boundaries (`<` vs `<=`), making BVA highly effective alongside Equivalence Partitioning.

**Q779.** What is **Canary Deployment** in modern software release engineering?

* A) Shutting down all servers simultaneously for 12 hours

* B) Rolling out a new software version initially to a small subset of users or nodes (e.g., 5% of traffic) to monitor error rates and latency before gradually expanding to 100%

* C) Testing software without any automated monitoring

* D) Deploying exclusively to on-premise mainframes

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Canary releases limit blast radius by validating new builds under real production traffic on a small fraction of instances first.

**Q780.** In Information Security, what is **MITM (Man-in-the-Middle)** attack, and which mechanism defeats it during TLS handshakes?

* A) Flooding a server with UDP packets; defeated by NAT

* B) An attacker secretly intercepting and relaying/altering communication between two parties; defeated by **X.509 Digital Certificates signed by trusted Certificate Authorities (CAs)** and certificate pinning

* C) Guessing passwords via brute force; defeated by account lockout

* D) Exploiting unpatched SQL queries; defeated by stored procedures

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** PKI certificate chain validation authenticates the server's public key, preventing an active adversary from substituting their own key during TLS key exchange.

**Q781.** What is the purpose of an **HMAC (Hash-based Message Authentication Code)**?

* A) Compressing large log archives

* B) Verifying **both** data integrity and message authenticity using a cryptographic hash function combined with a shared secret key

* C) Generating random IPv6 addresses

* D) Encrypting hard drive partitions

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** Unlike a plain hash (SHA-256), which anyone can recompute, an HMAC requires knowledge of the shared secret key, preventing unauthorized message forgery.

**Q782.** In Cybersecurity Operations, what does **SIEM** stand for?

* A) System Interface Encryption Module

* B) Security Information and Event Management

* C) Secure Internet Exchange Mechanism

* D) Standardized Incident Escalation Matrix

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** A SIEM platform aggregates, normalizes, correlates, and alerts on security logs and telemetry across firewalls, servers, endpoints, and network devices in real time.

**Q783.** Which type of cyberattack exploits a flaw in a program's memory handling by writing more data into a fixed-length stack buffer than it can hold, overwriting adjacent return addresses or variables?

* A) SQL Injection

* B) Buffer Overflow

* C) DNS Spoofing

* D) Clickjacking

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Buffer overflows corrupt adjacent stack/heap memory and can allow arbitrary code execution; modern OSes mitigate them via ASLR, DEP/NX bit, and stack canaries.

**Q784.** In Computer Architecture, what is **Instruction Pipelining**?

* A) Connecting multiple computers with Ethernet cables

* B) Overlapping the execution stages (Fetch, Decode, Execute, Memory, Write-back) of multiple sequential instructions like an assembly line to increase instruction throughput

* C) Doubling the physical size of RAM sticks

* D) Cooling the processor using liquid pipes

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Pipelining boosts processor throughput (instructions per cycle) by executing different stages of consecutive instructions concurrently.

**Q785.** Which RAID level requires a minimum of **4 disks**, uses **dual distributed parity** ($P$ and $Q$), and can survive **two simultaneous hard drive failures** without data loss?

* A) RAID 0

* B) RAID 1

* C) RAID 5

* D) RAID 6

* **Answer:** D

* **Difficulty:** Normal

* **Explanation:** RAID 6 computes two independent parity blocks per stripe, protecting large multi-terabyte surveillance storage arrays against dual drive failures during rebuilds.

**Q786.** In Digital Logic, what is a **Multiplexer (MUX)** commonly referred to as?

* A) Data Distributor

* B) Data Selector

* C) Parity Checker

* D) Ring Counter

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** A multiplexer selects one of $2^n$ input lines using $n$ select lines and routes it to a single output line (whereas a Demultiplexer is a data distributor).

**Q787.** Simplify the Boolean expression: $A + A \cdot B$

* A) $B$

* B) $A$

* C) $A \cdot B$

* D) $1$

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** By the Absorption Law: $A + AB = A(1 + B) = A \cdot 1 = A$.

**Q788.** In Linux, which command displays the amount of free and used disk space on all mounted file systems in human-readable units (`GB`/`MB`)?

* A) `free -m`

* B) `df -h`

* C) `du -sh`

* D) `lsblk`

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** `df -h` (disk free, human-readable) reports filesystem capacity and utilization (`free -h` reports RAM/swap usage).

**Q789.** Which Linux file contains the static table of file systems and mount points automatically mounted at system boot?

* A) `/etc/passwd`

* B) `/etc/fstab`

* C) `/etc/shadow`

* D) `/etc/hosts`

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** `/etc/fstab` (File Systems Table) defines block devices, mount directories, filesystem types, and mount options at startup.

**Q790.** In Web Architecture, what is the key difference between a **Session Cookie** and **JWT (JSON Web Token)** authentication?

* A) Session cookies are stateless; JWTs require database lookups on every request

* B) Traditional session IDs are stateful (server stores session state in memory/Redis), whereas JWTs are self-contained, cryptographically signed stateless tokens carrying user claims

* C) JWTs cannot be transmitted over HTTPS

* D) Session cookies expire every 1 millisecond

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** A signed JWT (`Header.Payload.Signature`) allows stateless microservices to verify user identity and roles cryptographically without querying a central session store on every call.

**Q791.** Which HTTP status code indicates **Too Many Requests** (rate limiting triggered when a client exceeds API call quotas)?

* A) `400`

* B) `404`

* C) `429`

* D) `503`

* **Answer:** C

* **Difficulty:** Normal

* **Explanation:** `429 Too Many Requests` signals that the client has exceeded allowed request rate limits.

**Q792.** In Python, what is the time complexity of checking membership (`x in collection`) for a `set` or `dict` versus a `list` of size $n$?

* A) `set`/`dict`: $O(n)$; `list`: $O(1)$

* B) `set`/`dict`: $O(1)$ average (hash lookup); `list`: $O(n)$ linear scan

* C) Both are $O(\log n)$

* D) Both are $O(1)$

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Python `set` and `dict` are implemented as hash tables ($O(1)$ average lookup), whereas `list` requires sequential traversal ($O(n)$).

**Q793.** In telecommunications, what is **Shannon's Limit**?

* A) The maximum speed of light in vacuum

* B) The theoretical maximum error-free bit rate achievable over a noisy communication channel for a given bandwidth and Signal-to-Noise Ratio

* C) The maximum number of SIM cards per CNIC

* D) The maximum length of a Cat6 Ethernet cable

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Derived from $C = B \log_2(1 + \text{SNR})$, Shannon's limit establishes the fundamental physical ceiling on reliable information transmission.

**Q794.** Which satellite orbit altitude class (typically $500\text{–}2,000\text{ km}$, used by Starlink and OneWeb) offers drastically lower round-trip latency ($\approx 25\text{–}40\text{ ms}$) than Geostationary satellites?

* A) GEO (Geostationary Orbit)

* B) LEO (Low Earth Orbit)

* C) MEO (Medium Earth Orbit)

* D) HEO (Highly Elliptical Orbit)

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** LEO constellations orbit close to Earth ($500\text{–}2,000\text{ km}$), reducing propagation delay from $\approx 500\text{ ms}$ (GEO) down to tens of milliseconds.

**Q795.** In microwave radio links, what causes **Rain Fade**?

* A) Rusting of steel antenna towers

* B) Absorption and scattering of high-frequency microwave signals (especially above $10\text{ GHz}$, such as Ku/Ka/E-bands) by atmospheric raindrops

* C) Cooling of outdoor transceivers

* D) Solar eclipses

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** At frequencies above $10\text{ GHz}$, radio wavelengths approach raindrop dimensions, causing severe attenuation during heavy monsoon downpours.

**Q796.** In Enterprise Networking, what is **QoS Policing** versus **QoS Shaping**?

* A) Policing buffers excess traffic to smooth bursts; Shaping drops excess traffic immediately

* B) Policing drops (or re-marks) packets exceeding the configured rate limit immediately without buffering, whereas Shaping buffers excess packets in a queue to smooth outbound traffic bursts

* C) Both drop 100% of UDP packets

* D) Shaping works only on wireless networks

* **Answer:** B

* **Difficulty:** Difficult

* **Explanation:** Traffic shaping delays excess packets in buffers to conform to a target bitrate without packet loss, whereas policing enforces hard rate caps by dropping/remarking out-of-profile packets.

**Q797.** Which network protocol is used by routers to dynamically assign and distribute **MPLS labels** between adjacent Label Switch Routers?

* A) LDP (Label Distribution Protocol)

* B) ARP

* C) DHCP

* D) IGMP

* **Answer:** A

* **Difficulty:** Moderate

* **Explanation:** LDP (and RSVP-TE / Segment Routing) binds FECs (Forwarding Equivalence Classes) to MPLS labels across neighboring LSRs.

**Q798.** In Database Systems, what is a **Composite Key**?

* A) A key encrypted with two algorithms

* B) A candidate or primary key consisting of **two or more columns** combined together to uniquely identify each tuple in a table

* C) A foreign key referencing two different databases

* D) An auto-incrementing integer column

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** When no single column uniquely identifies rows (e.g., `(incident_id, officer_badge_no)` in an assignment bridge table), multiple attributes form a composite primary key.

**Q799.** In SQL, which `JOIN` returns **all** rows from both the left table and the right table, filling `NULL`s on whichever side lacks a match?

* A) `INNER JOIN`

* B) `LEFT OUTER JOIN`

* C) `RIGHT OUTER JOIN`

* D) `FULL OUTER JOIN`

* **Answer:** D

* **Difficulty:** Normal

* **Explanation:** `FULL OUTER JOIN` combines the results of both `LEFT` and `RIGHT` outer joins, preserving unmatched tuples from both relations.

**Q800.** In Operating Systems, what is the difference between **Preemptive** and **Non-Preemptive** scheduling?

* A) In Preemptive scheduling, the OS kernel can forcibly interrupt and suspend a running process (e.g., upon timer expiration or higher-priority arrival); in Non-Preemptive scheduling, a running process retains the CPU until it terminates or voluntarily blocks on I/O

* B) Non-Preemptive scheduling is used in all real-time emergency systems

* C) Preemptive scheduling cannot run on multi-core CPUs

* D) Both allow processes to monopolize the CPU forever

* **Answer:** A

* **Difficulty:** Normal

* **Explanation:** Preemptive multitasking ensures responsiveness and fairness across concurrent tasks, whereas non-preemptive scheduling risks CPU monopolization.

**Q801.** What is a **Deadlock Detection** algorithm's equivalent of a cycle in a **Single-Instance Resource Allocation Graph (RAG)**?

* A) If the RAG contains no cycles, no deadlock exists; if the RAG contains a cycle (and each resource type has only one instance), a deadlock **definitely exists**

* B) A cycle never indicates deadlock

* C) Deadlock occurs only when the graph is disconnected

* D) Cycles only happen in bipartite graphs

* **Answer:** A

* **Difficulty:** Moderate

* **Explanation:** For single-instance resources, a cycle in the Resource Allocation Graph is both a necessary and sufficient condition for deadlock.

**Q802.** Which sorting algorithm has a worst-case time complexity of $O(n^2)$, is **in-place**, and makes at most $O(n)$ swaps—making it useful when memory write operations are expensive (such as writing to Flash/EEPROM)?

* A) Bubble Sort

* B) Selection Sort

* C) MergeSort

* D) Counting Sort

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** Selection Sort finds the minimum element in each pass and performs at most $n - 1$ swaps total, minimizing memory writes.

**Q803.** What is the height of a balanced binary search tree containing $n$ nodes?

* A) $O(1)$

* B) $O(\log n)$

* C) $O(\sqrt{n})$

* D) $O(n)$

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Height-balanced BSTs (AVL, Red-Black, B-Trees) guarantee $O(\log n)$ tree height, ensuring logarithmic search, insertion, and deletion.

**Q804.** In Software Engineering, what is **Refactoring**?

* A) Adding major new user-facing features without testing

* B) Restructuring existing internal source code to improve readability, modularity, and maintainability **without changing its external observable behavior**

* C) Rewriting the software in a different programming language

* D) Deleting unit tests to speed up builds

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Refactoring cleans up internal code smells while preserving identical external functional behavior verified by automated tests.

**Q805.** Which software architecture pattern structures an application around decoupled producers publishing domain events to an event broker/bus, with asynchronous consumers reacting independently?

* A) Monolithic Layered Architecture

* B) Event-Driven Architecture (EDA)

* C) Batch Mainframe Architecture

* D) Peer-to-Peer File Sharing

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Event-Driven Architecture (using Kafka, RabbitMQ, etc.) enables real-time asynchronous reaction to streaming alerts (e.g., ANPR hit $\rightarrow$ dispatch alert + SMS + map pin).

**Q806.** In Cybersecurity, what is **Defense in Depth**?

* A) Relying on a single ultra-expensive perimeter firewall

* B) Layering multiple independent, overlapping security controls (network segmentation, firewalls, IDS/IPS, endpoint EDR, MFA, encryption, auditing) so that if one layer fails, subsequent layers still stop or contain an attacker

* C) Burying server rooms underground

* D) Disabling internet access for all staff

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Defense in Depth eliminates single points of security failure through redundant administrative, technical, and physical controls.

**Q807.** Which network security device sits inline on the network path and actively **blocks or drops** detected malicious traffic in real time, unlike a passive IDS that only generates alerts?

* A) Network Tap

* B) IPS (Intrusion Prevention System)

* C) Wireshark Analyzer

* D) syslog Server

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** An Intrusion Prevention System (IPS) operates inline to detect and actively block exploit payloads, whereas an Intrusion Detection System (IDS) monitors passively out-of-band.

**Q808.** What is **Asymmetric Encryption's** role during a standard HTTPS (TLS) session setup?

* A) Encrypting every gigabyte of video traffic directly with RSA

* B) Authenticating the server (via digital certificate) and securely negotiating a shared **symmetric session key** (e.g., AES-256-GCM), which then encrypts the bulk application data rapidly

* C) Compressing HTML pages

* D) Assigning IP addresses to clients

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Hybrid cryptography combines asymmetric authentication/key agreement with high-speed symmetric bulk encryption.

**Q809.** In Computer Architecture, what is **Cache Coherence** in multi-core processors?

* A) Increasing the clock speed of L3 cache

* B) Ensuring that when multiple CPU cores cache copies of the same shared memory block, any write by one core is propagated or invalidated across other cores so all cores observe a consistent view of memory

* C) Formatting hard drives before OS installation

* D) Clearing browser cookies automatically

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** Hardware cache coherence protocols (such as MESI / MOESI) prevent stale reads across private per-core L1/L2 caches in multiprocessor systems.

**Q810.** Convert the hexadecimal number `3F` into decimal:

* A) 51

* B) 63

* C) 47

* D) 79

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** $3 \times 16^1 + 15 \times 16^0 = 48 + 15 = 63$.

**Q811.** Which combinational circuit compares two binary numbers $A$ and $B$ and activates one of three outputs: $A > B$, $A = B$, or $A < B$?

* A) Binary Adder

* B) Magnitude Comparator

* C) Priority Encoder

* D) Parity Generator

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** A digital magnitude comparator evaluates relative magnitude and equality between two multi-bit binary words.

**Q812.** In Linux, what does the command `chmod +x script.sh` do?

* A) Deletes `script.sh`

* B) Grants **execute** permission on `script.sh` so it can be run as a program

* C) Encrypts `script.sh`

* D) Changes file ownership to `root`

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** `+x` adds the executable bit (`x`) to the file mode permissions.

**Q813.** Which Linux command-line utility is used to schedule recurring automated tasks (such as nightly database backups or log rotation) at specified times/intervals?

* A) `cron` / `crontab`

* B) `grep`

* C) `ping`

* D) `mount`

* **Answer:** A

* **Difficulty:** Normal

* **Explanation:** The `cron` daemon executes scheduled jobs defined in `crontab` entries (`minute hour day month weekday command`).

**Q814.** In Cloud Computing, what is **Horizontal Scaling (Scaling Out)** versus **Vertical Scaling (Scaling Up)**?

* A) Horizontal scaling adds more server instances/nodes behind a load balancer; Vertical scaling adds more CPU, RAM, or storage capacity to a single existing server

* B) Horizontal scaling reduces server count; Vertical scaling adds more branches

* C) Both terms mean migrating to on-premise hardware

* D) Horizontal scaling works only on SQL databases

* **Answer:** A

* **Difficulty:** Normal

* **Explanation:** Scaling out distributes load across multiple commodity nodes (enabling high availability), while scaling up upgrades single-node hardware specs.

**Q815.** What is **DNS TTL (Time to Live)**?

* A) The maximum hop count before an IP packet is discarded

* B) The duration (in seconds) that a recursive DNS resolver or client may cache a DNS record before querying the authoritative nameserver again

* C) The uptime of a web server

* D) The time required to register a `.pk` domain

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** DNS TTL governs cache expiration; lowering TTL prior to server migration accelerates DNS cutover propagation.

**Q816.** In VoIP and multimedia streaming, which protocol works alongside RTP to monitor transmission statistics (packet loss, jitter, round-trip time) and provide out-of-band quality feedback?

* A) RTCP (RTP Control Protocol)

* B) SMTP

* C) ARP

* D) FTP

* **Answer:** A

* **Difficulty:** Normal

* **Explanation:** RTCP pairs with RTP (typically on the next consecutive odd UDP port) to deliver periodic QoS telemetry and lip-sync timing reports.

**Q817.** In telecommunications, what is **Attenuation** in a transmission medium, and in what unit is it measured?

* A) Signal amplification; measured in Watts

* B) Gradual loss of signal strength/power as a wave propagates through a medium; measured in decibels ($\text{dB}$ or $\text{dB/km}$)

* C) Delay variation; measured in milliseconds

* D) Frequency drift; measured in Hertz

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Attenuation represents power loss over distance, expressed logarithmically in decibels ($\text{dB}$).

**Q818.** Which wireless cellular technology introduced **OFDMA** in the downlink and **SC-FDMA** in the uplink to conserve mobile handset battery power via lower Peak-to-Average Power Ratio (PAPR)?

* A) 2G GSM

* B) 3G UMTS

* C) 4G LTE

* D) 1G AMPS

* **Answer:** C

* **Difficulty:** Difficult

* **Explanation:** 4G LTE adopted SC-FDMA (Single-Carrier FDMA) on the uplink specifically because its lower PAPR improves handset power-amplifier efficiency.

**Q819.** In Enterprise Switching, what is a **Trunk Port** (IEEE 802.1Q)?

* A) A switch port connected to a single end-user desktop PC

* B) A switch-to-switch or switch-to-router link configured to carry traffic for **multiple VLANs simultaneously** by inserting 802.1Q VLAN tags into Ethernet frames

* C) A disabled backup port

* D) A serial console management port

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Trunk links multiplex multiple segmented VLANs across a single physical backbone uplink between switches and routers.

**Q820.** Which IPv4 address `127.0.0.1` (and the entire `127.0.0.0/8` block) is reserved for?

* A) Private LAN workstations

* B) Loopback testing (localhost—traffic sent to `127.0.0.1` stays internal to the local TCP/IP stack without touching physical NIC hardware)

* C) Multicast video streaming

* D) Automatic Private IP Addressing (APIPA)

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** `127.0.0.0/8` is the loopback range used to test local TCP/IP software stack functionality.

**Q821.** In SQL, what does the `COALESCE(val1, val2, val3, ...)` function return?

* A) The sum of all arguments

* B) The **first non-NULL** expression from left to right in the argument list

* C) The average of numeric arguments

* D) Always `NULL` if any argument is `NULL`

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** `COALESCE` is the ANSI SQL standard function for substituting default fallback values when columns evaluate to `NULL`.

**Q822.** In Database Systems, what is a **Deadlock** between two transactions $T_1$ and $T_2$?

* A) Both transactions commit at the exact same millisecond

* B) $T_1$ holds a lock on resource $X$ and waits for resource $Y$, while $T_2$ holds a lock on $Y$ and waits for $X$, creating a cyclic wait that neither can escape without DBMS intervention

* C) A query returns zero rows

* D) The database backup completes successfully

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** DBMS lock managers detect cyclic waits via wait-for graphs and abort/roll back the cheapest victim transaction to break the deadlock.

**Q823.** In Operating Systems, what is **Context Switching**?

* A) Switching monitors using HDMI

* B) Saving the CPU state (registers, program counter, stack pointer, memory maps) of a currently running process/thread into its PCB/TCB and loading the saved state of the next scheduled process/thread

* C) Changing user themes in Windows

* D) Rebooting into Safe Mode

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Context switching allows a single CPU core to multiplex execution across many concurrent processes, though it incurs pure kernel overhead.

**Q824.** Which algorithmic paradigm makes the **locally optimal choice** at each step in the hope of finding a global optimum (used in Dijkstra's, Kruskal's, Prim's, and Huffman Coding)?

* A) Brute Force

* B) Greedy Algorithm

* C) Backtracking

* D) Branch and Bound

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Greedy algorithms build solutions step-by-step via locally optimal decisions when a problem exhibits the greedy-choice property and optimal substructure.

**Q825.** What is the purpose of **Huffman Coding**?

* A) Encrypting military radio transmissions

* B) Constructing an optimal prefix-free variable-length binary code for **lossless data compression** by assigning shorter bit codes to more frequent symbols

* C) Detecting bit errors over noisy links

* D) Sorting large disk files

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Huffman coding builds a binary tree from symbol frequencies to achieve minimum expected codeword length without prefix ambiguity.

**Q826.** In Software Engineering, what is **Continuous Integration (CI)**?

* A) Deploying untested code directly to customers once a year

* B) The practice of developers frequently merging code changes into a shared repository, where automated builds and unit/integration tests run immediately to detect integration defects early

* C) Writing all software documentation manually on paper

* D) Disabling version control branches

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** CI automates build compilation and test verification upon every commit/PR, preventing "integration hell."

**Q827.** In Cybersecurity, what is **Principle of Least Privilege (PoLP)**?

* A) Giving every operator full Domain Administrator rights for convenience

* B) Granting every user, service account, and application only the minimum permissions strictly necessary to perform its authorized duties

* C) Allowing guest logins on all police servers

* D) Sharing a single password among shift supervisors

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Least privilege limits damage from accidental mistakes, insider misuse, or compromised credentials.

**Q828.** Which social engineering attack targets high-profile senior executives, commanders, or government officials with highly personalized, researched lures?

* A) Mass Spam

* B) Whaling (a targeted form of Spear Phishing)

* C) Wardriving

* D) DDoS

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Whaling ("big fish") customizes spear-phishing lures specifically for senior leadership and decision-makers.

**Q829.** In Computer Architecture, what is **RISC** (Reduced Instruction Set Computer, e.g., ARM, RISC-V) versus **CISC** (Complex Instruction Set Computer, e.g., x86-64)?

* A) RISC uses fixed-length, simple instructions executing in a single clock cycle with a load-store architecture; CISC uses variable-length multi-cycle instructions capable of complex memory-to-memory operations

* B) RISC processors cannot run operating systems

* C) CISC processors use zero transistors

* D) RISC is obsolete and slower than vacuum tubes

* **Answer:** A

* **Difficulty:** Normal

* **Explanation:** RISC emphasizes simple, uniform instructions conducive to deep pipelining and high power efficiency, whereas CISC offers dense, complex instructions.

**Q830.** What is the output of an **XNOR** gate when both binary inputs $A$ and $B$ are equal (`0,0` or `1,1`)?

* A) `0`

* B) `1`

* C) High-Impedance `Z`

* D) Undefined

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** XNOR is the logical equivalence gate: it outputs `1` whenever inputs match (`0,0` or `1,1`) and `0` when they differ.

**Q831.** In Linux, which command shows the last lines of a growing log file in real time (`tail -f /var/log/syslog`)?

* A) `head -n 10`

* B) `tail -f`

* C) `cat`

* D) `wc -l`

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** `tail -f` ("follow") outputs the end of a file and continuously streams newly appended lines as they are written.

**Q832.** In RESTful web APIs, what does **Statelessness** mean?

* A) The server never stores any data in a database

* B) Every HTTP request from a client must contain all information (such as auth tokens and parameters) needed for the server to understand and process it, without relying on stored client session context on the server between requests

* C) The API only works offline

* D) All responses return HTTP 204

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Statelessness enables horizontal load balancing across any backend web server instance without sticky sessions.

**Q833.** In telecommunications, what is **Modulation Index** in Frequency Modulation (FM), and what distinguishes **Wideband FM** from **Narrowband FM**?

* A) Wideband FM uses a modulation index $\beta > 1$ for high-fidelity audio/broadcast, whereas Narrowband FM uses $\beta < 1$ to conserve radio spectrum in two-way voice dispatch radios

* B) Narrowband FM uses wider bandwidth than Wideband FM

* C) FM varies carrier amplitude while keeping frequency constant

* D) FM cannot transmit stereo audio

* **Answer:** A

* **Difficulty:** Moderate

* **Explanation:** Two-way police/commercial VHF/UHF radios use Narrowband FM ($12.5\text{ kHz}$ or $25\text{ kHz}$ channels) to pack more voice channels into limited spectrum.

**Q834.** Which protocol translates private internal IPv4 addresses into public IPv4 addresses **while also translating TCP/UDP source port numbers** so thousands of internal hosts can share a single public IP address simultaneously?

* A) Static 1-to-1 NAT

* B) PAT (Port Address Translation / NAT Overload)

* C) ARP

* D) ICMP

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** PAT (NAT Overload) tracks unique `(Internal IP, Internal Port) <-> (Public IP, Translated Port)` tuples across 65,535 ports.

## Section B: Basic Computer Knowledge & MS Office

*Covers MS Word, MS Excel, MS PowerPoint, MS Access, Computer Hardware, Storage, Peripherals, and Windows Operating System.*

**Q835.** In Microsoft Word, which feature automatically updates a **Table of Contents** when headings or page numbers change after editing a report?

* A) Press `Ctrl + S`

* B) Click inside the Table of Contents and select **Update Table** (or press `F9`) $\rightarrow$ **Update entire table**

* C) Re-type all page numbers manually

* D) Run Spell Check (`F7`)

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Word generates Tables of Contents from `Heading 1`–`Heading 9` styles; pressing `F9` or clicking "Update Table" refreshes headings and pagination.

**Q836.** In MS Word, what is a **Cross-Reference**?

* A) A diagonal red line drawn across a page

* B) A dynamic field that links to another numbered item within the same document (such as `"See Figure 3 on page 12"`) and updates automatically if pagination shifts

* C) A spelling error suggestion

* D) A margin alignment guide

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Cross-references link dynamically to Headings, Bookmarks, Figures, Tables, or Footnotes inside the document.

**Q837.** Which MS Word shortcut opens the **Navigation Pane** (allowing instant keyword search and visual heading outline browsing)?

* A) `Ctrl + F`

* B) `Ctrl + N`

* C) `Ctrl + G`

* D) `Alt + N`

* **Answer:** A

* **Difficulty:** Normal

* **Explanation:** `Ctrl + F` opens the Navigation Pane (`Ctrl + H` opens Replace; `Ctrl + G` opens Go To).

**Q838.** In MS Word, what does `Ctrl + Shift + N` apply to the selected paragraph?

* A) Opens a new blank document

* B) Applies the built-in **Normal** paragraph style

* C) Inserts page numbers

* D) Toggles numbered lists

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** `Ctrl + Shift + N` resets paragraph formatting to the standard `Normal` style (`Ctrl + Alt + 1/2/3` applies `Heading 1/2/3`).

**Q839.** In MS Word, what is **Mail Merge's** "Finish & Merge $\rightarrow$ Edit Individual Documents" option used for?

* A) Deleting the recipient Excel spreadsheet

* B) Generating a single combined Word document containing all merged letters so you can inspect or customize individual pages before printing

* C) Sending emails directly without Outlook

* D) Password-protecting the template

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** "Edit Individual Documents" outputs all personalized merged records into a new editable `.docx` file for review or PDF export.

**Q840.** In MS Word, how can you select a **vertical rectangular block** of text (column selection) anywhere on a page?

* A) Hold `Alt` while dragging the mouse across the text

* B) Hold `Ctrl` while dragging the mouse

* C) Press `F8` once

* D) Triple-click in the left margin

* **Answer:** A

* **Difficulty:** Moderate

* **Explanation:** Holding the `Alt` key while dragging selects a vertical rectangular block of characters across lines.

**Q841.** In MS Word, what is the default file extension of a standard Word **Template** file (macro-free)?

* A) `.docx`

* B) `.dotx`

* C) `.docm`

* D) `.rtf`

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** `.dotx` is a macro-free Word template; double-clicking a `.dotx` opens a fresh unsaved `.docx` copy based on that template.

**Q842.** In MS Word, which spacing measurement unit is standard for font sizes and paragraph spacing, where **72 units equal 1 inch**?

* A) Pixels (`px`)

* B) Points (`pt`)

* C) Picas (`pc`)

* D) Millimeters (`mm`)

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** In typography and MS Office, $1\text{ inch} = 72\text{ points}$ ($1\text{ point} = 1/72\text{ inch}$).

**Q843.** In Microsoft Excel, what will the formula `=ROUNDUP(12.11, 0)` return, and what will `=ROUNDDOWN(12.99, 0)` return?

* A) `12` and `13`

* B) `13` and `12`

* C) `12.1` and `13.0`

* D) `12` and `12`

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** `ROUNDUP` always rounds away from zero (`12.11` $\rightarrow$ `13`), while `ROUNDDOWN` always truncates toward zero (`12.99` $\rightarrow$ `12`).

**Q844.** In MS Excel, what error occurs when a formula tries to find a lookup value using `VLOOKUP`, `HLOOKUP`, `MATCH`, or `XLOOKUP`, and the searched value does not exist in the lookup range?

* A) `#VALUE!`

* B) `#N/A`

* C) `#NAME?`

* D) `#NULL!`

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** `#N/A` ("Not Available") indicates that a lookup function could not locate the requested match.

**Q845.** In MS Excel, what does the `INDEX(array, row_num, [column_num])` function do?

* A) Sorts an array alphabetically

* B) Returns the value or cell reference at the intersection of a specified row and column within a given range

* C) Counts how many indexes exist in a workbook

* D) Creates a table of contents sheet

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** `INDEX` retrieves the element at coordinates `(row_num, column_num)` inside a table/range, commonly paired with `MATCH` for flexible two-way lookups.

**Q846.** In MS Excel, which keyboard shortcut edits the active cell directly in-place (placing the cursor inside the cell/formula bar without overwriting existing content)?

* A) `F2`

* B) `F4`

* C) `F7`

* D) `F11`

* **Answer:** A

* **Difficulty:** Normal

* **Explanation:** Pressing `F2` enters cell Edit mode (`F7` runs Spell Check; `F11` creates a new chart sheet).

**Q847.** In MS Excel, what happens when you press `F11` after selecting a table of numbers?

* A) Saves the workbook as CSV

* B) Creates a default chart of the selected data on a **new dedicated Chart Sheet** immediately

* C) Opens VBA Macro Editor

* D) Freezes the top row

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** `F11` generates a standalone Chart Sheet (`Alt + F1` inserts an embedded chart on the current worksheet).

**Q848.** In MS Excel, what is **Flash Fill** (`Ctrl + E`)?

* A) Filling selected cells with bright yellow background color

* B) Automatically detecting formatting/extraction patterns from an adjacent example column (such as extracting domain names from emails or formatting phone numbers) and filling the remaining rows instantaneously

* C) Deleting empty cells

* D) Exporting sheets to USB flash drives

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Flash Fill (`Ctrl + E`) infers string transformation patterns automatically from user examples without writing formulas.

**Q849.** In MS Excel, what does the `AVERAGEIF(range, criteria, [average_range])` function calculate?

* A) The average of all cells in the entire workbook

* B) The arithmetic mean of cells in a range that satisfy a single specified condition

* C) The median of positive numbers only

* D) The standard deviation of a sample

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** `AVERAGEIF` averages only those entries meeting the given criterion (e.g., average dispatch response time for `"Priority-1"` calls).

**Q850.** In MS Excel, which feature prevents other users from modifying formulas, deleting worksheets, or altering cell structures in a shared operational report?

* A) AutoFilter

* B) Protect Sheet / Protect Workbook (`Review` tab)

* C) Goal Seek

* D) Text Wrap

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Sheet protection locks cells whose `Locked` property is enabled (default for all cells) so users can only edit designated unlocked input cells.

**Q851.** In MS Excel, what is the result of `=UPPER("psca")` combined with `=LOWER("LAHORE")` via `=UPPER("psca") & "-" & LOWER("LAHORE")`?

* A) `psca-LAHORE`

* B) `PSCA-lahore`

* C) `Psca-Lahore`

* D) `#VALUE!`

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** `UPPER("psca")` returns `"PSCA"` and `LOWER("LAHORE")` returns `"lahore"`, joined by `"-"`.

**Q852.** In MS PowerPoint, what is the **Eyedropper** tool used for?

* A) Checking slide font readability

* B) Sampling an exact RGB color from any image, logo, or object on screen and applying that exact color to text, shapes, or backgrounds

* C) Removing red-eye from photographs

* D) Zooming into small charts

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** The Eyedropper matches brand/logo colors pixel-accurately across slide elements.

**Q853.** In MS PowerPoint, what is **Morph** transition?

* A) Converting a PowerPoint presentation into an Excel sheet

* B) A smooth cinematic slide transition that automatically animates the movement, scaling, rotation, and color transformation of matching objects between consecutive slides

* C) Encrypting slides with a digital certificate

* D) Compressing embedded audio tracks

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Morph creates fluid object-level motion across consecutive slides without complex manual motion-path animations.

**Q854.** In Microsoft Access, what is a **Foreign Key**?

* A) A password stored in an external file

* B) A field (or set of fields) in one table that references the **Primary Key** of another table to establish and enforce a relational link between the two tables

* C) An unindexed text note

* D) A corrupted database record

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Foreign keys implement one-to-many relationships across normalized relational tables.

**Q855.** In MS Access, which database object provides a user-friendly graphical data-entry screen with buttons, dropdown combo boxes, and validation rules so operators do not edit raw tables directly?

* A) Report

* B) Form

* C) Query

* D) Module

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Forms provide structured, validated user interfaces for entering, viewing, and updating table records safely.

**Q856.** Which hardware component on a motherboard manages high-speed communication between the CPU, RAM, and PCIe graphics/NVMe lanes (historically called the Northbridge, now integrated directly onto modern CPU dies)?

* A) Southbridge / PCH (Platform Controller Hub)

* B) Integrated Memory Controller (IMC) & PCIe Root Complex

* C) CMOS Jumper

* D) Parallel LPT Port

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** Modern CPUs integrate the memory controller and primary PCIe lanes directly on-die for minimal latency, while the chipset (PCH) handles slower I/O peripherals (USB, SATA, audio).

**Q857.** What is the purpose of **RAID 1** (Disk Mirroring) in an emergency dispatch server?

* A) Striping data across disks for double speed with zero redundancy

* B) Writing identical real-time copies of all data onto two or more physical drives so that if one drive fails completely, the system continues operating seamlessly from the surviving mirror

* C) Compressing files to save 50% disk space

* D) Storing parity bits on a DVD

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** RAID 1 maintains an exact 1:1 mirror copy across drives, providing instantaneous failover if a drive dies.

**Q858.** Which of the following storage units is the **largest**?

* A) Terabyte (TB)

* B) Petabyte (PB)

* C) Gigabyte (GB)

* D) Megabyte (MB)

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Ascending order: $\text{MB} (10^6) < \text{GB} (10^9) < \text{TB} (10^{12}) < \text{PB} (10^{15}) < \text{EB} (10^{18})$.

**Q859.** Which input device converts physical movements of a stylus on a pressure-sensitive surface into digital coordinates, widely used for capturing digital signatures and CAD drawings?

* A) Digitizer / Graphics Tablet

* B) Plotter

* C) Dot-Matrix Printer

* D) Thermal Sensor

* **Answer:** A

* **Difficulty:** Normal

* **Explanation:** Digitizer tablets capture high-precision $(x, y)$ coordinates, tilt, and pressure levels for electronic signatures and digital illustration.

**Q860.** In Windows 10/11, what does pressing `Win + D` do, and what happens if you press `Win + D` a second time?

* A) Deletes selected files permanently

* B) Minimizes all open windows immediately to display the Desktop; pressing it again restores all previously open windows

* C) Opens Device Manager

* D) Disconnects Wi-Fi

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** `Win + D` toggles the Desktop view cleanly.

**Q861.** Which Windows shortcut opens **Windows Settings** directly?

* A) `Win + I`

* B) `Win + S`

* C) `Win + P`

* D) `Win + X`

* **Answer:** A

* **Difficulty:** Normal

* **Explanation:** `Win + I` launches the Windows Settings app (`Win + X` opens the Quick Link / Power User menu).

**Q862.** What does pressing `Win + P` do in Windows when connecting a laptop or workstation to an external projector or second monitor?

* A) Opens the Print queue

* B) Opens the **Project** display mode sidebar (`PC screen only`, `Duplicate`, `Extend`, `Second screen only`)

* C) Pauses media playback

* D) Launches PowerShell

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** `Win + P` switches multi-monitor projection modes instantaneously.

**Q863.** Which Windows built-in utility allows you to create, resize, format, assign drive letters, and initialize hard disk partitions?

* A) Disk Management (`diskmgmt.msc`)

* B) Event Viewer

* C) Services (`services.msc`)

* D) Performance Monitor

* **Answer:** A

* **Difficulty:** Normal

* **Explanation:** Disk Management handles partition volumes, drive letters, and file system formatting (`NTFS`, `exFAT`, `FAT32`).

**Q864.** What is **exFAT** (Extended File Allocation Table), and why is it preferred over **FAT32** for large external USB drives and SD cards?

* A) exFAT encrypts files with RSA-4096

* B) exFAT removes FAT32's $4\text{ GB}$ maximum single-file size limit and $32\text{ GB}$ partition limit while remaining lightweight and cross-platform compatible (Windows/macOS/cameras)

* C) exFAT only works on floppy disks

* D) exFAT is a Linux kernel module

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** FAT32 cannot store any single file larger than $4\text{ GB}$ (such as HD CCTV video exports), whereas exFAT supports massive files and flash media cleanly.

**Q865.** What is **Adware** vs. **Spyware**?

* A) Adware displays unwanted advertisements; Spyware covertly monitors user activity, browsing habits, or credentials without consent and exfiltrates the data

* B) Both are hardware cooling fans

* C) Spyware speeds up internet downloads

* D) Adware encrypts hard drives for ransom

* **Answer:** A

* **Difficulty:** Normal

* **Explanation:** Adware injects intrusive ads, whereas Spyware silently harvests sensitive user activity and credentials.

**Q866.** What does **HTTPS** add on top of standard HTTP?

* A) Faster HTML rendering

* B) Encryption, server authentication, and data integrity via **TLS (Transport Layer Security)**, preventing eavesdropping and tampering in transit

* C) Automatic ad blocking

* D) Unlimited cloud storage

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** HTTPS wraps HTTP inside an encrypted TLS tunnel (default TCP port 443).

**Q867.** What is a **Cookie** in a web browser?

* A) A virus that deletes system files

* B) A small text file stored by a website on the user's browser to remember login session identifiers, user preferences, or shopping cart state across stateless HTTP requests

* C) A hardware USB security key

* D) A browser bookmark folder

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Cookies enable state persistence across stateless HTTP connections.

**Q868.** In MS Excel, what does the `SUMPRODUCT` function do?

* A) Adds two numbers and then multiplies by 100

* B) Multiplies corresponding components in two or more arrays/ranges and returns the **sum of those products**

* C) Calculates the square root of a product

* D) Counts prime numbers in a column

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** `=SUMPRODUCT(A1:A5, B1:B5)` computes $A_1 B_1 + A_2 B_2 + \dots + A_5 B_5$, ideal for weighted averages and conditional array totals.

**Q869.** In MS Excel, which keyboard shortcut inserts a **new worksheet** into the current workbook?

* A) `Shift + F11`

* B) `Ctrl + F11`

* C) `Alt + F11`

* D) `F12`

* **Answer:** A

* **Difficulty:** Moderate

* **Explanation:** `Shift + F11` adds a new worksheet (`Alt + F11` opens the Visual Basic for Applications editor).

**Q870.** In MS Word, what is the difference between **Save** (`Ctrl + S`) and **Save As** (`F12`)?

* A) Save deletes the old file; Save As emails it

* B) Save updates the existing file in its current location/format, whereas Save As lets you save a copy under a new filename, folder location, or file format (such as PDF)

* C) Save works only once per day

* D) There is no difference

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Save As creates a separate file copy or exports to another format without overwriting the original source file.

**Q871.** What is the binary equivalent of the decimal number `64`?

* A) `100000`

* B) `1000000`

* C) `111111`

* D) `10000000`

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** $64 = 2^6$, which is a `1` followed by six `0`s (`1000000`).

**Q872.** Which type of computer is engineered to process massive scientific simulations, weather forecasting, and cryptographic workloads at petaflop/exaflop speeds?

* A) Microcomputer

* B) Supercomputer

* C) Workstation

* D) Thin Client

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Supercomputers combine thousands of massively parallel compute nodes and high-speed interconnects for extreme floating-point performance (measured in FLOPS).

**Q873.** What does **OCR** accuracy depend heavily on when scanning printed documents?

* A) The brand of mouse connected to the PC

* B) Image resolution (typically $\ge 300\text{ DPI}$), high contrast, clean typography, and page deskewing

* C) Speaker volume

* D) Monitor refresh rate

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Scanning at $300\text{ DPI}$ or higher with clean contrast ensures accurate character segmentation and glyph recognition.

**Q874.** In MS PowerPoint, what is a **Handout Master**?

* A) A slide shown only to the presenter

* B) A master layout template that controls the appearance, headers, footers, and number of slides per page when printing audience handouts

* C) A tool for recording voiceovers

* D) An animation preset

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Handout Master customizes multi-slide printed handout layouts (e.g., 2, 3, 4, or 6 slides per printed page).

**Q875.** Which Windows shortcut opens **Task View** (showing all open windows across virtual desktops)?

* A) `Win + Tab`

* B) `Ctrl + Tab`

* C) `Alt + Esc`

* D) `Win + A`

* **Answer:** A

* **Difficulty:** Normal

* **Explanation:** `Win + Tab` opens Task View and Virtual Desktop management.

**Q876.** What is **Firmware Over-The-Air (FOTA)** updating in Safe City IoT sensors and mobile radios?

* A) Mailing USB drives to field technicians

* B) Wirelessly distributing and installing firmware patches and security updates remotely onto deployed field devices without physical retrieval

* C) Cooling antennas with compressed air

* D) Recharging batteries via solar panels

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** FOTA enables centralized remote patching of thousands of distributed cameras, gateways, and handheld radios.

**Q877.** Which key combination in MS Word changes selected text to **ALL CAPS** (`Ctrl + Shift + A`) vs. **Small Caps**?

* A) All Caps: `Ctrl + Shift + A`; Small Caps: `Ctrl + Shift + K`

* B) All Caps: `Ctrl + A`; Small Caps: `Ctrl + K`

* C) All Caps: `Alt + A`; Small Caps: `Alt + K`

* D) All Caps: `Ctrl + U`; Small Caps: `Ctrl + S`

* **Answer:** A

* **Difficulty:** Moderate

* **Explanation:** `Ctrl + Shift + A` toggles All Caps formatting, while `Ctrl + Shift + K` toggles Small Caps.

**Q878.** In MS Excel, what is the purpose of **Goal Seek** vs. **Solver**?

* A) Goal Seek adjusts a **single** input cell to hit a target value; Solver is an advanced optimization add-in that adjusts **multiple** decision variables subject to constraints to maximize or minimize an objective cell

* B) Solver works only on text strings

* C) Goal Seek handles up to 200 variables

* D) Both are chart formatting tools

* **Answer:** A

* **Difficulty:** Moderate

* **Explanation:** Solver performs linear/nonlinear constrained optimization across multiple variables (such as optimizing patrol shift schedules), whereas Goal Seek solves single-variable equations.

**Q879.** Which port is used by **VGA** monitors, and why is VGA considered legacy?

* A) 15-pin D-sub connector; it transmits **analog** RGBHV signals susceptible to noise and lacks audio or modern high-resolution digital support

* B) 24-pin USB-C connector; it only carries audio

* C) 8-pin RJ-45 connector; it only carries Ethernet

* D) 19-pin HDMI connector; it uses fiber optics

* **Answer:** A

* **Difficulty:** Normal

* **Explanation:** VGA (15-pin DE-15) carries analog video signals, superseded by digital DisplayPort, HDMI, and USB-C.

**Q880.** What is **Cache Memory** in a computer system?

* A) Long-term archival storage on magnetic tape

* B) Small, ultra-fast SRAM located inside or close to the CPU that stores frequently accessed instructions and data to bridge the speed gap between the CPU and main DRAM

* C) Virtual memory stored on the hard drive

* D) Temporary deleted files in the Recycle Bin

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Cache memory exploits temporal and spatial locality of reference to serve memory requests in a few CPU clock cycles.

**Q881.** In Windows, what is **Safe Mode**?

* A) A mode that encrypts all files automatically

* B) A diagnostic startup mode that boots Windows using only a minimal set of essential system drivers and services to troubleshoot crashes, bad drivers, or malware

* C) A gaming performance mode

* D) A mode that disables keyboard input

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Safe Mode isolates third-party software and faulty drivers so administrators can repair system issues.

**Q882.** Which protocol is used to send outgoing emails from a mail client to a mail server and between mail servers?

* A) POP3

* B) IMAP

* C) SMTP (Simple Mail Transfer Protocol)

* D) SNMP

* **Answer:** C

* **Difficulty:** Normal

* **Explanation:** SMTP (ports 25, 465, 587) handles outbound email submission and server-to-server mail relay.

**Q883.** In MS Excel, what does the `ISNUMBER(value)` function return?

* A) The square of the number

* B) `TRUE` if the referenced cell contains a numeric value (including dates/times stored as serial numbers), and `FALSE` otherwise

* C) Converts text into a number

* D) Counts numeric cells in a sheet

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** `ISNUMBER` is an information function commonly paired with `SEARCH` or `MATCH` inside `IF` statements to test whether a substring or match was found.

**Q884.** In MS Word, what is a **Section Break** used for?

* A) Deleting half of the document

* B) Dividing a document into independent sections so each section can have its own page orientation (Portrait vs. Landscape), margins, column layout, or header/footer numbering

* C) Inserting a horizontal decorative line

* D) Splitting a table into two rows

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Section breaks isolate page-level layout properties (such as placing one wide landscape table inside an otherwise portrait report).

**Q885.** What does **UPS** battery runtime depend on primarily?

* A) Monitor screen wallpaper color

* B) Battery capacity (Volt-Ampere-Hours / Watt-Hours) and the total electrical power load (Watts) drawn by connected equipment

* C) Keyboard typing speed

* D) Internet download speed

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Higher battery bank capacity and lower connected wattage load extend UPS backup runtime during mains outages.

**Q886.** Which type of printer is ideal for printing continuous multi-part carbon-copy forms (such as logistics receipts or bank challans) because it uses physical impact pins striking an inked ribbon?

* A) Laser Printer

* B) Inkjet Printer

* C) Dot-Matrix Impact Printer

* D) Thermal Dye-Sublimation Printer

* **Answer:** C

* **Difficulty:** Normal

* **Explanation:** Dot-matrix printers are impact printers capable of striking through multi-layer carbonless/carbon forms simultaneously.

**Q887.** In MS Excel, what does the shortcut `Ctrl + 1` open?

* A) Help Menu

* B) The **Format Cells** dialog box

* C) New Workbook

* D) Print Preview

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** `Ctrl + 1` opens the Format Cells dialog (Number, Alignment, Font, Border, Fill, Protection).

**Q888.** What is **Malware** short for?

* A) Malfunctioning Hardware

* B) Malicious Software

* C) Managed Local Warehousing

* D) Manual Layer Firmware

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Malware is an umbrella term encompassing viruses, worms, trojans, ransomware, spyware, and rootkits.

**Q889.** Which Windows command displays the current IP configuration, subnet mask, default gateway, and DNS servers of all network adapters?

* A) `ipconfig /all`

* B) `chkdsk`

* C) `net user`

* D) `tasklist`

* **Answer:** A

* **Difficulty:** Normal

* **Explanation:** `ipconfig /all` displays IPv4/IPv6 addresses, MAC (physical) addresses, DHCP lease info, and DNS servers.

**Q890.** In MS PowerPoint, which key exits a running full-screen Slide Show and returns to the editing view?

* A) `Enter`

* B) `Esc`

* C) `Spacebar`

* D) `Tab`

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Pressing `Esc` terminates Slide Show mode immediately.

**Q891.** What is **Bandwidth** in digital networking?

* A) The physical thickness of an Ethernet cable

* B) The maximum data transfer capacity of a network link or channel, typically measured in bits per second (`Mbps` or `Gbps`)

* C) The distance between two cell towers

* D) The number of pixels on a monitor

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Network bandwidth quantifies maximum bit transmission throughput per unit time.

**Q892.** In MS Word, what does `Ctrl + Shift + L` do?

* A) Aligns text to the left

* B) Applies a standard **Bulleted List** to the selected paragraph(s)

* C) Locks the document

* D) Opens Page Layout

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** `Ctrl + Shift + L` toggles standard bullet points (`Ctrl + L` aligns left).

**Q893.** Which component of a computer system is often called the "brain" of the computer because it fetches, decodes, and executes program instructions?

* A) Hard Disk Drive

* B) Central Processing Unit (CPU)

* C) Power Supply Unit

* D) Motherboard CMOS

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** The CPU executes arithmetic, logic, control, and I/O instructions.

**Q894.** In MS Excel, what is the output of `=ABS(-42.5)`?

* A) `-42.5`

* B) `42.5`

* C) `42`

* D) `-43`

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** `ABS` returns the absolute (non-negative) magnitude of a number.

**Q895.** What is **Biometric Authentication**?

* A) Logging in with a 4-digit PIN

* B) Verifying identity using unique physiological or behavioral human traits such as fingerprints, iris patterns, facial geometry, or voiceprints

* C) Using a physical brass key

* D) Answering an email confirmation link

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Biometrics belong to the "inherence" authentication factor ("something you are").

**Q896.** In MS Word, which view strips away page margins, headers, footers, and images to display text purely as a hierarchical structure of headings and body levels for reorganizing long reports?

* A) Print Layout View

* B) Outline View

* C) Read Mode

* D) Web Layout View

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Outline View lets authors collapse, expand, promote, demote, and drag entire heading sections effortlessly.

## Section C: English (Grammar, Vocabulary, Comprehension)

*Covers NTS Verbal Reasoning, Grammar Correction, Prepositions, Synonyms/Antonyms, Analogies, Idioms, Active/Passive, and Reading Comprehension.*

**Q897.** Choose the correct preposition: "The regional dispatch officer is proficient \_____\_ operating multi-channel radio consoles and GIS mapping software."

* A) at

* B) in

* C) on

* D) for

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** "Proficient in" (or occasionally "at" with gerunds, though "proficient in" is standard formal usage) indicates high skill or expertise in a subject or tool.

**Q898.** Identify the grammatically correct sentence:

* A) The police has apprehended the suspects near the motorway interchange.

* B) The police have apprehended the suspects near the motorway interchange.

* C) The polices have apprehended the suspects near the motorway interchange.

* D) The police was apprehending the suspects near the motorway interchange.

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** "Police" is an unmarked plural noun ("police" never takes `-s`) and always takes a plural verb ("have apprehended").

**Q899.** Select the synonym most nearly similar in meaning to **COGNIZANT**:

* A) Oblivious

* B) Aware

* C) Ignorant

* D) Negligent

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** "Cognizant" means having knowledge or being aware of something ("cognizant of the security risks").

**Q900.** Select the antonym most nearly opposite in meaning to **BENIGN**:

* A) Harmless

* B) Malignant

* C) Gentle

* D) Gracious

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** "Benign" means gentle, harmless, or favorable; "malignant" means harmful, virulent, or malevolent.

**Q901.** Complete the sentence: "No sooner \_____\_ the emergency alert broadcast than all nearby patrol units converged on the sector."

* A) was

* B) had / did (choose **was** for passive "was the emergency alert broadcast")

* C) has

* D) were

* **Answer:** B

* **Difficulty:** Difficult

* **Explanation:** Note that "broadcast" is the unchanged past participle of "broadcast" (`was + subject + past participle` in passive inversion: "No sooner was the emergency alert broadcast than...").

**Q902.** Choose the correct meaning of the idiom **"To cut corners"**:

* A) To take a scenic route

* B) To do something in the easiest, cheapest, or fastest way by sacrificing quality, safety, or thoroughness

* C) To trim excess paper margins

* D) To negotiate a fair compromise

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** "Cutting corners" means bypassing proper procedures or standards to save time or money.

**Q903.** Select the word that is spelled **correctly**:

* A) Embarrassment

* B) Embarassment

* C) Embarrasment

* D) Embarasment

* **Answer:** A

* **Difficulty:** Normal

* **Explanation:** **Embarrassment** contains double `r` and double `s` (`e-m-b-a-r-r-a-s-s-m-e-n-t`).

**Q904.** Identify the error in the sentence: "Every operator and supervisor (A) / are required (B) / to sign the confidentiality agreement (C) / prior to accessing the server room. (D)"

* A) Part A

* B) Part B

* C) Part C

* D) Part D

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** When two singular nouns are joined by "and" preceded by "Every" or "Each," the compound subject is singular and takes "is required."

**Q905.** Choose the correct passive voice: "The automated system flags suspicious license plates immediately."

* A) Suspicious license plates were flagged immediately by the automated system.

* B) Suspicious license plates are flagged immediately by the automated system.

* C) Suspicious license plates are being flagged immediately by the automated system.

* D) Suspicious license plates have been flagged immediately by the automated system.

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Simple present active (`flags`) converts into simple present passive (`are flagged`).

**Q906.** Select the synonym most nearly similar in meaning to **TENACIOUS**:

* A) Yielding

* B) Persistent

* C) Vacillating

* D) Fragile

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** "Tenacious" means holding firmly to a purpose, principle, or grip; persistent and determined.

**Q907.** Select the antonym most nearly opposite in meaning to **SCARCITY**:

* A) Dearth

* B) Abundance

* C) Paucity

* D) Deficiency

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** "Scarcity" (like dearth and paucity) means shortage; "abundance" means plentifulness.

**Q908.** Complete the analogy: **ANEMOMETER : WIND :: \_**\_ : \_**\_**

* A) Barometer : Atmospheric Pressure

* B) Thermometer : Distance

* C) Odometer : Temperature

* D) Seismograph : Humidity

* **Answer:** A

* **Difficulty:** Normal

* **Explanation:** An anemometer measures wind speed; a barometer measures atmospheric pressure.

**Q909.** Fill in the blank: "The cyber forensics team worked tirelessly to \_____\_ the encrypted hard drive recovered from the suspect's residence."

* A) decrypt

* B) obfuscate

* C) redact

* D) abridge

* **Answer:** A

* **Difficulty:** Normal

* **Explanation:** "Decrypt" means converting encrypted ciphertext back into readable plaintext.

**Q910.** Choose the correct preposition: "The new traffic camera network is equipped \_____\_ infrared illuminators for crystal-clear night vision."

* A) by

* B) with

* C) from

* D) at

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** "Equipped with" is the standard collocation meaning supplied with necessary tools or features.

**Q911.** Select the indirect speech: She said, "I will submit the incident log before midnight."

* A) She said that she will submit the incident log before midnight.

* B) She said that she would submit the incident log before midnight.

* C) She said that I would submit the incident log before midnight.

* D) She told that she would submit the incident log before midnight.

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Backshifting past reporting verb ("said") changes pronoun `I` $\rightarrow$ `she` and modal `will` $\rightarrow$ `would`.

**Q912.** Select the synonym most nearly similar in meaning to **IMPECCABLE**:

* A) Defective

* B) Flawless

* C) Mediocre

* D) Dubious

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** "Impeccable" means in accordance with the highest standards; faultless or flawless.

**Q913.** Select the antonym most nearly opposite in meaning to **CONCUR**:

* A) Agree

* B) Dissent

* C) Assent

* D) Acquiesce

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** "Concur" means to be of the same opinion; "dissent" means to hold or express differing opinions.

**Q914.** Identify the one-word substitution for: **"A person who is indifferent to pleasure or pain and endures hardship without complaint."**

* A) Hedonist

* B) Stoic

* C) Cynic

* D) Altruist

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** A "stoic" endures pain, adversity, or stress calmly without showing emotion or complaining.

**Q915.** Choose the grammatically correct sentence:

* A) Neither of the two algorithms are efficient enough for real-time video streams.

* B) Neither of the two algorithms is efficient enough for real-time video streams.

* C) Neither of the two algorithms were efficient enough for real-time video streams.

* D) Neither of the two algorithms have been efficient enough for real-time video streams.

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Singular distributive pronoun "Neither" requires the singular verb "is."

**Q916.** Fill in the blank: "The spokesperson issued a \_____\_ denial, leaving no room for speculation regarding the rumors."

* A) tentative

* B) categorical

* C) vague

* D) half-hearted

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** "Categorical" means unconditionally explicit and direct ("a categorical denial").

**Q917.** Select the synonym most nearly similar in meaning to **ALACRITY**:

* A) Reluctance

* B) Eagerness / Briskness

* C) Apathy

* D) Sluggishness

* **Answer:** B

* **Difficulty:** Difficult

* **Explanation:** "Alacrity" means brisk and cheerful readiness or promptness.

**Q918.** Select the antonym most nearly opposite in meaning to **MITIGATE**:

* A) Assuage

* B) Intensify

* C) Mollify

* D) Temper

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** "Mitigate" reduces severity; "intensify" increases strength or severity.

**Q919.** Choose the correct spelling:

* A) Maintenance

* B) Maintainance

* C) Maintenence

* D) Maintanance

* **Answer:** A

* **Difficulty:** Normal

* **Explanation:** **Maintenance** is spelled `m-a-i-n-t-e-n-a-n-c-e` (note `-ten-`, not `-tain-`).

**Q920.** Identify the part of speech of the bold word: "The **wireless** link remained stable throughout the thunderstorm."

* A) Noun

* B) Adjective

* C) Adverb

* D) Verb

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** "Wireless" modifies the noun "link," functioning as an adjective.

**Q921.** Complete the sentence: "The junior officer is junior \_____\_ the shift commander by five years of service."

* A) than

* B) to

* C) from

* D) with

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Comparative adjectives ending in `-ior` (`junior`, `senior`, `superior`, `inferior`, `prior`) take "to" instead of "than."

**Q922.** What is the meaning of the Latin phrase **"Prima facie"**?

* A) Behind closed doors

* B) Based on the first impression; accepted as correct until proved otherwise

* C) By mutual consent

* D) Out of court

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** "Prima facie" literally means "at first face/sight," referring to evidence sufficient to establish a fact unless rebutted.

**Q923.** Choose the word that best completes the sentence: "Because the suspect used a VPN and encrypted messaging apps, his digital trail remained \_____\_ to basic tracing tools."

* A) conspicuous

* B) elusive

* C) palpable

* D) transparent

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** "Elusive" means difficult to find, catch, or track.

**Q924.** Select the synonym most nearly similar in meaning to **PRUDENT**:

* A) Reckless

* B) Judicious

* C) Rash

* D) Improvident

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Both "prudent" and "judicious" mean acting with or showing care, wisdom, and foresight for the future.

**Q925.** Identify the error in the sentence: "If I was (A) / the network architect, (B) / I would deploy redundant fiber rings (C) / across all critical intersections. (D)"

* A) Part A (Subjunctive mood requires "If I were")

* B) Part B

* C) Part C

* D) Part D

* **Answer:** A

* **Difficulty:** Normal

* **Explanation:** Hypothetical or counterfactual `if`-clauses require the past subjunctive "were" ("If I were...") in formal standard English.

**Q926.** Choose the correct preposition: "The new software patch is compatible \_____\_ all existing dispatch workstations."

* A) to

* B) with

* C) for

* D) upon

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** "Compatible with" is the fixed prepositional collocation.

**Q927.** Complete the sentence: "Scarcely had the rain stopped \_____\_ the maintenance crew climbed the tower to inspect the microwave dish."

* A) than

* B) when

* C) then

* D) while

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** "Scarcely... when" is the mandatory correlative pair.

**Q928.** Select the antonym most nearly opposite in meaning to **VOLATILE**:

* A) Unstable

* B) Stable / Constant

* C) Erratic

* D) Mercurial

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** "Volatile" means liable to change rapidly and unpredictably; "stable" is its direct opposite.

**Q929.** Choose the correct meaning of the idiom **"To hit the nail on the head"**:

* A) To cause accidental damage

* B) To describe or identify the exact cause of a situation or problem accurately

* C) To work as a carpenter

* D) To miss an opportunity completely

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** "Hitting the nail on the head" means pinpointing an issue or truth with exact precision.

**Q930.** Fill in the blank: "Mathematics, along with computer science and statistics, \_____\_ the analytical foundation of modern data science."

* A) form

* B) forms

* C) are forming

* D) have formed

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** Parenthetical phrases introduced by "along with," "as well as," or "together with" do not alter the grammatical number of the main singular subject ("Mathematics" $\rightarrow$ "forms").

#### Reading Comprehension Passage (Q931 – Q938)

*Read the following passage carefully and answer the questions below:*

> In emergency dispatch operations, every second between call initiation and field unit arrival can determine the preservation of life and property. Modern Computer-Aided Dispatch (CAD) platforms integrate Automatic Location Identification (ALI) with Geographic Information Systems (GIS) to pinpoint a caller's coordinates instantaneously on a digital map, even when a distressed citizen is unfamiliar with nearby street names. Once an incident is logged, CAD algorithms evaluate real-time Automatic Vehicle Location (AVL) GPS telemetry from patrolling units, factoring in one-way streets, live traffic congestion, and unit availability to recommend the optimal responder. By automating spatial calculations that previously required manual radio queries, CAD empowers Police Communication Officers to focus on calm caller interrogation, critical threat assessment, and accurate tactical briefing of en-route officers.

**Q931.** According to the passage, what is the primary benefit of integrating ALI with GIS in a CAD system?

* A) It automatically repairs broken cellular towers

* B) It pinpoints an emergency caller's location on a digital map immediately, even if the caller does not know nearby street names

* C) It records voice calls onto cassette tapes

* D) It replaces field patrol officers with drones

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** The second sentence states that ALI + GIS pinpoints a caller's coordinates instantaneously on a digital map even when the caller is unfamiliar with street names.

**Q932.** Which factors do CAD algorithms evaluate when recommending the optimal patrol unit?

* A) Officer seniority and vehicle fuel brand

* B) Real-time GPS location (AVL), one-way streets, live traffic congestion, and unit availability

* C) Weather forecasts for the following month

* D) The caller's mobile carrier billing plan

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Sentence three lists AVL GPS telemetry, one-way streets, live traffic congestion, and unit availability.

**Q933.** How does CAD automation improve the human role of the Police Communication Officer?

* A) It allows the officer to ignore incoming phone calls

* B) By handling spatial calculations automatically, it frees the officer to focus on calm caller interrogation, threat assessment, and tactical briefing

* C) It eliminates the need for radio communication with field units

* D) It reduces the number of cameras in the city

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** The final sentence notes CAD frees PCOs to concentrate on calm interrogation, threat assessment, and tactical briefing.

**Q934.** What does the acronym **AVL** stand for in the passage?

* A) Automated Video Licensing

* B) Automatic Vehicle Location

* C) Audio Volume Limiter

* D) Auxiliary Virtual Link

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** The passage explicitly defines AVL as "Automatic Vehicle Location."

**Q935.** As used in the passage, the word **"interrogation"** in "calm caller interrogation" most nearly means:

* A) Hostile cross-examination of a criminal suspect

* B) Structured, systematic questioning to gather vital factual details about the emergency

* C) Disconnecting the call abruptly

* D) Translating foreign languages

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** In dispatch terminology, caller interrogation refers to structured, methodical questioning to extract essential facts (location, nature of threat, weapons, injuries).

**Q936.** Which problem previously slowed down dispatch before automated CAD/AVL integration?

* A) Excessive internet bandwidth

* B) Having to perform spatial location and unit-proximity checks via manual radio queries

* C) Too many emergency helplines

* D) Lack of electricity in police stations

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** The text mentions "automating spatial calculations that previously required manual radio queries."

**Q937.** The word **"optimal"** in the third sentence is closest in meaning to:

* A) Furthest

* B) Most favorable or best suited

* C) Slowest

* D) Random

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** "Optimal" means best or most advantageous under given constraints.

**Q938.** What is the overall tone and focus of the passage?

* A) Critical of modern software in policing

* B) Informative—explaining how CAD, GIS, and AVL technologies streamline emergency dispatch and support human decision-making

* C) Focused on criminal trial procedures

* D) Historical account of 19th-century telegraphy

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** The passage objectively explains how integrated dispatch technologies reduce response latency while enhancing PCO focus.

## Section D: Artificial Intelligence

*Covers Knowledge Representation, Search, Supervised/Unsupervised ML, Deep Learning, Computer Vision, NLP, and AI Ethics.*

**Q939.** In Heuristic Search, what makes a heuristic function $h(n)$ **Consistent (Monotonic)**?

* A) $h(n)$ is always negative

* B) For every node $n$ and every successor $n'$ generated by action $a$, $h(n) \le c(n, a, n') + h(n')$ (triangle inequality), which also guarantees admissibility

* C) $h(n)$ equals the exact depth of the tree

* D) $h(n)$ ignores edge weights

* **Answer:** B

* **Difficulty:** Difficult

* **Explanation:** Consistency ensures $f(n) = g(n) + h(n)$ is non-decreasing along any path, guaranteeing $A^*$ optimality on general graphs without re-expanding closed nodes.

**Q940.** Which knowledge representation formalism stores structured domain facts as subject-predicate-object triples (`(Vehicle_ABC123, spotted_at, Liberty_Roundabout)`) to support multi-hop semantic reasoning?

* A) Convolutional Kernel

* B) Knowledge Graph / Semantic Network

* C) Confusion Matrix

* D) Hash Bucket

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Knowledge graphs represent entities and their semantic relations as graph triples, enabling relational inference and entity resolution.

**Q941.** In Decision Trees (such as CART), what metric measures node impurity as $1 - \sum_{i=1}^{C} p_i^2$ and is computationally faster than Entropy because it avoids logarithmic calculations?

* A) Information Gain

* B) Gini Impurity

* C) Mean Squared Error

* D) Kullback-Leibler Divergence

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Gini Impurity evaluates the probability of misclassifying a randomly chosen element if labeled according to the node's class distribution, without computing $\log_2$.

**Q942.** What is **Support Vector Machine's (SVM)** primary geometric objective when finding a separating hyperplane between two classes?

* A) Minimizing the number of support vectors to zero

* B) Maximizing the **margin** (perpendicular distance) between the decision hyperplane and the nearest training points of each class (the support vectors)

* C) Passing the hyperplane through the mean of all points

* D) Minimizing training time to $O(1)$

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Maximizing the margin improves out-of-sample generalization by creating the widest possible buffer between classes.

**Q943.** In K-Nearest Neighbors (KNN), why is **feature scaling** (normalization/standardization) mandatory before computing distances?

* A) KNN cannot accept floating-point numbers

* B) Unscaled features with large numeric ranges (e.g., annual income in rupees) will completely dominate Euclidean distance calculations over small-range features (e.g., age in years)

* C) Feature scaling eliminates the need to choose $K$

* D) KNN uses decision tree splits internally

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Distance-based algorithms (KNN, K-Means, SVM with RBF kernel) rely on metric distances sensitive to coordinate scales.

**Q944.** Why is KNN referred to as a **Lazy Learner** (Instance-Based Learner)?

* A) It achieves very low accuracy on all datasets

* B) It performs virtually no model training upfront, simply storing the training dataset in memory and deferring distance computations until inference/query time

* C) It skips preprocessing steps automatically

* D) It stops training after one epoch

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Lazy learners store training instances and generalize only when a test query arrives, resulting in $O(1)$ training time but slower inference on large datasets.

**Q945.** In Deep Learning, what is **Gradient Clipping** used to prevent during the training of Recurrent Neural Networks (RNNs) or Transformers?

* A) Vanishing gradients

* B) Exploding gradients—rescaling gradient vectors whenever their norm exceeds a threshold so parameter updates do not diverge to `NaN`

* C) Overfitting on validation images

* D) Slow disk I/O

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** Gradient clipping caps gradient norms (`torch.nn.utils.clip_grad_norm_`), preventing massive destabilizing weight updates in deep or recurrent networks.

**Q946.** In Convolutional Neural Networks, what is a **$1 \times 1$ Convolution** (Pointwise Convolution, popularized by GoogLeNet/ResNet/MobileNet) primarily used for?

* A) Increasing image width and height by $2\times$

* B) Cross-channel dimensionality reduction/projection and introducing non-linearity while drastically reducing parameter count and FLOPs

* C) Blurring image edges

* D) Converting audio to text

* **Answer:** B

* **Difficulty:** Difficult

* **Explanation:** A $1 \times 1$ filter acts as a per-pixel fully connected layer across channel depth, compressing channel dimensions before expensive $3 \times 3$ spatial convolutions.

**Q947.** Which lightweight CNN architecture family uses **Depthwise Separable Convolutions** to run real-time object detection and facial recognition efficiently on low-power edge cameras and mobile devices?

* A) VGG-19

* B) MobileNet

* C) AlexNet

* D) GPT-4

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** MobileNet factorizes standard convolutions into depthwise spatial filtering and $1 \times 1$ pointwise channel combination, cutting computation by 8–9x for edge inference.

**Q948.** In Natural Language Processing, what is **Subword Tokenization** (such as Byte-Pair Encoding — BPE, or WordPiece)?

* A) Splitting sentences only at periods

* B) Decomposing rare or compound words into frequent subword units while keeping common words intact, eliminating Out-Of-Vocabulary (`OOV`) errors with a compact vocabulary

* C) Removing all punctuation marks

* D) Translating words into ASCII hex codes

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** BPE/WordPiece balances character-level flexibility with word-level semantics, gracefully handling unseen words and morphological variations.

**Q949.** What is **Self-Supervised Learning** in modern foundation models (LLMs and Vision Transformers)?

* A) Training models with zero compute hardware

* B) Generating supervisory training targets automatically from the unlabeled input data itself (such as predicting masked words in BERT or next tokens in GPT) without expensive manual human annotation

* C) Having humans label every pixel manually

* D) Running K-Means on SQL tables

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Self-supervised pre-training unlocks vast unannotated internet text and video corpora to learn rich general representations.

**Q950.** In Reinforcement Learning, what is the difference between **On-Policy** (e.g., SARSA, PPO) and **Off-Policy** (e.g., Q-Learning, DQN) algorithms?

* A) On-policy methods learn the value of the exact policy currently being executed (including exploration actions), whereas off-policy methods learn the optimal target policy while following a separate exploratory behavior policy

* B) Off-policy methods require no environment rewards

* C) On-policy methods only work on board games

* D) There is no algorithmic distinction

* **Answer:** A

* **Difficulty:** Difficult

* **Explanation:** Off-policy algorithms like Q-Learning update toward $\max_{a'} Q(s', a')$ regardless of exploratory actions taken, enabling experience replay buffers.

**Q951.** What is **Experience Replay** in Deep Q-Networks (DQN)?

* A) Re-watching surveillance footage manually

* B) Storing past transitions $(s_t, a_t, r_t, s_{t+1})$ in a replay buffer and sampling random mini-batches during training to break temporal correlations and reuse rare experiences

* C) Deleting old neural network checkpoints

* D) Running validation tests twice

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** Random sampling from a replay buffer decorrelates sequential observations, stabilizing gradient descent in deep reinforcement learning.

**Q952.** In Computer Vision, what is **Instance Segmentation** compared to **Semantic Segmentation**?

* A) Instance segmentation classifies only background pixels

* B) Semantic segmentation assigns every pixel a class label (e.g., all cars share one mask), whereas Instance segmentation additionally distinguishes and masks **each individual object instance** separately (`Car_1`, `Car_2`, `Car_3`)

* C) Instance segmentation works only on black-and-white images

* D) Semantic segmentation outputs bounding boxes only

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Models like Mask R-CNN and YOLOv8-seg perform instance segmentation, isolating individual overlapping vehicles or pedestrians.

**Q953.** What is **Cosine Annealing** in deep learning training schedules?

* A) Cooling GPU heatsinks with liquid nitrogen

* B) Gradually decaying the learning rate following a smooth half-cosine curve from an initial high value down to near zero over training epochs to settle into flatter, better-generalizing minima

* C) Computing cosine similarity between loss values

* D) Removing bias terms from linear layers

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** Cosine learning rate schedules (often paired with linear warmup) smoothly reduce step sizes during late training without abrupt drops.

**Q954.** In AI Governance and Safety, what is **Model Drift (Concept Drift / Data Drift)** in production systems?

* A) Physically moving a server rack to another room

* B) Degradation of a deployed model's predictive accuracy over time because real-world input distributions or underlying relationships shift away from the historical training distribution (e.g., new vehicle plate designs or changing traffic patterns)

* C) Increasing model accuracy automatically without retraining

* D) Compressing model weights onto an SSD

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Continuous MLOps monitoring detects data/concept drift and triggers timely model retraining on fresh operational data.

**Q955.** What is **Quantization** (e.g., converting `FP32` weights to `INT8` or `INT4`) in Edge AI deployment?

* A) Increasing model parameter count by $4\times$

* B) Reducing the numerical precision of model weights and activations from 32-bit floating-point to lower-bit integers to shrink memory footprint, lower power draw, and accelerate inference on edge NPUs/CPUs

* C) Adding random Gaussian noise to test images

* D) Splitting datasets into train/test folds

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** `INT8` quantization reduces model size by $4\times$ and accelerates matrix multiplication dramatically on edge AI accelerators with minimal accuracy loss.

**Q956.** Which search algorithm is optimal when edge costs are uniform and bidirectional search is feasible—searching simultaneously forward from the start state and backward from the goal state until the two frontiers meet?

* A) Greedy Best-First Search

* B) Bidirectional Search

* C) Hill Climbing

* D) Depth-Limited DFS

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Bidirectional search reduces time and space complexity from $O(b^d)$ down to $O(b^{d/2})$ by meeting in the middle.

**Q957.** In Natural Language Processing, what is **Sentiment Analysis**?

* A) Translating audio into text

* B) Classifying the subjective emotional polarity or attitude expressed in text (e.g., Positive, Negative, Neutral, or Urgent Distress)

* C) Extracting dates and timestamps from logs

* D) Counting total words in a paragraph

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Sentiment analysis gauges public feedback polarity or caller emotional urgency across text streams.

**Q958.** What is **Federated Learning** in privacy-preserving AI?

* A) Uploading all raw citizen video feeds to a single public cloud server

* B) Training a shared global ML model collaboratively across decentralized edge nodes or regional centers where each node trains locally on its private data and shares **only encrypted model weight updates/gradients**, never raw sensitive data

* C) Running SQL queries across multiple databases

* D) Training models without gradient descent

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** Federated Learning preserves data sovereignty and citizen privacy by keeping sensitive local data on-premise while aggregating global intelligence.

**Q959.** In Binary Classification neural networks, which loss function pairs directly with a single **Sigmoid** output neuron?

* A) Categorical Cross-Entropy

* B) Binary Cross-Entropy (BCE Loss)

* C) Mean Absolute Error

* D) Cosine Embedding Loss

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Binary Cross-Entropy $-[y \log(\hat{y}) + (1 - y)\log(1 - \hat{y})]$ is the standard maximum-likelihood loss for binary probabilistic classification.

## Section E: Data Sciences

*Covers Statistical Inference, Probability Theory, Experimental Design, Feature Engineering, Big Data Processing, and Data Visualization.*

**Q960.** If two events $A$ and $B$ are **statistically independent**, what does $P(A \cap B)$ equal?

* A) $P(A) + P(B)$

* B) $P(A) \cdot P(B)$

* C) $P(A) - P(B)$

* D) $0$

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Independence means knowing $B$ occurred provides zero information about $A$: $P(A \mid B) = P(A)$, hence $P(A \cap B) = P(A)P(B)$.

**Q961.** What is the **Law of Large Numbers (LLN)** in probability and statistics?

* A) Small samples always match population parameters

* B) As the number of independent, identically distributed trials $n$ increases, the sample average converges almost surely toward the true theoretical expected value ($\mu$)

* C) Larger datasets always contain more outliers

* D) Variance increases proportionally with sample size

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** LLN guarantees empirical sample averages stabilize around the true population expectation as sample size grows.

**Q962.** In a **Confidence Interval** (e.g., a $95\%$ confidence interval for average ambulance response time is $[6.2, 6.8]$ minutes), what is the correct frequentist statistical interpretation?

* A) There is a $95\%$ probability that a single future ambulance takes between $6.2$ and $6.8$ minutes

* B) If we repeated the sampling procedure many times and constructed a $95\%$ confidence interval from each sample, approximately $95\%$ of those intervals would contain the true unknown population mean $\mu$

* C) $95\%$ of all recorded trips fell between $6.2$ and $6.8$ minutes

* D) There is a $5\%$ chance the sample mean was miscalculated

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** In frequentist statistics, the population parameter $\mu$ is fixed; the $95\%$ confidence level describes the long-run capture rate of the interval estimation procedure.

**Q963.** What is **p-hacking (Data Dredging)** in empirical data analysis?

* A) Encrypting statistical datasets

* B) Selectively analyzing, filtering, or testing numerous hypotheses until finding a spurious pattern with $p < 0.05$ without correcting for multiple comparisons, inflating false-positive discoveries

* C) Using Python instead of R

* D) Removing duplicate rows during ETL

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Testing 20 unrelated hypotheses at $\alpha = 0.05$ yields an expected $20 \times 0.05 = 1$ false positive purely by chance; Bonferroni or Benjamini-Hochberg (FDR) corrections control multiple-testing inflation.

**Q964.** Which statistical test checks whether a sample comes from a **normally distributed** population?

* A) Chi-Square Contingency Test

* B) Shapiro-Wilk Test (or Kolmogorov-Smirnov / Anderson-Darling Test)

* C) Paired $t$-test

* D) Mann-Whitney $U$ Test

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** The Shapiro-Wilk test evaluates normality against the null hypothesis that the sample was drawn from a normal distribution.

**Q965.** In Time Series analysis, what does the **Autocorrelation Function (ACF)** measure?

* A) Correlation between two completely unrelated datasets

* B) The linear correlation of a time series with lagged versions of itself ($y_t$ vs. $y_{t-k}$) across different lag intervals $k$

* C) Spatial distance between weather stations

* D) Missing value percentages per column

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** ACF and Partial ACF (PACF) identify serial correlation patterns and guide parameter selection $(p, d, q)$ for ARIMA models.

**Q966.** What is **Target Encoding (Mean Encoding)** for high-cardinality categorical variables, and what key risk must be mitigated when applying it?

* A) Replacing each category with the mean of the target variable for that category; must use out-of-fold cross-validation and smoothing to prevent severe **target data leakage and overfitting**

* B) Converting numbers into text labels

* C) Dropping the target column before training

* D) Scaling target values between $-1$ and $+1$

* **Answer:** A

* **Difficulty:** Difficult

* **Explanation:** Computing target statistics inside cross-validation folds with Bayesian smoothing prevents rare categories from memorizing target values.

**Q967.** In Outlier Detection, using the **Interquartile Range (IQR)** rule, a data point $x$ is conventionally flagged as a mild outlier if:

* A) $x < Q_1 - 1.5 \times \text{IQR}$ or $x > Q_3 + 1.5 \times \text{IQR}$

* B) $x < \text{Mean}$ or $x > \text{Median}$

* C) $x = 0$

* D) $x$ lies between $Q_1$ and $Q_3$

* **Answer:** A

* **Difficulty:** Normal

* **Explanation:** Tukey's fences define outliers outside $[Q_1 - 1.5\,\text{IQR},\; Q_3 + 1.5\,\text{IQR}]$ robustly without assuming normality.

**Q968.** Which tree-based unsupervised anomaly detection algorithm isolates anomalies quickly by randomly selecting a feature and a random split value, exploiting the property that anomalies require **fewer random splits (shorter path lengths)** to be isolated from normal points?

* A) Isolation Forest

* B) Random Forest Regressor

* C) K-Means++

* D) Linear Discriminant Analysis

* **Answer:** A

* **Difficulty:** Moderate

* **Explanation:** Isolation Forest isolates sparse outliers near the root of random partition trees in linear $O(n)$ time without computing pairwise distance matrices.

**Q969.** What is **Data Warehousing's** **Slowly Changing Dimension (SCD) Type 2**?

* A) Overwriting old attribute values with new values without keeping history

* B) Preserving full historical versions of dimension records by inserting a new row with effective start/end timestamps and a current-record flag whenever an attribute changes (e.g., an officer transferring districts)

* C) Deleting historical records every 30 days

* D) Storing dimensions in plain text files

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** SCD Type 2 maintains accurate point-in-time historical reporting by versioning dimension rows with `valid_from`, `valid_to`, and `is_current` columns.

**Q970.** In Distributed Data Processing (such as Apache Spark), what is **Data Skew** during a `GROUP BY` or `JOIN` shuffle operation?

* A) When all worker nodes finish at the exact same millisecond

* B) When one or a few partition keys (e.g., `NULL` or a mega-city like `"Lahore"`) contain disproportionately massive numbers of rows compared to other keys, causing a single straggler executor task to bottleneck the entire cluster job

* C) When data is encrypted with AES

* D) When CSV headers are missing

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** Data skew overloads individual executor partitions; salting skewed keys distributes hot keys evenly across cluster workers.

**Q971.** Which evaluation metric for binary classifiers summarizes performance across **all possible classification thresholds** by plotting True Positive Rate (Recall) against False Positive Rate?

* A) Mean Absolute Error (MAE)

* B) ROC-AUC (Area Under the Receiver Operating Characteristic Curve)

* C) R-Squared ($R^2$)

* D) Silhouette Coefficient

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** The ROC curve plots $\text{TPR}$ vs. $\text{FPR}$ across thresholds from $1.0$ to $0.0$; its AUC equals the probability that the classifier ranks a randomly chosen positive instance higher than a randomly chosen negative instance.

**Q972.** When evaluating a model on a **severely imbalanced** dataset (e.g., $0.1\%$ positive fraud/crime alerts), why is **PR-AUC (Precision-Recall AUC)** often more informative than **ROC-AUC**?

* A) ROC-AUC cannot be computed on binary labels

* B) ROC-AUC incorporates True Negatives in $\text{FPR} = \frac{\text{FP}}{\text{FP} + \text{TN}}$, which stays artificially tiny when $\text{TN}$ is huge, whereas PR-AUC focuses directly on minority-class Precision and Recall

* C) PR-AUC ignores False Positives

* D) PR-AUC always equals $1.0$

* **Answer:** B

* **Difficulty:** Difficult

* **Explanation:** Large True Negative counts dilute FPR in ROC curves, making PR-AUC a sharper diagnostic for rare-event detection.

**Q973.** What is **Survivorship Bias** in data analysis?

* A) Over-sampling the minority class

* B) Drawing distorted conclusions by analyzing only the entities/cases that passed a selection filter ("survived") while overlooking those that dropped out or went unrecorded

* C) Using median instead of mean

* D) Splitting data chronologically

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Classic survivorship bias occurs when failing cases are missing from the dataset (e.g., evaluating police response speed solely on resolved calls while excluding dropped/unanswered calls).

**Q974.** In Data Visualization, which chart type is best suited for showing the **distribution** (shape, modality, skewness, and density) of a single continuous numerical variable?

* A) Histogram or Kernel Density Estimate (KDE) Plot

* B) Pie Chart

* C) Radar Chart

* D) Stacked Area Chart

* **Answer:** A

* **Difficulty:** Normal

* **Explanation:** Histograms bin continuous values into intervals and KDE plots estimate smooth probability density curves, revealing skew and multimodality clearly.

**Q975.** What does **ETL Data Profiling** accomplish before building analytical pipelines?

* A) Buying cloud servers

* B) Inspecting source datasets systematically to discover column data types, null rates, cardinality, value distributions, anomalies, and referential integrity issues

* C) Training deep neural networks

* D) Printing charts onto paper

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Data profiling diagnoses data quality and schema realities upfront before designing transformation rules.

**Q976.** In Linear Regression, what is **Ridge Regression ($L_2$)** specifically effective at stabilizing?

* A) Missing categorical labels

* B) Coefficient estimates in the presence of **multicollinearity** among correlated predictors by adding $\lambda I$ to $X^T X$, making the matrix well-conditioned and invertible

* C) Non-linear image pixels

* D) Binary classification targets

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** Originally invented to handle ill-conditioned/collinear design matrices, Ridge regression shrinks correlated coefficients smoothly and reduces variance.

**Q977.** What is **Monte Carlo Simulation** in quantitative risk and operational modeling (such as simulating Safe City patrol dispatch coverage)?

* A) Sorting records alphabetically

* B) Estimating complex probabilistic outcomes by running thousands of repeated random samples from input probability distributions and analyzing the resulting distribution of outcomes

* C) Compressing SQL backups

* D) Drawing static flowcharts

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Monte Carlo methods approximate intractable integrals and system uncertainty distributions via repeated stochastic sampling.

**Q978.** In SQL analytics, what does the `NTILE(4)` window function do when ordered by response time?

* A) Deletes the bottom 4 rows

* B) Divides the ordered result set into 4 roughly equal-sized buckets (quartiles `1, 2, 3, 4`)

* C) Multiplies every value by 4

* D) Returns only the top 4 rows

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** `NTILE(n)` partitions ordered rows into $n$ ranked percentile buckets (e.g., `NTILE(4)` for quartiles, `NTILE(10)` for deciles).

**Q979.** What is **Data Lineage** in enterprise data governance?

* A) The age of the database administrator

* B) End-to-end tracking of data's origin, movement, transformations, and dependencies from raw ingestion sources through downstream reports and ML models

* C) Deleting old audit logs

* D) Compressing tables into ZIP archives

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Data lineage provides auditability, root-cause error tracing, and impact analysis across complex data pipelines.

**Q980.** Which statistical measure quantifies the **linear** covariance between two variables normalized by the product of their standard deviations, bounding the value strictly between $-1$ and $+1$?

* A) Euclidean Distance

* B) Pearson Correlation Coefficient ($r$)

* C) Chi-Square Statistic

* D) Mean Squared Error

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** $r = \frac{\text{Cov}(X, Y)}{\sigma_X \sigma_Y} \in [-1, +1]$ provides a scale-invariant measure of linear correlation.

## Section F: General Knowledge (Pakistan Affairs & Current Affairs)

*Covers Pakistan Studies, Geography, Constitutional Law, Policing & Safe Cities, Science/Economy, and Regional/World Affairs.*

**Q981.** Who served as the first Governor-General of Pakistan from August 15, 1947, until his passing on September 11, 1948?

* A) Khawaja Nazimuddin

* B) Quaid-e-Azam Muhammad Ali Jinnah

* C) Ghulam Muhammad

* D) Iskander Mirza

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Quaid-e-Azam Muhammad Ali Jinnah took oath as Pakistan's first Governor-General on August 15, 1947.

**Q982.** Which historic mosque in Lahore, built by Mughal Emperor Aurangzeb Alamgir in 1673, stands directly opposite Lahore Fort?

* A) Wazir Khan Mosque

* B) Badshahi Mosque

* C) Faisal Mosque

* D) Shah Jahan Mosque

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Badshahi Mosque in Lahore was commissioned by Aurangzeb in 1671 and completed in 1673.

**Q983.** Which mountain peak in Pakistan is famously nicknamed the **"Killer Mountain"** due to its extreme climbing difficulty and sits at the western anchor of the Himalayas in Diamer District, Gilgit-Baltistan?

* A) K2

* B) Nanga Parbat ($8,126\text{ m}$)

* C) Rakaposhi

* D) Tirich Mir

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Nanga Parbat ($8,126\text{ m}$) is the ninth-highest mountain in the world and the westernmost eight-thousander of the Himalayas.

**Q984.** Which national highway in Pakistan—the longest national highway in the country at approximately $1,819\text{ km}$—connects Karachi with Torkham via Lahore, Rawalpindi, and Peshawar?

* A) M-2 Motorway

* B) N-5 National Highway (Grand Trunk Road / Karachi–Torkham Highway)

* C) N-35 (Karakoram Highway)

* D) M-5 Motorway

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** The N-5 stretches $1,819\text{ km}$ across Sindh, Punjab, and Khyber Pakhtunkhwa from Karachi to Torkham.

**Q985.** In Pakistan's parliamentary system, which article of the 1973 Constitution grants the Supreme Court of Pakistan **Original Jurisdiction** in inter-governmental disputes and enforcement of Fundamental Rights of public importance?

* A) Article 184

* B) Article 199

* C) Article 25

* D) Article 6

* **Answer:** A

* **Difficulty:** Moderate

* **Explanation:** Article 184 confers original jurisdiction on the Supreme Court (`Article 184(1)` for federal/provincial disputes; `Article 184(3)` for fundamental rights enforcement), whereas Article 199 governs High Court writ jurisdiction.

**Q986.** Which pass in Balochistan connects Quetta with Sibi and the Indus plains, serving as a vital strategic rail and road corridor?

* A) Khyber Pass

* B) Bolan Pass

* C) Khunjerab Pass

* D) Babusar Pass

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** The Bolan Pass cuts through the Toba Kakar Range in Balochistan, linking Sibi with Quetta.

**Q987.** What is the primary mandate of the **Punjab Safe Cities Authority's Intelligent Traffic Management System (ITMS)** and **E-Challan** infrastructure?

* A) Collecting provincial agricultural land revenue

* B) Automated detection of traffic violations (red-light running, overspeeding, lane violations, helmet non-compliance) using ANPR and radar cameras to improve road safety and discipline

* C) Issuing international driver permits

* D) Operating intercity railway trains

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** PSCA's ITMS uses automated camera analytics and ANPR linked with Excise & Taxation vehicle registries to issue electronic traffic citations and monitor congestion.

**Q988.** Which city in Khyber Pakhtunkhwa is famous for the historic **Qissa Khwani Bazaar** and sits near the eastern entrance of the Khyber Pass?

* A) Abbottabad

* B) Peshawar

* C) Mardan

* D) Swat

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Peshawar, the provincial capital of Khyber Pakhtunkhwa, is home to the historic Qissa Khwani Bazaar.

**Q989.** Which glacier in the Karakoram Range of Gilgit-Baltistan is the longest glacier in Pakistan (approx. $76\text{ km}$) and the second-longest glacier in the world's non-polar regions?

* A) Baltoro Glacier

* B) Siachen Glacier

* C) Biafo Glacier

* D) Batura Glacier

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Siachen Glacier ($76\text{ km}$) is the longest glacier in the Karakoram (second-longest non-polar glacier globally after Tajikistan's Fedchenko Glacier).

**Q990.** Who was the first woman Prime Minister of Pakistan and the first woman elected to lead a Muslim-majority nation?

* A) Fatima Jinnah

* B) Benazir Bhutto

* C) Begum Ra'ana Liaquat Ali Khan

* D) Hina Rabbani Khar

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Benazir Bhutto took oath as Prime Minister of Pakistan in December 1988.

**Q991.** Which Pakistani national bank serves as the central bank of Pakistan, formulating monetary policy, regulating commercial banks, and managing foreign exchange reserves?

* A) National Bank of Pakistan (NBP)

* B) State Bank of Pakistan (SBP)

* C) Habib Bank Limited (HBL)

* D) Allied Bank Limited (ABL)

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Inaugurated by Quaid-e-Azam on July 1, 1948, the State Bank of Pakistan is the country's central bank.

**Q992.** Which international organization, headquartered in Geneva, Switzerland, administers global trade rules and resolves trade disputes among member states?

* A) IMF

* B) World Trade Organization (WTO)

* C) World Bank

* D) OECD

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Established in 1995 (succeeding GATT), the WTO is headquartered in Geneva, Switzerland.

**Q993.** In Pakistan's constitutional history, which President promulgated the **1962 Constitution**, introducing a presidential form of government and the Basic Democracies system?

* A) Iskander Mirza

* B) Field Marshal Muhammad Ayub Khan

* C) General Yahya Khan

* D) Zulfikar Ali Bhutto

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Ayub Khan enacted the 1962 Constitution on June 8, 1962.

**Q994.** Which barrage on the Indus River is located near Mianwali in Punjab and links the Indus with the Jhelum River via the Chashma-Jhelum Link Canal?

* A) Sukkur Barrage

* B) Chashma Barrage

* C) Kotri Barrage

* D) Guddu Barrage

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Chashma Barrage in Mianwali District regulates Indus water flows and feeds the Thal and Chashma-Jhelum link canals.

**Q995.** Which regional organization of eight South Asian nations (Afghanistan, Bangladesh, Bhutan, India, Maldives, Nepal, Pakistan, Sri Lanka) has its Secretariat in Kathmandu, Nepal?

* A) ASEAN

* B) SAARC (South Asian Association for Regional Cooperation)

* C) ECO (Economic Cooperation Organization)

* D) GCC

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Founded in December 1985 in Dhaka, SAARC maintains its permanent Secretariat in Kathmandu, Nepal.

**Q996.** What is the name of the famous fort built by Sher Shah Suri near Jhelum in Punjab, inscribed as a UNESCO World Heritage Site?

* A) Attock Fort

* B) Rohtas Fort (Qila Rohtas)

* C) Bala Hisar Fort

* D) Kot Diji Fort

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Built in the 1540s by Sher Shah Suri near Dina, Jhelum, Rohtas Fort is a UNESCO World Heritage Site.

**Q997.** Which Pakistani technology initiative launched by the State Bank of Pakistan provides instant, low-cost, interoperable digital retail payments across banks and mobile wallets using CNIC or mobile numbers?

* A) SWIFT

* B) Raast

* C) SEPA

* D) FedNow

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Raast is Pakistan's first instant peer-to-peer and merchant digital payment system operated by the State Bank of Pakistan.

**Q998.** Which strait separates Asia from North America at their closest point (between Russia and Alaska) and connects the Arctic Ocean with the Bering Sea?

* A) Strait of Malacca

* B) Bering Strait

* C) Strait of Gibraltar

* D) Sunda Strait

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** The Bering Strait separates Russia and Alaska by roughly $82\text{ km}$ at its narrowest point.

**Q999.** In which city of Punjab is the **Pakistan Military Academy (PMA)** NOT located—where IS the Pakistan Military Academy located?

* A) Rawalpindi

* B) Kakul, Abbottabad (Khyber Pakhtunkhwa)

* C) Sargodha

* D) Risalpur

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** The Pakistan Military Academy (PMA) is located at Kakul, Abbottabad in Khyber Pakhtunkhwa.

**Q1000.** Which international treaty or convention governs civil aviation safety, airspace sovereignty, and international air navigation standards via **ICAO**?

* A) Warsaw Pact

* B) Chicago Convention (Convention on International Civil Aviation, 1944)

* C) Kyoto Protocol

* D) Vienna Convention

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Signed in 1944, the Chicago Convention established the International Civil Aviation Organization (ICAO, headquartered in Montreal).

*End of Set 4 (MCQs 751–1,000). Ready for the final Set 5 (MCQs 1,001–1,250) upon your prompt.*