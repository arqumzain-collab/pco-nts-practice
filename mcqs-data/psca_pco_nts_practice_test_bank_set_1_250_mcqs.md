# Punjab Safe Cities Authority (PSCA) — Police Communication Officer (PCO)
## NTS Practice Test Bank — Set 1 of 5 (250 MCQs)

**Exam Alignment:** PSCA PCO Syllabus, NTS Analytical/Subject Pattern, HEC 16-Year Computing & Telecom Outlines (BCS, BBIT, BS Telecom, MCS, MSc IT, MBA-IT), and MS Office Suite.  
**Difficulty Progression:** Normal (40%) $\rightarrow$ Moderate (40%) $\rightarrow$ Difficult/Scenario-Based (20%).  
**Formatting Standard:** Structured Markdown for direct JSON/Web-App parser ingestion.

---

### Distribution Matrix (Set 1: 250 Questions)
| Section | Core Area | Official Weightage | Normalized Share | Questions in Set 1 |
| :--- | :--- | :---: | :---: | :---: |
| **Section A** | Information Technology & Telecom (HEC Core) | 40% | 33.3% | Q1 – Q84 (84 MCQs) |
| **Section B** | Basic Computer Knowledge & MS Office | 30% | 25.0% | Q85 – Q146 (62 MCQs) |
| **Section C** | English (Grammar, Vocabulary, Comprehension) | 20% | 16.7% | Q147 – Q188 (42 MCQs) |
| **Section D** | Artificial Intelligence | 10% | 8.3% | Q189 – Q209 (21 MCQs) |
| **Section E** | Data Sciences | 10% | 8.3% | Q210 – Q230 (21 MCQs) |
| **Section F** | General Knowledge (Pakistan & Current Affairs) | 10% | 8.3% | Q231 – Q250 (20 MCQs) |

---

## Section A: Information Technology & Telecom (HEC 16-Year Core)
*Covers Computer Networks, Telecommunications, Operating Systems, Databases, Software Engineering, Data Structures, OOP, and Information Security.*

**Q1.** In the OSI reference model, which layer is responsible for dialog control, token management, and synchronization?
- A) Transport Layer
- B) Session Layer
- C) Presentation Layer
- D) Network Layer
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** The Session Layer (Layer 5) establishes, manages, and terminates sessions between applications, including dialog control and synchronization checkpoints.

**Q2.** What is the theoretical maximum data rate of a noiseless channel with a bandwidth of $4\text{ kHz}$ using 8 discrete signal levels according to the Nyquist theorem?
- A) $12\text{ kbps}$
- B) $24\text{ kbps}$
- C) $32\text{ kbps}$
- D) $64\text{ kbps}$
- **Answer:** B
- **Difficulty:** Moderate
- **Explanation:** According to Nyquist's formula, $\text{BitRate} = 2 \times B \times \log_2(L) = 2 \times 4000 \times \log_2(8) = 8000 \times 3 = 24,000\text{ bps} = 24\text{ kbps}$.

**Q3.** Which multiplexing technique shifts each signal to a different carrier frequency and is traditionally used in analog television and radio broadcasting?
- A) TDM
- B) WDM
- C) FDM
- D) CDM
- **Answer:** C
- **Difficulty:** Normal
- **Explanation:** Frequency Division Multiplexing (FDM) divides the available bandwidth into non-overlapping frequency bands, each carrying a separate signal.

**Q4.** In IPv4 addressing, how many usable host IP addresses are available in a subnet with a mask of `255.255.255.224` (`/27`)?
- A) 14
- B) 30
- C) 32
- D) 62
- **Answer:** B
- **Difficulty:** Moderate
- **Explanation:** A `/27` subnet leaves $32 - 27 = 5$ host bits. Usable hosts $= 2^5 - 2 = 32 - 2 = 30$.

**Q5.** Which routing protocol uses the Dijkstra Shortest Path First (SPF) algorithm and divides an Autonomous System into areas?
- A) RIPv2
- B) BGP
- C) OSPF
- D) EIGRP
- **Answer:** C
- **Difficulty:** Normal
- **Explanation:** Open Shortest Path First (OSPF) is a link-state routing protocol that uses Dijkstra's algorithm to compute the shortest path tree.

**Q6.** In cellular telecommunications, what technology enables a 4G LTE network to achieve higher peak data rates by combining multiple frequency bands simultaneously?
- A) Frequency Hopping
- B) Carrier Aggregation
- C) Cell Splitting
- D) Handover Optimization
- **Answer:** B
- **Difficulty:** Moderate
- **Explanation:** Carrier Aggregation (CA) combines multiple component carriers across contiguous or non-contiguous spectrum bands to increase bandwidth and throughput.

**Q7.** Which phenomenon in optical fiber communication occurs when different wavelengths of light travel at slightly different speeds through the core, causing pulse broadening?
- A) Rayleigh Scattering
- B) Chromatic Dispersion
- C) Attenuation
- D) Modal Reflection
- **Answer:** B
- **Difficulty:** Difficult
- **Explanation:** Chromatic dispersion arises because the refractive index of silica glass varies with wavelength, causing different spectral components of a light pulse to arrive at different times.

**Q8.** In TCP congestion control, what happens immediately after a triple duplicate ACK is received (TCP Reno)?
- A) Slow start threshold is set to 1 MSS and `cwnd` drops to 1
- B) Fast Retransmit and Fast Recovery are triggered, halving `cwnd`
- C) The connection is reset with an RST flag
- D) The sliding window size is doubled
- **Answer:** B
- **Difficulty:** Difficult
- **Explanation:** Unlike a timeout (which triggers Slow Start), three duplicate ACKs indicate mild congestion, prompting Fast Retransmit and Fast Recovery (`ssthresh = cwnd/2`, `cwnd = ssthresh + 3`).

**Q9.** Which GSM network element stores subscriber-specific authentication keys ($K_i$) and generates authentication triplets?
- A) HLR
- B) VLR
- C) AuC
- D) EIR
- **Answer:** C
- **Difficulty:** Moderate
- **Explanation:** The Authentication Center (AuC) is coupled with the HLR and stores the secret key $K_i$ for each SIM card to authenticate subscribers and generate encryption keys.

**Q10.** In VoIP systems used in emergency command centers, which protocol is typically responsible for establishing, modifying, and terminating multimedia sessions?
- A) RTP
- B) RTCP
- C) SIP
- D) MGCP
- **Answer:** C
- **Difficulty:** Normal
- **Explanation:** Session Initiation Protocol (SIP) is an application-layer signaling protocol used to initiate, maintain, and terminate real-time voice and video sessions.

**Q11.** What is the standard frame size of an ATM (Asynchronous Transfer Mode) cell?
- A) 48 bytes
- B) 53 bytes
- C) 64 bytes
- D) 128 bytes
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** ATM uses fixed-length cells of 53 bytes, consisting of a 5-byte header and a 48-byte payload.

**Q12.** Which modulation scheme is used in 5G NR (New Radio) downlink to provide high spectral efficiency and robustness against multipath fading?
- A) GMSK
- B) CP-OFDM
- C) QAM-8
- D) FSK
- **Answer:** B
- **Difficulty:** Moderate
- **Explanation:** Cyclic Prefix Orthogonal Frequency Division Multiplexing (CP-OFDM) is the primary waveform for 5G NR downlink and is also supported in uplink.

**Q13.** In database normalization, a relation is in Third Normal Form (3NF) if it is in 2NF and has no:
- A) Partial dependencies
- B) Multi-valued dependencies
- C) Transitive dependencies
- D) Join dependencies
- **Answer:** C
- **Difficulty:** Normal
- **Explanation:** 3NF eliminates transitive dependencies where a non-prime attribute depends on another non-prime attribute rather than directly on the primary key.

**Q14.** Consider a schedule $S$ of two transactions $T_1$ and $T_2$. If $T_1$ reads a data item written by $T_2$ before $T_2$ commits, and $T_2$ subsequently aborts, what type of schedule is $S$?
- A) Cascadeless schedule
- B) Strict schedule
- C) Non-recoverable schedule (if $T_1$ commits first)
- D) Serial schedule
- **Answer:** C
- **Difficulty:** Difficult
- **Explanation:** Reading uncommitted data is a dirty read. If $T_1$ commits before $T_2$ aborts, the schedule becomes non-recoverable, violating ACID durability and atomicity.

**Q15.** Which SQL isolation level prevents dirty reads and non-repeatable reads, but still allows phantom reads?
- A) Read Uncommitted
- B) Read Committed
- C) Repeatable Read
- D) Serializable
- **Answer:** C
- **Difficulty:** Moderate
- **Explanation:** Repeatable Read locks rows read during a transaction so they cannot be modified by others, preventing non-repeatable reads, though newly inserted rows (phantoms) may still appear.

**Q16.** In a B+ Tree of order $p$, where are the actual data pointers (or records) stored?
- A) At the root node only
- B) In all internal and leaf nodes
- C) Exclusively in the leaf nodes
- D) In the parent of leaf nodes
- **Answer:** C
- **Difficulty:** Normal
- **Explanation:** Unlike standard B-Trees, B+ Trees store all data pointers solely in the leaf nodes, which are linked sequentially for efficient range queries.

**Q17.** Which SQL command is used to remove all rows from a table quickly without logging individual row deletions and cannot be rolled back in standard DBMS implementations?
- A) `DELETE`
- B) `DROP`
- C) `TRUNCATE`
- D) `REMOVE`
- **Answer:** C
- **Difficulty:** Normal
- **Explanation:** `TRUNCATE` is a DDL command that deallocates data pages rather than deleting rows one by one, making it faster than `DELETE` and generally non-recoverable via rollback.

**Q18.** In Operating Systems, what condition occurs when a process spends more time paging than executing actual instructions?
- A) Starvation
- B) Thrashing
- C) Deadlock
- D) Fragmentation
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** Thrashing happens when the working set of active processes exceeds available physical RAM, leading to continuous page faults and severe performance degradation.

**Q19.** Which CPU scheduling algorithm can lead to the "convoy effect," where short processes wait behind one very long CPU-bound process?
- A) Shortest Job First (SJF)
- B) Round Robin (RR)
- C) First-Come, First-Served (FCFS)
- D) Multilevel Feedback Queue
- **Answer:** C
- **Difficulty:** Normal
- **Explanation:** In FCFS, if a CPU-intensive process arrives first, all subsequent I/O-bound or short processes must wait for it to finish, lowering CPU and device utilization.

**Q20.** In a system using Banker's Algorithm for deadlock avoidance, what does the `Need` matrix equal?
- A) $\text{Allocation} - \text{Max}$
- B) $\text{Max} - \text{Allocation}$
- C) $\text{Available} + \text{Allocation}$
- D) $\text{Max} + \text{Available}$
- **Answer:** B
- **Difficulty:** Moderate
- **Explanation:** The remaining resource need of each process is computed as $\text{Need}[i,j] = \text{Max}[i,j] - \text{Allocation}[i,j]$.

**Q21.** If a system has a 32-bit logical address space and a page size of $4\text{ KB}$, how many entries are required in a standard single-level page table?
- A) $2^{10}$
- B) $2^{12}$
- C) $2^{20}$
- D) $2^{22}$
- **Answer:** C
- **Difficulty:** Difficult
- **Explanation:** Page size $4\text{ KB} = 2^{12}$ bytes, requiring 12 bits for the page offset. The remaining $32 - 12 = 20$ bits index the page table, giving $2^{20}$ entries.

**Q22.** Which Inter-Process Communication (IPC) mechanism is the fastest because it requires no kernel intervention once established?
- A) Message Queues
- B) Named Pipes (FIFOs)
- C) Shared Memory
- D) Unix Domain Sockets
- **Answer:** C
- **Difficulty:** Moderate
- **Explanation:** Once shared memory is mapped into the address spaces of cooperating processes, data transfers occur directly in user space without system calls.

**Q23.** What is the worst-case time complexity of QuickSort when the pivot is consistently chosen as the smallest or largest element?
- A) $O(n \log n)$
- B) $O(n^2)$
- C) $O(n)$
- D) $O(\log n)$
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** Unbalanced partitioning where one subarray has $n-1$ elements and the other has $0$ yields the recurrence $T(n) = T(n-1) + O(n)$, which solves to $O(n^2)$.

**Q24.** Which data structure is optimally used to implement Dijkstra's shortest path algorithm for sparse graphs to achieve $O((V + E) \log V)$ time complexity?
- A) Adjacency Matrix with Array
- B) Binary Min-Heap (Priority Queue)
- C) Doubly Linked List
- D) Stack
- **Answer:** B
- **Difficulty:** Moderate
- **Explanation:** Using an adjacency list combined with a binary min-heap reduces extract-min and decrease-key operations to $O(\log V)$.

**Q25.** In a binary search tree (BST), which traversal yields the elements in strictly ascending sorted order?
- A) Pre-order
- B) Post-order
- C) In-order
- D) Level-order
- **Answer:** C
- **Difficulty:** Normal
- **Explanation:** In-order traversal visits the left subtree, then the root, and finally the right subtree, producing sorted output for a valid BST.

**Q26.** What is the minimum number of nodes in an AVL tree of height $h = 4$ (where a single root node has height $0$)?
- A) 7
- B) 12
- C) 15
- D) 20
- **Answer:** B
- **Difficulty:** Difficult
- **Explanation:** Using $N(h) = N(h-1) + N(h-2) + 1$ with $N(0)=1, N(1)=2$: $N(2)=4, N(3)=7, N(4)=12$.

**Q27.** In Object-Oriented Programming (OOP), which SOLID principle states that objects of a superclass should be replaceable with objects of a subclass without breaking the application?
- A) Single Responsibility Principle
- B) Open/Closed Principle
- C) Liskov Substitution Principle
- D) Interface Segregation Principle
- **Answer:** C
- **Difficulty:** Moderate
- **Explanation:** The Liskov Substitution Principle (LSP) ensures behavioral subtyping so derived classes honor the contracts established by their base classes.

**Q28.** In C++, what happens if a base class destructor is NOT declared `virtual` and a derived class object is deleted through a base class pointer?
- A) Compilation error occurs
- B) Both destructors run in reverse order
- C) Undefined behavior (typically only the base destructor runs, causing a memory leak)
- D) Garbage collector cleans the derived object
- **Answer:** C
- **Difficulty:** Moderate
- **Explanation:** Without a virtual destructor, static binding invokes only the base class destructor, leaving derived class resources unfreed.

**Q29.** Which Gang of Four (GoF) design pattern ensures a class has only one instance and provides a global point of access to it?
- A) Factory Method
- B) Singleton
- C) Adapter
- D) Observer
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** The Singleton pattern restricts instantiation of a class to a single object, commonly used for configuration managers or database connection pools.

**Q30.** In Software Engineering, which testing technique examines the internal code structure, branches, and paths of a program?
- A) Black-box testing
- B) White-box testing
- C) Acceptance testing
- D) Alpha testing
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** White-box (structural) testing uses knowledge of internal logic to design test cases covering statements, branches, and paths.

**Q31.** According to the COCOMO model, which software project mode applies to small, experienced teams working on familiar software in a stable environment?
- A) Organic
- B) Semi-detached
- C) Embedded
- D) Agile
- **Answer:** A
- **Difficulty:** Moderate
- **Explanation:** COCOMO classifies projects into Organic (simple, familiar), Semi-detached (intermediate), and Embedded (tight hardware/operational constraints).

**Q32.** In Agile Scrum, who is responsible for maximizing the value of the product and managing the Product Backlog?
- A) Scrum Master
- B) Product Owner
- C) Development Team Lead
- D) Project Sponsor
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** The Product Owner owns the Product Backlog, prioritizes user stories, and aligns development with stakeholder business value.

**Q33.** Which cryptographic attack exploits the mathematical property that finding two inputs with the same hash output is much easier than finding a specific pre-image?
- A) Brute-force attack
- B) Birthday attack
- C) Replay attack
- D) Side-channel attack
- **Answer:** B
- **Difficulty:** Moderate
- **Explanation:** Based on the birthday paradox, a collision in an $n$-bit hash function can be found in approximately $2^{n/2}$ operations rather than $2^n$.

**Q34.** In Public Key Infrastructure (PKI), what is used to verify that a digital certificate has not been revoked prior to its expiration date?
- A) Diffie-Hellman Exchange
- B) OCSP or CRL
- C) AES-256
- D) Kerberos Ticket
- **Answer:** B
- **Difficulty:** Moderate
- **Explanation:** Online Certificate Status Protocol (OCSP) and Certificate Revocation Lists (CRL) allow clients to check whether a certificate has been invalidated by the CA.

**Q35.** Which symmetric encryption standard replaced DES and uses block sizes of 128 bits with key lengths of 128, 192, or 256 bits?
- A) RSA
- B) Blowfish
- C) AES (Rijndael)
- D) 3DES
- **Answer:** C
- **Difficulty:** Normal
- **Explanation:** Advanced Encryption Standard (AES) operates on a $4 \times 4$ column-major order array of bytes (128-bit block) using substitution-permutation networks.

**Q36.** In web security, what vulnerability occurs when untrusted user input is included in a web page without proper validation or escaping, allowing attackers to execute scripts in a victim's browser?
- A) SQL Injection
- B) Cross-Site Scripting (XSS)
- C) Cross-Site Request Forgery (CSRF)
- D) Directory Traversal
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** XSS injects malicious client-side scripts (typically JavaScript) into web pages viewed by other users.

**Q37.** Which IEEE 802.11 wireless security protocol introduced Simultaneous Authentication of Equals (SAE) to protect against offline dictionary attacks?
- A) WEP
- B) WPA
- C) WPA2-PSK
- D) WPA3
- **Answer:** D
- **Difficulty:** Moderate
- **Explanation:** WPA3 replaces the vulnerable 4-way handshake pre-shared key exchange with SAE (Dragonfly handshake), providing forward secrecy.

**Q38.** In Computer Architecture, what hazard occurs in a pipelined processor when an instruction depends on the result of a previous instruction still in the pipeline?
- A) Structural hazard
- B) Data hazard
- C) Control hazard
- D) Memory hazard
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** Data hazards (RAW, WAR, WAW) arise from data dependencies between instructions overlapping in the execution pipeline.

**Q39.** Which cache mapping technique allows a main memory block to be placed into any line of the cache?
- A) Direct Mapping
- B) Set-Associative Mapping
- C) Fully Associative Mapping
- D) Sector Mapping
- **Answer:** C
- **Difficulty:** Normal
- **Explanation:** Fully associative mapping offers maximum flexibility and minimal conflict misses by permitting any block to reside in any cache slot, though it requires parallel tag comparison.

**Q40.** What is the hexadecimal equivalent of the binary number `110110101110`?
- A) `DAE`
- B) `CBE`
- C) `DBE`
- D) `EAE`
- **Answer:** A
- **Difficulty:** Normal
- **Explanation:** Grouping into 4-bit nibbles from right: `1101` = D (13), `1010` = A (10), `1110` = E (14) $\rightarrow$ `DAE`.

**Q41.** Which Boolean algebra theorem states that $\overline{A \cdot B} = \overline{A} + \overline{B}$?
- A) Absorption Law
- B) De Morgan's Theorem
- C) Distributive Law
- D) Consensus Theorem
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** De Morgan's first theorem states that the complement of a product equals the sum of the complements.

**Q42.** How many select lines are required for a $32\text{-to-}1$ multiplexer?
- A) 4
- B) 5
- C) 6
- D) 8
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** Since $2^5 = 32$, 5 select lines are needed to address all 32 input lines.

**Q43.** In Linux/Unix systems, what numeric `chmod` permission grants read, write, and execute to the owner, and read and execute only to the group and others?
- A) `755`
- B) `744`
- C) `644`
- D) `775`
- **Answer:** A
- **Difficulty:** Normal
- **Explanation:** Owner: $4+2+1=7$; Group: $4+0+1=5$; Others: $4+0+1=5 \rightarrow$ `755`.

**Q44.** Which Linux command is used to trace the route packets take to a destination host while displaying hop-by-hop latency?
- A) `netstat`
- B) `traceroute`
- C) `nslookup`
- D) `ifconfig`
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** `traceroute` (or `tracert` on Windows) sends packets with incrementing TTL values to map every router hop along the path.

**Q45.** In Cloud Computing, which service model provides customers with virtualized computing resources such as virtual machines, storage, and networks over the internet?
- A) SaaS
- B) PaaS
- C) IaaS
- D) FaaS
- **Answer:** C
- **Difficulty:** Normal
- **Explanation:** Infrastructure as a Service (IaaS) supplies fundamental compute, network, and storage infrastructure (e.g., AWS EC2).

**Q46.** Which protocol is used by a diskless workstation or IoT camera on a Safe City network to automatically obtain an IP address, subnet mask, and default gateway?
- A) ARP
- B) DNS
- C) DHCP
- D) ICMP
- **Answer:** C
- **Difficulty:** Normal
- **Explanation:** Dynamic Host Configuration Protocol (DHCP) automates IP configuration via the DORA (Discover, Offer, Request, Acknowledge) process.

**Q47.** Which ARP mechanism is used when a host sends an ARP request for its own IP address to detect IP conflicts on a local network?
- A) Proxy ARP
- B) Reverse ARP
- C) Gratuitous ARP
- D) Inverse ARP
- **Answer:** C
- **Difficulty:** Difficult
- **Explanation:** Gratuitous ARP broadcasts a request for the sender's own IP address; if a reply is received, an IP conflict exists.

**Q48.** In IPv6, what is the bit length of an IP address?
- A) 32 bits
- B) 64 bits
- C) 128 bits
- D) 256 bits
- **Answer:** C
- **Difficulty:** Normal
- **Explanation:** IPv6 addresses are 128 bits long, written as eight groups of four hexadecimal digits separated by colons.

**Q49.** Which IPv6 address prefix is reserved for Link-Local unicast addresses?
- A) `2000::/3`
- B) `FC00::/7`
- C) `FE80::/10`
- D) `FF00::/8`
- **Answer:** C
- **Difficulty:** Moderate
- **Explanation:** `FE80::/10` identifies link-local addresses valid only within a single broadcast/link segment and not routable beyond the local router.

**Q50.** In a database ER diagram, a weak entity set is always associated with an identifying relationship and is represented graphically by a:
- A) Dashed ellipse
- B) Double rectangle
- C) Double diamond
- D) Solid triangle
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** A weak entity depends on an owner entity for its primary key and is drawn as a double-bordered rectangle.

**Q51.** Which relational algebra operation selects tuples from a relation that satisfy a given predicate?
- A) Projection ($\Pi$)
- B) Selection ($\sigma$)
- C) Cartesian Product ($\times$)
- D) Union ($\cup$)
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** Selection ($\sigma$) filters rows horizontally based on a condition, whereas Projection ($\Pi$) filters columns vertically.

**Q52.** In UML (Unified Modeling Language), which diagram models the dynamic interaction between objects arranged in time sequence?
- A) Class Diagram
- B) Component Diagram
- C) Sequence Diagram
- D) Deployment Diagram
- **Answer:** C
- **Difficulty:** Normal
- **Explanation:** Sequence diagrams depict lifelines and chronological message exchanges between participating objects.

**Q53.** What is the primary purpose of a DMZ (Demilitarized Zone) in enterprise network architecture?
- A) To encrypt internal LAN traffic
- B) To isolate public-facing servers from the internal private network
- C) To speed up DHCP lease renewals
- D) To replace internal switches with hubs
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** A DMZ acts as a buffer subnet hosting external services (web, mail, DNS) so that a breach of a public server does not directly compromise the internal LAN.

**Q54.** Which HTTP status code indicates that the server understood the request, but refuses to authorize it?
- A) 401
- B) 403
- C) 404
- D) 502
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** `403 Forbidden` indicates authenticated or unauthenticated access is explicitly denied, whereas `401 Unauthorized` indicates missing or invalid authentication credentials.

**Q55.** In telecommunications, what is the Nyquist sampling rate for an analog voice signal band-limited to $3.4\text{ kHz}$?
- A) $3.4\text{ kHz}$
- B) $6.8\text{ kHz}$
- C) $8.0\text{ kHz}$
- D) $16.0\text{ kHz}$
- **Answer:** B
- **Difficulty:** Moderate
- **Explanation:** Nyquist sampling theorem requires $f_s \ge 2 f_{\max} = 2 \times 3.4\text{ kHz} = 6.8\text{ kHz}$ (telephony standardizes on $8\text{ kHz}$ to allow guard bands).

**Q56.** What does SNR stand for in communication systems, and how is it expressed in decibels?
- A) Signal-to-Noise Ratio; $10 \log_{10}(P_{\text{signal}} / P_{\text{noise}})$
- B) System-to-Network Rate; $20 \log_{10}(P_{\text{signal}} / P_{\text{noise}})$
- C) Signal-to-Noise Ratio; $20 \log_{10}(P_{\text{signal}} / P_{\text{noise}})$
- D) Synchronous Network Relay; $10 \log_{10}(V_{\text{signal}} / V_{\text{noise}})$
- **Answer:** A
- **Difficulty:** Moderate
- **Explanation:** For power ratios, $\text{SNR}_{\text{dB}} = 10 \log_{10}(P_S / P_N)$. (The factor 20 applies only to voltage/amplitude ratios).

**Q57.** Which antenna type radiates electromagnetic energy equally in all directions in a horizontal plane?
- A) Yagi-Uda antenna
- B) Parabolic dish antenna
- C) Omnidirectional antenna
- D) Horn antenna
- **Answer:** C
- **Difficulty:** Normal
- **Explanation:** Omnidirectional antennas (such as dipole antennas) provide $360^\circ$ horizontal radiation patterns, ideal for cellular base stations and Wi-Fi access points.

**Q58.** In MPLS (Multiprotocol Label Switching), routers make forwarding decisions based on:
- A) Deep packet inspection of HTTP headers
- B) Short fixed-length labels rather than long IP table lookups
- C) MAC addresses at Layer 2 only
- D) BGP AS-path attributes per packet
- **Answer:** B
- **Difficulty:** Moderate
- **Explanation:** MPLS attaches short labels to packets at the ingress LER, enabling fast label-swapping forwarding across Label Switch Routers (LSRs).

**Q59.** Which BGP attribute is a well-known mandatory attribute that lists the autonomous systems through which routing information has passed?
- A) MED (Multi-Exit Discriminator)
- B) Local Preference
- C) AS_PATH
- D) Weight
- **Answer:** C
- **Difficulty:** Difficult
- **Explanation:** `AS_PATH` is a well-known mandatory BGP attribute used both for loop prevention and path selection.

**Q60.** In VLAN trunking (IEEE 802.1Q), how many bytes does the VLAN tag add to a standard Ethernet frame?
- A) 2 bytes
- B) 4 bytes
- C) 8 bytes
- D) 12 bytes
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** IEEE 802.1Q inserts a 4-byte tag (containing TPID and TCI with a 12-bit VLAN ID) between the Source MAC and EtherType fields.

**Q61.** Which Spanning Tree Protocol (STP) port state learns MAC addresses but does not yet forward user data frames?
- A) Blocking
- B) Listening
- C) Learning
- D) Disabled
- **Answer:** C
- **Difficulty:** Moderate
- **Explanation:** In the Learning state, a switch port populates its MAC address table while still blocking data frames to prevent temporary switching loops.

**Q62.** In Software Defined Networking (SDN), which interface enables communication between the Control Plane and the Data Plane (switches)?
- A) Northbound API
- B) Southbound API (e.g., OpenFlow)
- C) Eastbound API
- D) RESTful UI
- **Answer:** B
- **Difficulty:** Moderate
- **Explanation:** Southbound APIs (like OpenFlow) allow the centralized SDN controller to program flow tables on underlying network switches.

**Q63.** What is the primary function of NAT (Network Address Translation) in IPv4 networks?
- A) Encrypting DNS queries
- B) Mapping private internal IP addresses to public IP addresses
- C) Converting IPv4 headers to IPv6 headers
- D) Compressing TCP payloads
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** NAT conserves public IPv4 address space by translating RFC 1918 private addresses into one or more routable public IP addresses.

**Q64.** Which of the following is a valid private IPv4 address block defined in RFC 1918?
- A) `172.32.0.0/16`
- B) `192.168.0.0/16`
- C) `11.0.0.0/8`
- D) `169.254.0.0/16`
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** RFC 1918 defines `10.0.0.0/8`, `172.16.0.0/12` (`172.16`–`172.31`), and `192.168.0.0/16` as private address ranges. (`169.254.0.0/16` is APIPA).

**Q65.** In Operating Systems, what is a "zombie process"?
- A) A process waiting indefinitely for a mutex lock
- B) A process that has completed execution but still has an entry in the process table
- C) A malicious background daemon
- D) A process swapped out to secondary disk
- **Answer:** B
- **Difficulty:** Moderate
- **Explanation:** A zombie process has terminated, but its parent process has not yet read its exit status via the `wait()` system call.

**Q66.** Which disk scheduling algorithm services requests in one direction until the end of the disk, then reverses direction, acting like an elevator?
- A) SSTF
- B) SCAN
- C) FCFS
- D) LIFO
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** The SCAN (elevator) algorithm sweeps the read/write head across the disk in one direction and reverses at the boundary.

**Q67.** In computer architecture, what is the role of the Translation Lookaside Buffer (TLB)?
- A) Caching recently translated virtual-to-physical page numbers
- B) Storing arithmetic overflow flags
- C) Managing USB interrupt vectors
- D) Buffering network interface packets
- **Answer:** A
- **Difficulty:** Moderate
- **Explanation:** The TLB is a high-speed hardware associative cache inside the MMU that accelerates virtual memory address translation.

**Q68.** Which programming paradigm treats computation as the evaluation of mathematical functions and avoids changing-state and mutable data?
- A) Procedural Programming
- B) Functional Programming
- C) Event-Driven Programming
- D) Imperative Programming
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** Functional programming emphasizes pure functions, immutability, and higher-order functions without side effects.

**Q69.** What is the time complexity of searching for an element in a balanced hash table under uniform hashing assumptions?
- A) $O(1)$
- B) $O(\log n)$
- C) $O(n)$
- D) $O(n \log n)$
- **Answer:** A
- **Difficulty:** Normal
- **Explanation:** With a good hash function and low load factor, hash tables achieve $O(1)$ average-case lookup time.

**Q70.** Which graph traversal algorithm uses a Queue data structure and finds the shortest path in an unweighted graph?
- A) Depth-First Search (DFS)
- B) Breadth-First Search (BFS)
- C) Topological Sort
- D) Prim's Algorithm
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** BFS explores vertices level by level using a FIFO queue, guaranteeing the minimum number of edges from the source in unweighted graphs.

**Q71.** In SQL, which clause is used to filter groups created by the `GROUP BY` clause?
- A) `WHERE`
- B) `HAVING`
- C) `ORDER BY`
- D) `DISTINCT`
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** `WHERE` filters individual rows before grouping, whereas `HAVING` filters aggregated groups after `GROUP BY` is applied.

**Q72.** What does ACID stand for in database transaction management?
- A) Atomicity, Consistency, Isolation, Durability
- B) Accuracy, Concurrency, Integrity, Dependency
- C) Atomicity, Concurrency, Isolation, Dependency
- D) Authentication, Consistency, Integrity, Durability
- **Answer:** A
- **Difficulty:** Normal
- **Explanation:** ACID properties guarantee reliable processing of database transactions even in the event of errors or power failures.

**Q73.** In NoSQL databases, which category stores data as interconnected nodes and edges, making it ideal for analyzing criminal networks and Safe City entity relationships?
- A) Key-Value Store
- B) Column-Family Store
- C) Graph Database (e.g., Neo4j)
- D) Document Store
- **Answer:** C
- **Difficulty:** Moderate
- **Explanation:** Graph databases store entities as nodes and relationships as edges, enabling rapid multi-hop relationship queries.

**Q74.** Which CAP theorem trade-off states that in the presence of a network partition, a distributed system must choose between:
- A) Latency and Throughput
- B) Consistency and Availability
- C) Security and Scalability
- D) Durability and Atomicity
- **Answer:** B
- **Difficulty:** Moderate
- **Explanation:** Brewer's CAP theorem proves that during a network Partition (P), a distributed datastore can provide either Consistency (C) or Availability (A), not both simultaneously.

**Q75.** Which cybersecurity framework/standard provides international requirements for establishing, implementing, maintaining, and continually improving an Information Security Management System (ISMS)?
- A) ISO/IEC 27001
- B) IEEE 802.3
- C) ITIL v4
- D) PCI-DSS
- **Answer:** A
- **Difficulty:** Normal
- **Explanation:** ISO/IEC 27001 is the globally recognized standard for Information Security Management Systems (ISMS).

**Q76.** What type of malware disguises itself as legitimate software to trick users into executing it, without self-replicating like a worm?
- A) Rootkit
- B) Trojan Horse
- C) Ransomware
- D) Logic Bomb
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** A Trojan Horse relies on social engineering by masquerading as benign software to deliver a hidden malicious payload.

**Q77.** In digital forensics and incident response (DFIR), what is the "Order of Volatility"?
- A) Collecting evidence from the most persistent storage to the least persistent
- B) Collecting evidence starting with the most transient data (CPU registers, RAM) before non-volatile disk storage
- C) Encrypting hard drives before imaging them
- D) Rebooting a compromised server to clear active malware
- **Answer:** B
- **Difficulty:** Moderate
- **Explanation:** Volatile evidence (registers, cache, RAM, active network connections) vanishes upon power loss and must be acquired first.

**Q78.** In telecommunication transmission lines, what causes signal reflections when the load impedance does not match the characteristic impedance of the cable?
- A) Crosstalk
- B) Impedance mismatch (high VSWR)
- C) Thermal noise
- D) Rayleigh fading
- **Answer:** B
- **Difficulty:** Difficult
- **Explanation:** An impedance mismatch reflects part of the incident wave back toward the source, creating standing waves measured by the Voltage Standing Wave Ratio (VSWR).

**Q79.** Which modulation technique is widely used in satellite communications because it maintains a constant envelope, allowing high-power amplifiers to operate near saturation without distortion?
- A) 256-QAM
- B) QPSK / OQPSK
- C) AM
- D) 64-QAM
- **Answer:** B
- **Difficulty:** Difficult
- **Explanation:** Phase-shift keying schemes like QPSK and OQPSK have constant or near-constant signal envelopes, avoiding nonlinear distortion in satellite Traveling Wave Tube Amplifiers (TWTAs).

**Q80.** In Git version control, which command downloads objects and refs from a remote repository without automatically merging them into your current working branch?
- A) `git pull`
- B) `git fetch`
- C) `git clone`
- D) `git commit`
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** `git fetch` updates remote-tracking branches safely without altering your local working directory, unlike `git pull` (`fetch` + `merge`).

**Q81.** In Docker containerization, what distinguishes a container from a traditional Virtual Machine (VM)?
- A) Containers include a full guest OS kernel per instance
- B) Containers share the host OS kernel while isolating user-space processes
- C) Containers require a Type-1 bare-metal hypervisor
- D) Containers cannot run on Linux
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** Containers utilize OS-level virtualization (Linux namespaces and cgroups) to share the host kernel, making them far lighter and faster than VMs.

**Q82.** Which HTTP method is idempotent and used to completely replace a target resource with the request payload?
- A) `POST`
- B) `PUT`
- C) `PATCH`
- D) `CONNECT`
- **Answer:** B
- **Difficulty:** Moderate
- **Explanation:** `PUT` replaces the entire resource and is idempotent (repeating the exact same `PUT` request produces the same state), whereas `POST` is non-idempotent.

**Q83.** In Big-O notation, which growth rate represents the slowest-growing (most efficient) algorithm for large input sizes $n$?
- A) $O(n \log n)$
- B) $O(\log n)$
- C) $O(n)$
- D) $O(2^n)$
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** Logarithmic time $O(\log n)$ grows much slower than linear $O(n)$, linearithmic $O(n \log n)$, or exponential $O(2^n)$.

**Q84.** What is the primary role of a Reverse Proxy in web infrastructure?
- A) Hiding client identities from external websites
- B) Sitting in front of backend web servers to handle load balancing, SSL termination, and caching
- C) Assigning dynamic IP addresses to LAN clients
- D) Translating domain names to MAC addresses
- **Answer:** B
- **Difficulty:** Moderate
- **Explanation:** A reverse proxy intercepts incoming client requests on behalf of backend servers, providing load balancing, security filtering, and SSL offloading.

---

## Section B: Basic Computer Knowledge & MS Office
*Covers MS Word, MS Excel, MS PowerPoint, MS Access, Computer Hardware, Storage, Input/Output Devices, and Windows Shortcuts.*

**Q85.** In Microsoft Word, which keyboard shortcut opens the "Font" dialog box directly?
- A) `Ctrl + F`
- B) `Ctrl + D`
- C) `Ctrl + Shift + P`
- D) `Alt + F`
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** `Ctrl + D` opens the Font dialog box in MS Word (whereas `Ctrl + F` opens the Navigation/Find pane).

**Q86.** In MS Word, what is a "Gutter Margin"?
- A) The blank space at the bottom of a page for footnotes
- B) Extra margin space added to the binding side of a page so text is not obscured when bound
- C) The space between two columns of text
- D) The area reserved for headers and footers
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** A gutter margin adds extra space to the side or top margin of a document intended for physical binding.

**Q87.** Which MS Word feature allows you to create personalized letters, envelopes, or emails for multiple recipients using a template and a data source?
- A) Track Changes
- B) Cross-Reference
- C) Mail Merge
- D) Macro Recorder
- **Answer:** C
- **Difficulty:** Normal
- **Explanation:** Mail Merge links a main document template with a structured recipient list (such as an Excel sheet or Access table).

**Q88.** In MS Word, pressing `Ctrl + Shift + >` performs which action on selected text?
- A) Increases font size to the next preset size in the dropdown list
- B) Increases font size by exactly 1 point
- C) Indents the paragraph to the right
- D) Aligns text to the right margin
- **Answer:** A
- **Difficulty:** Moderate
- **Explanation:** `Ctrl + Shift + >` steps up through the standard font size dropdown list, while `Ctrl + ]` increases font size by 1 point.

**Q89.** Which section break in MS Word starts the new section on the very next odd-numbered page?
- A) Continuous
- B) Next Page
- C) Odd Page
- D) Column Break
- **Answer:** C
- **Difficulty:** Normal
- **Explanation:** An Odd Page section break inserts a blank even page if necessary so the new section begins on an odd-numbered page (standard for book chapters).

**Q90.** In MS Word, what is the default file extension for a macro-enabled document?
- A) `.docx`
- B) `.docm`
- C) `.dotx`
- D) `.dotm`
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** `.docm` stores Word documents containing VBA macros, whereas `.docx` is macro-free and `.dotx`/`.dotm` are templates.

**Q91.** In MS Word, pressing `F12` triggers which command?
- A) Save
- B) Save As
- C) Print Preview
- D) Spelling & Grammar Check
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** `F12` opens the "Save As" dialog box across MS Office desktop applications.

**Q92.** How do you insert a manual line break (soft return) without starting a new paragraph in MS Word?
- A) `Ctrl + Enter`
- B) `Shift + Enter`
- C) `Alt + Enter`
- D) `Tab + Enter`
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** `Shift + Enter` inserts a line break within the same paragraph, whereas `Ctrl + Enter` inserts a hard page break.

**Q93.** In MS Word, which view displays the document as it will appear on a printed page, including headers, footers, and margins?
- A) Draft View
- B) Web Layout View
- C) Print Layout View
- D) Outline View
- **Answer:** C
- **Difficulty:** Normal
- **Explanation:** Print Layout is the default view showing exact pagination, margins, headers, and footers.

**Q94.** What does the MS Word shortcut `Ctrl + =` do to selected text?
- A) Applies Superscript
- B) Applies Subscript
- C) Applies Strikethrough
- D) Centers the text
- **Answer:** B
- **Difficulty:** Moderate
- **Explanation:** `Ctrl + =` toggles Subscript ($H_2O$), while `Ctrl + Shift + +` toggles Superscript ($x^2$).

**Q95.** In Microsoft Excel, which symbol is used to create an absolute cell reference that does not change when copied?
- A) `#`
- B) `&`
- C) `$`
- D) `@`
- **Answer:** C
- **Difficulty:** Normal
- **Explanation:** Placing `$` before the column letter and/or row number (e.g., `$A$1`) locks that coordinate during formula autofill.

**Q96.** What will the Excel formula `=ROUND(145.678, -1)` return?
- A) `145.7`
- B) `146`
- C) `150`
- D) `140`
- **Answer:** C
- **Difficulty:** Moderate
- **Explanation:** A negative `num_digits` argument (`-1`) rounds to the nearest 10; `145.678` rounds up to `150`.

**Q97.** Which Excel error value appears when a formula contains unrecognized text (such as a misspelled function name or unquoted string)?
- A) `#VALUE!`
- B) `#NAME?`
- C) `#REF!`
- D) `#N/A`
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** `#NAME?` indicates Excel cannot recognize an identifier, function name, or named range in the formula.

**Q98.** In MS Excel, what is the maximum number of rows available in a single worksheet in Excel 2019 / 365?
- A) 65,536
- B) 262,144
- C) 1,048,576
- D) 16,384
- **Answer:** C
- **Difficulty:** Normal
- **Explanation:** Modern Excel worksheets support $2^{20} = 1,048,576$ rows and $2^{14} = 16,384$ columns (up to column `XFD`).

**Q99.** Which Excel function returns the relative position of an item in a range that matches a specified value?
- A) `INDEX`
- B) `MATCH`
- C) `VLOOKUP`
- D) `CHOOSE`
- **Answer:** B
- **Difficulty:** Moderate
- **Explanation:** `MATCH(lookup_value, lookup_array, [match_type])` returns the numeric index position of a match, frequently paired with `INDEX`.

**Q100.** In MS Excel, which keyboard shortcut inserts the current system date into the active cell?
- A) `Ctrl + ;`
- B) `Ctrl + Shift + ;`
- C) `Alt + D`
- D) `Ctrl + T`
- **Answer:** A
- **Difficulty:** Normal
- **Explanation:** `Ctrl + ;` inserts the static current date, while `Ctrl + Shift + ;` inserts the static current time.

**Q101.** What does the Excel function `=COUNTIF(A1:A10, ">50")` do?
- A) Sums all numbers in `A1:A10` greater than 50
- B) Counts how many cells in `A1:A10` contain values greater than 50
- C) Counts all non-empty cells in `A1:A10`
- D) Averages values greater than 50
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** `COUNTIF` counts the number of cells within a range that satisfy a single criterion.

**Q102.** Which MS Excel feature allows you to summarize, analyze, explore, and present large datasets dynamically by dragging and dropping fields?
- A) Goal Seek
- B) PivotTable
- C) Data Validation
- D) Flash Fill
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** PivotTables aggregate and cross-tabulate large tabular datasets interactively without writing complex formulas.

**Q103.** In MS Excel, what is the result of the formula `=MOD(25, 4)`?
- A) 6
- B) 1
- C) 0.25
- D) 4
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** `MOD` returns the remainder after division: $25 \div 4 = 6$ with a remainder of $1$.

**Q104.** Which What-If Analysis tool in Excel works backward from a desired formula result to find the required input value in a single cell?
- A) Scenario Manager
- B) Data Table
- C) Goal Seek
- D) Solver
- **Answer:** C
- **Difficulty:** Moderate
- **Explanation:** Goal Seek adjusts one input cell iteratively until a dependent formula cell reaches a specified target value.

**Q105.** In MS Excel, pressing `Alt + =` in a cell directly below a column of numbers automatically inserts which function?
- A) `AVERAGE`
- B) `COUNT`
- C) `SUM`
- D) `MAX`
- **Answer:** C
- **Difficulty:** Normal
- **Explanation:** `Alt + =` is the keyboard shortcut for AutoSum (`=SUM(...)`).

**Q106.** What happens when you press `F4` while editing a cell reference inside the Excel formula bar?
- A) Repeats the last formatting action
- B) Cycles through relative, absolute, and mixed references (`A1` $\rightarrow$ `$A$1` $\rightarrow$ `A$1` $\rightarrow$ `$A1`)
- C) Closes the active workbook
- D) Opens the Chart Wizard
- **Answer:** B
- **Difficulty:** Moderate
- **Explanation:** Pressing `F4` toggles dollar signs across the active cell reference in the formula bar.

**Q107.** In Microsoft PowerPoint, which key starts the slide show from the **current** slide?
- A) `F5`
- B) `Shift + F5`
- C) `Ctrl + F5`
- D) `Alt + F5`
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** `F5` begins the presentation from Slide 1, whereas `Shift + F5` starts from the currently selected slide.

**Q108.** Which PowerPoint view allows you to see thumbnails of all slides simultaneously to easily rearrange their sequence and set transitions?
- A) Normal View
- B) Slide Sorter View
- C) Reading View
- D) Notes Page View
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** Slide Sorter View displays all slides in a grid layout, facilitating bulk reordering, deletion, and transition timing.

**Q109.** In MS PowerPoint, what is the purpose of the "Slide Master"?
- A) To export slides as an MP4 video
- B) To store global formatting, fonts, logos, and layout styles applied consistently across all slides
- C) To rehearse narration timings
- D) To encrypt the presentation with a password
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** Edits made to the Slide Master cascade down to all associated slide layouts, ensuring visual consistency.

**Q110.** In PowerPoint, what is the difference between an "Animation" and a "Transition"?
- A) Animations apply to entire slides; transitions apply to text boxes
- B) Animations apply to individual objects on a slide; transitions apply to how one slide moves to the next
- C) Animations only work in PDF exports; transitions work in `.pptx`
- D) There is no functional difference
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** Transitions control slide-to-slide visual movement, while animations control entrance, emphasis, exit, and motion paths of elements within a slide.

**Q111.** Which MS PowerPoint shortcut inserts a new slide into the presentation?
- A) `Ctrl + N`
- B) `Ctrl + M`
- C) `Ctrl + Shift + N`
- D) `Alt + S`
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** `Ctrl + M` adds a new slide, whereas `Ctrl + N` creates an entirely new presentation file.

**Q112.** In Microsoft Access, which database object is used to retrieve and filter specific data from one or more tables based on defined criteria?
- A) Form
- B) Report
- C) Query
- D) Macro
- **Answer:** C
- **Difficulty:** Normal
- **Explanation:** Queries extract, filter, aggregate, or modify data across tables using QBE (Query by Example) or SQL.

**Q113.** In MS Access, which data type automatically generates a unique sequential or random integer for every new record added to a table?
- A) Number
- B) AutoNumber
- C) Currency
- D) Calculated
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** `AutoNumber` is commonly used for surrogate primary keys in Access tables.

**Q114.** Which MS Access object is specifically designed for formatting, summarizing, and printing data in an executive-ready layout?
- A) Table
- B) Query
- C) Form
- D) Report
- **Answer:** D
- **Difficulty:** Normal
- **Explanation:** Reports organize and summarize table or query results for clean printing and PDF export, whereas Forms are optimized for interactive data entry.

**Q115.** Which generation of computers introduced Integrated Circuits (ICs), replacing discrete transistors?
- A) First Generation
- B) Second Generation
- C) Third Generation
- D) Fourth Generation
- **Answer:** C
- **Difficulty:** Normal
- **Explanation:** 1st Gen used vacuum tubes; 2nd Gen used transistors; 3rd Gen (mid-1960s) introduced silicon Integrated Circuits (ICs); 4th Gen introduced microprocessors.

**Q116.** Which type of non-volatile memory can be erased and reprogrammed electrically in blocks rather than byte-by-byte, forming the basis of SSDs and USB drives?
- A) SRAM
- B) DRAM
- C) Flash Memory (NAND/NOR)
- D) PROM
- **Answer:** C
- **Difficulty:** Normal
- **Explanation:** Flash memory is a solid-state, non-volatile EEPROM variant that erases and writes in blocks/pages.

**Q117.** What does BIOS stand for, and where is it typically stored on a modern motherboard?
- A) Basic Input Output System; stored in non-volatile SPI Flash/ROM
- B) Binary Internal Operating Software; stored in CPU L1 Cache
- C) Basic Integrated Optical System; stored on the Hard Disk
- D) Bus Interface Operating Standard; stored in DDR5 RAM
- **Answer:** A
- **Difficulty:** Normal
- **Explanation:** BIOS (now largely superseded by UEFI) initializes hardware during POST and resides in non-volatile flash memory on the motherboard.

**Q118.** Which CPU register holds the memory address of the **next** instruction to be fetched from main memory?
- A) Instruction Register (IR)
- B) Accumulator (AC)
- C) Program Counter (PC)
- D) Memory Data Register (MDR)
- **Answer:** C
- **Difficulty:** Normal
- **Explanation:** The Program Counter (PC) points to the address of the next instruction in the fetch-decode-execute cycle.

**Q119.** Which of the following is strictly an **output** device?
- A) MICR (Magnetic Ink Character Recognition)
- B) OCR (Optical Character Recognition)
- C) Plotter
- D) Trackball
- **Answer:** C
- **Difficulty:** Normal
- **Explanation:** A plotter produces large-scale vector graphics on paper (output), whereas MICR, OCR, and trackballs are input devices.

**Q120.** How many bytes are equal to 1 Gibibyte ($1\text{ GiB}$)?
- A) $10^9$ bytes
- B) $2^{20}$ bytes
- C) $2^{30}$ bytes
- D) $2^{40}$ bytes
- **Answer:** C
- **Difficulty:** Moderate
- **Explanation:** Binary prefixes use powers of 2: $1\text{ KiB} = 2^{10}$, $1\text{ MiB} = 2^{20}$, $1\text{ GiB} = 2^{30} = 1,073,741,824$ bytes.

**Q121.** Which Windows shortcut opens the Task Manager directly without going through the `Ctrl + Alt + Del` security screen?
- A) `Ctrl + Shift + Esc`
- B) `Alt + Tab`
- C) `Win + R`
- D) `Ctrl + Esc`
- **Answer:** A
- **Difficulty:** Normal
- **Explanation:** `Ctrl + Shift + Esc` launches Task Manager immediately.

**Q122.** In Windows 10/11, what does pressing `Win + L` do?
- A) Launches File Explorer
- B) Locks the user session immediately
- C) Opens Display Projection settings
- D) Minimizes all open windows
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** `Win + L` locks the workstation, a critical security habit for Police Communication Officers leaving a console.

**Q123.** What is the function of the Windows shortcut `Win + Shift + S`?
- A) Opens System Properties
- B) Launches the Snipping Tool screen capture overlay
- C) Puts the computer into Sleep mode
- D) Opens Windows Search
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** `Win + Shift + S` triggers rectangular, freeform, window, or fullscreen screenshot capture to the clipboard.

**Q124.** Which file system is the standard default for modern Windows installations, supporting file-level permissions, journaling, and large volume sizes?
- A) FAT16
- B) FAT32
- C) NTFS
- D) exFAT
- **Answer:** C
- **Difficulty:** Normal
- **Explanation:** New Technology File System (NTFS) provides ACL security permissions, encryption (EFS), compression, and transaction journaling.

**Q125.** In computer networking hardware, which device operates at Layer 2 of the OSI model and forwards frames based on a CAM (Content Addressable Memory) table?
- A) Hub
- B) Repeater
- C) Switch
- D) Modem
- **Answer:** C
- **Difficulty:** Normal
- **Explanation:** A Layer 2 switch maps MAC addresses to physical ports in its CAM table to isolate collision domains.

**Q126.** What does DPI stand for when measuring the print quality of a laser printer or the sensitivity of an optical mouse?
- A) Data Per Inch
- B) Dots Per Inch
- C) Digital Pixel Index
- D) Density Per Image
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** DPI (Dots Per Inch) measures spatial printing or optical sensor resolution.

**Q127.** Which type of printer uses a photosensitive drum, a laser beam, and powdered toner fused onto paper with heat?
- A) Dot Matrix Printer
- B) Inkjet Printer
- C) Laser Printer
- D) Thermal Printer
- **Answer:** C
- **Difficulty:** Normal
- **Explanation:** Laser printers use electrostatic charge on a drum, dry toner, and a heated fuser assembly for high-speed text and graphics printing.

**Q128.** In MS Excel, what does the `CONCAT` (or `CONCATENATE`) function do?
- A) Splits text from one cell into multiple columns
- B) Joins two or more text strings into one single string
- C) Counts the number of characters in a text string
- D) Converts lowercase text to uppercase
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** `CONCAT` merges multiple strings or cell ranges into a single combined text string.

**Q129.** In MS Excel, which chart type is most appropriate for displaying trends and continuous changes over equal intervals of time?
- A) Pie Chart
- B) Line Chart
- C) Scatter (XY) Chart
- D) Doughnut Chart
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** Line charts clearly depict time-series progression and rate of change across continuous intervals.

**Q130.** In MS Word, what feature automatically moves a word that is too long to fit at the end of a line down to the beginning of the next line?
- A) Hyphenation
- B) Word Wrap
- C) Justification
- D) Kerning
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** Word Wrap eliminates the need to press `Enter` at the end of every visual line while typing paragraphs.

**Q131.** What is "Kerning" in desktop publishing and MS Word typography?
- A) Vertical spacing between lines of text
- B) Adjusting the horizontal spacing between specific pairs of characters
- C) Adding decorative drop caps to paragraphs
- D) Aligning text to both left and right margins
- **Answer:** B
- **Difficulty:** Moderate
- **Explanation:** Kerning fine-tunes spacing between individual glyph pairs (like "AV" or "To") for balanced visual appearance, whereas leading controls line spacing.

**Q132.** Which port interface supports high-speed data, video output, and power delivery over a single reversible connector?
- A) VGA
- B) PS/2
- C) USB Type-C (with Thunderbolt / USB4)
- D) DVI-D
- **Answer:** C
- **Difficulty:** Normal
- **Explanation:** USB-C is a 24-pin reversible connector supporting USB Power Delivery, DisplayPort/Thunderbolt video, and high-speed data.

**Q133.** Which storage medium uses microscopic pits and lands read by a $780\text{ nm}$ infrared laser and has a standard capacity of $700\text{ MB}$?
- A) DVD-R
- B) Blu-ray Disc
- C) CD-ROM
- D) Magnetic Tape
- **Answer:** C
- **Difficulty:** Normal
- **Explanation:** Standard CD-ROMs store $700\text{ MB}$ (80 minutes of audio), whereas single-layer DVDs store $4.7\text{ GB}$ and Blu-ray stores $25\text{ GB}$.

**Q134.** In MS Outlook, what is the difference between `CC` and `BCC`?
- A) `CC` encrypts the email; `BCC` sends it in plain text
- B) Recipients in `CC` are visible to everyone; recipients in `BCC` are hidden from other recipients
- C) `CC` allows attachments; `BCC` blocks attachments
- D) `CC` sends immediately; `BCC` schedules delivery
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** Carbon Copy (`CC`) exposes all recipient addresses, whereas Blind Carbon Copy (`BCC`) conceals those addresses from other recipients.

**Q135.** Which keyboard shortcut in most web browsers and MS Office applications opens the "Print" dialog?
- A) `Ctrl + P`
- B) `Ctrl + Shift + P`
- C) `Alt + P`
- D) `F11`
- **Answer:** A
- **Difficulty:** Normal
- **Explanation:** `Ctrl + P` invokes the Print menu across Windows and Office applications.

**Q136.** In MS Excel, what is the output of `=LEN("PSCA Lahore")`?
- A) 10
- B) 11
- C) 12
- D) 9
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** `LEN` counts all characters including spaces: `P-S-C-A` (4) + space (1) + `L-a-h-o-r-e` (6) = 11.

**Q137.** Which MS Excel function removes all extra leading, trailing, and duplicate spaces between words in a text string, leaving only single spaces?
- A) `CLEAN`
- B) `TRIM`
- C) `SUBSTITUTE`
- D) `STRIP`
- **Answer:** B
- **Difficulty:** Moderate
- **Explanation:** `TRIM` strips leading/trailing spaces and collapses internal multiple spaces into a single space (`CLEAN` removes non-printable ASCII characters).

**Q138.** In MS Excel, if cell `A1` contains `10` and `B1` contains `0`, what error does `=A1/B1` produce?
- A) `#VALUE!`
- B) `#DIV/0!`
- C) `#NULL!`
- D) `#NUM!`
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** Division by zero or an empty cell triggers the `#DIV/0!` error.

**Q139.** Which type of software license allows users to freely inspect, modify, and redistribute the source code?
- A) Proprietary / Closed-Source
- B) Shareware
- C) Open-Source (e.g., GPL, MIT)
- D) Freeware
- **Answer:** C
- **Difficulty:** Normal
- **Explanation:** Open-source licenses grant access to human-readable source code along with rights to modify and distribute it (unlike Freeware, which is free in binary form only).

**Q140.** What does OCR stand for in document digitization workflows?
- A) Optical Character Recognition
- B) Online Computer Registry
- C) Output Control Routine
- D) Optical Circuit Relay
- **Answer:** A
- **Difficulty:** Normal
- **Explanation:** Optical Character Recognition converts scanned images of printed or handwritten text into machine-encoded searchable text.

**Q141.** In MS Word, which shortcut aligns the selected paragraph to **Justify** (aligned evenly along both left and right margins)?
- A) `Ctrl + E`
- B) `Ctrl + J`
- C) `Ctrl + R`
- D) `Ctrl + L`
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** `Ctrl + L` (Left), `Ctrl + E` (Center), `Ctrl + R` (Right), and `Ctrl + J` (Justify).

**Q142.** In MS Word, pressing `Ctrl + Backspace` deletes:
- A) One character to the left
- B) One entire word to the left of the cursor
- C) The entire line
- D) One word to the right of the cursor
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** `Ctrl + Backspace` deletes the preceding word, whereas `Ctrl + Delete` deletes the following word.

**Q143.** Which component of the CPU performs all arithmetic calculations and bitwise logical comparisons?
- A) Control Unit (CU)
- B) Arithmetic Logic Unit (ALU)
- C) Memory Management Unit (MMU)
- D) Bus Interface Unit (BIU)
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** The ALU executes addition, subtraction, shifting, and logical operations (AND, OR, NOT, XOR).

**Q144.** What is "Firmware"?
- A) Temporary cache files created by web browsers
- B) Permanent low-level software programmed into a hardware device's non-volatile memory
- C) Cloud-based SaaS accounting tools
- D) Antivirus signature definitions
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** Firmware (such as router OS, camera BIOS, or SSD controllers) resides in ROM/Flash memory and directly controls hardware functions.

**Q145.** In MS Excel, which wildcard character represents **any single character** in functions like `COUNTIF` or `VLOOKUP`?
- A) `*`
- B) `?`
- C) `~`
- D) `%`
- **Answer:** B
- **Difficulty:** Moderate
- **Explanation:** `?` matches any single character, `*` matches any sequence of zero or more characters, and `~` escapes literal `?` or `*`.

**Q146.** Which Windows command-line utility checks and repairs file system errors and bad sectors on a hard drive?
- A) `diskpart`
- B) `chkdsk`
- C) `sfc`
- D) `robocopy`
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** `chkdsk` (Check Disk) verifies file system integrity and logical/physical disk sectors.

---

## Section C: English (Grammar, Vocabulary, Comprehension)
*Covers NTS Verbal Reasoning, Sentence Completion, Synonyms/Antonyms, Prepositions, Subject-Verb Agreement, Idioms, and Reading Comprehension.*

**Q147.** Choose the correct preposition: "The emergency dispatch unit responded promptly ______ the distress call received from Mall Road."
- A) on
- B) to
- C) at
- D) with
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** The verb "respond" takes the preposition "to" when referring to reacting to a call, stimulus, or inquiry.

**Q148.** Identify the grammatically correct sentence:
- A) Neither the supervisor nor the operators was aware of the server outage.
- B) Neither the supervisor nor the operators were aware of the server outage.
- C) Neither the supervisor or the operators were aware of the server outage.
- D) Neither the supervisor nor the operators is aware of the server outage.
- **Answer:** B
- **Difficulty:** Moderate
- **Explanation:** With "neither...nor," the verb agrees with the nearer subject ("operators," plural $\rightarrow$ "were").

**Q149.** Select the synonym most nearly similar in meaning to **METICULOUS**:
- A) Careless
- B) Scrupulous
- C) Hasty
- D) Ambiguous
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** "Meticulous" means showing extreme attention to detail; "scrupulous" is its closest synonym.

**Q150.** Select the antonym most nearly opposite in meaning to **MITIGATE**:
- A) Alleviate
- B) Exacerbate
- C) Pacify
- D) Diminish
- **Answer:** B
- **Difficulty:** Moderate
- **Explanation:** "Mitigate" means to make less severe or painful; "exacerbate" means to make a problem or bad situation worse.

**Q151.** Complete the sentence with the appropriate conditional form: "Had the surveillance camera been calibrated properly, the license plate ______ clearly visible."
- A) will be
- B) would be
- C) would have been
- D) had been
- **Answer:** C
- **Difficulty:** Moderate
- **Explanation:** Inverted third conditional ("Had + past participle") requires "would have + past participle" in the main clause for unreal past situations.

**Q152.** Choose the correct meaning of the idiom **"To leave no stone unturned"**:
- A) To destroy all evidence
- B) To make every possible effort to achieve something or find something
- C) To abandon an investigation prematurely
- D) To build a strong defense
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** "To leave no stone unturned" means to search thoroughly and try every conceivable course of action.

**Q153.** Select the word that is spelled **correctly**:
- A) Surveilance
- B) Surveillance
- C) Surviellance
- D) Survaillance
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** The correct spelling is **Surveillance** (`s-u-r-v-e-i-l-l-a-n-c-e`).

**Q154.** Identify the part of speech of the underlined word: "The officer acted **promptly** upon receiving the alert."
- A) Adjective
- B) Adverb
- C) Preposition
- D) Conjunction
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** "Promptly" modifies the verb "acted," functioning as an adverb of manner.

**Q155.** Choose the correct passive voice transformation: "The technician is configuring the central firewall."
- A) The central firewall was being configured by the technician.
- B) The central firewall is configured by the technician.
- C) The central firewall is being configured by the technician.
- D) The central firewall has been configured by the technician.
- **Answer:** C
- **Difficulty:** Normal
- **Explanation:** Present continuous active (`is configuring`) transforms into `is being + past participle` (`is being configured`).

**Q156.** Fill in the blank: "Scarcely ______ the shift begun when three simultaneous traffic alerts appeared on the console."
- A) have
- B) had
- C) did
- D) was
- **Answer:** B
- **Difficulty:** Difficult
- **Explanation:** Negative adverbs like "Scarcely" or "Hardly" at the beginning of a sentence require subject-auxiliary inversion in the past perfect (`Scarcely had + subject + past participle... when`).

**Q157.** Select the synonym most nearly similar in meaning to **EPHEMERAL**:
- A) Eternal
- B) Transitory
- C) Tangible
- D) Redundant
- **Answer:** B
- **Difficulty:** Moderate
- **Explanation:** "Ephemeral" means lasting for a very short time; "transitory" shares this exact meaning.

**Q158.** Select the antonym most nearly opposite in meaning to **CANDID**:
- A) Frank
- B) Evasive
- C) Sincere
- D) Forthright
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** "Candid" means truthful and straightforward; "evasive" means tending to avoid commitment or direct answers.

**Q159.** Choose the correct preposition: "The new communication protocol is fully compliant ______ international encryption standards."
- A) to
- B) with
- C) for
- D) upon
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** The adjective "compliant" pairs idiomatically with the preposition "with."

**Q160.** Identify the error in the sentence: "Each of the newly recruited officers (A) / were (B) / assigned to a dedicated dispatch terminal (C) / during the morning briefing. (D)"
- A) Part A
- B) Part B
- C) Part C
- D) Part D
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** The indefinite pronoun "Each" is singular and requires the singular verb "was" instead of "were."

**Q161.** Complete the analogy: **ENCRYPT : CIPHER :: ______ : ______**
- A) Broadcast : Antenna
- B) Compress : Archive
- C) Decode : Plaintext
- D) Transmit : Bandwidth
- **Answer:** C
- **Difficulty:** Difficult
- **Explanation:** To encrypt produces a cipher (ciphertext); similarly, to decode produces plaintext.

**Q162.** Choose the correct indirect speech: He said to the operator, "Please verify the caller's location immediately."
- A) He ordered the operator to please verify the caller's location immediately.
- B) He requested the operator to verify the caller's location immediately.
- C) He said the operator should verify the caller's location now.
- D) He asked the operator if he verified the caller's location immediately.
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** Imperative sentences containing "Please" convert into indirect speech using "requested + object + to-infinitive."

**Q163.** Select the word that best fits the blank: "Because the witness's testimony was full of ______ statements, the investigators had to cross-check every detail against CCTV footage."
- A) corroborating
- B) incongruous
- C) lucid
- D) unanimous
- **Answer:** B
- **Difficulty:** Moderate
- **Explanation:** "Incongruous" (inconsistent or out of harmony) logically explains why investigators had to verify the testimony.

**Q164.** Select the synonym most nearly similar in meaning to **PRAGMATIC**:
- A) Idealistic
- B) Practical
- C) Dogmatic
- D) Capricious
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** "Pragmatic" means dealing with things sensibly and realistically based on practical considerations rather than theoretical ones.

**Q165.** Select the antonym most nearly opposite in meaning to **BENEVOLENT**:
- A) Charitable
- B) Malevolent
- C) Altruistic
- D) Magnanimous
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** "Benevolent" means well-meaning and kindly; "malevolent" means having or showing a wish to do evil to others.

**Q166.** Choose the correct sentence:
- A) The data collected from the sensors are being analyzed right now.
- B) The data collected from the sensors is being analyze right now.
- C) The datas collected from the sensors are being analyzed right now.
- D) The data collected from the sensors were being analyze right now.
- **Answer:** A
- **Difficulty:** Moderate
- **Explanation:** "Data" is the plural of "datum" (never "datas") and is properly paired with "are being analyzed" in formal/scientific English.

**Q167.** What is the meaning of the phrase **"Status quo"**?
- A) A sudden emergency
- B) The existing state of affairs
- C) A legal loophole
- D) A confidential report
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** "Status quo" is a Latin phrase meaning the current or existing condition/situation.

**Q168.** Fill in the blank: "The suspect tried to ______ responsibility for the breach by blaming a faulty router."
- A) abdicate
- B) evade
- C) invoke
- D) bolster
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** "Evade" means to escape or avoid duty, responsibility, or capture.

**Q169.** Choose the correctly punctuated sentence:
- A) The system tracks three metrics; latency, packet loss, and jitter.
- B) The system tracks three metrics: latency, packet loss, and jitter.
- C) The system tracks: three metrics, latency, packet loss, and jitter.
- D) The system tracks three metrics, latency; packet loss; and jitter.
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** A colon (`:`) is correctly used after an independent clause to introduce a list.

**Q170.** Select the synonym most nearly similar in meaning to **UBIQUITOUS**:
- A) Scarce
- B) Omnipresent
- C) Obsolete
- D) Clandestine
- **Answer:** B
- **Difficulty:** Moderate
- **Explanation:** "Ubiquitous" means present, appearing, or found everywhere; "omnipresent" is an exact synonym.

**Q171.** Select the antonym most nearly opposite in meaning to **ACRIMONIOUS**:
- A) Bitter
- B) Harmonious
- C) Hostile
- D) Caustic
- **Answer:** B
- **Difficulty:** Difficult
- **Explanation:** "Acrimonious" means angry and bitter in tone or speech; "harmonious" indicates agreement and peacefulness.

**Q172.** Complete the sentence: "It is high time the department ______ its legacy radio infrastructure."
- A) upgrades
- B) upgraded
- C) will upgrade
- D) has upgraded
- **Answer:** B
- **Difficulty:** Difficult
- **Explanation:** The expression "It is high time + subject" takes the past subjunctive (simple past form) to express that an action is overdue.

**Q173.** Identify the one-word substitution for: **"A person who speaks many languages."**
- A) Philanthropist
- B) Polyglot
- C) Pedagogue
- D) Misogynist
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** A "polyglot" is someone who knows and is able to use several languages.

**Q174.** Choose the correct preposition: "The senior officer presided ______ the emergency coordination meeting."
- A) on
- B) over
- C) at
- D) into
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** "Preside over" is the fixed phrasal verb meaning to be in charge of a meeting, ceremony, or organization.

**Q175.** Select the synonym most nearly similar in meaning to **VIGILANT**:
- A) Negligent
- B) Watchful
- C) Lethargic
- D) Gullible
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** "Vigilant" means keeping careful watch for possible danger or difficulties.

**Q176.** Choose the word that best completes the sentence: "Although the initial algorithm appeared ______, rigorous stress testing revealed subtle edge-case failures."
- A) flawed
- B) infallible
- C) erratic
- D) tentative
- **Answer:** B
- **Difficulty:** Moderate
- **Explanation:** The concessive conjunction "Although" sets up a contrast between appearing "infallible" (incapable of making mistakes) and actually having failures.

**Q177.** Identify the figure of speech in the sentence: **"The city's surveillance network is a digital guardian that never sleeps."**
- A) Simile
- B) Metaphor
- C) Oxymoron
- D) Alliteration
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** A metaphor directly equates two unlike things ("surveillance network" = "digital guardian") without using "like" or "as."

**Q178.** Choose the correct spelling:
- A) Accomodate
- B) Accommodate
- C) Acommodate
- D) Accommodatte
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** **Accommodate** has double `c` and double `m`.

**Q179.** Select the antonym most nearly opposite in meaning to **OPAQUE**:
- A) Murky
- B) Transparent
- C) Dense
- D) Obscure
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** "Opaque" means not able to be seen through (or hard to understand); "transparent" is its direct opposite.

**Q180.** Fill in the blank: "Not only ______ the primary server fail, but the backup generator also malfunctioned."
- A) does
- B) did
- C) had
- D) was
- **Answer:** B
- **Difficulty:** Moderate
- **Explanation:** Starting a clause with "Not only" requires auxiliary inversion (`Not only did + subject + base verb`).

---

#### Reading Comprehension Passage (Q181 – Q188)
*Read the following passage carefully and answer the questions below:*

> Modern urban policing has undergone a paradigm shift with the integration of Integrated Command, Control, and Communication ($IC^3$) centers. Rather than relying solely on reactive foot patrols, Safe City frameworks synthesize real-time feeds from Automatic Number Plate Recognition (ANPR) cameras, acoustic gunshot sensors, and Computer-Aided Dispatch (CAD) consoles. When a citizen dials an emergency helpline, a Police Communication Officer acts as the critical cognitive bridge between the distressed caller and field responders. By rapidly triaging incoming information, verifying geospatial coordinates via Geographic Information Systems (GIS), and dispatching the nearest patrol unit, PCOs drastically reduce emergency response times. However, technology alone is insufficient; human judgment remains indispensable for filtering false positives generated by automated analytics and maintaining calm under acute psychological pressure.

**Q181.** According to the passage, what is the primary role of a Police Communication Officer (PCO)?
- A) Maintaining hardware for acoustic gunshot sensors
- B) Acting as the critical link between emergency callers and field responders
- C) Replacing field patrol units entirely with automated cameras
- D) Writing software algorithms for ANPR cameras
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** The passage explicitly defines the PCO as "the critical cognitive bridge between the distressed caller and field responders."

**Q182.** Which technology is mentioned in the passage as being used to verify caller locations?
- A) ANPR
- B) Acoustic sensors
- C) Geographic Information Systems (GIS)
- D) Biometric scanners
- **Answer:** C
- **Difficulty:** Normal
- **Explanation:** The text states that PCOs verify "geospatial coordinates via Geographic Information Systems (GIS)."

**Q183.** What does the author imply about automated analytics in Safe City frameworks?
- A) They have completely eliminated the need for human oversight
- B) They occasionally produce false positives that require human judgment to filter
- C) They are too slow for modern urban policing
- D) They only function during daytime hours
- **Answer:** B
- **Difficulty:** Moderate
- **Explanation:** The final sentence notes that "human judgment remains indispensable for filtering false positives generated by automated analytics."

**Q184.** As used in the passage, the word **"triaging"** most nearly means:
- A) Ignoring low-priority calls
- B) Assessing and prioritizing incoming incidents based on urgency
- C) Deleting duplicate database records
- D) Encrypting voice communications
- **Answer:** B
- **Difficulty:** Moderate
- **Explanation:** In emergency dispatch and medicine, "triaging" refers to rapidly evaluating and prioritizing cases according to urgency.

**Q185.** What shift in urban policing does the first sentence describe?
- A) Moving from digital systems back to manual logging
- B) Transitioning from purely reactive patrols to integrated, technology-assisted command centers
- C) Eliminating emergency helplines in favor of social media
- D) Reducing the number of police officers in metropolitan areas
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** The passage contrasts "relying solely on reactive foot patrols" with modern $IC^3$ Safe City frameworks.

**Q186.** Which of the following is NOT listed as a data source synthesized by Safe City frameworks in the passage?
- A) ANPR cameras
- B) Acoustic gunshot sensors
- C) Computer-Aided Dispatch consoles
- D) Satellite weather radar
- **Answer:** D
- **Difficulty:** Normal
- **Explanation:** ANPR cameras, acoustic sensors, and CAD consoles are explicitly named; satellite weather radar is not mentioned.

**Q187.** What tone does the author adopt regarding technology in policing?
- A) Dismissive and skeptical
- B) Balanced—recognizing its value while emphasizing essential human oversight
- C) Overly sensationalist
- D) Indifferent
- **Answer:** B
- **Difficulty:** Moderate
- **Explanation:** The author highlights how $IC^3$ technologies reduce response times while concluding that human judgment remains indispensable.

**Q188.** The word **"acute"** in the final sentence is closest in meaning to:
- A) Minor
- B) Intense or severe
- C) Gradual
- D) Negligible
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** In the context of "acute psychological pressure," "acute" means intense, severe, or critical.

---

## Section D: Artificial Intelligence
*Covers Search Algorithms, Knowledge Representation, Machine Learning, Neural Networks, Computer Vision (ANPR/FR), and NLP.*

**Q189.** Which informed search algorithm guarantees finding the optimal (shortest) path when its heuristic function $h(n)$ is admissible (never overestimates the true cost to the goal)?
- A) Depth-First Search (DFS)
- B) Greedy Best-First Search
- C) $A^*$ Search
- D) Hill Climbing
- **Answer:** C
- **Difficulty:** Normal
- **Explanation:** $A^*$ evaluates $f(n) = g(n) + h(n)$ and is both complete and optimal if $h(n)$ is admissible (on trees) and consistent (on graphs).

**Q190.** In game-playing AI (such as Chess), which optimization technique prunes branches of the Minimax search tree that cannot possibly influence the final decision?
- A) Backpropagation
- B) Alpha-Beta Pruning
- C) Gradient Descent
- D) Beam Search
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** Alpha-Beta pruning eliminates subtrees that are provably worse than previously examined moves, returning the exact same result as Minimax faster.

**Q191.** What is the "Horizon Effect" in heuristic search algorithms?
- A) When a search algorithm runs out of RAM
- B) When an unavoidable negative event is pushed just beyond the search depth limit so the agent fails to anticipate it
- C) When the learning rate is set too high
- D) When a neural network overfits the training set
- **Answer:** B
- **Difficulty:** Difficult
- **Explanation:** In depth-limited search, delaying an inevitable bad outcome past the search horizon makes a suboptimal move appear falsely advantageous.

**Q192.** Which type of Machine Learning involves an agent learning an optimal policy by interacting with an environment and receiving scalar rewards or penalties?
- A) Supervised Learning
- B) Unsupervised Learning
- C) Reinforcement Learning
- D) Self-Supervised Clustering
- **Answer:** C
- **Difficulty:** Normal
- **Explanation:** Reinforcement Learning (RL) maximizes cumulative reward through trial-and-error interaction modeled as a Markov Decision Process (MDP).

**Q193.** In neural networks, what problem occurs during backpropagation in very deep architectures when gradients shrink exponentially toward zero in earlier layers?
- A) Exploding Gradient
- B) Vanishing Gradient
- C) Covariate Shift
- D) Mode Collapse
- **Answer:** B
- **Difficulty:** Moderate
- **Explanation:** Saturating activation functions like Sigmoid or Tanh have derivatives $< 1$, causing repeated multiplication during backpropagation to drive early-layer gradients near zero.

**Q194.** Which activation function defined as $f(x) = \max(0, x)$ became the standard in deep learning to mitigate the vanishing gradient problem?
- A) Sigmoid
- B) Hyperbolic Tangent ($\tanh$)
- C) ReLU (Rectified Linear Unit)
- D) Softmax
- **Answer:** C
- **Difficulty:** Normal
- **Explanation:** ReLU maintains a constant gradient of $1$ for positive inputs ($x > 0$), enabling faster convergence in deep neural networks.

**Q195.** In Safe City video surveillance, which deep learning architecture is specifically designed to process spatial grid data (images/video frames) using shared-weight filters?
- A) Recurrent Neural Network (RNN)
- B) Convolutional Neural Network (CNN)
- C) Multi-Layer Perceptron (MLP)
- D) Boltzmann Machine
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** CNNs use convolutional kernels and pooling layers to extract hierarchical spatial features for object detection, facial recognition, and ANPR.

**Q196.** Which real-time object detection family (widely deployed in Safe City traffic monitoring) frames object detection as a single regression problem directly from image pixels to bounding boxes and class probabilities?
- A) R-CNN
- B) YOLO (You Only Look Once)
- C) K-Means
- D) Apriori
- **Answer:** B
- **Difficulty:** Moderate
- **Explanation:** YOLO processes the entire image in a single forward pass, achieving real-time inference speeds required for live CCTV streams.

**Q197.** What is the primary role of the **Softmax** function in the output layer of a multi-class classification neural network?
- A) To convert raw logits into a probability distribution summing to 1
- B) To drop random neurons during training to prevent overfitting
- C) To normalize input pixel intensities between -1 and 1
- D) To compute Euclidean distance between clusters
- **Answer:** A
- **Difficulty:** Normal
- **Explanation:** Softmax exponentiates and normalizes output logits via $\sigma(z)_i = \frac{e^{z_i}}{\sum_j e^{z_j}}$, yielding class probabilities.

**Q198.** Which regularization technique randomly deactivates a fraction of neurons during each training iteration to prevent co-adaptation and overfitting?
- A) Batch Normalization
- B) Dropout
- C) Data Augmentation
- D) Early Stopping
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** Dropout forces the network to learn redundant representations by randomly zeroing neuron activations with probability $p$ during training.

**Q199.** In Support Vector Machines (SVM), what is the "Kernel Trick"?
- A) Removing outliers before computing the mean
- B) Implicitly mapping non-linearly separable data into a higher-dimensional feature space without explicitly computing the coordinates
- C) Pruning decision tree branches after training
- D) Compressing neural network weights to 8-bit integers
- **Answer:** B
- **Difficulty:** Moderate
- **Explanation:** Kernel functions (such as RBF or Polynomial) compute inner products in high-dimensional spaces directly from original input vectors.

**Q200.** Which ensemble learning method builds multiple weak decision trees sequentially, where each new tree attempts to correct the residual errors of the previous ensemble?
- A) Random Forest (Bagging)
- B) Gradient Boosting (e.g., XGBoost)
- C) K-Nearest Neighbors
- D) Naive Bayes
- **Answer:** B
- **Difficulty:** Moderate
- **Explanation:** Boosting trains learners sequentially on residuals/misclassified instances to reduce bias, whereas Bagging (Random Forest) trains trees in parallel to reduce variance.

**Q201.** In Natural Language Processing (NLP), which self-attention-based architecture introduced in the 2017 paper *"Attention Is All You Need"* forms the foundation of modern Large Language Models (LLMs)?
- A) LSTM
- B) Transformer
- C) Hidden Markov Model (HMM)
- D) Word2Vec
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** The Transformer replaces recurrence with multi-head self-attention mechanisms, allowing parallel sequence processing and long-range dependency modeling.

**Q202.** What is "Retrieval-Augmented Generation" (RAG) in modern AI applications?
- A) Training an LLM from scratch on random noise
- B) Grounding an LLM's responses by retrieving relevant facts from an external knowledge base before generating output
- C) Compressing images using autoencoders
- D) Converting speech audio into text transcripts
- **Answer:** B
- **Difficulty:** Moderate
- **Explanation:** RAG combines vector database retrieval with generative LLMs to reduce hallucinations and inject up-to-date or domain-specific documents.

**Q203.** In AI ethics and Safe City facial recognition deployments, what does "Algorithmic Bias" refer to?
- A) High GPU power consumption during inference
- B) Systematic disparities in model accuracy across demographic groups due to skewed training data or design
- C) Encrypting model weights on edge cameras
- D) Using open-source Python libraries
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** Algorithmic bias occurs when unrepresentative training datasets cause unequal false-positive or false-negative rates across populations.

**Q204.** Which first-order logic inference rule states that if $P \rightarrow Q$ is true and $P$ is true, then $Q$ must also be true?
- A) Modus Tollens
- B) Modus Ponens
- C) Resolution
- D) Abduction
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** Modus Ponens ($((P \rightarrow Q) \land P) \models Q$) is the fundamental rule of deductive inference in knowledge-based AI systems.

**Q205.** Why is Naive Bayes called "naive"?
- A) It can only classify binary variables
- B) It assumes conditional independence among all predictor features given the class label
- C) It requires millions of GPU hours to train
- D) It cannot handle text classification
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** Naive Bayes simplifies Bayes' theorem by assuming features are conditionally independent given the class, which works remarkably well in spam filtering and text classification despite rarely holding strictly true.

**Q206.** In clustering algorithms, what is the primary limitation of K-Means compared to DBSCAN?
- A) K-Means cannot run on numerical data
- B) K-Means requires pre-specifying the number of clusters $K$ and struggles with non-spherical clusters and outliers
- C) K-Means has $O(n^4)$ complexity per iteration
- D) K-Means only works on labeled data
- **Answer:** B
- **Difficulty:** Moderate
- **Explanation:** K-Means partitions space into spherical Voronoi cells around $K$ centroids, whereas DBSCAN discovers arbitrary-shaped clusters based on density and isolates noise points.

**Q207.** In Reinforcement Learning, what is the "Exploration vs. Exploitation" dilemma?
- A) Choosing between SQL and NoSQL databases
- B) Balancing between trying new actions to discover potentially higher rewards versus choosing the best-known action so far
- C) Deciding whether to use CPU or TPU hardware
- D) Splitting data into training and validation sets
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** An RL agent must explore unfamiliar states/actions to avoid suboptimal local optima while exploiting known high-reward strategies.

**Q208.** Which type of Generative AI model pits two neural networks—a Generator and a Discriminator—against each other in a zero-sum minimax game?
- A) Variational Autoencoder (VAE)
- B) Generative Adversarial Network (GAN)
- C) Hopfield Network
- D) Perceptron
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** In a GAN, the Generator synthesizes realistic samples while the Discriminator attempts to distinguish real data from generated fakes.

**Q209.** In Automated Number Plate Recognition (ANPR) pipelines, which computer vision task localizes the exact rectangular region of the license plate before Optical Character Recognition reads the characters?
- A) Semantic Segmentation
- B) Object Detection / Bounding Box Localization
- C) Dimensionality Reduction
- D) Sentiment Analysis
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** ANPR typically operates in two stages: object detection to crop the license plate bounding box, followed by OCR/CRNN to transcribe alphanumeric characters.

---

## Section E: Data Sciences
*Covers Statistics, Probability, Hypothesis Testing, Evaluation Metrics, Data Preprocessing, Big Data, and Visualization.*

**Q210.** In an imbalanced classification dataset (such as detecting rare emergency incidents where only 1% of events are positive), why is overall **Accuracy** a misleading evaluation metric?
- A) Accuracy cannot be computed for binary classes
- B) A naive classifier predicting the majority class 100% of the time achieves 99% accuracy while missing all positive cases
- C) Accuracy always equals 0.50 on imbalanced datasets
- D) Accuracy ignores True Negatives
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** High accuracy on skewed classes masks poor sensitivity/recall on the minority class of interest.

**Q211.** Which evaluation metric is defined as the harmonic mean of Precision and Recall?
- A) ROC-AUC
- B) $F_1$-Score
- C) Specificity
- D) Matthews Correlation Coefficient
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** $F_1 = 2 \cdot \frac{\text{Precision} \times \text{Recall}}{\text{Precision} + \text{Recall}}$, penalizing extreme imbalances between precision and recall.

**Q212.** In binary classification, a **False Negative** (Type II error) in a weapon-detection alert system means:
- A) An alert was triggered when no weapon was present
- B) A weapon was actually present, but the system failed to trigger an alert
- C) Both the system and operator agreed no weapon was present
- D) The camera disconnected from the network
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** A False Negative occurs when a true positive condition is erroneously predicted as negative (a missed detection).

**Q213.** In a positively (right) skewed distribution, what is the typical order of the measures of central tendency from smallest to largest?
- A) $\text{Mean} < \text{Median} < \text{Mode}$
- B) $\text{Mode} < \text{Median} < \text{Mean}$
- C) $\text{Median} < \text{Mode} < \text{Mean}$
- D) $\text{Mean} = \text{Median} = \text{Mode}$
- **Answer:** B
- **Difficulty:** Moderate
- **Explanation:** Right-tail outliers pull the Mean upward the most, followed by the Median, while the Mode remains at the peak on the left.

**Q214.** What does a $p$-value of $0.02$ indicate in statistical hypothesis testing at a significance level of $\alpha = 0.05$?
- A) There is a 2% probability that the null hypothesis is true
- B) We reject the null hypothesis because $p < \alpha$, indicating statistically significant evidence against $H_0$
- C) We fail to reject the null hypothesis
- D) The effect size is guaranteed to be large
- **Answer:** B
- **Difficulty:** Moderate
- **Explanation:** Since $p = 0.02 < \alpha = 0.05$, the observed result is unlikely under the null hypothesis, leading to rejection of $H_0$.

**Q215.** Which dimensionality reduction technique transforms correlated features into a smaller set of linearly uncorrelated orthogonal variables called principal components that maximize variance?
- A) t-SNE
- B) Principal Component Analysis (PCA)
- C) One-Hot Encoding
- D) SMOTE
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** PCA computes eigenvectors of the covariance matrix to project data onto orthogonal directions capturing maximum variance.

**Q216.** What is the purpose of **SMOTE** (Synthetic Minority Over-sampling Technique) in data preprocessing?
- A) Removing duplicate rows from SQL tables
- B) Generating synthetic examples of the minority class by interpolating between existing minority neighbors
- C) Compressing high-resolution video streams
- D) Normalizing features to zero mean and unit variance
- **Answer:** B
- **Difficulty:** Moderate
- **Explanation:** SMOTE addresses class imbalance by creating synthetic minority instances in feature space rather than merely duplicating existing rows.

**Q217.** When should you prefer **Min-Max Scaling** over **Standardization (Z-score scaling)**?
- A) When the dataset contains extreme outliers that must not distort the scale
- B) When an algorithm (such as neural networks with sigmoid/tanh inputs or image pixel normalization) requires features strictly bounded within $[0, 1]$
- C) When fitting linear regression without an intercept
- D) When encoding nominal categorical text strings
- **Answer:** B
- **Difficulty:** Moderate
- **Explanation:** Min-Max scaling maps values strictly to $[0, 1]$, making it ideal for bounded inputs, though it is sensitive to outliers compared to Z-score standardization.

**Q218.** What is "Data Leakage" in a Machine Learning pipeline?
- A) Losing database backups due to disk failure
- B) Information from outside the training dataset (such as test-set statistics or future target proxies) inadvertently influencing model training
- C) Publishing anonymized datasets on Kaggle
- D) Using too many trees in a Random Forest
- **Answer:** B
- **Difficulty:** Moderate
- **Explanation:** Fitting scalers or imputers on the entire dataset before train-test splitting causes data leakage, yielding overly optimistic validation scores that fail in production.

**Q219.** In Pearson correlation, what does a correlation coefficient of $r = -0.92$ signify?
- A) No linear relationship between the two variables
- B) A very strong negative linear relationship between the two variables
- C) A causal proof that $X$ causes $Y$ to decrease
- D) A strong positive exponential relationship
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** Pearson's $r \in [-1, 1]$ measures linear association; $-0.92$ indicates a strong inverse linear correlation (though correlation does not imply causation).

**Q220.** Which statistical test is used to determine whether there is a significant association between two **categorical** variables in a contingency table?
- A) Student's $t$-test
- B) Chi-Square ($\chi^2$) Test of Independence
- C) Shapiro-Wilk Test
- D) Mann-Whitney $U$ Test
- **Answer:** B
- **Difficulty:** Moderate
- **Explanation:** The Chi-Square test compares observed frequencies against expected frequencies in a contingency table of categorical variables.

**Q221.** In Big Data architectures, what are the classic "3 Vs" that define Big Data?
- A) Volume, Velocity, Variety
- B) Validity, Virtualization, Visibility
- C) Vectors, Variables, Variance
- D) Version, Verification, Velocity
- **Answer:** A
- **Difficulty:** Normal
- **Explanation:** Doug Laney's 3 Vs of Big Data are Volume (scale), Velocity (streaming speed), and Variety (structured, semi-structured, unstructured formats).

**Q222.** Which open-source distributed stream-processing platform is widely used for real-time telemetry ingestion and event pipelines in modern command centers?
- A) Apache Kafka
- B) SQLite
- C) MS Access
- D) Hadoop HDFS Batch
- **Answer:** A
- **Difficulty:** Moderate
- **Explanation:** Apache Kafka is a high-throughput, fault-tolerant distributed event streaming platform built for real-time data pipelines.

**Q223.** What is the key architectural difference between **ETL** (Extract, Transform, Load) and **ELT** (Extract, Load, Transform)?
- A) ETL does not extract data from external sources
- B) In ELT, raw data is loaded directly into a scalable cloud data warehouse/lake first and transformed inside the target engine
- C) ELT can only process CSV files under 10 MB
- D) ETL is exclusively used for unstructured video files
- **Answer:** B
- **Difficulty:** Moderate
- **Explanation:** ELT leverages the massive parallel compute power of modern cloud warehouses (like Snowflake or BigQuery) to perform transformations after ingestion.

**Q224.** In a Box Plot (Whisker Plot), what does the height of the central box represent?
- A) The total range ($\text{Max} - \text{Min}$)
- B) The Interquartile Range ($\text{IQR} = Q_3 - Q_1$), containing the middle 50% of the data
- C) One standard deviation around the mean
- D) The 95% confidence interval
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** The box spans from the 25th percentile ($Q_1$) to the 75th percentile ($Q_3$), with the internal line marking the median ($Q_2$).

**Q225.** According to the Empirical Rule (68-95-99.7 rule) for a normal distribution, approximately what percentage of observations fall within $\pm 2$ standard deviations of the mean?
- A) 68%
- B) 95%
- C) 99.7%
- D) 50%
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** In a Gaussian distribution, ~68% lie within $\pm 1\sigma$, ~95% within $\pm 2\sigma$, and ~99.7% within $\pm 3\sigma$.

**Q226.** What is **Multicollinearity** in multiple linear regression?
- A) When the dependent variable is binary
- B) When two or more independent predictor variables are highly correlated with each other, inflating coefficient variances
- C) When residuals have constant variance
- D) When the dataset has zero missing values
- **Answer:** B
- **Difficulty:** Difficult
- **Explanation:** Multicollinearity (diagnosed via Variance Inflation Factor, VIF) makes individual regression coefficient estimates unstable and difficult to interpret.

**Q227.** Which sampling method divides a heterogeneous population into homogeneous subgroups (e.g., urban vs. rural districts) and then takes a random sample from each subgroup?
- A) Convenience Sampling
- B) Stratified Random Sampling
- C) Snowball Sampling
- D) Systematic Sampling
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** Stratified sampling guarantees proportional representation of key strata within the final sample.

**Q228.** In time-series forecasting, what does **Stationarity** mean?
- A) The time series always equals zero
- B) Statistical properties such as mean, variance, and autocorrelation remain constant over time
- C) The series exhibits strong upward exponential trend
- D) Data is collected once per year
- **Answer:** B
- **Difficulty:** Moderate
- **Explanation:** Models like ARIMA require stationary series (achieved via differencing) so historical statistical patterns remain valid for future forecasts.

**Q229.** Which encoding method creates $k$ binary columns for a nominal categorical feature with $k$ distinct categories, avoiding false ordinal rankings?
- A) Label Encoding
- B) One-Hot Encoding
- C) Target Binning
- D) Frequency Scaling
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** One-Hot Encoding represents nominal categories without implying numeric order ($0 < 1 < 2$) that could mislead linear or distance-based models.

**Q230.** What does the **ROC-AUC** score of $0.50$ signify for a binary classifier?
- A) Perfect classification with zero errors
- B) Random guessing with no discriminatory capability
- C) Inverted predictions that are 100% wrong
- D) Optimal precision-recall balance
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** An Area Under the Receiver Operating Characteristic Curve of $0.50$ lies along the diagonal line of no-discrimination (random chance).

---

## Section F: General Knowledge (Pakistan Affairs & Current Affairs)
*Covers Punjab Safe Cities Authority (PSCA), Pakistan Studies, Constitutional History, Geography, National Security/Policing, and Regional/Global Affairs.*

**Q231.** In which year was the Punjab Safe Cities Authority (PSCA) established through an Act of the Provincial Assembly of the Punjab?
- A) 2012
- B) 2015
- C) 2018
- D) 2020
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** The Punjab Safe Cities Authority was formally established under the Punjab Safe Cities Authority Act 2016 (following the 2015 ordinance), with its flagship PPIC3 Lahore project inaugurated in 2016.

**Q232.** What is the universal emergency helpline number operated by Punjab Police / PSCA across Punjab for police, rescue, and emergency assistance?
- A) 1122
- B) 15
- C) 115
- D) 130
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** `15` is the dedicated Police Emergency Helpline integrated into PSCA's Integrated Command, Control, and Communication ($IC^3$) centers (`1122` is Rescue/Ambulance, `130` is Motorway Police).

**Q233.** Who was the first Chief Minister of Punjab after the partition of British India in August 1947?
- A) Mian Mumtaz Daultana
- B) Nawab Iftikhar Hussain Khan Mamdot
- C) Malik Feroz Khan Noon
- D) Sardar Abdur Rab Nishtar
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** Nawab Iftikhar Hussain Khan Mamdot served as the first Chief Minister of West Punjab from August 1947 to January 1949.

**Q234.** Which constitutional amendment in Pakistan abolished the Concurrent Legislative List and devolved major powers and financial resources to the provinces?
- A) 8th Amendment
- B) 13th Amendment
- C) 18th Amendment
- D) 25th Amendment
- **Answer:** C
- **Difficulty:** Normal
- **Explanation:** Passed in April 2010, the 18th Amendment strengthened provincial autonomy, renamed NWFP to Khyber Pakhtunkhwa, and removed presidential powers to dissolve Parliament unilaterally.

**Q235.** The Wakhan Corridor, a narrow strip of territory in Afghanistan, separates Pakistan from which Central Asian country?
- A) Uzbekistan
- B) Tajikistan
- C) Turkmenistan
- D) Kyrgyzstan
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** The Wakhan Corridor in Badakhshan Province separates Pakistan's Gilgit-Baltistan region from Tajikistan.

**Q236.** Which mountain pass connects Chitral in Khyber Pakhtunkhwa with Gilgit-Baltistan and is the highest paved international border crossing in the world nearby? (Clarification: Identify the pass connecting Pakistan and China via the Karakoram Highway).
- A) Khyber Pass
- B) Bolan Pass
- C) Khunjerab Pass
- D) Lowari Pass
- **Answer:** C
- **Difficulty:** Normal
- **Explanation:** Khunjerab Pass ($4,693\text{ m}$) connects Gilgit-Baltistan (Pakistan) with Xinjiang (China) along the Karakoram Highway.

**Q237.** Under the Indus Waters Treaty of 1960, brokered by the World Bank, exclusive rights to the three **Western** rivers were allocated to Pakistan. Which are those three rivers?
- A) Ravi, Beas, Sutlej
- B) Indus, Jhelum, Chenab
- C) Indus, Ravi, Chenab
- D) Jhelum, Sutlej, Kabul
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** Pakistan received control over the Western rivers (Indus, Jhelum, Chenab), while India received the Eastern rivers (Ravi, Beas, Sutlej).

**Q238.** Who presented the historic Lahore Resolution on March 23, 1940, at Minto Park (now Iqbal Park), Lahore?
- A) Liaquat Ali Khan
- B) A.K. Fazlul Huq
- C) Chaudhry Khaliquzzaman
- D) Sardar Abdur Rab Nishtar
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** Maulvi A.K. Fazlul Huq, the Chief Minister of Bengal ("Sher-e-Bengal"), moved the Lahore Resolution on March 23, 1940.

**Q239.** Which Pakistani legislation serves as the primary legal framework for investigating and prosecuting cybercrimes, electronic forgery, and unauthorized data access?
- A) Telegraph Act 1885
- B) Prevention of Electronic Crimes Act (PECA) 2016
- C) Police Order 2002
- D) Official Secrets Act 1923
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** PECA 2016 (alongside subsequent amendments) defines cyber offenses, digital forensic procedures, and penalties in Pakistan.

**Q240.** What is the total length of the Durand Line, the international border between Pakistan and Afghanistan?
- A) $1,610\text{ km}$
- B) $2,640\text{ km}$ (approx. $2,611\text{–}2,670\text{ km}$)
- C) $3,323\text{ km}$
- D) $959\text{ km}$
- **Answer:** B
- **Difficulty:** Moderate
- **Explanation:** Pakistan's longest international border is with Afghanistan at approximately $2,640\text{ km}$ (demarcated in 1893).

**Q241.** Which barrage on the Indus River is the largest in Pakistan in terms of water discharge capacity and feeds the largest irrigation canal network?
- A) Chashma Barrage
- B) Sukkur Barrage
- C) Guddu Barrage
- D) Taunsa Barrage
- **Answer:** B
- **Difficulty:** Moderate
- **Explanation:** Built in 1932 in Sindh, Sukkur Barrage is the pride of Pakistan's irrigation system, feeding seven major canals.

**Q242.** In which district of Balochistan is the Reko Diq copper and gold mining project located?
- A) Gwadar
- B) Chagai
- C) Khuzdar
- D) Zhob
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** Reko Diq is located in Chagai District, Balochistan, hosting one of the world's largest undeveloped copper-gold deposits.

**Q243.** Which organization did Pakistan officially join as a full member alongside India at the Astana Summit in June 2017?
- A) ASEAN
- B) Shanghai Cooperation Organisation (SCO)
- C) BRICS
- D) G20
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** Pakistan became a full member of the Shanghai Cooperation Organisation (SCO) in June 2017.

**Q244.** Who was the first woman in Pakistan to be appointed as a Judge of the Supreme Court of Pakistan?
- A) Justice Majida Rizvi
- B) Justice Ayesha A. Malik
- C) Justice Tahira Safdar
- D) Justice Musarrat Hilali
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** Justice Ayesha A. Malik took oath as the first female judge of the Supreme Court of Pakistan in January 2022.

**Q245.** Which article of the 1973 Constitution of Pakistan guarantees the right to a fair trial and due process?
- A) Article 8
- B) Article 10-A
- C) Article 19
- D) Article 25
- **Answer:** B
- **Difficulty:** Moderate
- **Explanation:** Inserted via the 18th Amendment, Article 10-A guarantees every person the right to a fair trial and due process for the determination of civil rights or criminal charges.

**Q246.** What is the name of Pakistan's first dedicated multi-mission communication satellite launched in May 2024 with Chinese assistance?
- A) Badr-1
- B) PAKSAT-MM1
- C) PRSS-1
- D) iCube-Qamar
- **Answer:** B
- **Difficulty:** Moderate
- **Explanation:** PAKSAT-MM1 (Pakistan Multi-Mission Communication Satellite) was launched on May 30, 2024, to enhance broadband, telecommunications, and e-governance connectivity across Pakistan.

**Q247.** Which international organization maintains its headquarters in Vienna, Austria, and oversees global nuclear safeguards and peaceful nuclear technology?
- A) NATO
- B) IAEA (International Atomic Energy Agency)
- C) UNESCO
- D) WTO
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** The International Atomic Energy Agency (IAEA) is headquartered in Vienna, Austria.

**Q248.** In Pakistan's administrative structure, the Police Order 2002 replaced which colonial-era policing law?
- A) Indian Penal Code 1860
- B) Police Act of 1861
- C) Code of Criminal Procedure 1898
- D) Evidence Act 1872
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** Police Order 2002 replaced the Police Act of 1861 to modernize command accountability, public safety commissions, and investigation separation.

**Q249.** Which desert spans the southeastern border of Punjab province in Pakistan and adjoins the Thar Desert of Sindh?
- A) Kharan Desert
- B) Thal Desert
- C) Cholistan Desert
- D) Katpana Desert
- **Answer:** C
- **Difficulty:** Normal
- **Explanation:** The Cholistan Desert (locally known as Rohi) covers Bahawalpur, Bahawalnagar, and Rahim Yar Khan districts in southern Punjab.

**Q250.** What does the abbreviation **CPEC** stand for, which includes major fiber-optic connectivity (such as the Cross-Border Optical Fiber Cable between Khunjerab and Rawalpindi) alongside energy and transport infrastructure?
- A) Central Pakistan Energy Corridor
- B) China-Pakistan Economic Corridor
- C) Continental Pacific Economic Cooperation
- D) China-Punjab Engineering Consortium
- **Answer:** B
- **Difficulty:** Normal
- **Explanation:** The China-Pakistan Economic Corridor (CPEC) includes the Digital Silk Road / Cross-Border Optical Fiber Cable (OFC) project enhancing Pakistan's international telecom backbone.

---
*End of Set 1 (250 MCQs). Ready for Set 2 (MCQs 251–500) upon your prompt.*