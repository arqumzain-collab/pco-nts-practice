# Punjab Safe Cities Authority (PSCA) — Police Communication Officer (PCO)

## NTS Practice Test Bank — Set 2 of 5 (MCQs 251–500)

**Exam Alignment:** PSCA PCO Syllabus, NTS Analytical/Subject Pattern, HEC 16-Year Computing & Telecom Outlines (BCS, BBIT, BS Telecom, MCS, MSc IT, MBA-IT), and MS Office Suite.

**Difficulty Progression:** Normal (40%) $\rightarrow$ Moderate (40%) $\rightarrow$ Difficult/Scenario-Based (20%).

**Formatting Standard:** Structured Markdown for direct JSON/Web-App parser ingestion (Zero overlap with Set 1).

### Distribution Matrix (Set 2: 250 Questions)

| Section | Core Area | Official Weightage | Normalized Share | Questions in Set 2 | 
| ----- | ----- | ----- | ----- | ----- | 
| **Section A** | Information Technology & Telecom (HEC Core) | 40% | 33.3% | Q251 – Q334 (84 MCQs) | 
| **Section B** | Basic Computer Knowledge & MS Office | 30% | 25.0% | Q335 – Q396 (62 MCQs) | 
| **Section C** | English (Grammar, Vocabulary, Comprehension) | 20% | 16.7% | Q397 – Q438 (42 MCQs) | 
| **Section D** | Artificial Intelligence | 10% | 8.3% | Q439 – Q459 (21 MCQs) | 
| **Section E** | Data Sciences | 10% | 8.3% | Q460 – Q480 (21 MCQs) | 
| **Section F** | General Knowledge (Pakistan & Current Affairs) | 10% | 8.3% | Q481 – Q500 (20 MCQs) | 

## Section A: Information Technology & Telecom (HEC 16-Year Core)

*Covers Telecommunications, Digital Signal Processing, Enterprise Networking, Operating Systems, Databases, Software Engineering, Algorithms, and Cybersecurity.*

**Q251.** According to the Shannon-Hartley theorem, what is the maximum channel capacity $C$ of a noisy communication channel with bandwidth $B$ and signal-to-noise ratio $\text{SNR}$?

* A) $C = 2B \log_2(1 + \text{SNR})$

* B) $C = B \log_2(1 + \text{SNR})$

* C) $C = B \log_{10}(1 + \text{SNR})$

* D) $C = \frac{B}{2} \log_2(\text{SNR})$

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** The Shannon-Hartley theorem defines the theoretical upper bound on error-free data rate over an AWGN channel as $C = B \log_2(1 + S/N)$ bits per second.

**Q252.** In Pulse Code Modulation (PCM), increasing the number of quantization bits per sample by 1 bit improves the Signal-to-Quantization-Noise Ratio (SQNR) by approximately how many decibels?

* A) $1.5\text{ dB}$

* B) $3.0\text{ dB}$

* C) $6.02\text{ dB}$

* D) $10.0\text{ dB}$

* **Answer:** C

* **Difficulty:** Difficult

* **Explanation:** For uniform quantization, $\text{SQNR}_{\text{dB}} \approx 6.02n + 1.76\text{ dB}$, meaning each additional bit adds roughly $6.02\text{ dB}$ of dynamic range.

**Q253.** Which line coding scheme guarantees a voltage transition in the middle of every bit period, thereby providing self-clocking synchronization and zero DC component?

* A) Unipolar NRZ

* B) Polar NRZ-L

* C) Manchester Encoding

* D) AMI (Alternate Mark Inversion)

* **Answer:** C

* **Difficulty:** Normal

* **Explanation:** Manchester encoding represents bits using mid-bit transitions (high-to-low or low-to-high), ensuring clock recovery and eliminating DC wander.

**Q254.** In wireless cellular networks, what phenomenon occurs when a mobile receiver picks up multiple copies of the transmitted signal arriving via reflected paths at slightly different times?

* A) Near-Far Effect

* B) Multipath Fading (Inter-Symbol Interference)

* C) Doppler Compression

* D) Thermal Drift

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Reflection, diffraction, and scattering cause delayed signal replicas to interfere constructively or destructively at the receiver antenna.

**Q255.** Which multiple access technology separates users in the same frequency band and time slot by assigning each user a unique orthogonal spreading code?

* A) FDMA

* B) TDMA

* C) CDMA

* D) OFDMA

* **Answer:** C

* **Difficulty:** Normal

* **Explanation:** Code Division Multiple Access (CDMA) uses orthogonal pseudo-random spreading codes (such as Walsh codes) so multiple transmissions share the exact same spectrum simultaneously.

**Q256.** In optical fiber systems, which type of fiber has a small core diameter (approx. $8\text{–}10\,\mu\text{m}$) and eliminates modal dispersion for long-haul Safe City backbone links?

* A) Step-Index Multimode Fiber

* B) Graded-Index Multimode Fiber

* C) Single-Mode Fiber (SMF)

* D) Plastic Optical Fiber (POF)

* **Answer:** C

* **Difficulty:** Normal

* **Explanation:** Single-Mode Fiber allows only one fundamental propagation mode of laser light, eliminating intermodal dispersion over multi-kilometer distances.

**Q257.** What is the administrative distance (AD) of an internal OSPF route on standard enterprise routers (e.g., Cisco IOS)?

* A) 90

* B) 100

* C) 110

* D) 120

* **Answer:** C

* **Difficulty:** Moderate

* **Explanation:** Standard Administrative Distances are: Connected (0), Static (1), EIGRP (90), OSPF (110), IS-IS (115), RIP (120).

**Q258.** Which protocol allows multiple routers on a LAN segment to share a single virtual IP address so that a standby router seamlessly takes over if the active default gateway fails?

* A) LLDP

* B) VRRP / HSRP

* C) CDP

* D) IGMP

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** Virtual Router Redundancy Protocol (VRRP) and Hot Standby Router Protocol (HSRP) provide first-hop gateway redundancy via a virtual IP/MAC pair.

**Q259.** In TCP/IP networking, what is the purpose of the TCP `URG` flag and Urgent Pointer?

* A) To immediately terminate an idle socket

* B) To inform the receiving TCP stack that specific out-of-band data in the stream should be prioritized

* C) To negotiate the Maximum Segment Size (MSS)

* D) To acknowledge receipt of a SYN packet

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** When `URG=1`, the Urgent Pointer indicates the end of urgent data so the receiving application can process it without waiting for buffered normal stream bytes.

**Q260.** Why does IPv6 eliminate header checksum calculation at intermediate routers, unlike IPv4?

* A) IPv6 packets cannot experience bit errors on fiber links

* B) Data-link layers (Ethernet/Wi-Fi) and transport layers (TCP/UDP) already perform checksum validation, reducing router processing latency

* C) IPv6 uses ARP instead of checksums

* D) IPv6 headers are encrypted by default with AES

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** Removing the IP-layer header checksum avoids recalculating the checksum at every hop when the Hop Limit (TTL) decrements, accelerating hardware packet forwarding.

**Q261.** Which ICMPv6 mechanism replaces ARP in IPv6 networks to resolve link-layer MAC addresses and detect duplicate addresses?

* A) DHCPv6 Relay

* B) Neighbor Discovery Protocol (NDP)

* C) IGMPv3

* D) RIPng

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** NDP uses ICMPv6 Neighbor Solicitation (NS) and Neighbor Advertisement (NA) messages for address resolution, router discovery, and DAD.

**Q262.** In DNS architecture, which resource record type maps an alias domain name to its canonical (true) domain name?

* A) `A` record

* B) `AAAA` record

* C) `CNAME` record

* D) `PTR` record

* **Answer:** C

* **Difficulty:** Normal

* **Explanation:** Canonical Name (`CNAME`) records alias one domain name to another, whereas `PTR` performs reverse IP-to-hostname lookups.

**Q263.** Which email retrieval protocol synchronizes folders and message states across multiple client devices by keeping emails stored on the server?

* A) POP3

* B) SMTP

* C) IMAP4

* D) MIME

* **Answer:** C

* **Difficulty:** Normal

* **Explanation:** Internet Message Access Protocol (IMAP4, TCP port 143/993) manages mail directly on the server, unlike POP3 which typically downloads and deletes messages.

**Q264.** In SNMP (Simple Network Management Protocol), what is an asynchronous notification sent by a managed network device (such as a core switch) to the Network Management System (NMS) when an interface goes down?

* A) `SNMP GetRequest`

* B) `SNMP Trap`

* C) `SNMP SetRequest`

* D) `MIB Walk`

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** An SNMP Trap is an unsolicited alert pushed from an agent to the NMS upon critical events without waiting for polling.

**Q265.** In relational database design, Boyce-Codd Normal Form (BCNF) requires that for every non-trivial functional dependency $X \rightarrow Y$:

* A) $Y$ must be a prime attribute

* B) $X$ must be a superkey of the relation

* C) $X$ and $Y$ must both be composite keys

* D) No foreign keys exist in the table

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** BCNF is stricter than 3NF and demands that the determinant $X$ of every non-trivial functional dependency $X \rightarrow Y$ be a candidate key or superkey.

**Q266.** Given a relation $R(A, B, C, D)$ with functional dependencies $F = \{A \rightarrow B, B \rightarrow C, C \rightarrow D\}$, what is the candidate key of $R$?

* A) $A$

* B) $AB$

* C) $BC$

* D) $ABCD$

* **Answer:** A

* **Difficulty:** Moderate

* **Explanation:** Computing the attribute closure $A^+ = \{A, B, C, D\}$ derives all attributes in $R$, making $A$ the sole minimal candidate key.

**Q267.** Which concurrency control protocol uses two distinct phases—a Growing Phase (acquiring locks) and a Shrinking Phase (releasing locks)—to guarantee conflict serializability?

* A) Timestamp Ordering

* B) Two-Phase Locking (2PL)

* C) Optimistic Concurrency Control

* D) Shadow Paging

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Two-Phase Locking (2PL) ensures conflict serializability by prohibiting a transaction from acquiring any new lock once it has released its first lock.

**Q268.** In RDBMS query optimization, which join algorithm is most efficient when joining two very large unsorted tables on an equality predicate without existing indexes?

* A) Nested Loop Join

* B) Hash Join

* C) Cartesian Cross Join

* D) Index Seek Join

* **Answer:** B

* **Difficulty:** Difficult

* **Explanation:** Hash Join builds an in-memory hash table on the smaller build input and probes it with the larger input in $O(M + N)$ linear time.

**Q269.** What is a "Covering Index" in SQL databases?

* A) An index that encrypts all columns in a table

* B) A composite index that includes all columns requested by a query, allowing the engine to satisfy the query purely from the index without reading table data pages

* C) A primary key automatically clustered on disk

* D) A full-text search index on `BLOB` columns

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** A covering index eliminates expensive table lookups (bookmark/key lookups) because every column in `SELECT`, `WHERE`, and `ORDER BY` resides in the index leaf nodes.

**Q270.** In Operating Systems, what are the four Coffman conditions that must hold **simultaneously** for a deadlock to occur?

* A) Mutual Exclusion, Hold and Wait, No Preemption, Circular Wait

* B) Starvation, Paging, Preemption, Context Switching

* C) Mutual Exclusion, Thrashing, Round Robin, Aging

* D) Semaphore Lock, Spinlock, Interrupt, Deadlock

* **Answer:** A

* **Difficulty:** Normal

* **Explanation:** Breaking any one of the four Coffman conditions (Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait) prevents deadlocks.

**Q271.** Which page replacement algorithm suffers from **Belady's Anomaly**, where increasing the number of physical page frames can paradoxically increase the number of page faults?

* A) Least Recently Used (LRU)

* B) Optimal (OPT)

* C) First-In, First-Out (FIFO)

* D) Clock (Second-Chance)

* **Answer:** C

* **Difficulty:** Moderate

* **Explanation:** FIFO is not a stack algorithm, so allocating more frames can alter eviction order unfavorably and cause higher page faults on certain reference strings.

**Q272.** In Unix/Linux process management, what does the `fork()` system call return to the **child** process upon successful creation?

* A) The child's own Process ID (PID)

* B) `0`

* C) `-1`

* D) The parent's Process ID (PPID)

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** `fork()` returns `0` to the newly created child process, the child's positive PID to the parent process, and `-1` on failure.

**Q273.** What is the primary difference between a **Process** and a **Thread** within the same application?

* A) Threads have separate virtual address spaces, whereas processes share heap memory

* B) Threads within the same process share code, data, heap, and open files, while maintaining independent stacks, registers, and program counters

* C) Processes can run on multi-core CPUs, whereas threads cannot

* D) Context switching between processes is faster than between threads

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Threads are lightweight execution units sharing the parent process's address space and OS resources while keeping private execution state (PC, registers, stack).

**Q274.** Which synchronization primitive uses an integer counter and two atomic operations (`wait()`/`P` and `signal()`/`V`) to coordinate access to a pool of $N$ identical resources?

* A) Binary Mutex

* B) Counting Semaphore

* C) Condition Variable

* D) Read-Write Spinlock

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** A counting semaphore initialized to $N$ allows up to $N$ threads concurrent access before blocking subsequent callers.

**Q275.** What is the time complexity of building a binary heap from an unsorted array of $n$ elements using the bottom-up Floyd's heapify algorithm?

* A) $O(n \log n)$

* B) $O(n)$

* C) $O(\log n)$

* D) $O(n^2)$

* **Answer:** B

* **Difficulty:** Difficult

* **Explanation:** Although inserting $n$ elements sequentially takes $O(n \log n)$, bottom-up heap construction sums heights across levels to converge to strict $O(n)$ linear time.

**Q276.** Which sorting algorithm is **stable**, guarantees $O(n \log n)$ worst-case time complexity, and requires $O(n)$ auxiliary space?

* A) HeapSort

* B) QuickSort

* C) MergeSort

* D) Selection Sort

* **Answer:** C

* **Difficulty:** Normal

* **Explanation:** MergeSort recursively divides arrays and merges sorted halves stably in guaranteed $O(n \log n)$ time using $O(n)$ extra memory.

**Q277.** In graph theory, which algorithm finds a Minimum Spanning Tree (MST) by sorting all edges by weight and greedily adding the lightest edge that does not form a cycle (using Disjoint Set Union)?

* A) Prim's Algorithm

* B) Kruskal's Algorithm

* C) Bellman-Ford Algorithm

* D) Floyd-Warshall Algorithm

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Kruskal's algorithm sorts edges globally and uses Union-Find (Disjoint Set Union) to build the MST in $O(E \log E)$ time.

**Q278.** Which shortest-path algorithm can detect negative-weight cycles in a directed graph?

* A) Dijkstra's Algorithm

* B) Bellman-Ford Algorithm

* C) Breadth-First Search

* D) $A^*$ Search

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** Bellman-Ford relaxes all edges $V - 1$ times; if any edge can still be relaxed on the $V$-th pass, a negative-weight cycle exists.

**Q279.** What is the maximum number of nodes in a complete binary tree of height $h$ (where root height is $0$)?

* A) $2^h - 1$

* B) $2^{h+1} - 1$

* C) $2^h$

* D) $2h + 1$

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Summing nodes at each level from $0$ to $h$: $\sum_{i=0}^{h} 2^i = 2^{h+1} - 1$.

**Q280.** In Object-Oriented Programming, what is **Polymorphism** achieved through method overriding at runtime called?

* A) Compile-time (Static) Polymorphism

* B) Dynamic Method Dispatch (Runtime Polymorphism)

* C) Operator Overloading

* D) Template Instantiation

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Dynamic dispatch resolves overridden virtual method calls at runtime based on the actual object type via the vtable.

**Q281.** Which SOLID principle advises splitting large, monolithic interfaces into smaller, client-specific interfaces so classes are not forced to implement unused methods?

* A) Open/Closed Principle

* B) Interface Segregation Principle (ISP)

* C) Dependency Inversion Principle

* D) Single Responsibility Principle

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** ISP prevents "fat interfaces" by decomposing capabilities into cohesive, role-specific interfaces.

**Q282.** Which behavioral design pattern defines a one-to-many dependency so that when one object changes state, all its dependents are notified and updated automatically?

* A) Singleton

* B) Observer

* C) Decorator

* D) Strategy

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** The Observer (Publish-Subscribe) pattern notifies subscribed listeners automatically whenever the subject's state mutates.

**Q283.** In Software Engineering, what does **Cyclomatic Complexity** $V(G)$ measure?

* A) Total lines of comments in a source file

* B) The number of linearly independent execution paths through a program's control flow graph

* C) Memory leaks per thousand lines of code

* D) Database table normalization depth

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** McCabe's Cyclomatic Complexity ($V(G) = E - N + 2P$) quantifies branching logic and determines the minimum number of test cases required for branch coverage.

**Q284.** Which software maintenance category involves modifying software after delivery to adapt it to a changed environment (such as upgrading OS or database drivers)?

* A) Corrective Maintenance

* B) Adaptive Maintenance

* C) Perfective Maintenance

* D) Preventive Maintenance

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Corrective fixes bugs; Adaptive adjusts to environmental/platform changes; Perfective adds new features/enhancements; Preventive improves future maintainability.

**Q285.** In DevOps and CI/CD pipelines, what is a **Blue-Green Deployment**?

* A) Deploying code only on weekends

* B) Maintaining two identical production environments where traffic is switched instantaneously from the active (Blue) environment to the newly updated (Green) environment

* C) Running unit tests on developer laptops

* D) Encrypting Docker images with RSA keys

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** Blue-Green deployment achieves near-zero downtime releases and instantaneous rollback capability by shifting router/load-balancer traffic between two parallel environments.

**Q286.** Which cryptographic protocol establishes a shared secret key securely over an insecure public channel using modular exponentiation, without transmitting the secret itself?

* A) SHA-256

* B) Diffie-Hellman Key Exchange

* C) MD5

* D) Base64

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Diffie-Hellman relies on the computational hardness of the Discrete Logarithm Problem to derive a shared session key over an untrusted network.

**Q287.** In TLS 1.3, what security property ensures that even if a server's long-term private key is compromised in the future, past recorded encrypted sessions cannot be decrypted?

* A) Non-repudiation

* B) Perfect Forward Secrecy (PFS)

* C) Salted Hashing

* D) Steganography

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** TLS 1.3 mandates ephemeral Diffie-Hellman (ECDHE) key exchanges so every session generates unique, temporary session keys discarded after the session ends.

**Q288.** Which type of SQL Injection occurs when the application does not return database errors or query output directly on the web page, forcing the attacker to infer data via true/false responses or time delays?

* A) In-band Error-based SQLi

* B) Blind SQL Injection (Boolean-based / Time-based)

* C) Union-based SQLi

* D) DOM-based XSS

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** Blind SQLi extracts information bit-by-bit by observing subtle HTTP behavioral changes or `SLEEP()` response delays.

**Q289.** What is the primary defense against Cross-Site Request Forgery (CSRF) attacks in web applications?

* A) Disabling CSS stylesheets

* B) Validating unique, unpredictable anti-CSRF synchronizer tokens and setting `SameSite` cookie attributes

* C) Compressing HTML responses with Gzip

* D) Using HTTP instead of HTTPS

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** Anti-CSRF tokens verify that state-changing requests originate from the authenticated user's own session rather than a malicious third-party site.

**Q290.** In Computer Architecture, what is the purpose of **DMA (Direct Memory Access)**?

* A) Allowing the CPU to execute floating-point math faster

* B) Allowing high-speed I/O peripherals to transfer data blocks directly to/from main memory without continuous CPU intervention

* C) Converting virtual addresses to cache tags

* D) Increasing L1 cache associativity

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** The DMA controller takes over the system bus to move bulk I/O data directly into RAM, interrupting the CPU only upon transfer completion.

**Q291.** How many bits are required to represent any decimal number up to $999$ in pure unsigned binary?

* A) 8 bits

* B) 9 bits

* C) 10 bits

* D) 12 bits

* **Answer:** C

* **Difficulty:** Normal

* **Explanation:** $2^9 = 512$ (max 511), whereas $2^{10} = 1024$ (max 1023), so 10 bits are required.

**Q292.** What is the 2's complement 8-bit binary representation of the decimal number `-18`?

* A) `10010010`

* B) `11101110`

* C) `11101101`

* D) `00010010`

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** $+18 = 00010010_2$. Invert bits: `11101101`. Add $1$: `11101110`.

**Q293.** Which sequential logic circuit acts as a 1-bit memory element that changes state only on the rising or falling edge of a clock signal?

* A) Multiplexer

* B) Decoder

* C) Edge-Triggered Flip-Flop

* D) Half Adder

* **Answer:** C

* **Difficulty:** Normal

* **Explanation:** Unlike level-sensitive latches, edge-triggered flip-flops sample inputs strictly at clock transitions, enabling synchronous digital circuits.

**Q294.** In Linux systems, which command displays real-time dynamic statistics on running processes, CPU load, and memory consumption?

* A) `ls -la`

* B) `top` / `htop`

* C) `grep`

* D) `touch`

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** `top` and `htop` provide an interactive real-time view of system resource utilization and active processes.

**Q295.** Which Linux directory conventionally contains variable runtime files such as system logs (`/var/log`), mail spools, and print queues?

* A) `/etc`

* B) `/bin`

* C) `/var`

* D) `/dev`

* **Answer:** C

* **Difficulty:** Normal

* **Explanation:** `/var` holds variable data that changes continuously during system operation, including `/var/log` security and syslog files.

**Q296.** In RESTful API design, which status code indicates that a new resource was successfully created as a result of a `POST` request?

* A) `200 OK`

* B) `201 Created`

* C) `204 No Content`

* D) `304 Not Modified`

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** `201 Created` confirms successful resource creation and typically includes a `Location` header pointing to the new URI.

**Q297.** What is **gRPC**, and what serialization format does it use by default for high-performance microservices communication?

* A) A legacy SOAP protocol using XML

* B) Google's high-performance RPC framework over HTTP/2 using Protocol Buffers (Protobuf) binary serialization

* C) A JavaScript browser DOM API using JSON

* D) A wireless sensor routing protocol

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** gRPC runs over HTTP/2 and uses compact binary Protocol Buffers, offering low-latency, strongly typed inter-service communication.

**Q298.** In Kubernetes orchestration, what is the smallest deployable unit of computing that encapsulates one or more tightly coupled containers sharing network and storage namespaces?

* A) Node

* B) Pod

* C) Cluster

* D) Ingress

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** A Kubernetes Pod wraps one or more containers sharing the same IP address, localhost interface, and mounted volumes.

**Q299.** In telecommunications, what is the function of a **Duplexer** in a two-way police radio transceiver or cellular base station?

* A) To double the battery voltage

* B) To allow a single antenna to be shared simultaneously for both transmitting and receiving without the transmitter damaging the sensitive receiver

* C) To convert digital voice into Morse code

* D) To encrypt SMS messages

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** A duplexer isolates the high-power transmitter path from the low-noise receiver front-end on a shared antenna using frequency-selective filters.

**Q300.** What does **DTMF** stand for in telephony signaling?

* A) Digital Trunk Modulation Frequency

* B) Dual-Tone Multi-Frequency

* C) Dynamic Time Multiplexing Frame

* D) Direct Transmission Mobile Format

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** DTMF generates a pair of simultaneous voice-band sine waves (one high-group, one low-group frequency) whenever a telephone keypad digit is pressed.

**Q301.** In satellite communications, at what approximate altitude above the Earth's equator do Geostationary (GEO) satellites orbit?

* A) $500\text{ km}$

* B) $2,000\text{ km}$

* C) $35,786\text{ km}$

* D) $100,000\text{ km}$

* **Answer:** C

* **Difficulty:** Normal

* **Explanation:** At $35,786\text{ km}$ above the equator, a satellite's orbital period matches Earth's sidereal rotation ($23\text{h } 56\text{m } 4\text{s}$), appearing stationary relative to ground antennas.

**Q302.** Which spread-spectrum technique rapidly switches a carrier across many frequency channels using a pseudo-random sequence known to both transmitter and receiver?

* A) DSSS (Direct-Sequence Spread Spectrum)

* B) FHSS (Frequency-Hopping Spread Spectrum)

* C) OFDM

* D) ASK

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** FHSS (used in Bluetooth and tactical military/police radios) hops across narrowband channels rapidly to resist narrowband interference and jamming.

**Q303.** In Ethernet LANs, what mechanism is used by CSMA/CD after a collision is detected to schedule retransmission delays?

* A) Round-Robin Polling

* B) Binary Exponential Backoff Algorithm

* C) Token Passing

* D) Sliding Window Flow Control

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** After $c$ collisions (up to 10), a station waits a random integer number of slot times chosen uniformly from $[0, 2^c - 1]$.

**Q304.** What is the subnet mask in dotted-decimal notation corresponding to a `/22` CIDR prefix?

* A) `255.255.248.0`

* B) `255.255.252.0`

* C) `255.255.254.0`

* D) `255.255.240.0`

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** `/22` has 22 ones: `11111111.11111111.11111100.00000000` $\rightarrow$ `255.255.252.0` ($128+64+32+16+8+4 = 252$).

**Q305.** Which protocol operates at TCP port 22 to provide encrypted remote terminal login and secure file transfers (`SCP`/`SFTP`)?

* A) Telnet

* B) SSH (Secure Shell)

* C) FTP

* D) RDP

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** SSH (port 22) replaces insecure plaintext Telnet (port 23) with cryptographically authenticated and encrypted sessions.

**Q306.** In network security, what is **Port Knocking**?

* A) Flooding all 65,535 TCP ports with SYN packets

* B) A stealth authentication method that opens a firewall port only after a client sends connection attempts to a secret sequence of closed ports

* C) Scanning a subnet with Nmap

* D) Disabling ICMP ping replies

* **Answer:** B

* **Difficulty:** Difficult

* **Explanation:** Port knocking keeps administrative services (like SSH) invisible to port scanners until the pre-shared sequence of packets triggers a dynamic firewall rule.

**Q307.** What is the purpose of **RAID 5** in enterprise storage servers?

* A) Pure striping with zero fault tolerance

* B) Full disk mirroring across two drives

* C) Block-level striping with distributed parity across at least 3 disks, surviving a single drive failure

* D) Dual distributed parity surviving two simultaneous drive failures

* **Answer:** C

* **Difficulty:** Moderate

* **Explanation:** RAID 5 distributes parity blocks across all member disks (minimum 3), balancing storage efficiency $(N-1)/N$ with single-disk fault tolerance (RAID 6 handles two failures).

**Q308.** In SQL, what does a `LEFT OUTER JOIN` return when a row in the left table has no matching row in the right table?

* A) It omits the left table row from the output

* B) It includes the left table row and fills all columns from the right table with `NULL`

* C) It raises a foreign key constraint error

* D) It duplicates the previous matched row

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** `LEFT JOIN` preserves all rows from the left relation, padding unmatched right-side attributes with `NULL`.

**Q309.** Which SQL window function assigns a unique sequential integer to rows within a partition without gaps, even when two rows have identical `ORDER BY` values?

* A) `RANK()`

* B) `DENSE_RANK()`

* C) `ROW_NUMBER()`

* D) `NTILE()`

* **Answer:** C

* **Difficulty:** Moderate

* **Explanation:** `ROW_NUMBER()` numbers rows strictly `1, 2, 3, 4...` regardless of ties, whereas `RANK()` leaves gaps (`1, 1, 3`) and `DENSE_RANK()` does not leave gaps (`1, 1, 2`).

**Q310.** In Database Management Systems, what is a **Materialized View**?

* A) A virtual table whose SQL query executes dynamically every time it is referenced

* B) A database object that physically stores the precomputed query result set on disk and refreshes it periodically

* C) An encrypted database backup file

* D) A graphical ER schema diagram

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** Unlike standard views, materialized views persist query results physically to accelerate complex analytical aggregations at the cost of storage and refresh overhead.

**Q311.** Which sorting or searching paradigm solves complex problems by breaking them into overlapping subproblems and storing subproblem results in a table to avoid redundant recomputation?

* A) Divide and Conquer

* B) Dynamic Programming (Memoization / Tabulation)

* C) Greedy Method

* D) Backtracking

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Dynamic Programming exploits optimal substructure and overlapping subproblems via top-down memoization or bottom-up tabulation.

**Q312.** What is the worst-case time complexity of inserting an element into a Red-Black Tree with $n$ nodes?

* A) $O(1)$

* B) $O(\log n)$

* C) $O(n)$

* D) $O(n \log n)$

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Red-Black Trees maintain a height bounded by $2 \log_2(n+1)$, ensuring $O(\log n)$ search, insertion, and deletion.

**Q313.** In compiler design, which phase checks whether the token stream conforms to the context-free grammar rules of the programming language and builds a parse tree / AST?

* A) Lexical Analysis (Scanner)

* B) Syntax Analysis (Parser)

* C) Semantic Analysis

* D) Code Optimization

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** The Syntax Analyzer (Parser) verifies grammatical structure and generates an Abstract Syntax Tree (AST).

**Q314.** Which UML relationship represents a strong "whole-part" ownership where the child object cannot exist independently of the parent object (e.g., a Room inside a Building)?

* A) Association

* B) Aggregation (hollow diamond)

* C) Composition (filled diamond)

* D) Dependency (dashed arrow)

* **Answer:** C

* **Difficulty:** Moderate

* **Explanation:** Composition (filled diamond) enforces lifecycle dependency: destroying the container destroys its composed parts.

**Q315.** In Agile estimation, what unit is commonly used by Scrum teams to estimate the relative effort, complexity, and uncertainty of user stories rather than exact hours?

* A) Function Points

* B) Story Points (often using Fibonacci sequence)

* C) Lines of Code (LOC)

* D) Gantt Milestones

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Story points measure relative complexity and effort, frequently using modified Fibonacci numbers (`1, 2, 3, 5, 8, 13`).

**Q316.** Which network protocol is used by routers to dynamically join or leave IP multicast groups on a local subnet (for example, streaming live Safe City CCTV feeds to multiple operator consoles)?

* A) ICMP

* B) IGMP (Internet Group Management Protocol)

* C) BGP

* D) RADIUS

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** IGMP manages IPv4 multicast group memberships between hosts and adjacent multicast routers.

**Q317.** In Wi-Fi networks (IEEE 802.11), what problem does the RTS/CTS (Request to Send / Clear to Send) handshake solve?

* A) IP address exhaustion

* B) The Hidden Node Problem in wireless CSMA/CA

* C) Weak password encryption

* D) Slow DNS resolution

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** RTS/CTS reserves the wireless medium and updates the Network Allocation Vector (NAV) of nearby stations that cannot hear the transmitting node directly.

**Q318.** What does **RADIUS** stand for in enterprise network authentication, and what three AAA functions does it provide?

* A) Remote Authentication Dial-In User Service; Authentication, Authorization, and Accounting

* B) Rapid Access Data Interface System; Availability, Auditing, and Archiving

* C) Routing And Dynamic IP User Standard; Addressing, Allocation, and Access

* D) Regional Automated Dispatch Unified System; Alerting, Analysis, and Action

* **Answer:** A

* **Difficulty:** Normal

* **Explanation:** RADIUS centralizes AAA (Authentication, Authorization, and Accounting) for network access servers, VPNs, and 802.1X wireless switches.

**Q319.** Which type of firewall tracks the state of active network connections (such as TCP handshakes) and dynamically permits return traffic belonging to established sessions?

* A) Stateless Packet Filter

* B) Stateful Inspection Firewall

* C) Air-Gap Proxy

* D) Layer 1 Repeater

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Stateful firewalls maintain a state table of active sessions, filtering packets based on connection context rather than isolated static rules.

**Q320.** In IPsec VPNs, which protocol provides **both** data origin authentication/integrity AND payload confidentiality (encryption)?

* A) AH (Authentication Header)

* B) ESP (Encapsulating Security Payload)

* C) GRE (Generic Routing Encapsulation)

* D) L2TP

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** AH provides authentication and integrity only (no encryption), whereas ESP provides confidentiality (encryption) plus optional authentication and anti-replay protection.

**Q321.** In computer memory hierarchy, which type of RAM is built using six-transistor flip-flop cells, does not require periodic refreshing, and is used for CPU L1/L2/L3 caches?

* A) DRAM

* B) SRAM

* C) SDRAM

* D) VRAM

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Static RAM (SRAM) retains data as long as power is applied without refresh cycles, offering ultra-low latency for on-die CPU caches.

**Q322.** What is **Endianness** in computer architecture?

* A) The maximum clock frequency of a processor

* B) The byte ordering (Big-Endian vs. Little-Endian) in which multi-byte data words are stored in memory

* C) The termination resistor on a SCSI bus

* D) The end-of-file marker in ASCII

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Big-Endian stores the most significant byte at the lowest memory address (used in network byte order), while Little-Endian stores the least significant byte first (x86/ARM).

**Q323.** In Python programming, which built-in collection type is **immutable**, ordered, and hashable (allowing it to serve as a dictionary key)?

* A) `list`

* B) `dict`

* C) `tuple`

* D) `set`

* **Answer:** C

* **Difficulty:** Normal

* **Explanation:** Tuples are immutable sequences; if all elements inside a tuple are immutable, the tuple is hashable and valid as a `dict` key.

**Q324.** What is the output of the Python expression `[x**2 for x in range(5) if x % 2 == 1]`?

* A) `[0, 4, 16]`

* B) `[1, 9]`

* C) `[1, 9, 25]`

* D) `[1, 4, 9, 16]`

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** `range(5)` produces `0, 1, 2, 3, 4`. Odd values (`x % 2 == 1`) are `1` and `3`, whose squares are `[1, 9]`.

**Q325.** In Web Development, what is **CORS** (Cross-Origin Resource Sharing)?

* A) A CSS grid layout specification

* B) An HTTP-header-based browser security mechanism that controls how web pages from one origin can access resources hosted on a different origin

* C) A database replication strategy

* D) A server-side caching proxy

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** CORS relaxes the browser's Same-Origin Policy safely via headers like `Access-Control-Allow-Origin`.

**Q326.** Which fiber-optic connector type features a compact push-pull latching mechanism with a $1.25\text{ mm}$ ferrule and is the modern standard for SFP/SFP+ transceivers?

* A) ST (Straight Tip)

* B) LC (Lucent Connector)

* C) BNC

* D) RJ-11

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** The LC connector's small form-factor ($1.25\text{ mm}$ ferrule) allows high port density on modern SFP/SFP+ switches and routers.

**Q327.** In cellular mobile networks, what is a **Handover (Handoff)**?

* A) Disconnecting a call due to low balance

* B) Transferring an ongoing voice or data session seamlessly from one cell tower (base station) to an adjacent cell as the user moves

* C) Upgrading a prepaid SIM to postpaid

* D) Replacing a faulty fiber patch cord

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Handover maintains call/session continuity across cell boundaries without user interruption.

**Q328.** Which database indexing structure is optimized for write-heavy workloads (such as high-speed sensor/log ingestion) by buffering writes in an in-memory memtable and flushing immutable sorted files to disk?

* A) B-Tree

* B) LSM-Tree (Log-Structured Merge-Tree)

* C) Bitmap Index

* D) Hash Bucket

* **Answer:** B

* **Difficulty:** Difficult

* **Explanation:** LSM-Trees (used in RocksDB, Cassandra, and InfluxDB) convert random writes into sequential append-only SSTable flushes, maximizing write throughput.

**Q329.** In Software Engineering, what does **MTTR** stand for in system reliability and SLA metrics?

* A) Maximum Transmission Transfer Rate

* B) Mean Time To Repair / Recovery

* C) Multi-Threaded Task Router

* D) Minimum Threshold Trigger Response

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** MTTR measures the average time required to diagnose, repair, and restore a failed component or service back to normal operation.

**Q330.** Which cryptographic hash algorithm produces a 256-bit digest and is part of the SHA-2 family?

* A) MD5

* B) SHA-1

* C) SHA-256

* D) CRC32

* **Answer:** C

* **Difficulty:** Normal

* **Explanation:** SHA-256 generates a 256-bit (32-byte / 64-hex-character) cryptographic digest resistant to collision attacks.

**Q331.** In Linux networking, which modern command-line tool replaces deprecated `ifconfig` and `route` for viewing and configuring network interfaces and routing tables?

* A) `ip` (from `iproute2`, e.g., `ip addr`, `ip route`)

* B) `chmod`

* C) `fdisk`

* D) `systemctl`

* **Answer:** A

* **Difficulty:** Normal

* **Explanation:** The `ip` utility from the `iproute2` suite is the modern standard for managing Linux interfaces, IP addresses, ARP neighbors, and policy routing.

**Q332.** What is **Zero Trust Architecture (ZTA)** in enterprise cybersecurity?

* A) Disabling all firewalls inside the corporate LAN

* B) A security model based on "never trust, always verify," requiring strict identity verification and least-privilege access for every user and device regardless of network location

* C) Trusting all traffic originating from internal RFC 1918 IP addresses

* D) Relying solely on perimeter antivirus software

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Zero Trust eliminates implicit trust based on physical or network perimeter location, enforcing continuous authentication, micro-segmentation, and least privilege.

**Q333.** In telecommunications, what is **Jitter**?

* A) Total propagation delay from sender to receiver

* B) Variation in packet arrival times (latency variance) across a network, which degrades real-time VoIP and video quality

* C) Maximum channel bandwidth in Hertz

* D) Signal amplification in repeaters

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Jitter is the fluctuation in end-to-end packet latency; VoIP systems use jitter buffers to smooth out uneven packet arrival.

**Q334.** Which bitwise operator in C/C++/Java/Python returns `1` in each bit position where the corresponding bits of **either** operand are `1`, but **not both**?

* A) Bitwise AND (`&`)

* B) Bitwise OR (`|`)

* C) Bitwise XOR (`^`)

* D) Bitwise NOT (`~`)

* **Answer:** C

* **Difficulty:** Normal

* **Explanation:** Exclusive OR (`^`) evaluates to `1` only when the two input bits differ.

## Section B: Basic Computer Knowledge & MS Office

*Covers Advanced MS Word, Excel Formulas & Auditing, PowerPoint Presenter Tools, Access Relationships, Hardware Architecture, Peripherals, and Windows Administration.*

**Q335.** In Microsoft Word, which feature allows two or more reviewers to suggest edits and insert margin annotations without permanently altering the original text until accepted or rejected?

* A) SmartArt

* B) Track Changes

* C) Quick Parts

* D) Thesaurus

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Track Changes (`Ctrl + Shift + E`) records insertions, deletions, and formatting revisions for collaborative review.

**Q336.** In MS Word, what is the difference between a **Footnote** and an **Endnote**?

* A) Footnotes appear at the bottom of the current page; Endnotes appear at the end of the document or section

* B) Footnotes are numbered with letters; Endnotes are numbered with symbols

* C) Footnotes cannot contain citations; Endnotes can

* D) Footnotes appear in headers; Endnotes appear in footers

* **Answer:** A

* **Difficulty:** Normal

* **Explanation:** Footnotes provide reference notes at the foot of the page where cited, whereas Endnotes group notes together at the end of the section or entire document.

**Q337.** Which MS Word keyboard shortcut applies **Double Underline** to selected text?

* A) `Ctrl + U`

* B) `Ctrl + Shift + D`

* C) `Ctrl + Alt + U`

* D) `Shift + F3`

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** `Ctrl + Shift + D` applies double underlining, while `Ctrl + Shift + W` underlines words only (skipping spaces).

**Q338.** In MS Word, pressing `Shift + F3` repeatedly on selected English text cycles through which formatting states?

* A) Bold, Italic, Underline

* B) `lowercase`, `UPPERCASE`, and `Capitalize Each Word` (Title/Sentence Case)

* C) Left, Center, Right alignment

* D) Single, 1.5, Double line spacing

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** `Shift + F3` toggles case transformations on selected text.

**Q339.** In MS Word, what does a **Drop Cap** do?

* A) Reduces all capital letters to small caps

* B) Creates a large decorative capital letter at the beginning of a paragraph that drops down two or more lines of text

* C) Removes capitalization from headings

* D) Converts text into a watermark

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Drop Caps are typographic ornaments placed at the start of an opening paragraph.

**Q340.** In MS Word, which ribbon tab contains the commands to insert a **Table of Contents**, **Citations & Bibliography**, and **Index**?

* A) Insert

* B) Layout

* C) References

* D) Review

* **Answer:** C

* **Difficulty:** Normal

* **Explanation:** The References tab houses Table of Contents, Footnotes, Citations, Captions, and Index tools.

**Q341.** What is a **Macro** in Microsoft Office applications?

* A) A high-resolution image filter

* B) A recorded or VBA-scripted sequence of commands and keystrokes used to automate repetitive tasks

* C) A cloud storage backup folder

* D) A special font family for mathematical symbols

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Macros automate repetitive formatting, data cleaning, or reporting workflows using Visual Basic for Applications (VBA).

**Q342.** In MS Word, pressing `Ctrl + 1`, `Ctrl + 2`, and `Ctrl + 5` controls which paragraph property?

* A) Heading levels 1, 2, and 5

* B) Line spacing (Single, Double, and 1.5 lines respectively)

* C) Font sizes 10, 20, and 50

* D) Number of columns

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** `Ctrl + 1` sets single spacing, `Ctrl + 2` sets double spacing, and `Ctrl + 5` sets 1.5-line spacing.

**Q343.** In Microsoft Excel, what will the formula `=IFERROR(100/0, "Invalid")` return?

* A) `#DIV/0!`

* B) `0`

* C) `Invalid`

* D) `#VALUE!`

* **Answer:** C

* **Difficulty:** Normal

* **Explanation:** `IFERROR(value, value_if_error)` traps formula errors like `#DIV/0!` or `#N/A` and returns the specified fallback value (`"Invalid"`).

**Q344.** In MS Excel, what does the `VLOOKUP` function's fourth argument (`range_lookup`) set to `FALSE` (or `0`) enforce?

* A) Approximate match on a sorted column

* B) Exact match lookup

* C) Case-sensitive matching

* D) Right-to-left column lookup

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Setting `range_lookup` to `FALSE` forces `VLOOKUP` to search for an exact match and return `#N/A` if not found.

**Q345.** Which modern Excel lookup function overcomes `VLOOKUP`'s limitation of only searching to the right of the lookup column and natively supports exact match by default?

* A) `HLOOKUP`

* B) `XLOOKUP`

* C) `DGET`

* D) `OFFSET`

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** `XLOOKUP` searches any column/row in any direction, defaults to an exact match, and includes a built-in `[if_not_found]` parameter.

**Q346.** In MS Excel, what does the `Freeze Panes` feature do?

* A) Locks cells with a password so nobody can edit them

* B) Keeps specific top rows and/or leftmost columns visible while scrolling through the rest of a large worksheet

* C) Converts formulas into static numbers

* D) Hides gridlines permanently

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Freeze Panes pins header rows or identifier columns on screen during vertical or horizontal scrolling.

**Q347.** In MS Excel, what error code is displayed when a numeric column is too narrow to display the entire formatted number or date?

* A) `#NUM!`

* B) `#####`

* C) `#REF!`

* D) `#NAME?`

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** `#####` (railroad tracks) indicates insufficient column width for numeric/date formatting or a negative date/time value.

**Q348.** What is the output of the Excel formula `=PROPER("punjab safe cities authority")`?

* A) `PUNJAB SAFE CITIES AUTHORITY`

* B) `Punjab Safe Cities Authority`

* C) `punjab safe cities authority`

* D) `Punjab safe cities authority`

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** `PROPER` capitalizes the first letter of every word in a text string and converts all other letters to lowercase.

**Q349.** In MS Excel, which tool restricts the type of data or values that users can enter into a cell (such as creating a dropdown list of valid district names)?

* A) Conditional Formatting

* B) Data Validation

* C) Consolidate

* D) Text to Columns

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Data Validation enforces input rules (lists, whole numbers, date ranges) and displays custom error alerts on invalid entries.

**Q350.** In MS Excel, what does `Ctrl + ~` (or `Ctrl + ` `) toggle on the active worksheet?

* A) Spell Check

* B) Displaying formulas directly in cells instead of their calculated results

* C) Inserting a PivotChart

* D) Deleting the active worksheet

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** `Ctrl + `` (grave accent) toggles formula view across the worksheet for quick formula auditing.

**Q351.** Which Excel function counts the number of **blank** (empty) cells within a specified range?

* A) `COUNT`

* B) `COUNTA`

* C) `COUNTBLANK`

* D) `ISBLANK`

* **Answer:** C

* **Difficulty:** Normal

* **Explanation:** `COUNTBLANK(range)` counts empty cells, whereas `COUNTA` counts all non-empty cells and `COUNT` counts only numeric cells.

**Q352.** In MS Excel, what is the result of `=LEFT("PCO-2026-LHR", 3)`?

* A) `LHR`

* B) `PCO`

* C) `2026`

* D) `PCO-`

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** `LEFT(text, num_chars)` extracts the specified number of characters from the start (left side) of a string (`"PCO"`).

**Q353.** In MS PowerPoint, what is **Presenter View**?

* A) A mode that prints speaker notes on paper

* B) A dual-display mode allowing the speaker to view current/next slides, speaker notes, and a timer on their monitor while the audience sees only the full-screen slide

* C) A tool that converts slides into Word outlines

* D) A browser plugin for editing slides online

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Presenter View gives the presenter private access to notes, slide thumbnails, and laser pointer tools while projecting only the clean slide show to the audience.

**Q354.** Which PowerPoint file format opens a presentation **directly in full-screen Slide Show mode** when double-clicked?

* A) `.pptx`

* B) `.ppsx`

* C) `.potx`

* D) `.pptm`

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** `.ppsx` (PowerPoint Show) launches immediately into presentation playback mode rather than the editing workspace.

**Q355.** In MS PowerPoint, which key temporarily turns the screen **black** during a live presentation to draw audience focus back to the speaker?

* A) `B` (or `.`)

* B) `W`

* C) `Esc`

* D) `Tab`

* **Answer:** A

* **Difficulty:** Normal

* **Explanation:** Pressing `B` blacks out the screen during a slide show (`W` whites out the screen); pressing it again restores the slide.

**Q356.** In Microsoft Access, what does **Referential Integrity** enforce between a primary table and a related foreign-key table?

* A) All tables must have identical column names

* B) You cannot add a record to a related table unless a matching primary key exists in the primary table, preventing orphan records

* C) Passwords must expire every 30 days

* D) All text fields are automatically capitalized

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Referential integrity preserves valid parent-child relationships and optionally cascades updates or deletes across linked tables.

**Q357.** Which MS Access data type is used to store large blocks of formatted text or narratives exceeding 255 characters (formerly called Memo)?

* A) Short Text

* B) Long Text

* C) Hyperlink

* D) OLE Object

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** `Short Text` stores up to 255 characters, while `Long Text` stores lengthy incident narratives up to \~65,535 characters in forms (and $1\text{ GB}$ in storage).

**Q358.** Which component of a computer motherboard is responsible for keeping the Real-Time Clock (RTC) ticking and retaining BIOS/UEFI hardware configuration settings when AC power is disconnected?

* A) Northbridge Heatsink

* B) CMOS Coin-Cell Battery (CR2032)

* C) PCIe x16 Slot

* D) VRM Capacitor

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** The small lithium CMOS battery powers the RTC and volatile CMOS configuration memory when the PC is unplugged.

**Q359.** What is the primary advantage of an **NVMe SSD** over a traditional **SATA III SSD**?

* A) NVMe uses spinning magnetic platters

* B) NVMe communicates directly with the CPU over high-bandwidth PCIe lanes with deep command queues, avoiding the $600\text{ MB/s}$ SATA bottleneck

* C) NVMe requires no electricity to read data

* D) NVMe has larger physical dimensions ($5.25\text{ inches}$)

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** NVMe over PCIe eliminates legacy AHCI/SATA overhead, delivering multi-gigabyte-per-second sequential and random IOPS speeds.

**Q360.** Which type of computer bus carries **unidirectional** memory addresses from the CPU to main memory and I/O devices?

* A) Data Bus

* B) Address Bus

* C) Control Bus

* D) USB Bus

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** The Address Bus is unidirectional (CPU $\rightarrow$ memory/peripherals), whereas the Data Bus is bidirectional.

**Q361.** How many distinct memory locations can a 32-bit address bus directly address (assuming byte-addressable memory)?

* A) $2\text{ GB}$

* B) $4\text{ GB}$

* C) $8\text{ GB}$

* D) $16\text{ TB}$

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** $2^{32}\text{ bytes} = 4,294,967,296\text{ bytes} = 4\text{ GiB}$ ($4\text{ GB}$).

**Q362.** Which input device is universally used by banks to read account numbers printed at the bottom of checks using special magnetic toner?

* A) OMR (Optical Mark Reader)

* B) MICR (Magnetic Ink Character Recognition)

* C) Barcode Scanner

* D) Digitizer Tablet

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** MICR readers magnetize and sense iron-oxide ink characters (E-13B or CMC-7 fonts) even if the check is stamped or creased.

**Q363.** Which input technology is commonly used to grade multiple-choice NTS answer sheets by detecting dark pencil/pen marks in predefined bubble positions?

* A) OCR

* B) OMR (Optical Mark Recognition)

* C) MICR

* D) Biometric Scanner

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Optical Mark Recognition (OMR) measures light reflection at specific coordinates on standardized bubble sheets.

**Q364.** In Windows 10/11, which shortcut opens the **Run** dialog box?

* A) `Win + E`

* B) `Win + R`

* C) `Win + D`

* D) `Win + I`

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** `Win + R` opens the Run dialog (`Win + E` opens File Explorer, `Win + D` shows Desktop, `Win + I` opens Settings).

**Q365.** What does pressing `Alt + F4` do in Windows?

* A) Refreshes the active browser tab

* B) Closes the currently active window or quits the running application (or opens Shutdown dialog on Desktop)

* C) Renames a selected file

* D) Maximizes the active window

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** `Alt + F4` closes the active application window (`F2` renames a file, `F5` refreshes).

**Q366.** Which Windows shortcut cycles through open application windows on the taskbar?

* A) `Ctrl + Tab`

* B) `Alt + Tab`

* C) `Win + Tab` (only timeline)

* D) `Shift + Tab`

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Holding `Alt` and pressing `Tab` switches rapidly between open desktop windows (`Ctrl + Tab` switches tabs within a single app).

**Q367.** What is **Virtual Memory** in an operating system like Windows?

* A) Memory installed exclusively on the graphics card (VRAM)

* B) A memory management technique that uses a portion of secondary storage (`pagefile.sys`) to extend apparent RAM capacity

* C) CPU L1 instruction cache

* D) Cloud backup storage on OneDrive

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Virtual memory maps virtual process addresses onto physical RAM and disk paging files, allowing programs larger than physical RAM to execute.

**Q368.** Which type of malware encrypts a victim's files or locks the operating system and demands cryptocurrency payment for the decryption key?

* A) Spyware

* B) Adware

* C) Ransomware

* D) Keylogger

* **Answer:** C

* **Difficulty:** Normal

* **Explanation:** Ransomware (such as WannaCry or LockBit) uses strong encryption to hold critical organizational data hostage.

**Q369.** What is **Phishing**?

* A) Intercepting Wi-Fi packets using an antenna

* B) A social engineering attack using deceptive emails, SMS, or websites impersonating trusted entities to steal credentials or sensitive data

* C) Overloading a web server with HTTP GET requests

* D) Crashing a program via buffer overflow

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Phishing tricks victims into divulging passwords, OTPs, or banking details via fraudulent communications.

**Q370.** What does **UPS** stand for in data center and command-room power infrastructure?

* A) Universal Power Switch

* B) Uninterruptible Power Supply

* C) Unified Peripheral System

* D) Utility Protection Service

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** An Uninterruptible Power Supply provides immediate battery backup and surge conditioning during utility power outages until backup generators engage.

**Q371.** Which display connector standard transmits uncompressed digital video and multi-channel digital audio over a single cable and is standard on modern monitors and TVs?

* A) VGA

* B) HDMI (High-Definition Multimedia Interface)

* C) Composite RCA

* D) Serial RS-232

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** HDMI carries both high-definition digital video and multi-channel audio, replacing analog VGA.

**Q372.** What is the binary equivalent of the decimal number `45`?

* A) `101101`

* B) `110101`

* C) `101011`

* D) `100101`

* **Answer:** A

* **Difficulty:** Normal

* **Explanation:** $45 = 32 + 8 + 4 + 1 = 2^5 + 2^3 + 2^2 + 2^0 = 101101_2$.

**Q373.** In MS Excel, which function returns the **median** (middle value) of a given set of numbers?

* A) `=AVERAGE()`

* B) `=MEDIAN()`

* C) `=MODE()`

* D) `=MID()`

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** `MEDIAN` finds the 50th percentile value, whereas `MID` extracts characters from the middle of a text string.

**Q374.** In MS Excel, if you want to combine the first name in cell `A2` and last name in cell `B2` with a space between them using an operator, which formula is valid?

* A) `=A2 + " " + B2`

* B) `=A2 & " " & B2`

* C) `=A2 % " " % B2`

* D) `=A2 # " " # B2`

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** The ampersand (`&`) is Excel's string concatenation operator.

**Q375.** In MS Word, what is the default page orientation for a new blank document?

* A) Landscape

* B) Portrait

* C) Square

* D) Tabloid

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** New Word documents default to Portrait orientation (taller than wide), whereas PowerPoint slides default to Landscape.

**Q376.** In MS Word, which key combination removes all manual character formatting from selected text and resets it to the default paragraph style?

* A) `Ctrl + Spacebar`

* B) `Ctrl + Shift + Z`

* C) `Ctrl + Delete`

* D) Both A and B

* **Answer:** D

* **Difficulty:** Moderate

* **Explanation:** Both `Ctrl + Spacebar` and `Ctrl + Shift + Z` clear direct character-level formatting (bold, color, font overrides) back to the underlying style.

**Q377.** Which printer resolution or speed metric **PPM** stands for?

* A) Pixels Per Minute

* B) Pages Per Minute

* C) Points Per Margin

* D) Printouts Per Month

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** PPM (Pages Per Minute) measures the printing throughput speed of a printer.

**Q378.** What is the function of an **OCR** scanner when digitizing paper police FIRs or historical archives?

* A) Shredding the physical paper automatically

* B) Converting scanned raster images of text into editable, searchable digital text

* C) Translating Urdu speech into audio

* D) Encrypting USB flash drives

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** OCR recognizes character glyphs in scanned images so documents can be indexed, searched, and edited.

**Q379.** Which Windows built-in utility lets administrators view system, security, and application event logs for troubleshooting and auditing?

* A) Disk Cleanup

* B) Event Viewer (`eventvwr.msc`)

* C) Device Manager

* D) Character Map

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Event Viewer logs critical OS errors, logon audits, and service events.

**Q380.** In MS Excel, what is a **Sparkline**?

* A) A full-page 3D bar chart

* B) A tiny chart embedded inside a single worksheet cell to provide a visual summary of a row of data

* C) An animated slide transition

* D) A formula error indicator

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** Sparklines (Line, Column, Win/Loss) are miniature cell-sized charts placed right next to tabular rows to visualize trends inline.

**Q381.** In MS Excel, which keyboard shortcut selects the **entire active worksheet** (or the current contiguous data region first, and then the entire sheet on a second press)?

* A) `Ctrl + A`

* B) `Ctrl + W`

* C) `Ctrl + S`

* D) `Ctrl + E`

* **Answer:** A

* **Difficulty:** Normal

* **Explanation:** Pressing `Ctrl + A` inside a data table selects the current region; pressing `Ctrl + A` a second time selects all cells on the sheet.

**Q382.** What does **PDF** stand for?

* A) Portable Document Format

* B) Printable Data File

* C) Public Digital Folder

* D) Programmed Document Frame

* **Answer:** A

* **Difficulty:** Normal

* **Explanation:** Portable Document Format (created by Adobe, standardized as ISO 32000) preserves exact document layout across platforms.

**Q383.** Which type of software acts as an intermediary translator allowing the operating system to communicate with a specific hardware device (such as a printer or GPU)?

* A) Compiler

* B) Device Driver

* C) Spreadsheet

* D) Hypervisor

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Device drivers abstract hardware-specific register commands into standardized OS interfaces.

**Q384.** In MS PowerPoint, what is the purpose of **Rehearse Timings**?

* A) To check spelling errors across all slides

* B) To practice delivering a presentation while PowerPoint records the exact duration spent on each slide for automated playback

* C) To compress embedded video files

* D) To convert slides into a PDF handout

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Rehearse Timings captures slide-by-slide display durations so a kiosk or self-running presentation advances automatically.

**Q385.** Which network cable type is completely immune to Electromagnetic Interference (EMI) and Radio Frequency Interference (RFI)?

* A) Unshielded Twisted Pair (UTP Cat6)

* B) Coaxial Cable (RG-59)

* C) Fiber-Optic Cable

* D) Shielded Twisted Pair (STP)

* **Answer:** C

* **Difficulty:** Normal

* **Explanation:** Because fiber-optic cables transmit photons through dielectric glass/plastic cores rather than electrical currents, they are immune to EMI/RFI and ground loops.

**Q386.** What does **ASCII** stand for, and how many bits did standard original ASCII use per character?

* A) American Standard Code for Information Interchange; 7 bits (128 characters)

* B) Automated System Code for Internet Integration; 8 bits (256 characters)

* C) Advanced Standard Character Information Index; 16 bits

* D) American Software Coding Interface; 32 bits

* **Answer:** A

* **Difficulty:** Normal

* **Explanation:** Standard ASCII is a 7-bit character encoding representing 128 characters (`0`–`127`).

**Q387.** Which modern universal character encoding standard supports over 149,000 characters across virtually all world writing systems (including Urdu/Arabic scripts) and emojis?

* A) EBCDIC

* B) Unicode (UTF-8 / UTF-16)

* C) Baudot Code

* D) BCD

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Unicode (most commonly encoded on the web as variable-width UTF-8) provides unique code points for global scripts.

**Q388.** In MS Excel, what does the `SUMIFS` function allow you to do that `SUMIF` cannot?

* A) Sum text strings

* B) Sum values based on **multiple** criteria across multiple ranges simultaneously

* C) Sum cells across closed workbooks

* D) Calculate standard deviation

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** `SUMIFS(sum_range, criteria_range1, criteria1, [criteria_range2, criteria2], ...)` evaluates multiple `AND` conditions simultaneously.

**Q389.** In MS Word, what is a **Watermark**?

* A) A leak detected by printer sensors

* B) Faint text or an image (such as `"CONFIDENTIAL"` or `"DRAFT"`) placed behind the main document text on every page

* C) A border around a table

* D) A hyperlink to a website

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Watermarks appear washed-out behind body text to indicate document status or organizational branding.

**Q390.** Which key on a standard QWERTY keyboard is used to capture the entire screen image to the Windows clipboard?

* A) `Scroll Lock`

* B) `Print Screen` (`PrtScn`)

* C) `Pause / Break`

* D) `Insert`

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Pressing `PrtScn` copies a full-screen screenshot to the clipboard (`Alt + PrtScn` captures only the active window).

**Q391.** What is **Cloud Storage**?

* A) Storing data on an external USB hard drive

* B) A model where digital data is stored on remote servers accessed over the internet and managed by a third-party provider

* C) Saving files inside CPU L2 cache

* D) Burning data onto Blu-ray discs

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Cloud storage (e.g., Google Drive, OneDrive, AWS S3) provides on-demand, network-accessible remote storage pools.

**Q392.** In MS Excel, which chart element identifies the colors or patterns assigned to each data series in a chart?

* A) Plot Area

* B) Legend

* C) Gridlines

* D) Axis Title

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** The Legend maps visual markers/colors to their corresponding series names.

**Q393.** Which Windows file attribute prevents a file from being accidentally modified or deleted via standard programs?

* A) Hidden

* B) Read-Only

* C) Archive

* D) Compressed

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Setting the Read-Only attribute blocks casual overwrites unless the user explicitly removes the attribute or uses "Save As."

**Q394.** What does **VPN** stand for?

* A) Virtual Private Network

* B) Verified Public Node

* C) Visual Protocol Navigator

* D) Variable Packet Network

* **Answer:** A

* **Difficulty:** Normal

* **Explanation:** A Virtual Private Network extends a private network securely across an encrypted tunnel over a public network.

**Q395.** In MS Word, what is the shortcut to **Undo** the last action, and what is the shortcut to **Redo**?

* A) Undo: `Ctrl + Z`; Redo: `Ctrl + Y`

* B) Undo: `Ctrl + U`; Redo: `Ctrl + R`

* C) Undo: `Ctrl + X`; Redo: `Ctrl + V`

* D) Undo: `Alt + Z`; Redo: `Alt + Y`

* **Answer:** A

* **Difficulty:** Normal

* **Explanation:** `Ctrl + Z` reverses the previous edit, while `Ctrl + Y` (or `F4`) reapplies/repeats it.

**Q396.** Which category of computer software includes operating systems, compilers, assemblers, and disk utilities designed to manage hardware and support application execution?

* A) Application Software

* B) System Software

* C) Middleware

* D) Groupware

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** System software controls underlying hardware resources and provides the runtime platform for user-facing application software.

## Section C: English (Grammar, Vocabulary, Comprehension)

*Covers NTS Verbal Reasoning, Sentence Correction, Synonyms/Antonyms, Idioms, Analogies, Active/Passive, Direct/Indirect, and Reading Comprehension.*

**Q397.** Choose the correct preposition: "The regional command center is accountable \_____\_ the Inspector General for maintaining response-time benchmarks."

* A) with

* B) to

* C) on

* D) at

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** One is "accountable **to** a person/authority" and "accountable **for** an action/outcome."

**Q398.** Identify the grammatically correct sentence:

* A) The committee have submitted their individual dissenting opinions.

* B) The committee has submitted its unanimous report to the authority.

* C) The committee have submitted its unanimous report to the authority.

* D) The committee has submitted their unanimous report to the authority.

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** When a collective noun ("committee") acts as a single unified body ("unanimous report"), it takes a singular verb ("has") and singular pronoun ("its").

**Q399.** Select the synonym most nearly similar in meaning to **ASTUTE**:

* A) Gullible

* B) Shrewd

* C) Obtuse

* D) Apathetic

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** "Astute" means having or showing an ability to accurately assess situations and turn this to one's advantage; "shrewd" is its closest synonym.

**Q400.** Select the antonym most nearly opposite in meaning to **RETICENT**:

* A) Reserved

* B) Garrulous

* C) Taciturn

* D) Introverted

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** "Reticent" means not revealing one's thoughts or feelings readily; "garrulous" means excessively talkative.

**Q401.** Complete the sentence with the correct verb form: "By the time the backup generator kicked in, the emergency UPS batteries \_____\_ nearly 80 percent of their charge."

* A) deplete

* B) have depleted

* C) had depleted

* D) will deplete

* **Answer:** C

* **Difficulty:** Normal

* **Explanation:** An action completed prior to another past action ("kicked in") requires the past perfect tense ("had depleted").

**Q402.** Choose the correct meaning of the idiom **"To nip in the bud"**:

* A) To harvest crops early

* B) To stop a problem or undesirable behavior at an early stage before it develops further

* C) To ignore warning signs completely

* D) To celebrate prematurely

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** "Nip in the bud" means suppressing a threat or issue right at its inception.

**Q403.** Select the word that is spelled **correctly**:

* A) Bureacracy

* B) Bureaucracy

* C) Burocracy

* D) Bureaucrasy

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** **Bureaucracy** is spelled `b-u-r-e-a-u-c-r-a-c-y`.

**Q404.** Identify the error in the sentence: "No sooner had the alarm sounded (A) / than the dispatchers (B) / rushed to their consoles (C) / and begin logging coordinates. (D)"

* A) Part A

* B) Part B

* C) Part C

* D) Part D

* **Answer:** D

* **Difficulty:** Moderate

* **Explanation:** Parallelism in past tense requires "began" to match "rushed" ("rushed... and began logging").

**Q405.** Choose the correct passive voice: "Someone has tampered with the fiber-optic junction box."

* A) The fiber-optic junction box was tampered with.

* B) The fiber-optic junction box has been tampered with.

* C) The fiber-optic junction box is being tampered with.

* D) The fiber-optic junction box had been tampered with.

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Present perfect active (`has tampered with`) becomes `has been tampered with`, preserving the phrasal preposition `with`.

**Q406.** Select the synonym most nearly similar in meaning to **CORROBORATE**:

* A) Refute

* B) Substantiate

* C) Fabricate

* D) Obscure

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** "Corroborate" means to confirm or give support to a statement, theory, or finding; "substantiate" is synonymous.

**Q407.** Select the antonym most nearly opposite in meaning to **SUPERFLUOUS**:

* A) Redundant

* B) Essential

* C) Excessive

* D) Extravagant

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** "Superfluous" means unnecessary or more than enough; "essential" is its direct antonym.

**Q408.** Complete the analogy: **STETHOSCOPE : PHYSICIAN :: \_____\_ : \_____\_**

* A) Radar : Air Traffic Controller

* B) Blueprint : Carpenter

* C) Verdict : Defendant

* D) Scalpel : Patient

* **Answer:** A

* **Difficulty:** Moderate

* **Explanation:** A stethoscope is a diagnostic monitoring instrument used by a physician; similarly, radar is a monitoring instrument used by an air traffic controller.

**Q409.** Fill in the blank: "The investigator noticed a \_____\_ resemblance between the two signatures, suggesting they were forged by the same hand."

* A) negligible

* B) uncanny

* C) disparate

* D) fallacious

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** "Uncanny" means strange or mysterious, especially in an unsettlingly exact way ("uncanny resemblance").

**Q410.** Choose the correct preposition: "The new cybersecurity policy prohibits employees \_____\_ connecting unauthorized USB drives to command terminals."

* A) to

* B) from

* C) against

* D) over

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** The verb "prohibit" takes the preposition "from" followed by a gerund (`prohibit [someone] from doing [something]`).

**Q411.** Select the indirect speech: The supervisor said, "Do not disclose confidential dispatch logs to unauthorized personnel."

* A) The supervisor said not to disclose confidential dispatch logs to unauthorized personnel.

* B) The supervisor forbade the staff to disclose confidential dispatch logs to unauthorized personnel.

* C) The supervisor asked if they disclosed confidential dispatch logs.

* D) Both A and B are grammatically acceptable transformations.

* **Answer:** D

* **Difficulty:** Moderate

* **Explanation:** Negative imperatives convert into indirect speech either via `advised/instructed/told [object] not to + verb` or `forbade [object] to + verb` (without repeating "not").

**Q412.** Select the synonym most nearly similar in meaning to **PLACID**:

* A) Turbulent

* B) Serene

* C) Volatile

* D) Boisterous

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** "Placid" means not easily upset or excited; calm and peaceful ("serene").

**Q413.** Select the antonym most nearly opposite in meaning to **AMELIORATE**:

* A) Improve

* B) Aggravate

* C) Enhance

* D) Rectify

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** "Ameliorate" means to make something bad or unsatisfactory better; "aggravate" means to make it worse.

**Q414.** Identify the one-word substitution for: **"A remedy or solution for all diseases or difficulties."**

* A) Placebo

* B) Panacea

* C) Antidote

* D) Elixir

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** A "panacea" is a universal cure-all or comprehensive solution for all problems.

**Q415.** Choose the grammatically correct sentence:

* A) Scarcely had he entered the control room than the hotline rang.

* B) Scarcely had he entered the control room when the hotline rang.

* C) No sooner had he entered the control room when the hotline rang.

* D) Hardly he had entered the control room when the hotline rang.

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** "Scarcely/Hardly... when" and "No sooner... than" are strict correlative conjunction pairs.

**Q416.** Fill in the blank: "Despite facing \_____\_ criticism during the initial rollout, the automated e-challan system eventually reduced traffic violations by forty percent."

* A) unanimous

* B) vociferous

* C) tacit

* D) benevolent

* **Answer:** B

* **Difficulty:** Difficult

* **Explanation:** "Vociferous" means vehement, loud, and outspoken, fitting the contrast introduced by "Despite."

**Q417.** Select the synonym most nearly similar in meaning to **TACIT**:

* A) Explicit

* B) Implicit

* C) Vocal

* D) Ambiguous

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** "Tacit" means understood or implied without being stated openly ("implicit").

**Q418.** Select the antonym most nearly opposite in meaning to **ALTRUISTIC**:

* A) Selfless

* B) Selfish / Egoistic

* C) Philanthropic

* D) Humane

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** "Altruistic" means showing disinterested and selfless concern for the well-being of others.

**Q419.** Choose the correct spelling:

* A) Liaison

* B) Liason

* C) Liasion

* D) Laison

* **Answer:** A

* **Difficulty:** Moderate

* **Explanation:** **Liaison** (`l-i-a-i-s-o-n`) retains both `i`s around the `a`.

**Q420.** Identify the part of speech of the bold word: "The system failed **because** the primary cooling fan malfunctioned."

* A) Preposition

* B) Subordinating Conjunction

* C) Relative Pronoun

* D) Interjection

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** "Because" introduces a dependent adverbial clause of reason, functioning as a subordinating conjunction (whereas "because of" is a compound preposition).

**Q421.** Complete the sentence: "The newly installed radar sensors are far superior \_____\_ the analog models used a decade ago."

* A) than

* B) to

* C) from

* D) over

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Latin-derived comparative adjectives ending in `-ior` (superior, inferior, senior, junior, prior) take "to" rather than "than."

**Q422.** What is the meaning of the Latin phrase **"Ad hoc"**?

* A) Forever and unconditionally

* B) Created or done for a particular purpose as necessary

* C) After the fact

* D) Without due process

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** "Ad hoc" means formed or arranged for a specific, immediate purpose rather than as part of a permanent structure.

**Q423.** Choose the word that best completes the sentence: "A good Police Communication Officer must remain \_____\_ even when a caller is panicking."

* A) erratic

* B) imperturbable

* C) irascible

* D) impulsive

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** "Imperturbable" means unable to be upset or excited; calm and composed under pressure.

**Q424.** Select the synonym most nearly similar in meaning to **PERNICIOUS**:

* A) Beneficial

* B) Deleterious

* C) Innocuous

* D) Salutary

* **Answer:** B

* **Difficulty:** Difficult

* **Explanation:** Both "pernicious" and "deleterious" mean causing subtle, gradual, or severe harm.

**Q425.** Identify the error in the sentence: "One of the primary reasons (A) / for network latency (B) / are (C) / unoptimized routing tables. (D)"

* A) Part A

* B) Part B

* C) Part C

* D) Part D

* **Answer:** C

* **Difficulty:** Normal

* **Explanation:** The head noun of the subject phrase is singular "One," requiring the singular verb "is" instead of "are."

**Q426.** Choose the correct preposition: "The suspect was absolved \_____\_ all charges after CCTV timestamps proved his alibi."

* A) from

* B) of

* C) with

* D) for

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** "Absolve" pairs idiomatically with "of" (or occasionally "from") in legal contexts ("absolved of all charges").

**Q427.** Complete the sentence using the subjunctive mood: "The protocol mandates that every incident report \_____\_ filed within two hours of shift completion."

* A) is

* B) be

* C) was

* D) will be

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** Verbs of command/mandate ("mandates that...") trigger the mandative subjunctive, using the bare base verb ("be").

**Q428.** Select the antonym most nearly opposite in meaning to **PROLIFIC**:

* A) Productive

* B) Barren / Unproductive

* C) Abundant

* D) Fertile

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** "Prolific" means producing much fruit, foliage, or many works/results; "barren" or "unproductive" is its opposite.

**Q429.** Choose the correct meaning of the idiom **"To read between the lines"**:

* A) To proofread a document slowly

* B) To perceive or infer an unstated, hidden meaning beyond the literal words

* C) To skip every second paragraph

* D) To memorize a speech verbatim

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** "Reading between the lines" means discerning implicit intent or subtext not explicitly stated.

**Q430.** Fill in the blank: "Neither of the two backup servers \_____\_ sufficient storage capacity to archive uncompressed 4K video for ninety days."

* A) have

* B) has

* C) are having

* D) were having

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** "Neither" (when standing alone as a singular pronoun followed by "of + plural noun") takes a singular verb ("has").

#### Reading Comprehension Passage (Q431 – Q438)

*Read the following passage carefully and answer the questions below:*

> In high-density metropolitan corridors, traffic congestion is rarely caused solely by sheer vehicle volume; rather, it is frequently triggered by localized bottlenecks—such as illegally parked vehicles, unsynchronized traffic signals, or minor fender-benders—that propagate shockwaves backward along arterial roads. Intelligent Transportation Systems (ITS) mitigate these disruptions by deploying inductive loop detectors, overhead microwave radar, and adaptive traffic signal controllers. Unlike fixed-time signals that allocate predetermined green phases regardless of real-time demand, adaptive controllers dynamically adjust signal splits and offsets based on live queue lengths. Furthermore, when connected to a central traffic management room, operators can remotely establish "green corridors" for ambulances and emergency response vehicles, shaving vital minutes off transit times during golden-hour medical or security emergencies.

**Q431.** According to the passage, what is a frequent trigger of urban traffic congestion besides sheer vehicle volume?

* A) Excessive highway speed limits

* B) Localized bottlenecks that send shockwaves backward along main roads

* C) Overuse of public buses

* D) Lack of street lighting

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** The first sentence states congestion is frequently triggered by localized bottlenecks (illegal parking, unsynchronized signals, minor collisions) propagating backward shockwaves.

**Q432.** How do adaptive traffic signal controllers differ from fixed-time signals?

* A) Adaptive controllers run entirely on solar batteries without network links

* B) Adaptive controllers dynamically modify green phases and offsets in response to live queue lengths

* C) Adaptive controllers keep all lights red during rush hour

* D) Adaptive controllers eliminate the need for traffic rules

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** The passage explains that adaptive controllers dynamically adjust signal splits and offsets based on live queue lengths, unlike fixed-time signals.

**Q433.** What is a "green corridor" as described in the text?

* A) A tree-lined pedestrian park

* B) A sequence of synchronized green traffic signals created remotely to expedite emergency vehicles

* C) A toll-free highway lane for commercial trucks

* D) A bicycle-only lane

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Operators remotely establish "green corridors" to shave vital minutes off transit times for ambulances and emergency responders.

**Q434.** Which sensor technologies are mentioned in the passage as part of Intelligent Transportation Systems (ITS)?

* A) Satellite Lidar and sonar buoys

* B) Inductive loop detectors and overhead microwave radar

* C) Infrared thermal drones only

* D) Barometric pressure gauges

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Sentence two explicitly mentions "inductive loop detectors, overhead microwave radar, and adaptive traffic signal controllers."

**Q435.** In the final sentence, the phrase **"golden-hour"** refers to:

* A) Sunset rush hour between 5 PM and 6 PM

* B) The critical initial window immediately following a medical trauma or security emergency when prompt intervention is most effective

* C) Peak electricity tariff hours

* D) Morning school drop-off times

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** In emergency response and trauma medicine, the "golden hour" denotes the crucial first hour when rapid intervention dramatically improves survival and resolution outcomes.

**Q436.** The word **"arterial"** in the first sentence is used to describe roads that are:

* A) Narrow residential dead-end alleys

* B) Major, high-capacity main thoroughfares carrying primary traffic flows

* C) Unpaved rural dirt tracks

* D) Private gated driveways

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** "Arterial roads" are major main thoroughfares analogous to main arteries in a circulatory system.

**Q437.** What is the central theme of the passage?

* A) The history of asphalt road construction

* B) How Intelligent Transportation Systems use real-time sensors and adaptive signaling to relieve congestion and accelerate emergency response

* C) Why private car ownership should be banned in cities

* D) The financial cost of installing inductive loops

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** The passage focuses on ITS technologies (sensors, adaptive signals, central green corridors) optimizing urban traffic and emergency transit.

**Q438.** The word **"propagate"** in the first sentence most nearly means:

* A) Extinguish

* B) Spread or transmit outward/backward

* C) Conceal

* D) Stabilize

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** "Propagate" means to spread, transmit, or cause to travel through a medium or queue.

## Section D: Artificial Intelligence

*Covers Search & Planning, Machine Learning Algorithms, Deep Learning Architectures, Computer Vision, NLP, and AI Governance.*

**Q439.** Which search strategy expands the node with the lowest path cost $g(n)$ from the start state and is guaranteed to find the optimal solution when all step costs are positive?

* A) Depth-First Search (DFS)

* B) Uniform-Cost Search (UCS)

* C) Greedy Best-First Search

* D) Depth-Limited Search

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Uniform-Cost Search (Dijkstra's variant on search trees) expands nodes in ascending order of cumulative path cost $g(n)$.

**Q440.** In Constraint Satisfaction Problems (CSPs) like scheduling police patrol shifts, what does the **Minimum Remaining Values (MRV)** heuristic do?

* A) Selects the variable with the largest domain of legal values

* B) Selects the unassigned variable with the fewest legal values left in its domain ("fail-first" heuristic)

* C) Assigns random values to all variables simultaneously

* D) Ignores constraint propagation

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** MRV picks the most constrained variable first to detect dead ends early and prune the backtracking search tree.

**Q441.** In Machine Learning, what is the **Bias-Variance Tradeoff**?

* A) High bias models overfit training noise, while high variance models underfit patterns

* B) Simple models tend to have high bias (underfitting) and low variance, whereas overly complex models tend to have low bias and high variance (overfitting)

* C) Increasing training data always increases bias

* D) Variance only occurs in unsupervised clustering

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Total expected generalization error decomposes into $\text{Bias}^2 + \text{Variance} + \text{Irreducible Noise}$; model complexity trades off bias against variance.

**Q442.** What is the key difference between **L1 Regularization (Lasso)** and **L2 Regularization (Ridge)** in linear and neural models?

* A) L1 penalizes squared weights and shrinks them smoothly toward zero; L2 penalizes absolute weights and produces sparse models

* B) L1 adds a penalty proportional to the absolute value of weights ($\lambda \sum |w_i|$), driving weak feature weights to **exact zero** (feature selection); L2 penalizes squared weights ($\lambda \sum w_i^2$)

* C) L1 is only used for classification; L2 is only used for regression

* D) Neither method affects overfitting

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** The diamond-shaped L1 constraint region intersects axes at corners, inducing exact zero coefficients (sparsity), whereas the spherical L2 penalty shrinks weights proportionally without zeroing them.

**Q443.** In a Decision Tree classifier, what does **Information Gain** measure when selecting the best attribute to split a node?

* A) The increase in dataset file size after splitting

* B) The expected reduction in Shannon Entropy achieved by partitioning the training examples according to that attribute

* C) The Euclidean distance between leaf nodes

* D) The number of missing values in the column

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** $\text{IG}(S, A) = H(S) - \sum_{v} \frac{|S_v|}{|S|} H(S_v)$, measuring how much purity improves after splitting on attribute $A$.

**Q444.** Why are **Random Forests** generally much less prone to overfitting than a single deep Decision Tree?

* A) Random Forests restrict trees to a maximum depth of 1

* B) Random Forests aggregate predictions across many decorrelated trees trained on bootstrap samples (bagging) and random feature subsets at each split, drastically reducing variance

* C) Random Forests remove all categorical features

* D) Random Forests use linear regression at every leaf

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Combining bootstrap aggregation (bagging) with random feature subsampling decorrelates individual trees so their variance averages out.

**Q445.** In Convolutional Neural Networks (CNNs), what is the primary purpose of a **Max Pooling** layer?

* A) To increase image resolution by upsampling pixels

* B) To downsample spatial feature maps, reducing computational load and providing local translation invariance

* C) To convert RGB images into audio spectrograms

* D) To compute cross-entropy loss directly

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Max pooling takes the maximum activation within local windows (e.g., $2 \times 2$), shrinking spatial dimensions while retaining dominant detected features.

**Q446.** Which architectural innovation in **ResNet (Residual Networks)** enabled the successful training of ultra-deep neural networks with 100+ layers?

* A) Removing all non-linear activation functions

* B) Skip (shortcut) connections that add layer inputs directly to layer outputs ($F(x) + x$), allowing uninterrupted gradient flow

* C) Replacing convolutions with K-Means clustering

* D) Training solely on CPU registers

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** Identity shortcut connections mitigate degradation and vanishing gradients by letting layers learn residual mappings $H(x) - x$.

**Q447.** In Recurrent Neural Networks (RNNs), what is the primary advantage of an **LSTM (Long Short-Term Memory)** cell over a vanilla RNN?

* A) LSTMs process images faster than CNNs

* B) LSTMs use gated memory cells (input, forget, and output gates) to regulate information flow and preserve long-term sequential dependencies without vanishing gradients

* C) LSTMs have zero trainable parameters

* D) LSTMs require no sequential order in input data

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** The additive cell state highway controlled by forget/input/output gates allows LSTMs to retain context across long time sequences.

**Q448.** In the Transformer architecture, what are the three learned vector projections computed for each input token to calculate Scaled Dot-Product Attention?

* A) Input, Hidden, Output

* B) Query ($Q$), Key ($K$), and Value ($V$)

* C) Mean, Variance, Bias

* D) Encoder, Decoder, Bottleneck

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Scaled Dot-Product Attention computes $\text{Attention}(Q, K, V) = \text{softmax}\left(\frac{QK^T}{\sqrt{d_k}}\right)V$.

**Q449.** What is **Transfer Learning** in Deep Learning?

* A) Copying a trained model file from one USB stick to another

* B) Reusing a model pre-trained on a large general dataset (such as ImageNet) as a starting point and fine-tuning it on a smaller, specialized target task (such as Pakistani license plate recognition)

* C) Converting Python code into C++ binaries

* D) Training a model without any loss function

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Transfer learning leverages learned low- and mid-level representations from massive datasets to achieve high accuracy with limited domain-specific labeled data.

**Q450.** What is an **Autoencoder** neural network primarily trained to do?

* A) Classify images into 1,000 categories using human labels

* B) Compress input data into a lower-dimensional latent bottleneck representation and reconstruct the original input as accurately as possible (unsupervised)

* C) Translate English text into Urdu

* D) Play board games using Monte Carlo Tree Search

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Autoencoders consist of an encoder and decoder trained via reconstruction loss, widely used for anomaly detection and denoising.

**Q451.** In Safe City crowd analytics, how can an Autoencoder trained exclusively on normal pedestrian footage detect anomalies (such as sudden panic or abandoned objects)?

* A) Normal frames produce high reconstruction error, while anomalies produce zero error

* B) Anomalous frames deviate from learned normal patterns and yield a high reconstruction error exceeding a threshold

* C) It counts the exact number of pixels in the frame

* D) It translates video into SQL queries

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** Because the model only learns to reconstruct normal spatiotemporal patterns, novel anomalous events cause sharp spikes in reconstruction loss.

**Q452.** Which optimizer adapts learning rates individually for each parameter using estimates of both first-order moments (mean) and second-order moments (uncentered variance) of gradients?

* A) Vanilla Batch Gradient Descent

* B) Adam (Adaptive Moment Estimation)

* C) Perceptron Rule

* D) Grid Search

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Adam combines momentum (first moment) and RMSprop (second moment) with bias correction, making it the default optimizer in deep learning.

**Q453.** In Natural Language Processing, what is **Tokenization**?

* A) Encrypting text using AES-256

* B) Splitting raw text into smaller discrete units (words, subwords like BPE, or characters) that can be mapped to numerical IDs

* C) Translating audio into MP3 format

* D) Removing all vowels from sentences

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Tokenization segments unstructured text into atomic tokens before embedding lookup.

**Q454.** What does **Named Entity Recognition (NER)** accomplish in automated emergency call transcript analysis?

* A) Measures the speaker's audio pitch

* B) Identifies and classifies key entities in text into predefined categories such as Person Names, Locations, Organizations, Dates, and Vehicle Plates

* C) Summarizes a 10-page document into one word

* D) Checks spelling errors

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** NER extracts structured entities (e.g., street names, landmarks, suspect names) from unstructured incident reports or call transcripts.

**Q455.** In Q-Learning (a model-free Reinforcement Learning algorithm), what does the action-value function $Q(s, a)$ represent?

* A) The immediate probability of transitioning to state $s$

* B) The expected cumulative discounted future reward obtained by taking action $a$ in state $s$ and following the optimal policy thereafter

* C) The total number of states in the environment

* D) The learning rate hyperparameter

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** $Q(s,a)$ estimates long-term expected return for state-action pairs, updated iteratively via the Bellman optimality equation.

**Q456.** What is **Explainable AI (XAI)**, and why is it vital in law enforcement and Safe City decision-support systems?

* A) Making AI models run twice as fast on mobile phones

* B) Techniques (such as SHAP, LIME, and Grad-CAM) that make AI predictions transparent, interpretable, and auditable by human operators and legal oversight

* C) Hiding model weights from system administrators

* D) Training models purely on synthetic data

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** XAI provides human-understandable justifications for model outputs, ensuring accountability, fairness, and evidentiary trust in policing applications.

**Q457.** In Computer Vision, what does **Intersection over Union (IoU)** measure when evaluating an object detection model?

* A) The frame rate (FPS) of the camera

* B) The ratio of the overlapping area between the predicted bounding box and the ground-truth bounding box to the area of their union

* C) The color histogram similarity between two images

* D) The file size ratio after JPEG compression

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** $\text{IoU} = \frac{\text{Area of Overlap}}{\text{Area of Union}} \in [0, 1]$, used to determine whether a detected bounding box counts as a True Positive (typically $\text{IoU} \ge 0.5$).

**Q458.** What is **Semantic Segmentation** in Computer Vision?

* A) Assigning a single class label to an entire image

* B) Classifying every individual pixel in an image into a semantic category (e.g., road, pedestrian, vehicle, building)

* C) Detecting facial landmarks only

* D) Cropping image borders

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Semantic segmentation performs dense pixel-level classification across the entire image plane.

**Q459.** In AI safety and LLM deployment, what is a **Hallucination**?

* A) A hardware GPU overheating failure

* B) When a generative AI model produces fluent, confident-sounding output that is factually false, fabricated, or ungrounded in source data

* C) An infinite loop in a Python script

* D) Visual distortion caused by low camera resolution

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Hallucinations occur when probabilistic language models generate plausible-sounding tokens that contradict factual reality or retrieved context.

## Section E: Data Sciences

*Covers Probability Distributions, Bayesian Inference, Regression & Diagnostics, Experimental Design (A/B Testing), Feature Engineering, and Big Data Ecosystems.*

**Q460.** According to Bayes' Theorem, how is the posterior probability $P(H \mid E)$ of a hypothesis $H$ given observed evidence $E$ calculated?

* A) $\frac{P(E \mid H) \cdot P(H)}{P(E)}$

* B) $\frac{P(H \mid E) \cdot P(E)}{P(H)}$

* C) $P(E \mid H) + P(H) - P(E)$

* D) $\frac{P(E)}{P(H)}$

* **Answer:** A

* **Difficulty:** Normal

* **Explanation:** Bayes' theorem updates prior belief $P(H)$ with likelihood $P(E \mid H)$ normalized by marginal evidence $P(E)$.

**Q461.** Which probability distribution models the number of discrete independent events (such as emergency `15` calls arriving at a dispatch center) occurring within a fixed interval of time or space at a known constant average rate $\lambda$?

* A) Uniform Distribution

* B) Poisson Distribution

* C) Student's $t$-Distribution

* D) Beta Distribution

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** The Poisson distribution $P(X = k) = \frac{\lambda^k e^{-\lambda}}{k!}$ models count arrivals over fixed time/space intervals.

**Q462.** What does the **Central Limit Theorem (CLT)** state?

* A) Every raw dataset is normally distributed

* B) Regardless of the underlying population distribution (with finite variance), the sampling distribution of the sample mean approaches a Normal distribution as the sample size $n$ becomes sufficiently large

* C) Increasing sample size increases standard error

* D) The median is always equal to the mean

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** CLT underpins parametric hypothesis testing and confidence intervals by guaranteeing Gaussian behavior of sample means for large $n$ (typically $n \ge 30$).

**Q463.** In statistical hypothesis testing, what is a **Type I Error** ($\alpha$)?

* A) Failing to reject a false null hypothesis

* B) Rejecting a true null hypothesis (a False Positive finding)

* C) Using an overly large sample size

* D) Dividing by zero in ANOVA

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Type I error ($\alpha$, significance level) occurs when we conclude an effect exists when in reality $H_0$ is true; Type II error ($\beta$) is failing to reject a false $H_0$.

**Q464.** What does **Statistical Power** ($1 - \beta$) of a hypothesis test represent?

* A) The probability of making a Type I error

* B) The probability that the test correctly rejects a false null hypothesis when a true effect actually exists

* C) The variance of the dependent variable

* D) The degrees of freedom in a Chi-Square test

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** Power ($1 - \beta$, conventionally targeted at $\ge 0.80$) measures sensitivity to detect a genuine effect and increases with larger sample sizes and effect sizes.

**Q465.** Which statistical test is used to compare the means of **three or more** independent groups simultaneously without inflating the family-wise Type I error rate?

* A) Paired $t$-test

* B) One-Way ANOVA (Analysis of Variance)

* C) McNemar's Test

* D) Durbin-Watson Test

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** One-Way ANOVA uses an $F$-statistic comparing between-group variance to within-group variance across $k \ge 3$ groups.

**Q466.** In linear regression, what does the **Coefficient of Determination ($R^2$)** represent?

* A) The slope of the regression line

* B) The proportion of total variance in the dependent target variable explained by the independent predictor variables

* C) The correlation between two independent variables

* D) The $p$-value of the intercept

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** $R^2 = 1 - \frac{SS_{\text{res}}}{SS_{\text{tot}}} \in [0, 1]$ quantifies goodness-of-fit in terms of explained variance.

**Q467.** Why is **Adjusted $R^2$** preferred over ordinary $R^2$ when comparing multiple regression models with different numbers of predictors?

* A) Ordinary $R^2$ can become negative

* B) Ordinary $R^2$ never decreases when arbitrary irrelevant predictors are added, whereas Adjusted $R^2$ penalizes unnecessary model complexity

* C) Adjusted $R^2$ ignores sample size

* D) Adjusted $R^2$ works only for logistic regression

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** Adjusted $R^2$ increases only if a newly added predictor improves the model more than expected by chance.

**Q468.** What is **Heteroscedasticity** in regression analysis?

* A) When predictor variables are normally distributed

* B) When the variance of the regression residuals (errors) is non-constant across different levels of the independent variables

* C) When the intercept equals zero

* D) When the dataset contains duplicate primary keys

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** Heteroscedasticity violates the OLS homoscedasticity assumption, causing biased standard errors and invalid confidence intervals.

**Q469.** Which loss function is most robust against extreme target outliers in regression tasks?

* A) Mean Squared Error (MSE)

* B) Mean Absolute Error (MAE) / Huber Loss

* C) Cross-Entropy Loss

* D) Hinge Loss

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Because MSE squares residuals, large outliers disproportionately dominate the gradient; MAE scales linearly with error magnitude and is far more outlier-resistant.

**Q470.** In **k-Fold Cross-Validation**, if a dataset of 1,000 records is evaluated using $k = 5$ folds, how many records are used for **training** in each fold iteration?

* A) 200

* B) 500

* C) 800

* D) 1,000

* **Answer:** C

* **Difficulty:** Normal

* **Explanation:** In 5-fold CV, each fold holds out $1000 / 5 = 200$ samples for validation and trains on the remaining $4 \times 200 = 800$ samples.

**Q471.** Which dimensionality reduction algorithm is **non-linear** and specifically designed to preserve local neighborhood similarities when visualizing high-dimensional embeddings in 2D or 3D?

* A) Linear Discriminant Analysis (LDA)

* B) t-SNE (t-Distributed Stochastic Neighbor Embedding)

* C) Ordinary Least Squares

* D) StandardScaler

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** t-SNE converts pairwise Euclidean distances into conditional probabilities and minimizes KL-divergence to reveal local cluster structures visually.

**Q472.** In Apache Spark (a unified Big Data processing engine), what is the key performance advantage over traditional Hadoop MapReduce?

* A) Spark stores all data exclusively on magnetic tape

* B) Spark performs in-memory distributed computation using Directed Acyclic Graphs (DAGs), avoiding costly disk writes between intermediate stages

* C) Spark only runs on a single laptop core

* D) Spark replaces SQL with COBOL

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** By caching intermediate datasets in cluster RAM and optimizing execution plans via DAGs, Spark runs iterative analytics up to 100x faster than disk-bound MapReduce.

**Q473.** What is a **Data Lakehouse** architecture?

* A) A physical server room built near a river

* B) A modern unified data platform combining the low-cost, open-format unstructured storage of a Data Lake with the ACID transactions, schema enforcement, and governance of a Data Warehouse

* C) A backup tape archive for MS Access files

* D) A network firewall appliance

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** Technologies like Delta Lake, Apache Iceberg, and Apache Hudi bring warehouse ACID reliability directly onto open cloud object storage (Parquet files).

**Q474.** Why is **Apache Parquet** the preferred columnar file format for analytical Big Data queries over row-oriented **CSV** files?

* A) Parquet files are plain text readable in Notepad

* B) Columnar storage allows query engines to read only the required columns (projection pushdown) and achieve superior type-specific compression

* C) Parquet files do not support numeric data types

* D) CSV files require a Hadoop cluster to open

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Column-oriented layouts minimize disk I/O during analytical aggregations and compress homogeneous column values efficiently.

**Q475.** In A/B Testing (online controlled experimentation), why is **Randomization** of users into Control (A) and Treatment (B) groups essential?

* A) To ensure Group B always has twice as many users as Group A

* B) To eliminate selection bias and balance both observed and unobserved confounding variables across groups so causal attribution is valid

* C) To guarantee a statistically significant $p$-value

* D) To avoid collecting baseline metrics

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Random assignment isolates the treatment effect from external confounders, establishing causal inference.

**Q476.** Which correlation metric measures **monotonic** rank-order association between two variables without assuming linearity or normal distributions?

* A) Pearson's $r$

* B) Spearman's Rank Correlation ($\rho$)

* C) Euclidean Distance

* D) Cosine Similarity

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Spearman's $\rho$ computes Pearson correlation on ranked values, capturing any strictly monotonic relationship and resisting outliers.

**Q477.** In **Precision-Recall** trade-offs for a binary classifier, if you **lower** the classification probability threshold from $0.50$ to $0.20$:

* A) Recall generally increases while Precision typically decreases

* B) Precision increases while Recall drops to zero

* C) Both Precision and Recall remain completely unchanged

* D) Accuracy always reaches 100%

* **Answer:** A

* **Difficulty:** Moderate

* **Explanation:** Lowering the decision threshold flags more instances as positive, capturing more true positives (higher Recall) at the cost of admitting more false positives (lower Precision).

**Q478.** What is **Feature Hashing (the Hashing Trick)** in high-cardinality categorical feature engineering?

* A) Encrypting sensitive PII columns with SHA-256

* B) Applying a hash function to map arbitrary categorical strings (such as millions of URLs or device IDs) into a fixed-size vector space without maintaining a vocabulary dictionary

* C) Deleting all text columns from a DataFrame

* D) Sorting rows alphabetically

* **Answer:** B

* **Difficulty:** Difficult

* **Explanation:** Feature hashing bounds memory footprint cleanly for streaming and high-cardinality text/categorical data at the minor trade-off of occasional hash collisions.

**Q479.** In Data Governance, what does **PII** stand for?

* A) Public Internet Infrastructure

* B) Personally Identifiable Information

* C) Primary Index Identifier

* D) Protocol Interface Integration

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** PII includes any data (such as CNIC numbers, phone numbers, home addresses, or facial biometrics) that can identify a specific individual and requires strict privacy protection.

**Q480.** Which chart type is ideal for visualizing the joint distribution and potential linear or non-linear correlation between two continuous numerical variables?

* A) Pie Chart

* B) Scatter Plot

* C) Stacked Bar Chart

* D) Treemap

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Scatter plots display individual $(x, y)$ coordinate pairs to reveal correlation patterns, clusters, and bivariate outliers.

## Section F: General Knowledge (Pakistan Affairs & Current Affairs)

*Covers Pakistan Studies, Geography, Constitutional Articles, National Institutions, Policing/Safe Cities, and Regional/Global Affairs.*

**Q481.** Who was the first Chief Justice of the Federal Court (now Supreme Court) of Pakistan?

* A) Justice Alvin Robert Cornelius

* B) Sir Abdul Rashid

* C) Justice Muhammad Munir

* D) Justice Hamoodur Rahman

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Sir Mian Abdul Rashid served as the first Chief Justice of Pakistan from June 1949 to June 1954.

**Q482.** Which mountain peak in Pakistan is the second-highest mountain in the world at $8,611\text{ meters}$ ($28,251\text{ feet}$)?

* A) Nanga Parbat

* B) K2 (Mount Godwin-Austen / Chhogori)

* C) Broad Peak

* D) Gasherbrum I

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** K2, located in the Karakoram Range on the Gilgit-Baltistan–Xinjiang border, is Earth's second-highest summit after Mount Everest.

**Q483.** The Objectives Resolution, which laid down the foundational ideological and democratic principles for Pakistan's future constitutions, was passed by the Constituent Assembly on:

* A) August 14, 1947

* B) March 12, 1949

* C) March 23, 1956

* D) August 14, 1973

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Moved by Prime Minister Liaquat Ali Khan, the Objectives Resolution was adopted on March 12, 1949, and later made a substantive part of the 1973 Constitution via Article 2-A.

**Q484.** Which river is known as the longest river entirely within or flowing through Pakistan, originating near Lake Manasarovar in Tibet and emptying into the Arabian Sea?

* A) River Jhelum

* B) River Indus

* C) River Chenab

* D) River Sutlej

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** The Indus River ($3,180\text{ km}$) is Pakistan's primary lifeline river system.

**Q485.** Where is the headquarters of the **Punjab Safe Cities Authority (PSCA)** and its flagship Punjab Police Integrated Command, Control and Communication ($PPIC^3$) Center located?

* A) Rawalpindi

* B) Qurban Lines, Lahore

* C) Faisalabad

* D) Multan

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** The flagship $PPIC^3$ center and PSCA headquarters are situated at Qurban Lines, Lahore.

**Q486.** Which dam in Pakistan is the largest earth-filled dam in the world by structural volume and sits on the Indus River in Khyber Pakhtunkhwa?

* A) Mangla Dam

* B) Tarbela Dam

* C) Warsak Dam

* D) Hub Dam

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Completed in 1976 in Haripur/Swabi, Tarbela Dam is the world's largest earth-filled dam.

**Q487.** In Pakistan's constitutional framework, which article establishes **Urdu** as the national language of Pakistan while making arrangements for its official use?

* A) Article 25

* B) Article 251

* C) Article 140-A

* D) Article 62

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** Article 251 of the 1973 Constitution designates Urdu as the National Language of Pakistan.

**Q488.** Which Pakistani scientist shared the 1979 Nobel Prize in Physics for his foundational contributions to the Electroweak Unification Theory?

* A) Dr. Atta-ur-Rahman

* B) Dr. Abdus Salam

* C) Dr. Samar Mubarakmand

* D) Dr. Riazuddin

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Dr. Abdus Salam became Pakistan's first Nobel laureate in 1979 alongside Sheldon Glashow and Steven Weinberg.

**Q489.** Which pass connects Peshawar (Pakistan) with Jalalabad (Afghanistan) through the Spin Ghar mountains?

* A) Bolan Pass

* B) Khyber Pass

* C) Tochi Pass

* D) Gomal Pass

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** The historic Khyber Pass links Peshawar Valley with Afghanistan's Nangarhar province.

**Q490.** In which year did Pakistan conduct its nuclear tests at Chagai Hills in Balochistan (Youm-e-Takbir)?

* A) May 28, 1996

* B) May 28, 1998

* C) May 11, 1998

* D) October 12, 1999

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Pakistan conducted five nuclear tests on May 28, 1998 (and a sixth on May 30), commemorated annually as Youm-e-Takbir.

**Q491.** Which organization serves as Pakistan's national telecommunications and ICT regulator responsible for licensing spectrum, SIM biometric verification policies, and telecom quality standards?

* A) PEMRA

* B) PTA (Pakistan Telecommunication Authority)

* C) NADRA

* D) NITB

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Established under the Pakistan Telecommunication (Re-organization) Act 1996, PTA regulates telecom operators, spectrum allocation, and digital consumer protection.

**Q492.** Which Pakistani federal authority maintains the centralized Citizen Biometric Database and issues Computerized National Identity Cards (CNICs) integrated with Safe City verification APIs?

* A) FIA

* B) NADRA (National Database and Registration Authority)

* C) FBR

* D) SECP

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** NADRA manages Pakistan's biometric civil registry and identity verification infrastructure.

**Q493.** Which coastal port in Balochistan lies near the Strait of Hormuz and serves as the deep-sea maritime terminus of the China-Pakistan Economic Corridor (CPEC)?

* A) Port Qasim

* B) Gwadar Port

* C) Pasni Port

* D) Ormara Port

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Gwadar Port is a warm-water deep-sea port on the Arabian Sea coast of Balochistan.

**Q494.** What is the total number of districts in Punjab province (following recent administrative divisions including Murree, Talagang, Kot Addu, Wazirabad, and Taunsa)?

* A) 36

* B) 41

* C) 32

* D) 45

* **Answer:** B

* **Difficulty:** Moderate

* **Explanation:** Punjab expanded from 36 to 41 districts across 10 administrative divisions.

**Q495.** Which international financial institution is headquartered in Washington, D.C., and provides balance-of-payments stabilization programs and economic surveillance to member nations?

* A) Asian Development Bank (ADB)

* B) International Monetary Fund (IMF)

* C) Bank for International Settlements (BIS)

* D) Islamic Development Bank (IsDB)

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** The IMF is headquartered in Washington, D.C. (ADB is in Manila; IsDB is in Jeddah).

**Q496.** Which Pakistani national hero received the first **Nishan-e-Haider** for his supreme gallantry during the 1947–1948 Kashmir War?

* A) Major Tufail Muhammad

* B) Captain Raja Muhammad Sarwar

* C) Major Aziz Bhatti

* D) Pilot Officer Rashid Minhas

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Captain Raja Muhammad Sarwar Shaheed was awarded Pakistan's highest military gallantry award, Nishan-e-Haider, for his action in Uri sector in July 1948.

**Q497.** What is the name of the famous salt mine in Jhelum District, Punjab, which is the second-largest salt mine in the world?

* A) Warcha Salt Mine

* B) Khewra Salt Mine

* C) Kalabagh Salt Mine

* D) Bahadurkhel Salt Mine

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Khewra Salt Mine in the Salt Range of Pind Dadan Khan, Jhelum, is globally renowned for Himalayan pink rock salt.

**Q498.** Which international treaty aims to limit global warming to well below $2^\circ\text{C}$ (preferably $1.5^\circ\text{C}$) compared to pre-industrial levels?

* A) Kyoto Protocol

* B) Paris Agreement (2015)

* C) Montreal Protocol

* D) Geneva Convention

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Adopted at COP21 in December 2015, the Paris Agreement governs global climate change mitigation and adaptation.

**Q499.** Who composed the music of Pakistan's National Anthem (*Qaumi Tarana*) in 1949?

* A) Hafeez Jalandhari

* B) Ahmad Ghulamali Chagla

* C) Sohail Rana

* D) Nusrat Fateh Ali Khan

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** Ahmad G. Chagla composed the musical score in 1949, and Hafeez Jalandhari wrote the lyrics in 1952.

**Q500.** Which international body maintains the global registry of IP address blocks and root DNS zones via its IANA (Internet Assigned Numbers Authority) function?

* A) ITU

* B) ICANN (Internet Corporation for Assigned Names and Numbers)

* C) IEEE

* D) W3C

* **Answer:** B

* **Difficulty:** Normal

* **Explanation:** ICANN coordinates unique internet identifiers globally, overseeing IP address allocation (through RIRs like APNIC) and the Domain Name System root zone.

*End of Set 2 (MCQs 251–500). Ready for Set 3 (MCQs 501–750) upon your prompt.*