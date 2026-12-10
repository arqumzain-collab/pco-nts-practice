import "server-only";
import type { Question } from "@/lib/types";

export const questions: Question[] = [
  {
    "id": 1,
    "question": "In the OSI reference model, which layer is responsible for dialog control, token management, and synchronization?",
    "options": [
      "Transport Layer",
      "Session Layer",
      "Presentation Layer",
      "Network Layer"
    ],
    "correctAnswer": 1,
    "explanation": "The Session Layer (Layer 5) establishes, manages, and terminates sessions between applications, including dialog control and synchronization checkpoints.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 2,
    "question": "What is the theoretical maximum data rate of a noiseless channel with a bandwidth of 4 kHz using 8 discrete signal levels according to the Nyquist theorem?",
    "options": [
      "12 kbps",
      "24 kbps",
      "32 kbps",
      "64 kbps"
    ],
    "correctAnswer": 1,
    "explanation": "According to Nyquist's formula, BitRate = 2 × B × \\log_2(L) = 2 × 4000 × \\log_2(8) = 8000 × 3 = 24,000 bps = 24 kbps.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 3,
    "question": "Which multiplexing technique shifts each signal to a different carrier frequency and is traditionally used in analog television and radio broadcasting?",
    "options": [
      "TDM",
      "WDM",
      "FDM",
      "CDM"
    ],
    "correctAnswer": 2,
    "explanation": "Frequency Division Multiplexing (FDM) divides the available bandwidth into non-overlapping frequency bands, each carrying a separate signal.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 4,
    "question": "In IPv4 addressing, how many usable host IP addresses are available in a subnet with a mask of 255.255.255.224 (/27)?",
    "options": [
      "14",
      "30",
      "32",
      "62"
    ],
    "correctAnswer": 1,
    "explanation": "A /27 subnet leaves 32 - 27 = 5 host bits. Usable hosts = 2^5 - 2 = 32 - 2 = 30.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 5,
    "question": "Which routing protocol uses the Dijkstra Shortest Path First (SPF) algorithm and divides an Autonomous System into areas?",
    "options": [
      "RIPv2",
      "BGP",
      "OSPF",
      "EIGRP"
    ],
    "correctAnswer": 2,
    "explanation": "Open Shortest Path First (OSPF) is a link-state routing protocol that uses Dijkstra's algorithm to compute the shortest path tree.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 6,
    "question": "In cellular telecommunications, what technology enables a 4G LTE network to achieve higher peak data rates by combining multiple frequency bands simultaneously?",
    "options": [
      "Frequency Hopping",
      "Carrier Aggregation",
      "Cell Splitting",
      "Handover Optimization"
    ],
    "correctAnswer": 1,
    "explanation": "Carrier Aggregation (CA) combines multiple component carriers across contiguous or non-contiguous spectrum bands to increase bandwidth and throughput.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 7,
    "question": "Which phenomenon in optical fiber communication occurs when different wavelengths of light travel at slightly different speeds through the core, causing pulse broadening?",
    "options": [
      "Rayleigh Scattering",
      "Chromatic Dispersion",
      "Attenuation",
      "Modal Reflection"
    ],
    "correctAnswer": 1,
    "explanation": "Chromatic dispersion arises because the refractive index of silica glass varies with wavelength, causing different spectral components of a light pulse to arrive at different times.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 8,
    "question": "In TCP congestion control, what happens immediately after a triple duplicate ACK is received (TCP Reno)?",
    "options": [
      "Slow start threshold is set to 1 MSS and cwnd drops to 1",
      "Fast Retransmit and Fast Recovery are triggered, halving cwnd",
      "The connection is reset with an RST flag",
      "The sliding window size is doubled"
    ],
    "correctAnswer": 1,
    "explanation": "Unlike a timeout (which triggers Slow Start), three duplicate ACKs indicate mild congestion, prompting Fast Retransmit and Fast Recovery (ssthresh = cwnd/2, cwnd = ssthresh + 3).",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 9,
    "question": "Which GSM network element stores subscriber-specific authentication keys (K_i) and generates authentication triplets?",
    "options": [
      "HLR",
      "VLR",
      "AuC",
      "EIR"
    ],
    "correctAnswer": 2,
    "explanation": "The Authentication Center (AuC) is coupled with the HLR and stores the secret key K_i for each SIM card to authenticate subscribers and generate encryption keys.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 10,
    "question": "In VoIP systems used in emergency command centers, which protocol is typically responsible for establishing, modifying, and terminating multimedia sessions?",
    "options": [
      "RTP",
      "RTCP",
      "SIP",
      "MGCP"
    ],
    "correctAnswer": 2,
    "explanation": "Session Initiation Protocol (SIP) is an application-layer signaling protocol used to initiate, maintain, and terminate real-time voice and video sessions.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 11,
    "question": "What is the standard frame size of an ATM (Asynchronous Transfer Mode) cell?",
    "options": [
      "48 bytes",
      "53 bytes",
      "64 bytes",
      "128 bytes"
    ],
    "correctAnswer": 1,
    "explanation": "ATM uses fixed-length cells of 53 bytes, consisting of a 5-byte header and a 48-byte payload.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 12,
    "question": "Which modulation scheme is used in 5G NR (New Radio) downlink to provide high spectral efficiency and robustness against multipath fading?",
    "options": [
      "GMSK",
      "CP-OFDM",
      "QAM-8",
      "FSK"
    ],
    "correctAnswer": 1,
    "explanation": "Cyclic Prefix Orthogonal Frequency Division Multiplexing (CP-OFDM) is the primary waveform for 5G NR downlink and is also supported in uplink.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 13,
    "question": "In database normalization, a relation is in Third Normal Form (3NF) if it is in 2NF and has no:",
    "options": [
      "Partial dependencies",
      "Multi-valued dependencies",
      "Transitive dependencies",
      "Join dependencies"
    ],
    "correctAnswer": 2,
    "explanation": "3NF eliminates transitive dependencies where a non-prime attribute depends on another non-prime attribute rather than directly on the primary key.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 14,
    "question": "Consider a schedule S of two transactions T_1 and T_2. If T_1 reads a data item written by T_2 before T_2 commits, and T_2 subsequently aborts, what type of schedule is S?",
    "options": [
      "Cascadeless schedule",
      "Strict schedule",
      "Non-recoverable schedule (if T_1 commits first)",
      "Serial schedule"
    ],
    "correctAnswer": 2,
    "explanation": "Reading uncommitted data is a dirty read. If T_1 commits before T_2 aborts, the schedule becomes non-recoverable, violating ACID durability and atomicity.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 15,
    "question": "Which SQL isolation level prevents dirty reads and non-repeatable reads, but still allows phantom reads?",
    "options": [
      "Read Uncommitted",
      "Read Committed",
      "Repeatable Read",
      "Serializable"
    ],
    "correctAnswer": 2,
    "explanation": "Repeatable Read locks rows read during a transaction so they cannot be modified by others, preventing non-repeatable reads, though newly inserted rows (phantoms) may still appear.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 16,
    "question": "In a B+ Tree of order p, where are the actual data pointers (or records) stored?",
    "options": [
      "At the root node only",
      "In all internal and leaf nodes",
      "Exclusively in the leaf nodes",
      "In the parent of leaf nodes"
    ],
    "correctAnswer": 2,
    "explanation": "Unlike standard B-Trees, B+ Trees store all data pointers solely in the leaf nodes, which are linked sequentially for efficient range queries.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 17,
    "question": "Which SQL command is used to remove all rows from a table quickly without logging individual row deletions and cannot be rolled back in standard DBMS implementations?",
    "options": [
      "DELETE",
      "DROP",
      "TRUNCATE",
      "REMOVE"
    ],
    "correctAnswer": 2,
    "explanation": "TRUNCATE is a DDL command that deallocates data pages rather than deleting rows one by one, making it faster than DELETE and generally non-recoverable via rollback.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 18,
    "question": "In Operating Systems, what condition occurs when a process spends more time paging than executing actual instructions?",
    "options": [
      "Starvation",
      "Thrashing",
      "Deadlock",
      "Fragmentation"
    ],
    "correctAnswer": 1,
    "explanation": "Thrashing happens when the working set of active processes exceeds available physical RAM, leading to continuous page faults and severe performance degradation.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 19,
    "question": "Which CPU scheduling algorithm can lead to the \"convoy effect,\" where short processes wait behind one very long CPU-bound process?",
    "options": [
      "Shortest Job First (SJF)",
      "Round Robin (RR)",
      "First-Come, First-Served (FCFS)",
      "Multilevel Feedback Queue"
    ],
    "correctAnswer": 2,
    "explanation": "In FCFS, if a CPU-intensive process arrives first, all subsequent I/O-bound or short processes must wait for it to finish, lowering CPU and device utilization.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 20,
    "question": "In a system using Banker's Algorithm for deadlock avoidance, what does the Need matrix equal?",
    "options": [
      "Allocation - Max",
      "Max - Allocation",
      "Available + Allocation",
      "Max + Available"
    ],
    "correctAnswer": 1,
    "explanation": "The remaining resource need of each process is computed as Need[i,j] = Max[i,j] - Allocation[i,j].",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 21,
    "question": "If a system has a 32-bit logical address space and a page size of 4 KB, how many entries are required in a standard single-level page table?",
    "options": [
      "2^{10}",
      "2^{12}",
      "2^{20}",
      "2^{22}"
    ],
    "correctAnswer": 2,
    "explanation": "Page size 4 KB = 2^{12} bytes, requiring 12 bits for the page offset. The remaining 32 - 12 = 20 bits index the page table, giving 2^{20} entries.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 22,
    "question": "Which Inter-Process Communication (IPC) mechanism is the fastest because it requires no kernel intervention once established?",
    "options": [
      "Message Queues",
      "Named Pipes (FIFOs)",
      "Shared Memory",
      "Unix Domain Sockets"
    ],
    "correctAnswer": 2,
    "explanation": "Once shared memory is mapped into the address spaces of cooperating processes, data transfers occur directly in user space without system calls.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 23,
    "question": "What is the worst-case time complexity of QuickSort when the pivot is consistently chosen as the smallest or largest element?",
    "options": [
      "O(n \\log n)",
      "O(n^2)",
      "O(n)",
      "O(\\log n)"
    ],
    "correctAnswer": 1,
    "explanation": "Unbalanced partitioning where one subarray has n-1 elements and the other has 0 yields the recurrence T(n) = T(n-1) + O(n), which solves to O(n^2).",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 24,
    "question": "Which data structure is optimally used to implement Dijkstra's shortest path algorithm for sparse graphs to achieve O((V + E) \\log V) time complexity?",
    "options": [
      "Adjacency Matrix with Array",
      "Binary Min-Heap (Priority Queue)",
      "Doubly Linked List",
      "Stack"
    ],
    "correctAnswer": 1,
    "explanation": "Using an adjacency list combined with a binary min-heap reduces extract-min and decrease-key operations to O(\\log V).",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 25,
    "question": "In a binary search tree (BST), which traversal yields the elements in strictly ascending sorted order?",
    "options": [
      "Pre-order",
      "Post-order",
      "In-order",
      "Level-order"
    ],
    "correctAnswer": 2,
    "explanation": "In-order traversal visits the left subtree, then the root, and finally the right subtree, producing sorted output for a valid BST.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 26,
    "question": "What is the minimum number of nodes in an AVL tree of height h = 4 (where a single root node has height 0)?",
    "options": [
      "7",
      "12",
      "15",
      "20"
    ],
    "correctAnswer": 1,
    "explanation": "Using N(h) = N(h-1) + N(h-2) + 1 with N(0)=1, N(1)=2: N(2)=4, N(3)=7, N(4)=12.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 27,
    "question": "In Object-Oriented Programming (OOP), which SOLID principle states that objects of a superclass should be replaceable with objects of a subclass without breaking the application?",
    "options": [
      "Single Responsibility Principle",
      "Open/Closed Principle",
      "Liskov Substitution Principle",
      "Interface Segregation Principle"
    ],
    "correctAnswer": 2,
    "explanation": "The Liskov Substitution Principle (LSP) ensures behavioral subtyping so derived classes honor the contracts established by their base classes.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 28,
    "question": "In C++, what happens if a base class destructor is NOT declared virtual and a derived class object is deleted through a base class pointer?",
    "options": [
      "Compilation error occurs",
      "Both destructors run in reverse order",
      "Undefined behavior (typically only the base destructor runs, causing a memory leak)",
      "Garbage collector cleans the derived object"
    ],
    "correctAnswer": 2,
    "explanation": "Without a virtual destructor, static binding invokes only the base class destructor, leaving derived class resources unfreed.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 29,
    "question": "Which Gang of Four (GoF) design pattern ensures a class has only one instance and provides a global point of access to it?",
    "options": [
      "Factory Method",
      "Singleton",
      "Adapter",
      "Observer"
    ],
    "correctAnswer": 1,
    "explanation": "The Singleton pattern restricts instantiation of a class to a single object, commonly used for configuration managers or database connection pools.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 30,
    "question": "In Software Engineering, which testing technique examines the internal code structure, branches, and paths of a program?",
    "options": [
      "Black-box testing",
      "White-box testing",
      "Acceptance testing",
      "Alpha testing"
    ],
    "correctAnswer": 1,
    "explanation": "White-box (structural) testing uses knowledge of internal logic to design test cases covering statements, branches, and paths.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 31,
    "question": "According to the COCOMO model, which software project mode applies to small, experienced teams working on familiar software in a stable environment?",
    "options": [
      "Organic",
      "Semi-detached",
      "Embedded",
      "Agile"
    ],
    "correctAnswer": 0,
    "explanation": "COCOMO classifies projects into Organic (simple, familiar), Semi-detached (intermediate), and Embedded (tight hardware/operational constraints).",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 32,
    "question": "In Agile Scrum, who is responsible for maximizing the value of the product and managing the Product Backlog?",
    "options": [
      "Scrum Master",
      "Product Owner",
      "Development Team Lead",
      "Project Sponsor"
    ],
    "correctAnswer": 1,
    "explanation": "The Product Owner owns the Product Backlog, prioritizes user stories, and aligns development with stakeholder business value.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 33,
    "question": "Which cryptographic attack exploits the mathematical property that finding two inputs with the same hash output is much easier than finding a specific pre-image?",
    "options": [
      "Brute-force attack",
      "Birthday attack",
      "Replay attack",
      "Side-channel attack"
    ],
    "correctAnswer": 1,
    "explanation": "Based on the birthday paradox, a collision in an n-bit hash function can be found in approximately 2^{n/2} operations rather than 2^n.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 34,
    "question": "In Public Key Infrastructure (PKI), what is used to verify that a digital certificate has not been revoked prior to its expiration date?",
    "options": [
      "Diffie-Hellman Exchange",
      "OCSP or CRL",
      "AES-256",
      "Kerberos Ticket"
    ],
    "correctAnswer": 1,
    "explanation": "Online Certificate Status Protocol (OCSP) and Certificate Revocation Lists (CRL) allow clients to check whether a certificate has been invalidated by the CA.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 35,
    "question": "Which symmetric encryption standard replaced DES and uses block sizes of 128 bits with key lengths of 128, 192, or 256 bits?",
    "options": [
      "RSA",
      "Blowfish",
      "AES (Rijndael)",
      "3DES"
    ],
    "correctAnswer": 2,
    "explanation": "Advanced Encryption Standard (AES) operates on a 4 × 4 column-major order array of bytes (128-bit block) using substitution-permutation networks.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 36,
    "question": "In web security, what vulnerability occurs when untrusted user input is included in a web page without proper validation or escaping, allowing attackers to execute scripts in a victim's browser?",
    "options": [
      "SQL Injection",
      "Cross-Site Scripting (XSS)",
      "Cross-Site Request Forgery (CSRF)",
      "Directory Traversal"
    ],
    "correctAnswer": 1,
    "explanation": "XSS injects malicious client-side scripts (typically JavaScript) into web pages viewed by other users.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 37,
    "question": "Which IEEE 802.11 wireless security protocol introduced Simultaneous Authentication of Equals (SAE) to protect against offline dictionary attacks?",
    "options": [
      "WEP",
      "WPA",
      "WPA2-PSK",
      "WPA3"
    ],
    "correctAnswer": 3,
    "explanation": "WPA3 replaces the vulnerable 4-way handshake pre-shared key exchange with SAE (Dragonfly handshake), providing forward secrecy.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 38,
    "question": "In Computer Architecture, what hazard occurs in a pipelined processor when an instruction depends on the result of a previous instruction still in the pipeline?",
    "options": [
      "Structural hazard",
      "Data hazard",
      "Control hazard",
      "Memory hazard"
    ],
    "correctAnswer": 1,
    "explanation": "Data hazards (RAW, WAR, WAW) arise from data dependencies between instructions overlapping in the execution pipeline.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 39,
    "question": "Which cache mapping technique allows a main memory block to be placed into any line of the cache?",
    "options": [
      "Direct Mapping",
      "Set-Associative Mapping",
      "Fully Associative Mapping",
      "Sector Mapping"
    ],
    "correctAnswer": 2,
    "explanation": "Fully associative mapping offers maximum flexibility and minimal conflict misses by permitting any block to reside in any cache slot, though it requires parallel tag comparison.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 40,
    "question": "What is the hexadecimal equivalent of the binary number 110110101110?",
    "options": [
      "DAE",
      "CBE",
      "DBE",
      "EAE"
    ],
    "correctAnswer": 0,
    "explanation": "Grouping into 4-bit nibbles from right: 1101 = D (13), 1010 = A (10), 1110 = E (14) → DAE.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 41,
    "question": "Which Boolean algebra theorem states that \\overline{A \\cdot B} = \\overline{A} + \\overline{B}?",
    "options": [
      "Absorption Law",
      "De Morgan's Theorem",
      "Distributive Law",
      "Consensus Theorem"
    ],
    "correctAnswer": 1,
    "explanation": "De Morgan's first theorem states that the complement of a product equals the sum of the complements.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 42,
    "question": "How many select lines are required for a 32-to-1 multiplexer?",
    "options": [
      "4",
      "5",
      "6",
      "8"
    ],
    "correctAnswer": 1,
    "explanation": "Since 2^5 = 32, 5 select lines are needed to address all 32 input lines.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 43,
    "question": "In Linux/Unix systems, what numeric chmod permission grants read, write, and execute to the owner, and read and execute only to the group and others?",
    "options": [
      "755",
      "744",
      "644",
      "775"
    ],
    "correctAnswer": 0,
    "explanation": "Owner: 4+2+1=7; Group: 4+0+1=5; Others: 4+0+1=5 → 755.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 44,
    "question": "Which Linux command is used to trace the route packets take to a destination host while displaying hop-by-hop latency?",
    "options": [
      "netstat",
      "traceroute",
      "nslookup",
      "ifconfig"
    ],
    "correctAnswer": 1,
    "explanation": "traceroute (or tracert on Windows) sends packets with incrementing TTL values to map every router hop along the path.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 45,
    "question": "In Cloud Computing, which service model provides customers with virtualized computing resources such as virtual machines, storage, and networks over the internet?",
    "options": [
      "SaaS",
      "PaaS",
      "IaaS",
      "FaaS"
    ],
    "correctAnswer": 2,
    "explanation": "Infrastructure as a Service (IaaS) supplies fundamental compute, network, and storage infrastructure (e.g., AWS EC2).",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 46,
    "question": "Which protocol is used by a diskless workstation or IoT camera on a Safe City network to automatically obtain an IP address, subnet mask, and default gateway?",
    "options": [
      "ARP",
      "DNS",
      "DHCP",
      "ICMP"
    ],
    "correctAnswer": 2,
    "explanation": "Dynamic Host Configuration Protocol (DHCP) automates IP configuration via the DORA (Discover, Offer, Request, Acknowledge) process.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 47,
    "question": "Which ARP mechanism is used when a host sends an ARP request for its own IP address to detect IP conflicts on a local network?",
    "options": [
      "Proxy ARP",
      "Reverse ARP",
      "Gratuitous ARP",
      "Inverse ARP"
    ],
    "correctAnswer": 2,
    "explanation": "Gratuitous ARP broadcasts a request for the sender's own IP address; if a reply is received, an IP conflict exists.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 48,
    "question": "In IPv6, what is the bit length of an IP address?",
    "options": [
      "32 bits",
      "64 bits",
      "128 bits",
      "256 bits"
    ],
    "correctAnswer": 2,
    "explanation": "IPv6 addresses are 128 bits long, written as eight groups of four hexadecimal digits separated by colons.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 49,
    "question": "Which IPv6 address prefix is reserved for Link-Local unicast addresses?",
    "options": [
      "2000::/3",
      "FC00::/7",
      "FE80::/10",
      "FF00::/8"
    ],
    "correctAnswer": 2,
    "explanation": "FE80::/10 identifies link-local addresses valid only within a single broadcast/link segment and not routable beyond the local router.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 50,
    "question": "In a database ER diagram, a weak entity set is always associated with an identifying relationship and is represented graphically by a:",
    "options": [
      "Dashed ellipse",
      "Double rectangle",
      "Double diamond",
      "Solid triangle"
    ],
    "correctAnswer": 1,
    "explanation": "A weak entity depends on an owner entity for its primary key and is drawn as a double-bordered rectangle.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 51,
    "question": "Which relational algebra operation selects tuples from a relation that satisfy a given predicate?",
    "options": [
      "Projection (\\Pi)",
      "Selection (\\sigma)",
      "Cartesian Product (×)",
      "Union (\\cup)"
    ],
    "correctAnswer": 1,
    "explanation": "Selection (\\sigma) filters rows horizontally based on a condition, whereas Projection (\\Pi) filters columns vertically.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 52,
    "question": "In UML (Unified Modeling Language), which diagram models the dynamic interaction between objects arranged in time sequence?",
    "options": [
      "Class Diagram",
      "Component Diagram",
      "Sequence Diagram",
      "Deployment Diagram"
    ],
    "correctAnswer": 2,
    "explanation": "Sequence diagrams depict lifelines and chronological message exchanges between participating objects.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 53,
    "question": "What is the primary purpose of a DMZ (Demilitarized Zone) in enterprise network architecture?",
    "options": [
      "To encrypt internal LAN traffic",
      "To isolate public-facing servers from the internal private network",
      "To speed up DHCP lease renewals",
      "To replace internal switches with hubs"
    ],
    "correctAnswer": 1,
    "explanation": "A DMZ acts as a buffer subnet hosting external services (web, mail, DNS) so that a breach of a public server does not directly compromise the internal LAN.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 54,
    "question": "Which HTTP status code indicates that the server understood the request, but refuses to authorize it?",
    "options": [
      "401",
      "403",
      "404",
      "502"
    ],
    "correctAnswer": 1,
    "explanation": "403 Forbidden indicates authenticated or unauthenticated access is explicitly denied, whereas 401 Unauthorized indicates missing or invalid authentication credentials.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 55,
    "question": "In telecommunications, what is the Nyquist sampling rate for an analog voice signal band-limited to 3.4 kHz?",
    "options": [
      "3.4 kHz",
      "6.8 kHz",
      "8.0 kHz",
      "16.0 kHz"
    ],
    "correctAnswer": 1,
    "explanation": "Nyquist sampling theorem requires f_s \\ge 2 f_{\\max} = 2 × 3.4 kHz = 6.8 kHz (telephony standardizes on 8 kHz to allow guard bands).",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 56,
    "question": "What does SNR stand for in communication systems, and how is it expressed in decibels?",
    "options": [
      "Signal-to-Noise Ratio; 10 \\log_{10}(P_{signal} / P_{noise})",
      "System-to-Network Rate; 20 \\log_{10}(P_{signal} / P_{noise})",
      "Signal-to-Noise Ratio; 20 \\log_{10}(P_{signal} / P_{noise})",
      "Synchronous Network Relay; 10 \\log_{10}(V_{signal} / V_{noise})"
    ],
    "correctAnswer": 0,
    "explanation": "For power ratios, SNR_{dB} = 10 \\log_{10}(P_S / P_N). (The factor 20 applies only to voltage/amplitude ratios).",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 57,
    "question": "Which antenna type radiates electromagnetic energy equally in all directions in a horizontal plane?",
    "options": [
      "Yagi-Uda antenna",
      "Parabolic dish antenna",
      "Omnidirectional antenna",
      "Horn antenna"
    ],
    "correctAnswer": 2,
    "explanation": "Omnidirectional antennas (such as dipole antennas) provide 360^\\circ horizontal radiation patterns, ideal for cellular base stations and Wi-Fi access points.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 58,
    "question": "In MPLS (Multiprotocol Label Switching), routers make forwarding decisions based on:",
    "options": [
      "Deep packet inspection of HTTP headers",
      "Short fixed-length labels rather than long IP table lookups",
      "MAC addresses at Layer 2 only",
      "BGP AS-path attributes per packet"
    ],
    "correctAnswer": 1,
    "explanation": "MPLS attaches short labels to packets at the ingress LER, enabling fast label-swapping forwarding across Label Switch Routers (LSRs).",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 59,
    "question": "Which BGP attribute is a well-known mandatory attribute that lists the autonomous systems through which routing information has passed?",
    "options": [
      "MED (Multi-Exit Discriminator)",
      "Local Preference",
      "AS_PATH",
      "Weight"
    ],
    "correctAnswer": 2,
    "explanation": "AS_PATH is a well-known mandatory BGP attribute used both for loop prevention and path selection.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 60,
    "question": "In VLAN trunking (IEEE 802.1Q), how many bytes does the VLAN tag add to a standard Ethernet frame?",
    "options": [
      "2 bytes",
      "4 bytes",
      "8 bytes",
      "12 bytes"
    ],
    "correctAnswer": 1,
    "explanation": "IEEE 802.1Q inserts a 4-byte tag (containing TPID and TCI with a 12-bit VLAN ID) between the Source MAC and EtherType fields.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 61,
    "question": "Which Spanning Tree Protocol (STP) port state learns MAC addresses but does not yet forward user data frames?",
    "options": [
      "Blocking",
      "Listening",
      "Learning",
      "Disabled"
    ],
    "correctAnswer": 2,
    "explanation": "In the Learning state, a switch port populates its MAC address table while still blocking data frames to prevent temporary switching loops.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 62,
    "question": "In Software Defined Networking (SDN), which interface enables communication between the Control Plane and the Data Plane (switches)?",
    "options": [
      "Northbound API",
      "Southbound API (e.g., OpenFlow)",
      "Eastbound API",
      "RESTful UI"
    ],
    "correctAnswer": 1,
    "explanation": "Southbound APIs (like OpenFlow) allow the centralized SDN controller to program flow tables on underlying network switches.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 63,
    "question": "What is the primary function of NAT (Network Address Translation) in IPv4 networks?",
    "options": [
      "Encrypting DNS queries",
      "Mapping private internal IP addresses to public IP addresses",
      "Converting IPv4 headers to IPv6 headers",
      "Compressing TCP payloads"
    ],
    "correctAnswer": 1,
    "explanation": "NAT conserves public IPv4 address space by translating RFC 1918 private addresses into one or more routable public IP addresses.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 64,
    "question": "Which of the following is a valid private IPv4 address block defined in RFC 1918?",
    "options": [
      "172.32.0.0/16",
      "192.168.0.0/16",
      "11.0.0.0/8",
      "169.254.0.0/16"
    ],
    "correctAnswer": 1,
    "explanation": "RFC 1918 defines 10.0.0.0/8, 172.16.0.0/12 (172.16–172.31), and 192.168.0.0/16 as private address ranges. (169.254.0.0/16 is APIPA).",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 65,
    "question": "In Operating Systems, what is a \"zombie process\"?",
    "options": [
      "A process waiting indefinitely for a mutex lock",
      "A process that has completed execution but still has an entry in the process table",
      "A malicious background daemon",
      "A process swapped out to secondary disk"
    ],
    "correctAnswer": 1,
    "explanation": "A zombie process has terminated, but its parent process has not yet read its exit status via the wait() system call.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 66,
    "question": "Which disk scheduling algorithm services requests in one direction until the end of the disk, then reverses direction, acting like an elevator?",
    "options": [
      "SSTF",
      "SCAN",
      "FCFS",
      "LIFO"
    ],
    "correctAnswer": 1,
    "explanation": "The SCAN (elevator) algorithm sweeps the read/write head across the disk in one direction and reverses at the boundary.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 67,
    "question": "In computer architecture, what is the role of the Translation Lookaside Buffer (TLB)?",
    "options": [
      "Caching recently translated virtual-to-physical page numbers",
      "Storing arithmetic overflow flags",
      "Managing USB interrupt vectors",
      "Buffering network interface packets"
    ],
    "correctAnswer": 0,
    "explanation": "The TLB is a high-speed hardware associative cache inside the MMU that accelerates virtual memory address translation.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 68,
    "question": "Which programming paradigm treats computation as the evaluation of mathematical functions and avoids changing-state and mutable data?",
    "options": [
      "Procedural Programming",
      "Functional Programming",
      "Event-Driven Programming",
      "Imperative Programming"
    ],
    "correctAnswer": 1,
    "explanation": "Functional programming emphasizes pure functions, immutability, and higher-order functions without side effects.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 69,
    "question": "What is the time complexity of searching for an element in a balanced hash table under uniform hashing assumptions?",
    "options": [
      "O(1)",
      "O(\\log n)",
      "O(n)",
      "O(n \\log n)"
    ],
    "correctAnswer": 0,
    "explanation": "With a good hash function and low load factor, hash tables achieve O(1) average-case lookup time.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 70,
    "question": "Which graph traversal algorithm uses a Queue data structure and finds the shortest path in an unweighted graph?",
    "options": [
      "Depth-First Search (DFS)",
      "Breadth-First Search (BFS)",
      "Topological Sort",
      "Prim's Algorithm"
    ],
    "correctAnswer": 1,
    "explanation": "BFS explores vertices level by level using a FIFO queue, guaranteeing the minimum number of edges from the source in unweighted graphs.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 71,
    "question": "In SQL, which clause is used to filter groups created by the GROUP BY clause?",
    "options": [
      "WHERE",
      "HAVING",
      "ORDER BY",
      "DISTINCT"
    ],
    "correctAnswer": 1,
    "explanation": "WHERE filters individual rows before grouping, whereas HAVING filters aggregated groups after GROUP BY is applied.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 72,
    "question": "What does ACID stand for in database transaction management?",
    "options": [
      "Atomicity, Consistency, Isolation, Durability",
      "Accuracy, Concurrency, Integrity, Dependency",
      "Atomicity, Concurrency, Isolation, Dependency",
      "Authentication, Consistency, Integrity, Durability"
    ],
    "correctAnswer": 0,
    "explanation": "ACID properties guarantee reliable processing of database transactions even in the event of errors or power failures.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 73,
    "question": "In NoSQL databases, which category stores data as interconnected nodes and edges, making it ideal for analyzing criminal networks and Safe City entity relationships?",
    "options": [
      "Key-Value Store",
      "Column-Family Store",
      "Graph Database (e.g., Neo4j)",
      "Document Store"
    ],
    "correctAnswer": 2,
    "explanation": "Graph databases store entities as nodes and relationships as edges, enabling rapid multi-hop relationship queries.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 74,
    "question": "Which CAP theorem trade-off states that in the presence of a network partition, a distributed system must choose between:",
    "options": [
      "Latency and Throughput",
      "Consistency and Availability",
      "Security and Scalability",
      "Durability and Atomicity"
    ],
    "correctAnswer": 1,
    "explanation": "Brewer's CAP theorem proves that during a network Partition (P), a distributed datastore can provide either Consistency (C) or Availability (A), not both simultaneously.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 75,
    "question": "Which cybersecurity framework/standard provides international requirements for establishing, implementing, maintaining, and continually improving an Information Security Management System (ISMS)?",
    "options": [
      "ISO/IEC 27001",
      "IEEE 802.3",
      "ITIL v4",
      "PCI-DSS"
    ],
    "correctAnswer": 0,
    "explanation": "ISO/IEC 27001 is the globally recognized standard for Information Security Management Systems (ISMS).",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 76,
    "question": "What type of malware disguises itself as legitimate software to trick users into executing it, without self-replicating like a worm?",
    "options": [
      "Rootkit",
      "Trojan Horse",
      "Ransomware",
      "Logic Bomb"
    ],
    "correctAnswer": 1,
    "explanation": "A Trojan Horse relies on social engineering by masquerading as benign software to deliver a hidden malicious payload.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 77,
    "question": "In digital forensics and incident response (DFIR), what is the \"Order of Volatility\"?",
    "options": [
      "Collecting evidence from the most persistent storage to the least persistent",
      "Collecting evidence starting with the most transient data (CPU registers, RAM) before non-volatile disk storage",
      "Encrypting hard drives before imaging them",
      "Rebooting a compromised server to clear active malware"
    ],
    "correctAnswer": 1,
    "explanation": "Volatile evidence (registers, cache, RAM, active network connections) vanishes upon power loss and must be acquired first.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 78,
    "question": "In telecommunication transmission lines, what causes signal reflections when the load impedance does not match the characteristic impedance of the cable?",
    "options": [
      "Crosstalk",
      "Impedance mismatch (high VSWR)",
      "Thermal noise",
      "Rayleigh fading"
    ],
    "correctAnswer": 1,
    "explanation": "An impedance mismatch reflects part of the incident wave back toward the source, creating standing waves measured by the Voltage Standing Wave Ratio (VSWR).",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 79,
    "question": "Which modulation technique is widely used in satellite communications because it maintains a constant envelope, allowing high-power amplifiers to operate near saturation without distortion?",
    "options": [
      "256-QAM",
      "QPSK / OQPSK",
      "AM",
      "64-QAM"
    ],
    "correctAnswer": 1,
    "explanation": "Phase-shift keying schemes like QPSK and OQPSK have constant or near-constant signal envelopes, avoiding nonlinear distortion in satellite Traveling Wave Tube Amplifiers (TWTAs).",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 80,
    "question": "In Git version control, which command downloads objects and refs from a remote repository without automatically merging them into your current working branch?",
    "options": [
      "git pull",
      "git fetch",
      "git clone",
      "git commit"
    ],
    "correctAnswer": 1,
    "explanation": "git fetch updates remote-tracking branches safely without altering your local working directory, unlike git pull (fetch + merge).",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 81,
    "question": "In Docker containerization, what distinguishes a container from a traditional Virtual Machine (VM)?",
    "options": [
      "Containers include a full guest OS kernel per instance",
      "Containers share the host OS kernel while isolating user-space processes",
      "Containers require a Type-1 bare-metal hypervisor",
      "Containers cannot run on Linux"
    ],
    "correctAnswer": 1,
    "explanation": "Containers utilize OS-level virtualization (Linux namespaces and cgroups) to share the host kernel, making them far lighter and faster than VMs.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 82,
    "question": "Which HTTP method is idempotent and used to completely replace a target resource with the request payload?",
    "options": [
      "POST",
      "PUT",
      "PATCH",
      "CONNECT"
    ],
    "correctAnswer": 1,
    "explanation": "PUT replaces the entire resource and is idempotent (repeating the exact same PUT request produces the same state), whereas POST is non-idempotent.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 83,
    "question": "In Big-O notation, which growth rate represents the slowest-growing (most efficient) algorithm for large input sizes n?",
    "options": [
      "O(n \\log n)",
      "O(\\log n)",
      "O(n)",
      "O(2^n)"
    ],
    "correctAnswer": 1,
    "explanation": "Logarithmic time O(\\log n) grows much slower than linear O(n), linearithmic O(n \\log n), or exponential O(2^n).",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 84,
    "question": "What is the primary role of a Reverse Proxy in web infrastructure?",
    "options": [
      "Hiding client identities from external websites",
      "Sitting in front of backend web servers to handle load balancing, SSL termination, and caching",
      "Assigning dynamic IP addresses to LAN clients",
      "Translating domain names to MAC addresses"
    ],
    "correctAnswer": 1,
    "explanation": "A reverse proxy intercepts incoming client requests on behalf of backend servers, providing load balancing, security filtering, and SSL offloading.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 85,
    "question": "In Microsoft Word, which keyboard shortcut opens the \"Font\" dialog box directly?",
    "options": [
      "Ctrl + F",
      "Ctrl + D",
      "Ctrl + Shift + P",
      "Alt + F"
    ],
    "correctAnswer": 1,
    "explanation": "Ctrl + D opens the Font dialog box in MS Word (whereas Ctrl + F opens the Navigation/Find pane).",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 86,
    "question": "In MS Word, what is a \"Gutter Margin\"?",
    "options": [
      "The blank space at the bottom of a page for footnotes",
      "Extra margin space added to the binding side of a page so text is not obscured when bound",
      "The space between two columns of text",
      "The area reserved for headers and footers"
    ],
    "correctAnswer": 1,
    "explanation": "A gutter margin adds extra space to the side or top margin of a document intended for physical binding.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 87,
    "question": "Which MS Word feature allows you to create personalized letters, envelopes, or emails for multiple recipients using a template and a data source?",
    "options": [
      "Track Changes",
      "Cross-Reference",
      "Mail Merge",
      "Macro Recorder"
    ],
    "correctAnswer": 2,
    "explanation": "Mail Merge links a main document template with a structured recipient list (such as an Excel sheet or Access table).",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 88,
    "question": "In MS Word, pressing Ctrl + Shift + > performs which action on selected text?",
    "options": [
      "Increases font size to the next preset size in the dropdown list",
      "Increases font size by exactly 1 point",
      "Indents the paragraph to the right",
      "Aligns text to the right margin"
    ],
    "correctAnswer": 0,
    "explanation": "Ctrl + Shift + > steps up through the standard font size dropdown list, while Ctrl + ] increases font size by 1 point.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 89,
    "question": "Which section break in MS Word starts the new section on the very next odd-numbered page?",
    "options": [
      "Continuous",
      "Next Page",
      "Odd Page",
      "Column Break"
    ],
    "correctAnswer": 2,
    "explanation": "An Odd Page section break inserts a blank even page if necessary so the new section begins on an odd-numbered page (standard for book chapters).",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 90,
    "question": "In MS Word, what is the default file extension for a macro-enabled document?",
    "options": [
      ".docx",
      ".docm",
      ".dotx",
      ".dotm"
    ],
    "correctAnswer": 1,
    "explanation": ".docm stores Word documents containing VBA macros, whereas .docx is macro-free and .dotx/.dotm are templates.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 91,
    "question": "In MS Word, pressing F12 triggers which command?",
    "options": [
      "Save",
      "Save As",
      "Print Preview",
      "Spelling & Grammar Check"
    ],
    "correctAnswer": 1,
    "explanation": "F12 opens the \"Save As\" dialog box across MS Office desktop applications.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 92,
    "question": "How do you insert a manual line break (soft return) without starting a new paragraph in MS Word?",
    "options": [
      "Ctrl + Enter",
      "Shift + Enter",
      "Alt + Enter",
      "Tab + Enter"
    ],
    "correctAnswer": 1,
    "explanation": "Shift + Enter inserts a line break within the same paragraph, whereas Ctrl + Enter inserts a hard page break.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 93,
    "question": "In MS Word, which view displays the document as it will appear on a printed page, including headers, footers, and margins?",
    "options": [
      "Draft View",
      "Web Layout View",
      "Print Layout View",
      "Outline View"
    ],
    "correctAnswer": 2,
    "explanation": "Print Layout is the default view showing exact pagination, margins, headers, and footers.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 94,
    "question": "What does the MS Word shortcut Ctrl + = do to selected text?",
    "options": [
      "Applies Superscript",
      "Applies Subscript",
      "Applies Strikethrough",
      "Centers the text"
    ],
    "correctAnswer": 1,
    "explanation": "Ctrl + = toggles Subscript (H_2O), while Ctrl + Shift + + toggles Superscript (x^2).",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 95,
    "question": "In Microsoft Excel, which symbol is used to create an absolute cell reference that does not change when copied?",
    "options": [
      "#",
      "&",
      "$",
      "@"
    ],
    "correctAnswer": 2,
    "explanation": "Placing before the column letter and/or row number (e.g.,A$1) locks that coordinate during formula autofill.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 96,
    "question": "What will the Excel formula =ROUND(145.678, -1) return?",
    "options": [
      "145.7",
      "146",
      "150",
      "140"
    ],
    "correctAnswer": 2,
    "explanation": "A negative num_digits argument (-1) rounds to the nearest 10; 145.678 rounds up to 150.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 97,
    "question": "Which Excel error value appears when a formula contains unrecognized text (such as a misspelled function name or unquoted string)?",
    "options": [
      "#VALUE!",
      "#NAME?",
      "#REF!",
      "#N/A"
    ],
    "correctAnswer": 1,
    "explanation": "#NAME? indicates Excel cannot recognize an identifier, function name, or named range in the formula.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 98,
    "question": "In MS Excel, what is the maximum number of rows available in a single worksheet in Excel 2019 / 365?",
    "options": [
      "65,536",
      "262,144",
      "1,048,576",
      "16,384"
    ],
    "correctAnswer": 2,
    "explanation": "Modern Excel worksheets support 2^{20} = 1,048,576 rows and 2^{14} = 16,384 columns (up to column XFD).",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 99,
    "question": "Which Excel function returns the relative position of an item in a range that matches a specified value?",
    "options": [
      "INDEX",
      "MATCH",
      "VLOOKUP",
      "CHOOSE"
    ],
    "correctAnswer": 1,
    "explanation": "MATCH(lookup_value, lookup_array, [match_type]) returns the numeric index position of a match, frequently paired with INDEX.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 100,
    "question": "In MS Excel, which keyboard shortcut inserts the current system date into the active cell?",
    "options": [
      "Ctrl + ;",
      "Ctrl + Shift + ;",
      "Alt + D",
      "Ctrl + T"
    ],
    "correctAnswer": 0,
    "explanation": "Ctrl + ; inserts the static current date, while Ctrl + Shift + ; inserts the static current time.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 101,
    "question": "What does the Excel function =COUNTIF(A1:A10, \">50\") do?",
    "options": [
      "Sums all numbers in A1:A10 greater than 50",
      "Counts how many cells in A1:A10 contain values greater than 50",
      "Counts all non-empty cells in A1:A10",
      "Averages values greater than 50"
    ],
    "correctAnswer": 1,
    "explanation": "COUNTIF counts the number of cells within a range that satisfy a single criterion.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 102,
    "question": "Which MS Excel feature allows you to summarize, analyze, explore, and present large datasets dynamically by dragging and dropping fields?",
    "options": [
      "Goal Seek",
      "PivotTable",
      "Data Validation",
      "Flash Fill"
    ],
    "correctAnswer": 1,
    "explanation": "PivotTables aggregate and cross-tabulate large tabular datasets interactively without writing complex formulas.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 103,
    "question": "In MS Excel, what is the result of the formula =MOD(25, 4)?",
    "options": [
      "6",
      "1",
      "0.25",
      "4"
    ],
    "correctAnswer": 1,
    "explanation": "MOD returns the remainder after division: 25 \\div 4 = 6 with a remainder of 1.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 104,
    "question": "Which What-If Analysis tool in Excel works backward from a desired formula result to find the required input value in a single cell?",
    "options": [
      "Scenario Manager",
      "Data Table",
      "Goal Seek",
      "Solver"
    ],
    "correctAnswer": 2,
    "explanation": "Goal Seek adjusts one input cell iteratively until a dependent formula cell reaches a specified target value.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 105,
    "question": "In MS Excel, pressing Alt + = in a cell directly below a column of numbers automatically inserts which function?",
    "options": [
      "AVERAGE",
      "COUNT",
      "SUM",
      "MAX"
    ],
    "correctAnswer": 2,
    "explanation": "Alt + = is the keyboard shortcut for AutoSum (=SUM(...)).",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 106,
    "question": "What happens when you press F4 while editing a cell reference inside the Excel formula bar?",
    "options": [
      "Repeats the last formatting action",
      "Cycles through relative, absolute, and mixed references (A1 → A1 → A1→ A1)",
      "Closes the active workbook",
      "Opens the Chart Wizard"
    ],
    "correctAnswer": 1,
    "explanation": "Pressing F4 toggles dollar signs across the active cell reference in the formula bar.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 107,
    "question": "In Microsoft PowerPoint, which key starts the slide show from the current slide?",
    "options": [
      "F5",
      "Shift + F5",
      "Ctrl + F5",
      "Alt + F5"
    ],
    "correctAnswer": 1,
    "explanation": "F5 begins the presentation from Slide 1, whereas Shift + F5 starts from the currently selected slide.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 108,
    "question": "Which PowerPoint view allows you to see thumbnails of all slides simultaneously to easily rearrange their sequence and set transitions?",
    "options": [
      "Normal View",
      "Slide Sorter View",
      "Reading View",
      "Notes Page View"
    ],
    "correctAnswer": 1,
    "explanation": "Slide Sorter View displays all slides in a grid layout, facilitating bulk reordering, deletion, and transition timing.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 109,
    "question": "In MS PowerPoint, what is the purpose of the \"Slide Master\"?",
    "options": [
      "To export slides as an MP4 video",
      "To store global formatting, fonts, logos, and layout styles applied consistently across all slides",
      "To rehearse narration timings",
      "To encrypt the presentation with a password"
    ],
    "correctAnswer": 1,
    "explanation": "Edits made to the Slide Master cascade down to all associated slide layouts, ensuring visual consistency.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 110,
    "question": "In PowerPoint, what is the difference between an \"Animation\" and a \"Transition\"?",
    "options": [
      "Animations apply to entire slides; transitions apply to text boxes",
      "Animations apply to individual objects on a slide; transitions apply to how one slide moves to the next",
      "Animations only work in PDF exports; transitions work in .pptx",
      "There is no functional difference"
    ],
    "correctAnswer": 1,
    "explanation": "Transitions control slide-to-slide visual movement, while animations control entrance, emphasis, exit, and motion paths of elements within a slide.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 111,
    "question": "Which MS PowerPoint shortcut inserts a new slide into the presentation?",
    "options": [
      "Ctrl + N",
      "Ctrl + M",
      "Ctrl + Shift + N",
      "Alt + S"
    ],
    "correctAnswer": 1,
    "explanation": "Ctrl + M adds a new slide, whereas Ctrl + N creates an entirely new presentation file.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 112,
    "question": "In Microsoft Access, which database object is used to retrieve and filter specific data from one or more tables based on defined criteria?",
    "options": [
      "Form",
      "Report",
      "Query",
      "Macro"
    ],
    "correctAnswer": 2,
    "explanation": "Queries extract, filter, aggregate, or modify data across tables using QBE (Query by Example) or SQL.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 113,
    "question": "In MS Access, which data type automatically generates a unique sequential or random integer for every new record added to a table?",
    "options": [
      "Number",
      "AutoNumber",
      "Currency",
      "Calculated"
    ],
    "correctAnswer": 1,
    "explanation": "AutoNumber is commonly used for surrogate primary keys in Access tables.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 114,
    "question": "Which MS Access object is specifically designed for formatting, summarizing, and printing data in an executive-ready layout?",
    "options": [
      "Table",
      "Query",
      "Form",
      "Report"
    ],
    "correctAnswer": 3,
    "explanation": "Reports organize and summarize table or query results for clean printing and PDF export, whereas Forms are optimized for interactive data entry.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 115,
    "question": "Which generation of computers introduced Integrated Circuits (ICs), replacing discrete transistors?",
    "options": [
      "First Generation",
      "Second Generation",
      "Third Generation",
      "Fourth Generation"
    ],
    "correctAnswer": 2,
    "explanation": "1st Gen used vacuum tubes; 2nd Gen used transistors; 3rd Gen (mid-1960s) introduced silicon Integrated Circuits (ICs); 4th Gen introduced microprocessors.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 116,
    "question": "Which type of non-volatile memory can be erased and reprogrammed electrically in blocks rather than byte-by-byte, forming the basis of SSDs and USB drives?",
    "options": [
      "SRAM",
      "DRAM",
      "Flash Memory (NAND/NOR)",
      "PROM"
    ],
    "correctAnswer": 2,
    "explanation": "Flash memory is a solid-state, non-volatile EEPROM variant that erases and writes in blocks/pages.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 117,
    "question": "What does BIOS stand for, and where is it typically stored on a modern motherboard?",
    "options": [
      "Basic Input Output System; stored in non-volatile SPI Flash/ROM",
      "Binary Internal Operating Software; stored in CPU L1 Cache",
      "Basic Integrated Optical System; stored on the Hard Disk",
      "Bus Interface Operating Standard; stored in DDR5 RAM"
    ],
    "correctAnswer": 0,
    "explanation": "BIOS (now largely superseded by UEFI) initializes hardware during POST and resides in non-volatile flash memory on the motherboard.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 118,
    "question": "Which CPU register holds the memory address of the next instruction to be fetched from main memory?",
    "options": [
      "Instruction Register (IR)",
      "Accumulator (AC)",
      "Program Counter (PC)",
      "Memory Data Register (MDR)"
    ],
    "correctAnswer": 2,
    "explanation": "The Program Counter (PC) points to the address of the next instruction in the fetch-decode-execute cycle.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 119,
    "question": "Which of the following is strictly an output device?",
    "options": [
      "MICR (Magnetic Ink Character Recognition)",
      "OCR (Optical Character Recognition)",
      "Plotter",
      "Trackball"
    ],
    "correctAnswer": 2,
    "explanation": "A plotter produces large-scale vector graphics on paper (output), whereas MICR, OCR, and trackballs are input devices.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 120,
    "question": "How many bytes are equal to 1 Gibibyte (1 GiB)?",
    "options": [
      "10^9 bytes",
      "2^{20} bytes",
      "2^{30} bytes",
      "2^{40} bytes"
    ],
    "correctAnswer": 2,
    "explanation": "Binary prefixes use powers of 2: 1 KiB = 2^{10}, 1 MiB = 2^{20}, 1 GiB = 2^{30} = 1,073,741,824 bytes.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 121,
    "question": "Which Windows shortcut opens the Task Manager directly without going through the Ctrl + Alt + Del security screen?",
    "options": [
      "Ctrl + Shift + Esc",
      "Alt + Tab",
      "Win + R",
      "Ctrl + Esc"
    ],
    "correctAnswer": 0,
    "explanation": "Ctrl + Shift + Esc launches Task Manager immediately.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 122,
    "question": "In Windows 10/11, what does pressing Win + L do?",
    "options": [
      "Launches File Explorer",
      "Locks the user session immediately",
      "Opens Display Projection settings",
      "Minimizes all open windows"
    ],
    "correctAnswer": 1,
    "explanation": "Win + L locks the workstation, a critical security habit for Police Communication Officers leaving a console.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 123,
    "question": "What is the function of the Windows shortcut Win + Shift + S?",
    "options": [
      "Opens System Properties",
      "Launches the Snipping Tool screen capture overlay",
      "Puts the computer into Sleep mode",
      "Opens Windows Search"
    ],
    "correctAnswer": 1,
    "explanation": "Win + Shift + S triggers rectangular, freeform, window, or fullscreen screenshot capture to the clipboard.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 124,
    "question": "Which file system is the standard default for modern Windows installations, supporting file-level permissions, journaling, and large volume sizes?",
    "options": [
      "FAT16",
      "FAT32",
      "NTFS",
      "exFAT"
    ],
    "correctAnswer": 2,
    "explanation": "New Technology File System (NTFS) provides ACL security permissions, encryption (EFS), compression, and transaction journaling.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 125,
    "question": "In computer networking hardware, which device operates at Layer 2 of the OSI model and forwards frames based on a CAM (Content Addressable Memory) table?",
    "options": [
      "Hub",
      "Repeater",
      "Switch",
      "Modem"
    ],
    "correctAnswer": 2,
    "explanation": "A Layer 2 switch maps MAC addresses to physical ports in its CAM table to isolate collision domains.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 126,
    "question": "What does DPI stand for when measuring the print quality of a laser printer or the sensitivity of an optical mouse?",
    "options": [
      "Data Per Inch",
      "Dots Per Inch",
      "Digital Pixel Index",
      "Density Per Image"
    ],
    "correctAnswer": 1,
    "explanation": "DPI (Dots Per Inch) measures spatial printing or optical sensor resolution.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 127,
    "question": "Which type of printer uses a photosensitive drum, a laser beam, and powdered toner fused onto paper with heat?",
    "options": [
      "Dot Matrix Printer",
      "Inkjet Printer",
      "Laser Printer",
      "Thermal Printer"
    ],
    "correctAnswer": 2,
    "explanation": "Laser printers use electrostatic charge on a drum, dry toner, and a heated fuser assembly for high-speed text and graphics printing.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 128,
    "question": "In MS Excel, what does the CONCAT (or CONCATENATE) function do?",
    "options": [
      "Splits text from one cell into multiple columns",
      "Joins two or more text strings into one single string",
      "Counts the number of characters in a text string",
      "Converts lowercase text to uppercase"
    ],
    "correctAnswer": 1,
    "explanation": "CONCAT merges multiple strings or cell ranges into a single combined text string.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 129,
    "question": "In MS Excel, which chart type is most appropriate for displaying trends and continuous changes over equal intervals of time?",
    "options": [
      "Pie Chart",
      "Line Chart",
      "Scatter (XY) Chart",
      "Doughnut Chart"
    ],
    "correctAnswer": 1,
    "explanation": "Line charts clearly depict time-series progression and rate of change across continuous intervals.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 130,
    "question": "In MS Word, what feature automatically moves a word that is too long to fit at the end of a line down to the beginning of the next line?",
    "options": [
      "Hyphenation",
      "Word Wrap",
      "Justification",
      "Kerning"
    ],
    "correctAnswer": 1,
    "explanation": "Word Wrap eliminates the need to press Enter at the end of every visual line while typing paragraphs.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 131,
    "question": "What is \"Kerning\" in desktop publishing and MS Word typography?",
    "options": [
      "Vertical spacing between lines of text",
      "Adjusting the horizontal spacing between specific pairs of characters",
      "Adding decorative drop caps to paragraphs",
      "Aligning text to both left and right margins"
    ],
    "correctAnswer": 1,
    "explanation": "Kerning fine-tunes spacing between individual glyph pairs (like \"AV\" or \"To\") for balanced visual appearance, whereas leading controls line spacing.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 132,
    "question": "Which port interface supports high-speed data, video output, and power delivery over a single reversible connector?",
    "options": [
      "VGA",
      "PS/2",
      "USB Type-C (with Thunderbolt / USB4)",
      "DVI-D"
    ],
    "correctAnswer": 2,
    "explanation": "USB-C is a 24-pin reversible connector supporting USB Power Delivery, DisplayPort/Thunderbolt video, and high-speed data.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 133,
    "question": "Which storage medium uses microscopic pits and lands read by a 780 nm infrared laser and has a standard capacity of 700 MB?",
    "options": [
      "DVD-R",
      "Blu-ray Disc",
      "CD-ROM",
      "Magnetic Tape"
    ],
    "correctAnswer": 2,
    "explanation": "Standard CD-ROMs store 700 MB (80 minutes of audio), whereas single-layer DVDs store 4.7 GB and Blu-ray stores 25 GB.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 134,
    "question": "In MS Outlook, what is the difference between CC and BCC?",
    "options": [
      "CC encrypts the email; BCC sends it in plain text",
      "Recipients in CC are visible to everyone; recipients in BCC are hidden from other recipients",
      "CC allows attachments; BCC blocks attachments",
      "CC sends immediately; BCC schedules delivery"
    ],
    "correctAnswer": 1,
    "explanation": "Carbon Copy (CC) exposes all recipient addresses, whereas Blind Carbon Copy (BCC) conceals those addresses from other recipients.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 135,
    "question": "Which keyboard shortcut in most web browsers and MS Office applications opens the \"Print\" dialog?",
    "options": [
      "Ctrl + P",
      "Ctrl + Shift + P",
      "Alt + P",
      "F11"
    ],
    "correctAnswer": 0,
    "explanation": "Ctrl + P invokes the Print menu across Windows and Office applications.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 136,
    "question": "In MS Excel, what is the output of =LEN(\"PSCA Lahore\")?",
    "options": [
      "10",
      "11",
      "12",
      "9"
    ],
    "correctAnswer": 1,
    "explanation": "LEN counts all characters including spaces: P-S-C-A (4) + space (1) + L-a-h-o-r-e (6) = 11.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 137,
    "question": "Which MS Excel function removes all extra leading, trailing, and duplicate spaces between words in a text string, leaving only single spaces?",
    "options": [
      "CLEAN",
      "TRIM",
      "SUBSTITUTE",
      "STRIP"
    ],
    "correctAnswer": 1,
    "explanation": "TRIM strips leading/trailing spaces and collapses internal multiple spaces into a single space (CLEAN removes non-printable ASCII characters).",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 138,
    "question": "In MS Excel, if cell A1 contains 10 and B1 contains 0, what error does =A1/B1 produce?",
    "options": [
      "#VALUE!",
      "#DIV/0!",
      "#NULL!",
      "#NUM!"
    ],
    "correctAnswer": 1,
    "explanation": "Division by zero or an empty cell triggers the #DIV/0! error.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 139,
    "question": "Which type of software license allows users to freely inspect, modify, and redistribute the source code?",
    "options": [
      "Proprietary / Closed-Source",
      "Shareware",
      "Open-Source (e.g., GPL, MIT)",
      "Freeware"
    ],
    "correctAnswer": 2,
    "explanation": "Open-source licenses grant access to human-readable source code along with rights to modify and distribute it (unlike Freeware, which is free in binary form only).",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 140,
    "question": "What does OCR stand for in document digitization workflows?",
    "options": [
      "Optical Character Recognition",
      "Online Computer Registry",
      "Output Control Routine",
      "Optical Circuit Relay"
    ],
    "correctAnswer": 0,
    "explanation": "Optical Character Recognition converts scanned images of printed or handwritten text into machine-encoded searchable text.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 141,
    "question": "In MS Word, which shortcut aligns the selected paragraph to Justify (aligned evenly along both left and right margins)?",
    "options": [
      "Ctrl + E",
      "Ctrl + J",
      "Ctrl + R",
      "Ctrl + L"
    ],
    "correctAnswer": 1,
    "explanation": "Ctrl + L (Left), Ctrl + E (Center), Ctrl + R (Right), and Ctrl + J (Justify).",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 142,
    "question": "In MS Word, pressing Ctrl + Backspace deletes:",
    "options": [
      "One character to the left",
      "One entire word to the left of the cursor",
      "The entire line",
      "One word to the right of the cursor"
    ],
    "correctAnswer": 1,
    "explanation": "Ctrl + Backspace deletes the preceding word, whereas Ctrl + Delete deletes the following word.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 143,
    "question": "Which component of the CPU performs all arithmetic calculations and bitwise logical comparisons?",
    "options": [
      "Control Unit (CU)",
      "Arithmetic Logic Unit (ALU)",
      "Memory Management Unit (MMU)",
      "Bus Interface Unit (BIU)"
    ],
    "correctAnswer": 1,
    "explanation": "The ALU executes addition, subtraction, shifting, and logical operations (AND, OR, NOT, XOR).",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 144,
    "question": "What is \"Firmware\"?",
    "options": [
      "Temporary cache files created by web browsers",
      "Permanent low-level software programmed into a hardware device's non-volatile memory",
      "Cloud-based SaaS accounting tools",
      "Antivirus signature definitions"
    ],
    "correctAnswer": 1,
    "explanation": "Firmware (such as router OS, camera BIOS, or SSD controllers) resides in ROM/Flash memory and directly controls hardware functions.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 145,
    "question": "In MS Excel, which wildcard character represents any single character in functions like COUNTIF or VLOOKUP?",
    "options": [
      "*",
      "?",
      "~",
      "%"
    ],
    "correctAnswer": 1,
    "explanation": "? matches any single character, * matches any sequence of zero or more characters, and ~ escapes literal ? or *.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 146,
    "question": "Which Windows command-line utility checks and repairs file system errors and bad sectors on a hard drive?",
    "options": [
      "diskpart",
      "chkdsk",
      "sfc",
      "robocopy"
    ],
    "correctAnswer": 1,
    "explanation": "chkdsk (Check Disk) verifies file system integrity and logical/physical disk sectors.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 147,
    "question": "Choose the correct preposition: \"The emergency dispatch unit responded promptly ______ the distress call received from Mall Road.\"",
    "options": [
      "on",
      "to",
      "at",
      "with"
    ],
    "correctAnswer": 1,
    "explanation": "The verb \"respond\" takes the preposition \"to\" when referring to reacting to a call, stimulus, or inquiry.",
    "subject": "English"
  },
  {
    "id": 148,
    "question": "Identify the grammatically correct sentence:",
    "options": [
      "Neither the supervisor nor the operators was aware of the server outage.",
      "Neither the supervisor nor the operators were aware of the server outage.",
      "Neither the supervisor or the operators were aware of the server outage.",
      "Neither the supervisor nor the operators is aware of the server outage."
    ],
    "correctAnswer": 1,
    "explanation": "With \"neither...nor,\" the verb agrees with the nearer subject (\"operators,\" plural → \"were\").",
    "subject": "English"
  },
  {
    "id": 149,
    "question": "Select the synonym most nearly similar in meaning to METICULOUS:",
    "options": [
      "Careless",
      "Scrupulous",
      "Hasty",
      "Ambiguous"
    ],
    "correctAnswer": 1,
    "explanation": "\"Meticulous\" means showing extreme attention to detail; \"scrupulous\" is its closest synonym.",
    "subject": "English"
  },
  {
    "id": 150,
    "question": "Select the antonym most nearly opposite in meaning to MITIGATE:",
    "options": [
      "Alleviate",
      "Exacerbate",
      "Pacify",
      "Diminish"
    ],
    "correctAnswer": 1,
    "explanation": "\"Mitigate\" means to make less severe or painful; \"exacerbate\" means to make a problem or bad situation worse.",
    "subject": "English"
  },
  {
    "id": 151,
    "question": "Complete the sentence with the appropriate conditional form: \"Had the surveillance camera been calibrated properly, the license plate ______ clearly visible.\"",
    "options": [
      "will be",
      "would be",
      "would have been",
      "had been"
    ],
    "correctAnswer": 2,
    "explanation": "Inverted third conditional (\"Had + past participle\") requires \"would have + past participle\" in the main clause for unreal past situations.",
    "subject": "English"
  },
  {
    "id": 152,
    "question": "Choose the correct meaning of the idiom \"To leave no stone unturned\":",
    "options": [
      "To destroy all evidence",
      "To make every possible effort to achieve something or find something",
      "To abandon an investigation prematurely",
      "To build a strong defense"
    ],
    "correctAnswer": 1,
    "explanation": "\"To leave no stone unturned\" means to search thoroughly and try every conceivable course of action.",
    "subject": "English"
  },
  {
    "id": 153,
    "question": "Select the word that is spelled correctly:",
    "options": [
      "Surveilance",
      "Surveillance",
      "Surviellance",
      "Survaillance"
    ],
    "correctAnswer": 1,
    "explanation": "The correct spelling is Surveillance (s-u-r-v-e-i-l-l-a-n-c-e).",
    "subject": "English"
  },
  {
    "id": 154,
    "question": "Identify the part of speech of the underlined word: \"The officer acted promptly upon receiving the alert.\"",
    "options": [
      "Adjective",
      "Adverb",
      "Preposition",
      "Conjunction"
    ],
    "correctAnswer": 1,
    "explanation": "\"Promptly\" modifies the verb \"acted,\" functioning as an adverb of manner.",
    "subject": "English"
  },
  {
    "id": 155,
    "question": "Choose the correct passive voice transformation: \"The technician is configuring the central firewall.\"",
    "options": [
      "The central firewall was being configured by the technician.",
      "The central firewall is configured by the technician.",
      "The central firewall is being configured by the technician.",
      "The central firewall has been configured by the technician."
    ],
    "correctAnswer": 2,
    "explanation": "Present continuous active (is configuring) transforms into is being + past participle (is being configured).",
    "subject": "English"
  },
  {
    "id": 156,
    "question": "Fill in the blank: \"Scarcely ______ the shift begun when three simultaneous traffic alerts appeared on the console.\"",
    "options": [
      "have",
      "had",
      "did",
      "was"
    ],
    "correctAnswer": 1,
    "explanation": "Negative adverbs like \"Scarcely\" or \"Hardly\" at the beginning of a sentence require subject-auxiliary inversion in the past perfect (Scarcely had + subject + past participle... when).",
    "subject": "English"
  },
  {
    "id": 157,
    "question": "Select the synonym most nearly similar in meaning to EPHEMERAL:",
    "options": [
      "Eternal",
      "Transitory",
      "Tangible",
      "Redundant"
    ],
    "correctAnswer": 1,
    "explanation": "\"Ephemeral\" means lasting for a very short time; \"transitory\" shares this exact meaning.",
    "subject": "English"
  },
  {
    "id": 158,
    "question": "Select the antonym most nearly opposite in meaning to CANDID:",
    "options": [
      "Frank",
      "Evasive",
      "Sincere",
      "Forthright"
    ],
    "correctAnswer": 1,
    "explanation": "\"Candid\" means truthful and straightforward; \"evasive\" means tending to avoid commitment or direct answers.",
    "subject": "English"
  },
  {
    "id": 159,
    "question": "Choose the correct preposition: \"The new communication protocol is fully compliant ______ international encryption standards.\"",
    "options": [
      "to",
      "with",
      "for",
      "upon"
    ],
    "correctAnswer": 1,
    "explanation": "The adjective \"compliant\" pairs idiomatically with the preposition \"with.\"",
    "subject": "English"
  },
  {
    "id": 160,
    "question": "Identify the error in the sentence: \"Each of the newly recruited officers (A) / were (B) / assigned to a dedicated dispatch terminal (C) / during the morning briefing. (D)\"",
    "options": [
      "Part A",
      "Part B",
      "Part C",
      "Part D"
    ],
    "correctAnswer": 1,
    "explanation": "The indefinite pronoun \"Each\" is singular and requires the singular verb \"was\" instead of \"were.\"",
    "subject": "English"
  },
  {
    "id": 161,
    "question": "Complete the analogy: ENCRYPT : CIPHER :: ______ : ______",
    "options": [
      "Broadcast : Antenna",
      "Compress : Archive",
      "Decode : Plaintext",
      "Transmit : Bandwidth"
    ],
    "correctAnswer": 2,
    "explanation": "To encrypt produces a cipher (ciphertext); similarly, to decode produces plaintext.",
    "subject": "English"
  },
  {
    "id": 162,
    "question": "Choose the correct indirect speech: He said to the operator, \"Please verify the caller's location immediately.\"",
    "options": [
      "He ordered the operator to please verify the caller's location immediately.",
      "He requested the operator to verify the caller's location immediately.",
      "He said the operator should verify the caller's location now.",
      "He asked the operator if he verified the caller's location immediately."
    ],
    "correctAnswer": 1,
    "explanation": "Imperative sentences containing \"Please\" convert into indirect speech using \"requested + object + to-infinitive.\"",
    "subject": "English"
  },
  {
    "id": 163,
    "question": "Select the word that best fits the blank: \"Because the witness's testimony was full of ______ statements, the investigators had to cross-check every detail against CCTV footage.\"",
    "options": [
      "corroborating",
      "incongruous",
      "lucid",
      "unanimous"
    ],
    "correctAnswer": 1,
    "explanation": "\"Incongruous\" (inconsistent or out of harmony) logically explains why investigators had to verify the testimony.",
    "subject": "English"
  },
  {
    "id": 164,
    "question": "Select the synonym most nearly similar in meaning to PRAGMATIC:",
    "options": [
      "Idealistic",
      "Practical",
      "Dogmatic",
      "Capricious"
    ],
    "correctAnswer": 1,
    "explanation": "\"Pragmatic\" means dealing with things sensibly and realistically based on practical considerations rather than theoretical ones.",
    "subject": "English"
  },
  {
    "id": 165,
    "question": "Select the antonym most nearly opposite in meaning to BENEVOLENT:",
    "options": [
      "Charitable",
      "Malevolent",
      "Altruistic",
      "Magnanimous"
    ],
    "correctAnswer": 1,
    "explanation": "\"Benevolent\" means well-meaning and kindly; \"malevolent\" means having or showing a wish to do evil to others.",
    "subject": "English"
  },
  {
    "id": 166,
    "question": "Choose the correct sentence:",
    "options": [
      "The data collected from the sensors are being analyzed right now.",
      "The data collected from the sensors is being analyze right now.",
      "The datas collected from the sensors are being analyzed right now.",
      "The data collected from the sensors were being analyze right now."
    ],
    "correctAnswer": 0,
    "explanation": "\"Data\" is the plural of \"datum\" (never \"datas\") and is properly paired with \"are being analyzed\" in formal/scientific English.",
    "subject": "English"
  },
  {
    "id": 167,
    "question": "What is the meaning of the phrase \"Status quo\"?",
    "options": [
      "A sudden emergency",
      "The existing state of affairs",
      "A legal loophole",
      "A confidential report"
    ],
    "correctAnswer": 1,
    "explanation": "\"Status quo\" is a Latin phrase meaning the current or existing condition/situation.",
    "subject": "English"
  },
  {
    "id": 168,
    "question": "Fill in the blank: \"The suspect tried to ______ responsibility for the breach by blaming a faulty router.\"",
    "options": [
      "abdicate",
      "evade",
      "invoke",
      "bolster"
    ],
    "correctAnswer": 1,
    "explanation": "\"Evade\" means to escape or avoid duty, responsibility, or capture.",
    "subject": "English"
  },
  {
    "id": 169,
    "question": "Choose the correctly punctuated sentence:",
    "options": [
      "The system tracks three metrics; latency, packet loss, and jitter.",
      "The system tracks three metrics: latency, packet loss, and jitter.",
      "The system tracks: three metrics, latency, packet loss, and jitter.",
      "The system tracks three metrics, latency; packet loss; and jitter."
    ],
    "correctAnswer": 1,
    "explanation": "A colon (:) is correctly used after an independent clause to introduce a list.",
    "subject": "English"
  },
  {
    "id": 170,
    "question": "Select the synonym most nearly similar in meaning to UBIQUITOUS:",
    "options": [
      "Scarce",
      "Omnipresent",
      "Obsolete",
      "Clandestine"
    ],
    "correctAnswer": 1,
    "explanation": "\"Ubiquitous\" means present, appearing, or found everywhere; \"omnipresent\" is an exact synonym.",
    "subject": "English"
  },
  {
    "id": 171,
    "question": "Select the antonym most nearly opposite in meaning to ACRIMONIOUS:",
    "options": [
      "Bitter",
      "Harmonious",
      "Hostile",
      "Caustic"
    ],
    "correctAnswer": 1,
    "explanation": "\"Acrimonious\" means angry and bitter in tone or speech; \"harmonious\" indicates agreement and peacefulness.",
    "subject": "English"
  },
  {
    "id": 172,
    "question": "Complete the sentence: \"It is high time the department ______ its legacy radio infrastructure.\"",
    "options": [
      "upgrades",
      "upgraded",
      "will upgrade",
      "has upgraded"
    ],
    "correctAnswer": 1,
    "explanation": "The expression \"It is high time + subject\" takes the past subjunctive (simple past form) to express that an action is overdue.",
    "subject": "English"
  },
  {
    "id": 173,
    "question": "Identify the one-word substitution for: \"A person who speaks many languages.\"",
    "options": [
      "Philanthropist",
      "Polyglot",
      "Pedagogue",
      "Misogynist"
    ],
    "correctAnswer": 1,
    "explanation": "A \"polyglot\" is someone who knows and is able to use several languages.",
    "subject": "English"
  },
  {
    "id": 174,
    "question": "Choose the correct preposition: \"The senior officer presided ______ the emergency coordination meeting.\"",
    "options": [
      "on",
      "over",
      "at",
      "into"
    ],
    "correctAnswer": 1,
    "explanation": "\"Preside over\" is the fixed phrasal verb meaning to be in charge of a meeting, ceremony, or organization.",
    "subject": "English"
  },
  {
    "id": 175,
    "question": "Select the synonym most nearly similar in meaning to VIGILANT:",
    "options": [
      "Negligent",
      "Watchful",
      "Lethargic",
      "Gullible"
    ],
    "correctAnswer": 1,
    "explanation": "\"Vigilant\" means keeping careful watch for possible danger or difficulties.",
    "subject": "English"
  },
  {
    "id": 176,
    "question": "Choose the word that best completes the sentence: \"Although the initial algorithm appeared ______, rigorous stress testing revealed subtle edge-case failures.\"",
    "options": [
      "flawed",
      "infallible",
      "erratic",
      "tentative"
    ],
    "correctAnswer": 1,
    "explanation": "The concessive conjunction \"Although\" sets up a contrast between appearing \"infallible\" (incapable of making mistakes) and actually having failures.",
    "subject": "English"
  },
  {
    "id": 177,
    "question": "Identify the figure of speech in the sentence: \"The city's surveillance network is a digital guardian that never sleeps.\"",
    "options": [
      "Simile",
      "Metaphor",
      "Oxymoron",
      "Alliteration"
    ],
    "correctAnswer": 1,
    "explanation": "A metaphor directly equates two unlike things (\"surveillance network\" = \"digital guardian\") without using \"like\" or \"as.\"",
    "subject": "English"
  },
  {
    "id": 178,
    "question": "Choose the correct spelling:",
    "options": [
      "Accomodate",
      "Accommodate",
      "Acommodate",
      "Accommodatte"
    ],
    "correctAnswer": 1,
    "explanation": "Accommodate has double c and double m.",
    "subject": "English"
  },
  {
    "id": 179,
    "question": "Select the antonym most nearly opposite in meaning to OPAQUE:",
    "options": [
      "Murky",
      "Transparent",
      "Dense",
      "Obscure"
    ],
    "correctAnswer": 1,
    "explanation": "\"Opaque\" means not able to be seen through (or hard to understand); \"transparent\" is its direct opposite.",
    "subject": "English"
  },
  {
    "id": 180,
    "question": "Fill in the blank: \"Not only ______ the primary server fail, but the backup generator also malfunctioned.\"",
    "options": [
      "does",
      "did",
      "had",
      "was"
    ],
    "correctAnswer": 1,
    "explanation": "Starting a clause with \"Not only\" requires auxiliary inversion (Not only did + subject + base verb).",
    "subject": "English"
  },
  {
    "id": 181,
    "question": "According to the passage, what is the primary role of a Police Communication Officer (PCO)?",
    "options": [
      "Maintaining hardware for acoustic gunshot sensors",
      "Acting as the critical link between emergency callers and field responders",
      "Replacing field patrol units entirely with automated cameras",
      "Writing software algorithms for ANPR cameras"
    ],
    "correctAnswer": 1,
    "explanation": "The passage explicitly defines the PCO as \"the critical cognitive bridge between the distressed caller and field responders.\"",
    "subject": "English"
  },
  {
    "id": 182,
    "question": "Which technology is mentioned in the passage as being used to verify caller locations?",
    "options": [
      "ANPR",
      "Acoustic sensors",
      "Geographic Information Systems (GIS)",
      "Biometric scanners"
    ],
    "correctAnswer": 2,
    "explanation": "The text states that PCOs verify \"geospatial coordinates via Geographic Information Systems (GIS).\"",
    "subject": "English"
  },
  {
    "id": 183,
    "question": "What does the author imply about automated analytics in Safe City frameworks?",
    "options": [
      "They have completely eliminated the need for human oversight",
      "They occasionally produce false positives that require human judgment to filter",
      "They are too slow for modern urban policing",
      "They only function during daytime hours"
    ],
    "correctAnswer": 1,
    "explanation": "The final sentence notes that \"human judgment remains indispensable for filtering false positives generated by automated analytics.\"",
    "subject": "English"
  },
  {
    "id": 184,
    "question": "As used in the passage, the word \"triaging\" most nearly means:",
    "options": [
      "Ignoring low-priority calls",
      "Assessing and prioritizing incoming incidents based on urgency",
      "Deleting duplicate database records",
      "Encrypting voice communications"
    ],
    "correctAnswer": 1,
    "explanation": "In emergency dispatch and medicine, \"triaging\" refers to rapidly evaluating and prioritizing cases according to urgency.",
    "subject": "English"
  },
  {
    "id": 185,
    "question": "What shift in urban policing does the first sentence describe?",
    "options": [
      "Moving from digital systems back to manual logging",
      "Transitioning from purely reactive patrols to integrated, technology-assisted command centers",
      "Eliminating emergency helplines in favor of social media",
      "Reducing the number of police officers in metropolitan areas"
    ],
    "correctAnswer": 1,
    "explanation": "The passage contrasts \"relying solely on reactive foot patrols\" with modern IC^3 Safe City frameworks.",
    "subject": "English"
  },
  {
    "id": 186,
    "question": "Which of the following is NOT listed as a data source synthesized by Safe City frameworks in the passage?",
    "options": [
      "ANPR cameras",
      "Acoustic gunshot sensors",
      "Computer-Aided Dispatch consoles",
      "Satellite weather radar"
    ],
    "correctAnswer": 3,
    "explanation": "ANPR cameras, acoustic sensors, and CAD consoles are explicitly named; satellite weather radar is not mentioned.",
    "subject": "English"
  },
  {
    "id": 187,
    "question": "What tone does the author adopt regarding technology in policing?",
    "options": [
      "Dismissive and skeptical",
      "Balanced—recognizing its value while emphasizing essential human oversight",
      "Overly sensationalist",
      "Indifferent"
    ],
    "correctAnswer": 1,
    "explanation": "The author highlights how IC^3 technologies reduce response times while concluding that human judgment remains indispensable.",
    "subject": "English"
  },
  {
    "id": 188,
    "question": "The word \"acute\" in the final sentence is closest in meaning to:",
    "options": [
      "Minor",
      "Intense or severe",
      "Gradual",
      "Negligible"
    ],
    "correctAnswer": 1,
    "explanation": "In the context of \"acute psychological pressure,\" \"acute\" means intense, severe, or critical.",
    "subject": "English"
  },
  {
    "id": 189,
    "question": "Which informed search algorithm guarantees finding the optimal (shortest) path when its heuristic function h(n) is admissible (never overestimates the true cost to the goal)?",
    "options": [
      "Depth-First Search (DFS)",
      "Greedy Best-First Search",
      "A^* Search",
      "Hill Climbing"
    ],
    "correctAnswer": 2,
    "explanation": "A^* evaluates f(n) = g(n) + h(n) and is both complete and optimal if h(n) is admissible (on trees) and consistent (on graphs).",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 190,
    "question": "In game-playing AI (such as Chess), which optimization technique prunes branches of the Minimax search tree that cannot possibly influence the final decision?",
    "options": [
      "Backpropagation",
      "Alpha-Beta Pruning",
      "Gradient Descent",
      "Beam Search"
    ],
    "correctAnswer": 1,
    "explanation": "Alpha-Beta pruning eliminates subtrees that are provably worse than previously examined moves, returning the exact same result as Minimax faster.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 191,
    "question": "What is the \"Horizon Effect\" in heuristic search algorithms?",
    "options": [
      "When a search algorithm runs out of RAM",
      "When an unavoidable negative event is pushed just beyond the search depth limit so the agent fails to anticipate it",
      "When the learning rate is set too high",
      "When a neural network overfits the training set"
    ],
    "correctAnswer": 1,
    "explanation": "In depth-limited search, delaying an inevitable bad outcome past the search horizon makes a suboptimal move appear falsely advantageous.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 192,
    "question": "Which type of Machine Learning involves an agent learning an optimal policy by interacting with an environment and receiving scalar rewards or penalties?",
    "options": [
      "Supervised Learning",
      "Unsupervised Learning",
      "Reinforcement Learning",
      "Self-Supervised Clustering"
    ],
    "correctAnswer": 2,
    "explanation": "Reinforcement Learning (RL) maximizes cumulative reward through trial-and-error interaction modeled as a Markov Decision Process (MDP).",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 193,
    "question": "In neural networks, what problem occurs during backpropagation in very deep architectures when gradients shrink exponentially toward zero in earlier layers?",
    "options": [
      "Exploding Gradient",
      "Vanishing Gradient",
      "Covariate Shift",
      "Mode Collapse"
    ],
    "correctAnswer": 1,
    "explanation": "Saturating activation functions like Sigmoid or Tanh have derivatives < 1, causing repeated multiplication during backpropagation to drive early-layer gradients near zero.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 194,
    "question": "Which activation function defined as f(x) = \\max(0, x) became the standard in deep learning to mitigate the vanishing gradient problem?",
    "options": [
      "Sigmoid",
      "Hyperbolic Tangent (\\tanh)",
      "ReLU (Rectified Linear Unit)",
      "Softmax"
    ],
    "correctAnswer": 2,
    "explanation": "ReLU maintains a constant gradient of 1 for positive inputs (x > 0), enabling faster convergence in deep neural networks.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 195,
    "question": "In Safe City video surveillance, which deep learning architecture is specifically designed to process spatial grid data (images/video frames) using shared-weight filters?",
    "options": [
      "Recurrent Neural Network (RNN)",
      "Convolutional Neural Network (CNN)",
      "Multi-Layer Perceptron (MLP)",
      "Boltzmann Machine"
    ],
    "correctAnswer": 1,
    "explanation": "CNNs use convolutional kernels and pooling layers to extract hierarchical spatial features for object detection, facial recognition, and ANPR.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 196,
    "question": "Which real-time object detection family (widely deployed in Safe City traffic monitoring) frames object detection as a single regression problem directly from image pixels to bounding boxes and class probabilities?",
    "options": [
      "R-CNN",
      "YOLO (You Only Look Once)",
      "K-Means",
      "Apriori"
    ],
    "correctAnswer": 1,
    "explanation": "YOLO processes the entire image in a single forward pass, achieving real-time inference speeds required for live CCTV streams.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 197,
    "question": "What is the primary role of the Softmax function in the output layer of a multi-class classification neural network?",
    "options": [
      "To convert raw logits into a probability distribution summing to 1",
      "To drop random neurons during training to prevent overfitting",
      "To normalize input pixel intensities between -1 and 1",
      "To compute Euclidean distance between clusters"
    ],
    "correctAnswer": 0,
    "explanation": "Softmax exponentiates and normalizes output logits via \\sigma(z)_i = \\frac{e^{z_i}}{\\sum_j e^{z_j}}, yielding class probabilities.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 198,
    "question": "Which regularization technique randomly deactivates a fraction of neurons during each training iteration to prevent co-adaptation and overfitting?",
    "options": [
      "Batch Normalization",
      "Dropout",
      "Data Augmentation",
      "Early Stopping"
    ],
    "correctAnswer": 1,
    "explanation": "Dropout forces the network to learn redundant representations by randomly zeroing neuron activations with probability p during training.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 199,
    "question": "In Support Vector Machines (SVM), what is the \"Kernel Trick\"?",
    "options": [
      "Removing outliers before computing the mean",
      "Implicitly mapping non-linearly separable data into a higher-dimensional feature space without explicitly computing the coordinates",
      "Pruning decision tree branches after training",
      "Compressing neural network weights to 8-bit integers"
    ],
    "correctAnswer": 1,
    "explanation": "Kernel functions (such as RBF or Polynomial) compute inner products in high-dimensional spaces directly from original input vectors.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 200,
    "question": "Which ensemble learning method builds multiple weak decision trees sequentially, where each new tree attempts to correct the residual errors of the previous ensemble?",
    "options": [
      "Random Forest (Bagging)",
      "Gradient Boosting (e.g., XGBoost)",
      "K-Nearest Neighbors",
      "Naive Bayes"
    ],
    "correctAnswer": 1,
    "explanation": "Boosting trains learners sequentially on residuals/misclassified instances to reduce bias, whereas Bagging (Random Forest) trains trees in parallel to reduce variance.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 201,
    "question": "In Natural Language Processing (NLP), which self-attention-based architecture introduced in the 2017 paper *\"Attention Is All You Need\"* forms the foundation of modern Large Language Models (LLMs)?",
    "options": [
      "LSTM",
      "Transformer",
      "Hidden Markov Model (HMM)",
      "Word2Vec"
    ],
    "correctAnswer": 1,
    "explanation": "The Transformer replaces recurrence with multi-head self-attention mechanisms, allowing parallel sequence processing and long-range dependency modeling.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 202,
    "question": "What is \"Retrieval-Augmented Generation\" (RAG) in modern AI applications?",
    "options": [
      "Training an LLM from scratch on random noise",
      "Grounding an LLM's responses by retrieving relevant facts from an external knowledge base before generating output",
      "Compressing images using autoencoders",
      "Converting speech audio into text transcripts"
    ],
    "correctAnswer": 1,
    "explanation": "RAG combines vector database retrieval with generative LLMs to reduce hallucinations and inject up-to-date or domain-specific documents.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 203,
    "question": "In AI ethics and Safe City facial recognition deployments, what does \"Algorithmic Bias\" refer to?",
    "options": [
      "High GPU power consumption during inference",
      "Systematic disparities in model accuracy across demographic groups due to skewed training data or design",
      "Encrypting model weights on edge cameras",
      "Using open-source Python libraries"
    ],
    "correctAnswer": 1,
    "explanation": "Algorithmic bias occurs when unrepresentative training datasets cause unequal false-positive or false-negative rates across populations.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 204,
    "question": "Which first-order logic inference rule states that if P → Q is true and P is true, then Q must also be true?",
    "options": [
      "Modus Tollens",
      "Modus Ponens",
      "Resolution",
      "Abduction"
    ],
    "correctAnswer": 1,
    "explanation": "Modus Ponens (((P → Q) \\land P) \\models Q) is the fundamental rule of deductive inference in knowledge-based AI systems.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 205,
    "question": "Why is Naive Bayes called \"naive\"?",
    "options": [
      "It can only classify binary variables",
      "It assumes conditional independence among all predictor features given the class label",
      "It requires millions of GPU hours to train",
      "It cannot handle text classification"
    ],
    "correctAnswer": 1,
    "explanation": "Naive Bayes simplifies Bayes' theorem by assuming features are conditionally independent given the class, which works remarkably well in spam filtering and text classification despite rarely holding strictly true.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 206,
    "question": "In clustering algorithms, what is the primary limitation of K-Means compared to DBSCAN?",
    "options": [
      "K-Means cannot run on numerical data",
      "K-Means requires pre-specifying the number of clusters K and struggles with non-spherical clusters and outliers",
      "K-Means has O(n^4) complexity per iteration",
      "K-Means only works on labeled data"
    ],
    "correctAnswer": 1,
    "explanation": "K-Means partitions space into spherical Voronoi cells around K centroids, whereas DBSCAN discovers arbitrary-shaped clusters based on density and isolates noise points.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 207,
    "question": "In Reinforcement Learning, what is the \"Exploration vs. Exploitation\" dilemma?",
    "options": [
      "Choosing between SQL and NoSQL databases",
      "Balancing between trying new actions to discover potentially higher rewards versus choosing the best-known action so far",
      "Deciding whether to use CPU or TPU hardware",
      "Splitting data into training and validation sets"
    ],
    "correctAnswer": 1,
    "explanation": "An RL agent must explore unfamiliar states/actions to avoid suboptimal local optima while exploiting known high-reward strategies.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 208,
    "question": "Which type of Generative AI model pits two neural networks—a Generator and a Discriminator—against each other in a zero-sum minimax game?",
    "options": [
      "Variational Autoencoder (VAE)",
      "Generative Adversarial Network (GAN)",
      "Hopfield Network",
      "Perceptron"
    ],
    "correctAnswer": 1,
    "explanation": "In a GAN, the Generator synthesizes realistic samples while the Discriminator attempts to distinguish real data from generated fakes.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 209,
    "question": "In Automated Number Plate Recognition (ANPR) pipelines, which computer vision task localizes the exact rectangular region of the license plate before Optical Character Recognition reads the characters?",
    "options": [
      "Semantic Segmentation",
      "Object Detection / Bounding Box Localization",
      "Dimensionality Reduction",
      "Sentiment Analysis"
    ],
    "correctAnswer": 1,
    "explanation": "ANPR typically operates in two stages: object detection to crop the license plate bounding box, followed by OCR/CRNN to transcribe alphanumeric characters.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 210,
    "question": "In an imbalanced classification dataset (such as detecting rare emergency incidents where only 1% of events are positive), why is overall Accuracy a misleading evaluation metric?",
    "options": [
      "Accuracy cannot be computed for binary classes",
      "A naive classifier predicting the majority class 100% of the time achieves 99% accuracy while missing all positive cases",
      "Accuracy always equals 0.50 on imbalanced datasets",
      "Accuracy ignores True Negatives"
    ],
    "correctAnswer": 1,
    "explanation": "High accuracy on skewed classes masks poor sensitivity/recall on the minority class of interest.",
    "subject": "Data Sciences"
  },
  {
    "id": 211,
    "question": "Which evaluation metric is defined as the harmonic mean of Precision and Recall?",
    "options": [
      "ROC-AUC",
      "F_1-Score",
      "Specificity",
      "Matthews Correlation Coefficient"
    ],
    "correctAnswer": 1,
    "explanation": "F_1 = 2 \\cdot \\frac{Precision × Recall}{Precision + Recall}, penalizing extreme imbalances between precision and recall.",
    "subject": "Data Sciences"
  },
  {
    "id": 212,
    "question": "In binary classification, a False Negative (Type II error) in a weapon-detection alert system means:",
    "options": [
      "An alert was triggered when no weapon was present",
      "A weapon was actually present, but the system failed to trigger an alert",
      "Both the system and operator agreed no weapon was present",
      "The camera disconnected from the network"
    ],
    "correctAnswer": 1,
    "explanation": "A False Negative occurs when a true positive condition is erroneously predicted as negative (a missed detection).",
    "subject": "Data Sciences"
  },
  {
    "id": 213,
    "question": "In a positively (right) skewed distribution, what is the typical order of the measures of central tendency from smallest to largest?",
    "options": [
      "Mean < Median < Mode",
      "Mode < Median < Mean",
      "Median < Mode < Mean",
      "Mean = Median = Mode"
    ],
    "correctAnswer": 1,
    "explanation": "Right-tail outliers pull the Mean upward the most, followed by the Median, while the Mode remains at the peak on the left.",
    "subject": "Data Sciences"
  },
  {
    "id": 214,
    "question": "What does a p-value of 0.02 indicate in statistical hypothesis testing at a significance level of \\alpha = 0.05?",
    "options": [
      "There is a 2% probability that the null hypothesis is true",
      "We reject the null hypothesis because p < \\alpha, indicating statistically significant evidence against H_0",
      "We fail to reject the null hypothesis",
      "The effect size is guaranteed to be large"
    ],
    "correctAnswer": 1,
    "explanation": "Since p = 0.02 < \\alpha = 0.05, the observed result is unlikely under the null hypothesis, leading to rejection of H_0.",
    "subject": "Data Sciences"
  },
  {
    "id": 215,
    "question": "Which dimensionality reduction technique transforms correlated features into a smaller set of linearly uncorrelated orthogonal variables called principal components that maximize variance?",
    "options": [
      "t-SNE",
      "Principal Component Analysis (PCA)",
      "One-Hot Encoding",
      "SMOTE"
    ],
    "correctAnswer": 1,
    "explanation": "PCA computes eigenvectors of the covariance matrix to project data onto orthogonal directions capturing maximum variance.",
    "subject": "Data Sciences"
  },
  {
    "id": 216,
    "question": "What is the purpose of SMOTE (Synthetic Minority Over-sampling Technique) in data preprocessing?",
    "options": [
      "Removing duplicate rows from SQL tables",
      "Generating synthetic examples of the minority class by interpolating between existing minority neighbors",
      "Compressing high-resolution video streams",
      "Normalizing features to zero mean and unit variance"
    ],
    "correctAnswer": 1,
    "explanation": "SMOTE addresses class imbalance by creating synthetic minority instances in feature space rather than merely duplicating existing rows.",
    "subject": "Data Sciences"
  },
  {
    "id": 217,
    "question": "When should you prefer Min-Max Scaling over Standardization (Z-score scaling)?",
    "options": [
      "When the dataset contains extreme outliers that must not distort the scale",
      "When an algorithm (such as neural networks with sigmoid/tanh inputs or image pixel normalization) requires features strictly bounded within [0, 1]",
      "When fitting linear regression without an intercept",
      "When encoding nominal categorical text strings"
    ],
    "correctAnswer": 1,
    "explanation": "Min-Max scaling maps values strictly to [0, 1], making it ideal for bounded inputs, though it is sensitive to outliers compared to Z-score standardization.",
    "subject": "Data Sciences"
  },
  {
    "id": 218,
    "question": "What is \"Data Leakage\" in a Machine Learning pipeline?",
    "options": [
      "Losing database backups due to disk failure",
      "Information from outside the training dataset (such as test-set statistics or future target proxies) inadvertently influencing model training",
      "Publishing anonymized datasets on Kaggle",
      "Using too many trees in a Random Forest"
    ],
    "correctAnswer": 1,
    "explanation": "Fitting scalers or imputers on the entire dataset before train-test splitting causes data leakage, yielding overly optimistic validation scores that fail in production.",
    "subject": "Data Sciences"
  },
  {
    "id": 219,
    "question": "In Pearson correlation, what does a correlation coefficient of r = -0.92 signify?",
    "options": [
      "No linear relationship between the two variables",
      "A very strong negative linear relationship between the two variables",
      "A causal proof that X causes Y to decrease",
      "A strong positive exponential relationship"
    ],
    "correctAnswer": 1,
    "explanation": "Pearson's r \\in [-1, 1] measures linear association; -0.92 indicates a strong inverse linear correlation (though correlation does not imply causation).",
    "subject": "Data Sciences"
  },
  {
    "id": 220,
    "question": "Which statistical test is used to determine whether there is a significant association between two categorical variables in a contingency table?",
    "options": [
      "Student's t-test",
      "Chi-Square (\\chi^2) Test of Independence",
      "Shapiro-Wilk Test",
      "Mann-Whitney U Test"
    ],
    "correctAnswer": 1,
    "explanation": "The Chi-Square test compares observed frequencies against expected frequencies in a contingency table of categorical variables.",
    "subject": "Data Sciences"
  },
  {
    "id": 221,
    "question": "In Big Data architectures, what are the classic \"3 Vs\" that define Big Data?",
    "options": [
      "Volume, Velocity, Variety",
      "Validity, Virtualization, Visibility",
      "Vectors, Variables, Variance",
      "Version, Verification, Velocity"
    ],
    "correctAnswer": 0,
    "explanation": "Doug Laney's 3 Vs of Big Data are Volume (scale), Velocity (streaming speed), and Variety (structured, semi-structured, unstructured formats).",
    "subject": "Data Sciences"
  },
  {
    "id": 222,
    "question": "Which open-source distributed stream-processing platform is widely used for real-time telemetry ingestion and event pipelines in modern command centers?",
    "options": [
      "Apache Kafka",
      "SQLite",
      "MS Access",
      "Hadoop HDFS Batch"
    ],
    "correctAnswer": 0,
    "explanation": "Apache Kafka is a high-throughput, fault-tolerant distributed event streaming platform built for real-time data pipelines.",
    "subject": "Data Sciences"
  },
  {
    "id": 223,
    "question": "What is the key architectural difference between ETL (Extract, Transform, Load) and ELT (Extract, Load, Transform)?",
    "options": [
      "ETL does not extract data from external sources",
      "In ELT, raw data is loaded directly into a scalable cloud data warehouse/lake first and transformed inside the target engine",
      "ELT can only process CSV files under 10 MB",
      "ETL is exclusively used for unstructured video files"
    ],
    "correctAnswer": 1,
    "explanation": "ELT leverages the massive parallel compute power of modern cloud warehouses (like Snowflake or BigQuery) to perform transformations after ingestion.",
    "subject": "Data Sciences"
  },
  {
    "id": 224,
    "question": "In a Box Plot (Whisker Plot), what does the height of the central box represent?",
    "options": [
      "The total range (Max - Min)",
      "The Interquartile Range (IQR = Q_3 - Q_1), containing the middle 50% of the data",
      "One standard deviation around the mean",
      "The 95% confidence interval"
    ],
    "correctAnswer": 1,
    "explanation": "The box spans from the 25th percentile (Q_1) to the 75th percentile (Q_3), with the internal line marking the median (Q_2).",
    "subject": "Data Sciences"
  },
  {
    "id": 225,
    "question": "According to the Empirical Rule (68-95-99.7 rule) for a normal distribution, approximately what percentage of observations fall within \\pm 2 standard deviations of the mean?",
    "options": [
      "68%",
      "95%",
      "99.7%",
      "50%"
    ],
    "correctAnswer": 1,
    "explanation": "In a Gaussian distribution, ~68% lie within \\pm 1\\sigma, ~95% within \\pm 2\\sigma, and ~99.7% within \\pm 3\\sigma.",
    "subject": "Data Sciences"
  },
  {
    "id": 226,
    "question": "What is Multicollinearity in multiple linear regression?",
    "options": [
      "When the dependent variable is binary",
      "When two or more independent predictor variables are highly correlated with each other, inflating coefficient variances",
      "When residuals have constant variance",
      "When the dataset has zero missing values"
    ],
    "correctAnswer": 1,
    "explanation": "Multicollinearity (diagnosed via Variance Inflation Factor, VIF) makes individual regression coefficient estimates unstable and difficult to interpret.",
    "subject": "Data Sciences"
  },
  {
    "id": 227,
    "question": "Which sampling method divides a heterogeneous population into homogeneous subgroups (e.g., urban vs. rural districts) and then takes a random sample from each subgroup?",
    "options": [
      "Convenience Sampling",
      "Stratified Random Sampling",
      "Snowball Sampling",
      "Systematic Sampling"
    ],
    "correctAnswer": 1,
    "explanation": "Stratified sampling guarantees proportional representation of key strata within the final sample.",
    "subject": "Data Sciences"
  },
  {
    "id": 228,
    "question": "In time-series forecasting, what does Stationarity mean?",
    "options": [
      "The time series always equals zero",
      "Statistical properties such as mean, variance, and autocorrelation remain constant over time",
      "The series exhibits strong upward exponential trend",
      "Data is collected once per year"
    ],
    "correctAnswer": 1,
    "explanation": "Models like ARIMA require stationary series (achieved via differencing) so historical statistical patterns remain valid for future forecasts.",
    "subject": "Data Sciences"
  },
  {
    "id": 229,
    "question": "Which encoding method creates k binary columns for a nominal categorical feature with k distinct categories, avoiding false ordinal rankings?",
    "options": [
      "Label Encoding",
      "One-Hot Encoding",
      "Target Binning",
      "Frequency Scaling"
    ],
    "correctAnswer": 1,
    "explanation": "One-Hot Encoding represents nominal categories without implying numeric order (0 < 1 < 2) that could mislead linear or distance-based models.",
    "subject": "Data Sciences"
  },
  {
    "id": 230,
    "question": "What does the ROC-AUC score of 0.50 signify for a binary classifier?",
    "options": [
      "Perfect classification with zero errors",
      "Random guessing with no discriminatory capability",
      "Inverted predictions that are 100% wrong",
      "Optimal precision-recall balance"
    ],
    "correctAnswer": 1,
    "explanation": "An Area Under the Receiver Operating Characteristic Curve of 0.50 lies along the diagonal line of no-discrimination (random chance).",
    "subject": "Data Sciences"
  },
  {
    "id": 231,
    "question": "In which year was the Punjab Safe Cities Authority (PSCA) established through an Act of the Provincial Assembly of the Punjab?",
    "options": [
      "2012",
      "2015",
      "2018",
      "2020"
    ],
    "correctAnswer": 1,
    "explanation": "The Punjab Safe Cities Authority was formally established under the Punjab Safe Cities Authority Act 2016 (following the 2015 ordinance), with its flagship PPIC3 Lahore project inaugurated in 2016.",
    "subject": "General Knowledge"
  },
  {
    "id": 232,
    "question": "What is the universal emergency helpline number operated by Punjab Police / PSCA across Punjab for police, rescue, and emergency assistance?",
    "options": [
      "1122",
      "15",
      "115",
      "130"
    ],
    "correctAnswer": 1,
    "explanation": "15 is the dedicated Police Emergency Helpline integrated into PSCA's Integrated Command, Control, and Communication (IC^3) centers (1122 is Rescue/Ambulance, 130 is Motorway Police).",
    "subject": "General Knowledge"
  },
  {
    "id": 233,
    "question": "Who was the first Chief Minister of Punjab after the partition of British India in August 1947?",
    "options": [
      "Mian Mumtaz Daultana",
      "Nawab Iftikhar Hussain Khan Mamdot",
      "Malik Feroz Khan Noon",
      "Sardar Abdur Rab Nishtar"
    ],
    "correctAnswer": 1,
    "explanation": "Nawab Iftikhar Hussain Khan Mamdot served as the first Chief Minister of West Punjab from August 1947 to January 1949.",
    "subject": "General Knowledge"
  },
  {
    "id": 234,
    "question": "Which constitutional amendment in Pakistan abolished the Concurrent Legislative List and devolved major powers and financial resources to the provinces?",
    "options": [
      "8th Amendment",
      "13th Amendment",
      "18th Amendment",
      "25th Amendment"
    ],
    "correctAnswer": 2,
    "explanation": "Passed in April 2010, the 18th Amendment strengthened provincial autonomy, renamed NWFP to Khyber Pakhtunkhwa, and removed presidential powers to dissolve Parliament unilaterally.",
    "subject": "General Knowledge"
  },
  {
    "id": 235,
    "question": "The Wakhan Corridor, a narrow strip of territory in Afghanistan, separates Pakistan from which Central Asian country?",
    "options": [
      "Uzbekistan",
      "Tajikistan",
      "Turkmenistan",
      "Kyrgyzstan"
    ],
    "correctAnswer": 1,
    "explanation": "The Wakhan Corridor in Badakhshan Province separates Pakistan's Gilgit-Baltistan region from Tajikistan.",
    "subject": "General Knowledge"
  },
  {
    "id": 236,
    "question": "Which mountain pass connects Chitral in Khyber Pakhtunkhwa with Gilgit-Baltistan and is the highest paved international border crossing in the world nearby? (Clarification: Identify the pass connecting Pakistan and China via the Karakoram Highway).",
    "options": [
      "Khyber Pass",
      "Bolan Pass",
      "Khunjerab Pass",
      "Lowari Pass"
    ],
    "correctAnswer": 2,
    "explanation": "Khunjerab Pass (4,693 m) connects Gilgit-Baltistan (Pakistan) with Xinjiang (China) along the Karakoram Highway.",
    "subject": "General Knowledge"
  },
  {
    "id": 237,
    "question": "Under the Indus Waters Treaty of 1960, brokered by the World Bank, exclusive rights to the three Western rivers were allocated to Pakistan. Which are those three rivers?",
    "options": [
      "Ravi, Beas, Sutlej",
      "Indus, Jhelum, Chenab",
      "Indus, Ravi, Chenab",
      "Jhelum, Sutlej, Kabul"
    ],
    "correctAnswer": 1,
    "explanation": "Pakistan received control over the Western rivers (Indus, Jhelum, Chenab), while India received the Eastern rivers (Ravi, Beas, Sutlej).",
    "subject": "General Knowledge"
  },
  {
    "id": 238,
    "question": "Who presented the historic Lahore Resolution on March 23, 1940, at Minto Park (now Iqbal Park), Lahore?",
    "options": [
      "Liaquat Ali Khan",
      "A.K. Fazlul Huq",
      "Chaudhry Khaliquzzaman",
      "Sardar Abdur Rab Nishtar"
    ],
    "correctAnswer": 1,
    "explanation": "Maulvi A.K. Fazlul Huq, the Chief Minister of Bengal (\"Sher-e-Bengal\"), moved the Lahore Resolution on March 23, 1940.",
    "subject": "General Knowledge"
  },
  {
    "id": 239,
    "question": "Which Pakistani legislation serves as the primary legal framework for investigating and prosecuting cybercrimes, electronic forgery, and unauthorized data access?",
    "options": [
      "Telegraph Act 1885",
      "Prevention of Electronic Crimes Act (PECA) 2016",
      "Police Order 2002",
      "Official Secrets Act 1923"
    ],
    "correctAnswer": 1,
    "explanation": "PECA 2016 (alongside subsequent amendments) defines cyber offenses, digital forensic procedures, and penalties in Pakistan.",
    "subject": "General Knowledge"
  },
  {
    "id": 240,
    "question": "What is the total length of the Durand Line, the international border between Pakistan and Afghanistan?",
    "options": [
      "1,610 km",
      "2,640 km (approx. 2,611–2,670 km)",
      "3,323 km",
      "959 km"
    ],
    "correctAnswer": 1,
    "explanation": "Pakistan's longest international border is with Afghanistan at approximately 2,640 km (demarcated in 1893).",
    "subject": "General Knowledge"
  },
  {
    "id": 241,
    "question": "Which barrage on the Indus River is the largest in Pakistan in terms of water discharge capacity and feeds the largest irrigation canal network?",
    "options": [
      "Chashma Barrage",
      "Sukkur Barrage",
      "Guddu Barrage",
      "Taunsa Barrage"
    ],
    "correctAnswer": 1,
    "explanation": "Built in 1932 in Sindh, Sukkur Barrage is the pride of Pakistan's irrigation system, feeding seven major canals.",
    "subject": "General Knowledge"
  },
  {
    "id": 242,
    "question": "In which district of Balochistan is the Reko Diq copper and gold mining project located?",
    "options": [
      "Gwadar",
      "Chagai",
      "Khuzdar",
      "Zhob"
    ],
    "correctAnswer": 1,
    "explanation": "Reko Diq is located in Chagai District, Balochistan, hosting one of the world's largest undeveloped copper-gold deposits.",
    "subject": "General Knowledge"
  },
  {
    "id": 243,
    "question": "Which organization did Pakistan officially join as a full member alongside India at the Astana Summit in June 2017?",
    "options": [
      "ASEAN",
      "Shanghai Cooperation Organisation (SCO)",
      "BRICS",
      "G20"
    ],
    "correctAnswer": 1,
    "explanation": "Pakistan became a full member of the Shanghai Cooperation Organisation (SCO) in June 2017.",
    "subject": "General Knowledge"
  },
  {
    "id": 244,
    "question": "Who was the first woman in Pakistan to be appointed as a Judge of the Supreme Court of Pakistan?",
    "options": [
      "Justice Majida Rizvi",
      "Justice Ayesha A. Malik",
      "Justice Tahira Safdar",
      "Justice Musarrat Hilali"
    ],
    "correctAnswer": 1,
    "explanation": "Justice Ayesha A. Malik took oath as the first female judge of the Supreme Court of Pakistan in January 2022.",
    "subject": "General Knowledge"
  },
  {
    "id": 245,
    "question": "Which article of the 1973 Constitution of Pakistan guarantees the right to a fair trial and due process?",
    "options": [
      "Article 8",
      "Article 10-A",
      "Article 19",
      "Article 25"
    ],
    "correctAnswer": 1,
    "explanation": "Inserted via the 18th Amendment, Article 10-A guarantees every person the right to a fair trial and due process for the determination of civil rights or criminal charges.",
    "subject": "General Knowledge"
  },
  {
    "id": 246,
    "question": "What is the name of Pakistan's first dedicated multi-mission communication satellite launched in May 2024 with Chinese assistance?",
    "options": [
      "Badr-1",
      "PAKSAT-MM1",
      "PRSS-1",
      "iCube-Qamar"
    ],
    "correctAnswer": 1,
    "explanation": "PAKSAT-MM1 (Pakistan Multi-Mission Communication Satellite) was launched on May 30, 2024, to enhance broadband, telecommunications, and e-governance connectivity across Pakistan.",
    "subject": "General Knowledge"
  },
  {
    "id": 247,
    "question": "Which international organization maintains its headquarters in Vienna, Austria, and oversees global nuclear safeguards and peaceful nuclear technology?",
    "options": [
      "NATO",
      "IAEA (International Atomic Energy Agency)",
      "UNESCO",
      "WTO"
    ],
    "correctAnswer": 1,
    "explanation": "The International Atomic Energy Agency (IAEA) is headquartered in Vienna, Austria.",
    "subject": "General Knowledge"
  },
  {
    "id": 248,
    "question": "In Pakistan's administrative structure, the Police Order 2002 replaced which colonial-era policing law?",
    "options": [
      "Indian Penal Code 1860",
      "Police Act of 1861",
      "Code of Criminal Procedure 1898",
      "Evidence Act 1872"
    ],
    "correctAnswer": 1,
    "explanation": "Police Order 2002 replaced the Police Act of 1861 to modernize command accountability, public safety commissions, and investigation separation.",
    "subject": "General Knowledge"
  },
  {
    "id": 249,
    "question": "Which desert spans the southeastern border of Punjab province in Pakistan and adjoins the Thar Desert of Sindh?",
    "options": [
      "Kharan Desert",
      "Thal Desert",
      "Cholistan Desert",
      "Katpana Desert"
    ],
    "correctAnswer": 2,
    "explanation": "The Cholistan Desert (locally known as Rohi) covers Bahawalpur, Bahawalnagar, and Rahim Yar Khan districts in southern Punjab.",
    "subject": "General Knowledge"
  },
  {
    "id": 250,
    "question": "What does the abbreviation CPEC stand for, which includes major fiber-optic connectivity (such as the Cross-Border Optical Fiber Cable between Khunjerab and Rawalpindi) alongside energy and transport infrastructure?",
    "options": [
      "Central Pakistan Energy Corridor",
      "China-Pakistan Economic Corridor",
      "Continental Pacific Economic Cooperation",
      "China-Punjab Engineering Consortium"
    ],
    "correctAnswer": 1,
    "explanation": "The China-Pakistan Economic Corridor (CPEC) includes the Digital Silk Road / Cross-Border Optical Fiber Cable (OFC) project enhancing Pakistan's international telecom backbone.",
    "subject": "General Knowledge"
  },
  {
    "id": 251,
    "question": "According to the Shannon-Hartley theorem, what is the maximum channel capacity C of a noisy communication channel with bandwidth B and signal-to-noise ratio SNR?",
    "options": [
      "C = 2B \\log_2(1 + SNR)",
      "C = B \\log_2(1 + SNR)",
      "C = B \\log_{10}(1 + SNR)",
      "C = \\frac{B}{2} \\log_2(SNR)"
    ],
    "correctAnswer": 1,
    "explanation": "The Shannon-Hartley theorem defines the theoretical upper bound on error-free data rate over an AWGN channel as C = B \\log_2(1 + S/N) bits per second.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 252,
    "question": "In Pulse Code Modulation (PCM), increasing the number of quantization bits per sample by 1 bit improves the Signal-to-Quantization-Noise Ratio (SQNR) by approximately how many decibels?",
    "options": [
      "1.5 dB",
      "3.0 dB",
      "6.02 dB",
      "10.0 dB"
    ],
    "correctAnswer": 2,
    "explanation": "For uniform quantization, SQNR_{dB} approximately 6.02n + 1.76 dB, meaning each additional bit adds roughly 6.02 dB of dynamic range.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 253,
    "question": "Which line coding scheme guarantees a voltage transition in the middle of every bit period, thereby providing self-clocking synchronization and zero DC component?",
    "options": [
      "Unipolar NRZ",
      "Polar NRZ-L",
      "Manchester Encoding",
      "AMI (Alternate Mark Inversion)"
    ],
    "correctAnswer": 2,
    "explanation": "Manchester encoding represents bits using mid-bit transitions (high-to-low or low-to-high), ensuring clock recovery and eliminating DC wander.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 254,
    "question": "In wireless cellular networks, what phenomenon occurs when a mobile receiver picks up multiple copies of the transmitted signal arriving via reflected paths at slightly different times?",
    "options": [
      "Near-Far Effect",
      "Multipath Fading (Inter-Symbol Interference)",
      "Doppler Compression",
      "Thermal Drift"
    ],
    "correctAnswer": 1,
    "explanation": "Reflection, diffraction, and scattering cause delayed signal replicas to interfere constructively or destructively at the receiver antenna.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 255,
    "question": "Which multiple access technology separates users in the same frequency band and time slot by assigning each user a unique orthogonal spreading code?",
    "options": [
      "FDMA",
      "TDMA",
      "CDMA",
      "OFDMA"
    ],
    "correctAnswer": 2,
    "explanation": "Code Division Multiple Access (CDMA) uses orthogonal pseudo-random spreading codes (such as Walsh codes) so multiple transmissions share the exact same spectrum simultaneously.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 256,
    "question": "In optical fiber systems, which type of fiber has a small core diameter (approx. 8–10\\,\\mum) and eliminates modal dispersion for long-haul Safe City backbone links?",
    "options": [
      "Step-Index Multimode Fiber",
      "Graded-Index Multimode Fiber",
      "Single-Mode Fiber (SMF)",
      "Plastic Optical Fiber (POF)"
    ],
    "correctAnswer": 2,
    "explanation": "Single-Mode Fiber allows only one fundamental propagation mode of laser light, eliminating intermodal dispersion over multi-kilometer distances.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 257,
    "question": "What is the administrative distance (AD) of an internal OSPF route on standard enterprise routers (e.g., Cisco IOS)?",
    "options": [
      "90",
      "100",
      "110",
      "120"
    ],
    "correctAnswer": 2,
    "explanation": "Standard Administrative Distances are: Connected (0), Static (1), EIGRP (90), OSPF (110), IS-IS (115), RIP (120).",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 258,
    "question": "Which protocol allows multiple routers on a LAN segment to share a single virtual IP address so that a standby router seamlessly takes over if the active default gateway fails?",
    "options": [
      "LLDP",
      "VRRP / HSRP",
      "CDP",
      "IGMP"
    ],
    "correctAnswer": 1,
    "explanation": "Virtual Router Redundancy Protocol (VRRP) and Hot Standby Router Protocol (HSRP) provide first-hop gateway redundancy via a virtual IP/MAC pair.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 259,
    "question": "In TCP/IP networking, what is the purpose of the TCP URG flag and Urgent Pointer?",
    "options": [
      "To immediately terminate an idle socket",
      "To inform the receiving TCP stack that specific out-of-band data in the stream should be prioritized",
      "To negotiate the Maximum Segment Size (MSS)",
      "To acknowledge receipt of a SYN packet"
    ],
    "correctAnswer": 1,
    "explanation": "When URG=1, the Urgent Pointer indicates the end of urgent data so the receiving application can process it without waiting for buffered normal stream bytes.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 260,
    "question": "Why does IPv6 eliminate header checksum calculation at intermediate routers, unlike IPv4?",
    "options": [
      "IPv6 packets cannot experience bit errors on fiber links",
      "Data-link layers (Ethernet/Wi-Fi) and transport layers (TCP/UDP) already perform checksum validation, reducing router processing latency",
      "IPv6 uses ARP instead of checksums",
      "IPv6 headers are encrypted by default with AES"
    ],
    "correctAnswer": 1,
    "explanation": "Removing the IP-layer header checksum avoids recalculating the checksum at every hop when the Hop Limit (TTL) decrements, accelerating hardware packet forwarding.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 261,
    "question": "Which ICMPv6 mechanism replaces ARP in IPv6 networks to resolve link-layer MAC addresses and detect duplicate addresses?",
    "options": [
      "DHCPv6 Relay",
      "Neighbor Discovery Protocol (NDP)",
      "IGMPv3",
      "RIPng"
    ],
    "correctAnswer": 1,
    "explanation": "NDP uses ICMPv6 Neighbor Solicitation (NS) and Neighbor Advertisement (NA) messages for address resolution, router discovery, and DAD.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 262,
    "question": "In DNS architecture, which resource record type maps an alias domain name to its canonical (true) domain name?",
    "options": [
      "A record",
      "AAAA record",
      "CNAME record",
      "PTR record"
    ],
    "correctAnswer": 2,
    "explanation": "Canonical Name (CNAME) records alias one domain name to another, whereas PTR performs reverse IP-to-hostname lookups.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 263,
    "question": "Which email retrieval protocol synchronizes folders and message states across multiple client devices by keeping emails stored on the server?",
    "options": [
      "POP3",
      "SMTP",
      "IMAP4",
      "MIME"
    ],
    "correctAnswer": 2,
    "explanation": "Internet Message Access Protocol (IMAP4, TCP port 143/993) manages mail directly on the server, unlike POP3 which typically downloads and deletes messages.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 264,
    "question": "In SNMP (Simple Network Management Protocol), what is an asynchronous notification sent by a managed network device (such as a core switch) to the Network Management System (NMS) when an interface goes down?",
    "options": [
      "SNMP GetRequest",
      "SNMP Trap",
      "SNMP SetRequest",
      "MIB Walk"
    ],
    "correctAnswer": 1,
    "explanation": "An SNMP Trap is an unsolicited alert pushed from an agent to the NMS upon critical events without waiting for polling.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 265,
    "question": "In relational database design, Boyce-Codd Normal Form (BCNF) requires that for every non-trivial functional dependency X → Y:",
    "options": [
      "Y must be a prime attribute",
      "X must be a superkey of the relation",
      "X and Y must both be composite keys",
      "No foreign keys exist in the table"
    ],
    "correctAnswer": 1,
    "explanation": "BCNF is stricter than 3NF and demands that the determinant X of every non-trivial functional dependency X → Y be a candidate key or superkey.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 266,
    "question": "Given a relation R(A, B, C, D) with functional dependencies F = \\{A → B, B → C, C → D\\}, what is the candidate key of R?",
    "options": [
      "A",
      "AB",
      "BC",
      "ABCD"
    ],
    "correctAnswer": 0,
    "explanation": "Computing the attribute closure A^+ = \\{A, B, C, D\\} derives all attributes in R, making A the sole minimal candidate key.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 267,
    "question": "Which concurrency control protocol uses two distinct phases—a Growing Phase (acquiring locks) and a Shrinking Phase (releasing locks)—to guarantee conflict serializability?",
    "options": [
      "Timestamp Ordering",
      "Two-Phase Locking (2PL)",
      "Optimistic Concurrency Control",
      "Shadow Paging"
    ],
    "correctAnswer": 1,
    "explanation": "Two-Phase Locking (2PL) ensures conflict serializability by prohibiting a transaction from acquiring any new lock once it has released its first lock.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 268,
    "question": "In RDBMS query optimization, which join algorithm is most efficient when joining two very large unsorted tables on an equality predicate without existing indexes?",
    "options": [
      "Nested Loop Join",
      "Hash Join",
      "Cartesian Cross Join",
      "Index Seek Join"
    ],
    "correctAnswer": 1,
    "explanation": "Hash Join builds an in-memory hash table on the smaller build input and probes it with the larger input in O(M + N) linear time.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 269,
    "question": "What is a \"Covering Index\" in SQL databases?",
    "options": [
      "An index that encrypts all columns in a table",
      "A composite index that includes all columns requested by a query, allowing the engine to satisfy the query purely from the index without reading table data pages",
      "A primary key automatically clustered on disk",
      "A full-text search index on BLOB columns"
    ],
    "correctAnswer": 1,
    "explanation": "A covering index eliminates expensive table lookups (bookmark/key lookups) because every column in SELECT, WHERE, and ORDER BY resides in the index leaf nodes.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 270,
    "question": "In Operating Systems, what are the four Coffman conditions that must hold simultaneously for a deadlock to occur?",
    "options": [
      "Mutual Exclusion, Hold and Wait, No Preemption, Circular Wait",
      "Starvation, Paging, Preemption, Context Switching",
      "Mutual Exclusion, Thrashing, Round Robin, Aging",
      "Semaphore Lock, Spinlock, Interrupt, Deadlock"
    ],
    "correctAnswer": 0,
    "explanation": "Breaking any one of the four Coffman conditions (Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait) prevents deadlocks.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 271,
    "question": "Which page replacement algorithm suffers from Belady's Anomaly, where increasing the number of physical page frames can paradoxically increase the number of page faults?",
    "options": [
      "Least Recently Used (LRU)",
      "Optimal (OPT)",
      "First-In, First-Out (FIFO)",
      "Clock (Second-Chance)"
    ],
    "correctAnswer": 2,
    "explanation": "FIFO is not a stack algorithm, so allocating more frames can alter eviction order unfavorably and cause higher page faults on certain reference strings.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 272,
    "question": "In Unix/Linux process management, what does the fork() system call return to the child process upon successful creation?",
    "options": [
      "The child's own Process ID (PID)",
      "0",
      "-1",
      "The parent's Process ID (PPID)"
    ],
    "correctAnswer": 1,
    "explanation": "fork() returns 0 to the newly created child process, the child's positive PID to the parent process, and -1 on failure.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 273,
    "question": "What is the primary difference between a Process and a Thread within the same application?",
    "options": [
      "Threads have separate virtual address spaces, whereas processes share heap memory",
      "Threads within the same process share code, data, heap, and open files, while maintaining independent stacks, registers, and program counters",
      "Processes can run on multi-core CPUs, whereas threads cannot",
      "Context switching between processes is faster than between threads"
    ],
    "correctAnswer": 1,
    "explanation": "Threads are lightweight execution units sharing the parent process's address space and OS resources while keeping private execution state (PC, registers, stack).",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 274,
    "question": "Which synchronization primitive uses an integer counter and two atomic operations (wait()/P and signal()/V) to coordinate access to a pool of N identical resources?",
    "options": [
      "Binary Mutex",
      "Counting Semaphore",
      "Condition Variable",
      "Read-Write Spinlock"
    ],
    "correctAnswer": 1,
    "explanation": "A counting semaphore initialized to N allows up to N threads concurrent access before blocking subsequent callers.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 275,
    "question": "What is the time complexity of building a binary heap from an unsorted array of n elements using the bottom-up Floyd's heapify algorithm?",
    "options": [
      "O(n \\log n)",
      "O(n)",
      "O(\\log n)",
      "O(n^2)"
    ],
    "correctAnswer": 1,
    "explanation": "Although inserting n elements sequentially takes O(n \\log n), bottom-up heap construction sums heights across levels to converge to strict O(n) linear time.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 276,
    "question": "Which sorting algorithm is stable, guarantees O(n \\log n) worst-case time complexity, and requires O(n) auxiliary space?",
    "options": [
      "HeapSort",
      "QuickSort",
      "MergeSort",
      "Selection Sort"
    ],
    "correctAnswer": 2,
    "explanation": "MergeSort recursively divides arrays and merges sorted halves stably in guaranteed O(n \\log n) time using O(n) extra memory.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 277,
    "question": "In graph theory, which algorithm finds a Minimum Spanning Tree (MST) by sorting all edges by weight and greedily adding the lightest edge that does not form a cycle (using Disjoint Set Union)?",
    "options": [
      "Prim's Algorithm",
      "Kruskal's Algorithm",
      "Bellman-Ford Algorithm",
      "Floyd-Warshall Algorithm"
    ],
    "correctAnswer": 1,
    "explanation": "Kruskal's algorithm sorts edges globally and uses Union-Find (Disjoint Set Union) to build the MST in O(E \\log E) time.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 278,
    "question": "Which shortest-path algorithm can detect negative-weight cycles in a directed graph?",
    "options": [
      "Dijkstra's Algorithm",
      "Bellman-Ford Algorithm",
      "Breadth-First Search",
      "A^* Search"
    ],
    "correctAnswer": 1,
    "explanation": "Bellman-Ford relaxes all edges V - 1 times; if any edge can still be relaxed on the V-th pass, a negative-weight cycle exists.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 279,
    "question": "What is the maximum number of nodes in a complete binary tree of height h (where root height is 0)?",
    "options": [
      "2^h - 1",
      "2^{h+1} - 1",
      "2^h",
      "2h + 1"
    ],
    "correctAnswer": 1,
    "explanation": "Summing nodes at each level from 0 to h: \\sum_{i=0}^{h} 2^i = 2^{h+1} - 1.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 280,
    "question": "In Object-Oriented Programming, what is Polymorphism achieved through method overriding at runtime called?",
    "options": [
      "Compile-time (Static) Polymorphism",
      "Dynamic Method Dispatch (Runtime Polymorphism)",
      "Operator Overloading",
      "Template Instantiation"
    ],
    "correctAnswer": 1,
    "explanation": "Dynamic dispatch resolves overridden virtual method calls at runtime based on the actual object type via the vtable.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 281,
    "question": "Which SOLID principle advises splitting large, monolithic interfaces into smaller, client-specific interfaces so classes are not forced to implement unused methods?",
    "options": [
      "Open/Closed Principle",
      "Interface Segregation Principle (ISP)",
      "Dependency Inversion Principle",
      "Single Responsibility Principle"
    ],
    "correctAnswer": 1,
    "explanation": "ISP prevents \"fat interfaces\" by decomposing capabilities into cohesive, role-specific interfaces.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 282,
    "question": "Which behavioral design pattern defines a one-to-many dependency so that when one object changes state, all its dependents are notified and updated automatically?",
    "options": [
      "Singleton",
      "Observer",
      "Decorator",
      "Strategy"
    ],
    "correctAnswer": 1,
    "explanation": "The Observer (Publish-Subscribe) pattern notifies subscribed listeners automatically whenever the subject's state mutates.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 283,
    "question": "In Software Engineering, what does Cyclomatic Complexity V(G) measure?",
    "options": [
      "Total lines of comments in a source file",
      "The number of linearly independent execution paths through a program's control flow graph",
      "Memory leaks per thousand lines of code",
      "Database table normalization depth"
    ],
    "correctAnswer": 1,
    "explanation": "McCabe's Cyclomatic Complexity (V(G) = E - N + 2P) quantifies branching logic and determines the minimum number of test cases required for branch coverage.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 284,
    "question": "Which software maintenance category involves modifying software after delivery to adapt it to a changed environment (such as upgrading OS or database drivers)?",
    "options": [
      "Corrective Maintenance",
      "Adaptive Maintenance",
      "Perfective Maintenance",
      "Preventive Maintenance"
    ],
    "correctAnswer": 1,
    "explanation": "Corrective fixes bugs; Adaptive adjusts to environmental/platform changes; Perfective adds new features/enhancements; Preventive improves future maintainability.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 285,
    "question": "In DevOps and CI/CD pipelines, what is a Blue-Green Deployment?",
    "options": [
      "Deploying code only on weekends",
      "Maintaining two identical production environments where traffic is switched instantaneously from the active (Blue) environment to the newly updated (Green) environment",
      "Running unit tests on developer laptops",
      "Encrypting Docker images with RSA keys"
    ],
    "correctAnswer": 1,
    "explanation": "Blue-Green deployment achieves near-zero downtime releases and instantaneous rollback capability by shifting router/load-balancer traffic between two parallel environments.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 286,
    "question": "Which cryptographic protocol establishes a shared secret key securely over an insecure public channel using modular exponentiation, without transmitting the secret itself?",
    "options": [
      "SHA-256",
      "Diffie-Hellman Key Exchange",
      "MD5",
      "Base64"
    ],
    "correctAnswer": 1,
    "explanation": "Diffie-Hellman relies on the computational hardness of the Discrete Logarithm Problem to derive a shared session key over an untrusted network.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 287,
    "question": "In TLS 1.3, what security property ensures that even if a server's long-term private key is compromised in the future, past recorded encrypted sessions cannot be decrypted?",
    "options": [
      "Non-repudiation",
      "Perfect Forward Secrecy (PFS)",
      "Salted Hashing",
      "Steganography"
    ],
    "correctAnswer": 1,
    "explanation": "TLS 1.3 mandates ephemeral Diffie-Hellman (ECDHE) key exchanges so every session generates unique, temporary session keys discarded after the session ends.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 288,
    "question": "Which type of SQL Injection occurs when the application does not return database errors or query output directly on the web page, forcing the attacker to infer data via true/false responses or time delays?",
    "options": [
      "In-band Error-based SQLi",
      "Blind SQL Injection (Boolean-based / Time-based)",
      "Union-based SQLi",
      "DOM-based XSS"
    ],
    "correctAnswer": 1,
    "explanation": "Blind SQLi extracts information bit-by-bit by observing subtle HTTP behavioral changes or SLEEP() response delays.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 289,
    "question": "What is the primary defense against Cross-Site Request Forgery (CSRF) attacks in web applications?",
    "options": [
      "Disabling CSS stylesheets",
      "Validating unique, unpredictable anti-CSRF synchronizer tokens and setting SameSite cookie attributes",
      "Compressing HTML responses with Gzip",
      "Using HTTP instead of HTTPS"
    ],
    "correctAnswer": 1,
    "explanation": "Anti-CSRF tokens verify that state-changing requests originate from the authenticated user's own session rather than a malicious third-party site.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 290,
    "question": "In Computer Architecture, what is the purpose of DMA (Direct Memory Access)?",
    "options": [
      "Allowing the CPU to execute floating-point math faster",
      "Allowing high-speed I/O peripherals to transfer data blocks directly to/from main memory without continuous CPU intervention",
      "Converting virtual addresses to cache tags",
      "Increasing L1 cache associativity"
    ],
    "correctAnswer": 1,
    "explanation": "The DMA controller takes over the system bus to move bulk I/O data directly into RAM, interrupting the CPU only upon transfer completion.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 291,
    "question": "How many bits are required to represent any decimal number up to 999 in pure unsigned binary?",
    "options": [
      "8 bits",
      "9 bits",
      "10 bits",
      "12 bits"
    ],
    "correctAnswer": 2,
    "explanation": "2^9 = 512 (max 511), whereas 2^{10} = 1024 (max 1023), so 10 bits are required.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 292,
    "question": "What is the 2's complement 8-bit binary representation of the decimal number -18?",
    "options": [
      "10010010",
      "11101110",
      "11101101",
      "00010010"
    ],
    "correctAnswer": 1,
    "explanation": "+18 = 00010010_2. Invert bits: 11101101. Add 1: 11101110.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 293,
    "question": "Which sequential logic circuit acts as a 1-bit memory element that changes state only on the rising or falling edge of a clock signal?",
    "options": [
      "Multiplexer",
      "Decoder",
      "Edge-Triggered Flip-Flop",
      "Half Adder"
    ],
    "correctAnswer": 2,
    "explanation": "Unlike level-sensitive latches, edge-triggered flip-flops sample inputs strictly at clock transitions, enabling synchronous digital circuits.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 294,
    "question": "In Linux systems, which command displays real-time dynamic statistics on running processes, CPU load, and memory consumption?",
    "options": [
      "ls -la",
      "top / htop",
      "grep",
      "touch"
    ],
    "correctAnswer": 1,
    "explanation": "top and htop provide an interactive real-time view of system resource utilization and active processes.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 295,
    "question": "Which Linux directory conventionally contains variable runtime files such as system logs (/var/log), mail spools, and print queues?",
    "options": [
      "/etc",
      "/bin",
      "/var",
      "/dev"
    ],
    "correctAnswer": 2,
    "explanation": "/var holds variable data that changes continuously during system operation, including /var/log security and syslog files.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 296,
    "question": "In RESTful API design, which status code indicates that a new resource was successfully created as a result of a POST request?",
    "options": [
      "200 OK",
      "201 Created",
      "204 No Content",
      "304 Not Modified"
    ],
    "correctAnswer": 1,
    "explanation": "201 Created confirms successful resource creation and typically includes a Location header pointing to the new URI.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 297,
    "question": "What is gRPC, and what serialization format does it use by default for high-performance microservices communication?",
    "options": [
      "A legacy SOAP protocol using XML",
      "Google's high-performance RPC framework over HTTP/2 using Protocol Buffers (Protobuf) binary serialization",
      "A JavaScript browser DOM API using JSON",
      "A wireless sensor routing protocol"
    ],
    "correctAnswer": 1,
    "explanation": "gRPC runs over HTTP/2 and uses compact binary Protocol Buffers, offering low-latency, strongly typed inter-service communication.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 298,
    "question": "In Kubernetes orchestration, what is the smallest deployable unit of computing that encapsulates one or more tightly coupled containers sharing network and storage namespaces?",
    "options": [
      "Node",
      "Pod",
      "Cluster",
      "Ingress"
    ],
    "correctAnswer": 1,
    "explanation": "A Kubernetes Pod wraps one or more containers sharing the same IP address, localhost interface, and mounted volumes.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 299,
    "question": "In telecommunications, what is the function of a Duplexer in a two-way police radio transceiver or cellular base station?",
    "options": [
      "To double the battery voltage",
      "To allow a single antenna to be shared simultaneously for both transmitting and receiving without the transmitter damaging the sensitive receiver",
      "To convert digital voice into Morse code",
      "To encrypt SMS messages"
    ],
    "correctAnswer": 1,
    "explanation": "A duplexer isolates the high-power transmitter path from the low-noise receiver front-end on a shared antenna using frequency-selective filters.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 300,
    "question": "What does DTMF stand for in telephony signaling?",
    "options": [
      "Digital Trunk Modulation Frequency",
      "Dual-Tone Multi-Frequency",
      "Dynamic Time Multiplexing Frame",
      "Direct Transmission Mobile Format"
    ],
    "correctAnswer": 1,
    "explanation": "DTMF generates a pair of simultaneous voice-band sine waves (one high-group, one low-group frequency) whenever a telephone keypad digit is pressed.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 301,
    "question": "In satellite communications, at what approximate altitude above the Earth's equator do Geostationary (GEO) satellites orbit?",
    "options": [
      "500 km",
      "2,000 km",
      "35,786 km",
      "100,000 km"
    ],
    "correctAnswer": 2,
    "explanation": "At 35,786 km above the equator, a satellite's orbital period matches Earth's sidereal rotation (23h  56m  4s), appearing stationary relative to ground antennas.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 302,
    "question": "Which spread-spectrum technique rapidly switches a carrier across many frequency channels using a pseudo-random sequence known to both transmitter and receiver?",
    "options": [
      "DSSS (Direct-Sequence Spread Spectrum)",
      "FHSS (Frequency-Hopping Spread Spectrum)",
      "OFDM",
      "ASK"
    ],
    "correctAnswer": 1,
    "explanation": "FHSS (used in Bluetooth and tactical military/police radios) hops across narrowband channels rapidly to resist narrowband interference and jamming.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 303,
    "question": "In Ethernet LANs, what mechanism is used by CSMA/CD after a collision is detected to schedule retransmission delays?",
    "options": [
      "Round-Robin Polling",
      "Binary Exponential Backoff Algorithm",
      "Token Passing",
      "Sliding Window Flow Control"
    ],
    "correctAnswer": 1,
    "explanation": "After c collisions (up to 10), a station waits a random integer number of slot times chosen uniformly from [0, 2^c - 1].",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 304,
    "question": "What is the subnet mask in dotted-decimal notation corresponding to a /22 CIDR prefix?",
    "options": [
      "255.255.248.0",
      "255.255.252.0",
      "255.255.254.0",
      "255.255.240.0"
    ],
    "correctAnswer": 1,
    "explanation": "/22 has 22 ones: 11111111.11111111.11111100.00000000 → 255.255.252.0 (128+64+32+16+8+4 = 252).",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 305,
    "question": "Which protocol operates at TCP port 22 to provide encrypted remote terminal login and secure file transfers (SCP/SFTP)?",
    "options": [
      "Telnet",
      "SSH (Secure Shell)",
      "FTP",
      "RDP"
    ],
    "correctAnswer": 1,
    "explanation": "SSH (port 22) replaces insecure plaintext Telnet (port 23) with cryptographically authenticated and encrypted sessions.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 306,
    "question": "In network security, what is Port Knocking?",
    "options": [
      "Flooding all 65,535 TCP ports with SYN packets",
      "A stealth authentication method that opens a firewall port only after a client sends connection attempts to a secret sequence of closed ports",
      "Scanning a subnet with Nmap",
      "Disabling ICMP ping replies"
    ],
    "correctAnswer": 1,
    "explanation": "Port knocking keeps administrative services (like SSH) invisible to port scanners until the pre-shared sequence of packets triggers a dynamic firewall rule.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 307,
    "question": "What is the purpose of RAID 5 in enterprise storage servers?",
    "options": [
      "Pure striping with zero fault tolerance",
      "Full disk mirroring across two drives",
      "Block-level striping with distributed parity across at least 3 disks, surviving a single drive failure",
      "Dual distributed parity surviving two simultaneous drive failures"
    ],
    "correctAnswer": 2,
    "explanation": "RAID 5 distributes parity blocks across all member disks (minimum 3), balancing storage efficiency (N-1)/N with single-disk fault tolerance (RAID 6 handles two failures).",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 308,
    "question": "In SQL, what does a LEFT OUTER JOIN return when a row in the left table has no matching row in the right table?",
    "options": [
      "It omits the left table row from the output",
      "It includes the left table row and fills all columns from the right table with NULL",
      "It raises a foreign key constraint error",
      "It duplicates the previous matched row"
    ],
    "correctAnswer": 1,
    "explanation": "LEFT JOIN preserves all rows from the left relation, padding unmatched right-side attributes with NULL.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 309,
    "question": "Which SQL window function assigns a unique sequential integer to rows within a partition without gaps, even when two rows have identical ORDER BY values?",
    "options": [
      "RANK()",
      "DENSE_RANK()",
      "ROW_NUMBER()",
      "NTILE()"
    ],
    "correctAnswer": 2,
    "explanation": "ROW_NUMBER() numbers rows strictly 1, 2, 3, 4... regardless of ties, whereas RANK() leaves gaps (1, 1, 3) and DENSE_RANK() does not leave gaps (1, 1, 2).",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 310,
    "question": "In Database Management Systems, what is a Materialized View?",
    "options": [
      "A virtual table whose SQL query executes dynamically every time it is referenced",
      "A database object that physically stores the precomputed query result set on disk and refreshes it periodically",
      "An encrypted database backup file",
      "A graphical ER schema diagram"
    ],
    "correctAnswer": 1,
    "explanation": "Unlike standard views, materialized views persist query results physically to accelerate complex analytical aggregations at the cost of storage and refresh overhead.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 311,
    "question": "Which sorting or searching paradigm solves complex problems by breaking them into overlapping subproblems and storing subproblem results in a table to avoid redundant recomputation?",
    "options": [
      "Divide and Conquer",
      "Dynamic Programming (Memoization / Tabulation)",
      "Greedy Method",
      "Backtracking"
    ],
    "correctAnswer": 1,
    "explanation": "Dynamic Programming exploits optimal substructure and overlapping subproblems via top-down memoization or bottom-up tabulation.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 312,
    "question": "What is the worst-case time complexity of inserting an element into a Red-Black Tree with n nodes?",
    "options": [
      "O(1)",
      "O(\\log n)",
      "O(n)",
      "O(n \\log n)"
    ],
    "correctAnswer": 1,
    "explanation": "Red-Black Trees maintain a height bounded by 2 \\log_2(n+1), ensuring O(\\log n) search, insertion, and deletion.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 313,
    "question": "In compiler design, which phase checks whether the token stream conforms to the context-free grammar rules of the programming language and builds a parse tree / AST?",
    "options": [
      "Lexical Analysis (Scanner)",
      "Syntax Analysis (Parser)",
      "Semantic Analysis",
      "Code Optimization"
    ],
    "correctAnswer": 1,
    "explanation": "The Syntax Analyzer (Parser) verifies grammatical structure and generates an Abstract Syntax Tree (AST).",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 314,
    "question": "Which UML relationship represents a strong \"whole-part\" ownership where the child object cannot exist independently of the parent object (e.g., a Room inside a Building)?",
    "options": [
      "Association",
      "Aggregation (hollow diamond)",
      "Composition (filled diamond)",
      "Dependency (dashed arrow)"
    ],
    "correctAnswer": 2,
    "explanation": "Composition (filled diamond) enforces lifecycle dependency: destroying the container destroys its composed parts.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 315,
    "question": "In Agile estimation, what unit is commonly used by Scrum teams to estimate the relative effort, complexity, and uncertainty of user stories rather than exact hours?",
    "options": [
      "Function Points",
      "Story Points (often using Fibonacci sequence)",
      "Lines of Code (LOC)",
      "Gantt Milestones"
    ],
    "correctAnswer": 1,
    "explanation": "Story points measure relative complexity and effort, frequently using modified Fibonacci numbers (1, 2, 3, 5, 8, 13).",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 316,
    "question": "Which network protocol is used by routers to dynamically join or leave IP multicast groups on a local subnet (for example, streaming live Safe City CCTV feeds to multiple operator consoles)?",
    "options": [
      "ICMP",
      "IGMP (Internet Group Management Protocol)",
      "BGP",
      "RADIUS"
    ],
    "correctAnswer": 1,
    "explanation": "IGMP manages IPv4 multicast group memberships between hosts and adjacent multicast routers.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 317,
    "question": "In Wi-Fi networks (IEEE 802.11), what problem does the RTS/CTS (Request to Send / Clear to Send) handshake solve?",
    "options": [
      "IP address exhaustion",
      "The Hidden Node Problem in wireless CSMA/CA",
      "Weak password encryption",
      "Slow DNS resolution"
    ],
    "correctAnswer": 1,
    "explanation": "RTS/CTS reserves the wireless medium and updates the Network Allocation Vector (NAV) of nearby stations that cannot hear the transmitting node directly.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 318,
    "question": "What does RADIUS stand for in enterprise network authentication, and what three AAA functions does it provide?",
    "options": [
      "Remote Authentication Dial-In User Service; Authentication, Authorization, and Accounting",
      "Rapid Access Data Interface System; Availability, Auditing, and Archiving",
      "Routing And Dynamic IP User Standard; Addressing, Allocation, and Access",
      "Regional Automated Dispatch Unified System; Alerting, Analysis, and Action"
    ],
    "correctAnswer": 0,
    "explanation": "RADIUS centralizes AAA (Authentication, Authorization, and Accounting) for network access servers, VPNs, and 802.1X wireless switches.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 319,
    "question": "Which type of firewall tracks the state of active network connections (such as TCP handshakes) and dynamically permits return traffic belonging to established sessions?",
    "options": [
      "Stateless Packet Filter",
      "Stateful Inspection Firewall",
      "Air-Gap Proxy",
      "Layer 1 Repeater"
    ],
    "correctAnswer": 1,
    "explanation": "Stateful firewalls maintain a state table of active sessions, filtering packets based on connection context rather than isolated static rules.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 320,
    "question": "In IPsec VPNs, which protocol provides both data origin authentication/integrity AND payload confidentiality (encryption)?",
    "options": [
      "AH (Authentication Header)",
      "ESP (Encapsulating Security Payload)",
      "GRE (Generic Routing Encapsulation)",
      "L2TP"
    ],
    "correctAnswer": 1,
    "explanation": "AH provides authentication and integrity only (no encryption), whereas ESP provides confidentiality (encryption) plus optional authentication and anti-replay protection.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 321,
    "question": "In computer memory hierarchy, which type of RAM is built using six-transistor flip-flop cells, does not require periodic refreshing, and is used for CPU L1/L2/L3 caches?",
    "options": [
      "DRAM",
      "SRAM",
      "SDRAM",
      "VRAM"
    ],
    "correctAnswer": 1,
    "explanation": "Static RAM (SRAM) retains data as long as power is applied without refresh cycles, offering ultra-low latency for on-die CPU caches.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 322,
    "question": "What is Endianness in computer architecture?",
    "options": [
      "The maximum clock frequency of a processor",
      "The byte ordering (Big-Endian vs. Little-Endian) in which multi-byte data words are stored in memory",
      "The termination resistor on a SCSI bus",
      "The end-of-file marker in ASCII"
    ],
    "correctAnswer": 1,
    "explanation": "Big-Endian stores the most significant byte at the lowest memory address (used in network byte order), while Little-Endian stores the least significant byte first (x86/ARM).",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 323,
    "question": "In Python programming, which built-in collection type is immutable, ordered, and hashable (allowing it to serve as a dictionary key)?",
    "options": [
      "list",
      "dict",
      "tuple",
      "set"
    ],
    "correctAnswer": 2,
    "explanation": "Tuples are immutable sequences; if all elements inside a tuple are immutable, the tuple is hashable and valid as a dict key.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 324,
    "question": "What is the output of the Python expression [x2 for x in range(5) if x % 2 == 1]?",
    "options": [
      "[0, 4, 16]",
      "[1, 9]",
      "[1, 9, 25]",
      "[1, 4, 9, 16]"
    ],
    "correctAnswer": 1,
    "explanation": "range(5) produces 0, 1, 2, 3, 4. Odd values (x % 2 == 1) are 1 and 3, whose squares are [1, 9].",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 325,
    "question": "In Web Development, what is CORS (Cross-Origin Resource Sharing)?",
    "options": [
      "A CSS grid layout specification",
      "An HTTP-header-based browser security mechanism that controls how web pages from one origin can access resources hosted on a different origin",
      "A database replication strategy",
      "A server-side caching proxy"
    ],
    "correctAnswer": 1,
    "explanation": "CORS relaxes the browser's Same-Origin Policy safely via headers like Access-Control-Allow-Origin.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 326,
    "question": "Which fiber-optic connector type features a compact push-pull latching mechanism with a 1.25 mm ferrule and is the modern standard for SFP/SFP+ transceivers?",
    "options": [
      "ST (Straight Tip)",
      "LC (Lucent Connector)",
      "BNC",
      "RJ-11"
    ],
    "correctAnswer": 1,
    "explanation": "The LC connector's small form-factor (1.25 mm ferrule) allows high port density on modern SFP/SFP+ switches and routers.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 327,
    "question": "In cellular mobile networks, what is a Handover (Handoff)?",
    "options": [
      "Disconnecting a call due to low balance",
      "Transferring an ongoing voice or data session seamlessly from one cell tower (base station) to an adjacent cell as the user moves",
      "Upgrading a prepaid SIM to postpaid",
      "Replacing a faulty fiber patch cord"
    ],
    "correctAnswer": 1,
    "explanation": "Handover maintains call/session continuity across cell boundaries without user interruption.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 328,
    "question": "Which database indexing structure is optimized for write-heavy workloads (such as high-speed sensor/log ingestion) by buffering writes in an in-memory memtable and flushing immutable sorted files to disk?",
    "options": [
      "B-Tree",
      "LSM-Tree (Log-Structured Merge-Tree)",
      "Bitmap Index",
      "Hash Bucket"
    ],
    "correctAnswer": 1,
    "explanation": "LSM-Trees (used in RocksDB, Cassandra, and InfluxDB) convert random writes into sequential append-only SSTable flushes, maximizing write throughput.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 329,
    "question": "In Software Engineering, what does MTTR stand for in system reliability and SLA metrics?",
    "options": [
      "Maximum Transmission Transfer Rate",
      "Mean Time To Repair / Recovery",
      "Multi-Threaded Task Router",
      "Minimum Threshold Trigger Response"
    ],
    "correctAnswer": 1,
    "explanation": "MTTR measures the average time required to diagnose, repair, and restore a failed component or service back to normal operation.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 330,
    "question": "Which cryptographic hash algorithm produces a 256-bit digest and is part of the SHA-2 family?",
    "options": [
      "MD5",
      "SHA-1",
      "SHA-256",
      "CRC32"
    ],
    "correctAnswer": 2,
    "explanation": "SHA-256 generates a 256-bit (32-byte / 64-hex-character) cryptographic digest resistant to collision attacks.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 331,
    "question": "In Linux networking, which modern command-line tool replaces deprecated ifconfig and route for viewing and configuring network interfaces and routing tables?",
    "options": [
      "ip (from iproute2, e.g., ip addr, ip route)",
      "chmod",
      "fdisk",
      "systemctl"
    ],
    "correctAnswer": 0,
    "explanation": "The ip utility from the iproute2 suite is the modern standard for managing Linux interfaces, IP addresses, ARP neighbors, and policy routing.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 332,
    "question": "What is Zero Trust Architecture (ZTA) in enterprise cybersecurity?",
    "options": [
      "Disabling all firewalls inside the corporate LAN",
      "A security model based on \"never trust, always verify,\" requiring strict identity verification and least-privilege access for every user and device regardless of network location",
      "Trusting all traffic originating from internal RFC 1918 IP addresses",
      "Relying solely on perimeter antivirus software"
    ],
    "correctAnswer": 1,
    "explanation": "Zero Trust eliminates implicit trust based on physical or network perimeter location, enforcing continuous authentication, micro-segmentation, and least privilege.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 333,
    "question": "In telecommunications, what is Jitter?",
    "options": [
      "Total propagation delay from sender to receiver",
      "Variation in packet arrival times (latency variance) across a network, which degrades real-time VoIP and video quality",
      "Maximum channel bandwidth in Hertz",
      "Signal amplification in repeaters"
    ],
    "correctAnswer": 1,
    "explanation": "Jitter is the fluctuation in end-to-end packet latency; VoIP systems use jitter buffers to smooth out uneven packet arrival.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 334,
    "question": "Which bitwise operator in C/C++/Java/Python returns 1 in each bit position where the corresponding bits of either operand are 1, but not both?",
    "options": [
      "Bitwise AND (&)",
      "Bitwise OR (|)",
      "Bitwise XOR (^)",
      "Bitwise NOT (~)"
    ],
    "correctAnswer": 2,
    "explanation": "Exclusive OR (^) evaluates to 1 only when the two input bits differ.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 335,
    "question": "In Microsoft Word, which feature allows two or more reviewers to suggest edits and insert margin annotations without permanently altering the original text until accepted or rejected?",
    "options": [
      "SmartArt",
      "Track Changes",
      "Quick Parts",
      "Thesaurus"
    ],
    "correctAnswer": 1,
    "explanation": "Track Changes (Ctrl + Shift + E) records insertions, deletions, and formatting revisions for collaborative review.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 336,
    "question": "In MS Word, what is the difference between a Footnote and an Endnote?",
    "options": [
      "Footnotes appear at the bottom of the current page; Endnotes appear at the end of the document or section",
      "Footnotes are numbered with letters; Endnotes are numbered with symbols",
      "Footnotes cannot contain citations; Endnotes can",
      "Footnotes appear in headers; Endnotes appear in footers"
    ],
    "correctAnswer": 0,
    "explanation": "Footnotes provide reference notes at the foot of the page where cited, whereas Endnotes group notes together at the end of the section or entire document.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 337,
    "question": "Which MS Word keyboard shortcut applies Double Underline to selected text?",
    "options": [
      "Ctrl + U",
      "Ctrl + Shift + D",
      "Ctrl + Alt + U",
      "Shift + F3"
    ],
    "correctAnswer": 1,
    "explanation": "Ctrl + Shift + D applies double underlining, while Ctrl + Shift + W underlines words only (skipping spaces).",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 338,
    "question": "In MS Word, pressing Shift + F3 repeatedly on selected English text cycles through which formatting states?",
    "options": [
      "Bold, Italic, Underline",
      "lowercase, UPPERCASE, and Capitalize Each Word (Title/Sentence Case)",
      "Left, Center, Right alignment",
      "Single, 1.5, Double line spacing"
    ],
    "correctAnswer": 1,
    "explanation": "Shift + F3 toggles case transformations on selected text.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 339,
    "question": "In MS Word, what does a Drop Cap do?",
    "options": [
      "Reduces all capital letters to small caps",
      "Creates a large decorative capital letter at the beginning of a paragraph that drops down two or more lines of text",
      "Removes capitalization from headings",
      "Converts text into a watermark"
    ],
    "correctAnswer": 1,
    "explanation": "Drop Caps are typographic ornaments placed at the start of an opening paragraph.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 340,
    "question": "In MS Word, which ribbon tab contains the commands to insert a Table of Contents, Citations & Bibliography, and Index?",
    "options": [
      "Insert",
      "Layout",
      "References",
      "Review"
    ],
    "correctAnswer": 2,
    "explanation": "The References tab houses Table of Contents, Footnotes, Citations, Captions, and Index tools.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 341,
    "question": "What is a Macro in Microsoft Office applications?",
    "options": [
      "A high-resolution image filter",
      "A recorded or VBA-scripted sequence of commands and keystrokes used to automate repetitive tasks",
      "A cloud storage backup folder",
      "A special font family for mathematical symbols"
    ],
    "correctAnswer": 1,
    "explanation": "Macros automate repetitive formatting, data cleaning, or reporting workflows using Visual Basic for Applications (VBA).",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 342,
    "question": "In MS Word, pressing Ctrl + 1, Ctrl + 2, and Ctrl + 5 controls which paragraph property?",
    "options": [
      "Heading levels 1, 2, and 5",
      "Line spacing (Single, Double, and 1.5 lines respectively)",
      "Font sizes 10, 20, and 50",
      "Number of columns"
    ],
    "correctAnswer": 1,
    "explanation": "Ctrl + 1 sets single spacing, Ctrl + 2 sets double spacing, and Ctrl + 5 sets 1.5-line spacing.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 343,
    "question": "In Microsoft Excel, what will the formula =IFERROR(100/0, \"Invalid\") return?",
    "options": [
      "#DIV/0!",
      "0",
      "Invalid",
      "#VALUE!"
    ],
    "correctAnswer": 2,
    "explanation": "IFERROR(value, value_if_error) traps formula errors like #DIV/0! or #N/A and returns the specified fallback value (\"Invalid\").",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 344,
    "question": "In MS Excel, what does the VLOOKUP function's fourth argument (range_lookup) set to FALSE (or 0) enforce?",
    "options": [
      "Approximate match on a sorted column",
      "Exact match lookup",
      "Case-sensitive matching",
      "Right-to-left column lookup"
    ],
    "correctAnswer": 1,
    "explanation": "Setting range_lookup to FALSE forces VLOOKUP to search for an exact match and return #N/A if not found.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 345,
    "question": "Which modern Excel lookup function overcomes VLOOKUP's limitation of only searching to the right of the lookup column and natively supports exact match by default?",
    "options": [
      "HLOOKUP",
      "XLOOKUP",
      "DGET",
      "OFFSET"
    ],
    "correctAnswer": 1,
    "explanation": "XLOOKUP searches any column/row in any direction, defaults to an exact match, and includes a built-in [if_not_found] parameter.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 346,
    "question": "In MS Excel, what does the Freeze Panes feature do?",
    "options": [
      "Locks cells with a password so nobody can edit them",
      "Keeps specific top rows and/or leftmost columns visible while scrolling through the rest of a large worksheet",
      "Converts formulas into static numbers",
      "Hides gridlines permanently"
    ],
    "correctAnswer": 1,
    "explanation": "Freeze Panes pins header rows or identifier columns on screen during vertical or horizontal scrolling.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 347,
    "question": "In MS Excel, what error code is displayed when a numeric column is too narrow to display the entire formatted number or date?",
    "options": [
      "#NUM!",
      "#####",
      "#REF!",
      "#NAME?"
    ],
    "correctAnswer": 1,
    "explanation": "##### (railroad tracks) indicates insufficient column width for numeric/date formatting or a negative date/time value.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 348,
    "question": "What is the output of the Excel formula =PROPER(\"punjab safe cities authority\")?",
    "options": [
      "PUNJAB SAFE CITIES AUTHORITY",
      "Punjab Safe Cities Authority",
      "punjab safe cities authority",
      "Punjab safe cities authority"
    ],
    "correctAnswer": 1,
    "explanation": "PROPER capitalizes the first letter of every word in a text string and converts all other letters to lowercase.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 349,
    "question": "In MS Excel, which tool restricts the type of data or values that users can enter into a cell (such as creating a dropdown list of valid district names)?",
    "options": [
      "Conditional Formatting",
      "Data Validation",
      "Consolidate",
      "Text to Columns"
    ],
    "correctAnswer": 1,
    "explanation": "Data Validation enforces input rules (lists, whole numbers, date ranges) and displays custom error alerts on invalid entries.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 350,
    "question": "In MS Excel, what does Ctrl + ~ (or Ctrl +  ) toggle on the active worksheet?",
    "options": [
      "Spell Check",
      "Displaying formulas directly in cells instead of their calculated results",
      "Inserting a PivotChart",
      "Deleting the active worksheet"
    ],
    "correctAnswer": 1,
    "explanation": "Ctrl +  (grave accent) toggles formula view across the worksheet for quick formula auditing.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 351,
    "question": "Which Excel function counts the number of blank (empty) cells within a specified range?",
    "options": [
      "COUNT",
      "COUNTA",
      "COUNTBLANK",
      "ISBLANK"
    ],
    "correctAnswer": 2,
    "explanation": "COUNTBLANK(range) counts empty cells, whereas COUNTA counts all non-empty cells and COUNT counts only numeric cells.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 352,
    "question": "In MS Excel, what is the result of =LEFT(\"PCO-2026-LHR\", 3)?",
    "options": [
      "LHR",
      "PCO",
      "2026",
      "PCO-"
    ],
    "correctAnswer": 1,
    "explanation": "LEFT(text, num_chars) extracts the specified number of characters from the start (left side) of a string (\"PCO\").",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 353,
    "question": "In MS PowerPoint, what is Presenter View?",
    "options": [
      "A mode that prints speaker notes on paper",
      "A dual-display mode allowing the speaker to view current/next slides, speaker notes, and a timer on their monitor while the audience sees only the full-screen slide",
      "A tool that converts slides into Word outlines",
      "A browser plugin for editing slides online"
    ],
    "correctAnswer": 1,
    "explanation": "Presenter View gives the presenter private access to notes, slide thumbnails, and laser pointer tools while projecting only the clean slide show to the audience.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 354,
    "question": "Which PowerPoint file format opens a presentation directly in full-screen Slide Show mode when double-clicked?",
    "options": [
      ".pptx",
      ".ppsx",
      ".potx",
      ".pptm"
    ],
    "correctAnswer": 1,
    "explanation": ".ppsx (PowerPoint Show) launches immediately into presentation playback mode rather than the editing workspace.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 355,
    "question": "In MS PowerPoint, which key temporarily turns the screen black during a live presentation to draw audience focus back to the speaker?",
    "options": [
      "B (or .)",
      "W",
      "Esc",
      "Tab"
    ],
    "correctAnswer": 0,
    "explanation": "Pressing B blacks out the screen during a slide show (W whites out the screen); pressing it again restores the slide.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 356,
    "question": "In Microsoft Access, what does Referential Integrity enforce between a primary table and a related foreign-key table?",
    "options": [
      "All tables must have identical column names",
      "You cannot add a record to a related table unless a matching primary key exists in the primary table, preventing orphan records",
      "Passwords must expire every 30 days",
      "All text fields are automatically capitalized"
    ],
    "correctAnswer": 1,
    "explanation": "Referential integrity preserves valid parent-child relationships and optionally cascades updates or deletes across linked tables.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 357,
    "question": "Which MS Access data type is used to store large blocks of formatted text or narratives exceeding 255 characters (formerly called Memo)?",
    "options": [
      "Short Text",
      "Long Text",
      "Hyperlink",
      "OLE Object"
    ],
    "correctAnswer": 1,
    "explanation": "Short Text stores up to 255 characters, while Long Text stores lengthy incident narratives up to \\~65,535 characters in forms (and 1 GB in storage).",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 358,
    "question": "Which component of a computer motherboard is responsible for keeping the Real-Time Clock (RTC) ticking and retaining BIOS/UEFI hardware configuration settings when AC power is disconnected?",
    "options": [
      "Northbridge Heatsink",
      "CMOS Coin-Cell Battery (CR2032)",
      "PCIe x16 Slot",
      "VRM Capacitor"
    ],
    "correctAnswer": 1,
    "explanation": "The small lithium CMOS battery powers the RTC and volatile CMOS configuration memory when the PC is unplugged.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 359,
    "question": "What is the primary advantage of an NVMe SSD over a traditional SATA III SSD?",
    "options": [
      "NVMe uses spinning magnetic platters",
      "NVMe communicates directly with the CPU over high-bandwidth PCIe lanes with deep command queues, avoiding the 600 MB/s SATA bottleneck",
      "NVMe requires no electricity to read data",
      "NVMe has larger physical dimensions (5.25 inches)"
    ],
    "correctAnswer": 1,
    "explanation": "NVMe over PCIe eliminates legacy AHCI/SATA overhead, delivering multi-gigabyte-per-second sequential and random IOPS speeds.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 360,
    "question": "Which type of computer bus carries unidirectional memory addresses from the CPU to main memory and I/O devices?",
    "options": [
      "Data Bus",
      "Address Bus",
      "Control Bus",
      "USB Bus"
    ],
    "correctAnswer": 1,
    "explanation": "The Address Bus is unidirectional (CPU → memory/peripherals), whereas the Data Bus is bidirectional.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 361,
    "question": "How many distinct memory locations can a 32-bit address bus directly address (assuming byte-addressable memory)?",
    "options": [
      "2 GB",
      "4 GB",
      "8 GB",
      "16 TB"
    ],
    "correctAnswer": 1,
    "explanation": "2^{32} bytes = 4,294,967,296 bytes = 4 GiB (4 GB).",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 362,
    "question": "Which input device is universally used by banks to read account numbers printed at the bottom of checks using special magnetic toner?",
    "options": [
      "OMR (Optical Mark Reader)",
      "MICR (Magnetic Ink Character Recognition)",
      "Barcode Scanner",
      "Digitizer Tablet"
    ],
    "correctAnswer": 1,
    "explanation": "MICR readers magnetize and sense iron-oxide ink characters (E-13B or CMC-7 fonts) even if the check is stamped or creased.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 363,
    "question": "Which input technology is commonly used to grade multiple-choice NTS answer sheets by detecting dark pencil/pen marks in predefined bubble positions?",
    "options": [
      "OCR",
      "OMR (Optical Mark Recognition)",
      "MICR",
      "Biometric Scanner"
    ],
    "correctAnswer": 1,
    "explanation": "Optical Mark Recognition (OMR) measures light reflection at specific coordinates on standardized bubble sheets.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 364,
    "question": "In Windows 10/11, which shortcut opens the Run dialog box?",
    "options": [
      "Win + E",
      "Win + R",
      "Win + D",
      "Win + I"
    ],
    "correctAnswer": 1,
    "explanation": "Win + R opens the Run dialog (Win + E opens File Explorer, Win + D shows Desktop, Win + I opens Settings).",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 365,
    "question": "What does pressing Alt + F4 do in Windows?",
    "options": [
      "Refreshes the active browser tab",
      "Closes the currently active window or quits the running application (or opens Shutdown dialog on Desktop)",
      "Renames a selected file",
      "Maximizes the active window"
    ],
    "correctAnswer": 1,
    "explanation": "Alt + F4 closes the active application window (F2 renames a file, F5 refreshes).",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 366,
    "question": "Which Windows shortcut cycles through open application windows on the taskbar?",
    "options": [
      "Ctrl + Tab",
      "Alt + Tab",
      "Win + Tab (only timeline)",
      "Shift + Tab"
    ],
    "correctAnswer": 1,
    "explanation": "Holding Alt and pressing Tab switches rapidly between open desktop windows (Ctrl + Tab switches tabs within a single app).",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 367,
    "question": "What is Virtual Memory in an operating system like Windows?",
    "options": [
      "Memory installed exclusively on the graphics card (VRAM)",
      "A memory management technique that uses a portion of secondary storage (pagefile.sys) to extend apparent RAM capacity",
      "CPU L1 instruction cache",
      "Cloud backup storage on OneDrive"
    ],
    "correctAnswer": 1,
    "explanation": "Virtual memory maps virtual process addresses onto physical RAM and disk paging files, allowing programs larger than physical RAM to execute.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 368,
    "question": "Which type of malware encrypts a victim's files or locks the operating system and demands cryptocurrency payment for the decryption key?",
    "options": [
      "Spyware",
      "Adware",
      "Ransomware",
      "Keylogger"
    ],
    "correctAnswer": 2,
    "explanation": "Ransomware (such as WannaCry or LockBit) uses strong encryption to hold critical organizational data hostage.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 369,
    "question": "What is Phishing?",
    "options": [
      "Intercepting Wi-Fi packets using an antenna",
      "A social engineering attack using deceptive emails, SMS, or websites impersonating trusted entities to steal credentials or sensitive data",
      "Overloading a web server with HTTP GET requests",
      "Crashing a program via buffer overflow"
    ],
    "correctAnswer": 1,
    "explanation": "Phishing tricks victims into divulging passwords, OTPs, or banking details via fraudulent communications.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 370,
    "question": "What does UPS stand for in data center and command-room power infrastructure?",
    "options": [
      "Universal Power Switch",
      "Uninterruptible Power Supply",
      "Unified Peripheral System",
      "Utility Protection Service"
    ],
    "correctAnswer": 1,
    "explanation": "An Uninterruptible Power Supply provides immediate battery backup and surge conditioning during utility power outages until backup generators engage.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 371,
    "question": "Which display connector standard transmits uncompressed digital video and multi-channel digital audio over a single cable and is standard on modern monitors and TVs?",
    "options": [
      "VGA",
      "HDMI (High-Definition Multimedia Interface)",
      "Composite RCA",
      "Serial RS-232"
    ],
    "correctAnswer": 1,
    "explanation": "HDMI carries both high-definition digital video and multi-channel audio, replacing analog VGA.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 372,
    "question": "What is the binary equivalent of the decimal number 45?",
    "options": [
      "101101",
      "110101",
      "101011",
      "100101"
    ],
    "correctAnswer": 0,
    "explanation": "45 = 32 + 8 + 4 + 1 = 2^5 + 2^3 + 2^2 + 2^0 = 101101_2.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 373,
    "question": "In MS Excel, which function returns the median (middle value) of a given set of numbers?",
    "options": [
      "=AVERAGE()",
      "=MEDIAN()",
      "=MODE()",
      "=MID()"
    ],
    "correctAnswer": 1,
    "explanation": "MEDIAN finds the 50th percentile value, whereas MID extracts characters from the middle of a text string.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 374,
    "question": "In MS Excel, if you want to combine the first name in cell A2 and last name in cell B2 with a space between them using an operator, which formula is valid?",
    "options": [
      "=A2 + \" \" + B2",
      "=A2 & \" \" & B2",
      "=A2 % \" \" % B2",
      "=A2 # \" \" # B2"
    ],
    "correctAnswer": 1,
    "explanation": "The ampersand (&) is Excel's string concatenation operator.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 375,
    "question": "In MS Word, what is the default page orientation for a new blank document?",
    "options": [
      "Landscape",
      "Portrait",
      "Square",
      "Tabloid"
    ],
    "correctAnswer": 1,
    "explanation": "New Word documents default to Portrait orientation (taller than wide), whereas PowerPoint slides default to Landscape.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 376,
    "question": "In MS Word, which key combination removes all manual character formatting from selected text and resets it to the default paragraph style?",
    "options": [
      "Ctrl + Spacebar",
      "Ctrl + Shift + Z",
      "Ctrl + Delete",
      "Both A and B"
    ],
    "correctAnswer": 3,
    "explanation": "Both Ctrl + Spacebar and Ctrl + Shift + Z clear direct character-level formatting (bold, color, font overrides) back to the underlying style.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 377,
    "question": "Which printer resolution or speed metric PPM stands for?",
    "options": [
      "Pixels Per Minute",
      "Pages Per Minute",
      "Points Per Margin",
      "Printouts Per Month"
    ],
    "correctAnswer": 1,
    "explanation": "PPM (Pages Per Minute) measures the printing throughput speed of a printer.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 378,
    "question": "What is the function of an OCR scanner when digitizing paper police FIRs or historical archives?",
    "options": [
      "Shredding the physical paper automatically",
      "Converting scanned raster images of text into editable, searchable digital text",
      "Translating Urdu speech into audio",
      "Encrypting USB flash drives"
    ],
    "correctAnswer": 1,
    "explanation": "OCR recognizes character glyphs in scanned images so documents can be indexed, searched, and edited.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 379,
    "question": "Which Windows built-in utility lets administrators view system, security, and application event logs for troubleshooting and auditing?",
    "options": [
      "Disk Cleanup",
      "Event Viewer (eventvwr.msc)",
      "Device Manager",
      "Character Map"
    ],
    "correctAnswer": 1,
    "explanation": "Event Viewer logs critical OS errors, logon audits, and service events.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 380,
    "question": "In MS Excel, what is a Sparkline?",
    "options": [
      "A full-page 3D bar chart",
      "A tiny chart embedded inside a single worksheet cell to provide a visual summary of a row of data",
      "An animated slide transition",
      "A formula error indicator"
    ],
    "correctAnswer": 1,
    "explanation": "Sparklines (Line, Column, Win/Loss) are miniature cell-sized charts placed right next to tabular rows to visualize trends inline.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 381,
    "question": "In MS Excel, which keyboard shortcut selects the entire active worksheet (or the current contiguous data region first, and then the entire sheet on a second press)?",
    "options": [
      "Ctrl + A",
      "Ctrl + W",
      "Ctrl + S",
      "Ctrl + E"
    ],
    "correctAnswer": 0,
    "explanation": "Pressing Ctrl + A inside a data table selects the current region; pressing Ctrl + A a second time selects all cells on the sheet.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 382,
    "question": "What does PDF stand for?",
    "options": [
      "Portable Document Format",
      "Printable Data File",
      "Public Digital Folder",
      "Programmed Document Frame"
    ],
    "correctAnswer": 0,
    "explanation": "Portable Document Format (created by Adobe, standardized as ISO 32000) preserves exact document layout across platforms.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 383,
    "question": "Which type of software acts as an intermediary translator allowing the operating system to communicate with a specific hardware device (such as a printer or GPU)?",
    "options": [
      "Compiler",
      "Device Driver",
      "Spreadsheet",
      "Hypervisor"
    ],
    "correctAnswer": 1,
    "explanation": "Device drivers abstract hardware-specific register commands into standardized OS interfaces.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 384,
    "question": "In MS PowerPoint, what is the purpose of Rehearse Timings?",
    "options": [
      "To check spelling errors across all slides",
      "To practice delivering a presentation while PowerPoint records the exact duration spent on each slide for automated playback",
      "To compress embedded video files",
      "To convert slides into a PDF handout"
    ],
    "correctAnswer": 1,
    "explanation": "Rehearse Timings captures slide-by-slide display durations so a kiosk or self-running presentation advances automatically.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 385,
    "question": "Which network cable type is completely immune to Electromagnetic Interference (EMI) and Radio Frequency Interference (RFI)?",
    "options": [
      "Unshielded Twisted Pair (UTP Cat6)",
      "Coaxial Cable (RG-59)",
      "Fiber-Optic Cable",
      "Shielded Twisted Pair (STP)"
    ],
    "correctAnswer": 2,
    "explanation": "Because fiber-optic cables transmit photons through dielectric glass/plastic cores rather than electrical currents, they are immune to EMI/RFI and ground loops.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 386,
    "question": "What does ASCII stand for, and how many bits did standard original ASCII use per character?",
    "options": [
      "American Standard Code for Information Interchange; 7 bits (128 characters)",
      "Automated System Code for Internet Integration; 8 bits (256 characters)",
      "Advanced Standard Character Information Index; 16 bits",
      "American Software Coding Interface; 32 bits"
    ],
    "correctAnswer": 0,
    "explanation": "Standard ASCII is a 7-bit character encoding representing 128 characters (0–127).",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 387,
    "question": "Which modern universal character encoding standard supports over 149,000 characters across virtually all world writing systems (including Urdu/Arabic scripts) and emojis?",
    "options": [
      "EBCDIC",
      "Unicode (UTF-8 / UTF-16)",
      "Baudot Code",
      "BCD"
    ],
    "correctAnswer": 1,
    "explanation": "Unicode (most commonly encoded on the web as variable-width UTF-8) provides unique code points for global scripts.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 388,
    "question": "In MS Excel, what does the SUMIFS function allow you to do that SUMIF cannot?",
    "options": [
      "Sum text strings",
      "Sum values based on multiple criteria across multiple ranges simultaneously",
      "Sum cells across closed workbooks",
      "Calculate standard deviation"
    ],
    "correctAnswer": 1,
    "explanation": "SUMIFS(sum_range, criteria_range1, criteria1, [criteria_range2, criteria2], ...) evaluates multiple AND conditions simultaneously.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 389,
    "question": "In MS Word, what is a Watermark?",
    "options": [
      "A leak detected by printer sensors",
      "Faint text or an image (such as \"CONFIDENTIAL\" or \"DRAFT\") placed behind the main document text on every page",
      "A border around a table",
      "A hyperlink to a website"
    ],
    "correctAnswer": 1,
    "explanation": "Watermarks appear washed-out behind body text to indicate document status or organizational branding.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 390,
    "question": "Which key on a standard QWERTY keyboard is used to capture the entire screen image to the Windows clipboard?",
    "options": [
      "Scroll Lock",
      "Print Screen (PrtScn)",
      "Pause / Break",
      "Insert"
    ],
    "correctAnswer": 1,
    "explanation": "Pressing PrtScn copies a full-screen screenshot to the clipboard (Alt + PrtScn captures only the active window).",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 391,
    "question": "What is Cloud Storage?",
    "options": [
      "Storing data on an external USB hard drive",
      "A model where digital data is stored on remote servers accessed over the internet and managed by a third-party provider",
      "Saving files inside CPU L2 cache",
      "Burning data onto Blu-ray discs"
    ],
    "correctAnswer": 1,
    "explanation": "Cloud storage (e.g., Google Drive, OneDrive, AWS S3) provides on-demand, network-accessible remote storage pools.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 392,
    "question": "In MS Excel, which chart element identifies the colors or patterns assigned to each data series in a chart?",
    "options": [
      "Plot Area",
      "Legend",
      "Gridlines",
      "Axis Title"
    ],
    "correctAnswer": 1,
    "explanation": "The Legend maps visual markers/colors to their corresponding series names.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 393,
    "question": "Which Windows file attribute prevents a file from being accidentally modified or deleted via standard programs?",
    "options": [
      "Hidden",
      "Read-Only",
      "Archive",
      "Compressed"
    ],
    "correctAnswer": 1,
    "explanation": "Setting the Read-Only attribute blocks casual overwrites unless the user explicitly removes the attribute or uses \"Save As.\"",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 394,
    "question": "What does VPN stand for?",
    "options": [
      "Virtual Private Network",
      "Verified Public Node",
      "Visual Protocol Navigator",
      "Variable Packet Network"
    ],
    "correctAnswer": 0,
    "explanation": "A Virtual Private Network extends a private network securely across an encrypted tunnel over a public network.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 395,
    "question": "In MS Word, what is the shortcut to Undo the last action, and what is the shortcut to Redo?",
    "options": [
      "Undo: Ctrl + Z; Redo: Ctrl + Y",
      "Undo: Ctrl + U; Redo: Ctrl + R",
      "Undo: Ctrl + X; Redo: Ctrl + V",
      "Undo: Alt + Z; Redo: Alt + Y"
    ],
    "correctAnswer": 0,
    "explanation": "Ctrl + Z reverses the previous edit, while Ctrl + Y (or F4) reapplies/repeats it.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 396,
    "question": "Which category of computer software includes operating systems, compilers, assemblers, and disk utilities designed to manage hardware and support application execution?",
    "options": [
      "Application Software",
      "System Software",
      "Middleware",
      "Groupware"
    ],
    "correctAnswer": 1,
    "explanation": "System software controls underlying hardware resources and provides the runtime platform for user-facing application software.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 397,
    "question": "Choose the correct preposition: \"The regional command center is accountable \\_____\\_ the Inspector General for maintaining response-time benchmarks.\"",
    "options": [
      "with",
      "to",
      "on",
      "at"
    ],
    "correctAnswer": 1,
    "explanation": "One is \"accountable to a person/authority\" and \"accountable for an action/outcome.\"",
    "subject": "English"
  },
  {
    "id": 398,
    "question": "Identify the grammatically correct sentence:",
    "options": [
      "The committee have submitted their individual dissenting opinions.",
      "The committee has submitted its unanimous report to the authority.",
      "The committee have submitted its unanimous report to the authority.",
      "The committee has submitted their unanimous report to the authority."
    ],
    "correctAnswer": 1,
    "explanation": "When a collective noun (\"committee\") acts as a single unified body (\"unanimous report\"), it takes a singular verb (\"has\") and singular pronoun (\"its\").",
    "subject": "English"
  },
  {
    "id": 399,
    "question": "Select the synonym most nearly similar in meaning to ASTUTE:",
    "options": [
      "Gullible",
      "Shrewd",
      "Obtuse",
      "Apathetic"
    ],
    "correctAnswer": 1,
    "explanation": "\"Astute\" means having or showing an ability to accurately assess situations and turn this to one's advantage; \"shrewd\" is its closest synonym.",
    "subject": "English"
  },
  {
    "id": 400,
    "question": "Select the antonym most nearly opposite in meaning to RETICENT:",
    "options": [
      "Reserved",
      "Garrulous",
      "Taciturn",
      "Introverted"
    ],
    "correctAnswer": 1,
    "explanation": "\"Reticent\" means not revealing one's thoughts or feelings readily; \"garrulous\" means excessively talkative.",
    "subject": "English"
  },
  {
    "id": 401,
    "question": "Complete the sentence with the correct verb form: \"By the time the backup generator kicked in, the emergency UPS batteries \\_____\\_ nearly 80 percent of their charge.\"",
    "options": [
      "deplete",
      "have depleted",
      "had depleted",
      "will deplete"
    ],
    "correctAnswer": 2,
    "explanation": "An action completed prior to another past action (\"kicked in\") requires the past perfect tense (\"had depleted\").",
    "subject": "English"
  },
  {
    "id": 402,
    "question": "Choose the correct meaning of the idiom \"To nip in the bud\":",
    "options": [
      "To harvest crops early",
      "To stop a problem or undesirable behavior at an early stage before it develops further",
      "To ignore warning signs completely",
      "To celebrate prematurely"
    ],
    "correctAnswer": 1,
    "explanation": "\"Nip in the bud\" means suppressing a threat or issue right at its inception.",
    "subject": "English"
  },
  {
    "id": 403,
    "question": "Select the word that is spelled correctly:",
    "options": [
      "Bureacracy",
      "Bureaucracy",
      "Burocracy",
      "Bureaucrasy"
    ],
    "correctAnswer": 1,
    "explanation": "Bureaucracy is spelled b-u-r-e-a-u-c-r-a-c-y.",
    "subject": "English"
  },
  {
    "id": 404,
    "question": "Identify the error in the sentence: \"No sooner had the alarm sounded (A) / than the dispatchers (B) / rushed to their consoles (C) / and begin logging coordinates. (D)\"",
    "options": [
      "Part A",
      "Part B",
      "Part C",
      "Part D"
    ],
    "correctAnswer": 3,
    "explanation": "Parallelism in past tense requires \"began\" to match \"rushed\" (\"rushed... and began logging\").",
    "subject": "English"
  },
  {
    "id": 405,
    "question": "Choose the correct passive voice: \"Someone has tampered with the fiber-optic junction box.\"",
    "options": [
      "The fiber-optic junction box was tampered with.",
      "The fiber-optic junction box has been tampered with.",
      "The fiber-optic junction box is being tampered with.",
      "The fiber-optic junction box had been tampered with."
    ],
    "correctAnswer": 1,
    "explanation": "Present perfect active (has tampered with) becomes has been tampered with, preserving the phrasal preposition with.",
    "subject": "English"
  },
  {
    "id": 406,
    "question": "Select the synonym most nearly similar in meaning to CORROBORATE:",
    "options": [
      "Refute",
      "Substantiate",
      "Fabricate",
      "Obscure"
    ],
    "correctAnswer": 1,
    "explanation": "\"Corroborate\" means to confirm or give support to a statement, theory, or finding; \"substantiate\" is synonymous.",
    "subject": "English"
  },
  {
    "id": 407,
    "question": "Select the antonym most nearly opposite in meaning to SUPERFLUOUS:",
    "options": [
      "Redundant",
      "Essential",
      "Excessive",
      "Extravagant"
    ],
    "correctAnswer": 1,
    "explanation": "\"Superfluous\" means unnecessary or more than enough; \"essential\" is its direct antonym.",
    "subject": "English"
  },
  {
    "id": 408,
    "question": "Complete the analogy: STETHOSCOPE : PHYSICIAN :: \\_____\\_ : \\_____\\_",
    "options": [
      "Radar : Air Traffic Controller",
      "Blueprint : Carpenter",
      "Verdict : Defendant",
      "Scalpel : Patient"
    ],
    "correctAnswer": 0,
    "explanation": "A stethoscope is a diagnostic monitoring instrument used by a physician; similarly, radar is a monitoring instrument used by an air traffic controller.",
    "subject": "English"
  },
  {
    "id": 409,
    "question": "Fill in the blank: \"The investigator noticed a \\_____\\_ resemblance between the two signatures, suggesting they were forged by the same hand.\"",
    "options": [
      "negligible",
      "uncanny",
      "disparate",
      "fallacious"
    ],
    "correctAnswer": 1,
    "explanation": "\"Uncanny\" means strange or mysterious, especially in an unsettlingly exact way (\"uncanny resemblance\").",
    "subject": "English"
  },
  {
    "id": 410,
    "question": "Choose the correct preposition: \"The new cybersecurity policy prohibits employees \\_____\\_ connecting unauthorized USB drives to command terminals.\"",
    "options": [
      "to",
      "from",
      "against",
      "over"
    ],
    "correctAnswer": 1,
    "explanation": "The verb \"prohibit\" takes the preposition \"from\" followed by a gerund (prohibit [someone] from doing [something]).",
    "subject": "English"
  },
  {
    "id": 411,
    "question": "Select the indirect speech: The supervisor said, \"Do not disclose confidential dispatch logs to unauthorized personnel.\"",
    "options": [
      "The supervisor said not to disclose confidential dispatch logs to unauthorized personnel.",
      "The supervisor forbade the staff to disclose confidential dispatch logs to unauthorized personnel.",
      "The supervisor asked if they disclosed confidential dispatch logs.",
      "Both A and B are grammatically acceptable transformations."
    ],
    "correctAnswer": 3,
    "explanation": "Negative imperatives convert into indirect speech either via advised/instructed/told [object] not to + verb or forbade [object] to + verb (without repeating \"not\").",
    "subject": "English"
  },
  {
    "id": 412,
    "question": "Select the synonym most nearly similar in meaning to PLACID:",
    "options": [
      "Turbulent",
      "Serene",
      "Volatile",
      "Boisterous"
    ],
    "correctAnswer": 1,
    "explanation": "\"Placid\" means not easily upset or excited; calm and peaceful (\"serene\").",
    "subject": "English"
  },
  {
    "id": 413,
    "question": "Select the antonym most nearly opposite in meaning to AMELIORATE:",
    "options": [
      "Improve",
      "Aggravate",
      "Enhance",
      "Rectify"
    ],
    "correctAnswer": 1,
    "explanation": "\"Ameliorate\" means to make something bad or unsatisfactory better; \"aggravate\" means to make it worse.",
    "subject": "English"
  },
  {
    "id": 414,
    "question": "Identify the one-word substitution for: \"A remedy or solution for all diseases or difficulties.\"",
    "options": [
      "Placebo",
      "Panacea",
      "Antidote",
      "Elixir"
    ],
    "correctAnswer": 1,
    "explanation": "A \"panacea\" is a universal cure-all or comprehensive solution for all problems.",
    "subject": "English"
  },
  {
    "id": 415,
    "question": "Choose the grammatically correct sentence:",
    "options": [
      "Scarcely had he entered the control room than the hotline rang.",
      "Scarcely had he entered the control room when the hotline rang.",
      "No sooner had he entered the control room when the hotline rang.",
      "Hardly he had entered the control room when the hotline rang."
    ],
    "correctAnswer": 1,
    "explanation": "\"Scarcely/Hardly... when\" and \"No sooner... than\" are strict correlative conjunction pairs.",
    "subject": "English"
  },
  {
    "id": 416,
    "question": "Fill in the blank: \"Despite facing \\_____\\_ criticism during the initial rollout, the automated e-challan system eventually reduced traffic violations by forty percent.\"",
    "options": [
      "unanimous",
      "vociferous",
      "tacit",
      "benevolent"
    ],
    "correctAnswer": 1,
    "explanation": "\"Vociferous\" means vehement, loud, and outspoken, fitting the contrast introduced by \"Despite.\"",
    "subject": "English"
  },
  {
    "id": 417,
    "question": "Select the synonym most nearly similar in meaning to TACIT:",
    "options": [
      "Explicit",
      "Implicit",
      "Vocal",
      "Ambiguous"
    ],
    "correctAnswer": 1,
    "explanation": "\"Tacit\" means understood or implied without being stated openly (\"implicit\").",
    "subject": "English"
  },
  {
    "id": 418,
    "question": "Select the antonym most nearly opposite in meaning to ALTRUISTIC:",
    "options": [
      "Selfless",
      "Selfish / Egoistic",
      "Philanthropic",
      "Humane"
    ],
    "correctAnswer": 1,
    "explanation": "\"Altruistic\" means showing disinterested and selfless concern for the well-being of others.",
    "subject": "English"
  },
  {
    "id": 419,
    "question": "Choose the correct spelling:",
    "options": [
      "Liaison",
      "Liason",
      "Liasion",
      "Laison"
    ],
    "correctAnswer": 0,
    "explanation": "Liaison (l-i-a-i-s-o-n) retains both is around the a.",
    "subject": "English"
  },
  {
    "id": 420,
    "question": "Identify the part of speech of the bold word: \"The system failed because the primary cooling fan malfunctioned.\"",
    "options": [
      "Preposition",
      "Subordinating Conjunction",
      "Relative Pronoun",
      "Interjection"
    ],
    "correctAnswer": 1,
    "explanation": "\"Because\" introduces a dependent adverbial clause of reason, functioning as a subordinating conjunction (whereas \"because of\" is a compound preposition).",
    "subject": "English"
  },
  {
    "id": 421,
    "question": "Complete the sentence: \"The newly installed radar sensors are far superior \\_____\\_ the analog models used a decade ago.\"",
    "options": [
      "than",
      "to",
      "from",
      "over"
    ],
    "correctAnswer": 1,
    "explanation": "Latin-derived comparative adjectives ending in -ior (superior, inferior, senior, junior, prior) take \"to\" rather than \"than.\"",
    "subject": "English"
  },
  {
    "id": 422,
    "question": "What is the meaning of the Latin phrase \"Ad hoc\"?",
    "options": [
      "Forever and unconditionally",
      "Created or done for a particular purpose as necessary",
      "After the fact",
      "Without due process"
    ],
    "correctAnswer": 1,
    "explanation": "\"Ad hoc\" means formed or arranged for a specific, immediate purpose rather than as part of a permanent structure.",
    "subject": "English"
  },
  {
    "id": 423,
    "question": "Choose the word that best completes the sentence: \"A good Police Communication Officer must remain \\_____\\_ even when a caller is panicking.\"",
    "options": [
      "erratic",
      "imperturbable",
      "irascible",
      "impulsive"
    ],
    "correctAnswer": 1,
    "explanation": "\"Imperturbable\" means unable to be upset or excited; calm and composed under pressure.",
    "subject": "English"
  },
  {
    "id": 424,
    "question": "Select the synonym most nearly similar in meaning to PERNICIOUS:",
    "options": [
      "Beneficial",
      "Deleterious",
      "Innocuous",
      "Salutary"
    ],
    "correctAnswer": 1,
    "explanation": "Both \"pernicious\" and \"deleterious\" mean causing subtle, gradual, or severe harm.",
    "subject": "English"
  },
  {
    "id": 425,
    "question": "Identify the error in the sentence: \"One of the primary reasons (A) / for network latency (B) / are (C) / unoptimized routing tables. (D)\"",
    "options": [
      "Part A",
      "Part B",
      "Part C",
      "Part D"
    ],
    "correctAnswer": 2,
    "explanation": "The head noun of the subject phrase is singular \"One,\" requiring the singular verb \"is\" instead of \"are.\"",
    "subject": "English"
  },
  {
    "id": 426,
    "question": "Choose the correct preposition: \"The suspect was absolved \\_____\\_ all charges after CCTV timestamps proved his alibi.\"",
    "options": [
      "from",
      "of",
      "with",
      "for"
    ],
    "correctAnswer": 1,
    "explanation": "\"Absolve\" pairs idiomatically with \"of\" (or occasionally \"from\") in legal contexts (\"absolved of all charges\").",
    "subject": "English"
  },
  {
    "id": 427,
    "question": "Complete the sentence using the subjunctive mood: \"The protocol mandates that every incident report \\_____\\_ filed within two hours of shift completion.\"",
    "options": [
      "is",
      "be",
      "was",
      "will be"
    ],
    "correctAnswer": 1,
    "explanation": "Verbs of command/mandate (\"mandates that...\") trigger the mandative subjunctive, using the bare base verb (\"be\").",
    "subject": "English"
  },
  {
    "id": 428,
    "question": "Select the antonym most nearly opposite in meaning to PROLIFIC:",
    "options": [
      "Productive",
      "Barren / Unproductive",
      "Abundant",
      "Fertile"
    ],
    "correctAnswer": 1,
    "explanation": "\"Prolific\" means producing much fruit, foliage, or many works/results; \"barren\" or \"unproductive\" is its opposite.",
    "subject": "English"
  },
  {
    "id": 429,
    "question": "Choose the correct meaning of the idiom \"To read between the lines\":",
    "options": [
      "To proofread a document slowly",
      "To perceive or infer an unstated, hidden meaning beyond the literal words",
      "To skip every second paragraph",
      "To memorize a speech verbatim"
    ],
    "correctAnswer": 1,
    "explanation": "\"Reading between the lines\" means discerning implicit intent or subtext not explicitly stated.",
    "subject": "English"
  },
  {
    "id": 430,
    "question": "Fill in the blank: \"Neither of the two backup servers \\_____\\_ sufficient storage capacity to archive uncompressed 4K video for ninety days.\"",
    "options": [
      "have",
      "has",
      "are having",
      "were having"
    ],
    "correctAnswer": 1,
    "explanation": "\"Neither\" (when standing alone as a singular pronoun followed by \"of + plural noun\") takes a singular verb (\"has\").",
    "subject": "English"
  },
  {
    "id": 431,
    "question": "According to the passage, what is a frequent trigger of urban traffic congestion besides sheer vehicle volume?",
    "options": [
      "Excessive highway speed limits",
      "Localized bottlenecks that send shockwaves backward along main roads",
      "Overuse of public buses",
      "Lack of street lighting"
    ],
    "correctAnswer": 1,
    "explanation": "The first sentence states congestion is frequently triggered by localized bottlenecks (illegal parking, unsynchronized signals, minor collisions) propagating backward shockwaves.",
    "subject": "English"
  },
  {
    "id": 432,
    "question": "How do adaptive traffic signal controllers differ from fixed-time signals?",
    "options": [
      "Adaptive controllers run entirely on solar batteries without network links",
      "Adaptive controllers dynamically modify green phases and offsets in response to live queue lengths",
      "Adaptive controllers keep all lights red during rush hour",
      "Adaptive controllers eliminate the need for traffic rules"
    ],
    "correctAnswer": 1,
    "explanation": "The passage explains that adaptive controllers dynamically adjust signal splits and offsets based on live queue lengths, unlike fixed-time signals.",
    "subject": "English"
  },
  {
    "id": 433,
    "question": "What is a \"green corridor\" as described in the text?",
    "options": [
      "A tree-lined pedestrian park",
      "A sequence of synchronized green traffic signals created remotely to expedite emergency vehicles",
      "A toll-free highway lane for commercial trucks",
      "A bicycle-only lane"
    ],
    "correctAnswer": 1,
    "explanation": "Operators remotely establish \"green corridors\" to shave vital minutes off transit times for ambulances and emergency responders.",
    "subject": "English"
  },
  {
    "id": 434,
    "question": "Which sensor technologies are mentioned in the passage as part of Intelligent Transportation Systems (ITS)?",
    "options": [
      "Satellite Lidar and sonar buoys",
      "Inductive loop detectors and overhead microwave radar",
      "Infrared thermal drones only",
      "Barometric pressure gauges"
    ],
    "correctAnswer": 1,
    "explanation": "Sentence two explicitly mentions \"inductive loop detectors, overhead microwave radar, and adaptive traffic signal controllers.\"",
    "subject": "English"
  },
  {
    "id": 435,
    "question": "In the final sentence, the phrase \"golden-hour\" refers to:",
    "options": [
      "Sunset rush hour between 5 PM and 6 PM",
      "The critical initial window immediately following a medical trauma or security emergency when prompt intervention is most effective",
      "Peak electricity tariff hours",
      "Morning school drop-off times"
    ],
    "correctAnswer": 1,
    "explanation": "In emergency response and trauma medicine, the \"golden hour\" denotes the crucial first hour when rapid intervention dramatically improves survival and resolution outcomes.",
    "subject": "English"
  },
  {
    "id": 436,
    "question": "The word \"arterial\" in the first sentence is used to describe roads that are:",
    "options": [
      "Narrow residential dead-end alleys",
      "Major, high-capacity main thoroughfares carrying primary traffic flows",
      "Unpaved rural dirt tracks",
      "Private gated driveways"
    ],
    "correctAnswer": 1,
    "explanation": "\"Arterial roads\" are major main thoroughfares analogous to main arteries in a circulatory system.",
    "subject": "English"
  },
  {
    "id": 437,
    "question": "What is the central theme of the passage?",
    "options": [
      "The history of asphalt road construction",
      "How Intelligent Transportation Systems use real-time sensors and adaptive signaling to relieve congestion and accelerate emergency response",
      "Why private car ownership should be banned in cities",
      "The financial cost of installing inductive loops"
    ],
    "correctAnswer": 1,
    "explanation": "The passage focuses on ITS technologies (sensors, adaptive signals, central green corridors) optimizing urban traffic and emergency transit.",
    "subject": "English"
  },
  {
    "id": 438,
    "question": "The word \"propagate\" in the first sentence most nearly means:",
    "options": [
      "Extinguish",
      "Spread or transmit outward/backward",
      "Conceal",
      "Stabilize"
    ],
    "correctAnswer": 1,
    "explanation": "\"Propagate\" means to spread, transmit, or cause to travel through a medium or queue.",
    "subject": "English"
  },
  {
    "id": 439,
    "question": "Which search strategy expands the node with the lowest path cost g(n) from the start state and is guaranteed to find the optimal solution when all step costs are positive?",
    "options": [
      "Depth-First Search (DFS)",
      "Uniform-Cost Search (UCS)",
      "Greedy Best-First Search",
      "Depth-Limited Search"
    ],
    "correctAnswer": 1,
    "explanation": "Uniform-Cost Search (Dijkstra's variant on search trees) expands nodes in ascending order of cumulative path cost g(n).",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 440,
    "question": "In Constraint Satisfaction Problems (CSPs) like scheduling police patrol shifts, what does the Minimum Remaining Values (MRV) heuristic do?",
    "options": [
      "Selects the variable with the largest domain of legal values",
      "Selects the unassigned variable with the fewest legal values left in its domain (\"fail-first\" heuristic)",
      "Assigns random values to all variables simultaneously",
      "Ignores constraint propagation"
    ],
    "correctAnswer": 1,
    "explanation": "MRV picks the most constrained variable first to detect dead ends early and prune the backtracking search tree.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 441,
    "question": "In Machine Learning, what is the Bias-Variance Tradeoff?",
    "options": [
      "High bias models overfit training noise, while high variance models underfit patterns",
      "Simple models tend to have high bias (underfitting) and low variance, whereas overly complex models tend to have low bias and high variance (overfitting)",
      "Increasing training data always increases bias",
      "Variance only occurs in unsupervised clustering"
    ],
    "correctAnswer": 1,
    "explanation": "Total expected generalization error decomposes into Bias^2 + Variance + Irreducible Noise; model complexity trades off bias against variance.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 442,
    "question": "What is the key difference between L1 Regularization (Lasso) and L2 Regularization (Ridge) in linear and neural models?",
    "options": [
      "L1 penalizes squared weights and shrinks them smoothly toward zero; L2 penalizes absolute weights and produces sparse models",
      "L1 adds a penalty proportional to the absolute value of weights (\\lambda \\sum |w_i|), driving weak feature weights to exact zero (feature selection); L2 penalizes squared weights (\\lambda \\sum w_i^2)",
      "L1 is only used for classification; L2 is only used for regression",
      "Neither method affects overfitting"
    ],
    "correctAnswer": 1,
    "explanation": "The diamond-shaped L1 constraint region intersects axes at corners, inducing exact zero coefficients (sparsity), whereas the spherical L2 penalty shrinks weights proportionally without zeroing them.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 443,
    "question": "In a Decision Tree classifier, what does Information Gain measure when selecting the best attribute to split a node?",
    "options": [
      "The increase in dataset file size after splitting",
      "The expected reduction in Shannon Entropy achieved by partitioning the training examples according to that attribute",
      "The Euclidean distance between leaf nodes",
      "The number of missing values in the column"
    ],
    "correctAnswer": 1,
    "explanation": "IG(S, A) = H(S) - \\sum_{v} \\frac{|S_v|}{|S|} H(S_v), measuring how much purity improves after splitting on attribute A.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 444,
    "question": "Why are Random Forests generally much less prone to overfitting than a single deep Decision Tree?",
    "options": [
      "Random Forests restrict trees to a maximum depth of 1",
      "Random Forests aggregate predictions across many decorrelated trees trained on bootstrap samples (bagging) and random feature subsets at each split, drastically reducing variance",
      "Random Forests remove all categorical features",
      "Random Forests use linear regression at every leaf"
    ],
    "correctAnswer": 1,
    "explanation": "Combining bootstrap aggregation (bagging) with random feature subsampling decorrelates individual trees so their variance averages out.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 445,
    "question": "In Convolutional Neural Networks (CNNs), what is the primary purpose of a Max Pooling layer?",
    "options": [
      "To increase image resolution by upsampling pixels",
      "To downsample spatial feature maps, reducing computational load and providing local translation invariance",
      "To convert RGB images into audio spectrograms",
      "To compute cross-entropy loss directly"
    ],
    "correctAnswer": 1,
    "explanation": "Max pooling takes the maximum activation within local windows (e.g., 2 × 2), shrinking spatial dimensions while retaining dominant detected features.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 446,
    "question": "Which architectural innovation in ResNet (Residual Networks) enabled the successful training of ultra-deep neural networks with 100+ layers?",
    "options": [
      "Removing all non-linear activation functions",
      "Skip (shortcut) connections that add layer inputs directly to layer outputs (F(x) + x), allowing uninterrupted gradient flow",
      "Replacing convolutions with K-Means clustering",
      "Training solely on CPU registers"
    ],
    "correctAnswer": 1,
    "explanation": "Identity shortcut connections mitigate degradation and vanishing gradients by letting layers learn residual mappings H(x) - x.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 447,
    "question": "In Recurrent Neural Networks (RNNs), what is the primary advantage of an LSTM (Long Short-Term Memory) cell over a vanilla RNN?",
    "options": [
      "LSTMs process images faster than CNNs",
      "LSTMs use gated memory cells (input, forget, and output gates) to regulate information flow and preserve long-term sequential dependencies without vanishing gradients",
      "LSTMs have zero trainable parameters",
      "LSTMs require no sequential order in input data"
    ],
    "correctAnswer": 1,
    "explanation": "The additive cell state highway controlled by forget/input/output gates allows LSTMs to retain context across long time sequences.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 448,
    "question": "In the Transformer architecture, what are the three learned vector projections computed for each input token to calculate Scaled Dot-Product Attention?",
    "options": [
      "Input, Hidden, Output",
      "Query (Q), Key (K), and Value (V)",
      "Mean, Variance, Bias",
      "Encoder, Decoder, Bottleneck"
    ],
    "correctAnswer": 1,
    "explanation": "Scaled Dot-Product Attention computes Attention(Q, K, V) = softmax\\left(\\frac{QK^T}{\\sqrt{d_k}}\\right)V.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 449,
    "question": "What is Transfer Learning in Deep Learning?",
    "options": [
      "Copying a trained model file from one USB stick to another",
      "Reusing a model pre-trained on a large general dataset (such as ImageNet) as a starting point and fine-tuning it on a smaller, specialized target task (such as Pakistani license plate recognition)",
      "Converting Python code into C++ binaries",
      "Training a model without any loss function"
    ],
    "correctAnswer": 1,
    "explanation": "Transfer learning leverages learned low- and mid-level representations from massive datasets to achieve high accuracy with limited domain-specific labeled data.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 450,
    "question": "What is an Autoencoder neural network primarily trained to do?",
    "options": [
      "Classify images into 1,000 categories using human labels",
      "Compress input data into a lower-dimensional latent bottleneck representation and reconstruct the original input as accurately as possible (unsupervised)",
      "Translate English text into Urdu",
      "Play board games using Monte Carlo Tree Search"
    ],
    "correctAnswer": 1,
    "explanation": "Autoencoders consist of an encoder and decoder trained via reconstruction loss, widely used for anomaly detection and denoising.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 451,
    "question": "In Safe City crowd analytics, how can an Autoencoder trained exclusively on normal pedestrian footage detect anomalies (such as sudden panic or abandoned objects)?",
    "options": [
      "Normal frames produce high reconstruction error, while anomalies produce zero error",
      "Anomalous frames deviate from learned normal patterns and yield a high reconstruction error exceeding a threshold",
      "It counts the exact number of pixels in the frame",
      "It translates video into SQL queries"
    ],
    "correctAnswer": 1,
    "explanation": "Because the model only learns to reconstruct normal spatiotemporal patterns, novel anomalous events cause sharp spikes in reconstruction loss.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 452,
    "question": "Which optimizer adapts learning rates individually for each parameter using estimates of both first-order moments (mean) and second-order moments (uncentered variance) of gradients?",
    "options": [
      "Vanilla Batch Gradient Descent",
      "Adam (Adaptive Moment Estimation)",
      "Perceptron Rule",
      "Grid Search"
    ],
    "correctAnswer": 1,
    "explanation": "Adam combines momentum (first moment) and RMSprop (second moment) with bias correction, making it the default optimizer in deep learning.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 453,
    "question": "In Natural Language Processing, what is Tokenization?",
    "options": [
      "Encrypting text using AES-256",
      "Splitting raw text into smaller discrete units (words, subwords like BPE, or characters) that can be mapped to numerical IDs",
      "Translating audio into MP3 format",
      "Removing all vowels from sentences"
    ],
    "correctAnswer": 1,
    "explanation": "Tokenization segments unstructured text into atomic tokens before embedding lookup.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 454,
    "question": "What does Named Entity Recognition (NER) accomplish in automated emergency call transcript analysis?",
    "options": [
      "Measures the speaker's audio pitch",
      "Identifies and classifies key entities in text into predefined categories such as Person Names, Locations, Organizations, Dates, and Vehicle Plates",
      "Summarizes a 10-page document into one word",
      "Checks spelling errors"
    ],
    "correctAnswer": 1,
    "explanation": "NER extracts structured entities (e.g., street names, landmarks, suspect names) from unstructured incident reports or call transcripts.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 455,
    "question": "In Q-Learning (a model-free Reinforcement Learning algorithm), what does the action-value function Q(s, a) represent?",
    "options": [
      "The immediate probability of transitioning to state s",
      "The expected cumulative discounted future reward obtained by taking action a in state s and following the optimal policy thereafter",
      "The total number of states in the environment",
      "The learning rate hyperparameter"
    ],
    "correctAnswer": 1,
    "explanation": "Q(s,a) estimates long-term expected return for state-action pairs, updated iteratively via the Bellman optimality equation.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 456,
    "question": "What is Explainable AI (XAI), and why is it vital in law enforcement and Safe City decision-support systems?",
    "options": [
      "Making AI models run twice as fast on mobile phones",
      "Techniques (such as SHAP, LIME, and Grad-CAM) that make AI predictions transparent, interpretable, and auditable by human operators and legal oversight",
      "Hiding model weights from system administrators",
      "Training models purely on synthetic data"
    ],
    "correctAnswer": 1,
    "explanation": "XAI provides human-understandable justifications for model outputs, ensuring accountability, fairness, and evidentiary trust in policing applications.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 457,
    "question": "In Computer Vision, what does Intersection over Union (IoU) measure when evaluating an object detection model?",
    "options": [
      "The frame rate (FPS) of the camera",
      "The ratio of the overlapping area between the predicted bounding box and the ground-truth bounding box to the area of their union",
      "The color histogram similarity between two images",
      "The file size ratio after JPEG compression"
    ],
    "correctAnswer": 1,
    "explanation": "IoU = \\frac{Area of Overlap}{Area of Union} \\in [0, 1], used to determine whether a detected bounding box counts as a True Positive (typically IoU \\ge 0.5).",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 458,
    "question": "What is Semantic Segmentation in Computer Vision?",
    "options": [
      "Assigning a single class label to an entire image",
      "Classifying every individual pixel in an image into a semantic category (e.g., road, pedestrian, vehicle, building)",
      "Detecting facial landmarks only",
      "Cropping image borders"
    ],
    "correctAnswer": 1,
    "explanation": "Semantic segmentation performs dense pixel-level classification across the entire image plane.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 459,
    "question": "In AI safety and LLM deployment, what is a Hallucination?",
    "options": [
      "A hardware GPU overheating failure",
      "When a generative AI model produces fluent, confident-sounding output that is factually false, fabricated, or ungrounded in source data",
      "An infinite loop in a Python script",
      "Visual distortion caused by low camera resolution"
    ],
    "correctAnswer": 1,
    "explanation": "Hallucinations occur when probabilistic language models generate plausible-sounding tokens that contradict factual reality or retrieved context.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 460,
    "question": "According to Bayes' Theorem, how is the posterior probability P(H \\mid E) of a hypothesis H given observed evidence E calculated?",
    "options": [
      "\\frac{P(E \\mid H) \\cdot P(H)}{P(E)}",
      "\\frac{P(H \\mid E) \\cdot P(E)}{P(H)}",
      "P(E \\mid H) + P(H) - P(E)",
      "\\frac{P(E)}{P(H)}"
    ],
    "correctAnswer": 0,
    "explanation": "Bayes' theorem updates prior belief P(H) with likelihood P(E \\mid H) normalized by marginal evidence P(E).",
    "subject": "Data Sciences"
  },
  {
    "id": 461,
    "question": "Which probability distribution models the number of discrete independent events (such as emergency 15 calls arriving at a dispatch center) occurring within a fixed interval of time or space at a known constant average rate \\lambda?",
    "options": [
      "Uniform Distribution",
      "Poisson Distribution",
      "Student's t-Distribution",
      "Beta Distribution"
    ],
    "correctAnswer": 1,
    "explanation": "The Poisson distribution P(X = k) = \\frac{\\lambda^k e^{-\\lambda}}{k!} models count arrivals over fixed time/space intervals.",
    "subject": "Data Sciences"
  },
  {
    "id": 462,
    "question": "What does the Central Limit Theorem (CLT) state?",
    "options": [
      "Every raw dataset is normally distributed",
      "Regardless of the underlying population distribution (with finite variance), the sampling distribution of the sample mean approaches a Normal distribution as the sample size n becomes sufficiently large",
      "Increasing sample size increases standard error",
      "The median is always equal to the mean"
    ],
    "correctAnswer": 1,
    "explanation": "CLT underpins parametric hypothesis testing and confidence intervals by guaranteeing Gaussian behavior of sample means for large n (typically n \\ge 30).",
    "subject": "Data Sciences"
  },
  {
    "id": 463,
    "question": "In statistical hypothesis testing, what is a Type I Error (\\alpha)?",
    "options": [
      "Failing to reject a false null hypothesis",
      "Rejecting a true null hypothesis (a False Positive finding)",
      "Using an overly large sample size",
      "Dividing by zero in ANOVA"
    ],
    "correctAnswer": 1,
    "explanation": "Type I error (\\alpha, significance level) occurs when we conclude an effect exists when in reality H_0 is true; Type II error (\\beta) is failing to reject a false H_0.",
    "subject": "Data Sciences"
  },
  {
    "id": 464,
    "question": "What does Statistical Power (1 - \\beta) of a hypothesis test represent?",
    "options": [
      "The probability of making a Type I error",
      "The probability that the test correctly rejects a false null hypothesis when a true effect actually exists",
      "The variance of the dependent variable",
      "The degrees of freedom in a Chi-Square test"
    ],
    "correctAnswer": 1,
    "explanation": "Power (1 - \\beta, conventionally targeted at \\ge 0.80) measures sensitivity to detect a genuine effect and increases with larger sample sizes and effect sizes.",
    "subject": "Data Sciences"
  },
  {
    "id": 465,
    "question": "Which statistical test is used to compare the means of three or more independent groups simultaneously without inflating the family-wise Type I error rate?",
    "options": [
      "Paired t-test",
      "One-Way ANOVA (Analysis of Variance)",
      "McNemar's Test",
      "Durbin-Watson Test"
    ],
    "correctAnswer": 1,
    "explanation": "One-Way ANOVA uses an F-statistic comparing between-group variance to within-group variance across k \\ge 3 groups.",
    "subject": "Data Sciences"
  },
  {
    "id": 466,
    "question": "In linear regression, what does the Coefficient of Determination (R^2) represent?",
    "options": [
      "The slope of the regression line",
      "The proportion of total variance in the dependent target variable explained by the independent predictor variables",
      "The correlation between two independent variables",
      "The p-value of the intercept"
    ],
    "correctAnswer": 1,
    "explanation": "R^2 = 1 - \\frac{SS_{res}}{SS_{tot}} \\in [0, 1] quantifies goodness-of-fit in terms of explained variance.",
    "subject": "Data Sciences"
  },
  {
    "id": 467,
    "question": "Why is Adjusted R^2 preferred over ordinary R^2 when comparing multiple regression models with different numbers of predictors?",
    "options": [
      "Ordinary R^2 can become negative",
      "Ordinary R^2 never decreases when arbitrary irrelevant predictors are added, whereas Adjusted R^2 penalizes unnecessary model complexity",
      "Adjusted R^2 ignores sample size",
      "Adjusted R^2 works only for logistic regression"
    ],
    "correctAnswer": 1,
    "explanation": "Adjusted R^2 increases only if a newly added predictor improves the model more than expected by chance.",
    "subject": "Data Sciences"
  },
  {
    "id": 468,
    "question": "What is Heteroscedasticity in regression analysis?",
    "options": [
      "When predictor variables are normally distributed",
      "When the variance of the regression residuals (errors) is non-constant across different levels of the independent variables",
      "When the intercept equals zero",
      "When the dataset contains duplicate primary keys"
    ],
    "correctAnswer": 1,
    "explanation": "Heteroscedasticity violates the OLS homoscedasticity assumption, causing biased standard errors and invalid confidence intervals.",
    "subject": "Data Sciences"
  },
  {
    "id": 469,
    "question": "Which loss function is most robust against extreme target outliers in regression tasks?",
    "options": [
      "Mean Squared Error (MSE)",
      "Mean Absolute Error (MAE) / Huber Loss",
      "Cross-Entropy Loss",
      "Hinge Loss"
    ],
    "correctAnswer": 1,
    "explanation": "Because MSE squares residuals, large outliers disproportionately dominate the gradient; MAE scales linearly with error magnitude and is far more outlier-resistant.",
    "subject": "Data Sciences"
  },
  {
    "id": 470,
    "question": "In k-Fold Cross-Validation, if a dataset of 1,000 records is evaluated using k = 5 folds, how many records are used for training in each fold iteration?",
    "options": [
      "200",
      "500",
      "800",
      "1,000"
    ],
    "correctAnswer": 2,
    "explanation": "In 5-fold CV, each fold holds out 1000 / 5 = 200 samples for validation and trains on the remaining 4 × 200 = 800 samples.",
    "subject": "Data Sciences"
  },
  {
    "id": 471,
    "question": "Which dimensionality reduction algorithm is non-linear and specifically designed to preserve local neighborhood similarities when visualizing high-dimensional embeddings in 2D or 3D?",
    "options": [
      "Linear Discriminant Analysis (LDA)",
      "t-SNE (t-Distributed Stochastic Neighbor Embedding)",
      "Ordinary Least Squares",
      "StandardScaler"
    ],
    "correctAnswer": 1,
    "explanation": "t-SNE converts pairwise Euclidean distances into conditional probabilities and minimizes KL-divergence to reveal local cluster structures visually.",
    "subject": "Data Sciences"
  },
  {
    "id": 472,
    "question": "In Apache Spark (a unified Big Data processing engine), what is the key performance advantage over traditional Hadoop MapReduce?",
    "options": [
      "Spark stores all data exclusively on magnetic tape",
      "Spark performs in-memory distributed computation using Directed Acyclic Graphs (DAGs), avoiding costly disk writes between intermediate stages",
      "Spark only runs on a single laptop core",
      "Spark replaces SQL with COBOL"
    ],
    "correctAnswer": 1,
    "explanation": "By caching intermediate datasets in cluster RAM and optimizing execution plans via DAGs, Spark runs iterative analytics up to 100x faster than disk-bound MapReduce.",
    "subject": "Data Sciences"
  },
  {
    "id": 473,
    "question": "What is a Data Lakehouse architecture?",
    "options": [
      "A physical server room built near a river",
      "A modern unified data platform combining the low-cost, open-format unstructured storage of a Data Lake with the ACID transactions, schema enforcement, and governance of a Data Warehouse",
      "A backup tape archive for MS Access files",
      "A network firewall appliance"
    ],
    "correctAnswer": 1,
    "explanation": "Technologies like Delta Lake, Apache Iceberg, and Apache Hudi bring warehouse ACID reliability directly onto open cloud object storage (Parquet files).",
    "subject": "Data Sciences"
  },
  {
    "id": 474,
    "question": "Why is Apache Parquet the preferred columnar file format for analytical Big Data queries over row-oriented CSV files?",
    "options": [
      "Parquet files are plain text readable in Notepad",
      "Columnar storage allows query engines to read only the required columns (projection pushdown) and achieve superior type-specific compression",
      "Parquet files do not support numeric data types",
      "CSV files require a Hadoop cluster to open"
    ],
    "correctAnswer": 1,
    "explanation": "Column-oriented layouts minimize disk I/O during analytical aggregations and compress homogeneous column values efficiently.",
    "subject": "Data Sciences"
  },
  {
    "id": 475,
    "question": "In A/B Testing (online controlled experimentation), why is Randomization of users into Control (A) and Treatment (B) groups essential?",
    "options": [
      "To ensure Group B always has twice as many users as Group A",
      "To eliminate selection bias and balance both observed and unobserved confounding variables across groups so causal attribution is valid",
      "To guarantee a statistically significant p-value",
      "To avoid collecting baseline metrics"
    ],
    "correctAnswer": 1,
    "explanation": "Random assignment isolates the treatment effect from external confounders, establishing causal inference.",
    "subject": "Data Sciences"
  },
  {
    "id": 476,
    "question": "Which correlation metric measures monotonic rank-order association between two variables without assuming linearity or normal distributions?",
    "options": [
      "Pearson's r",
      "Spearman's Rank Correlation (\\rho)",
      "Euclidean Distance",
      "Cosine Similarity"
    ],
    "correctAnswer": 1,
    "explanation": "Spearman's \\rho computes Pearson correlation on ranked values, capturing any strictly monotonic relationship and resisting outliers.",
    "subject": "Data Sciences"
  },
  {
    "id": 477,
    "question": "In Precision-Recall trade-offs for a binary classifier, if you lower the classification probability threshold from 0.50 to 0.20:",
    "options": [
      "Recall generally increases while Precision typically decreases",
      "Precision increases while Recall drops to zero",
      "Both Precision and Recall remain completely unchanged",
      "Accuracy always reaches 100%"
    ],
    "correctAnswer": 0,
    "explanation": "Lowering the decision threshold flags more instances as positive, capturing more true positives (higher Recall) at the cost of admitting more false positives (lower Precision).",
    "subject": "Data Sciences"
  },
  {
    "id": 478,
    "question": "What is Feature Hashing (the Hashing Trick) in high-cardinality categorical feature engineering?",
    "options": [
      "Encrypting sensitive PII columns with SHA-256",
      "Applying a hash function to map arbitrary categorical strings (such as millions of URLs or device IDs) into a fixed-size vector space without maintaining a vocabulary dictionary",
      "Deleting all text columns from a DataFrame",
      "Sorting rows alphabetically"
    ],
    "correctAnswer": 1,
    "explanation": "Feature hashing bounds memory footprint cleanly for streaming and high-cardinality text/categorical data at the minor trade-off of occasional hash collisions.",
    "subject": "Data Sciences"
  },
  {
    "id": 479,
    "question": "In Data Governance, what does PII stand for?",
    "options": [
      "Public Internet Infrastructure",
      "Personally Identifiable Information",
      "Primary Index Identifier",
      "Protocol Interface Integration"
    ],
    "correctAnswer": 1,
    "explanation": "PII includes any data (such as CNIC numbers, phone numbers, home addresses, or facial biometrics) that can identify a specific individual and requires strict privacy protection.",
    "subject": "Data Sciences"
  },
  {
    "id": 480,
    "question": "Which chart type is ideal for visualizing the joint distribution and potential linear or non-linear correlation between two continuous numerical variables?",
    "options": [
      "Pie Chart",
      "Scatter Plot",
      "Stacked Bar Chart",
      "Treemap"
    ],
    "correctAnswer": 1,
    "explanation": "Scatter plots display individual (x, y) coordinate pairs to reveal correlation patterns, clusters, and bivariate outliers.",
    "subject": "Data Sciences"
  },
  {
    "id": 481,
    "question": "Who was the first Chief Justice of the Federal Court (now Supreme Court) of Pakistan?",
    "options": [
      "Justice Alvin Robert Cornelius",
      "Sir Abdul Rashid",
      "Justice Muhammad Munir",
      "Justice Hamoodur Rahman"
    ],
    "correctAnswer": 1,
    "explanation": "Sir Mian Abdul Rashid served as the first Chief Justice of Pakistan from June 1949 to June 1954.",
    "subject": "General Knowledge"
  },
  {
    "id": 482,
    "question": "Which mountain peak in Pakistan is the second-highest mountain in the world at 8,611 meters (28,251 feet)?",
    "options": [
      "Nanga Parbat",
      "K2 (Mount Godwin-Austen / Chhogori)",
      "Broad Peak",
      "Gasherbrum I"
    ],
    "correctAnswer": 1,
    "explanation": "K2, located in the Karakoram Range on the Gilgit-Baltistan–Xinjiang border, is Earth's second-highest summit after Mount Everest.",
    "subject": "General Knowledge"
  },
  {
    "id": 483,
    "question": "The Objectives Resolution, which laid down the foundational ideological and democratic principles for Pakistan's future constitutions, was passed by the Constituent Assembly on:",
    "options": [
      "August 14, 1947",
      "March 12, 1949",
      "March 23, 1956",
      "August 14, 1973"
    ],
    "correctAnswer": 1,
    "explanation": "Moved by Prime Minister Liaquat Ali Khan, the Objectives Resolution was adopted on March 12, 1949, and later made a substantive part of the 1973 Constitution via Article 2-A.",
    "subject": "General Knowledge"
  },
  {
    "id": 484,
    "question": "Which river is known as the longest river entirely within or flowing through Pakistan, originating near Lake Manasarovar in Tibet and emptying into the Arabian Sea?",
    "options": [
      "River Jhelum",
      "River Indus",
      "River Chenab",
      "River Sutlej"
    ],
    "correctAnswer": 1,
    "explanation": "The Indus River (3,180 km) is Pakistan's primary lifeline river system.",
    "subject": "General Knowledge"
  },
  {
    "id": 485,
    "question": "Where is the headquarters of the Punjab Safe Cities Authority (PSCA) and its flagship Punjab Police Integrated Command, Control and Communication (PPIC^3) Center located?",
    "options": [
      "Rawalpindi",
      "Qurban Lines, Lahore",
      "Faisalabad",
      "Multan"
    ],
    "correctAnswer": 1,
    "explanation": "The flagship PPIC^3 center and PSCA headquarters are situated at Qurban Lines, Lahore.",
    "subject": "General Knowledge"
  },
  {
    "id": 486,
    "question": "Which dam in Pakistan is the largest earth-filled dam in the world by structural volume and sits on the Indus River in Khyber Pakhtunkhwa?",
    "options": [
      "Mangla Dam",
      "Tarbela Dam",
      "Warsak Dam",
      "Hub Dam"
    ],
    "correctAnswer": 1,
    "explanation": "Completed in 1976 in Haripur/Swabi, Tarbela Dam is the world's largest earth-filled dam.",
    "subject": "General Knowledge"
  },
  {
    "id": 487,
    "question": "In Pakistan's constitutional framework, which article establishes Urdu as the national language of Pakistan while making arrangements for its official use?",
    "options": [
      "Article 25",
      "Article 251",
      "Article 140-A",
      "Article 62"
    ],
    "correctAnswer": 1,
    "explanation": "Article 251 of the 1973 Constitution designates Urdu as the National Language of Pakistan.",
    "subject": "General Knowledge"
  },
  {
    "id": 488,
    "question": "Which Pakistani scientist shared the 1979 Nobel Prize in Physics for his foundational contributions to the Electroweak Unification Theory?",
    "options": [
      "Dr. Atta-ur-Rahman",
      "Dr. Abdus Salam",
      "Dr. Samar Mubarakmand",
      "Dr. Riazuddin"
    ],
    "correctAnswer": 1,
    "explanation": "Dr. Abdus Salam became Pakistan's first Nobel laureate in 1979 alongside Sheldon Glashow and Steven Weinberg.",
    "subject": "General Knowledge"
  },
  {
    "id": 489,
    "question": "Which pass connects Peshawar (Pakistan) with Jalalabad (Afghanistan) through the Spin Ghar mountains?",
    "options": [
      "Bolan Pass",
      "Khyber Pass",
      "Tochi Pass",
      "Gomal Pass"
    ],
    "correctAnswer": 1,
    "explanation": "The historic Khyber Pass links Peshawar Valley with Afghanistan's Nangarhar province.",
    "subject": "General Knowledge"
  },
  {
    "id": 490,
    "question": "In which year did Pakistan conduct its nuclear tests at Chagai Hills in Balochistan (Youm-e-Takbir)?",
    "options": [
      "May 28, 1996",
      "May 28, 1998",
      "May 11, 1998",
      "October 12, 1999"
    ],
    "correctAnswer": 1,
    "explanation": "Pakistan conducted five nuclear tests on May 28, 1998 (and a sixth on May 30), commemorated annually as Youm-e-Takbir.",
    "subject": "General Knowledge"
  },
  {
    "id": 491,
    "question": "Which organization serves as Pakistan's national telecommunications and ICT regulator responsible for licensing spectrum, SIM biometric verification policies, and telecom quality standards?",
    "options": [
      "PEMRA",
      "PTA (Pakistan Telecommunication Authority)",
      "NADRA",
      "NITB"
    ],
    "correctAnswer": 1,
    "explanation": "Established under the Pakistan Telecommunication (Re-organization) Act 1996, PTA regulates telecom operators, spectrum allocation, and digital consumer protection.",
    "subject": "General Knowledge"
  },
  {
    "id": 492,
    "question": "Which Pakistani federal authority maintains the centralized Citizen Biometric Database and issues Computerized National Identity Cards (CNICs) integrated with Safe City verification APIs?",
    "options": [
      "FIA",
      "NADRA (National Database and Registration Authority)",
      "FBR",
      "SECP"
    ],
    "correctAnswer": 1,
    "explanation": "NADRA manages Pakistan's biometric civil registry and identity verification infrastructure.",
    "subject": "General Knowledge"
  },
  {
    "id": 493,
    "question": "Which coastal port in Balochistan lies near the Strait of Hormuz and serves as the deep-sea maritime terminus of the China-Pakistan Economic Corridor (CPEC)?",
    "options": [
      "Port Qasim",
      "Gwadar Port",
      "Pasni Port",
      "Ormara Port"
    ],
    "correctAnswer": 1,
    "explanation": "Gwadar Port is a warm-water deep-sea port on the Arabian Sea coast of Balochistan.",
    "subject": "General Knowledge"
  },
  {
    "id": 494,
    "question": "What is the total number of districts in Punjab province (following recent administrative divisions including Murree, Talagang, Kot Addu, Wazirabad, and Taunsa)?",
    "options": [
      "36",
      "41",
      "32",
      "45"
    ],
    "correctAnswer": 1,
    "explanation": "Punjab expanded from 36 to 41 districts across 10 administrative divisions.",
    "subject": "General Knowledge"
  },
  {
    "id": 495,
    "question": "Which international financial institution is headquartered in Washington, D.C., and provides balance-of-payments stabilization programs and economic surveillance to member nations?",
    "options": [
      "Asian Development Bank (ADB)",
      "International Monetary Fund (IMF)",
      "Bank for International Settlements (BIS)",
      "Islamic Development Bank (IsDB)"
    ],
    "correctAnswer": 1,
    "explanation": "The IMF is headquartered in Washington, D.C. (ADB is in Manila; IsDB is in Jeddah).",
    "subject": "General Knowledge"
  },
  {
    "id": 496,
    "question": "Which Pakistani national hero received the first Nishan-e-Haider for his supreme gallantry during the 1947–1948 Kashmir War?",
    "options": [
      "Major Tufail Muhammad",
      "Captain Raja Muhammad Sarwar",
      "Major Aziz Bhatti",
      "Pilot Officer Rashid Minhas"
    ],
    "correctAnswer": 1,
    "explanation": "Captain Raja Muhammad Sarwar Shaheed was awarded Pakistan's highest military gallantry award, Nishan-e-Haider, for his action in Uri sector in July 1948.",
    "subject": "General Knowledge"
  },
  {
    "id": 497,
    "question": "What is the name of the famous salt mine in Jhelum District, Punjab, which is the second-largest salt mine in the world?",
    "options": [
      "Warcha Salt Mine",
      "Khewra Salt Mine",
      "Kalabagh Salt Mine",
      "Bahadurkhel Salt Mine"
    ],
    "correctAnswer": 1,
    "explanation": "Khewra Salt Mine in the Salt Range of Pind Dadan Khan, Jhelum, is globally renowned for Himalayan pink rock salt.",
    "subject": "General Knowledge"
  },
  {
    "id": 498,
    "question": "Which international treaty aims to limit global warming to well below 2^\\circC (preferably 1.5^\\circC) compared to pre-industrial levels?",
    "options": [
      "Kyoto Protocol",
      "Paris Agreement (2015)",
      "Montreal Protocol",
      "Geneva Convention"
    ],
    "correctAnswer": 1,
    "explanation": "Adopted at COP21 in December 2015, the Paris Agreement governs global climate change mitigation and adaptation.",
    "subject": "General Knowledge"
  },
  {
    "id": 499,
    "question": "Who composed the music of Pakistan's National Anthem (*Qaumi Tarana*) in 1949?",
    "options": [
      "Hafeez Jalandhari",
      "Ahmad Ghulamali Chagla",
      "Sohail Rana",
      "Nusrat Fateh Ali Khan"
    ],
    "correctAnswer": 1,
    "explanation": "Ahmad G. Chagla composed the musical score in 1949, and Hafeez Jalandhari wrote the lyrics in 1952.",
    "subject": "General Knowledge"
  },
  {
    "id": 500,
    "question": "Which international body maintains the global registry of IP address blocks and root DNS zones via its IANA (Internet Assigned Numbers Authority) function?",
    "options": [
      "ITU",
      "ICANN (Internet Corporation for Assigned Names and Numbers)",
      "IEEE",
      "W3C"
    ],
    "correctAnswer": 1,
    "explanation": "ICANN coordinates unique internet identifiers globally, overseeing IP address allocation (through RIRs like APNIC) and the Domain Name System root zone.",
    "subject": "General Knowledge"
  },
  {
    "id": 501,
    "question": "In optical fiber transmission, which wavelength window experiences the lowest attenuation in standard silica single-mode fiber (approximately 0.2 dB/km) and is universally used for long-haul DWDM networks?",
    "options": [
      "850 nm (First Window)",
      "1310 nm (Second Window)",
      "1550 nm (Third Window / C-Band)",
      "650 nm (Visible Red Window)"
    ],
    "correctAnswer": 2,
    "explanation": "The 1550 nm C-band exhibits minimal Rayleigh scattering and infrared absorption loss (approximately 0.18–0.20 dB/km) and aligns with Erbium-Doped Fiber Amplifiers (EDFAs).",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 502,
    "question": "Which optical device amplifies weak 1550 nm optical signals directly in the optical domain without converting them into electrical signals first?",
    "options": [
      "PIN Photodiode",
      "EDFA (Erbium-Doped Fiber Amplifier)",
      "Mach-Zehnder Modulator",
      "Optical Time-Domain Reflectometer (OTDR)"
    ],
    "correctAnswer": 1,
    "explanation": "EDFAs pump erbium-doped fiber sections with a 980 nm or 1480 nm laser to amplify multiple DWDM wavelengths simultaneously in the optical domain.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 503,
    "question": "What is the primary purpose of an OTDR (Optical Time-Domain Reflectometer) in maintaining Safe City fiber-optic camera rings?",
    "options": [
      "To encrypt video frames over GPON",
      "To inject optical pulses and measure Rayleigh backscattering and Fresnel reflections to locate fiber breaks, bends, and splice losses",
      "To convert analog CCTV signals into IP packets",
      "To assign VLAN IDs to optical line terminals"
    ],
    "correctAnswer": 1,
    "explanation": "An OTDR characterizes optical fiber attenuation profiles and pinpoints the exact distance to splices, connectors, and fiber cuts.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 504,
    "question": "In GPON (Gigabit Passive Optical Network) architectures widely deployed for Safe City street-level camera backhaul, which component sits at the central office/exchange and connects to passive optical splitters?",
    "options": [
      "ONT / ONU",
      "OLT (Optical Line Terminal)",
      "DSLAM",
      "BSC (Base Station Controller)"
    ],
    "correctAnswer": 1,
    "explanation": "The OLT resides at the central aggregation node and communicates over passive unpowered splitters to multiple field ONUs/ONTs near camera poles.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 505,
    "question": "In RF and microwave link engineering, what is the Fresnel Zone?",
    "options": [
      "The dead zone directly beneath an omnidirectional antenna",
      "A series of concentric ellipsoidal regions between the transmitter and receiver antennas that must remain largely free of obstructions to prevent phase-canceling diffraction losses",
      "The thermal noise floor of a low-noise amplifier",
      "The frequency guard band between adjacent FM radio stations"
    ],
    "correctAnswer": 1,
    "explanation": "Obstructions intruding into more than 20–40% of the first Fresnel zone cause destructive phase interference and severe signal attenuation even when visual line-of-sight exists.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 506,
    "question": "In radio communications, if a transmitter outputs 1 Watt (30 dBm) into an antenna with 10 dBi gain over a path with 100 dB free-space path loss (ignoring cable losses), what is the received signal power in dBm?",
    "options": [
      "-60 dBm",
      "-70 dBm",
      "-90 dBm",
      "-110 dBm"
    ],
    "correctAnswer": 0,
    "explanation": "Using the link budget equation: P_{rx} = P_{tx} + G_{tx} - L_{path} = 30 dBm + 10 dBi - 100 dB = -60 dBm.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 507,
    "question": "Which TETRA / DMR (Digital Mobile Radio) voice codec standard is widely used in mission-critical police two-way digital radio systems for intelligible low-bitrate speech compression?",
    "options": [
      "MP3",
      "AMBE+2 / ACELP",
      "FLAC",
      "PCM-64"
    ],
    "correctAnswer": 1,
    "explanation": "Algebraic Code-Excited Linear Prediction (ACELP, used in TETRA) and AMBE+2 (used in DMR/P25) compress voice down to approximately 2.4–4.8 kbps with strong error resilience.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 508,
    "question": "In TCP/IP networking, what is the Three-Way Handshake sequence used to establish a reliable TCP connection?",
    "options": [
      "SYN → ACK → FIN",
      "SYN → SYN-ACK → ACK",
      "HELLO → SYN → OK",
      "RST → SYN → ACK"
    ],
    "correctAnswer": 1,
    "explanation": "The client sends SYN, the server responds with SYN-ACK, and the client completes synchronization with ACK.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 509,
    "question": "Which TCP vulnerability occurs when an attacker floods a server with half-open connections (SYN packets with spoofed source IPs) without ever sending the final ACK, exhausting the server's connection backlog table?",
    "options": [
      "Smurf Attack",
      "TCP SYN Flood Attack",
      "ARP Spoofing",
      "DNS Cache Poisoning"
    ],
    "correctAnswer": 1,
    "explanation": "A SYN flood consumes kernel TCB (Transmission Control Block) memory with incomplete handshakes; SYN cookies mitigate this attack.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 510,
    "question": "What is the purpose of DHCP Snooping on enterprise Layer 2 switches?",
    "options": [
      "To accelerate DHCP lease renewals",
      "To prevent rogue/unauthorized DHCP servers from distributing malicious IP/gateway configurations by classifying switch ports as trusted or untrusted",
      "To convert IPv4 DHCP packets into IPv6",
      "To assign static MAC addresses to routers"
    ],
    "correctAnswer": 1,
    "explanation": "DHCP snooping drops DHCP Offer and ACK messages arriving on untrusted access ports while building a binding table for Dynamic ARP Inspection (DAI).",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 511,
    "question": "Which Layer 2 security mechanism validates ARP packets against the DHCP snooping binding database to block Man-in-the-Middle ARP spoofing attacks?",
    "options": [
      "Port Security",
      "Dynamic ARP Inspection (DAI)",
      "802.1X EAP",
      "BPDU Guard"
    ],
    "correctAnswer": 1,
    "explanation": "DAI intercepts ARP requests/replies on untrusted ports and drops any packet whose IP-to-MAC mapping violates the trusted DHCP snooping binding table.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 512,
    "question": "In Quality of Service (QoS) for VoIP and live video traffic over IP networks, which Differentiated Services (DiffServ) DSCP marking is universally recommended for ultra-low-latency voice media (EF)?",
    "options": [
      "Best Effort (BE / DSCP 0)",
      "Expedited Forwarding (EF / DSCP 46)",
      "Assured Forwarding (AF11 / DSCP 10)",
      "Class Selector 1 (CS1 / DSCP 8)"
    ],
    "correctAnswer": 1,
    "explanation": "Expedited Forwarding (EF, DSCP 46) places voice packets into a strict priority queue to minimize delay, jitter, and packet loss.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 513,
    "question": "What is the maximum transmission unit (MTU) payload size of a standard untagged Ethernet II frame?",
    "options": [
      "512 bytes",
      "1,500 bytes",
      "4,096 bytes",
      "9,000 bytes"
    ],
    "correctAnswer": 1,
    "explanation": "Standard Ethernet II carries an MTU of 1,500 bytes (excluding the 14-byte header and 4-byte FCS; 9,000 bytes applies to Jumbo Frames).",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 514,
    "question": "Which network protocol uses UDP port 514 (or TCP/TLS 6514) to forward system and security event logs from routers, firewalls, and servers to a centralized SIEM collector?",
    "options": [
      "NTP",
      "Syslog",
      "TFTP",
      "SNMP"
    ],
    "correctAnswer": 1,
    "explanation": "Syslog standardizes severity levels (0 Emergency to 7 Debug) and transports log messages to centralized monitoring/SIEM platforms.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 515,
    "question": "Why is NTP (Network Time Protocol) synchronization critical across all Safe City cameras, NVR servers, and CAD dispatch consoles?",
    "options": [
      "To reduce video bitrate",
      "To ensure accurate, forensically admissible timestamps across distributed devices when reconstructing incident timelines",
      "To prevent IP address collisions",
      "To balance CPU core temperatures"
    ],
    "correctAnswer": 1,
    "explanation": "Sub-millisecond clock synchronization via NTP ensures events recorded across disparate cameras and call logs correlate accurately in investigations and court evidence.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 516,
    "question": "In relational databases, which type of database recovery technique writes modified data pages to a new physical location on disk while keeping the original shadow pages intact until transaction commit?",
    "options": [
      "Write-Ahead Logging (WAL)",
      "Shadow Paging",
      "ARIES Fuzzy Checkpointing",
      "Two-Phase Commit"
    ],
    "correctAnswer": 1,
    "explanation": "Shadow paging maintains a shadow page table pointing to unmodified pre-transaction pages, enabling atomic commit by switching the current page table pointer.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 517,
    "question": "Under the Write-Ahead Logging (WAL) protocol in DBMS recovery, what strict rule must be obeyed before a modified data page is flushed to non-volatile disk storage?",
    "options": [
      "All indexes must be rebuilt",
      "The corresponding undo/redo log records must be flushed to stable log storage before the dirty data page is written to disk",
      "The database must enter read-only mode",
      "All active users must log out"
    ],
    "correctAnswer": 1,
    "explanation": "WAL guarantees atomicity and durability by ensuring log records describing a change reach stable storage prior to the modified data block itself.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 518,
    "question": "In SQL, what is the difference between UNION and UNION ALL?",
    "options": [
      "UNION combines columns horizontally; UNION ALL combines rows vertically",
      "UNION removes duplicate rows (requiring a sort/distinct step), whereas UNION ALL retains all rows including duplicates and executes faster",
      "UNION works only on numeric columns",
      "UNION ALL requires a foreign key relationship"
    ],
    "correctAnswer": 1,
    "explanation": "UNION performs duplicate elimination, while UNION ALL concatenates result sets directly without deduplication overhead.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 519,
    "question": "Which SQL constraint ensures that every value in a column (or set of columns) is unique across all rows, while still allowing NULL values (unlike a PRIMARY KEY)?",
    "options": [
      "CHECK",
      "UNIQUE",
      "FOREIGN KEY",
      "DEFAULT"
    ],
    "correctAnswer": 1,
    "explanation": "A UNIQUE constraint enforces uniqueness across non-null values and permits NULL entries, whereas a PRIMARY KEY enforces both UNIQUE and NOT NULL.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 520,
    "question": "In Data Warehousing dimensional modeling, which schema design features a central Fact Table surrounded directly by denormalized Dimension Tables, resembling a star?",
    "options": [
      "Snowflake Schema",
      "Star Schema",
      "Galaxy Schema",
      "Entity-Attribute-Value Schema"
    ],
    "correctAnswer": 1,
    "explanation": "The Star Schema minimizes join depth for OLAP queries by keeping dimension tables denormalized around a central quantitative fact table (whereas Snowflake normalizes dimensions into sub-tables).",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 521,
    "question": "In Operating Systems, what is Priority Inversion, and how is it classically resolved in real-time operating systems?",
    "options": [
      "When a high-priority task is indirectly preempted by a medium-priority task because a low-priority task holds a needed lock; resolved via Priority Inheritance Protocol",
      "When two processes have identical PIDs; resolved by rebooting",
      "When a background thread uses 100% disk I/O; resolved by defragmentation",
      "When round-robin quantum is set to zero; resolved by FCFS"
    ],
    "correctAnswer": 0,
    "explanation": "Priority inheritance temporarily elevates the low-priority lock-holder's priority to that of the highest-priority blocked waiter so it finishes quickly and releases the lock.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 522,
    "question": "Which memory allocation strategy in dynamic storage management searches the free list and allocates the smallest free hole that is large enough to satisfy the request?",
    "options": [
      "First Fit",
      "Best Fit",
      "Worst Fit",
      "Next Fit"
    ],
    "correctAnswer": 1,
    "explanation": "Best Fit minimizes wasted space per allocation by choosing the tightest-fitting free block, though it often leaves tiny unusable external fragments.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 523,
    "question": "In Unix/Linux file systems (such as ext4), what metadata structure stores a file's permissions, ownership, size, timestamps, and pointers to disk data blocks—but not the file's name?",
    "options": [
      "Superblock",
      "Inode (Index Node)",
      "Boot Sector",
      "File Allocation Table"
    ],
    "correctAnswer": 1,
    "explanation": "Inodes store all file metadata and block pointers indexed by an inode number; directory entries map human-readable filenames to inode numbers.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 524,
    "question": "What happens in Linux when you create a Hard Link versus a Symbolic (Soft) Link to a file, and the original filename is deleted (rm)?",
    "options": [
      "Both links break immediately",
      "The hard link continues to access the intact file data because the inode link count is still \\ge 1, whereas the symbolic link becomes a broken dangling pointer",
      "The symbolic link keeps the data alive, while the hard link breaks",
      "Both links automatically delete themselves"
    ],
    "correctAnswer": 1,
    "explanation": "Hard links point directly to the underlying inode; disk blocks are reclaimed only when the inode's link count drops to zero and no process holds the file open.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 525,
    "question": "What is the time complexity of finding the Strongly Connected Components (SCCs) of a directed graph G = (V, E) using Kosaraju's or Tarjan's algorithm?",
    "options": [
      "O(V + E)",
      "O(V^2)",
      "O(E \\log V)",
      "O(V^3)"
    ],
    "correctAnswer": 0,
    "explanation": "Both Kosaraju's two-pass DFS and Tarjan's single-pass low-link DFS identify all SCCs in linear O(V + E) time.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 526,
    "question": "Which algorithm computes all-pairs shortest paths in a weighted directed graph in O(V^3) time using dynamic programming?",
    "options": [
      "Dijkstra's Algorithm",
      "Floyd-Warshall Algorithm",
      "Prim's Algorithm",
      "Kruskal's Algorithm"
    ],
    "correctAnswer": 1,
    "explanation": "Floyd-Warshall iteratively considers every vertex k \\in \\{1..V\\} as an intermediate vertex to update shortest distances between all pairs (i, j) in O(V^3) time.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 527,
    "question": "What is the amortized time complexity of performing push or append onto a dynamically resizing array (such as std::vector in C++ or list in Python) that doubles its capacity when full?",
    "options": [
      "O(1)",
      "O(\\log n)",
      "O(n)",
      "O(n^2)"
    ],
    "correctAnswer": 0,
    "explanation": "By geometric capacity doubling (1, 2, 4, 8, \\dots, n), the total copy cost across n insertions is \\sum_{i=0}^{\\log n} 2^i < 2n, giving O(1) amortized time per insertion.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 528,
    "question": "Which data structure supports prefix-based string lookups and autocomplete suggestions in O(L) time, where L is the length of the query string, independent of the dictionary size?",
    "options": [
      "Binary Search Tree",
      "Trie (Prefix Tree)",
      "Min-Heap",
      "Circular Queue"
    ],
    "correctAnswer": 1,
    "explanation": "A Trie branches character-by-character along paths from the root, enabling O(L) prefix searches and auto-completion.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 529,
    "question": "In Object-Oriented Design, which structural design pattern allows incompatible interfaces to work together by wrapping an existing class with a new interface expected by the client?",
    "options": [
      "Adapter Pattern",
      "Builder Pattern",
      "Prototype Pattern",
      "Flyweight Pattern"
    ],
    "correctAnswer": 0,
    "explanation": "The Adapter (Wrapper) pattern translates calls from a client-expected interface into calls on an incompatible legacy or third-party interface.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 530,
    "question": "Which creational design pattern separates the construction of a complex object from its representation so that the same construction process can create different representations step-by-step?",
    "options": [
      "Singleton",
      "Builder Pattern",
      "Facade Pattern",
      "Proxy Pattern"
    ],
    "correctAnswer": 1,
    "explanation": "The Builder pattern constructs complex objects incrementally (avoiding telescoping constructors) before returning the finalized product.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 531,
    "question": "In Software Engineering, what is Regression Testing?",
    "options": [
      "Testing only the user interface colors",
      "Re-running previously passed functional and non-functional tests after code modifications to ensure new changes have not introduced unintended defects into existing features",
      "Predicting future software costs using linear regression",
      "Testing software exclusively on end-user mobile phones"
    ],
    "correctAnswer": 1,
    "explanation": "Regression testing verifies that bug fixes, refactoring, or feature additions have not broken previously working functionality.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 532,
    "question": "Which software process model explicitly incorporates Risk Analysis at every iterative cycle (Objective setting, Risk assessment, Development/Validation, Planning)?",
    "options": [
      "Waterfall Model",
      "Spiral Model (Boehm's Model)",
      "V-Model",
      "Big Bang Model"
    ],
    "correctAnswer": 1,
    "explanation": "Barry Boehm's Spiral Model combines iterative prototyping with systematic risk identification and mitigation in each quadrant loop.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 533,
    "question": "In Capability Maturity Model Integration (CMMI), what are the five maturity levels in ascending order from Level 1 to Level 5?",
    "options": [
      "Initial, Managed, Defined, Quantitatively Managed, Optimizing",
      "Planned, Coded, Tested, Deployed, Retired",
      "Ad-hoc, Agile, Scrum, Kanban, DevOps",
      "Basic, Standard, Intermediate, Advanced, Expert"
    ],
    "correctAnswer": 0,
    "explanation": "CMMI Staged Representation defines Levels 1–5 as: 1. Initial, 2. Managed, 3. Defined, 4. Quantitatively Managed, and 5. Optimizing.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 534,
    "question": "In Theory of Computation, which class of formal languages is recognized by a Deterministic Finite Automaton (DFA) and generated by Regular Expressions?",
    "options": [
      "Context-Free Languages",
      "Regular Languages (Type-3 in Chomsky Hierarchy)",
      "Context-Sensitive Languages",
      "Recursively Enumerable Languages"
    ],
    "correctAnswer": 1,
    "explanation": "DFAs, NFAs, and Regular Expressions are mathematically equivalent formalisms defining Regular Languages.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 535,
    "question": "Which abstract computational machine adds an unbounded LIFO stack to a finite state automaton, enabling it to recognize Context-Free Languages (such as balanced parentheses and programming language syntax)?",
    "options": [
      "Turing Machine",
      "Pushdown Automaton (PDA)",
      "Mealy Machine",
      "Moore Machine"
    ],
    "correctAnswer": 1,
    "explanation": "A Pushdown Automaton (PDA) uses an auxiliary stack to recognize Type-2 Context-Free Grammars.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 536,
    "question": "In Cybersecurity, what is a Zero-Day Vulnerability?",
    "options": [
      "A bug discovered on January 1st",
      "A previously unknown software security flaw for which the vendor has had zero days to create or distribute a patch, leaving systems exposed to active exploitation",
      "A password that expires in 24 hours",
      "A firewall rule that blocks all traffic"
    ],
    "correctAnswer": 1,
    "explanation": "Zero-day flaws are unknown to the software vendor and lack official patches at the time of discovery or exploitation.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 537,
    "question": "Which authentication mechanism combines something the user knows (password), something the user has (hardware token/authenticator app), and/or something the user is (fingerprint/iris)?",
    "options": [
      "Single Sign-On (SSO)",
      "Multi-Factor Authentication (MFA)",
      "Role-Based Access Control (RBAC)",
      "CAPTCHA"
    ],
    "correctAnswer": 1,
    "explanation": "MFA requires credentials from at least two independent authentication categories (knowledge, possession, inherence).",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 538,
    "question": "What is Steganography?",
    "options": [
      "Breaking RSA keys using prime factorization",
      "The practice of concealing secret messages or files inside an ordinary, non-secret carrier medium (such as an image, audio, or video file) so the very existence of the message is hidden",
      "Hashing passwords with bcrypt",
      "Scanning open ports on a firewall"
    ],
    "correctAnswer": 1,
    "explanation": "Unlike cryptography (which scrambles message content visibly), steganography hides the existence of the communication itself within benign carriers (e.g., LSB pixel manipulation).",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 539,
    "question": "In Digital Logic Design, which combinational circuit converts 2^n input lines into an n-bit binary code output (for example, an 8-to-3 line circuit)?",
    "options": [
      "Decoder",
      "Encoder",
      "Multiplexer",
      "Demultiplexer"
    ],
    "correctAnswer": 1,
    "explanation": "An encoder compresses 2^n active input lines into an n-bit binary representation (the inverse of a decoder).",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 540,
    "question": "How many flip-flops are required to construct a MOD-64 asynchronous or synchronous binary counter?",
    "options": [
      "5",
      "6",
      "8",
      "64"
    ],
    "correctAnswer": 1,
    "explanation": "Each flip-flop stores 1 bit; 2^6 = 64 distinct states (0 through 63), requiring 6 flip-flops.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 541,
    "question": "In Computer Architecture, what is SIMD (Single Instruction, Multiple Data) in Flynn's Taxonomy?",
    "options": [
      "Multiple processors executing completely different programs on separate memories",
      "A single control unit broadcasting the same instruction simultaneously to multiple processing elements operating on different data elements (used in GPUs and AVX vector units)",
      "A single processor executing one instruction on a single scalar value",
      "A fault-tolerant triple-modular redundant CPU"
    ],
    "correctAnswer": 1,
    "explanation": "SIMD exploits data-level parallelism (such as pixel array math or matrix multiplication) by applying one instruction across a vector of data elements concurrently.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 542,
    "question": "What is the primary purpose of RAID 10 (1+0) in mission-critical database servers?",
    "options": [
      "Maximum disk capacity with zero redundancy",
      "Combining mirrored pairs (RAID 1) striped together (RAID 0) to deliver both high random read/write IOPS performance and rapid rebuild fault tolerance",
      "Storing parity on a single dedicated drive",
      "Compressing archival files onto tape"
    ],
    "correctAnswer": 1,
    "explanation": "RAID 10 stripes data across mirrored disk pairs, offering fast IOPS without parity calculation penalties and surviving multiple drive failures as long as both drives in the same mirror pair do not fail simultaneously.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 543,
    "question": "In Linux, which command searches recursively for a regular expression text pattern inside files?",
    "options": [
      "find",
      "grep -rn",
      "awk",
      "tar"
    ],
    "correctAnswer": 1,
    "explanation": "grep -rn \"pattern\" /path recursively searches file contents and displays matching line numbers.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 544,
    "question": "Which Linux signal sent via kill -9 <PID> (SIGKILL) forces immediate kernel termination of a process and cannot be caught, blocked, or ignored by the application?",
    "options": [
      "SIGINT (2)",
      "SIGTERM (15)",
      "SIGKILL (9)",
      "SIGHUP (1)"
    ],
    "correctAnswer": 2,
    "explanation": "Unlike SIGTERM (15), which requests graceful shutdown, SIGKILL (9) is handled directly by the OS kernel to terminate an unresponsive process immediately.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 545,
    "question": "In Cloud Computing and Microservices, what is an API Gateway?",
    "options": [
      "A physical fiber patch panel",
      "A single entry-point reverse proxy that handles request routing, rate limiting, authentication/JWT validation, and protocol translation for backend microservices",
      "A local SQLite database driver",
      "A desktop antivirus client"
    ],
    "correctAnswer": 1,
    "explanation": "An API Gateway decouples external clients from internal microservice topologies while enforcing cross-cutting concerns like throttling and auth.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 546,
    "question": "What is Idempotency in distributed systems and message queues?",
    "options": [
      "Processing every message at most once by dropping half the traffic",
      "The property that executing an operation multiple times produces the exact same system state as executing it once, preventing duplicate side effects upon retries",
      "Encrypting messages with symmetric keys",
      "Compressing JSON payloads with Brotli"
    ],
    "correctAnswer": 1,
    "explanation": "Idempotent consumers (e.g., deduplicating by unique incident_id) allow safe network retries under at-least-once delivery guarantees.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 547,
    "question": "In telecommunications, what does VoLTE stand for, and over which network architecture does it carry voice calls?",
    "options": [
      "Voice over Long-Term Evolution; carries packet-switched voice over 4G LTE IP networks using IMS (IP Multimedia Subsystem)",
      "Video over Local Telephone Exchange; uses analog copper lines",
      "Virtual Optical Line Transmission Engine; uses submarine cables",
      "Voice over Legacy Trunk Equipment; uses 2G circuit switching"
    ],
    "correctAnswer": 0,
    "explanation": "VoLTE transmits high-definition voice as IP packets over 4G LTE via IMS, eliminating Circuit-Switched Fallback (CSFB) to 2G/3G.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 548,
    "question": "Which electromagnetic wave propagation mode relies on reflection/refraction from ionized layers of the Earth's upper atmosphere (Ionosphere) to achieve long-distance beyond-line-of-sight HF radio communication?",
    "options": [
      "Ground Wave Propagation",
      "Sky Wave Propagation",
      "Space Wave (Line-of-Sight) Propagation",
      "Tropospheric Ducting"
    ],
    "correctAnswer": 1,
    "explanation": "Sky wave propagation bounces High Frequency (3–30 MHz) radio waves off the ionosphere back to Earth over hundreds or thousands of kilometers.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 549,
    "question": "In digital modulation, how many bits per symbol are encoded by 64-QAM (Quadrature Amplitude Modulation)?",
    "options": [
      "4 bits",
      "6 bits",
      "8 bits",
      "16 bits"
    ],
    "correctAnswer": 1,
    "explanation": "Since 2^6 = 64 constellation points, each 64-QAM symbol represents \\log_2(64) = 6 bits.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 550,
    "question": "What is the main drawback of higher-order modulation schemes like 256-QAM or 1024-QAM compared to QPSK?",
    "options": [
      "Lower spectral efficiency",
      "Closer spacing of constellation points requires a significantly higher Signal-to-Noise Ratio (SNR) to avoid symbol decoding errors",
      "Inability to work with OFDM",
      "Higher carrier frequency requirement"
    ],
    "correctAnswer": 1,
    "explanation": "Packing more bits into the same amplitude-phase plane shrinks Euclidean distance between symbols, making higher-order QAM much more sensitive to noise and distortion.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 551,
    "question": "Which protocol is used to automatically discover directly connected neighboring network devices (such as IP phones, wireless APs, and switches) at Layer 2 in a vendor-neutral IEEE standard manner?",
    "options": [
      "CDP (Cisco Discovery Protocol)",
      "LLDP (Link Layer Discovery Protocol — IEEE 802.1AB)",
      "OSPF",
      "BGP"
    ],
    "correctAnswer": 1,
    "explanation": "LLDP (IEEE 802.1AB) is the open vendor-neutral Layer 2 neighbor discovery protocol (unlike proprietary CDP).",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 552,
    "question": "In network troubleshooting, if a host can ping 127.0.0.1 and its own LAN IP address, can ping another host on the same VLAN, but cannot reach hosts on remote subnets, which configuration parameter is most likely missing or incorrect?",
    "options": [
      "Subnet Mask",
      "Default Gateway",
      "NIC MAC Address",
      "Switch Port Speed"
    ],
    "correctAnswer": 1,
    "explanation": "Local subnet communication succeeds without a router, whereas off-subnet traffic requires a valid Default Gateway IP address.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 553,
    "question": "Which HTTP/2 feature eliminates application-layer Head-of-Line (HoL) blocking present in HTTP/1.1 by allowing multiple concurrent requests and responses to be interleaved over a single TCP connection?",
    "options": [
      "Chunked Transfer Encoding",
      "Stream Multiplexing over Binary Framing",
      "Long Polling",
      "Basic Authentication"
    ],
    "correctAnswer": 1,
    "explanation": "HTTP/2 splits communications into independent bidirectional streams of binary frames multiplexed over one TCP connection (and HTTP/3 moves to QUIC/UDP to eliminate TCP-level HoL blocking too).",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 554,
    "question": "In Database Management Systems, what is Denormalization, and when is it intentionally applied?",
    "options": [
      "Deleting foreign keys by accident",
      "Deliberately introducing controlled redundancy into a normalized schema to reduce expensive multi-table joins and accelerate read-heavy reporting/OLAP queries",
      "Encrypting primary keys",
      "Converting a relational table into flat text files"
    ],
    "correctAnswer": 1,
    "explanation": "Denormalization trades increased storage and write maintenance for faster read query performance in analytical or high-throughput read workloads.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 555,
    "question": "Which SQL operator checks whether a subquery returns at least one row, short-circuiting as soon as the first matching tuple is found?",
    "options": [
      "IN",
      "EXISTS",
      "BETWEEN",
      "LIKE"
    ],
    "correctAnswer": 1,
    "explanation": "EXISTS returns TRUE immediately upon finding the first row in the correlated subquery, often outperforming IN on large subquery sets.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 556,
    "question": "In Operating Systems, what is a Race Condition?",
    "options": [
      "Two CPUs competing in a benchmark test",
      "A concurrency bug where the final outcome depends unpredictably on the relative execution timing/interleaving of multiple threads accessing shared mutable state without proper synchronization",
      "A process running faster than its parent",
      "A network packet arriving before its ACK"
    ],
    "correctAnswer": 1,
    "explanation": "Race conditions occur when unsynchronized concurrent reads/writes interleave unpredictably on shared variables or resources.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 557,
    "question": "Which algorithm solves the All-Pairs Shortest Path problem faster than Floyd-Warshall on sparse graphs by reweighting edges (using Bellman-Ford) and running Dijkstra from every vertex?",
    "options": [
      "Prim's Algorithm",
      "Johnson's Algorithm",
      "Kruskal's Algorithm",
      "Ford-Fulkerson Algorithm"
    ],
    "correctAnswer": 1,
    "explanation": "Johnson's algorithm eliminates negative edge weights via potential functions in O(VE) and runs Dijkstra V times in O(V^2 \\log V + VE), beating O(V^3) on sparse graphs.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 558,
    "question": "In Data Structures, what is a Bloom Filter?",
    "options": [
      "A lossless image compression format",
      "A space-efficient probabilistic data structure used to test whether an element is a member of a set—allowing false positives, but never false negatives",
      "A balanced binary search tree",
      "A sorting algorithm for linked lists"
    ],
    "correctAnswer": 1,
    "explanation": "Bloom filters map elements via k hash functions onto a compact bit array; if any bit is 0, the element is definitely absent (zero false negatives).",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 559,
    "question": "In Software Engineering, what is Technical Debt?",
    "options": [
      "Unpaid cloud hosting invoices",
      "The implied future cost of additional rework caused by choosing an expedient, suboptimal design or quick workaround now instead of a cleaner, maintainable solution",
      "The depreciation of server hardware over 5 years",
      "Software licensing fees owed to vendors"
    ],
    "correctAnswer": 1,
    "explanation": "Technical debt accumulates when shortcuts in architecture, testing, or code quality slow down future development velocity until refactored.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 560,
    "question": "Which black-box software testing technique partitions input domains into valid and invalid classes under the assumption that all values within a partition behave similarly?",
    "options": [
      "Statement Coverage",
      "Equivalence Class Partitioning",
      "Mutation Testing",
      "Fuzzing"
    ],
    "correctAnswer": 1,
    "explanation": "Equivalence partitioning reduces redundant test cases by selecting representative test inputs from each behavioral equivalence class (often paired with Boundary Value Analysis).",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 561,
    "question": "In Information Security, what is the difference between Authentication and Authorization?",
    "options": [
      "Authentication determines what permissions a user has; Authorization verifies who the user is",
      "Authentication verifies the identity of a user/entity; Authorization determines what resources and actions that authenticated identity is permitted to access",
      "Both terms mean encrypting network traffic",
      "Authentication applies only to databases; Authorization applies only to routers"
    ],
    "correctAnswer": 1,
    "explanation": "Authentication (AuthN) answers \"Who are you?\", whereas Authorization (AuthZ) answers \"What are you allowed to do?\"",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 562,
    "question": "Which access control model restricts system access based on clearance levels assigned to subjects (e.g., Top Secret, Secret) and classification labels assigned to objects, enforced strictly by the OS kernel rather than resource owners?",
    "options": [
      "Discretionary Access Control (DAC)",
      "Mandatory Access Control (MAC)",
      "Role-Based Access Control (RBAC)",
      "Attribute-Based Access Control (ABAC)"
    ],
    "correctAnswer": 1,
    "explanation": "Mandatory Access Control (used in military/intelligence systems and SELinux) enforces centralized security policies that even object owners cannot override.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 563,
    "question": "What is a Rainbow Table Attack in password security, and how is it defeated?",
    "options": [
      "Flooding a login form with random passwords; defeated by CAPTCHA",
      "Using precomputed lookup tables of plaintext-to-hash mappings to reverse unsalted password hashes; defeated by adding a unique random Salt to every password before hashing",
      "Sniffing passwords over HTTP; defeated by TLS",
      "Exploiting buffer overflows; defeated by ASLR"
    ],
    "correctAnswer": 1,
    "explanation": "Per-user cryptographic salts ensure identical passwords produce completely different hashes, rendering precomputed rainbow tables useless.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 564,
    "question": "In Web Security, what does the HttpOnly flag on a browser session cookie prevent?",
    "options": [
      "Sending the cookie over HTTPS",
      "Client-side JavaScript (document.cookie) from reading the cookie, mitigating session hijacking via XSS",
      "The browser from storing the cookie on disk",
      "The server from updating the cookie"
    ],
    "correctAnswer": 1,
    "explanation": "Marking session cookies HttpOnly blocks JavaScript access via DOM APIs while still sending the cookie automatically in HTTP requests.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 565,
    "question": "In Computer Organization, what is Branch Prediction in modern superscalar processors?",
    "options": [
      "Predicting hard drive failures before they happen",
      "Hardware circuitry that guesses the outcome of conditional jump instructions (if/else, loops) before evaluation completes so instruction pipelines remain full without stalling",
      "Predicting network congestion in routers",
      "Allocating heap memory dynamically"
    ],
    "correctAnswer": 1,
    "explanation": "Branch predictors speculatively fetch and execute instructions along the predicted branch target to avoid control-hazard pipeline bubbles.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 566,
    "question": "Which logic gate outputs 1 if and only if all of its inputs are 0 (universally functional gate)?",
    "options": [
      "NAND Gate",
      "NOR Gate",
      "XOR Gate",
      "XNOR Gate"
    ],
    "correctAnswer": 1,
    "explanation": "A NOR gate outputs HIGH (1) exclusively when every input is LOW (0), and like NAND, is functionally complete.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 567,
    "question": "In Python, what is the GIL (Global Interpreter Lock) in CPython?",
    "options": [
      "A firewall rule blocking Python sockets",
      "A mutex that protects access to Python objects, preventing multiple native threads from executing Python bytecode simultaneously within a single CPython process",
      "A garbage collection algorithm for circular references",
      "A syntax checker for indentation"
    ],
    "correctAnswer": 1,
    "explanation": "Because of the GIL, CPU-bound Python workloads use multiprocessing (separate processes) to achieve true multi-core parallelism, whereas threading/asyncio excels at I/O-bound tasks.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 568,
    "question": "Which HTTP header instructs browsers and intermediate CDNs how long a fetched resource may be cached locally before revalidation?",
    "options": [
      "Content-Type",
      "Cache-Control (e.g., max-age=3600)",
      "Authorization",
      "User-Agent"
    ],
    "correctAnswer": 1,
    "explanation": "Cache-Control directives (max-age, no-store, no-cache, public, private) govern HTTP caching behavior.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 569,
    "question": "In Git, what is the difference between git merge and git rebase when integrating changes from a main branch into a feature branch?",
    "options": [
      "git merge deletes commit history; git rebase creates merge commits",
      "git merge preserves exact chronological history via a new merge commit, whereas git rebase replays feature commits onto the tip of the target branch to produce a clean linear commit history",
      "git rebase works only on remote GitHub servers",
      "Both commands perform identical operations"
    ],
    "correctAnswer": 1,
    "explanation": "Rebase rewrites commit parents to create a linear history (never rebase shared public branches), while merge preserves branching topology.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 570,
    "question": "In telecommunications, what is Cross-Talk (NEXT / FEXT) in twisted-pair copper cabling?",
    "options": [
      "Two operators speaking simultaneously on a radio channel",
      "Unwanted electromagnetic capacitive/inductive coupling of signals from one wire pair onto an adjacent wire pair inside the same cable",
      "Attenuation caused by excessive cable length",
      "Echo returned from a satellite dish"
    ],
    "correctAnswer": 1,
    "explanation": "Near-End Crosstalk (NEXT) and Far-End Crosstalk (FEXT) occur when signals bleed between adjacent wire pairs; varying twist rates per pair mitigates crosstalk.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 571,
    "question": "What is PoE (Power over Ethernet — IEEE 802.3af/at/bt), extensively used in Safe City camera poles?",
    "options": [
      "Transmitting Ethernet packets over high-voltage AC power lines",
      "Delivering both DC electrical power and high-speed Ethernet data simultaneously over a single Cat5e/Cat6 twisted-pair cable to powered devices like PTZ IP cameras and VoIP phones",
      "Converting solar energy directly into fiber-optic light",
      "Encrypting Ethernet frames with AES"
    ],
    "correctAnswer": 1,
    "explanation": "PoE simplifies edge device installation by supplying up to 15.4 W (802.3af), 30 W (802.3at PoE+), or 60–90 W (802.3bt PoE++) over standard Ethernet cabling.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 572,
    "question": "Which video compression standard (also known as MPEG-4 Part 10) is the universal baseline codec for IP surveillance cameras, and which successor improves compression efficiency by roughly 50%?",
    "options": [
      "MJPEG and GIF",
      "H.264 (AVC) and H.265 (HEVC)",
      "MP3 and AAC",
      "PNG and WebP"
    ],
    "correctAnswer": 1,
    "explanation": "H.264 (AVC) and H.265 (HEVC) dramatically reduce bandwidth and NVR storage footprints for 24/7 Safe City video streams.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 573,
    "question": "In networking, what is Split Horizon in distance-vector routing protocols (like RIP)?",
    "options": [
      "Splitting a router into two virtual routers",
      "A loop-prevention rule prohibiting a router from advertising a route back out of the same interface through which that route was learned",
      "Dividing an IPv6 address into network and host halves",
      "Load-balancing traffic across two ISP links"
    ],
    "correctAnswer": 1,
    "explanation": "Split horizon prevents two-node routing loops and mitigates the count-to-infinity problem.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 574,
    "question": "Which BGP message type is exchanged periodically between established BGP neighbors to verify that the peer connection remains alive?",
    "options": [
      "OPEN",
      "KEEPALIVE",
      "NOTIFICATION",
      "HELLO"
    ],
    "correctAnswer": 1,
    "explanation": "BGP peers exchange 19-byte KEEPALIVE messages (default every 60 seconds) to maintain session liveness (HELLO is used by OSPF/EIGRP).",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 575,
    "question": "In Relational Algebra, which operation produces all combinations of tuples from two relations R and S where attributes with the same name have equal values, automatically eliminating duplicate join columns?",
    "options": [
      "Cartesian Product (R × S)",
      "Natural Join (R \\bowtie S)",
      "Set Difference (R - S)",
      "Left Outer Join"
    ],
    "correctAnswer": 1,
    "explanation": "Natural join equates all identically named attributes across both relations and projects out redundant duplicate attributes.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 576,
    "question": "In SQL, which ACID property is primarily enforced by concurrency control mechanisms (such as locks and MVCC) so that concurrent transactions do not interfere with each other?",
    "options": [
      "Atomicity",
      "Consistency",
      "Isolation",
      "Durability"
    ],
    "correctAnswer": 2,
    "explanation": "Isolation ensures concurrent transaction executions produce results equivalent to some serial execution order.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 577,
    "question": "In Operating Systems, what is External Fragmentation?",
    "options": [
      "Unused memory inside an allocated fixed-size page frame",
      "When total free physical memory is sufficient to satisfy a request, but it is scattered across many small non-contiguous blocks that cannot satisfy a contiguous allocation",
      "Corruption of the hard drive's partition table",
      "Overheating of external USB drives"
    ],
    "correctAnswer": 1,
    "explanation": "Variable-partition contiguous allocation suffers from external fragmentation, which paging eliminates by allowing non-contiguous physical frame mapping (at the cost of minor internal fragmentation on the last page).",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 578,
    "question": "Which algorithm is used in Public-Key Cryptography and relies on the computational intractability of factoring the product of two large prime numbers?",
    "options": [
      "AES",
      "RSA (Rivest–Shamir–Adleman)",
      "ChaCha20",
      "HMAC-SHA1"
    ],
    "correctAnswer": 1,
    "explanation": "RSA security rests on the practical difficulty of prime factorization of a large composite modulus n = p \\cdot q.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 579,
    "question": "What is the primary performance advantage of Elliptic Curve Cryptography (ECC) over RSA?",
    "options": [
      "ECC requires no keys",
      "ECC achieves equivalent cryptographic strength with much smaller key sizes (e.g., 256-bit ECC approximately 3072-bit RSA), reducing CPU, memory, and bandwidth overhead",
      "ECC is immune to quantum computers",
      "ECC only works for symmetric encryption"
    ],
    "correctAnswer": 1,
    "explanation": "Compact ECC key sizes yield faster TLS handshakes and lower power consumption on mobile and IoT edge devices.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 580,
    "question": "In Software Engineering, what is Dependency Injection (DI)?",
    "options": [
      "Injecting SQL payloads into login forms",
      "A design technique implementing Inversion of Control where an object receives its required collaborating dependencies from an external assembler/framework rather than instantiating them internally",
      "Compiling external libraries statically into the OS kernel",
      "Removing all third-party packages from a project"
    ],
    "correctAnswer": 1,
    "explanation": "Dependency Injection decouples components, making classes modular, configurable, and easy to unit-test with mock objects.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 581,
    "question": "Which Big-O notation characterizes the worst-case time complexity of Binary Search on a sorted array of n elements?",
    "options": [
      "O(1)",
      "O(\\log n)",
      "O(n)",
      "O(n \\log n)"
    ],
    "correctAnswer": 1,
    "explanation": "Binary search halves the search interval on every comparison, taking at most \\lfloor \\log_2 n \\rfloor + 1 steps.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 582,
    "question": "In Computer Networks, what is MTU Path Discovery (PMTUD)?",
    "options": [
      "Counting the total number of switches in a data center",
      "A technique using ICMP \"Fragmentation Needed\" messages with the IP Don't Fragment (DF) bit set to dynamically determine the largest packet size that can traverse an end-to-end path without fragmentation",
      "Measuring Wi-Fi signal strength in dBm",
      "Discovering rogue DHCP servers"
    ],
    "correctAnswer": 1,
    "explanation": "PMTUD avoids costly router fragmentation by probing path MTU using packets marked DF=1 and adjusting TCP MSS accordingly.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 583,
    "question": "Which protocol translates human-readable domain names into IP addresses, and what transport layer protocol/port does it primarily use for standard queries?",
    "options": [
      "DHCP; TCP port 67",
      "DNS; UDP port 53 (falling back to TCP port 53 for large responses/zone transfers)",
      "ARP; Ethernet EtherType 0x0806",
      "SNMP; UDP port 161"
    ],
    "correctAnswer": 1,
    "explanation": "DNS uses UDP port 53 for low-latency single-packet resolution and TCP port 53 when payloads exceed standard UDP limits or for DNSSEC/zone transfers.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 584,
    "question": "In Linux systems, which file stores local static hostname-to-IP address mappings checked before querying external DNS servers?",
    "options": [
      "/etc/passwd",
      "/etc/hosts",
      "/etc/fstab",
      "/etc/resolv.conf"
    ],
    "correctAnswer": 1,
    "explanation": "/etc/hosts maps static IP addresses to hostnames locally (/etc/resolv.conf specifies the nameserver IP addresses to query).",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 585,
    "question": "In Microsoft Word, which feature automatically replaces common typing abbreviations or misspelled words as you type (such as changing teh to the or (c) to ©)?",
    "options": [
      "AutoFormat",
      "AutoCorrect",
      "Mail Merge",
      "Smart Lookup"
    ],
    "correctAnswer": 1,
    "explanation": "AutoCorrect automatically fixes common typos and expands text shortcuts immediately upon pressing Space or Enter.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 586,
    "question": "In MS Word, what is the Format Painter (Ctrl + Shift + C / Ctrl + Shift + V) used for?",
    "options": [
      "Changing page background watermarks",
      "Copying all formatting attributes (font, size, color, borders, paragraph style) from one selection and applying them to another selection",
      "Drawing freehand shapes on a page",
      "Compressing embedded photographs"
    ],
    "correctAnswer": 1,
    "explanation": "Format Painter clones visual formatting between text or objects; double-clicking the paintbrush icon locks it for multiple applications.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 587,
    "question": "In MS Word, what happens when you double-click a word, and what happens when you triple-click inside a paragraph?",
    "options": [
      "Double-click selects the line; triple-click selects the entire document",
      "Double-click selects the single word; triple-click selects the entire paragraph",
      "Double-click opens Thesaurus; triple-click deletes the paragraph",
      "Double-click bolds the word; triple-click italicizes it"
    ],
    "correctAnswer": 1,
    "explanation": "Double-clicking selects a word; Ctrl + Click selects a sentence; triple-clicking selects the whole paragraph.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 588,
    "question": "In MS Word, which keyboard shortcut inserts a Hyperlink onto selected text or an object?",
    "options": [
      "Ctrl + H",
      "Ctrl + K",
      "Ctrl + L",
      "Alt + H"
    ],
    "correctAnswer": 1,
    "explanation": "Ctrl + K opens the Insert Hyperlink dialog across Word, Excel, PowerPoint, and Outlook (Ctrl + H opens Find and Replace).",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 589,
    "question": "In MS Word, what is a Thesaurus (Shift + F7) used for?",
    "options": [
      "Translating English into French",
      "Looking up synonyms, antonyms, and related words for a selected word",
      "Counting total syllables in a document",
      "Generating a bibliography automatically"
    ],
    "correctAnswer": 1,
    "explanation": "Pressing Shift + F7 opens the built-in Thesaurus pane to suggest alternative vocabulary.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 590,
    "question": "In MS Word, which section or header/footer option allows Page 1 (such as a cover page) to have no page number or a unique header distinct from the rest of the document?",
    "options": [
      "Mirror Margins",
      "Different First Page",
      "Different Odd & Even Pages",
      "Link to Previous"
    ],
    "correctAnswer": 1,
    "explanation": "Checking \"Different First Page\" under Header & Footer Tools separates the first page's header/footer from subsequent pages in that section.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 591,
    "question": "In MS Word, what is the minimum and maximum zoom percentage supported by the document zoom slider?",
    "options": [
      "10% to 500%",
      "25% to 400%",
      "50% to 200%",
      "10% to 1000%"
    ],
    "correctAnswer": 0,
    "explanation": "Microsoft Word supports zoom scaling from 10% up to 500% (Excel and PowerPoint support 10% to 400%).",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 592,
    "question": "In MS Word, what is a Bookmark?",
    "options": [
      "A colored ribbon placed at the top of printed pages",
      "A named invisible marker assigned to a specific location or text selection in a document so you can jump or cross-reference directly to it later",
      "A password-protected paragraph",
      "An automatic page border"
    ],
    "correctAnswer": 1,
    "explanation": "Bookmarks tag specific points in long documents for instant navigation (Ctrl + G) or dynamic Cross-reference fields.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 593,
    "question": "In Microsoft Excel, what will the formula =RIGHT(\"Lahore-15\", 2) return?",
    "options": [
      "La",
      "15",
      "-15",
      "re"
    ],
    "correctAnswer": 1,
    "explanation": "RIGHT(text, num_chars) extracts the rightmost 2 characters (\"15\").",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 594,
    "question": "In MS Excel, what is the output of =MID(\"PSCA-LHR-01\", 6, 3)?",
    "options": [
      "PSCA",
      "LHR",
      "-LH",
      "01"
    ],
    "correctAnswer": 1,
    "explanation": "Starting at character position 6 (L), MID extracts 3 characters: \"LHR\".",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 595,
    "question": "Which Excel error value occurs when a formula references a cell or range that was subsequently deleted (invalid cell reference)?",
    "options": [
      "#NAME?",
      "#REF!",
      "#VALUE!",
      "#N/A"
    ],
    "correctAnswer": 1,
    "explanation": "#REF! indicates a broken cell reference, typically caused by deleting rows, columns, or sheets referenced by a formula.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 596,
    "question": "In MS Excel, what does Conditional Formatting do?",
    "options": [
      "Prevents users from editing cells unless a condition is met",
      "Automatically changes cell appearance (fill color, font color, data bars, icon sets) dynamically based on whether cell values meet specified rules",
      "Sorts rows alphabetically every time the workbook opens",
      "Deletes duplicate rows automatically"
    ],
    "correctAnswer": 1,
    "explanation": "Conditional Formatting visually highlights thresholds, outliers, duplicates, and KPIs dynamically as data changes.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 597,
    "question": "In MS Excel, which keyboard shortcut selects the entire column of the active cell, and which shortcut selects the entire row?",
    "options": [
      "Column: Ctrl + Spacebar; Row: Shift + Spacebar",
      "Column: Shift + Spacebar; Row: Ctrl + Spacebar",
      "Column: Alt + Spacebar; Row: Ctrl + Enter",
      "Column: Ctrl + C; Row: Ctrl + R"
    ],
    "correctAnswer": 0,
    "explanation": "Ctrl + Spacebar highlights the entire column, while Shift + Spacebar highlights the entire row.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 598,
    "question": "What does the Excel function =COUNTA(A1:A6) return if cells A1:A6 contain: 10, \"Active\", 0, \"\" (empty cell), TRUE, and 25?",
    "options": [
      "3",
      "5",
      "6",
      "4"
    ],
    "correctAnswer": 1,
    "explanation": "COUNTA counts all non-blank cells (numbers, text, logical values, zero), skipping only the 1 genuinely blank cell → 5.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 599,
    "question": "In MS Excel, which feature allows you to split full names in a single column (e.g., \"Ali Raza\") into separate \"First Name\" and \"Last Name\" columns based on a delimiter like a space or comma?",
    "options": [
      "Consolidate",
      "Text to Columns",
      "Goal Seek",
      "Remove Duplicates"
    ],
    "correctAnswer": 1,
    "explanation": "Under the Data tab, Text to Columns parses single-column strings into multiple columns using delimiters or fixed widths.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 600,
    "question": "In MS Excel, what is the purpose of a Slicer?",
    "options": [
      "To split one workbook into multiple CSV files",
      "A visual, interactive button-based filter control used with PivotTables and Excel Tables to filter data intuitively",
      "To trim excess spaces from text strings",
      "To cut cells to the clipboard"
    ],
    "correctAnswer": 1,
    "explanation": "Slicers provide clickable visual filter buttons that clearly show the current filtering state on dashboards and PivotTables.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 601,
    "question": "In MS Excel, what does =NETWORKDAYS(start_date, end_date) calculate?",
    "options": [
      "Total calendar days including weekends",
      "The number of whole working days between two dates, automatically excluding weekends (and optional holidays)",
      "Network latency in milliseconds",
      "Total hours worked in a year"
    ],
    "correctAnswer": 1,
    "explanation": "NETWORKDAYS counts business days between start and end dates, excluding Saturdays/Sundays and any specified holiday range.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 602,
    "question": "In MS PowerPoint, which feature allows you to create non-linear navigation links (such as jumping to a summary slide, opening a file, or running a macro) when clicking a shape or text during a slide show?",
    "options": [
      "Slide Transitions",
      "Action Buttons / Action Settings",
      "Animation Painter",
      "Slide Sorter"
    ],
    "correctAnswer": 1,
    "explanation": "Action Buttons (Insert > Shapes > Action Buttons) attach interactive hyperlink or navigation triggers to slide objects.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 603,
    "question": "In MS PowerPoint, what is the Animation Pane used for?",
    "options": [
      "Selecting slide background themes",
      "Viewing, reordering, grouping, and fine-tuning the start triggers and duration timings of all animations on the current slide",
      "Recording audio voiceovers",
      "Checking slide contrast accessibility"
    ],
    "correctAnswer": 1,
    "explanation": "The Animation Pane displays the timeline sequence of object animations (On Click, With Previous, After Previous) and delays.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 604,
    "question": "In Microsoft Access, what is a Primary Key?",
    "options": [
      "A password required to open the .accdb file",
      "One or more fields that uniquely identify every single record in a database table and cannot contain NULL or duplicate values",
      "The first column in an Excel spreadsheet",
      "A macro that runs on startup"
    ],
    "correctAnswer": 1,
    "explanation": "A Primary Key guarantees entity integrity by uniquely identifying every row in a table.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 605,
    "question": "In MS Access, which query type modifies existing data, deletes records, or appends records to a table rather than simply displaying a select result set?",
    "options": [
      "Select Query",
      "Action Query (Update, Delete, Append, Make-Table)",
      "Crosstab Query",
      "Parameter Query"
    ],
    "correctAnswer": 1,
    "explanation": "Action queries alter stored records in bulk (marked with an exclamation icon ! in Access Query Design).",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 606,
    "question": "Which computer hardware component converts alternating current (AC) from the wall outlet into regulated low-voltage direct current (DC: +3.3V, +5V, +12V) for internal PC components?",
    "options": [
      "UPS",
      "SMPS / PSU (Switched-Mode Power Supply Unit)",
      "Motherboard VRM",
      "CMOS Battery"
    ],
    "correctAnswer": 1,
    "explanation": "The PC Power Supply Unit (SMPS) rectifies and steps down mains AC voltage into regulated DC rails for the motherboard, CPU, GPU, and drives.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 607,
    "question": "What is the function of Thermal Paste applied between a CPU Integrated Heat Spreader (IHS) and a heatsink?",
    "options": [
      "To glue the CPU permanently to the motherboard",
      "To fill microscopic air gaps between metal surfaces and maximize thermal conductivity for efficient heat dissipation",
      "To insulate the CPU from static electricity",
      "To lubricate cooling fan bearings"
    ],
    "correctAnswer": 1,
    "explanation": "Air is a poor thermal conductor; thermal compound displaces microscopic air pockets to transfer heat efficiently into the heatsink.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 608,
    "question": "Which of the following memory types is volatile (loses its stored contents immediately when electrical power is removed)?",
    "options": [
      "ROM",
      "DRAM (Dynamic Random Access Memory)",
      "NAND Flash SSD",
      "Blu-ray Disc"
    ],
    "correctAnswer": 1,
    "explanation": "DRAM stores bits as charges in tiny capacitors that require constant power and periodic refresh cycles.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 609,
    "question": "How many bits make up 1 Nibble, and how many nibbles make up 1 Byte?",
    "options": [
      "2 bits = 1 Nibble; 4 Nibbles = 1 Byte",
      "4 bits = 1 Nibble; 2 Nibbles = 1 Byte",
      "8 bits = 1 Nibble; 2 Nibbles = 1 Byte",
      "4 bits = 1 Nibble; 8 Nibbles = 1 Byte"
    ],
    "correctAnswer": 1,
    "explanation": "1 Nibble = 4 bits (representable by a single hexadecimal digit 0–F), and 2 Nibbles = 8 bits = 1 Byte.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 610,
    "question": "Which type of monitor panel technology is renowned for the widest viewing angles and highest color accuracy, making it preferred for control-room video walls and graphic workstations?",
    "options": [
      "TN (Twisted Nematic)",
      "IPS (In-Plane Switching)",
      "CRT (Cathode Ray Tube)",
      "Monochrome LCD"
    ],
    "correctAnswer": 1,
    "explanation": "IPS LCD panels align liquid crystals parallel to the glass substrate, delivering 178^\\circ viewing angles and consistent color reproduction.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 611,
    "question": "In Windows 10/11, what does pressing Win + E open?",
    "options": [
      "Microsoft Edge",
      "File Explorer",
      "Windows Settings",
      "Emoji Picker"
    ],
    "correctAnswer": 1,
    "explanation": "Win + E launches Windows File Explorer immediately.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 612,
    "question": "In Windows, what is the Clipboard History shortcut (Win + V) used for?",
    "options": [
      "Pasting plain unformatted text only",
      "Viewing and selecting from multiple recently copied text/image items stored in clipboard history rather than just the single most recent item",
      "Opening Volume Mixer",
      "Verifying disk errors"
    ],
    "correctAnswer": 1,
    "explanation": "Win + V opens Windows Clipboard History, letting users pin frequently pasted templates or choose earlier copied items.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 613,
    "question": "Which Windows administrative tool displays all installed hardware components, checks driver status, and allows enabling, disabling, or updating device drivers?",
    "options": [
      "Disk Management",
      "Device Manager (devmgmt.msc)",
      "Task Scheduler",
      "Resource Monitor"
    ],
    "correctAnswer": 1,
    "explanation": "Device Manager inspects hardware controllers, flags driver conflicts (yellow exclamation icons), and manages driver installations.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 614,
    "question": "What is Disk Defragmentation (or TRIM optimization on SSDs)?",
    "options": [
      "Erasing all files on a partition",
      "Reorganizing fragmented file clusters into contiguous physical sectors on HDDs to reduce read/write head seek times",
      "Converting NTFS to FAT32",
      "Compressing user folders into ZIP archives"
    ],
    "correctAnswer": 1,
    "explanation": "Defragmentation consolidates scattered file fragments on mechanical hard disks (whereas modern OSes run TRIM instead of defragmentation on SSDs to preserve flash lifespan).",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 615,
    "question": "Which type of malicious software records every keystroke typed by a user to silently capture passwords, PINs, and confidential messages?",
    "options": [
      "Adware",
      "Keylogger",
      "Worm",
      "Botnet"
    ],
    "correctAnswer": 1,
    "explanation": "Keyloggers (software or hardware inline adapters) log keystrokes covertly for credential theft.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 616,
    "question": "What is Two-Factor Authentication (2FA) via TOTP (Time-based One-Time Password, such as Google Authenticator)?",
    "options": [
      "Receiving an email link once a year",
      "Generating a 6-digit temporary passcode every 30 seconds derived from a shared secret seed and the current Unix timestamp",
      "Answering a security question about your pet's name",
      "Using the same password on two websites"
    ],
    "correctAnswer": 1,
    "explanation": "TOTP (RFC 6238) computes a rolling 6-digit HMAC code synchronized with current time, working offline without SMS interception risks.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 617,
    "question": "Which protocol is used to securely transfer files over an encrypted SSH channel?",
    "options": [
      "FTP",
      "TFTP",
      "SFTP (SSH File Transfer Protocol)",
      "HTTP"
    ],
    "correctAnswer": 2,
    "explanation": "SFTP encrypts both authentication credentials and file payloads over a single SSH connection (port 22), unlike plaintext FTP.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 618,
    "question": "What does URL stand for?",
    "options": [
      "Universal Resource Link",
      "Uniform Resource Locator",
      "Unified Routing Layer",
      "User Reference List"
    ],
    "correctAnswer": 1,
    "explanation": "A Uniform Resource Locator specifies the web address and retrieval protocol for a resource on the internet.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 619,
    "question": "Which part of a URL https://psca.gop.pk:443/alerts/traffic?city=lahore represents the Protocol (Scheme) and which represents the Domain Name (Host)?",
    "options": [
      "Protocol: psca.gop.pk; Host: https",
      "Protocol: https; Host: psca.gop.pk",
      "Protocol: 443; Host: /alerts/traffic",
      "Protocol: city=lahore; Host: https"
    ],
    "correctAnswer": 1,
    "explanation": "https is the scheme/protocol, psca.gop.pk is the hostname, 443 is the port, /alerts/traffic is the path, and ?city=lahore is the query string.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 620,
    "question": "In MS Excel, which function returns the largest numeric value in a range, while ignoring text and logical values?",
    "options": [
      "=LARGE(range, 1)",
      "=MAX(range)",
      "=UPPER(range)",
      "Both A and B return the maximum value"
    ],
    "correctAnswer": 3,
    "explanation": "Both =MAX(range) and =LARGE(range, 1) return the 1st largest number in a numeric range (LARGE additionally retrieves the k-th largest value).",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 621,
    "question": "In MS Excel, what is the default horizontal alignment of numbers versus text entered into an unformatted cell?",
    "options": [
      "Numbers align Left; Text aligns Right",
      "Numbers align Right; Text aligns Left",
      "Both align Center",
      "Both align Justify"
    ],
    "correctAnswer": 1,
    "explanation": "By default, Excel right-aligns numeric values/dates and left-aligns text strings (a helpful visual clue if a number is accidentally stored as text).",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 622,
    "question": "In MS Word, which shortcut moves the cursor immediately to the very beginning of the entire document, and which moves it to the very end?",
    "options": [
      "Beginning: Ctrl + Home; End: Ctrl + End",
      "Beginning: Home; End: End",
      "Beginning: Alt + Home; End: Alt + End",
      "Beginning: Ctrl + Page Up; End: Ctrl + Page Down"
    ],
    "correctAnswer": 0,
    "explanation": "Home/End jump to the start/end of the current line, whereas Ctrl + Home/Ctrl + End jump to the start/end of the entire document.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 623,
    "question": "Which barcode technology encodes data in two dimensions (horizontally and vertically) using black-and-white square modules, enabling rapid smartphone scanning of URLs, e-challans, or IDs?",
    "options": [
      "UPC-A Barcode",
      "QR Code (Quick Response Code)",
      "Code 39",
      "Magnetic Stripe"
    ],
    "correctAnswer": 1,
    "explanation": "QR Codes store significantly more alphanumeric/binary data than 1D linear barcodes and include Reed-Solomon error correction.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 624,
    "question": "What is the purpose of ECC (Error-Correcting Code) RAM in enterprise servers?",
    "options": [
      "To double gaming frame rates",
      "To detect and automatically correct single-bit memory corruption caused by cosmic rays or electrical interference, preventing silent data corruption and kernel crashes",
      "To compress files stored on RAM",
      "To cool memory modules automatically"
    ],
    "correctAnswer": 1,
    "explanation": "ECC memory adds extra parity/syndrome bits per 64-bit word to detect and correct single-bit errors on the fly in mission-critical servers.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 625,
    "question": "Which of the following is an example of Open-Source office productivity software comparable to Microsoft Office?",
    "options": [
      "Adobe Creative Cloud",
      "LibreOffice",
      "CorelDRAW",
      "AutoCAD"
    ],
    "correctAnswer": 1,
    "explanation": "LibreOffice (Writer, Calc, Impress, Base) is a widely adopted free and open-source office suite using the OpenDocument (ODF) standard.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 626,
    "question": "In MS PowerPoint, which key combination duplicates the currently selected slide or object immediately?",
    "options": [
      "Ctrl + D",
      "Ctrl + M",
      "Ctrl + K",
      "Ctrl + J"
    ],
    "correctAnswer": 0,
    "explanation": "Ctrl + D duplicates the selected slide (in the thumbnail pane) or selected shape/object (on the canvas).",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 627,
    "question": "What does OCR stand for, and what does OMR stand for?",
    "options": [
      "Optical Character Recognition; Optical Mark Recognition",
      "Online Computer Reader; Offline Memory Register",
      "Optical Code Router; Optical Media Reader",
      "Output Character Routine; Output Mark Register"
    ],
    "correctAnswer": 0,
    "explanation": "OCR recognizes alphanumeric text glyphs; OMR detects shaded bubbles/marks on standardized forms.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 628,
    "question": "In Windows, what is the Registry (regedit)?",
    "options": [
      "A website where Windows licenses are purchased",
      "A hierarchical database that stores low-level configuration settings for the Windows OS, hardware drivers, installed applications, and user preferences",
      "A folder containing deleted Recycle Bin files",
      "A log of internet browsing history"
    ],
    "correctAnswer": 1,
    "explanation": "The Windows Registry organizes configuration hives (such as HKEY_LOCAL_MACHINE and HKEY_CURRENT_USER).",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 629,
    "question": "Which keyboard shortcut permanently deletes a selected file in Windows without sending it to the Recycle Bin?",
    "options": [
      "Ctrl + Delete",
      "Shift + Delete",
      "Alt + Delete",
      "Win + Delete"
    ],
    "correctAnswer": 1,
    "explanation": "Shift + Delete bypasses the Recycle Bin and deletes the file entry directly.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 630,
    "question": "What is the hexadecimal equivalent of the decimal number 255?",
    "options": [
      "EE",
      "FF",
      "F0",
      "100"
    ],
    "correctAnswer": 1,
    "explanation": "255 = 15 × 16 + 15 = FF_{16} (the maximum unsigned value of a single 8-bit byte).",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 631,
    "question": "In MS Excel, what does the TODAY() function return compared to the NOW() function?",
    "options": [
      "TODAY() returns current date and time; NOW() returns date only",
      "TODAY() returns only the current system date; NOW() returns both the current system date and current time",
      "Both return static text strings",
      "TODAY() returns yesterday's date"
    ],
    "correctAnswer": 1,
    "explanation": "Both are volatile functions that recalculate dynamically: TODAY() yields the date serial number, whereas NOW() includes the fractional time of day.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 632,
    "question": "In MS Word, what is the shortcut to Select All text and objects in the main document body?",
    "options": [
      "Ctrl + S",
      "Ctrl + A",
      "Ctrl + E",
      "Alt + A"
    ],
    "correctAnswer": 1,
    "explanation": "Ctrl + A selects the entire main document content.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 633,
    "question": "Which storage device has no moving mechanical parts, making it silent, shock-resistant, and drastically faster in random access times than a traditional HDD?",
    "options": [
      "Floppy Disk",
      "Solid-State Drive (SSD)",
      "Magnetic Tape Cartridge",
      "DVD-RW"
    ],
    "correctAnswer": 1,
    "explanation": "SSDs store data electronically in NAND flash memory cells without spinning platters or moving actuator arms.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 634,
    "question": "What does GUI stand for?",
    "options": [
      "General Utility Integration",
      "Graphical User Interface",
      "Global User Identifier",
      "Guided Unit Instruction"
    ],
    "correctAnswer": 1,
    "explanation": "A Graphical User Interface enables user interaction via visual windows, icons, menus, and pointers (WIMP) rather than text-only CLI.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 635,
    "question": "Which wireless standard enables short-range (< 10 cm) contactless communication used in smart police ID cards, tap-to-pay cards, and access control badges?",
    "options": [
      "WiMAX",
      "NFC (Near Field Communication)",
      "LoRaWAN",
      "Zigbee"
    ],
    "correctAnswer": 1,
    "explanation": "NFC operates at 13.56 MHz over distances of a few centimeters for secure contactless authentication and payments.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 636,
    "question": "In MS Excel, which chart type displays hierarchical data as nested rectangles whose sizes are proportional to each category's quantitative value?",
    "options": [
      "Radar Chart",
      "Treemap Chart",
      "Scatter Plot",
      "Combo Line Chart"
    ],
    "correctAnswer": 1,
    "explanation": "Treemaps visualize hierarchical part-to-whole proportions using space-filling nested rectangles.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 637,
    "question": "In MS Word, what is Mail Merge's \"Data Source\"?",
    "options": [
      "The printer driver",
      "The structured table or spreadsheet (such as Excel, Access, or CSV) containing recipient records and merge fields (<<Name>>, <<BadgeNo>>, <<District>>)",
      "The cover page template",
      "The internet search engine"
    ],
    "correctAnswer": 1,
    "explanation": "Mail Merge combines a static template document with rows from an external tabular Data Source to generate individualized outputs.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 638,
    "question": "Which key combination in Windows switches between open applications in reverse order?",
    "options": [
      "Alt + Shift + Tab",
      "Ctrl + Alt + Tab",
      "Win + Shift + D",
      "Alt + Esc"
    ],
    "correctAnswer": 0,
    "explanation": "Adding Shift reverses the cycling direction of Alt + Tab.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 639,
    "question": "What does BIOS POST stand for during computer startup?",
    "options": [
      "Power-On Self-Test",
      "Peripheral Output System Transfer",
      "Primary Operating Software Task",
      "Processor Optimization Speed Test"
    ],
    "correctAnswer": 0,
    "explanation": "POST (Power-On Self-Test) verifies essential hardware (CPU, RAM, GPU, keyboard) before handing control over to the OS bootloader.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 640,
    "question": "Which file compression format is natively built into Windows File Explorer and uses lossless DEFLATE compression?",
    "options": [
      ".exe",
      ".zip",
      ".mp4",
      ".iso"
    ],
    "correctAnswer": 1,
    "explanation": ".zip archives bundle and losslessly compress multiple files and folders natively in Windows.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 641,
    "question": "In MS Excel, what is the purpose of Data Bars in Conditional Formatting?",
    "options": [
      "Drawing border lines around printed pages",
      "Rendering a horizontal colored bar inside each cell whose length visually represents the cell's value relative to other cells in the range",
      "Locking formula bars from editing",
      "Plotting stock candlestick charts"
    ],
    "correctAnswer": 1,
    "explanation": "Data bars act as inline horizontal bar charts directly inside numeric cells for rapid visual comparison.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 642,
    "question": "Which input device captures live video frames and is integrated into Safe City operator workstations for video conferencing and biometric verification?",
    "options": [
      "Webcam",
      "Plotter",
      "Speaker",
      "Barcode Reader"
    ],
    "correctAnswer": 0,
    "explanation": "Webcams capture real-time digital video input.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 643,
    "question": "What is Phishing via SMS (text messages) specifically called in cybersecurity terminology?",
    "options": [
      "Vishing",
      "Smishing",
      "Pharming",
      "Whaling"
    ],
    "correctAnswer": 1,
    "explanation": "Smishing = SMS Phishing; Vishing = Voice/Phone Phishing; Whaling = Phishing targeting high-profile executives.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 644,
    "question": "In MS Word, what happens if you press Ctrl + Enter?",
    "options": [
      "Saves the document",
      "Inserts a manual Page Break, forcing subsequent text onto the top of the next page",
      "Closes Word immediately",
      "Inserts a footnote"
    ],
    "correctAnswer": 1,
    "explanation": "Ctrl + Enter inserts a hard page break.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 645,
    "question": "Which unit measures the clock speed (number of cycles per second) of a modern CPU?",
    "options": [
      "Megabytes (MB)",
      "Gigahertz (GHz)",
      "Megabits per second (Mbps)",
      "Dots per inch (DPI)"
    ],
    "correctAnswer": 1,
    "explanation": "1 GHz = 10^9 clock cycles per second.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 646,
    "question": "What is Spam in electronic communications?",
    "options": [
      "Encrypted government intelligence",
      "Unsolicited, bulk commercial or malicious electronic messages sent indiscriminately to large lists of recipients",
      "Automated system backup notifications",
      "High-priority emergency alerts"
    ],
    "correctAnswer": 1,
    "explanation": "Spam refers to unsolicited bulk emails/messages, often used as a vector for malware or phishing.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 647,
    "question": "Choose the correct preposition: \"The new facial recognition algorithm is capable \\_____\\_ identifying suspects even under low-light conditions.\"",
    "options": [
      "to",
      "of",
      "for",
      "with"
    ],
    "correctAnswer": 1,
    "explanation": "The adjective \"capable\" always takes the preposition \"of\" followed by a gerund (capable of identifying).",
    "subject": "English"
  },
  {
    "id": 648,
    "question": "Identify the grammatically correct sentence:",
    "options": [
      "The number of cybercrime complaints have risen sharply this year.",
      "The number of cybercrime complaints has risen sharply this year.",
      "A number of cybercrime complaints has risen sharply this year.",
      "The number of cybercrime complaints are rising sharply this year."
    ],
    "correctAnswer": 1,
    "explanation": "\"The number of + plural noun\" takes a singular verb (\"has risen\"), whereas \"A number of + plural noun\" takes a plural verb (\"have risen\").",
    "subject": "English"
  },
  {
    "id": 649,
    "question": "Select the synonym most nearly similar in meaning to DILIGENT:",
    "options": [
      "Indolent",
      "Assiduous",
      "Negligent",
      "Perfidious"
    ],
    "correctAnswer": 1,
    "explanation": "Both \"diligent\" and \"assiduous\" describe showing great care, effort, and perseverance in one's work.",
    "subject": "English"
  },
  {
    "id": 650,
    "question": "Select the antonym most nearly opposite in meaning to CONCISE:",
    "options": [
      "Succinct",
      "Verbose",
      "Terse",
      "Pithy"
    ],
    "correctAnswer": 1,
    "explanation": "\"Concise\" means brief and clearly expressed; \"verbose\" means using more words than necessary (wordy).",
    "subject": "English"
  },
  {
    "id": 651,
    "question": "Complete the sentence: \"If the patrol car \\_____\\_ equipped with GPS telemetry, the control room would have tracked its exact route.\"",
    "options": [
      "is",
      "were / had been (past unreal) — choose had been",
      "will be",
      "has been"
    ],
    "correctAnswer": 1,
    "explanation": "The main clause uses \"would have tracked\" (Third Conditional), requiring the past perfect \"had been\" in the if-clause.",
    "subject": "English"
  },
  {
    "id": 652,
    "question": "Choose the correct meaning of the idiom \"To burn the midnight oil\":",
    "options": [
      "To waste valuable resources recklessly",
      "To work or study late into the night",
      "To destroy confidential files",
      "To start a fire accidentally"
    ],
    "correctAnswer": 1,
    "explanation": "\"Burning the midnight oil\" means working diligently late at night.",
    "subject": "English"
  },
  {
    "id": 653,
    "question": "Select the word that is spelled correctly:",
    "options": [
      "Occurence",
      "Occurrence",
      "Ocurrence",
      "Occurrance"
    ],
    "correctAnswer": 1,
    "explanation": "Occurrence has double c and double r (o-c-c-u-r-r-e-n-c-e).",
    "subject": "English"
  },
  {
    "id": 654,
    "question": "Identify the error in the sentence: \"Hardly had the technician (A) / rebooted the router (B) / than (C) / the network traffic resumed normally. (D)\"",
    "options": [
      "Part A",
      "Part B",
      "Part C",
      "Part D"
    ],
    "correctAnswer": 2,
    "explanation": "\"Hardly\" pairs with \"when\" (or \"before\"), never \"than\" (\"Hardly had... when\").",
    "subject": "English"
  },
  {
    "id": 655,
    "question": "Choose the correct passive voice: \"Who authorized this emergency lockdown?\"",
    "options": [
      "By whom was this emergency lockdown authorized?",
      "By whom this emergency lockdown was authorized?",
      "Who was this emergency lockdown authorized?",
      "By who was this emergency lockdown authorized?"
    ],
    "correctAnswer": 0,
    "explanation": "Interrogative \"Who\" becomes \"By whom\" followed by auxiliary inversion (was + subject + past participle).",
    "subject": "English"
  },
  {
    "id": 656,
    "question": "Select the synonym most nearly similar in meaning to EQUIVOCAL:",
    "options": [
      "Unambiguous",
      "Ambiguous",
      "Explicit",
      "Transparent"
    ],
    "correctAnswer": 1,
    "explanation": "\"Equivocal\" means open to more than one interpretation; vague or ambiguous.",
    "subject": "English"
  },
  {
    "id": 657,
    "question": "Select the antonym most nearly opposite in meaning to AUDACIOUS:",
    "options": [
      "Bold",
      "Timid",
      "Intrepid",
      "Valiant"
    ],
    "correctAnswer": 1,
    "explanation": "\"Audacious\" means showing a willingness to take bold risks; \"timid\" means showing a lack of courage or confidence.",
    "subject": "English"
  },
  {
    "id": 658,
    "question": "Complete the analogy: FIREWALL : INTRUSION :: \\_\\_ : \\_\\_",
    "options": [
      "Vaccine : Infection",
      "Engine : Gasoline",
      "Compass : North",
      "Telescope : Star"
    ],
    "correctAnswer": 0,
    "explanation": "A firewall protects a system against intrusion; similarly, a vaccine protects an organism against infection.",
    "subject": "English"
  },
  {
    "id": 659,
    "question": "Fill in the blank: \"The witness gave a \\_____\\_ account of the robbery, recalling the exact license plate digits and vehicle color without hesitation.\"",
    "options": [
      "lucid",
      "convoluted",
      "nebulous",
      "dubious"
    ],
    "correctAnswer": 0,
    "explanation": "\"Lucid\" means expressed clearly and easy to understand.",
    "subject": "English"
  },
  {
    "id": 660,
    "question": "Choose the correct preposition: \"All dispatch officers must abide \\_____\\_ the standard operating procedures issued by the authority.\"",
    "options": [
      "with",
      "by",
      "to",
      "on"
    ],
    "correctAnswer": 1,
    "explanation": "\"Abide by\" is the fixed phrasal verb meaning to accept or act in accordance with a rule or decision.",
    "subject": "English"
  },
  {
    "id": 661,
    "question": "Select the indirect speech: The commander said to the team, \"Bravo! You have averted a major traffic gridlock.\"",
    "options": [
      "The commander exclaimed with applause that they had averted a major traffic gridlock.",
      "The commander asked if they averted a major traffic gridlock.",
      "The commander said bravo they averted a major traffic gridlock.",
      "The commander ordered them to avert a major traffic gridlock."
    ],
    "correctAnswer": 0,
    "explanation": "Exclamations of praise (\"Bravo!\") convert into reported speech using \"applauded\" or \"exclaimed with applause/praise that...\" and shifting present perfect (\"have averted\") to past perfect (\"had averted\").",
    "subject": "English"
  },
  {
    "id": 662,
    "question": "Select the synonym most nearly similar in meaning to OBSOLETE:",
    "options": [
      "Modern",
      "Antiquated / Outdated",
      "Cutting-edge",
      "Perennial"
    ],
    "correctAnswer": 1,
    "explanation": "\"Obsolete\" means no longer produced or used; out of date.",
    "subject": "English"
  },
  {
    "id": 663,
    "question": "Select the antonym most nearly opposite in meaning to TRANSIENT:",
    "options": [
      "Fleeting",
      "Permanent",
      "Momentary",
      "Brief"
    ],
    "correctAnswer": 1,
    "explanation": "\"Transient\" means lasting only for a short time; \"permanent\" is its direct opposite.",
    "subject": "English"
  },
  {
    "id": 664,
    "question": "Identify the one-word substitution for: \"Something that is certain to happen and cannot be avoided.\"",
    "options": [
      "Inevitable",
      "Fallible",
      "Implausible",
      "Contingent"
    ],
    "correctAnswer": 0,
    "explanation": "\"Inevitable\" means unavoidable or bound to occur.",
    "subject": "English"
  },
  {
    "id": 665,
    "question": "Choose the grammatically correct sentence:",
    "options": [
      "Despite of heavy rain, the wireless relay tower remained operational.",
      "Despite heavy rain, the wireless relay tower remained operational.",
      "In spite heavy rain, the wireless relay tower remained operational.",
      "Although heavy rain, the wireless relay tower remained operational."
    ],
    "correctAnswer": 1,
    "explanation": "\"Despite\" never takes \"of\" (\"Despite + noun phrase\" or \"In spite of + noun phrase\").",
    "subject": "English"
  },
  {
    "id": 666,
    "question": "Fill in the blank: \"The forensic analyst scrutinized the metadata to \\_____\\_ whether the video clip had been altered.\"",
    "options": [
      "ascertain",
      "obfuscate",
      "fabricate",
      "squander"
    ],
    "correctAnswer": 0,
    "explanation": "\"Ascertain\" means to find something out for certain; make sure of.",
    "subject": "English"
  },
  {
    "id": 667,
    "question": "Select the synonym most nearly similar in meaning to CANDOR:",
    "options": [
      "Deceit",
      "Frankness",
      "Malice",
      "Hesitation"
    ],
    "correctAnswer": 1,
    "explanation": "\"Candor\" means the quality of being open, honest, and sincere in expression (\"frankness\").",
    "subject": "English"
  },
  {
    "id": 668,
    "question": "Select the antonym most nearly opposite in meaning to PROSPERITY:",
    "options": [
      "Affluence",
      "Adversity",
      "Opulence",
      "Abundance"
    ],
    "correctAnswer": 1,
    "explanation": "\"Prosperity\" means wealth and good fortune; \"adversity\" means hardship, misfortune, or difficulty.",
    "subject": "English"
  },
  {
    "id": 669,
    "question": "Choose the correct spelling:",
    "options": [
      "Conscientious",
      "Consciencious",
      "Consientious",
      "Conscientous"
    ],
    "correctAnswer": 0,
    "explanation": "Conscientious (c-o-n-s-c-i-e-n-t-i-o-u-s) is built from \"conscience\" + -tious.",
    "subject": "English"
  },
  {
    "id": 670,
    "question": "Identify the part of speech of the bold word: \"The patrol unit arrived within four minutes of the emergency broadcast.\"",
    "options": [
      "Adverb",
      "Preposition",
      "Conjunction",
      "Pronoun"
    ],
    "correctAnswer": 1,
    "explanation": "\"Within\" governs the noun phrase \"four minutes,\" functioning as a preposition of time.",
    "subject": "English"
  },
  {
    "id": 671,
    "question": "Complete the sentence: \"I prefer analyzing structured telemetry logs \\_____\\_ sifting through unindexed paper files.\"",
    "options": [
      "than",
      "to",
      "over",
      "from"
    ],
    "correctAnswer": 1,
    "explanation": "In formal English, \"prefer [gerund/noun] to [gerund/noun]\" is the standard idiomatic structure.",
    "subject": "English"
  },
  {
    "id": 672,
    "question": "What is the meaning of the Latin phrase \"Bona fide\"?",
    "options": [
      "In bad faith; fraudulent",
      "Genuine, authentic, and in good faith",
      "At first sight",
      "By the law itself"
    ],
    "correctAnswer": 1,
    "explanation": "\"Bona fide\" literally means \"in good faith,\" denoting genuine or legitimate status.",
    "subject": "English"
  },
  {
    "id": 673,
    "question": "Choose the word that best completes the sentence: \"Because the evidence was purely \\_____\\_, the prosecutor could not establish guilt beyond a reasonable doubt.\"",
    "options": [
      "irrefutable",
      "circumstantial",
      "conclusive",
      "tangible"
    ],
    "correctAnswer": 1,
    "explanation": "\"Circumstantial\" evidence relies on inference rather than direct observation, fitting the inability to prove guilt beyond a reasonable doubt.",
    "subject": "English"
  },
  {
    "id": 674,
    "question": "Select the synonym most nearly similar in meaning to ZEALOUS:",
    "options": [
      "Apathetic",
      "Fervent",
      "Indifferent",
      "Sluggish"
    ],
    "correctAnswer": 1,
    "explanation": "Both \"zealous\" and \"fervent\" mean having or showing great energy, passion, or enthusiasm in pursuit of a cause or objective.",
    "subject": "English"
  },
  {
    "id": 675,
    "question": "Identify the error in the sentence: \"The newly deployed sensors (A) / are much more accurate (B) / than (C) / the previous generation. (D)\"",
    "options": [
      "Part A",
      "Part B",
      "Part C",
      "Part D (Illogical comparison: compares \"sensors\" to \"generation\" instead of \"those of the previous generation\")"
    ],
    "correctAnswer": 3,
    "explanation": "Faulty comparison: sensors must be compared with *the sensors of* the previous generation (\"than those of the previous generation\").",
    "subject": "English"
  },
  {
    "id": 676,
    "question": "Choose the correct preposition: \"The city's optical network is resilient \\_____\\_ single-point fiber cuts thanks to its redundant ring topology.\"",
    "options": [
      "at",
      "to / against (choose to)",
      "into",
      "by"
    ],
    "correctAnswer": 1,
    "explanation": "\"Resilient to\" (or \"resilient against\") describes the ability to withstand or recover quickly from disruptions.",
    "subject": "English"
  },
  {
    "id": 677,
    "question": "Complete the sentence: \"Had I known the arterial highway was flooded, I \\_____\\_ an alternate route.\"",
    "options": [
      "will take",
      "would take",
      "would have taken",
      "had taken"
    ],
    "correctAnswer": 2,
    "explanation": "Third conditional (\"Had I known...\") takes \"would have + past participle\" (\"would have taken\").",
    "subject": "English"
  },
  {
    "id": 678,
    "question": "Select the antonym most nearly opposite in meaning to FRUGAL:",
    "options": [
      "Thrifty",
      "Extravagant",
      "Economical",
      "Prudent"
    ],
    "correctAnswer": 1,
    "explanation": "\"Frugal\" means sparing or economical with money/resources; \"extravagant\" means lacking restraint in spending.",
    "subject": "English"
  },
  {
    "id": 679,
    "question": "Choose the correct meaning of the idiom \"A blessing in disguise\":",
    "options": [
      "A hidden curse",
      "An apparent misfortune or setback that eventually results in something good",
      "A secret agent",
      "An unexpected financial bonus"
    ],
    "correctAnswer": 1,
    "explanation": "\"A blessing in disguise\" refers to an initially unfavorable event that yields unforeseen benefits.",
    "subject": "English"
  },
  {
    "id": 680,
    "question": "Fill in the blank: \"Ten kilometers \\_____\\_ a relatively short patrol sector for a motorized rapid-response unit.\"",
    "options": [
      "are",
      "is",
      "were",
      "have been"
    ],
    "correctAnswer": 1,
    "explanation": "Measurements of distance, time, weight, or money treated as a single unit take a singular verb (\"is\").",
    "subject": "English"
  },
  {
    "id": 681,
    "question": "According to the passage, why is an unpatched street camera a serious security concern beyond simple video downtime?",
    "options": [
      "It consumes excessive electricity from the city grid",
      "It can serve as an entry point (pivot) for attackers trying to breach core municipal networks",
      "It interferes with commercial FM radio broadcasts",
      "It causes physical traffic accidents"
    ],
    "correctAnswer": 1,
    "explanation": "The second sentence notes that an unpatched camera or unencrypted link \"can serve as an entry pivot for adversaries attempting to infiltrate core municipal networks.\"",
    "subject": "English"
  },
  {
    "id": 682,
    "question": "Which of the following is mentioned in the passage as part of a \"defense-in-depth\" strategy?",
    "options": [
      "Connecting all cameras directly to the public internet without firewalls",
      "Isolating field camera traffic onto separate Virtual Local Area Networks (VLANs)",
      "Storing passwords in plain text files",
      "Replacing fiber cables with unencrypted Wi-Fi"
    ],
    "correctAnswer": 1,
    "explanation": "The passage explicitly cites \"segregating field camera traffic onto isolated Virtual Local Area Networks (VLANs)\" as a key control.",
    "subject": "English"
  },
  {
    "id": 683,
    "question": "What hardware component is mentioned as supporting mutual TLS authentication on edge devices?",
    "options": [
      "Graphics Processing Units (GPUs)",
      "Trusted Platform Modules (TPMs)",
      "Solid-State Drives (SSDs)",
      "Uninterruptible Power Supplies (UPS)"
    ],
    "correctAnswer": 1,
    "explanation": "The text states agencies enforce \"mutual TLS authentication via hardware Trusted Platform Modules (TPMs).\"",
    "subject": "English"
  },
  {
    "id": 684,
    "question": "As used in the passage, the phrase \"cyber-physical asset\" implies that Safe City devices:",
    "options": [
      "Exist solely as virtual software in the cloud",
      "Combine networked digital computing/communication with direct real-world physical operations",
      "Are immune to software vulnerabilities",
      "Require no human maintenance"
    ],
    "correctAnswer": 1,
    "explanation": "Cyber-physical systems bridge digital networks and physical infrastructure/safety operations.",
    "subject": "English"
  },
  {
    "id": 685,
    "question": "What two overarching goals does securing edge sensors protect, according to the final sentence?",
    "options": [
      "Hardware resale value and advertising revenue",
      "Operational continuity and citizen privacy",
      "Satellite bandwidth and fuel efficiency",
      "Software licensing and tax collection"
    ],
    "correctAnswer": 1,
    "explanation": "The closing sentence states agencies \"safeguard both operational continuity and citizen privacy against evolving digital threats.\"",
    "subject": "English"
  },
  {
    "id": 686,
    "question": "The word \"inseparable\" in the first sentence means:",
    "options": [
      "Completely unrelated",
      "Unable to be separated or treated independently",
      "Easily replaced",
      "Temporarily suspended"
    ],
    "correctAnswer": 1,
    "explanation": "\"Inseparable\" means intrinsically linked so that one cannot be detached from the other.",
    "subject": "English"
  },
  {
    "id": 687,
    "question": "Which organization/unit is cited in the passage as continuously monitoring network packet flows?",
    "options": [
      "Traffic Engineering Agency",
      "Security Operations Centers (SOCs)",
      "Municipal Water Board",
      "Civil Aviation Authority"
    ],
    "correctAnswer": 1,
    "explanation": "The text mentions \"continuously monitoring packet flows through Security Operations Centers (SOCs).\"",
    "subject": "English"
  },
  {
    "id": 688,
    "question": "What is the primary purpose of the passage?",
    "options": [
      "To argue against installing surveillance cameras in cities",
      "To explain why robust cybersecurity controls are essential for protecting modern Safe City infrastructure and public trust",
      "To compare different brands of CCTV lenses",
      "To describe the history of the internet"
    ],
    "correctAnswer": 1,
    "explanation": "The passage explains the cyber risks facing networked Safe City sensors and outlines defense-in-depth measures to secure them.",
    "subject": "English"
  },
  {
    "id": 689,
    "question": "Which uninformed search algorithm explores as deeply as possible along each branch before backtracking, using O(b \\cdot m) linear memory where b is the branching factor and m is maximum depth?",
    "options": [
      "Breadth-First Search (BFS)",
      "Depth-First Search (DFS)",
      "Uniform-Cost Search",
      "Iterative Deepening A^*"
    ],
    "correctAnswer": 1,
    "explanation": "DFS uses a LIFO stack (or recursion) storing only the current path and sibling nodes, requiring O(bm) space compared to BFS's exponential O(b^d) memory.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 690,
    "question": "Which search algorithm combines the space efficiency of Depth-First Search (O(bd)) with the completeness and shortest-path optimality of Breadth-First Search (for unit step costs)?",
    "options": [
      "Hill Climbing",
      "Iterative Deepening Depth-First Search (IDDFS)",
      "Simulated Annealing",
      "Beam Search"
    ],
    "correctAnswer": 1,
    "explanation": "IDDFS repeatedly runs depth-limited DFS with increasing depth limits (0, 1, 2, \\dots, d), achieving BFS completeness/optimality with linear memory.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 691,
    "question": "What is the main weakness of simple Hill Climbing local search algorithms?",
    "options": [
      "Exponential memory consumption",
      "Getting trapped in local maxima, plateaus, or ridges where no immediate neighbor improves the objective function",
      "Guaranteeing global optimality too slowly",
      "Inability to evaluate heuristic functions"
    ],
    "correctAnswer": 1,
    "explanation": "Because pure Hill Climbing only moves uphill greedily, it stalls at local optima or flat plateaus unless enhanced with random restarts or Simulated Annealing.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 692,
    "question": "In Simulated Annealing, what role does the \"Temperature\" parameter T play during optimization?",
    "options": [
      "It measures GPU core heat",
      "High initial T allows the algorithm to occasionally accept worse moves to escape local optima, gradually cooling T → 0 so it converges greedily to a global optimum",
      "It fixes the learning rate at 1.0",
      "It deletes suboptimal features from the dataset"
    ],
    "correctAnswer": 1,
    "explanation": "Inspired by metallurgical annealing, worse moves are accepted with probability e^{-\\Delta E / T}, which shrinks as T cools down.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 693,
    "question": "In Supervised Machine Learning, what is the mathematical difference between Classification and Regression?",
    "options": [
      "Classification predicts continuous real-valued quantities; Regression predicts discrete categorical class labels",
      "Classification predicts discrete categorical class labels; Regression predicts continuous numerical quantities",
      "Classification is unsupervised; Regression is supervised",
      "Classification uses neural networks; Regression uses only SQL"
    ],
    "correctAnswer": 1,
    "explanation": "Classification outputs discrete categories (e.g., Vehicle, Pedestrian, Cyclist), while regression outputs continuous numbers (e.g., predicted traffic speed in km/h).",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 694,
    "question": "Why is Logistic Regression a classification algorithm despite having \"Regression\" in its name?",
    "options": [
      "It predicts continuous house prices",
      "It passes a linear combination of inputs through the Logistic (Sigmoid) function \\sigma(z) = \\frac{1}{1 + e^{-z}} to output class probabilities in (0, 1)",
      "It uses K-Means centroids internally",
      "It only works on time-series forecasting"
    ],
    "correctAnswer": 1,
    "explanation": "Logistic regression models the log-odds of binary class membership via the sigmoid activation function.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 695,
    "question": "What is Cross-Entropy Loss (Log Loss) used for in training neural network classifiers?",
    "options": [
      "Measuring the Euclidean distance between bounding box centers",
      "Measuring the dissimilarity between the true target probability distribution and the predicted class probability distribution",
      "Computing the number of hidden layers",
      "Pruning inactive neurons"
    ],
    "correctAnswer": 1,
    "explanation": "Cross-entropy heavily penalizes confident wrong probability predictions, providing smooth gradients for gradient-based optimization.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 696,
    "question": "In Convolutional Neural Networks (CNNs), what does Batch Normalization accomplish?",
    "options": [
      "Compresses training images to 1-bit monochrome",
      "Normalizes layer inputs across each mini-batch to zero mean and unit variance (with learned scale/shift parameters), stabilizing and accelerating training",
      "Reduces the dataset size by 50%",
      "Replaces convolutional kernels with fully connected layers"
    ],
    "correctAnswer": 1,
    "explanation": "BatchNorm mitigates internal covariate shift, permits higher learning rates, and acts as a mild regularizer.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 697,
    "question": "What is Non-Maximum Suppression (NMS) in object detection pipelines (such as YOLO or Faster R-CNN)?",
    "options": [
      "Deleting all detected objects with confidence above 90%",
      "A post-processing algorithm that eliminates redundant, overlapping bounding boxes around the same object by retaining only the highest-confidence box and suppressing neighbors exceeding an IoU threshold",
      "Upsampling low-resolution CCTV frames",
      "Converting RGB images to grayscale"
    ],
    "correctAnswer": 1,
    "explanation": "Object detectors routinely generate multiple overlapping candidate boxes per object; NMS prunes duplicates cleanly using confidence scores and IoU overlap.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 698,
    "question": "In Natural Language Processing, what are Word Embeddings (such as Word2Vec or GloVe)?",
    "options": [
      "Sparse one-hot vectors of size 100,000 filled mostly with zeros",
      "Dense, low-dimensional continuous vector representations where semantically similar words occupy nearby points in vector space",
      "Alphabetical indexes at the back of textbooks",
      "Audio waveform recordings of spoken words"
    ],
    "correctAnswer": 1,
    "explanation": "Dense word embeddings capture semantic and syntactic relationships geometrically (e.g., \\vec{king} - \\vec{man} + \\vec{woman} approximately \\vec{queen}).",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 699,
    "question": "What is Positional Encoding in Transformer models, and why is it necessary?",
    "options": [
      "Compressing model weights onto disk",
      "Injecting sequence order information into token embeddings because self-attention processes all tokens simultaneously in parallel without inherent recurrence or convolution",
      "Translating GPS coordinates into text",
      "Sorting output tokens alphabetically"
    ],
    "correctAnswer": 1,
    "explanation": "Since pure self-attention is permutation-equivariant, sinusoidal or learned positional encodings (like RoPE) inform the Transformer of token order.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 700,
    "question": "In Large Language Models, what does Fine-Tuning (or LoRA — Low-Rank Adaptation) do?",
    "options": [
      "Deletes the pre-trained weights completely",
      "Adapts a general-purpose pre-trained foundation model to a specialized domain or instruction-following task by updating weights (or compact low-rank adapter matrices) on domain-specific examples",
      "Increases the screen brightness of the operator monitor",
      "Converts PDF files into Word documents"
    ],
    "correctAnswer": 1,
    "explanation": "LoRA freezes pre-trained weights and injects small trainable low-rank decomposition matrices, drastically lowering GPU memory requirements for domain adaptation.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 701,
    "question": "In Bayesian Networks (Probabilistic Graphical Models), what is a Directed Acyclic Graph (DAG) used to represent?",
    "options": [
      "Infinite feedback loops in control circuits",
      "Random variables as nodes and conditional probabilistic dependencies as directed edges without cycles",
      "Sorting algorithms",
      "Relational database primary keys"
    ],
    "correctAnswer": 1,
    "explanation": "Bayesian networks encode joint probability distributions compactly using conditional independence assumptions over a DAG.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 702,
    "question": "Which hyperparameter controls the step size taken along the negative gradient direction during Gradient Descent optimization?",
    "options": [
      "Batch Size",
      "Learning Rate (\\eta or \\alpha)",
      "Dropout Rate",
      "Number of Epochs"
    ],
    "correctAnswer": 1,
    "explanation": "\\theta_{t+1} = \\theta_t - \\eta \\nabla_\\theta J(\\theta_t); too large a learning rate causes divergence, while too small a rate causes sluggish convergence.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 703,
    "question": "What is Early Stopping during neural network training?",
    "options": [
      "Terminating training after the very first batch",
      "Monitoring validation loss during training and halting training once validation performance stops improving (before overfitting degrades generalization)",
      "Turning off the computer abruptly",
      "Removing hidden layers mid-training"
    ],
    "correctAnswer": 1,
    "explanation": "Early stopping prevents overfitting by checkpointing the model weights at the point of lowest validation error.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 704,
    "question": "In Computer Vision for Safe City traffic analytics, what is Optical Flow?",
    "options": [
      "Measuring light attenuation inside fiber-optic cables",
      "Estimating the apparent 2D motion field of pixels/objects between consecutive video frames to track vehicle trajectories and speeds",
      "Filtering dust from camera lenses",
      "Compressing JPEG thumbnails"
    ],
    "correctAnswer": 1,
    "explanation": "Optical flow tracks pixel brightness patterns across sequential frames to estimate velocity vectors and detect wrong-way driving or crowd movement.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 705,
    "question": "Which AI evaluation scenario measures a model's ability to classify classes it has never seen during training by leveraging semantic text descriptions or attribute embeddings?",
    "options": [
      "Supervised Overfitting",
      "Zero-Shot Learning (ZSL)",
      "K-Means Clustering",
      "Linear Interpolation"
    ],
    "correctAnswer": 1,
    "explanation": "Zero-shot models (like CLIP) align visual and textual embedding spaces so unseen categories can be recognized from natural language prompts.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 706,
    "question": "In Multi-Agent Systems and Game Theory, what is a Nash Equilibrium?",
    "options": [
      "A state where every player receives zero payoff",
      "A strategic profile where no player can unilaterally improve their own payoff by changing only their own strategy while other players keep theirs unchanged",
      "A cooperative agreement enforced by a central referee",
      "A depth-first search cutoff"
    ],
    "correctAnswer": 1,
    "explanation": "At a Nash Equilibrium, each player's strategy is a best response to the strategies chosen by all other players.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 707,
    "question": "What is Data Augmentation in Computer Vision training?",
    "options": [
      "Deleting blurry images from disk",
      "Artificially expanding training dataset diversity by applying label-preserving transformations (random flips, crops, rotations, brightness/contrast shifts) to existing images",
      "Buying additional hard drives",
      "Converting video into text logs"
    ],
    "correctAnswer": 1,
    "explanation": "Data augmentation improves model invariance to lighting, camera angle, and scale variations without requiring extra manual labeling.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 708,
    "question": "Which metric is standardly used to evaluate the quality of machine-translated text against human reference translations by comparing n-gram overlap?",
    "options": [
      "IoU",
      "BLEU Score",
      "Gini Impurity",
      "Silhouette Score"
    ],
    "correctAnswer": 1,
    "explanation": "BLEU (Bilingual Evaluation Understudy) measures modified n-gram precision with a brevity penalty against reference translations.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 709,
    "question": "In Fuzzy Logic systems (used in adaptive traffic signal control), how do truth values differ from classical Boolean logic?",
    "options": [
      "Fuzzy logic only allows 0 or 1",
      "Fuzzy logic allows continuous degrees of membership in the real interval [0, 1] (e.g., \"traffic density is 0.75 High\") to handle imprecision and linguistic rules",
      "Fuzzy logic ignores sensor inputs",
      "Fuzzy logic requires quantum processors"
    ],
    "correctAnswer": 1,
    "explanation": "Lotfi Zadeh's fuzzy set theory models partial truth and smooth transitions across linguistic variables (Low, Medium, High).",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 710,
    "question": "Which statistical metric measures the dispersion of data points around the mean in the same units as the original variable?",
    "options": [
      "Variance (\\sigma^2)",
      "Standard Deviation (\\sigma)",
      "Skewness",
      "Kurtosis"
    ],
    "correctAnswer": 1,
    "explanation": "Standard deviation \\sigma = \\sqrt{Variance} restores the original measurement units (e.g., seconds or kilometers).",
    "subject": "Data Sciences"
  },
  {
    "id": 711,
    "question": "What does Kurtosis describe about the shape of a probability distribution?",
    "options": [
      "Left-to-right asymmetry",
      "The \"tailedness\" and propensity for extreme outliers relative to a normal distribution",
      "The arithmetic median",
      "The sample size n"
    ],
    "correctAnswer": 1,
    "explanation": "High kurtosis (leptokurtic) indicates heavy tails with more frequent extreme outliers than a Gaussian distribution.",
    "subject": "Data Sciences"
  },
  {
    "id": 712,
    "question": "In clustering validation, what does the Silhouette Score (s \\in [-1, +1]) measure?",
    "options": [
      "Execution speed in milliseconds",
      "How similar an object is to its own cluster (cohesion) compared to other clusters (separation), where values near +1 indicate well-separated clusters",
      "The number of missing values in a column",
      "Linear regression slope"
    ],
    "correctAnswer": 1,
    "explanation": "s(i) = \\frac{b(i) - a(i)}{\\max(a(i), b(i))} evaluates cluster quality without requiring ground-truth labels.",
    "subject": "Data Sciences"
  },
  {
    "id": 713,
    "question": "Which heuristic visual method plots the Within-Cluster Sum of Squares (WCSS / Inertia) against increasing values of K to help select the optimal number of clusters in K-Means?",
    "options": [
      "ROC Curve",
      "Elbow Method",
      "Q-Q Plot",
      "Confusion Matrix"
    ],
    "correctAnswer": 1,
    "explanation": "The \"elbow\" inflection point indicates where adding more clusters yields diminishing reductions in inertia.",
    "subject": "Data Sciences"
  },
  {
    "id": 714,
    "question": "What is the purpose of a Q-Q (Quantile-Quantile) Plot in exploratory data analysis?",
    "options": [
      "Counting SQL queries per second",
      "Visually assessing whether a dataset follows a theoretical probability distribution (such as a Normal distribution) by plotting sample quantiles against theoretical quantiles",
      "Comparing two pie charts",
      "Visualizing geographic maps"
    ],
    "correctAnswer": 1,
    "explanation": "If sample points lie closely along the 45^\\circ reference diagonal on a Q-Q plot, the data matches the target distribution.",
    "subject": "Data Sciences"
  },
  {
    "id": 715,
    "question": "Which missing-data mechanism occurs when the probability that a value is missing depends neither on observed data nor on the missing values themselves (completely random sensor glitch)?",
    "options": [
      "MNAR (Missing Not At Random)",
      "MAR (Missing At Random)",
      "MCAR (Missing Completely At Random)",
      "Censored Truncation"
    ],
    "correctAnswer": 2,
    "explanation": "Under MCAR, missingness is independent of all variables, so complete-case analysis remains unbiased (though with reduced sample size).",
    "subject": "Data Sciences"
  },
  {
    "id": 716,
    "question": "Why is Median Imputation generally preferred over Mean Imputation when filling missing values in a skewed numerical feature (such as emergency response times with rare extreme delays)?",
    "options": [
      "Median is always equal to zero",
      "The median is robust against extreme outliers, whereas the mean is pulled heavily toward the skewed tail",
      "Mean imputation works only on text columns",
      "Median imputation creates new columns automatically"
    ],
    "correctAnswer": 1,
    "explanation": "Because the 50th percentile ignores tail magnitudes, median imputation preserves central tendency cleanly in skewed distributions.",
    "subject": "Data Sciences"
  },
  {
    "id": 717,
    "question": "In Feature Selection, what is the difference between Filter Methods and Wrapper Methods?",
    "options": [
      "Filter methods evaluate feature relevance using fast statistical metrics (e.g., Pearson correlation, Mutual Information, Chi-Square) independent of any ML model; Wrapper methods evaluate feature subsets by repeatedly training and scoring an actual predictive model (e.g., Recursive Feature Elimination)",
      "Filter methods are slower than Wrapper methods",
      "Wrapper methods ignore model accuracy",
      "Filter methods only work on images"
    ],
    "correctAnswer": 0,
    "explanation": "Filter methods are computationally fast and model-agnostic, while Wrapper methods capture feature interactions with a specific estimator at higher computational cost.",
    "subject": "Data Sciences"
  },
  {
    "id": 718,
    "question": "What does Variance Inflation Factor (VIF) diagnose in regression modeling?",
    "options": [
      "Target class imbalance",
      "The severity of multicollinearity among independent predictor variables (typically VIF > 5 or 10 signals problematic collinearity)",
      "Hardware memory leaks",
      "Residual autocorrelation"
    ],
    "correctAnswer": 1,
    "explanation": "VIF_j = \\frac{1}{1 - R_j^2} quantifies how much the variance of regression coefficient \\hat{\\beta}_j is inflated due to linear dependence on other predictors.",
    "subject": "Data Sciences"
  },
  {
    "id": 719,
    "question": "In time-series analysis, what does Seasonality refer to?",
    "options": [
      "Long-term multi-year upward or downward drift",
      "Regular, predictable periodic fluctuations that repeat over fixed calendar intervals (such as hourly rush-hour traffic peaks or weekly weekend patterns)",
      "Unpredictable white noise shocks",
      "Sudden permanent structural breaks"
    ],
    "correctAnswer": 1,
    "explanation": "Seasonality captures recurring cycles of fixed, known periodicity (daily, weekly, monthly, annual).",
    "subject": "Data Sciences"
  },
  {
    "id": 720,
    "question": "Which exponential smoothing or forecasting decomposition model splits a time series into Trend (T_t), Seasonality (S_t), and Residual/Irregular (R_t) components?",
    "options": [
      "K-Nearest Neighbors",
      "STL (Seasonal-Trend decomposition using Loess) / Classical Decomposition",
      "Naive Bayes",
      "Apriori Association Rules"
    ],
    "correctAnswer": 1,
    "explanation": "Additive (Y_t = T_t + S_t + R_t) or multiplicative (Y_t = T_t × S_t × R_t) decomposition isolates underlying trend and seasonal cycles from noise.",
    "subject": "Data Sciences"
  },
  {
    "id": 721,
    "question": "In Association Rule Mining (Market Basket Analysis), what does the Lift metric of a rule A → B indicate when Lift(A → B) > 1?",
    "options": [
      "Items A and B never appear together",
      "Items A and B occur together more frequently than expected if they were statistically independent (positive association)",
      "Item A causes item B to be deleted",
      "The dataset has zero transactions"
    ],
    "correctAnswer": 1,
    "explanation": "Lift(A → B) = \\frac{P(A \\cap B)}{P(A) P(B)}; values > 1 indicate positive co-occurrence beyond random chance.",
    "subject": "Data Sciences"
  },
  {
    "id": 722,
    "question": "In Data Engineering, what is Change Data Capture (CDC)?",
    "options": [
      "Capturing screenshots of user monitors",
      "A design pattern that tracks and streams incremental row-level inserts, updates, and deletes from an operational OLTP database to downstream warehouses or Kafka topics in near real-time",
      "Compressing historical backups once a decade",
      "Encrypting database passwords"
    ],
    "correctAnswer": 1,
    "explanation": "Log-based CDC (e.g., Debezium) reads database transaction logs to propagate real-time data mutations without heavy polling queries.",
    "subject": "Data Sciences"
  },
  {
    "id": 723,
    "question": "Which SQL/OLAP operation aggregates data upward along a dimensional hierarchy (for example, summarizing incident counts from Beat → Police Station → District → Province)?",
    "options": [
      "Drill-Down",
      "Roll-Up",
      "Slice",
      "Pivot"
    ],
    "correctAnswer": 1,
    "explanation": "Roll-Up climbs up a concept hierarchy to coarser granularity, whereas Drill-Down navigates from summary data down to finer detail.",
    "subject": "Data Sciences"
  },
  {
    "id": 724,
    "question": "What is Simpson's Paradox in statistical data analysis?",
    "options": [
      "When a larger sample produces wider confidence intervals",
      "A phenomenon in which a trend or association appears within several individual subgroups of data but disappears or reverses direction when those subgroups are aggregated together",
      "When the mean equals the mode",
      "When two variables have zero variance"
    ],
    "correctAnswer": 1,
    "explanation": "Simpson's Paradox arises from confounding variables and unequal subgroup sizes, underscoring the need for stratified domain analysis.",
    "subject": "Data Sciences"
  },
  {
    "id": 725,
    "question": "In Bayesian statistics, what is a Prior Distribution?",
    "options": [
      "The final accuracy score on the test set",
      "The probability distribution expressing one's initial belief or domain knowledge about a parameter before observing new evidence",
      "The noise floor of a sensor",
      "The uniform random seed in Python"
    ],
    "correctAnswer": 1,
    "explanation": "Bayes' rule combines the prior distribution with the data likelihood to yield the updated posterior distribution.",
    "subject": "Data Sciences"
  },
  {
    "id": 726,
    "question": "Which distance metric measures the angle (orientation similarity) between two non-zero vectors rather than their Euclidean magnitude, making it standard for comparing high-dimensional text TF-IDF or embedding vectors?",
    "options": [
      "Manhattan Distance (L_1)",
      "Cosine Similarity",
      "Hamming Distance",
      "Chebyshev Distance"
    ],
    "correctAnswer": 1,
    "explanation": "\\cos(\\theta) = \\frac{A \\cdot B}{\\|A\\| \\|B\\|} measures directional alignment independent of document length/vector norm.",
    "subject": "Data Sciences"
  },
  {
    "id": 727,
    "question": "What is Stratified K-Fold Cross-Validation, and when is it essential?",
    "options": [
      "Shuffling rows completely randomly without checking class labels",
      "Ensuring that every fold preserves the exact same percentage of samples of each target class as the complete dataset—essential for imbalanced classification datasets",
      "Using only 1 fold for training",
      "Grouping columns alphabetically"
    ],
    "correctAnswer": 1,
    "explanation": "Stratified K-Fold prevents folds from accidentally omitting rare minority classes in skewed datasets.",
    "subject": "Data Sciences"
  },
  {
    "id": 728,
    "question": "In data visualization, why should 3D Pie Charts generally be avoided in analytical dashboards and executive briefings?",
    "options": [
      "They cannot be exported to PDF",
      "Perspective tilt distorts slice angles and surface areas visually, misleading human perception of relative proportions",
      "They require GPU acceleration",
      "They only support two categories"
    ],
    "correctAnswer": 1,
    "explanation": "3D perspective foreshortens rear slices and exaggerates foreground slices; clean horizontal bar charts or 2D dot plots communicate proportions far more accurately.",
    "subject": "Data Sciences"
  },
  {
    "id": 729,
    "question": "What is Schema-on-Read versus Schema-on-Write?",
    "options": [
      "Schema-on-Write validates and enforces rigid table structure during data ingestion (traditional RDBMS/Data Warehouse); Schema-on-Read stores raw flexible data first and applies structure dynamically when queried (Data Lake)",
      "Both terms mean deleting database schemas",
      "Schema-on-Read works only on printed paper",
      "Schema-on-Write requires no data types"
    ],
    "correctAnswer": 0,
    "explanation": "Schema-on-Write ensures clean, structured ingestion upfront, whereas Schema-on-Read provides agility for raw semi-structured/unstructured logs and media.",
    "subject": "Data Sciences"
  },
  {
    "id": 730,
    "question": "Which non-parametric statistical test is the distribution-free alternative to the two-sample independent Student's t-test when data is heavily skewed or ordinal?",
    "options": [
      "Pearson Correlation Test",
      "Mann-Whitney U Test (Wilcoxon Rank-Sum Test)",
      "One-Way ANOVA",
      "Durbin-Watson Test"
    ],
    "correctAnswer": 1,
    "explanation": "The Mann-Whitney U test compares rank distributions between two independent groups without assuming normality.",
    "subject": "Data Sciences"
  },
  {
    "id": 731,
    "question": "Who was the first Prime Minister of Pakistan, serving from August 1947 until his assassination in October 1951?",
    "options": [
      "Khawaja Nazimuddin",
      "Nawabzada Liaquat Ali Khan",
      "Muhammad Ali Bogra",
      "Hussain Shaheed Suhrawardy"
    ],
    "correctAnswer": 1,
    "explanation": "Liaquat Ali Khan served as Pakistan's first Prime Minister and was assassinated at Company Bagh (now Liaquat Bagh), Rawalpindi, on October 16, 1951.",
    "subject": "General Knowledge"
  },
  {
    "id": 732,
    "question": "Which constitutional body in Pakistan resolves disputes over financial resource distribution between the Federal Government and the four Provinces?",
    "options": [
      "Election Commission of Pakistan (ECP)",
      "National Finance Commission (NFC)",
      "Council of Islamic Ideology (CII)",
      "Federal Public Service Commission (FPSC)"
    ],
    "correctAnswer": 1,
    "explanation": "Constituted under Article 160 of the 1973 Constitution, the NFC formulates the NFC Award distributing divisible-pool taxes vertically and horizontally.",
    "subject": "General Knowledge"
  },
  {
    "id": 733,
    "question": "Under which article of the 1973 Constitution of Pakistan is the Council of Common Interests (CCI) established to resolve inter-provincial and federal-provincial policy matters?",
    "options": [
      "Article 153",
      "Article 184",
      "Article 243",
      "Article 58"
    ],
    "correctAnswer": 0,
    "explanation": "Article 153 establishes the Council of Common Interests (CCI), chaired by the Prime Minister with all four Chief Ministers and three federal ministers.",
    "subject": "General Knowledge"
  },
  {
    "id": 734,
    "question": "Which desert in Punjab lies between the Indus River and the Jhelum/Chenab rivers (Sindh Sagar Doab)?",
    "options": [
      "Cholistan Desert",
      "Thal Desert",
      "Thar Desert",
      "Kharan Desert"
    ],
    "correctAnswer": 1,
    "explanation": "The Thal Desert spans Bhakkar, Khushab, Mianwali, Layyah, and Muzaffargarh districts in the Sindh Sagar Doab.",
    "subject": "General Knowledge"
  },
  {
    "id": 735,
    "question": "What is the name of the region between the Ravi and Chenab rivers in Punjab?",
    "options": [
      "Bari Doab",
      "Rechna Doab",
      "Chaj Doab",
      "Sindh Sagar Doab"
    ],
    "correctAnswer": 1,
    "explanation": "Rechna Doab (Ravi + Chenab); Chaj Doab (Chenab + Jhelum); Bari Doab (Beas + Ravi).",
    "subject": "General Knowledge"
  },
  {
    "id": 736,
    "question": "Which city in Punjab is famously known as the \"City of Saints\" (*Madinat-ul-Auliya*) and hosts one of the major regional Safe City command centers?",
    "options": [
      "Sialkot",
      "Multan",
      "Gujranwala",
      "Sargodha"
    ],
    "correctAnswer": 1,
    "explanation": "Multan is historically known as the City of Saints and is a major Safe City hub in South Punjab.",
    "subject": "General Knowledge"
  },
  {
    "id": 737,
    "question": "Which Pakistani federal agency is mandated to investigate cybercrimes, human trafficking, corporate fraud, and immigration offenses nationwide?",
    "options": [
      "NAB",
      "FIA (Federal Investigation Agency)",
      "PEMRA",
      "NEPRA"
    ],
    "correctAnswer": 1,
    "explanation": "The FIA (and its specialized Cyber Crime Wing / NCCIA) enforces federal laws including PECA 2016.",
    "subject": "General Knowledge"
  },
  {
    "id": 738,
    "question": "In which year was the 1973 Constitution of Pakistan enforced?",
    "options": [
      "March 23, 1973",
      "August 14, 1973",
      "April 10, 1973",
      "July 5, 1977"
    ],
    "correctAnswer": 1,
    "explanation": "Passed by the National Assembly on April 10, 1973, and authenticated on April 12, the Constitution came into force on August 14, 1973.",
    "subject": "General Knowledge"
  },
  {
    "id": 739,
    "question": "Which plateau in northern Punjab encompasses Rawalpindi, Attock, Chakwal, and Jhelum districts and is bordered by the Salt Range to the south?",
    "options": [
      "Balochistan Plateau",
      "Pothohar Plateau",
      "Deccan Plateau",
      "Pamir Plateau"
    ],
    "correctAnswer": 1,
    "explanation": "The Pothohar Plateau lies between the Indus and Jhelum rivers, bounded on the north by the Margalla/Kala Chitta hills and on the south by the Salt Range.",
    "subject": "General Knowledge"
  },
  {
    "id": 740,
    "question": "Which Pakistani national space agency launched Pakistan's first satellite Badr-1 in July 1990?",
    "options": [
      "PAEC",
      "SUPARCO (Space and Upper Atmosphere Research Commission)",
      "NESCOM",
      "PCSIR"
    ],
    "correctAnswer": 1,
    "explanation": "Founded in 1961 (with Dr. Abdus Salam as founding director), SUPARCO is Pakistan's national space agency.",
    "subject": "General Knowledge"
  },
  {
    "id": 741,
    "question": "Which mountain range separates Pakistan from Afghanistan in the northwest and contains the famous Khyber Pass?",
    "options": [
      "Karakoram Range",
      "Hindu Kush / Safed Koh (Spin Ghar)",
      "Kirthar Range",
      "Sulaiman Range"
    ],
    "correctAnswer": 1,
    "explanation": "The Hindu Kush and Safed Koh (Spin Ghar) ranges form the rugged northwestern frontier between Pakistan and Afghanistan.",
    "subject": "General Knowledge"
  },
  {
    "id": 742,
    "question": "What is the total length of Pakistan's coastline along the Arabian Sea (spanning Sindh and Balochistan)?",
    "options": [
      "Approximately 450 km",
      "Approximately 1,046 km (approx. 990–1,058 km)",
      "Approximately 2,200 km",
      "Approximately 3,100 km"
    ],
    "correctAnswer": 1,
    "explanation": "Pakistan's coastline stretches roughly 1,046 km (650 miles) from Sir Creek in Sindh to Jiwani near the Iranian border in Balochistan.",
    "subject": "General Knowledge"
  },
  {
    "id": 743,
    "question": "Which international strait located between Oman and Iran is the world's most critical oil transit chokepoint, lying just west of Pakistan's Gwadar coast?",
    "options": [
      "Strait of Malacca",
      "Strait of Hormuz",
      "Bab-el-Mandeb",
      "Bosphorus Strait"
    ],
    "correctAnswer": 1,
    "explanation": "Roughly one-fifth of global petroleum liquids pass through the Strait of Hormuz connecting the Persian Gulf to the Gulf of Oman and Arabian Sea.",
    "subject": "General Knowledge"
  },
  {
    "id": 744,
    "question": "Which specialized UN agency headquartered in Geneva, Switzerland, sets global standards for telecommunications, radio spectrum allocation, and satellite orbital slots?",
    "options": [
      "UNESCO",
      "ITU (International Telecommunication Union)",
      "WHO",
      "ILO"
    ],
    "correctAnswer": 1,
    "explanation": "The ITU (founded in 1865, headquartered in Geneva) coordinates global radio-frequency spectrum, satellite orbits, and international telecom standards.",
    "subject": "General Knowledge"
  },
  {
    "id": 745,
    "question": "Who was the author of Pakistan's national anthem lyrics, and in what language are the lyrics primarily composed?",
    "options": [
      "Allama Iqbal; Urdu",
      "Hafeez Jalandhari; Persianized Urdu (predominantly Persian vocabulary with Urdu grammatical particles)",
      "Faiz Ahmed Faiz; Punjabi",
      "Josh Malihabadi; Arabic"
    ],
    "correctAnswer": 1,
    "explanation": "Hafeez Jalandhari wrote the lyrics in highly Persianized Urdu (only one word, *\"ka\"*, is exclusively Urdu).",
    "subject": "General Knowledge"
  },
  {
    "id": 746,
    "question": "Which historic fort in Lahore, inscribed as a UNESCO World Heritage Site alongside Shalimar Gardens, houses the famous *Sheesh Mahal* (Palace of Mirrors)?",
    "options": [
      "Rohtas Fort",
      "Lahore Fort (Shahi Qila)",
      "Derawar Fort",
      "Ranikot Fort"
    ],
    "correctAnswer": 1,
    "explanation": "Built and expanded by Mughal emperors Akbar, Jahangir, and Shah Jahan, Lahore Fort contains the iconic Sheesh Mahal.",
    "subject": "General Knowledge"
  },
  {
    "id": 747,
    "question": "What does NADRA's e-Sahulat / Verisys integration allow law enforcement and Safe City operators to perform in real time?",
    "options": [
      "Issue international passports at traffic signals",
      "Verify citizen identity credentials and CNIC records instantaneously during field checks and emergency dispatch verification",
      "Collect provincial agricultural tax",
      "Monitor weather satellites"
    ],
    "correctAnswer": 1,
    "explanation": "Verisys APIs enable real-time biometric and CNIC verification for police and authorized institutions.",
    "subject": "General Knowledge"
  },
  {
    "id": 748,
    "question": "Which lake in Sindh is the largest natural freshwater lake in Pakistan?",
    "options": [
      "Saif-ul-Muluk Lake",
      "Manchar Lake",
      "Hanna Lake",
      "Attabad Lake"
    ],
    "correctAnswer": 1,
    "explanation": "Manchar Lake, located west of the Indus River in Jamshoro/Dadu districts of Sindh, is Pakistan's largest natural freshwater lake.",
    "subject": "General Knowledge"
  },
  {
    "id": 749,
    "question": "Which Pakistani constitutional amendment merged the Federally Administered Tribal Areas (FATA) into Khyber Pakhtunkhwa province in May 2018?",
    "options": [
      "18th Amendment",
      "21st Amendment",
      "25th Amendment",
      "26th Amendment"
    ],
    "correctAnswer": 2,
    "explanation": "The 25th Constitutional Amendment (May 2018) integrated FATA into Khyber Pakhtunkhwa, extending regular constitutional, judicial, and policing jurisdiction.",
    "subject": "General Knowledge"
  },
  {
    "id": 750,
    "question": "Which global cybersecurity and law enforcement organization, headquartered in Lyon, France, facilitates international police cooperation and issues Red Notices?",
    "options": [
      "Europol",
      "INTERPOL (International Criminal Police Organization)",
      "NATO",
      "UNODC"
    ],
    "correctAnswer": 1,
    "explanation": "INTERPOL (headquartered in Lyon, France; Pakistan's NCB is hosted at FIA Headquarters, Islamabad) connects 196 member countries for cross-border policing cooperation.",
    "subject": "General Knowledge"
  },
  {
    "id": 751,
    "question": "In 5G New Radio (NR) network architecture, which core network design paradigm replaces legacy point-to-point interfaces with cloud-native microservices communicating over HTTP/2 RESTful APIs?",
    "options": [
      "Circuit-Switched Core (CS Core)",
      "Service-Based Architecture (SBA)",
      "Asynchronous Transfer Mode (ATM) Core",
      "Frame Relay Mesh"
    ],
    "correctAnswer": 1,
    "explanation": "The 5G Core (5GC) utilizes a Service-Based Architecture (SBA) where network functions (AMF, SMF, UPF, AUSF) expose standardized HTTP/2 REST APIs.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 752,
    "question": "Which 5G use-case category is specifically engineered for mission-critical public safety, remote emergency dispatch, and autonomous vehicles requiring sub-millisecond latency and 99.999\\% reliability?",
    "options": [
      "eMBB (Enhanced Mobile Broadband)",
      "URLLC (Ultra-Reliable Low-Latency Communication)",
      "mMTC (Massive Machine-Type Communications)",
      "Narrowband IoT (NB-IoT)"
    ],
    "correctAnswer": 1,
    "explanation": "ITU IMT-2020 divides 5G into eMBB (high throughput), mMTC (massive IoT density), and URLLC (mission-critical ultra-low latency and high reliability).",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 753,
    "question": "In cellular radio network planning, what does Frequency Reuse achieve?",
    "options": [
      "Eliminating all base station antennas",
      "Increasing total network subscriber capacity across a metropolitan area by assigning identical frequency channels to geographically separated non-adjacent cells",
      "Boosting transmitter power to 10 kW",
      "Converting analog voice into Morse code"
    ],
    "correctAnswer": 1,
    "explanation": "Cellular frequency reuse repeats spectrum channels across distant cells separated by a reuse distance D sufficient to keep co-channel interference below acceptable thresholds.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 754,
    "question": "What is Massive MIMO in modern 4G-Advanced and 5G base stations?",
    "options": [
      "Installing a single giant omnidirectional whip antenna",
      "Equipping base stations with large two-dimensional arrays of dozens or hundreds of antenna elements to perform 3D beamforming and spatial multiplexing (MU-MIMO)",
      "Transmitting over underwater copper cables",
      "Using frequency modulation on AM bands"
    ],
    "correctAnswer": 1,
    "explanation": "Massive MIMO focuses narrow RF energy beams directly toward individual users (beamforming) and serves multiple users simultaneously on the same time-frequency resource.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 755,
    "question": "In optical fiber communications, what is the Numerical Aperture (NA) of an optical fiber?",
    "options": [
      "The physical length of the fiber spool in kilometers",
      "A dimensionless measure of the light-gathering ability of the fiber, defined by the maximum acceptance angle \\sin(\\theta_{\\max}) = \\sqrt{n_{core}^2 - n_{cladding}^2}",
      "The laser wavelength in nanometers",
      "The attenuation loss per fusion splice"
    ],
    "correctAnswer": 1,
    "explanation": "Numerical Aperture depends on the refractive indices of the core (n_1) and cladding (n_2) and determines the cone of light rays undergoing total internal reflection.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 756,
    "question": "Which multiplexing technology combines multiple optical carrier wavelengths (colors of laser light) onto a single strand of single-mode optical fiber to multiply capacity into terabits per second?",
    "options": [
      "TDM",
      "DWDM (Dense Wavelength Division Multiplexing)",
      "CDMA",
      "CSMA/CA"
    ],
    "correctAnswer": 1,
    "explanation": "DWDM packs dozens of tightly spaced optical wavelengths (typically 50 GHz or 100 GHz channel spacing in the C-band) onto a single fiber core.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 757,
    "question": "In IPv4 subnetting, two routers are connected via a point-to-point WAN serial/fiber link. Which subnet mask wastes zero usable IP addresses according to RFC 3021?",
    "options": [
      "255.255.255.252 (/30)",
      "255.255.255.254 (/31)",
      "255.255.255.248 (/29)",
      "255.255.255.0 (/24)"
    ],
    "correctAnswer": 1,
    "explanation": "RFC 3021 allows /31 prefixes on point-to-point links without network/broadcast overhead, providing exactly 2 usable host addresses (0 and 1).",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 758,
    "question": "Which protocol allows multiple physical Ethernet switch ports between two switches to be bundled into a single logical high-bandwidth link with automatic load balancing and failover?",
    "options": [
      "STP (Spanning Tree Protocol)",
      "LACP (Link Aggregation Control Protocol — IEEE 802.3ad / 802.1AX)",
      "VTP (VLAN Trunking Protocol)",
      "LLDP"
    ],
    "correctAnswer": 1,
    "explanation": "LACP dynamically negotiates EtherChannel / link aggregation bundles across parallel physical links for higher aggregate throughput and link-level redundancy.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 759,
    "question": "On a Cisco or enterprise Layer 2 switch running Spanning Tree Protocol, what does BPDU Guard do when enabled on an access port configured with PortFast?",
    "options": [
      "Accelerates DHCP IP assignment",
      "Immediately shuts down (err-disable) the port if a BPDU frame is received, preventing rogue switches from altering the STP topology",
      "Encrypts all VLAN tags",
      "Converts the access port into a trunk port"
    ],
    "correctAnswer": 1,
    "explanation": "Access ports connected to PCs or cameras should never emit Spanning Tree BPDUs; BPDU Guard protects network stability by disabling any edge port receiving a BPDU.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 760,
    "question": "In TCP flow control, what is the purpose of the Receive Window (rwnd) advertised in the TCP header?",
    "options": [
      "To limit the number of routers a packet can traverse",
      "To inform the sender how many bytes of free buffer space the receiver currently has available, preventing buffer overflow at the receiver",
      "To measure round-trip propagation delay",
      "To negotiate TLS cipher suites"
    ],
    "correctAnswer": 1,
    "explanation": "Flow control ensures a fast sender does not overwhelm a slow receiver's socket receive buffer (Effective Window = min(cwnd, rwnd)).",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 761,
    "question": "Which transport layer protocol is connection-oriented, multistreamed, message-oriented, and natively supports multi-homing (used in telecom SS7-over-IP / SIGTRAN signaling)?",
    "options": [
      "UDP",
      "SCTP (Stream Control Transmission Protocol)",
      "RTP",
      "TFTP"
    ],
    "correctAnswer": 1,
    "explanation": "SCTP combines TCP's reliability with message framing, multi-streaming (avoiding head-of-line blocking), and multi-homing redundancy for carrier-grade telecom signaling.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 762,
    "question": "What does Anycast routing (widely used by Root DNS servers and global CDNs) do?",
    "options": [
      "Broadcasts packets to every host on the internet",
      "Assigns the exact same IP address to multiple geographically distributed servers so BGP routes client traffic to the topologically nearest healthy node",
      "Sends packets exclusively over IPv6 tunnels",
      "Encrypts multicast video streams"
    ],
    "correctAnswer": 1,
    "explanation": "Anycast improves latency and DDoS resilience by routing packets to the closest instance advertising the shared IP prefix.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 763,
    "question": "Which DNS security extension adds cryptographic digital signatures to DNS records so resolvers can verify authenticity and prevent DNS cache poisoning/spoofing?",
    "options": [
      "DNS-over-HTTP",
      "DNSSEC",
      "Dynamic DNS",
      "Reverse DNS"
    ],
    "correctAnswer": 1,
    "explanation": "DNSSEC signs resource record sets (RRSIG) using public-key cryptography (DNSKEY) to guarantee origin authenticity and data integrity.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 764,
    "question": "In Relational Database Management Systems, what is MVCC (Multi-Version Concurrency Control)?",
    "options": [
      "Storing backups in multiple cloud regions",
      "A concurrency method (used by PostgreSQL, Oracle, InnoDB) that keeps multiple timestamped snapshots of modified rows so readers never block writers and writers never block readers",
      "Running multiple SQL servers on one CPU core",
      "Encrypting database tables with multiple keys"
    ],
    "correctAnswer": 1,
    "explanation": "MVCC provides snapshot isolation by serving consistent historical row versions to active read transactions without acquiring read locks.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 765,
    "question": "In SQL, which phenomenon occurs when Transaction T_1 executes a range query twice (WHERE district = 'Lahore'), and between the two reads Transaction T_2 inserts a new matching row that suddenly appears in T_1's second query?",
    "options": [
      "Dirty Read",
      "Non-Repeatable Read",
      "Phantom Read",
      "Lost Update"
    ],
    "correctAnswer": 2,
    "explanation": "A Phantom Read occurs when newly inserted (or deleted) rows satisfy a WHERE search predicate upon re-execution within the same transaction.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 766,
    "question": "Which normal form eliminates non-trivial multi-valued dependencies (X \\twoheadrightarrow Y) when a table stores two or more independent multi-valued facts about an entity?",
    "options": [
      "2NF",
      "3NF",
      "4NF (Fourth Normal Form)",
      "1NF"
    ],
    "correctAnswer": 2,
    "explanation": "4NF requires a relation to be in BCNF and contain no non-trivial multi-valued dependencies unless the determinant is a superkey.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 767,
    "question": "In SQL query execution plans, what is the difference between an Index Seek and an Index Scan?",
    "options": [
      "Index Seek scans the entire table from row 1 to the end; Index Scan jumps directly to one row",
      "Index Seek navigates the B-Tree directly to matching key ranges (O(\\log N)), whereas Index Scan reads every leaf page across the entire index (O(N))",
      "Index Seek works only on TEXT columns",
      "Both operations have identical I/O cost"
    ],
    "correctAnswer": 1,
    "explanation": "An Index Seek uses selective search predicates (WHERE incident_id = 5042) to traverse the B-Tree root-to-leaf efficiently, avoiding a full scan.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 768,
    "question": "In Operating Systems, what is Copy-on-Write (CoW) used for during fork() process creation?",
    "options": [
      "Copying the entire parent RAM immediately before starting the child",
      "Allowing parent and child processes to share the same physical memory pages read-only initially, duplicating a page only when either process attempts to modify it",
      "Writing all memory pages to a USB flash drive",
      "Preventing processes from writing to disk files"
    ],
    "correctAnswer": 1,
    "explanation": "Copy-on-Write makes fork() nearly instantaneous and memory-efficient by deferring physical page copying until a write page fault occurs.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 769,
    "question": "Which CPU scheduling algorithm dynamically adjusts process priorities based on execution history—demoting CPU-bound processes to lower-priority queues while keeping interactive I/O-bound processes in higher-priority queues?",
    "options": [
      "Non-Preemptive SJF",
      "Multilevel Feedback Queue (MLFQ)",
      "First-Come, First-Served (FCFS)",
      "Batch FIFO"
    ],
    "correctAnswer": 1,
    "explanation": "MLFQ learns process behavior without a priori burst-time knowledge, favoring short/interactive tasks while preventing starvation via periodic priority aging.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 770,
    "question": "In OS Deadlock handling, what is Aging used to prevent?",
    "options": [
      "Hardware capacitor degradation",
      "Indefinite blocking (Starvation) of low-priority processes by gradually increasing their priority the longer they wait in the ready queue",
      "Thrashing in virtual memory",
      "Buffer overflows in C programs"
    ],
    "correctAnswer": 1,
    "explanation": "Aging ensures every waiting process eventually accumulates enough priority to be scheduled, preventing starvation.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 771,
    "question": "What is a Hypervisor Type 1 (Bare-Metal Hypervisor) compared to a Type 2 (Hosted Hypervisor)?",
    "options": [
      "Type 1 runs directly on the host server hardware without an underlying general-purpose OS (e.g., VMware ESXi, Microsoft Hyper-V, KVM), whereas Type 2 runs as an application on top of a host OS (e.g., VirtualBox)",
      "Type 1 can only run one virtual machine at a time",
      "Type 2 is faster and used exclusively in enterprise data centers",
      "Type 1 requires Windows 11 Home"
    ],
    "correctAnswer": 0,
    "explanation": "Type 1 bare-metal hypervisors control physical CPU, memory, and I/O scheduling directly for maximum enterprise virtualization performance and isolation.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 772,
    "question": "What is the worst-case time complexity of HeapSort on an array of n elements, and how much auxiliary space does it require?",
    "options": [
      "Time: O(n^2); Space: O(n)",
      "Time: O(n \\log n); Space: O(1) (in-place)",
      "Time: O(n \\log n); Space: O(n)",
      "Time: O(n); Space: O(\\log n)"
    ],
    "correctAnswer": 1,
    "explanation": "HeapSort builds a max-heap in O(n) and performs n extract-max heapify operations in O(n \\log n) worst-case time using O(1) in-place space.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 773,
    "question": "Which graph algorithm finds a Topological Ordering of vertices in a Directed Acyclic Graph (DAG), useful for scheduling dependent tasks or resolving build dependencies?",
    "options": [
      "Kahn's Algorithm (in-degree BFS) or DFS finish-time reverse ordering",
      "Prim's Algorithm",
      "Floyd-Warshall Algorithm",
      "K-Means Clustering"
    ],
    "correctAnswer": 0,
    "explanation": "Both Kahn's in-degree queue algorithm and reverse DFS post-order produce valid topological sorts in O(V + E) time iff the directed graph has no cycles.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 774,
    "question": "What is the key difference between a Stack and a Queue data structure?",
    "options": [
      "Stack operates on FIFO (First-In, First-Out); Queue operates on LIFO (Last-In, First-Out)",
      "Stack operates on LIFO (Last-In, First-Out); Queue operates on FIFO (First-In, First-Out)",
      "Both allow random O(1) indexing by position",
      "Stacks can only store integers"
    ],
    "correctAnswer": 1,
    "explanation": "Stacks push/pop at one end (LIFO, used in function call frames and DFS), while queues enqueue at the rear and dequeue at the front (FIFO, used in BFS and packet buffers).",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 775,
    "question": "In Hash Tables, what is Open Addressing (Linear Probing) as a collision resolution technique?",
    "options": [
      "Storing colliding keys in a linked list attached to each bucket",
      "Storing all elements directly inside the hash table array itself and probing subsequent slots sequentially until an empty slot is found",
      "Rebuilding the entire database from scratch on every collision",
      "Ignoring colliding keys"
    ],
    "correctAnswer": 1,
    "explanation": "Open addressing resolves collisions inside the primary array via deterministic probe sequences (linear probing, quadratic probing, or double hashing) rather than external linked lists (separate chaining).",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 776,
    "question": "In Object-Oriented Programming, what is the Dependency Inversion Principle (DIP) (the 'D' in SOLID)?",
    "options": [
      "Subclasses should never inherit from abstract classes",
      "High-level policy modules should not depend on low-level implementation details; both should depend on abstractions (interfaces)",
      "Every class must have a global static instance",
      "Databases must be designed before writing user stories"
    ],
    "correctAnswer": 1,
    "explanation": "DIP decouples high-level business logic from concrete infrastructure drivers (such as specific SMS gateways or SQL engines) through abstract interfaces.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 777,
    "question": "Which structural design pattern provides a simplified, unified high-level interface to a complex subsystem of multiple classes and APIs?",
    "options": [
      "Facade Pattern",
      "Singleton Pattern",
      "Iterator Pattern",
      "State Pattern"
    ],
    "correctAnswer": 0,
    "explanation": "A Facade hides subsystem complexity behind a clean, convenient entry-point interface.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 778,
    "question": "In Software Engineering, what is Boundary Value Analysis (BVA)?",
    "options": [
      "Testing only the middle values of an input range",
      "A black-box testing technique focusing test cases on the exact edges/boundaries of valid and invalid input partitions (e.g., \\min - 1, \\min, \\min + 1, \\max - 1, \\max, \\max + 1), where off-by-one defects cluster",
      "Measuring network bandwidth limits",
      "Checking CSS margin borders"
    ],
    "correctAnswer": 1,
    "explanation": "Defects frequently occur at range boundaries (< vs <=), making BVA highly effective alongside Equivalence Partitioning.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 779,
    "question": "What is Canary Deployment in modern software release engineering?",
    "options": [
      "Shutting down all servers simultaneously for 12 hours",
      "Rolling out a new software version initially to a small subset of users or nodes (e.g., 5% of traffic) to monitor error rates and latency before gradually expanding to 100%",
      "Testing software without any automated monitoring",
      "Deploying exclusively to on-premise mainframes"
    ],
    "correctAnswer": 1,
    "explanation": "Canary releases limit blast radius by validating new builds under real production traffic on a small fraction of instances first.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 780,
    "question": "In Information Security, what is MITM (Man-in-the-Middle) attack, and which mechanism defeats it during TLS handshakes?",
    "options": [
      "Flooding a server with UDP packets; defeated by NAT",
      "An attacker secretly intercepting and relaying/altering communication between two parties; defeated by X.509 Digital Certificates signed by trusted Certificate Authorities (CAs) and certificate pinning",
      "Guessing passwords via brute force; defeated by account lockout",
      "Exploiting unpatched SQL queries; defeated by stored procedures"
    ],
    "correctAnswer": 1,
    "explanation": "PKI certificate chain validation authenticates the server's public key, preventing an active adversary from substituting their own key during TLS key exchange.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 781,
    "question": "What is the purpose of an HMAC (Hash-based Message Authentication Code)?",
    "options": [
      "Compressing large log archives",
      "Verifying both data integrity and message authenticity using a cryptographic hash function combined with a shared secret key",
      "Generating random IPv6 addresses",
      "Encrypting hard drive partitions"
    ],
    "correctAnswer": 1,
    "explanation": "Unlike a plain hash (SHA-256), which anyone can recompute, an HMAC requires knowledge of the shared secret key, preventing unauthorized message forgery.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 782,
    "question": "In Cybersecurity Operations, what does SIEM stand for?",
    "options": [
      "System Interface Encryption Module",
      "Security Information and Event Management",
      "Secure Internet Exchange Mechanism",
      "Standardized Incident Escalation Matrix"
    ],
    "correctAnswer": 1,
    "explanation": "A SIEM platform aggregates, normalizes, correlates, and alerts on security logs and telemetry across firewalls, servers, endpoints, and network devices in real time.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 783,
    "question": "Which type of cyberattack exploits a flaw in a program's memory handling by writing more data into a fixed-length stack buffer than it can hold, overwriting adjacent return addresses or variables?",
    "options": [
      "SQL Injection",
      "Buffer Overflow",
      "DNS Spoofing",
      "Clickjacking"
    ],
    "correctAnswer": 1,
    "explanation": "Buffer overflows corrupt adjacent stack/heap memory and can allow arbitrary code execution; modern OSes mitigate them via ASLR, DEP/NX bit, and stack canaries.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 784,
    "question": "In Computer Architecture, what is Instruction Pipelining?",
    "options": [
      "Connecting multiple computers with Ethernet cables",
      "Overlapping the execution stages (Fetch, Decode, Execute, Memory, Write-back) of multiple sequential instructions like an assembly line to increase instruction throughput",
      "Doubling the physical size of RAM sticks",
      "Cooling the processor using liquid pipes"
    ],
    "correctAnswer": 1,
    "explanation": "Pipelining boosts processor throughput (instructions per cycle) by executing different stages of consecutive instructions concurrently.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 785,
    "question": "Which RAID level requires a minimum of 4 disks, uses dual distributed parity (P and Q), and can survive two simultaneous hard drive failures without data loss?",
    "options": [
      "RAID 0",
      "RAID 1",
      "RAID 5",
      "RAID 6"
    ],
    "correctAnswer": 3,
    "explanation": "RAID 6 computes two independent parity blocks per stripe, protecting large multi-terabyte surveillance storage arrays against dual drive failures during rebuilds.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 786,
    "question": "In Digital Logic, what is a Multiplexer (MUX) commonly referred to as?",
    "options": [
      "Data Distributor",
      "Data Selector",
      "Parity Checker",
      "Ring Counter"
    ],
    "correctAnswer": 1,
    "explanation": "A multiplexer selects one of 2^n input lines using n select lines and routes it to a single output line (whereas a Demultiplexer is a data distributor).",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 787,
    "question": "Simplify the Boolean expression: A + A \\cdot B",
    "options": [
      "B",
      "A",
      "A \\cdot B",
      "1"
    ],
    "correctAnswer": 1,
    "explanation": "By the Absorption Law: A + AB = A(1 + B) = A \\cdot 1 = A.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 788,
    "question": "In Linux, which command displays the amount of free and used disk space on all mounted file systems in human-readable units (GB/MB)?",
    "options": [
      "free -m",
      "df -h",
      "du -sh",
      "lsblk"
    ],
    "correctAnswer": 1,
    "explanation": "df -h (disk free, human-readable) reports filesystem capacity and utilization (free -h reports RAM/swap usage).",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 789,
    "question": "Which Linux file contains the static table of file systems and mount points automatically mounted at system boot?",
    "options": [
      "/etc/passwd",
      "/etc/fstab",
      "/etc/shadow",
      "/etc/hosts"
    ],
    "correctAnswer": 1,
    "explanation": "/etc/fstab (File Systems Table) defines block devices, mount directories, filesystem types, and mount options at startup.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 790,
    "question": "In Web Architecture, what is the key difference between a Session Cookie and JWT (JSON Web Token) authentication?",
    "options": [
      "Session cookies are stateless; JWTs require database lookups on every request",
      "Traditional session IDs are stateful (server stores session state in memory/Redis), whereas JWTs are self-contained, cryptographically signed stateless tokens carrying user claims",
      "JWTs cannot be transmitted over HTTPS",
      "Session cookies expire every 1 millisecond"
    ],
    "correctAnswer": 1,
    "explanation": "A signed JWT (Header.Payload.Signature) allows stateless microservices to verify user identity and roles cryptographically without querying a central session store on every call.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 791,
    "question": "Which HTTP status code indicates Too Many Requests (rate limiting triggered when a client exceeds API call quotas)?",
    "options": [
      "400",
      "404",
      "429",
      "503"
    ],
    "correctAnswer": 2,
    "explanation": "429 Too Many Requests signals that the client has exceeded allowed request rate limits.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 792,
    "question": "In Python, what is the time complexity of checking membership (x in collection) for a set or dict versus a list of size n?",
    "options": [
      "set/dict: O(n); list: O(1)",
      "set/dict: O(1) average (hash lookup); list: O(n) linear scan",
      "Both are O(\\log n)",
      "Both are O(1)"
    ],
    "correctAnswer": 1,
    "explanation": "Python set and dict are implemented as hash tables (O(1) average lookup), whereas list requires sequential traversal (O(n)).",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 793,
    "question": "In telecommunications, what is Shannon's Limit?",
    "options": [
      "The maximum speed of light in vacuum",
      "The theoretical maximum error-free bit rate achievable over a noisy communication channel for a given bandwidth and Signal-to-Noise Ratio",
      "The maximum number of SIM cards per CNIC",
      "The maximum length of a Cat6 Ethernet cable"
    ],
    "correctAnswer": 1,
    "explanation": "Derived from C = B \\log_2(1 + SNR), Shannon's limit establishes the fundamental physical ceiling on reliable information transmission.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 794,
    "question": "Which satellite orbit altitude class (typically 500–2,000 km, used by Starlink and OneWeb) offers drastically lower round-trip latency (approximately 25–40 ms) than Geostationary satellites?",
    "options": [
      "GEO (Geostationary Orbit)",
      "LEO (Low Earth Orbit)",
      "MEO (Medium Earth Orbit)",
      "HEO (Highly Elliptical Orbit)"
    ],
    "correctAnswer": 1,
    "explanation": "LEO constellations orbit close to Earth (500–2,000 km), reducing propagation delay from approximately 500 ms (GEO) down to tens of milliseconds.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 795,
    "question": "In microwave radio links, what causes Rain Fade?",
    "options": [
      "Rusting of steel antenna towers",
      "Absorption and scattering of high-frequency microwave signals (especially above 10 GHz, such as Ku/Ka/E-bands) by atmospheric raindrops",
      "Cooling of outdoor transceivers",
      "Solar eclipses"
    ],
    "correctAnswer": 1,
    "explanation": "At frequencies above 10 GHz, radio wavelengths approach raindrop dimensions, causing severe attenuation during heavy monsoon downpours.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 796,
    "question": "In Enterprise Networking, what is QoS Policing versus QoS Shaping?",
    "options": [
      "Policing buffers excess traffic to smooth bursts; Shaping drops excess traffic immediately",
      "Policing drops (or re-marks) packets exceeding the configured rate limit immediately without buffering, whereas Shaping buffers excess packets in a queue to smooth outbound traffic bursts",
      "Both drop 100% of UDP packets",
      "Shaping works only on wireless networks"
    ],
    "correctAnswer": 1,
    "explanation": "Traffic shaping delays excess packets in buffers to conform to a target bitrate without packet loss, whereas policing enforces hard rate caps by dropping/remarking out-of-profile packets.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 797,
    "question": "Which network protocol is used by routers to dynamically assign and distribute MPLS labels between adjacent Label Switch Routers?",
    "options": [
      "LDP (Label Distribution Protocol)",
      "ARP",
      "DHCP",
      "IGMP"
    ],
    "correctAnswer": 0,
    "explanation": "LDP (and RSVP-TE / Segment Routing) binds FECs (Forwarding Equivalence Classes) to MPLS labels across neighboring LSRs.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 798,
    "question": "In Database Systems, what is a Composite Key?",
    "options": [
      "A key encrypted with two algorithms",
      "A candidate or primary key consisting of two or more columns combined together to uniquely identify each tuple in a table",
      "A foreign key referencing two different databases",
      "An auto-incrementing integer column"
    ],
    "correctAnswer": 1,
    "explanation": "When no single column uniquely identifies rows (e.g., (incident_id, officer_badge_no) in an assignment bridge table), multiple attributes form a composite primary key.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 799,
    "question": "In SQL, which JOIN returns all rows from both the left table and the right table, filling NULLs on whichever side lacks a match?",
    "options": [
      "INNER JOIN",
      "LEFT OUTER JOIN",
      "RIGHT OUTER JOIN",
      "FULL OUTER JOIN"
    ],
    "correctAnswer": 3,
    "explanation": "FULL OUTER JOIN combines the results of both LEFT and RIGHT outer joins, preserving unmatched tuples from both relations.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 800,
    "question": "In Operating Systems, what is the difference between Preemptive and Non-Preemptive scheduling?",
    "options": [
      "In Preemptive scheduling, the OS kernel can forcibly interrupt and suspend a running process (e.g., upon timer expiration or higher-priority arrival); in Non-Preemptive scheduling, a running process retains the CPU until it terminates or voluntarily blocks on I/O",
      "Non-Preemptive scheduling is used in all real-time emergency systems",
      "Preemptive scheduling cannot run on multi-core CPUs",
      "Both allow processes to monopolize the CPU forever"
    ],
    "correctAnswer": 0,
    "explanation": "Preemptive multitasking ensures responsiveness and fairness across concurrent tasks, whereas non-preemptive scheduling risks CPU monopolization.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 801,
    "question": "What is a Deadlock Detection algorithm's equivalent of a cycle in a Single-Instance Resource Allocation Graph (RAG)?",
    "options": [
      "If the RAG contains no cycles, no deadlock exists; if the RAG contains a cycle (and each resource type has only one instance), a deadlock definitely exists",
      "A cycle never indicates deadlock",
      "Deadlock occurs only when the graph is disconnected",
      "Cycles only happen in bipartite graphs"
    ],
    "correctAnswer": 0,
    "explanation": "For single-instance resources, a cycle in the Resource Allocation Graph is both a necessary and sufficient condition for deadlock.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 802,
    "question": "Which sorting algorithm has a worst-case time complexity of O(n^2), is in-place, and makes at most O(n) swaps—making it useful when memory write operations are expensive (such as writing to Flash/EEPROM)?",
    "options": [
      "Bubble Sort",
      "Selection Sort",
      "MergeSort",
      "Counting Sort"
    ],
    "correctAnswer": 1,
    "explanation": "Selection Sort finds the minimum element in each pass and performs at most n - 1 swaps total, minimizing memory writes.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 803,
    "question": "What is the height of a balanced binary search tree containing n nodes?",
    "options": [
      "O(1)",
      "O(\\log n)",
      "O(\\sqrt{n})",
      "O(n)"
    ],
    "correctAnswer": 1,
    "explanation": "Height-balanced BSTs (AVL, Red-Black, B-Trees) guarantee O(\\log n) tree height, ensuring logarithmic search, insertion, and deletion.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 804,
    "question": "In Software Engineering, what is Refactoring?",
    "options": [
      "Adding major new user-facing features without testing",
      "Restructuring existing internal source code to improve readability, modularity, and maintainability without changing its external observable behavior",
      "Rewriting the software in a different programming language",
      "Deleting unit tests to speed up builds"
    ],
    "correctAnswer": 1,
    "explanation": "Refactoring cleans up internal code smells while preserving identical external functional behavior verified by automated tests.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 805,
    "question": "Which software architecture pattern structures an application around decoupled producers publishing domain events to an event broker/bus, with asynchronous consumers reacting independently?",
    "options": [
      "Monolithic Layered Architecture",
      "Event-Driven Architecture (EDA)",
      "Batch Mainframe Architecture",
      "Peer-to-Peer File Sharing"
    ],
    "correctAnswer": 1,
    "explanation": "Event-Driven Architecture (using Kafka, RabbitMQ, etc.) enables real-time asynchronous reaction to streaming alerts (e.g., ANPR hit → dispatch alert + SMS + map pin).",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 806,
    "question": "In Cybersecurity, what is Defense in Depth?",
    "options": [
      "Relying on a single ultra-expensive perimeter firewall",
      "Layering multiple independent, overlapping security controls (network segmentation, firewalls, IDS/IPS, endpoint EDR, MFA, encryption, auditing) so that if one layer fails, subsequent layers still stop or contain an attacker",
      "Burying server rooms underground",
      "Disabling internet access for all staff"
    ],
    "correctAnswer": 1,
    "explanation": "Defense in Depth eliminates single points of security failure through redundant administrative, technical, and physical controls.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 807,
    "question": "Which network security device sits inline on the network path and actively blocks or drops detected malicious traffic in real time, unlike a passive IDS that only generates alerts?",
    "options": [
      "Network Tap",
      "IPS (Intrusion Prevention System)",
      "Wireshark Analyzer",
      "syslog Server"
    ],
    "correctAnswer": 1,
    "explanation": "An Intrusion Prevention System (IPS) operates inline to detect and actively block exploit payloads, whereas an Intrusion Detection System (IDS) monitors passively out-of-band.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 808,
    "question": "What is Asymmetric Encryption's role during a standard HTTPS (TLS) session setup?",
    "options": [
      "Encrypting every gigabyte of video traffic directly with RSA",
      "Authenticating the server (via digital certificate) and securely negotiating a shared symmetric session key (e.g., AES-256-GCM), which then encrypts the bulk application data rapidly",
      "Compressing HTML pages",
      "Assigning IP addresses to clients"
    ],
    "correctAnswer": 1,
    "explanation": "Hybrid cryptography combines asymmetric authentication/key agreement with high-speed symmetric bulk encryption.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 809,
    "question": "In Computer Architecture, what is Cache Coherence in multi-core processors?",
    "options": [
      "Increasing the clock speed of L3 cache",
      "Ensuring that when multiple CPU cores cache copies of the same shared memory block, any write by one core is propagated or invalidated across other cores so all cores observe a consistent view of memory",
      "Formatting hard drives before OS installation",
      "Clearing browser cookies automatically"
    ],
    "correctAnswer": 1,
    "explanation": "Hardware cache coherence protocols (such as MESI / MOESI) prevent stale reads across private per-core L1/L2 caches in multiprocessor systems.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 810,
    "question": "Convert the hexadecimal number 3F into decimal:",
    "options": [
      "51",
      "63",
      "47",
      "79"
    ],
    "correctAnswer": 1,
    "explanation": "3 × 16^1 + 15 × 16^0 = 48 + 15 = 63.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 811,
    "question": "Which combinational circuit compares two binary numbers A and B and activates one of three outputs: A > B, A = B, or A < B?",
    "options": [
      "Binary Adder",
      "Magnitude Comparator",
      "Priority Encoder",
      "Parity Generator"
    ],
    "correctAnswer": 1,
    "explanation": "A digital magnitude comparator evaluates relative magnitude and equality between two multi-bit binary words.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 812,
    "question": "In Linux, what does the command chmod +x script.sh do?",
    "options": [
      "Deletes script.sh",
      "Grants execute permission on script.sh so it can be run as a program",
      "Encrypts script.sh",
      "Changes file ownership to root"
    ],
    "correctAnswer": 1,
    "explanation": "+x adds the executable bit (x) to the file mode permissions.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 813,
    "question": "Which Linux command-line utility is used to schedule recurring automated tasks (such as nightly database backups or log rotation) at specified times/intervals?",
    "options": [
      "cron / crontab",
      "grep",
      "ping",
      "mount"
    ],
    "correctAnswer": 0,
    "explanation": "The cron daemon executes scheduled jobs defined in crontab entries (minute hour day month weekday command).",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 814,
    "question": "In Cloud Computing, what is Horizontal Scaling (Scaling Out) versus Vertical Scaling (Scaling Up)?",
    "options": [
      "Horizontal scaling adds more server instances/nodes behind a load balancer; Vertical scaling adds more CPU, RAM, or storage capacity to a single existing server",
      "Horizontal scaling reduces server count; Vertical scaling adds more branches",
      "Both terms mean migrating to on-premise hardware",
      "Horizontal scaling works only on SQL databases"
    ],
    "correctAnswer": 0,
    "explanation": "Scaling out distributes load across multiple commodity nodes (enabling high availability), while scaling up upgrades single-node hardware specs.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 815,
    "question": "What is DNS TTL (Time to Live)?",
    "options": [
      "The maximum hop count before an IP packet is discarded",
      "The duration (in seconds) that a recursive DNS resolver or client may cache a DNS record before querying the authoritative nameserver again",
      "The uptime of a web server",
      "The time required to register a .pk domain"
    ],
    "correctAnswer": 1,
    "explanation": "DNS TTL governs cache expiration; lowering TTL prior to server migration accelerates DNS cutover propagation.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 816,
    "question": "In VoIP and multimedia streaming, which protocol works alongside RTP to monitor transmission statistics (packet loss, jitter, round-trip time) and provide out-of-band quality feedback?",
    "options": [
      "RTCP (RTP Control Protocol)",
      "SMTP",
      "ARP",
      "FTP"
    ],
    "correctAnswer": 0,
    "explanation": "RTCP pairs with RTP (typically on the next consecutive odd UDP port) to deliver periodic QoS telemetry and lip-sync timing reports.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 817,
    "question": "In telecommunications, what is Attenuation in a transmission medium, and in what unit is it measured?",
    "options": [
      "Signal amplification; measured in Watts",
      "Gradual loss of signal strength/power as a wave propagates through a medium; measured in decibels (dB or dB/km)",
      "Delay variation; measured in milliseconds",
      "Frequency drift; measured in Hertz"
    ],
    "correctAnswer": 1,
    "explanation": "Attenuation represents power loss over distance, expressed logarithmically in decibels (dB).",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 818,
    "question": "Which wireless cellular technology introduced OFDMA in the downlink and SC-FDMA in the uplink to conserve mobile handset battery power via lower Peak-to-Average Power Ratio (PAPR)?",
    "options": [
      "2G GSM",
      "3G UMTS",
      "4G LTE",
      "1G AMPS"
    ],
    "correctAnswer": 2,
    "explanation": "4G LTE adopted SC-FDMA (Single-Carrier FDMA) on the uplink specifically because its lower PAPR improves handset power-amplifier efficiency.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 819,
    "question": "In Enterprise Switching, what is a Trunk Port (IEEE 802.1Q)?",
    "options": [
      "A switch port connected to a single end-user desktop PC",
      "A switch-to-switch or switch-to-router link configured to carry traffic for multiple VLANs simultaneously by inserting 802.1Q VLAN tags into Ethernet frames",
      "A disabled backup port",
      "A serial console management port"
    ],
    "correctAnswer": 1,
    "explanation": "Trunk links multiplex multiple segmented VLANs across a single physical backbone uplink between switches and routers.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 820,
    "question": "Which IPv4 address 127.0.0.1 (and the entire 127.0.0.0/8 block) is reserved for?",
    "options": [
      "Private LAN workstations",
      "Loopback testing (localhost—traffic sent to 127.0.0.1 stays internal to the local TCP/IP stack without touching physical NIC hardware)",
      "Multicast video streaming",
      "Automatic Private IP Addressing (APIPA)"
    ],
    "correctAnswer": 1,
    "explanation": "127.0.0.0/8 is the loopback range used to test local TCP/IP software stack functionality.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 821,
    "question": "In SQL, what does the COALESCE(val1, val2, val3, ...) function return?",
    "options": [
      "The sum of all arguments",
      "The first non-NULL expression from left to right in the argument list",
      "The average of numeric arguments",
      "Always NULL if any argument is NULL"
    ],
    "correctAnswer": 1,
    "explanation": "COALESCE is the ANSI SQL standard function for substituting default fallback values when columns evaluate to NULL.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 822,
    "question": "In Database Systems, what is a Deadlock between two transactions T_1 and T_2?",
    "options": [
      "Both transactions commit at the exact same millisecond",
      "T_1 holds a lock on resource X and waits for resource Y, while T_2 holds a lock on Y and waits for X, creating a cyclic wait that neither can escape without DBMS intervention",
      "A query returns zero rows",
      "The database backup completes successfully"
    ],
    "correctAnswer": 1,
    "explanation": "DBMS lock managers detect cyclic waits via wait-for graphs and abort/roll back the cheapest victim transaction to break the deadlock.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 823,
    "question": "In Operating Systems, what is Context Switching?",
    "options": [
      "Switching monitors using HDMI",
      "Saving the CPU state (registers, program counter, stack pointer, memory maps) of a currently running process/thread into its PCB/TCB and loading the saved state of the next scheduled process/thread",
      "Changing user themes in Windows",
      "Rebooting into Safe Mode"
    ],
    "correctAnswer": 1,
    "explanation": "Context switching allows a single CPU core to multiplex execution across many concurrent processes, though it incurs pure kernel overhead.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 824,
    "question": "Which algorithmic paradigm makes the locally optimal choice at each step in the hope of finding a global optimum (used in Dijkstra's, Kruskal's, Prim's, and Huffman Coding)?",
    "options": [
      "Brute Force",
      "Greedy Algorithm",
      "Backtracking",
      "Branch and Bound"
    ],
    "correctAnswer": 1,
    "explanation": "Greedy algorithms build solutions step-by-step via locally optimal decisions when a problem exhibits the greedy-choice property and optimal substructure.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 825,
    "question": "What is the purpose of Huffman Coding?",
    "options": [
      "Encrypting military radio transmissions",
      "Constructing an optimal prefix-free variable-length binary code for lossless data compression by assigning shorter bit codes to more frequent symbols",
      "Detecting bit errors over noisy links",
      "Sorting large disk files"
    ],
    "correctAnswer": 1,
    "explanation": "Huffman coding builds a binary tree from symbol frequencies to achieve minimum expected codeword length without prefix ambiguity.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 826,
    "question": "In Software Engineering, what is Continuous Integration (CI)?",
    "options": [
      "Deploying untested code directly to customers once a year",
      "The practice of developers frequently merging code changes into a shared repository, where automated builds and unit/integration tests run immediately to detect integration defects early",
      "Writing all software documentation manually on paper",
      "Disabling version control branches"
    ],
    "correctAnswer": 1,
    "explanation": "CI automates build compilation and test verification upon every commit/PR, preventing \"integration hell.\"",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 827,
    "question": "In Cybersecurity, what is Principle of Least Privilege (PoLP)?",
    "options": [
      "Giving every operator full Domain Administrator rights for convenience",
      "Granting every user, service account, and application only the minimum permissions strictly necessary to perform its authorized duties",
      "Allowing guest logins on all police servers",
      "Sharing a single password among shift supervisors"
    ],
    "correctAnswer": 1,
    "explanation": "Least privilege limits damage from accidental mistakes, insider misuse, or compromised credentials.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 828,
    "question": "Which social engineering attack targets high-profile senior executives, commanders, or government officials with highly personalized, researched lures?",
    "options": [
      "Mass Spam",
      "Whaling (a targeted form of Spear Phishing)",
      "Wardriving",
      "DDoS"
    ],
    "correctAnswer": 1,
    "explanation": "Whaling (\"big fish\") customizes spear-phishing lures specifically for senior leadership and decision-makers.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 829,
    "question": "In Computer Architecture, what is RISC (Reduced Instruction Set Computer, e.g., ARM, RISC-V) versus CISC (Complex Instruction Set Computer, e.g., x86-64)?",
    "options": [
      "RISC uses fixed-length, simple instructions executing in a single clock cycle with a load-store architecture; CISC uses variable-length multi-cycle instructions capable of complex memory-to-memory operations",
      "RISC processors cannot run operating systems",
      "CISC processors use zero transistors",
      "RISC is obsolete and slower than vacuum tubes"
    ],
    "correctAnswer": 0,
    "explanation": "RISC emphasizes simple, uniform instructions conducive to deep pipelining and high power efficiency, whereas CISC offers dense, complex instructions.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 830,
    "question": "What is the output of an XNOR gate when both binary inputs A and B are equal (0,0 or 1,1)?",
    "options": [
      "0",
      "1",
      "High-Impedance Z",
      "Undefined"
    ],
    "correctAnswer": 1,
    "explanation": "XNOR is the logical equivalence gate: it outputs 1 whenever inputs match (0,0 or 1,1) and 0 when they differ.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 831,
    "question": "In Linux, which command shows the last lines of a growing log file in real time (tail -f /var/log/syslog)?",
    "options": [
      "head -n 10",
      "tail -f",
      "cat",
      "wc -l"
    ],
    "correctAnswer": 1,
    "explanation": "tail -f (\"follow\") outputs the end of a file and continuously streams newly appended lines as they are written.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 832,
    "question": "In RESTful web APIs, what does Statelessness mean?",
    "options": [
      "The server never stores any data in a database",
      "Every HTTP request from a client must contain all information (such as auth tokens and parameters) needed for the server to understand and process it, without relying on stored client session context on the server between requests",
      "The API only works offline",
      "All responses return HTTP 204"
    ],
    "correctAnswer": 1,
    "explanation": "Statelessness enables horizontal load balancing across any backend web server instance without sticky sessions.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 833,
    "question": "In telecommunications, what is Modulation Index in Frequency Modulation (FM), and what distinguishes Wideband FM from Narrowband FM?",
    "options": [
      "Wideband FM uses a modulation index \\beta > 1 for high-fidelity audio/broadcast, whereas Narrowband FM uses \\beta < 1 to conserve radio spectrum in two-way voice dispatch radios",
      "Narrowband FM uses wider bandwidth than Wideband FM",
      "FM varies carrier amplitude while keeping frequency constant",
      "FM cannot transmit stereo audio"
    ],
    "correctAnswer": 0,
    "explanation": "Two-way police/commercial VHF/UHF radios use Narrowband FM (12.5 kHz or 25 kHz channels) to pack more voice channels into limited spectrum.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 834,
    "question": "Which protocol translates private internal IPv4 addresses into public IPv4 addresses while also translating TCP/UDP source port numbers so thousands of internal hosts can share a single public IP address simultaneously?",
    "options": [
      "Static 1-to-1 NAT",
      "PAT (Port Address Translation / NAT Overload)",
      "ARP",
      "ICMP"
    ],
    "correctAnswer": 1,
    "explanation": "PAT (NAT Overload) tracks unique (Internal IP, Internal Port) <-> (Public IP, Translated Port) tuples across 65,535 ports.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 835,
    "question": "In Microsoft Word, which feature automatically updates a Table of Contents when headings or page numbers change after editing a report?",
    "options": [
      "Press Ctrl + S",
      "Click inside the Table of Contents and select Update Table (or press F9) → Update entire table",
      "Re-type all page numbers manually",
      "Run Spell Check (F7)"
    ],
    "correctAnswer": 1,
    "explanation": "Word generates Tables of Contents from Heading 1–Heading 9 styles; pressing F9 or clicking \"Update Table\" refreshes headings and pagination.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 836,
    "question": "In MS Word, what is a Cross-Reference?",
    "options": [
      "A diagonal red line drawn across a page",
      "A dynamic field that links to another numbered item within the same document (such as \"See Figure 3 on page 12\") and updates automatically if pagination shifts",
      "A spelling error suggestion",
      "A margin alignment guide"
    ],
    "correctAnswer": 1,
    "explanation": "Cross-references link dynamically to Headings, Bookmarks, Figures, Tables, or Footnotes inside the document.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 837,
    "question": "Which MS Word shortcut opens the Navigation Pane (allowing instant keyword search and visual heading outline browsing)?",
    "options": [
      "Ctrl + F",
      "Ctrl + N",
      "Ctrl + G",
      "Alt + N"
    ],
    "correctAnswer": 0,
    "explanation": "Ctrl + F opens the Navigation Pane (Ctrl + H opens Replace; Ctrl + G opens Go To).",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 838,
    "question": "In MS Word, what does Ctrl + Shift + N apply to the selected paragraph?",
    "options": [
      "Opens a new blank document",
      "Applies the built-in Normal paragraph style",
      "Inserts page numbers",
      "Toggles numbered lists"
    ],
    "correctAnswer": 1,
    "explanation": "Ctrl + Shift + N resets paragraph formatting to the standard Normal style (Ctrl + Alt + 1/2/3 applies Heading 1/2/3).",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 839,
    "question": "In MS Word, what is Mail Merge's \"Finish & Merge → Edit Individual Documents\" option used for?",
    "options": [
      "Deleting the recipient Excel spreadsheet",
      "Generating a single combined Word document containing all merged letters so you can inspect or customize individual pages before printing",
      "Sending emails directly without Outlook",
      "Password-protecting the template"
    ],
    "correctAnswer": 1,
    "explanation": "\"Edit Individual Documents\" outputs all personalized merged records into a new editable .docx file for review or PDF export.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 840,
    "question": "In MS Word, how can you select a vertical rectangular block of text (column selection) anywhere on a page?",
    "options": [
      "Hold Alt while dragging the mouse across the text",
      "Hold Ctrl while dragging the mouse",
      "Press F8 once",
      "Triple-click in the left margin"
    ],
    "correctAnswer": 0,
    "explanation": "Holding the Alt key while dragging selects a vertical rectangular block of characters across lines.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 841,
    "question": "In MS Word, what is the default file extension of a standard Word Template file (macro-free)?",
    "options": [
      ".docx",
      ".dotx",
      ".docm",
      ".rtf"
    ],
    "correctAnswer": 1,
    "explanation": ".dotx is a macro-free Word template; double-clicking a .dotx opens a fresh unsaved .docx copy based on that template.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 842,
    "question": "In MS Word, which spacing measurement unit is standard for font sizes and paragraph spacing, where 72 units equal 1 inch?",
    "options": [
      "Pixels (px)",
      "Points (pt)",
      "Picas (pc)",
      "Millimeters (mm)"
    ],
    "correctAnswer": 1,
    "explanation": "In typography and MS Office, 1 inch = 72 points (1 point = 1/72 inch).",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 843,
    "question": "In Microsoft Excel, what will the formula =ROUNDUP(12.11, 0) return, and what will =ROUNDDOWN(12.99, 0) return?",
    "options": [
      "12 and 13",
      "13 and 12",
      "12.1 and 13.0",
      "12 and 12"
    ],
    "correctAnswer": 1,
    "explanation": "ROUNDUP always rounds away from zero (12.11 → 13), while ROUNDDOWN always truncates toward zero (12.99 → 12).",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 844,
    "question": "In MS Excel, what error occurs when a formula tries to find a lookup value using VLOOKUP, HLOOKUP, MATCH, or XLOOKUP, and the searched value does not exist in the lookup range?",
    "options": [
      "#VALUE!",
      "#N/A",
      "#NAME?",
      "#NULL!"
    ],
    "correctAnswer": 1,
    "explanation": "#N/A (\"Not Available\") indicates that a lookup function could not locate the requested match.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 845,
    "question": "In MS Excel, what does the INDEX(array, row_num, [column_num]) function do?",
    "options": [
      "Sorts an array alphabetically",
      "Returns the value or cell reference at the intersection of a specified row and column within a given range",
      "Counts how many indexes exist in a workbook",
      "Creates a table of contents sheet"
    ],
    "correctAnswer": 1,
    "explanation": "INDEX retrieves the element at coordinates (row_num, column_num) inside a table/range, commonly paired with MATCH for flexible two-way lookups.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 846,
    "question": "In MS Excel, which keyboard shortcut edits the active cell directly in-place (placing the cursor inside the cell/formula bar without overwriting existing content)?",
    "options": [
      "F2",
      "F4",
      "F7",
      "F11"
    ],
    "correctAnswer": 0,
    "explanation": "Pressing F2 enters cell Edit mode (F7 runs Spell Check; F11 creates a new chart sheet).",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 847,
    "question": "In MS Excel, what happens when you press F11 after selecting a table of numbers?",
    "options": [
      "Saves the workbook as CSV",
      "Creates a default chart of the selected data on a new dedicated Chart Sheet immediately",
      "Opens VBA Macro Editor",
      "Freezes the top row"
    ],
    "correctAnswer": 1,
    "explanation": "F11 generates a standalone Chart Sheet (Alt + F1 inserts an embedded chart on the current worksheet).",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 848,
    "question": "In MS Excel, what is Flash Fill (Ctrl + E)?",
    "options": [
      "Filling selected cells with bright yellow background color",
      "Automatically detecting formatting/extraction patterns from an adjacent example column (such as extracting domain names from emails or formatting phone numbers) and filling the remaining rows instantaneously",
      "Deleting empty cells",
      "Exporting sheets to USB flash drives"
    ],
    "correctAnswer": 1,
    "explanation": "Flash Fill (Ctrl + E) infers string transformation patterns automatically from user examples without writing formulas.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 849,
    "question": "In MS Excel, what does the AVERAGEIF(range, criteria, [average_range]) function calculate?",
    "options": [
      "The average of all cells in the entire workbook",
      "The arithmetic mean of cells in a range that satisfy a single specified condition",
      "The median of positive numbers only",
      "The standard deviation of a sample"
    ],
    "correctAnswer": 1,
    "explanation": "AVERAGEIF averages only those entries meeting the given criterion (e.g., average dispatch response time for \"Priority-1\" calls).",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 850,
    "question": "In MS Excel, which feature prevents other users from modifying formulas, deleting worksheets, or altering cell structures in a shared operational report?",
    "options": [
      "AutoFilter",
      "Protect Sheet / Protect Workbook (Review tab)",
      "Goal Seek",
      "Text Wrap"
    ],
    "correctAnswer": 1,
    "explanation": "Sheet protection locks cells whose Locked property is enabled (default for all cells) so users can only edit designated unlocked input cells.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 851,
    "question": "In MS Excel, what is the result of =UPPER(\"psca\") combined with =LOWER(\"LAHORE\") via =UPPER(\"psca\") & \"-\" & LOWER(\"LAHORE\")?",
    "options": [
      "psca-LAHORE",
      "PSCA-lahore",
      "Psca-Lahore",
      "#VALUE!"
    ],
    "correctAnswer": 1,
    "explanation": "UPPER(\"psca\") returns \"PSCA\" and LOWER(\"LAHORE\") returns \"lahore\", joined by \"-\".",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 852,
    "question": "In MS PowerPoint, what is the Eyedropper tool used for?",
    "options": [
      "Checking slide font readability",
      "Sampling an exact RGB color from any image, logo, or object on screen and applying that exact color to text, shapes, or backgrounds",
      "Removing red-eye from photographs",
      "Zooming into small charts"
    ],
    "correctAnswer": 1,
    "explanation": "The Eyedropper matches brand/logo colors pixel-accurately across slide elements.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 853,
    "question": "In MS PowerPoint, what is Morph transition?",
    "options": [
      "Converting a PowerPoint presentation into an Excel sheet",
      "A smooth cinematic slide transition that automatically animates the movement, scaling, rotation, and color transformation of matching objects between consecutive slides",
      "Encrypting slides with a digital certificate",
      "Compressing embedded audio tracks"
    ],
    "correctAnswer": 1,
    "explanation": "Morph creates fluid object-level motion across consecutive slides without complex manual motion-path animations.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 854,
    "question": "In Microsoft Access, what is a Foreign Key?",
    "options": [
      "A password stored in an external file",
      "A field (or set of fields) in one table that references the Primary Key of another table to establish and enforce a relational link between the two tables",
      "An unindexed text note",
      "A corrupted database record"
    ],
    "correctAnswer": 1,
    "explanation": "Foreign keys implement one-to-many relationships across normalized relational tables.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 855,
    "question": "In MS Access, which database object provides a user-friendly graphical data-entry screen with buttons, dropdown combo boxes, and validation rules so operators do not edit raw tables directly?",
    "options": [
      "Report",
      "Form",
      "Query",
      "Module"
    ],
    "correctAnswer": 1,
    "explanation": "Forms provide structured, validated user interfaces for entering, viewing, and updating table records safely.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 856,
    "question": "Which hardware component on a motherboard manages high-speed communication between the CPU, RAM, and PCIe graphics/NVMe lanes (historically called the Northbridge, now integrated directly onto modern CPU dies)?",
    "options": [
      "Southbridge / PCH (Platform Controller Hub)",
      "Integrated Memory Controller (IMC) & PCIe Root Complex",
      "CMOS Jumper",
      "Parallel LPT Port"
    ],
    "correctAnswer": 1,
    "explanation": "Modern CPUs integrate the memory controller and primary PCIe lanes directly on-die for minimal latency, while the chipset (PCH) handles slower I/O peripherals (USB, SATA, audio).",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 857,
    "question": "What is the purpose of RAID 1 (Disk Mirroring) in an emergency dispatch server?",
    "options": [
      "Striping data across disks for double speed with zero redundancy",
      "Writing identical real-time copies of all data onto two or more physical drives so that if one drive fails completely, the system continues operating seamlessly from the surviving mirror",
      "Compressing files to save 50% disk space",
      "Storing parity bits on a DVD"
    ],
    "correctAnswer": 1,
    "explanation": "RAID 1 maintains an exact 1:1 mirror copy across drives, providing instantaneous failover if a drive dies.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 858,
    "question": "Which of the following storage units is the largest?",
    "options": [
      "Terabyte (TB)",
      "Petabyte (PB)",
      "Gigabyte (GB)",
      "Megabyte (MB)"
    ],
    "correctAnswer": 1,
    "explanation": "Ascending order: MB (10^6) < GB (10^9) < TB (10^{12}) < PB (10^{15}) < EB (10^{18}).",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 859,
    "question": "Which input device converts physical movements of a stylus on a pressure-sensitive surface into digital coordinates, widely used for capturing digital signatures and CAD drawings?",
    "options": [
      "Digitizer / Graphics Tablet",
      "Plotter",
      "Dot-Matrix Printer",
      "Thermal Sensor"
    ],
    "correctAnswer": 0,
    "explanation": "Digitizer tablets capture high-precision (x, y) coordinates, tilt, and pressure levels for electronic signatures and digital illustration.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 860,
    "question": "In Windows 10/11, what does pressing Win + D do, and what happens if you press Win + D a second time?",
    "options": [
      "Deletes selected files permanently",
      "Minimizes all open windows immediately to display the Desktop; pressing it again restores all previously open windows",
      "Opens Device Manager",
      "Disconnects Wi-Fi"
    ],
    "correctAnswer": 1,
    "explanation": "Win + D toggles the Desktop view cleanly.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 861,
    "question": "Which Windows shortcut opens Windows Settings directly?",
    "options": [
      "Win + I",
      "Win + S",
      "Win + P",
      "Win + X"
    ],
    "correctAnswer": 0,
    "explanation": "Win + I launches the Windows Settings app (Win + X opens the Quick Link / Power User menu).",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 862,
    "question": "What does pressing Win + P do in Windows when connecting a laptop or workstation to an external projector or second monitor?",
    "options": [
      "Opens the Print queue",
      "Opens the Project display mode sidebar (PC screen only, Duplicate, Extend, Second screen only)",
      "Pauses media playback",
      "Launches PowerShell"
    ],
    "correctAnswer": 1,
    "explanation": "Win + P switches multi-monitor projection modes instantaneously.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 863,
    "question": "Which Windows built-in utility allows you to create, resize, format, assign drive letters, and initialize hard disk partitions?",
    "options": [
      "Disk Management (diskmgmt.msc)",
      "Event Viewer",
      "Services (services.msc)",
      "Performance Monitor"
    ],
    "correctAnswer": 0,
    "explanation": "Disk Management handles partition volumes, drive letters, and file system formatting (NTFS, exFAT, FAT32).",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 864,
    "question": "What is exFAT (Extended File Allocation Table), and why is it preferred over FAT32 for large external USB drives and SD cards?",
    "options": [
      "exFAT encrypts files with RSA-4096",
      "exFAT removes FAT32's 4 GB maximum single-file size limit and 32 GB partition limit while remaining lightweight and cross-platform compatible (Windows/macOS/cameras)",
      "exFAT only works on floppy disks",
      "exFAT is a Linux kernel module"
    ],
    "correctAnswer": 1,
    "explanation": "FAT32 cannot store any single file larger than 4 GB (such as HD CCTV video exports), whereas exFAT supports massive files and flash media cleanly.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 865,
    "question": "What is Adware vs. Spyware?",
    "options": [
      "Adware displays unwanted advertisements; Spyware covertly monitors user activity, browsing habits, or credentials without consent and exfiltrates the data",
      "Both are hardware cooling fans",
      "Spyware speeds up internet downloads",
      "Adware encrypts hard drives for ransom"
    ],
    "correctAnswer": 0,
    "explanation": "Adware injects intrusive ads, whereas Spyware silently harvests sensitive user activity and credentials.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 866,
    "question": "What does HTTPS add on top of standard HTTP?",
    "options": [
      "Faster HTML rendering",
      "Encryption, server authentication, and data integrity via TLS (Transport Layer Security), preventing eavesdropping and tampering in transit",
      "Automatic ad blocking",
      "Unlimited cloud storage"
    ],
    "correctAnswer": 1,
    "explanation": "HTTPS wraps HTTP inside an encrypted TLS tunnel (default TCP port 443).",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 867,
    "question": "What is a Cookie in a web browser?",
    "options": [
      "A virus that deletes system files",
      "A small text file stored by a website on the user's browser to remember login session identifiers, user preferences, or shopping cart state across stateless HTTP requests",
      "A hardware USB security key",
      "A browser bookmark folder"
    ],
    "correctAnswer": 1,
    "explanation": "Cookies enable state persistence across stateless HTTP connections.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 868,
    "question": "In MS Excel, what does the SUMPRODUCT function do?",
    "options": [
      "Adds two numbers and then multiplies by 100",
      "Multiplies corresponding components in two or more arrays/ranges and returns the sum of those products",
      "Calculates the square root of a product",
      "Counts prime numbers in a column"
    ],
    "correctAnswer": 1,
    "explanation": "=SUMPRODUCT(A1:A5, B1:B5) computes A_1 B_1 + A_2 B_2 + \\dots + A_5 B_5, ideal for weighted averages and conditional array totals.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 869,
    "question": "In MS Excel, which keyboard shortcut inserts a new worksheet into the current workbook?",
    "options": [
      "Shift + F11",
      "Ctrl + F11",
      "Alt + F11",
      "F12"
    ],
    "correctAnswer": 0,
    "explanation": "Shift + F11 adds a new worksheet (Alt + F11 opens the Visual Basic for Applications editor).",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 870,
    "question": "In MS Word, what is the difference between Save (Ctrl + S) and Save As (F12)?",
    "options": [
      "Save deletes the old file; Save As emails it",
      "Save updates the existing file in its current location/format, whereas Save As lets you save a copy under a new filename, folder location, or file format (such as PDF)",
      "Save works only once per day",
      "There is no difference"
    ],
    "correctAnswer": 1,
    "explanation": "Save As creates a separate file copy or exports to another format without overwriting the original source file.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 871,
    "question": "What is the binary equivalent of the decimal number 64?",
    "options": [
      "100000",
      "1000000",
      "111111",
      "10000000"
    ],
    "correctAnswer": 1,
    "explanation": "64 = 2^6, which is a 1 followed by six 0s (1000000).",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 872,
    "question": "Which type of computer is engineered to process massive scientific simulations, weather forecasting, and cryptographic workloads at petaflop/exaflop speeds?",
    "options": [
      "Microcomputer",
      "Supercomputer",
      "Workstation",
      "Thin Client"
    ],
    "correctAnswer": 1,
    "explanation": "Supercomputers combine thousands of massively parallel compute nodes and high-speed interconnects for extreme floating-point performance (measured in FLOPS).",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 873,
    "question": "What does OCR accuracy depend heavily on when scanning printed documents?",
    "options": [
      "The brand of mouse connected to the PC",
      "Image resolution (typically \\ge 300 DPI), high contrast, clean typography, and page deskewing",
      "Speaker volume",
      "Monitor refresh rate"
    ],
    "correctAnswer": 1,
    "explanation": "Scanning at 300 DPI or higher with clean contrast ensures accurate character segmentation and glyph recognition.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 874,
    "question": "In MS PowerPoint, what is a Handout Master?",
    "options": [
      "A slide shown only to the presenter",
      "A master layout template that controls the appearance, headers, footers, and number of slides per page when printing audience handouts",
      "A tool for recording voiceovers",
      "An animation preset"
    ],
    "correctAnswer": 1,
    "explanation": "Handout Master customizes multi-slide printed handout layouts (e.g., 2, 3, 4, or 6 slides per printed page).",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 875,
    "question": "Which Windows shortcut opens Task View (showing all open windows across virtual desktops)?",
    "options": [
      "Win + Tab",
      "Ctrl + Tab",
      "Alt + Esc",
      "Win + A"
    ],
    "correctAnswer": 0,
    "explanation": "Win + Tab opens Task View and Virtual Desktop management.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 876,
    "question": "What is Firmware Over-The-Air (FOTA) updating in Safe City IoT sensors and mobile radios?",
    "options": [
      "Mailing USB drives to field technicians",
      "Wirelessly distributing and installing firmware patches and security updates remotely onto deployed field devices without physical retrieval",
      "Cooling antennas with compressed air",
      "Recharging batteries via solar panels"
    ],
    "correctAnswer": 1,
    "explanation": "FOTA enables centralized remote patching of thousands of distributed cameras, gateways, and handheld radios.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 877,
    "question": "Which key combination in MS Word changes selected text to ALL CAPS (Ctrl + Shift + A) vs. Small Caps?",
    "options": [
      "All Caps: Ctrl + Shift + A; Small Caps: Ctrl + Shift + K",
      "All Caps: Ctrl + A; Small Caps: Ctrl + K",
      "All Caps: Alt + A; Small Caps: Alt + K",
      "All Caps: Ctrl + U; Small Caps: Ctrl + S"
    ],
    "correctAnswer": 0,
    "explanation": "Ctrl + Shift + A toggles All Caps formatting, while Ctrl + Shift + K toggles Small Caps.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 878,
    "question": "In MS Excel, what is the purpose of Goal Seek vs. Solver?",
    "options": [
      "Goal Seek adjusts a single input cell to hit a target value; Solver is an advanced optimization add-in that adjusts multiple decision variables subject to constraints to maximize or minimize an objective cell",
      "Solver works only on text strings",
      "Goal Seek handles up to 200 variables",
      "Both are chart formatting tools"
    ],
    "correctAnswer": 0,
    "explanation": "Solver performs linear/nonlinear constrained optimization across multiple variables (such as optimizing patrol shift schedules), whereas Goal Seek solves single-variable equations.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 879,
    "question": "Which port is used by VGA monitors, and why is VGA considered legacy?",
    "options": [
      "15-pin D-sub connector; it transmits analog RGBHV signals susceptible to noise and lacks audio or modern high-resolution digital support",
      "24-pin USB-C connector; it only carries audio",
      "8-pin RJ-45 connector; it only carries Ethernet",
      "19-pin HDMI connector; it uses fiber optics"
    ],
    "correctAnswer": 0,
    "explanation": "VGA (15-pin DE-15) carries analog video signals, superseded by digital DisplayPort, HDMI, and USB-C.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 880,
    "question": "What is Cache Memory in a computer system?",
    "options": [
      "Long-term archival storage on magnetic tape",
      "Small, ultra-fast SRAM located inside or close to the CPU that stores frequently accessed instructions and data to bridge the speed gap between the CPU and main DRAM",
      "Virtual memory stored on the hard drive",
      "Temporary deleted files in the Recycle Bin"
    ],
    "correctAnswer": 1,
    "explanation": "Cache memory exploits temporal and spatial locality of reference to serve memory requests in a few CPU clock cycles.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 881,
    "question": "In Windows, what is Safe Mode?",
    "options": [
      "A mode that encrypts all files automatically",
      "A diagnostic startup mode that boots Windows using only a minimal set of essential system drivers and services to troubleshoot crashes, bad drivers, or malware",
      "A gaming performance mode",
      "A mode that disables keyboard input"
    ],
    "correctAnswer": 1,
    "explanation": "Safe Mode isolates third-party software and faulty drivers so administrators can repair system issues.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 882,
    "question": "Which protocol is used to send outgoing emails from a mail client to a mail server and between mail servers?",
    "options": [
      "POP3",
      "IMAP",
      "SMTP (Simple Mail Transfer Protocol)",
      "SNMP"
    ],
    "correctAnswer": 2,
    "explanation": "SMTP (ports 25, 465, 587) handles outbound email submission and server-to-server mail relay.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 883,
    "question": "In MS Excel, what does the ISNUMBER(value) function return?",
    "options": [
      "The square of the number",
      "TRUE if the referenced cell contains a numeric value (including dates/times stored as serial numbers), and FALSE otherwise",
      "Converts text into a number",
      "Counts numeric cells in a sheet"
    ],
    "correctAnswer": 1,
    "explanation": "ISNUMBER is an information function commonly paired with SEARCH or MATCH inside IF statements to test whether a substring or match was found.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 884,
    "question": "In MS Word, what is a Section Break used for?",
    "options": [
      "Deleting half of the document",
      "Dividing a document into independent sections so each section can have its own page orientation (Portrait vs. Landscape), margins, column layout, or header/footer numbering",
      "Inserting a horizontal decorative line",
      "Splitting a table into two rows"
    ],
    "correctAnswer": 1,
    "explanation": "Section breaks isolate page-level layout properties (such as placing one wide landscape table inside an otherwise portrait report).",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 885,
    "question": "What does UPS battery runtime depend on primarily?",
    "options": [
      "Monitor screen wallpaper color",
      "Battery capacity (Volt-Ampere-Hours / Watt-Hours) and the total electrical power load (Watts) drawn by connected equipment",
      "Keyboard typing speed",
      "Internet download speed"
    ],
    "correctAnswer": 1,
    "explanation": "Higher battery bank capacity and lower connected wattage load extend UPS backup runtime during mains outages.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 886,
    "question": "Which type of printer is ideal for printing continuous multi-part carbon-copy forms (such as logistics receipts or bank challans) because it uses physical impact pins striking an inked ribbon?",
    "options": [
      "Laser Printer",
      "Inkjet Printer",
      "Dot-Matrix Impact Printer",
      "Thermal Dye-Sublimation Printer"
    ],
    "correctAnswer": 2,
    "explanation": "Dot-matrix printers are impact printers capable of striking through multi-layer carbonless/carbon forms simultaneously.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 887,
    "question": "In MS Excel, what does the shortcut Ctrl + 1 open?",
    "options": [
      "Help Menu",
      "The Format Cells dialog box",
      "New Workbook",
      "Print Preview"
    ],
    "correctAnswer": 1,
    "explanation": "Ctrl + 1 opens the Format Cells dialog (Number, Alignment, Font, Border, Fill, Protection).",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 888,
    "question": "What is Malware short for?",
    "options": [
      "Malfunctioning Hardware",
      "Malicious Software",
      "Managed Local Warehousing",
      "Manual Layer Firmware"
    ],
    "correctAnswer": 1,
    "explanation": "Malware is an umbrella term encompassing viruses, worms, trojans, ransomware, spyware, and rootkits.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 889,
    "question": "Which Windows command displays the current IP configuration, subnet mask, default gateway, and DNS servers of all network adapters?",
    "options": [
      "ipconfig /all",
      "chkdsk",
      "net user",
      "tasklist"
    ],
    "correctAnswer": 0,
    "explanation": "ipconfig /all displays IPv4/IPv6 addresses, MAC (physical) addresses, DHCP lease info, and DNS servers.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 890,
    "question": "In MS PowerPoint, which key exits a running full-screen Slide Show and returns to the editing view?",
    "options": [
      "Enter",
      "Esc",
      "Spacebar",
      "Tab"
    ],
    "correctAnswer": 1,
    "explanation": "Pressing Esc terminates Slide Show mode immediately.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 891,
    "question": "What is Bandwidth in digital networking?",
    "options": [
      "The physical thickness of an Ethernet cable",
      "The maximum data transfer capacity of a network link or channel, typically measured in bits per second (Mbps or Gbps)",
      "The distance between two cell towers",
      "The number of pixels on a monitor"
    ],
    "correctAnswer": 1,
    "explanation": "Network bandwidth quantifies maximum bit transmission throughput per unit time.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 892,
    "question": "In MS Word, what does Ctrl + Shift + L do?",
    "options": [
      "Aligns text to the left",
      "Applies a standard Bulleted List to the selected paragraph(s)",
      "Locks the document",
      "Opens Page Layout"
    ],
    "correctAnswer": 1,
    "explanation": "Ctrl + Shift + L toggles standard bullet points (Ctrl + L aligns left).",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 893,
    "question": "Which component of a computer system is often called the \"brain\" of the computer because it fetches, decodes, and executes program instructions?",
    "options": [
      "Hard Disk Drive",
      "Central Processing Unit (CPU)",
      "Power Supply Unit",
      "Motherboard CMOS"
    ],
    "correctAnswer": 1,
    "explanation": "The CPU executes arithmetic, logic, control, and I/O instructions.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 894,
    "question": "In MS Excel, what is the output of =ABS(-42.5)?",
    "options": [
      "-42.5",
      "42.5",
      "42",
      "-43"
    ],
    "correctAnswer": 1,
    "explanation": "ABS returns the absolute (non-negative) magnitude of a number.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 895,
    "question": "What is Biometric Authentication?",
    "options": [
      "Logging in with a 4-digit PIN",
      "Verifying identity using unique physiological or behavioral human traits such as fingerprints, iris patterns, facial geometry, or voiceprints",
      "Using a physical brass key",
      "Answering an email confirmation link"
    ],
    "correctAnswer": 1,
    "explanation": "Biometrics belong to the \"inherence\" authentication factor (\"something you are\").",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 896,
    "question": "In MS Word, which view strips away page margins, headers, footers, and images to display text purely as a hierarchical structure of headings and body levels for reorganizing long reports?",
    "options": [
      "Print Layout View",
      "Outline View",
      "Read Mode",
      "Web Layout View"
    ],
    "correctAnswer": 1,
    "explanation": "Outline View lets authors collapse, expand, promote, demote, and drag entire heading sections effortlessly.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 897,
    "question": "Choose the correct preposition: \"The regional dispatch officer is proficient \\_____\\_ operating multi-channel radio consoles and GIS mapping software.\"",
    "options": [
      "at",
      "in",
      "on",
      "for"
    ],
    "correctAnswer": 1,
    "explanation": "\"Proficient in\" (or occasionally \"at\" with gerunds, though \"proficient in\" is standard formal usage) indicates high skill or expertise in a subject or tool.",
    "subject": "English"
  },
  {
    "id": 898,
    "question": "Identify the grammatically correct sentence:",
    "options": [
      "The police has apprehended the suspects near the motorway interchange.",
      "The police have apprehended the suspects near the motorway interchange.",
      "The polices have apprehended the suspects near the motorway interchange.",
      "The police was apprehending the suspects near the motorway interchange."
    ],
    "correctAnswer": 1,
    "explanation": "\"Police\" is an unmarked plural noun (\"police\" never takes -s) and always takes a plural verb (\"have apprehended\").",
    "subject": "English"
  },
  {
    "id": 899,
    "question": "Select the synonym most nearly similar in meaning to COGNIZANT:",
    "options": [
      "Oblivious",
      "Aware",
      "Ignorant",
      "Negligent"
    ],
    "correctAnswer": 1,
    "explanation": "\"Cognizant\" means having knowledge or being aware of something (\"cognizant of the security risks\").",
    "subject": "English"
  },
  {
    "id": 900,
    "question": "Select the antonym most nearly opposite in meaning to BENIGN:",
    "options": [
      "Harmless",
      "Malignant",
      "Gentle",
      "Gracious"
    ],
    "correctAnswer": 1,
    "explanation": "\"Benign\" means gentle, harmless, or favorable; \"malignant\" means harmful, virulent, or malevolent.",
    "subject": "English"
  },
  {
    "id": 901,
    "question": "Complete the sentence: \"No sooner \\_____\\_ the emergency alert broadcast than all nearby patrol units converged on the sector.\"",
    "options": [
      "was",
      "had / did (choose was for passive \"was the emergency alert broadcast\")",
      "has",
      "were"
    ],
    "correctAnswer": 1,
    "explanation": "Note that \"broadcast\" is the unchanged past participle of \"broadcast\" (was + subject + past participle in passive inversion: \"No sooner was the emergency alert broadcast than...\").",
    "subject": "English"
  },
  {
    "id": 902,
    "question": "Choose the correct meaning of the idiom \"To cut corners\":",
    "options": [
      "To take a scenic route",
      "To do something in the easiest, cheapest, or fastest way by sacrificing quality, safety, or thoroughness",
      "To trim excess paper margins",
      "To negotiate a fair compromise"
    ],
    "correctAnswer": 1,
    "explanation": "\"Cutting corners\" means bypassing proper procedures or standards to save time or money.",
    "subject": "English"
  },
  {
    "id": 903,
    "question": "Select the word that is spelled correctly:",
    "options": [
      "Embarrassment",
      "Embarassment",
      "Embarrasment",
      "Embarasment"
    ],
    "correctAnswer": 0,
    "explanation": "Embarrassment contains double r and double s (e-m-b-a-r-r-a-s-s-m-e-n-t).",
    "subject": "English"
  },
  {
    "id": 904,
    "question": "Identify the error in the sentence: \"Every operator and supervisor (A) / are required (B) / to sign the confidentiality agreement (C) / prior to accessing the server room. (D)\"",
    "options": [
      "Part A",
      "Part B",
      "Part C",
      "Part D"
    ],
    "correctAnswer": 1,
    "explanation": "When two singular nouns are joined by \"and\" preceded by \"Every\" or \"Each,\" the compound subject is singular and takes \"is required.\"",
    "subject": "English"
  },
  {
    "id": 905,
    "question": "Choose the correct passive voice: \"The automated system flags suspicious license plates immediately.\"",
    "options": [
      "Suspicious license plates were flagged immediately by the automated system.",
      "Suspicious license plates are flagged immediately by the automated system.",
      "Suspicious license plates are being flagged immediately by the automated system.",
      "Suspicious license plates have been flagged immediately by the automated system."
    ],
    "correctAnswer": 1,
    "explanation": "Simple present active (flags) converts into simple present passive (are flagged).",
    "subject": "English"
  },
  {
    "id": 906,
    "question": "Select the synonym most nearly similar in meaning to TENACIOUS:",
    "options": [
      "Yielding",
      "Persistent",
      "Vacillating",
      "Fragile"
    ],
    "correctAnswer": 1,
    "explanation": "\"Tenacious\" means holding firmly to a purpose, principle, or grip; persistent and determined.",
    "subject": "English"
  },
  {
    "id": 907,
    "question": "Select the antonym most nearly opposite in meaning to SCARCITY:",
    "options": [
      "Dearth",
      "Abundance",
      "Paucity",
      "Deficiency"
    ],
    "correctAnswer": 1,
    "explanation": "\"Scarcity\" (like dearth and paucity) means shortage; \"abundance\" means plentifulness.",
    "subject": "English"
  },
  {
    "id": 908,
    "question": "Complete the analogy: ANEMOMETER : WIND :: \\_\\_ : \\_\\_",
    "options": [
      "Barometer : Atmospheric Pressure",
      "Thermometer : Distance",
      "Odometer : Temperature",
      "Seismograph : Humidity"
    ],
    "correctAnswer": 0,
    "explanation": "An anemometer measures wind speed; a barometer measures atmospheric pressure.",
    "subject": "English"
  },
  {
    "id": 909,
    "question": "Fill in the blank: \"The cyber forensics team worked tirelessly to \\_____\\_ the encrypted hard drive recovered from the suspect's residence.\"",
    "options": [
      "decrypt",
      "obfuscate",
      "redact",
      "abridge"
    ],
    "correctAnswer": 0,
    "explanation": "\"Decrypt\" means converting encrypted ciphertext back into readable plaintext.",
    "subject": "English"
  },
  {
    "id": 910,
    "question": "Choose the correct preposition: \"The new traffic camera network is equipped \\_____\\_ infrared illuminators for crystal-clear night vision.\"",
    "options": [
      "by",
      "with",
      "from",
      "at"
    ],
    "correctAnswer": 1,
    "explanation": "\"Equipped with\" is the standard collocation meaning supplied with necessary tools or features.",
    "subject": "English"
  },
  {
    "id": 911,
    "question": "Select the indirect speech: She said, \"I will submit the incident log before midnight.\"",
    "options": [
      "She said that she will submit the incident log before midnight.",
      "She said that she would submit the incident log before midnight.",
      "She said that I would submit the incident log before midnight.",
      "She told that she would submit the incident log before midnight."
    ],
    "correctAnswer": 1,
    "explanation": "Backshifting past reporting verb (\"said\") changes pronoun I → she and modal will → would.",
    "subject": "English"
  },
  {
    "id": 912,
    "question": "Select the synonym most nearly similar in meaning to IMPECCABLE:",
    "options": [
      "Defective",
      "Flawless",
      "Mediocre",
      "Dubious"
    ],
    "correctAnswer": 1,
    "explanation": "\"Impeccable\" means in accordance with the highest standards; faultless or flawless.",
    "subject": "English"
  },
  {
    "id": 913,
    "question": "Select the antonym most nearly opposite in meaning to CONCUR:",
    "options": [
      "Agree",
      "Dissent",
      "Assent",
      "Acquiesce"
    ],
    "correctAnswer": 1,
    "explanation": "\"Concur\" means to be of the same opinion; \"dissent\" means to hold or express differing opinions.",
    "subject": "English"
  },
  {
    "id": 914,
    "question": "Identify the one-word substitution for: \"A person who is indifferent to pleasure or pain and endures hardship without complaint.\"",
    "options": [
      "Hedonist",
      "Stoic",
      "Cynic",
      "Altruist"
    ],
    "correctAnswer": 1,
    "explanation": "A \"stoic\" endures pain, adversity, or stress calmly without showing emotion or complaining.",
    "subject": "English"
  },
  {
    "id": 915,
    "question": "Choose the grammatically correct sentence:",
    "options": [
      "Neither of the two algorithms are efficient enough for real-time video streams.",
      "Neither of the two algorithms is efficient enough for real-time video streams.",
      "Neither of the two algorithms were efficient enough for real-time video streams.",
      "Neither of the two algorithms have been efficient enough for real-time video streams."
    ],
    "correctAnswer": 1,
    "explanation": "Singular distributive pronoun \"Neither\" requires the singular verb \"is.\"",
    "subject": "English"
  },
  {
    "id": 916,
    "question": "Fill in the blank: \"The spokesperson issued a \\_____\\_ denial, leaving no room for speculation regarding the rumors.\"",
    "options": [
      "tentative",
      "categorical",
      "vague",
      "half-hearted"
    ],
    "correctAnswer": 1,
    "explanation": "\"Categorical\" means unconditionally explicit and direct (\"a categorical denial\").",
    "subject": "English"
  },
  {
    "id": 917,
    "question": "Select the synonym most nearly similar in meaning to ALACRITY:",
    "options": [
      "Reluctance",
      "Eagerness / Briskness",
      "Apathy",
      "Sluggishness"
    ],
    "correctAnswer": 1,
    "explanation": "\"Alacrity\" means brisk and cheerful readiness or promptness.",
    "subject": "English"
  },
  {
    "id": 918,
    "question": "Select the antonym most nearly opposite in meaning to MITIGATE:",
    "options": [
      "Assuage",
      "Intensify",
      "Mollify",
      "Temper"
    ],
    "correctAnswer": 1,
    "explanation": "\"Mitigate\" reduces severity; \"intensify\" increases strength or severity.",
    "subject": "English"
  },
  {
    "id": 919,
    "question": "Choose the correct spelling:",
    "options": [
      "Maintenance",
      "Maintainance",
      "Maintenence",
      "Maintanance"
    ],
    "correctAnswer": 0,
    "explanation": "Maintenance is spelled m-a-i-n-t-e-n-a-n-c-e (note -ten-, not -tain-).",
    "subject": "English"
  },
  {
    "id": 920,
    "question": "Identify the part of speech of the bold word: \"The wireless link remained stable throughout the thunderstorm.\"",
    "options": [
      "Noun",
      "Adjective",
      "Adverb",
      "Verb"
    ],
    "correctAnswer": 1,
    "explanation": "\"Wireless\" modifies the noun \"link,\" functioning as an adjective.",
    "subject": "English"
  },
  {
    "id": 921,
    "question": "Complete the sentence: \"The junior officer is junior \\_____\\_ the shift commander by five years of service.\"",
    "options": [
      "than",
      "to",
      "from",
      "with"
    ],
    "correctAnswer": 1,
    "explanation": "Comparative adjectives ending in -ior (junior, senior, superior, inferior, prior) take \"to\" instead of \"than.\"",
    "subject": "English"
  },
  {
    "id": 922,
    "question": "What is the meaning of the Latin phrase \"Prima facie\"?",
    "options": [
      "Behind closed doors",
      "Based on the first impression; accepted as correct until proved otherwise",
      "By mutual consent",
      "Out of court"
    ],
    "correctAnswer": 1,
    "explanation": "\"Prima facie\" literally means \"at first face/sight,\" referring to evidence sufficient to establish a fact unless rebutted.",
    "subject": "English"
  },
  {
    "id": 923,
    "question": "Choose the word that best completes the sentence: \"Because the suspect used a VPN and encrypted messaging apps, his digital trail remained \\_____\\_ to basic tracing tools.\"",
    "options": [
      "conspicuous",
      "elusive",
      "palpable",
      "transparent"
    ],
    "correctAnswer": 1,
    "explanation": "\"Elusive\" means difficult to find, catch, or track.",
    "subject": "English"
  },
  {
    "id": 924,
    "question": "Select the synonym most nearly similar in meaning to PRUDENT:",
    "options": [
      "Reckless",
      "Judicious",
      "Rash",
      "Improvident"
    ],
    "correctAnswer": 1,
    "explanation": "Both \"prudent\" and \"judicious\" mean acting with or showing care, wisdom, and foresight for the future.",
    "subject": "English"
  },
  {
    "id": 925,
    "question": "Identify the error in the sentence: \"If I was (A) / the network architect, (B) / I would deploy redundant fiber rings (C) / across all critical intersections. (D)\"",
    "options": [
      "Part A (Subjunctive mood requires \"If I were\")",
      "Part B",
      "Part C",
      "Part D"
    ],
    "correctAnswer": 0,
    "explanation": "Hypothetical or counterfactual if-clauses require the past subjunctive \"were\" (\"If I were...\") in formal standard English.",
    "subject": "English"
  },
  {
    "id": 926,
    "question": "Choose the correct preposition: \"The new software patch is compatible \\_____\\_ all existing dispatch workstations.\"",
    "options": [
      "to",
      "with",
      "for",
      "upon"
    ],
    "correctAnswer": 1,
    "explanation": "\"Compatible with\" is the fixed prepositional collocation.",
    "subject": "English"
  },
  {
    "id": 927,
    "question": "Complete the sentence: \"Scarcely had the rain stopped \\_____\\_ the maintenance crew climbed the tower to inspect the microwave dish.\"",
    "options": [
      "than",
      "when",
      "then",
      "while"
    ],
    "correctAnswer": 1,
    "explanation": "\"Scarcely... when\" is the mandatory correlative pair.",
    "subject": "English"
  },
  {
    "id": 928,
    "question": "Select the antonym most nearly opposite in meaning to VOLATILE:",
    "options": [
      "Unstable",
      "Stable / Constant",
      "Erratic",
      "Mercurial"
    ],
    "correctAnswer": 1,
    "explanation": "\"Volatile\" means liable to change rapidly and unpredictably; \"stable\" is its direct opposite.",
    "subject": "English"
  },
  {
    "id": 929,
    "question": "Choose the correct meaning of the idiom \"To hit the nail on the head\":",
    "options": [
      "To cause accidental damage",
      "To describe or identify the exact cause of a situation or problem accurately",
      "To work as a carpenter",
      "To miss an opportunity completely"
    ],
    "correctAnswer": 1,
    "explanation": "\"Hitting the nail on the head\" means pinpointing an issue or truth with exact precision.",
    "subject": "English"
  },
  {
    "id": 930,
    "question": "Fill in the blank: \"Mathematics, along with computer science and statistics, \\_____\\_ the analytical foundation of modern data science.\"",
    "options": [
      "form",
      "forms",
      "are forming",
      "have formed"
    ],
    "correctAnswer": 1,
    "explanation": "Parenthetical phrases introduced by \"along with,\" \"as well as,\" or \"together with\" do not alter the grammatical number of the main singular subject (\"Mathematics\" → \"forms\").",
    "subject": "English"
  },
  {
    "id": 931,
    "question": "According to the passage, what is the primary benefit of integrating ALI with GIS in a CAD system?",
    "options": [
      "It automatically repairs broken cellular towers",
      "It pinpoints an emergency caller's location on a digital map immediately, even if the caller does not know nearby street names",
      "It records voice calls onto cassette tapes",
      "It replaces field patrol officers with drones"
    ],
    "correctAnswer": 1,
    "explanation": "The second sentence states that ALI + GIS pinpoints a caller's coordinates instantaneously on a digital map even when the caller is unfamiliar with street names.",
    "subject": "English"
  },
  {
    "id": 932,
    "question": "Which factors do CAD algorithms evaluate when recommending the optimal patrol unit?",
    "options": [
      "Officer seniority and vehicle fuel brand",
      "Real-time GPS location (AVL), one-way streets, live traffic congestion, and unit availability",
      "Weather forecasts for the following month",
      "The caller's mobile carrier billing plan"
    ],
    "correctAnswer": 1,
    "explanation": "Sentence three lists AVL GPS telemetry, one-way streets, live traffic congestion, and unit availability.",
    "subject": "English"
  },
  {
    "id": 933,
    "question": "How does CAD automation improve the human role of the Police Communication Officer?",
    "options": [
      "It allows the officer to ignore incoming phone calls",
      "By handling spatial calculations automatically, it frees the officer to focus on calm caller interrogation, threat assessment, and tactical briefing",
      "It eliminates the need for radio communication with field units",
      "It reduces the number of cameras in the city"
    ],
    "correctAnswer": 1,
    "explanation": "The final sentence notes CAD frees PCOs to concentrate on calm interrogation, threat assessment, and tactical briefing.",
    "subject": "English"
  },
  {
    "id": 934,
    "question": "What does the acronym AVL stand for in the passage?",
    "options": [
      "Automated Video Licensing",
      "Automatic Vehicle Location",
      "Audio Volume Limiter",
      "Auxiliary Virtual Link"
    ],
    "correctAnswer": 1,
    "explanation": "The passage explicitly defines AVL as \"Automatic Vehicle Location.\"",
    "subject": "English"
  },
  {
    "id": 935,
    "question": "As used in the passage, the word \"interrogation\" in \"calm caller interrogation\" most nearly means:",
    "options": [
      "Hostile cross-examination of a criminal suspect",
      "Structured, systematic questioning to gather vital factual details about the emergency",
      "Disconnecting the call abruptly",
      "Translating foreign languages"
    ],
    "correctAnswer": 1,
    "explanation": "In dispatch terminology, caller interrogation refers to structured, methodical questioning to extract essential facts (location, nature of threat, weapons, injuries).",
    "subject": "English"
  },
  {
    "id": 936,
    "question": "Which problem previously slowed down dispatch before automated CAD/AVL integration?",
    "options": [
      "Excessive internet bandwidth",
      "Having to perform spatial location and unit-proximity checks via manual radio queries",
      "Too many emergency helplines",
      "Lack of electricity in police stations"
    ],
    "correctAnswer": 1,
    "explanation": "The text mentions \"automating spatial calculations that previously required manual radio queries.\"",
    "subject": "English"
  },
  {
    "id": 937,
    "question": "The word \"optimal\" in the third sentence is closest in meaning to:",
    "options": [
      "Furthest",
      "Most favorable or best suited",
      "Slowest",
      "Random"
    ],
    "correctAnswer": 1,
    "explanation": "\"Optimal\" means best or most advantageous under given constraints.",
    "subject": "English"
  },
  {
    "id": 938,
    "question": "What is the overall tone and focus of the passage?",
    "options": [
      "Critical of modern software in policing",
      "Informative—explaining how CAD, GIS, and AVL technologies streamline emergency dispatch and support human decision-making",
      "Focused on criminal trial procedures",
      "Historical account of 19th-century telegraphy"
    ],
    "correctAnswer": 1,
    "explanation": "The passage objectively explains how integrated dispatch technologies reduce response latency while enhancing PCO focus.",
    "subject": "English"
  },
  {
    "id": 939,
    "question": "In Heuristic Search, what makes a heuristic function h(n) Consistent (Monotonic)?",
    "options": [
      "h(n) is always negative",
      "For every node n and every successor n' generated by action a, h(n) \\le c(n, a, n') + h(n') (triangle inequality), which also guarantees admissibility",
      "h(n) equals the exact depth of the tree",
      "h(n) ignores edge weights"
    ],
    "correctAnswer": 1,
    "explanation": "Consistency ensures f(n) = g(n) + h(n) is non-decreasing along any path, guaranteeing A^* optimality on general graphs without re-expanding closed nodes.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 940,
    "question": "Which knowledge representation formalism stores structured domain facts as subject-predicate-object triples ((Vehicle_ABC123, spotted_at, Liberty_Roundabout)) to support multi-hop semantic reasoning?",
    "options": [
      "Convolutional Kernel",
      "Knowledge Graph / Semantic Network",
      "Confusion Matrix",
      "Hash Bucket"
    ],
    "correctAnswer": 1,
    "explanation": "Knowledge graphs represent entities and their semantic relations as graph triples, enabling relational inference and entity resolution.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 941,
    "question": "In Decision Trees (such as CART), what metric measures node impurity as 1 - \\sum_{i=1}^{C} p_i^2 and is computationally faster than Entropy because it avoids logarithmic calculations?",
    "options": [
      "Information Gain",
      "Gini Impurity",
      "Mean Squared Error",
      "Kullback-Leibler Divergence"
    ],
    "correctAnswer": 1,
    "explanation": "Gini Impurity evaluates the probability of misclassifying a randomly chosen element if labeled according to the node's class distribution, without computing \\log_2.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 942,
    "question": "What is Support Vector Machine's (SVM) primary geometric objective when finding a separating hyperplane between two classes?",
    "options": [
      "Minimizing the number of support vectors to zero",
      "Maximizing the margin (perpendicular distance) between the decision hyperplane and the nearest training points of each class (the support vectors)",
      "Passing the hyperplane through the mean of all points",
      "Minimizing training time to O(1)"
    ],
    "correctAnswer": 1,
    "explanation": "Maximizing the margin improves out-of-sample generalization by creating the widest possible buffer between classes.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 943,
    "question": "In K-Nearest Neighbors (KNN), why is feature scaling (normalization/standardization) mandatory before computing distances?",
    "options": [
      "KNN cannot accept floating-point numbers",
      "Unscaled features with large numeric ranges (e.g., annual income in rupees) will completely dominate Euclidean distance calculations over small-range features (e.g., age in years)",
      "Feature scaling eliminates the need to choose K",
      "KNN uses decision tree splits internally"
    ],
    "correctAnswer": 1,
    "explanation": "Distance-based algorithms (KNN, K-Means, SVM with RBF kernel) rely on metric distances sensitive to coordinate scales.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 944,
    "question": "Why is KNN referred to as a Lazy Learner (Instance-Based Learner)?",
    "options": [
      "It achieves very low accuracy on all datasets",
      "It performs virtually no model training upfront, simply storing the training dataset in memory and deferring distance computations until inference/query time",
      "It skips preprocessing steps automatically",
      "It stops training after one epoch"
    ],
    "correctAnswer": 1,
    "explanation": "Lazy learners store training instances and generalize only when a test query arrives, resulting in O(1) training time but slower inference on large datasets.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 945,
    "question": "In Deep Learning, what is Gradient Clipping used to prevent during the training of Recurrent Neural Networks (RNNs) or Transformers?",
    "options": [
      "Vanishing gradients",
      "Exploding gradients—rescaling gradient vectors whenever their norm exceeds a threshold so parameter updates do not diverge to NaN",
      "Overfitting on validation images",
      "Slow disk I/O"
    ],
    "correctAnswer": 1,
    "explanation": "Gradient clipping caps gradient norms (torch.nn.utils.clip_grad_norm_), preventing massive destabilizing weight updates in deep or recurrent networks.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 946,
    "question": "In Convolutional Neural Networks, what is a 1 × 1 Convolution (Pointwise Convolution, popularized by GoogLeNet/ResNet/MobileNet) primarily used for?",
    "options": [
      "Increasing image width and height by 2×",
      "Cross-channel dimensionality reduction/projection and introducing non-linearity while drastically reducing parameter count and FLOPs",
      "Blurring image edges",
      "Converting audio to text"
    ],
    "correctAnswer": 1,
    "explanation": "A 1 × 1 filter acts as a per-pixel fully connected layer across channel depth, compressing channel dimensions before expensive 3 × 3 spatial convolutions.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 947,
    "question": "Which lightweight CNN architecture family uses Depthwise Separable Convolutions to run real-time object detection and facial recognition efficiently on low-power edge cameras and mobile devices?",
    "options": [
      "VGG-19",
      "MobileNet",
      "AlexNet",
      "GPT-4"
    ],
    "correctAnswer": 1,
    "explanation": "MobileNet factorizes standard convolutions into depthwise spatial filtering and 1 × 1 pointwise channel combination, cutting computation by 8–9x for edge inference.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 948,
    "question": "In Natural Language Processing, what is Subword Tokenization (such as Byte-Pair Encoding — BPE, or WordPiece)?",
    "options": [
      "Splitting sentences only at periods",
      "Decomposing rare or compound words into frequent subword units while keeping common words intact, eliminating Out-Of-Vocabulary (OOV) errors with a compact vocabulary",
      "Removing all punctuation marks",
      "Translating words into ASCII hex codes"
    ],
    "correctAnswer": 1,
    "explanation": "BPE/WordPiece balances character-level flexibility with word-level semantics, gracefully handling unseen words and morphological variations.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 949,
    "question": "What is Self-Supervised Learning in modern foundation models (LLMs and Vision Transformers)?",
    "options": [
      "Training models with zero compute hardware",
      "Generating supervisory training targets automatically from the unlabeled input data itself (such as predicting masked words in BERT or next tokens in GPT) without expensive manual human annotation",
      "Having humans label every pixel manually",
      "Running K-Means on SQL tables"
    ],
    "correctAnswer": 1,
    "explanation": "Self-supervised pre-training unlocks vast unannotated internet text and video corpora to learn rich general representations.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 950,
    "question": "In Reinforcement Learning, what is the difference between On-Policy (e.g., SARSA, PPO) and Off-Policy (e.g., Q-Learning, DQN) algorithms?",
    "options": [
      "On-policy methods learn the value of the exact policy currently being executed (including exploration actions), whereas off-policy methods learn the optimal target policy while following a separate exploratory behavior policy",
      "Off-policy methods require no environment rewards",
      "On-policy methods only work on board games",
      "There is no algorithmic distinction"
    ],
    "correctAnswer": 0,
    "explanation": "Off-policy algorithms like Q-Learning update toward \\max_{a'} Q(s', a') regardless of exploratory actions taken, enabling experience replay buffers.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 951,
    "question": "What is Experience Replay in Deep Q-Networks (DQN)?",
    "options": [
      "Re-watching surveillance footage manually",
      "Storing past transitions (s_t, a_t, r_t, s_{t+1}) in a replay buffer and sampling random mini-batches during training to break temporal correlations and reuse rare experiences",
      "Deleting old neural network checkpoints",
      "Running validation tests twice"
    ],
    "correctAnswer": 1,
    "explanation": "Random sampling from a replay buffer decorrelates sequential observations, stabilizing gradient descent in deep reinforcement learning.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 952,
    "question": "In Computer Vision, what is Instance Segmentation compared to Semantic Segmentation?",
    "options": [
      "Instance segmentation classifies only background pixels",
      "Semantic segmentation assigns every pixel a class label (e.g., all cars share one mask), whereas Instance segmentation additionally distinguishes and masks each individual object instance separately (Car_1, Car_2, Car_3)",
      "Instance segmentation works only on black-and-white images",
      "Semantic segmentation outputs bounding boxes only"
    ],
    "correctAnswer": 1,
    "explanation": "Models like Mask R-CNN and YOLOv8-seg perform instance segmentation, isolating individual overlapping vehicles or pedestrians.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 953,
    "question": "What is Cosine Annealing in deep learning training schedules?",
    "options": [
      "Cooling GPU heatsinks with liquid nitrogen",
      "Gradually decaying the learning rate following a smooth half-cosine curve from an initial high value down to near zero over training epochs to settle into flatter, better-generalizing minima",
      "Computing cosine similarity between loss values",
      "Removing bias terms from linear layers"
    ],
    "correctAnswer": 1,
    "explanation": "Cosine learning rate schedules (often paired with linear warmup) smoothly reduce step sizes during late training without abrupt drops.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 954,
    "question": "In AI Governance and Safety, what is Model Drift (Concept Drift / Data Drift) in production systems?",
    "options": [
      "Physically moving a server rack to another room",
      "Degradation of a deployed model's predictive accuracy over time because real-world input distributions or underlying relationships shift away from the historical training distribution (e.g., new vehicle plate designs or changing traffic patterns)",
      "Increasing model accuracy automatically without retraining",
      "Compressing model weights onto an SSD"
    ],
    "correctAnswer": 1,
    "explanation": "Continuous MLOps monitoring detects data/concept drift and triggers timely model retraining on fresh operational data.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 955,
    "question": "What is Quantization (e.g., converting FP32 weights to INT8 or INT4) in Edge AI deployment?",
    "options": [
      "Increasing model parameter count by 4×",
      "Reducing the numerical precision of model weights and activations from 32-bit floating-point to lower-bit integers to shrink memory footprint, lower power draw, and accelerate inference on edge NPUs/CPUs",
      "Adding random Gaussian noise to test images",
      "Splitting datasets into train/test folds"
    ],
    "correctAnswer": 1,
    "explanation": "INT8 quantization reduces model size by 4× and accelerates matrix multiplication dramatically on edge AI accelerators with minimal accuracy loss.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 956,
    "question": "Which search algorithm is optimal when edge costs are uniform and bidirectional search is feasible—searching simultaneously forward from the start state and backward from the goal state until the two frontiers meet?",
    "options": [
      "Greedy Best-First Search",
      "Bidirectional Search",
      "Hill Climbing",
      "Depth-Limited DFS"
    ],
    "correctAnswer": 1,
    "explanation": "Bidirectional search reduces time and space complexity from O(b^d) down to O(b^{d/2}) by meeting in the middle.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 957,
    "question": "In Natural Language Processing, what is Sentiment Analysis?",
    "options": [
      "Translating audio into text",
      "Classifying the subjective emotional polarity or attitude expressed in text (e.g., Positive, Negative, Neutral, or Urgent Distress)",
      "Extracting dates and timestamps from logs",
      "Counting total words in a paragraph"
    ],
    "correctAnswer": 1,
    "explanation": "Sentiment analysis gauges public feedback polarity or caller emotional urgency across text streams.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 958,
    "question": "What is Federated Learning in privacy-preserving AI?",
    "options": [
      "Uploading all raw citizen video feeds to a single public cloud server",
      "Training a shared global ML model collaboratively across decentralized edge nodes or regional centers where each node trains locally on its private data and shares only encrypted model weight updates/gradients, never raw sensitive data",
      "Running SQL queries across multiple databases",
      "Training models without gradient descent"
    ],
    "correctAnswer": 1,
    "explanation": "Federated Learning preserves data sovereignty and citizen privacy by keeping sensitive local data on-premise while aggregating global intelligence.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 959,
    "question": "In Binary Classification neural networks, which loss function pairs directly with a single Sigmoid output neuron?",
    "options": [
      "Categorical Cross-Entropy",
      "Binary Cross-Entropy (BCE Loss)",
      "Mean Absolute Error",
      "Cosine Embedding Loss"
    ],
    "correctAnswer": 1,
    "explanation": "Binary Cross-Entropy -[y \\log(\\hat{y}) + (1 - y)\\log(1 - \\hat{y})] is the standard maximum-likelihood loss for binary probabilistic classification.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 960,
    "question": "If two events A and B are statistically independent, what does P(A \\cap B) equal?",
    "options": [
      "P(A) + P(B)",
      "P(A) \\cdot P(B)",
      "P(A) - P(B)",
      "0"
    ],
    "correctAnswer": 1,
    "explanation": "Independence means knowing B occurred provides zero information about A: P(A \\mid B) = P(A), hence P(A \\cap B) = P(A)P(B).",
    "subject": "Data Sciences"
  },
  {
    "id": 961,
    "question": "What is the Law of Large Numbers (LLN) in probability and statistics?",
    "options": [
      "Small samples always match population parameters",
      "As the number of independent, identically distributed trials n increases, the sample average converges almost surely toward the true theoretical expected value (\\mu)",
      "Larger datasets always contain more outliers",
      "Variance increases proportionally with sample size"
    ],
    "correctAnswer": 1,
    "explanation": "LLN guarantees empirical sample averages stabilize around the true population expectation as sample size grows.",
    "subject": "Data Sciences"
  },
  {
    "id": 962,
    "question": "In a Confidence Interval (e.g., a 95\\% confidence interval for average ambulance response time is [6.2, 6.8] minutes), what is the correct frequentist statistical interpretation?",
    "options": [
      "There is a 95\\% probability that a single future ambulance takes between 6.2 and 6.8 minutes",
      "If we repeated the sampling procedure many times and constructed a 95\\% confidence interval from each sample, approximately 95\\% of those intervals would contain the true unknown population mean \\mu",
      "95\\% of all recorded trips fell between 6.2 and 6.8 minutes",
      "There is a 5\\% chance the sample mean was miscalculated"
    ],
    "correctAnswer": 1,
    "explanation": "In frequentist statistics, the population parameter \\mu is fixed; the 95\\% confidence level describes the long-run capture rate of the interval estimation procedure.",
    "subject": "Data Sciences"
  },
  {
    "id": 963,
    "question": "What is p-hacking (Data Dredging) in empirical data analysis?",
    "options": [
      "Encrypting statistical datasets",
      "Selectively analyzing, filtering, or testing numerous hypotheses until finding a spurious pattern with p < 0.05 without correcting for multiple comparisons, inflating false-positive discoveries",
      "Using Python instead of R",
      "Removing duplicate rows during ETL"
    ],
    "correctAnswer": 1,
    "explanation": "Testing 20 unrelated hypotheses at \\alpha = 0.05 yields an expected 20 × 0.05 = 1 false positive purely by chance; Bonferroni or Benjamini-Hochberg (FDR) corrections control multiple-testing inflation.",
    "subject": "Data Sciences"
  },
  {
    "id": 964,
    "question": "Which statistical test checks whether a sample comes from a normally distributed population?",
    "options": [
      "Chi-Square Contingency Test",
      "Shapiro-Wilk Test (or Kolmogorov-Smirnov / Anderson-Darling Test)",
      "Paired t-test",
      "Mann-Whitney U Test"
    ],
    "correctAnswer": 1,
    "explanation": "The Shapiro-Wilk test evaluates normality against the null hypothesis that the sample was drawn from a normal distribution.",
    "subject": "Data Sciences"
  },
  {
    "id": 965,
    "question": "In Time Series analysis, what does the Autocorrelation Function (ACF) measure?",
    "options": [
      "Correlation between two completely unrelated datasets",
      "The linear correlation of a time series with lagged versions of itself (y_t vs. y_{t-k}) across different lag intervals k",
      "Spatial distance between weather stations",
      "Missing value percentages per column"
    ],
    "correctAnswer": 1,
    "explanation": "ACF and Partial ACF (PACF) identify serial correlation patterns and guide parameter selection (p, d, q) for ARIMA models.",
    "subject": "Data Sciences"
  },
  {
    "id": 966,
    "question": "What is Target Encoding (Mean Encoding) for high-cardinality categorical variables, and what key risk must be mitigated when applying it?",
    "options": [
      "Replacing each category with the mean of the target variable for that category; must use out-of-fold cross-validation and smoothing to prevent severe target data leakage and overfitting",
      "Converting numbers into text labels",
      "Dropping the target column before training",
      "Scaling target values between -1 and +1"
    ],
    "correctAnswer": 0,
    "explanation": "Computing target statistics inside cross-validation folds with Bayesian smoothing prevents rare categories from memorizing target values.",
    "subject": "Data Sciences"
  },
  {
    "id": 967,
    "question": "In Outlier Detection, using the Interquartile Range (IQR) rule, a data point x is conventionally flagged as a mild outlier if:",
    "options": [
      "x < Q_1 - 1.5 × IQR or x > Q_3 + 1.5 × IQR",
      "x < Mean or x > Median",
      "x = 0",
      "x lies between Q_1 and Q_3"
    ],
    "correctAnswer": 0,
    "explanation": "Tukey's fences define outliers outside [Q_1 - 1.5\\,IQR,\\; Q_3 + 1.5\\,IQR] robustly without assuming normality.",
    "subject": "Data Sciences"
  },
  {
    "id": 968,
    "question": "Which tree-based unsupervised anomaly detection algorithm isolates anomalies quickly by randomly selecting a feature and a random split value, exploiting the property that anomalies require fewer random splits (shorter path lengths) to be isolated from normal points?",
    "options": [
      "Isolation Forest",
      "Random Forest Regressor",
      "K-Means++",
      "Linear Discriminant Analysis"
    ],
    "correctAnswer": 0,
    "explanation": "Isolation Forest isolates sparse outliers near the root of random partition trees in linear O(n) time without computing pairwise distance matrices.",
    "subject": "Data Sciences"
  },
  {
    "id": 969,
    "question": "What is Data Warehousing's Slowly Changing Dimension (SCD) Type 2?",
    "options": [
      "Overwriting old attribute values with new values without keeping history",
      "Preserving full historical versions of dimension records by inserting a new row with effective start/end timestamps and a current-record flag whenever an attribute changes (e.g., an officer transferring districts)",
      "Deleting historical records every 30 days",
      "Storing dimensions in plain text files"
    ],
    "correctAnswer": 1,
    "explanation": "SCD Type 2 maintains accurate point-in-time historical reporting by versioning dimension rows with valid_from, valid_to, and is_current columns.",
    "subject": "Data Sciences"
  },
  {
    "id": 970,
    "question": "In Distributed Data Processing (such as Apache Spark), what is Data Skew during a GROUP BY or JOIN shuffle operation?",
    "options": [
      "When all worker nodes finish at the exact same millisecond",
      "When one or a few partition keys (e.g., NULL or a mega-city like \"Lahore\") contain disproportionately massive numbers of rows compared to other keys, causing a single straggler executor task to bottleneck the entire cluster job",
      "When data is encrypted with AES",
      "When CSV headers are missing"
    ],
    "correctAnswer": 1,
    "explanation": "Data skew overloads individual executor partitions; salting skewed keys distributes hot keys evenly across cluster workers.",
    "subject": "Data Sciences"
  },
  {
    "id": 971,
    "question": "Which evaluation metric for binary classifiers summarizes performance across all possible classification thresholds by plotting True Positive Rate (Recall) against False Positive Rate?",
    "options": [
      "Mean Absolute Error (MAE)",
      "ROC-AUC (Area Under the Receiver Operating Characteristic Curve)",
      "R-Squared (R^2)",
      "Silhouette Coefficient"
    ],
    "correctAnswer": 1,
    "explanation": "The ROC curve plots TPR vs. FPR across thresholds from 1.0 to 0.0; its AUC equals the probability that the classifier ranks a randomly chosen positive instance higher than a randomly chosen negative instance.",
    "subject": "Data Sciences"
  },
  {
    "id": 972,
    "question": "When evaluating a model on a severely imbalanced dataset (e.g., 0.1\\% positive fraud/crime alerts), why is PR-AUC (Precision-Recall AUC) often more informative than ROC-AUC?",
    "options": [
      "ROC-AUC cannot be computed on binary labels",
      "ROC-AUC incorporates True Negatives in FPR = \\frac{FP}{FP + TN}, which stays artificially tiny when TN is huge, whereas PR-AUC focuses directly on minority-class Precision and Recall",
      "PR-AUC ignores False Positives",
      "PR-AUC always equals 1.0"
    ],
    "correctAnswer": 1,
    "explanation": "Large True Negative counts dilute FPR in ROC curves, making PR-AUC a sharper diagnostic for rare-event detection.",
    "subject": "Data Sciences"
  },
  {
    "id": 973,
    "question": "What is Survivorship Bias in data analysis?",
    "options": [
      "Over-sampling the minority class",
      "Drawing distorted conclusions by analyzing only the entities/cases that passed a selection filter (\"survived\") while overlooking those that dropped out or went unrecorded",
      "Using median instead of mean",
      "Splitting data chronologically"
    ],
    "correctAnswer": 1,
    "explanation": "Classic survivorship bias occurs when failing cases are missing from the dataset (e.g., evaluating police response speed solely on resolved calls while excluding dropped/unanswered calls).",
    "subject": "Data Sciences"
  },
  {
    "id": 974,
    "question": "In Data Visualization, which chart type is best suited for showing the distribution (shape, modality, skewness, and density) of a single continuous numerical variable?",
    "options": [
      "Histogram or Kernel Density Estimate (KDE) Plot",
      "Pie Chart",
      "Radar Chart",
      "Stacked Area Chart"
    ],
    "correctAnswer": 0,
    "explanation": "Histograms bin continuous values into intervals and KDE plots estimate smooth probability density curves, revealing skew and multimodality clearly.",
    "subject": "Data Sciences"
  },
  {
    "id": 975,
    "question": "What does ETL Data Profiling accomplish before building analytical pipelines?",
    "options": [
      "Buying cloud servers",
      "Inspecting source datasets systematically to discover column data types, null rates, cardinality, value distributions, anomalies, and referential integrity issues",
      "Training deep neural networks",
      "Printing charts onto paper"
    ],
    "correctAnswer": 1,
    "explanation": "Data profiling diagnoses data quality and schema realities upfront before designing transformation rules.",
    "subject": "Data Sciences"
  },
  {
    "id": 976,
    "question": "In Linear Regression, what is Ridge Regression (L_2) specifically effective at stabilizing?",
    "options": [
      "Missing categorical labels",
      "Coefficient estimates in the presence of multicollinearity among correlated predictors by adding \\lambda I to X^T X, making the matrix well-conditioned and invertible",
      "Non-linear image pixels",
      "Binary classification targets"
    ],
    "correctAnswer": 1,
    "explanation": "Originally invented to handle ill-conditioned/collinear design matrices, Ridge regression shrinks correlated coefficients smoothly and reduces variance.",
    "subject": "Data Sciences"
  },
  {
    "id": 977,
    "question": "What is Monte Carlo Simulation in quantitative risk and operational modeling (such as simulating Safe City patrol dispatch coverage)?",
    "options": [
      "Sorting records alphabetically",
      "Estimating complex probabilistic outcomes by running thousands of repeated random samples from input probability distributions and analyzing the resulting distribution of outcomes",
      "Compressing SQL backups",
      "Drawing static flowcharts"
    ],
    "correctAnswer": 1,
    "explanation": "Monte Carlo methods approximate intractable integrals and system uncertainty distributions via repeated stochastic sampling.",
    "subject": "Data Sciences"
  },
  {
    "id": 978,
    "question": "In SQL analytics, what does the NTILE(4) window function do when ordered by response time?",
    "options": [
      "Deletes the bottom 4 rows",
      "Divides the ordered result set into 4 roughly equal-sized buckets (quartiles 1, 2, 3, 4)",
      "Multiplies every value by 4",
      "Returns only the top 4 rows"
    ],
    "correctAnswer": 1,
    "explanation": "NTILE(n) partitions ordered rows into n ranked percentile buckets (e.g., NTILE(4) for quartiles, NTILE(10) for deciles).",
    "subject": "Data Sciences"
  },
  {
    "id": 979,
    "question": "What is Data Lineage in enterprise data governance?",
    "options": [
      "The age of the database administrator",
      "End-to-end tracking of data's origin, movement, transformations, and dependencies from raw ingestion sources through downstream reports and ML models",
      "Deleting old audit logs",
      "Compressing tables into ZIP archives"
    ],
    "correctAnswer": 1,
    "explanation": "Data lineage provides auditability, root-cause error tracing, and impact analysis across complex data pipelines.",
    "subject": "Data Sciences"
  },
  {
    "id": 980,
    "question": "Which statistical measure quantifies the linear covariance between two variables normalized by the product of their standard deviations, bounding the value strictly between -1 and +1?",
    "options": [
      "Euclidean Distance",
      "Pearson Correlation Coefficient (r)",
      "Chi-Square Statistic",
      "Mean Squared Error"
    ],
    "correctAnswer": 1,
    "explanation": "r = \\frac{Cov(X, Y)}{\\sigma_X \\sigma_Y} \\in [-1, +1] provides a scale-invariant measure of linear correlation.",
    "subject": "Data Sciences"
  },
  {
    "id": 981,
    "question": "Who served as the first Governor-General of Pakistan from August 15, 1947, until his passing on September 11, 1948?",
    "options": [
      "Khawaja Nazimuddin",
      "Quaid-e-Azam Muhammad Ali Jinnah",
      "Ghulam Muhammad",
      "Iskander Mirza"
    ],
    "correctAnswer": 1,
    "explanation": "Quaid-e-Azam Muhammad Ali Jinnah took oath as Pakistan's first Governor-General on August 15, 1947.",
    "subject": "General Knowledge"
  },
  {
    "id": 982,
    "question": "Which historic mosque in Lahore, built by Mughal Emperor Aurangzeb Alamgir in 1673, stands directly opposite Lahore Fort?",
    "options": [
      "Wazir Khan Mosque",
      "Badshahi Mosque",
      "Faisal Mosque",
      "Shah Jahan Mosque"
    ],
    "correctAnswer": 1,
    "explanation": "Badshahi Mosque in Lahore was commissioned by Aurangzeb in 1671 and completed in 1673.",
    "subject": "General Knowledge"
  },
  {
    "id": 983,
    "question": "Which mountain peak in Pakistan is famously nicknamed the \"Killer Mountain\" due to its extreme climbing difficulty and sits at the western anchor of the Himalayas in Diamer District, Gilgit-Baltistan?",
    "options": [
      "K2",
      "Nanga Parbat (8,126 m)",
      "Rakaposhi",
      "Tirich Mir"
    ],
    "correctAnswer": 1,
    "explanation": "Nanga Parbat (8,126 m) is the ninth-highest mountain in the world and the westernmost eight-thousander of the Himalayas.",
    "subject": "General Knowledge"
  },
  {
    "id": 984,
    "question": "Which national highway in Pakistan—the longest national highway in the country at approximately 1,819 km—connects Karachi with Torkham via Lahore, Rawalpindi, and Peshawar?",
    "options": [
      "M-2 Motorway",
      "N-5 National Highway (Grand Trunk Road / Karachi–Torkham Highway)",
      "N-35 (Karakoram Highway)",
      "M-5 Motorway"
    ],
    "correctAnswer": 1,
    "explanation": "The N-5 stretches 1,819 km across Sindh, Punjab, and Khyber Pakhtunkhwa from Karachi to Torkham.",
    "subject": "General Knowledge"
  },
  {
    "id": 985,
    "question": "In Pakistan's parliamentary system, which article of the 1973 Constitution grants the Supreme Court of Pakistan Original Jurisdiction in inter-governmental disputes and enforcement of Fundamental Rights of public importance?",
    "options": [
      "Article 184",
      "Article 199",
      "Article 25",
      "Article 6"
    ],
    "correctAnswer": 0,
    "explanation": "Article 184 confers original jurisdiction on the Supreme Court (Article 184(1) for federal/provincial disputes; Article 184(3) for fundamental rights enforcement), whereas Article 199 governs High Court writ jurisdiction.",
    "subject": "General Knowledge"
  },
  {
    "id": 986,
    "question": "Which pass in Balochistan connects Quetta with Sibi and the Indus plains, serving as a vital strategic rail and road corridor?",
    "options": [
      "Khyber Pass",
      "Bolan Pass",
      "Khunjerab Pass",
      "Babusar Pass"
    ],
    "correctAnswer": 1,
    "explanation": "The Bolan Pass cuts through the Toba Kakar Range in Balochistan, linking Sibi with Quetta.",
    "subject": "General Knowledge"
  },
  {
    "id": 987,
    "question": "What is the primary mandate of the Punjab Safe Cities Authority's Intelligent Traffic Management System (ITMS) and E-Challan infrastructure?",
    "options": [
      "Collecting provincial agricultural land revenue",
      "Automated detection of traffic violations (red-light running, overspeeding, lane violations, helmet non-compliance) using ANPR and radar cameras to improve road safety and discipline",
      "Issuing international driver permits",
      "Operating intercity railway trains"
    ],
    "correctAnswer": 1,
    "explanation": "PSCA's ITMS uses automated camera analytics and ANPR linked with Excise & Taxation vehicle registries to issue electronic traffic citations and monitor congestion.",
    "subject": "General Knowledge"
  },
  {
    "id": 988,
    "question": "Which city in Khyber Pakhtunkhwa is famous for the historic Qissa Khwani Bazaar and sits near the eastern entrance of the Khyber Pass?",
    "options": [
      "Abbottabad",
      "Peshawar",
      "Mardan",
      "Swat"
    ],
    "correctAnswer": 1,
    "explanation": "Peshawar, the provincial capital of Khyber Pakhtunkhwa, is home to the historic Qissa Khwani Bazaar.",
    "subject": "General Knowledge"
  },
  {
    "id": 989,
    "question": "Which glacier in the Karakoram Range of Gilgit-Baltistan is the longest glacier in Pakistan (approx. 76 km) and the second-longest glacier in the world's non-polar regions?",
    "options": [
      "Baltoro Glacier",
      "Siachen Glacier",
      "Biafo Glacier",
      "Batura Glacier"
    ],
    "correctAnswer": 1,
    "explanation": "Siachen Glacier (76 km) is the longest glacier in the Karakoram (second-longest non-polar glacier globally after Tajikistan's Fedchenko Glacier).",
    "subject": "General Knowledge"
  },
  {
    "id": 990,
    "question": "Who was the first woman Prime Minister of Pakistan and the first woman elected to lead a Muslim-majority nation?",
    "options": [
      "Fatima Jinnah",
      "Benazir Bhutto",
      "Begum Ra'ana Liaquat Ali Khan",
      "Hina Rabbani Khar"
    ],
    "correctAnswer": 1,
    "explanation": "Benazir Bhutto took oath as Prime Minister of Pakistan in December 1988.",
    "subject": "General Knowledge"
  },
  {
    "id": 991,
    "question": "Which Pakistani national bank serves as the central bank of Pakistan, formulating monetary policy, regulating commercial banks, and managing foreign exchange reserves?",
    "options": [
      "National Bank of Pakistan (NBP)",
      "State Bank of Pakistan (SBP)",
      "Habib Bank Limited (HBL)",
      "Allied Bank Limited (ABL)"
    ],
    "correctAnswer": 1,
    "explanation": "Inaugurated by Quaid-e-Azam on July 1, 1948, the State Bank of Pakistan is the country's central bank.",
    "subject": "General Knowledge"
  },
  {
    "id": 992,
    "question": "Which international organization, headquartered in Geneva, Switzerland, administers global trade rules and resolves trade disputes among member states?",
    "options": [
      "IMF",
      "World Trade Organization (WTO)",
      "World Bank",
      "OECD"
    ],
    "correctAnswer": 1,
    "explanation": "Established in 1995 (succeeding GATT), the WTO is headquartered in Geneva, Switzerland.",
    "subject": "General Knowledge"
  },
  {
    "id": 993,
    "question": "In Pakistan's constitutional history, which President promulgated the 1962 Constitution, introducing a presidential form of government and the Basic Democracies system?",
    "options": [
      "Iskander Mirza",
      "Field Marshal Muhammad Ayub Khan",
      "General Yahya Khan",
      "Zulfikar Ali Bhutto"
    ],
    "correctAnswer": 1,
    "explanation": "Ayub Khan enacted the 1962 Constitution on June 8, 1962.",
    "subject": "General Knowledge"
  },
  {
    "id": 994,
    "question": "Which barrage on the Indus River is located near Mianwali in Punjab and links the Indus with the Jhelum River via the Chashma-Jhelum Link Canal?",
    "options": [
      "Sukkur Barrage",
      "Chashma Barrage",
      "Kotri Barrage",
      "Guddu Barrage"
    ],
    "correctAnswer": 1,
    "explanation": "Chashma Barrage in Mianwali District regulates Indus water flows and feeds the Thal and Chashma-Jhelum link canals.",
    "subject": "General Knowledge"
  },
  {
    "id": 995,
    "question": "Which regional organization of eight South Asian nations (Afghanistan, Bangladesh, Bhutan, India, Maldives, Nepal, Pakistan, Sri Lanka) has its Secretariat in Kathmandu, Nepal?",
    "options": [
      "ASEAN",
      "SAARC (South Asian Association for Regional Cooperation)",
      "ECO (Economic Cooperation Organization)",
      "GCC"
    ],
    "correctAnswer": 1,
    "explanation": "Founded in December 1985 in Dhaka, SAARC maintains its permanent Secretariat in Kathmandu, Nepal.",
    "subject": "General Knowledge"
  },
  {
    "id": 996,
    "question": "What is the name of the famous fort built by Sher Shah Suri near Jhelum in Punjab, inscribed as a UNESCO World Heritage Site?",
    "options": [
      "Attock Fort",
      "Rohtas Fort (Qila Rohtas)",
      "Bala Hisar Fort",
      "Kot Diji Fort"
    ],
    "correctAnswer": 1,
    "explanation": "Built in the 1540s by Sher Shah Suri near Dina, Jhelum, Rohtas Fort is a UNESCO World Heritage Site.",
    "subject": "General Knowledge"
  },
  {
    "id": 997,
    "question": "Which Pakistani technology initiative launched by the State Bank of Pakistan provides instant, low-cost, interoperable digital retail payments across banks and mobile wallets using CNIC or mobile numbers?",
    "options": [
      "SWIFT",
      "Raast",
      "SEPA",
      "FedNow"
    ],
    "correctAnswer": 1,
    "explanation": "Raast is Pakistan's first instant peer-to-peer and merchant digital payment system operated by the State Bank of Pakistan.",
    "subject": "General Knowledge"
  },
  {
    "id": 998,
    "question": "Which strait separates Asia from North America at their closest point (between Russia and Alaska) and connects the Arctic Ocean with the Bering Sea?",
    "options": [
      "Strait of Malacca",
      "Bering Strait",
      "Strait of Gibraltar",
      "Sunda Strait"
    ],
    "correctAnswer": 1,
    "explanation": "The Bering Strait separates Russia and Alaska by roughly 82 km at its narrowest point.",
    "subject": "General Knowledge"
  },
  {
    "id": 999,
    "question": "In which city of Punjab is the Pakistan Military Academy (PMA) NOT located—where IS the Pakistan Military Academy located?",
    "options": [
      "Rawalpindi",
      "Kakul, Abbottabad (Khyber Pakhtunkhwa)",
      "Sargodha",
      "Risalpur"
    ],
    "correctAnswer": 1,
    "explanation": "The Pakistan Military Academy (PMA) is located at Kakul, Abbottabad in Khyber Pakhtunkhwa.",
    "subject": "General Knowledge"
  },
  {
    "id": 1000,
    "question": "Which international treaty or convention governs civil aviation safety, airspace sovereignty, and international air navigation standards via ICAO?",
    "options": [
      "Warsaw Pact",
      "Chicago Convention (Convention on International Civil Aviation, 1944)",
      "Kyoto Protocol",
      "Vienna Convention"
    ],
    "correctAnswer": 1,
    "explanation": "Signed in 1944, the Chicago Convention established the International Civil Aviation Organization (ICAO, headquartered in Montreal).",
    "subject": "General Knowledge"
  },
  {
    "id": 1001,
    "question": "Which device connects a local area network (LAN) to the internet and forwards data packets between different IP networks?",
    "options": [
      "Router",
      "Repeater",
      "Patch Panel",
      "Media Converter"
    ],
    "correctAnswer": 0,
    "explanation": "A router operates at Layer 3 (Network Layer) to route packets across distinct IP networks and connect LANs to WANs/internet.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1002,
    "question": "What does the acronym SIM stand for in mobile telecommunications?",
    "options": [
      "System Interface Module",
      "Signal Internet Modem",
      "Standard International Memory",
      "Subscriber Identity Module"
    ],
    "correctAnswer": 3,
    "explanation": "A SIM (Subscriber Identity Module) card securely stores the IMSI and cryptographic keys used to authenticate a mobile subscriber on a cellular network.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1003,
    "question": "How many bits are in a standard IPv4 address?",
    "options": [
      "16 bits",
      "64 bits",
      "32 bits",
      "128 bits"
    ],
    "correctAnswer": 2,
    "explanation": "An IPv4 address is 32 bits long (4 octets), whereas IPv6 is 128 bits long.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1004,
    "question": "Which standard connector is terminated at the ends of Cat5e and Cat6 Ethernet network cables?",
    "options": [
      "RJ-11",
      "BNC",
      "RJ-45",
      "SMA"
    ],
    "correctAnswer": 2,
    "explanation": "RJ-45 (8P8C) is the standard modular connector for twisted-pair Ethernet cables, while RJ-11 is used for analog telephone lines.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1005,
    "question": "Which protocol automatically resolves a human-readable domain name (like www.psca.gop.pk) into its corresponding IP address?",
    "options": [
      "DNS",
      "FTP",
      "SMTP",
      "POP3"
    ],
    "correctAnswer": 0,
    "explanation": "The Domain Name System (DNS) translates domain names into numerical IP addresses.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1006,
    "question": "What is the default port number used by standard HTTP web traffic?",
    "options": [
      "21",
      "25",
      "443",
      "80"
    ],
    "correctAnswer": 3,
    "explanation": "Unencrypted HTTP uses TCP port 80, whereas encrypted HTTPS uses TCP port 443.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1007,
    "question": "Which wireless technology allows two smartphones or devices to exchange data over very short distances (typically under 10 meters) using 2.4 GHz radio waves?",
    "options": [
      "VSAT",
      "Bluetooth",
      "Fiber Optics",
      "Microwave Trunk"
    ],
    "correctAnswer": 1,
    "explanation": "Bluetooth (IEEE 802.15.1) provides short-range wireless personal area networking (WPAN).",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1008,
    "question": "In fiber-optic communication, information is transmitted through glass or plastic fibers in the form of:",
    "options": [
      "Acoustic sound waves",
      "Pulses of light",
      "Magnetic flux lines",
      "Direct current voltage spikes"
    ],
    "correctAnswer": 1,
    "explanation": "Fiber-optic cables transmit high-speed digital data as modulated pulses of light (LED or laser).",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1009,
    "question": "Which SQL command is used to retrieve or read data from a database table?",
    "options": [
      "SELECT",
      "DELETE",
      "DROP",
      "TRUNCATE"
    ],
    "correctAnswer": 0,
    "explanation": "SELECT queries and retrieves records from one or more database tables.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1010,
    "question": "In a relational database table, a horizontal row representing a single complete record is formally called a:",
    "options": [
      "Column",
      "Attribute",
      "Tuple",
      "Schema"
    ],
    "correctAnswer": 2,
    "explanation": "In relational terminology, rows are tuples, columns are attributes, and tables are relations.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1011,
    "question": "Which SQL clause is used to filter rows returned by a SELECT query based on a specified condition?",
    "options": [
      "ORDER BY",
      "GROUP BY",
      "WHERE",
      "DISTINCT"
    ],
    "correctAnswer": 2,
    "explanation": "The WHERE clause filters individual rows before grouping or sorting occurs.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1012,
    "question": "What does SQL stand for?",
    "options": [
      "Simple Queue Language",
      "System Query Logic",
      "Sequential Query List",
      "Structured Query Language"
    ],
    "correctAnswer": 3,
    "explanation": "SQL stands for Structured Query Language, the standard language for relational databases.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1013,
    "question": "Which data structure works on the First-In, First-Out (FIFO) principle, just like callers waiting in a helpline queue?",
    "options": [
      "Queue",
      "Stack",
      "Binary Tree",
      "Hash Set"
    ],
    "correctAnswer": 0,
    "explanation": "A Queue processes items in First-In, First-Out (FIFO) order.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1014,
    "question": "Which data structure stores elements in contiguous memory locations and allows direct access to any element using its integer index?",
    "options": [
      "Linked List",
      "Array",
      "Graph",
      "Trie"
    ],
    "correctAnswer": 1,
    "explanation": "Arrays occupy contiguous memory blocks, enabling O(1) direct index access (arr[i]).",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1015,
    "question": "In Object-Oriented Programming (OOP), creating a new class from an existing parent class so it reuses attributes and methods is known as:",
    "options": [
      "Inheritance",
      "Encapsulation",
      "Abstraction",
      "Compilation"
    ],
    "correctAnswer": 0,
    "explanation": "Inheritance allows a subclass (child) to inherit properties and behaviors from a superclass (parent).",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1016,
    "question": "Which software program translates source code written in a high-level language (such as C++ or Java) into machine code all at once before execution?",
    "options": [
      "Debugger",
      "Text Editor",
      "Assembler",
      "Compiler"
    ],
    "correctAnswer": 3,
    "explanation": "A compiler translates an entire high-level program into executable machine code prior to execution, whereas an interpreter executes line by line.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1017,
    "question": "Which layer of the OSI model is responsible for physical transmission of raw binary bits (0s and 1s) over cables, radio waves, or fiber?",
    "options": [
      "Session Layer",
      "Transport Layer",
      "Physical Layer",
      "Presentation Layer"
    ],
    "correctAnswer": 2,
    "explanation": "Layer 1 (Physical Layer) defines electrical, optical, and radio signaling standards for transmitting raw bits.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1018,
    "question": "Which network topology connects every computer directly to a single central switch or hub?",
    "options": [
      "Star Topology",
      "Ring Topology",
      "Bus Topology",
      "Mesh Topology"
    ],
    "correctAnswer": 0,
    "explanation": "In a Star topology, all end devices connect individually to a central switch/hub.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1019,
    "question": "What is a MAC Address?",
    "options": [
      "A temporary website password",
      "A satellite GPS coordinate",
      "A unique 48-bit physical hardware address burned into a Network Interface Card (NIC)",
      "An Apple Macintosh software license"
    ],
    "correctAnswer": 2,
    "explanation": "A Media Access Control (MAC) address is a unique 48-bit (6-byte) hexadecimal identifier assigned to a network interface card.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1020,
    "question": "Which command-line utility is commonly used to test basic network reachability and measure round-trip time to a remote IP address?",
    "options": [
      "ping",
      "mkdir",
      "format",
      "chkdsk"
    ],
    "correctAnswer": 0,
    "explanation": "ping sends ICMP Echo Request packets and measures ICMP Echo Reply round-trip latency.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1021,
    "question": "What does VPN stand for in network security?",
    "options": [
      "Verified Packet Node",
      "Virtual Public Network",
      "Visual Protocol Navigation",
      "Virtual Private Network"
    ],
    "correctAnswer": 3,
    "explanation": "A Virtual Private Network (VPN) creates an encrypted tunnel over a public network to protect data confidentiality and integrity.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1022,
    "question": "Which type of security software monitors incoming and outgoing network traffic and blocks unauthorized access based on security rules?",
    "options": [
      "Compiler",
      "Defragmenter",
      "Spreadsheet",
      "Firewall"
    ],
    "correctAnswer": 3,
    "explanation": "A firewall enforces network access control policies between trusted internal networks and untrusted external networks.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1023,
    "question": "In cybersecurity, Phishing typically involves:",
    "options": [
      "Upgrading server RAM modules",
      "Deceptive emails or messages pretending to be trustworthy organizations to trick users into revealing passwords or sensitive details",
      "Scanning hard drives for bad sectors",
      "Compressing large video files"
    ],
    "correctAnswer": 1,
    "explanation": "Phishing uses social engineering lures to steal login credentials, OTPs, or financial information.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1024,
    "question": "Which operating system kernel is open-source and widely powers enterprise servers, cloud platforms, and Android smartphones?",
    "options": [
      "Linux",
      "MS-DOS",
      "macOS Classic",
      "Windows 95"
    ],
    "correctAnswer": 0,
    "explanation": "Linux is an open-source Unix-like kernel created by Linus Torvalds in 1991.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1025,
    "question": "In an Operating System, what is a Process?",
    "options": [
      "A physical USB cable",
      "A broken keyboard key",
      "A program currently in execution along with its allocated memory and resources",
      "A hard disk partition label"
    ],
    "correctAnswer": 2,
    "explanation": "A program is passive code on disk; when loaded into memory and executed by the CPU, it becomes an active process.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1026,
    "question": "Which memory management technique allows an operating system to use secondary disk space as an extension of physical RAM?",
    "options": [
      "Virtual Memory",
      "Cache Memory",
      "Flash ROM",
      "Register File"
    ],
    "correctAnswer": 0,
    "explanation": "Virtual memory extends apparent RAM capacity by paging inactive memory pages to disk storage.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1027,
    "question": "Which telecommunications term refers to unwanted electrical or electromagnetic energy that degrades the quality of a transmitted signal?",
    "options": [
      "Bandwidth",
      "Modulation",
      "Amplification",
      "Noise"
    ],
    "correctAnswer": 3,
    "explanation": "Noise consists of random or unwanted disturbances that interfere with and corrupt communication signals.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1028,
    "question": "In radio communication, AM and FM stand for:",
    "options": [
      "Amplitude Modulation and Frequency Modulation",
      "Analog Mode and Fast Mode",
      "Automatic Memory and File Management",
      "Antenna Meter and Frequency Meter"
    ],
    "correctAnswer": 0,
    "explanation": "AM varies carrier amplitude with the message signal; FM varies carrier frequency.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1029,
    "question": "What is the standard emergency police helpline number integrated into Punjab Safe Cities Authority (PSCA) dispatch centers?",
    "options": [
      "1122",
      "15",
      "115",
      "130"
    ],
    "correctAnswer": 1,
    "explanation": "15 is the dedicated emergency police helpline across Punjab handled by PSCA Police Communication Officers (1122 is Rescue emergency; 130 is Motorway Police).",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1030,
    "question": "What does CCTV stand for?",
    "options": [
      "Central Computer Television",
      "Cellular Cable Transmission Video",
      "Closed-Circuit Television",
      "Cloud Camera Telemetry Vehicle"
    ],
    "correctAnswer": 2,
    "explanation": "Closed-Circuit Television (CCTV) transmits video surveillance feeds over dedicated private networks to monitoring rooms.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1031,
    "question": "In database design, which key uniquely identifies each record in a table and cannot contain NULL or duplicate values?",
    "options": [
      "Foreign Key",
      "Secondary Key",
      "Alternate Key",
      "Primary Key"
    ],
    "correctAnswer": 3,
    "explanation": "A Primary Key enforces entity integrity by uniquely identifying every tuple without duplicates or NULLs.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1032,
    "question": "Which SQL keyword is used to sort the query result set in ascending or descending order?",
    "options": [
      "ORDER BY",
      "SORT WITH",
      "ARRANGE BY",
      "ALIGN BY"
    ],
    "correctAnswer": 0,
    "explanation": "ORDER BY column_name ASC|DESC sorts query output rows.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1033,
    "question": "Which Boolean logic gate outputs 1 (TRUE) only when all of its inputs are 1?",
    "options": [
      "OR Gate",
      "XOR Gate",
      "AND Gate",
      "NOR Gate"
    ],
    "correctAnswer": 2,
    "explanation": "An AND gate outputs 1 if and only if every input is 1.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1034,
    "question": "Which logic gate acts as an Inverter, outputting 0 when the input is 1 and 1 when the input is 0?",
    "options": [
      "OR Gate",
      "NOT Gate",
      "AND Gate",
      "XNOR Gate"
    ],
    "correctAnswer": 1,
    "explanation": "A NOT gate complements (inverts) its single binary input.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1035,
    "question": "How many bits make up 1 Byte?",
    "options": [
      "4 bits",
      "16 bits",
      "32 bits",
      "8 bits"
    ],
    "correctAnswer": 3,
    "explanation": "1 Byte = 8 bits (4 bits = 1 Nibble).",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1036,
    "question": "In HTML, which tag is used to create a clickable hyperlink to another webpage?",
    "options": [
      "<a>",
      "<p>",
      "<h1>",
      "<img>"
    ],
    "correctAnswer": 0,
    "explanation": "The anchor tag <a href=\"...\"> defines hyperlinks in HTML.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1037,
    "question": "Which language is primarily used to style the visual layout, colors, and fonts of web pages?",
    "options": [
      "SQL",
      "C++",
      "CSS",
      "Assembly"
    ],
    "correctAnswer": 2,
    "explanation": "Cascading Style Sheets (CSS) control the presentation and styling of HTML documents.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1038,
    "question": "In Software Engineering, what does SDLC stand for?",
    "options": [
      "System Data Link Control",
      "Software Development Life Cycle",
      "Secure Digital Logic Circuit",
      "Standard Database Language Code"
    ],
    "correctAnswer": 1,
    "explanation": "SDLC (Software Development Life Cycle) encompasses planning, analysis, design, implementation, testing, deployment, and maintenance.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1039,
    "question": "Which software testing level verifies individual functions, methods, or modules in isolation?",
    "options": [
      "System Testing",
      "Acceptance Testing",
      "Alpha Testing",
      "Unit Testing"
    ],
    "correctAnswer": 3,
    "explanation": "Unit testing validates individual code units/functions in isolation before integration.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1040,
    "question": "Which popular version control system allows developers to track source code changes and collaborate using repositories, branches, and commits?",
    "options": [
      "Git",
      "WinRAR",
      "VLC",
      "Notepad"
    ],
    "correctAnswer": 0,
    "explanation": "Git is the industry-standard distributed version control system.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1041,
    "question": "What does Wi-Fi stand for or refer to in wireless networking?",
    "options": [
      "Wireless LAN technology based on the IEEE 802.11 family of standards",
      "Wired Fiber Internet",
      "Wide Frequency Induction",
      "Windows File Interface"
    ],
    "correctAnswer": 0,
    "explanation": "Wi-Fi certifies wireless local area network (WLAN) devices built on IEEE 802.11 standards.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1042,
    "question": "Which cellular generation first introduced mobile digital voice, SMS text messaging, and SIM cards (GSM)?",
    "options": [
      "1G",
      "2G",
      "4G",
      "5G"
    ],
    "correctAnswer": 1,
    "explanation": "2G (GSM) transitioned mobile networks from analog (1G) to digital voice, SMS, and SIM authentication.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1043,
    "question": "In satellite communications, GPS stands for:",
    "options": [
      "General Packet Service",
      "Geo-Private Satellite",
      "Global Positioning System",
      "Ground Patrol Signal"
    ],
    "correctAnswer": 2,
    "explanation": "The Global Positioning System (GPS) provides satellite-based geolocation and precise timing worldwide.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1044,
    "question": "What is the base (radix) of the Binary number system?",
    "options": [
      "8",
      "10",
      "16",
      "2"
    ],
    "correctAnswer": 3,
    "explanation": "Binary is a base-2 number system using only the digits 0 and 1.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1045,
    "question": "What is the base (radix) of the Hexadecimal number system?",
    "options": [
      "16",
      "8",
      "2",
      "12"
    ],
    "correctAnswer": 0,
    "explanation": "Hexadecimal is base-16, using digits 0–9 and letters A–F.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1046,
    "question": "Which protocol is used to securely transfer files over an encrypted SSH connection?",
    "options": [
      "TFTP",
      "SFTP",
      "HTTP",
      "Telnet"
    ],
    "correctAnswer": 1,
    "explanation": "SFTP (SSH File Transfer Protocol) encrypts both commands and file transfers over SSH (port 22).",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1047,
    "question": "Which device operates at Layer 2 (Data Link Layer) and forwards Ethernet frames within a LAN using MAC addresses?",
    "options": [
      "Switch",
      "Modem",
      "Repeater",
      "Multiplexer"
    ],
    "correctAnswer": 0,
    "explanation": "An Ethernet switch builds a MAC address table to forward frames selectively to the destination port.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1048,
    "question": "What does DHCP automatically assign to client devices joining a network?",
    "options": [
      "Physical MAC addresses",
      "CPU clock speeds",
      "Dynamic IP addresses, subnet masks, and default gateways",
      "Monitor screen resolutions"
    ],
    "correctAnswer": 2,
    "explanation": "Dynamic Host Configuration Protocol (DHCP) automates IP configuration for hosts on a network.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1049,
    "question": "Which SQL aggregate function returns the total number of rows matching a query?",
    "options": [
      "SUM()",
      "AVG()",
      "MAX()",
      "COUNT()"
    ],
    "correctAnswer": 3,
    "explanation": "COUNT(*) counts matching rows in a result set.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1050,
    "question": "In Database transactions, what does the A in ACID properties stand for?",
    "options": [
      "Atomicity",
      "Availability",
      "Authentication",
      "Authorization"
    ],
    "correctAnswer": 0,
    "explanation": "ACID stands for Atomicity, Consistency, Isolation, and Durability.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1051,
    "question": "Which type of malicious software locks or encrypts a victim's files and demands payment to restore access?",
    "options": [
      "Adware",
      "Ransomware",
      "Cookie",
      "Firmware"
    ],
    "correctAnswer": 1,
    "explanation": "Ransomware encrypts user/enterprise data and extorts ransom for the decryption key.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1052,
    "question": "What is Two-Factor Authentication (2FA)?",
    "options": [
      "Typing the same password twice",
      "Using two different browsers",
      "Verifying identity using two independent factors, such as a password plus a one-time mobile SMS/app code",
      "Having two administrators approve every email"
    ],
    "correctAnswer": 2,
    "explanation": "2FA strengthens login security by combining \"something you know\" (password) with \"something you have\" (OTP/token) or \"something you are\" (biometric).",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1053,
    "question": "In Python programming, which symbol is used to write a single-line comment?",
    "options": [
      "//",
      "/*",
      "--",
      "#"
    ],
    "correctAnswer": 3,
    "explanation": "Python uses the hash symbol # for single-line comments.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1054,
    "question": "Which searching algorithm requires the input list to be sorted beforehand and repeatedly divides the search interval in half?",
    "options": [
      "Binary Search",
      "Linear Search",
      "Breadth-First Search",
      "Random Search"
    ],
    "correctAnswer": 0,
    "explanation": "Binary Search runs in O(\\log n) time on sorted arrays by halving the search space each step.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1055,
    "question": "What is the time complexity of Linear Search in the worst case for an array of n elements?",
    "options": [
      "O(1)",
      "O(n)",
      "O(\\log n)",
      "O(n^2)"
    ],
    "correctAnswer": 1,
    "explanation": "Linear search checks each element sequentially up to n elements in the worst case (O(n)).",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1056,
    "question": "In telecommunications, Duplex communication where both parties can transmit and receive simultaneously (like a telephone call) is called:",
    "options": [
      "Simplex",
      "Half-Duplex",
      "Full-Duplex",
      "Broadcast"
    ],
    "correctAnswer": 2,
    "explanation": "Full-duplex enables simultaneous two-way transmission, whereas half-duplex (walkie-talkie) alternates directions.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1057,
    "question": "Walkie-talkie two-way police radios operating in Push-to-Talk (PTT) mode use which transmission mode?",
    "options": [
      "Full-Duplex",
      "Simplex",
      "Multiplex",
      "Half-Duplex"
    ],
    "correctAnswer": 3,
    "explanation": "Half-duplex allows two-way communication, but only one party can transmit at a time.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1058,
    "question": "What does VoIP stand for?",
    "options": [
      "Voice over Internet Protocol",
      "Video over Internal Port",
      "Virtual Optical Interface Path",
      "Voice of International Police"
    ],
    "correctAnswer": 0,
    "explanation": "VoIP transmits real-time voice calls over IP data networks instead of legacy analog PSTN lines.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1059,
    "question": "Which cloud computing service model provides virtualized computing infrastructure such as virtual machines, storage, and networks over the internet (e.g., AWS EC2)?",
    "options": [
      "SaaS (Software as a Service)",
      "IaaS (Infrastructure as a Service)",
      "DaaS (Desktop as a Service)",
      "FaaS (Function as a Service)"
    ],
    "correctAnswer": 1,
    "explanation": "IaaS delivers virtual servers, storage, and networking resources on demand.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1060,
    "question": "Gmail, Microsoft 365 Web, and Salesforce are examples of which cloud service model?",
    "options": [
      "IaaS",
      "PaaS",
      "SaaS (Software as a Service)",
      "Bare Metal"
    ],
    "correctAnswer": 2,
    "explanation": "SaaS delivers ready-to-use software applications directly to end users over the web.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1061,
    "question": "In Linux/Unix systems, which command is used to list the files and directories inside the current working directory?",
    "options": [
      "pwd",
      "cd",
      "rm",
      "ls"
    ],
    "correctAnswer": 3,
    "explanation": "ls lists directory contents (pwd prints working directory; cd changes directory).",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1062,
    "question": "Which Linux command prints the full path of the current working directory?",
    "options": [
      "pwd",
      "ls",
      "cp",
      "mv"
    ],
    "correctAnswer": 0,
    "explanation": "pwd stands for \"print working directory.\"",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1063,
    "question": "In Computer Architecture, which small, ultra-fast storage locations sit directly inside the CPU to hold operands and intermediate results during instruction execution?",
    "options": [
      "Hard Disk Sectors",
      "CPU Registers",
      "Optical Discs",
      "USB Flash Chips"
    ],
    "correctAnswer": 1,
    "explanation": "Registers are the fastest memory level inside the CPU core itself.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1064,
    "question": "Which unit inside the CPU performs mathematical calculations (addition, subtraction) and logical comparisons (AND, OR, >, ==)?",
    "options": [
      "Control Unit (CU)",
      "Bus Interface",
      "Arithmetic Logic Unit (ALU)",
      "Clock Generator"
    ],
    "correctAnswer": 2,
    "explanation": "The ALU executes all arithmetic and bitwise/logical operations.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1065,
    "question": "What does IoT stand for in smart city surveillance and sensors?",
    "options": [
      "Internal Optical Terminal",
      "Input Output Transmission",
      "Integrated Online Telemetry",
      "Internet of Things"
    ],
    "correctAnswer": 3,
    "explanation": "Internet of Things (IoT) refers to interconnected physical sensors, cameras, and smart devices communicating over networks.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1066,
    "question": "Which standard web protocol encrypts data exchanged between a web browser and a web server?",
    "options": [
      "HTTPS",
      "HTTP",
      "FTP",
      "Telnet"
    ],
    "correctAnswer": 0,
    "explanation": "HTTPS secures web communications using TLS encryption.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1067,
    "question": "In Relational Databases, what does DDL stand for (commands like CREATE, ALTER, DROP)?",
    "options": [
      "Dynamic Disk Link",
      "Data Definition Language",
      "Direct Data Lookup",
      "Digital Domain Layer"
    ],
    "correctAnswer": 1,
    "explanation": "Data Definition Language (DDL) defines and modifies database schema objects (tables, indexes, views).",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1068,
    "question": "Which SQL command is used to modify existing data values inside rows of a table?",
    "options": [
      "INSERT",
      "CREATE",
      "UPDATE",
      "SELECT"
    ],
    "correctAnswer": 2,
    "explanation": "UPDATE table_name SET column = value WHERE ... modifies existing table records.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1069,
    "question": "In Agile software development, a short, fixed time-boxed iteration (typically 1 to 4 weeks) during which a team completes a set of planned work is called a:",
    "options": [
      "Waterfall",
      "Milestone",
      "Benchmark",
      "Sprint"
    ],
    "correctAnswer": 3,
    "explanation": "In Scrum/Agile, a Sprint is a short, time-boxed development cycle producing a potentially shippable increment.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1070,
    "question": "Which UML diagram depicts the sequence of messages exchanged between objects or system components ordered chronologically from top to bottom?",
    "options": [
      "Sequence Diagram",
      "Class Diagram",
      "Use Case Diagram",
      "Deployment Diagram"
    ],
    "correctAnswer": 0,
    "explanation": "A UML Sequence Diagram illustrates interactions and message ordering over time across lifelines.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1071,
    "question": "In networking, Latency refers to:",
    "options": [
      "The maximum data capacity of a fiber cable",
      "The time delay taken for a data packet to travel from source to destination",
      "The number of computers in an office",
      "The physical length of a server rack"
    ],
    "correctAnswer": 1,
    "explanation": "Latency measures packet transmission/propagation delay, typically in milliseconds (ms).",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1072,
    "question": "Which IPv4 address class (192.168.0.0 – 192.168.255.255) is most commonly used for home and small office private local networks?",
    "options": [
      "Class A",
      "Class B",
      "Class C",
      "Class D"
    ],
    "correctAnswer": 2,
    "explanation": "192.168.0.0/16 belongs to the Class C private IPv4 address space (RFC 1918).",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1073,
    "question": "Which protocol is used by network administrators to monitor and manage network devices such as routers, switches, and servers?",
    "options": [
      "SMTP",
      "HTTP",
      "POP3",
      "SNMP (Simple Network Management Protocol)"
    ],
    "correctAnswer": 3,
    "explanation": "SNMP collects device health metrics, interface counters, and alert traps across enterprise networks.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1074,
    "question": "What is Open-Source Software?",
    "options": [
      "Software whose source code is publicly accessible to inspect, modify, and distribute under an open license",
      "Software that can only run without an internet connection",
      "Software sold exclusively on DVD discs",
      "Software without any graphical interface"
    ],
    "correctAnswer": 0,
    "explanation": "Open-source software makes its source code freely available under licenses like MIT, GPL, or Apache 2.0.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1075,
    "question": "In a binary tree, a node that has no children (both left and right child pointers are null) is called a:",
    "options": [
      "Root Node",
      "Leaf Node",
      "Parent Node",
      "Sibling Node"
    ],
    "correctAnswer": 1,
    "explanation": "Terminal nodes with zero children are called leaf (or external) nodes.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1076,
    "question": "Which sorting algorithm works by repeatedly stepping through a list, comparing adjacent elements, and swapping them if they are in the wrong order?",
    "options": [
      "Merge Sort",
      "Quick Sort",
      "Bubble Sort",
      "Heap Sort"
    ],
    "correctAnswer": 2,
    "explanation": "Bubble Sort repeatedly compares and swaps adjacent out-of-order elements until the list is sorted.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1077,
    "question": "What does URL stand for?",
    "options": [
      "Universal Radio Link",
      "User Routing Logic",
      "Unified Registry List",
      "Uniform Resource Locator"
    ],
    "correctAnswer": 3,
    "explanation": "A Uniform Resource Locator (URL) specifies the web address and access protocol of a resource on the internet.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1078,
    "question": "Which type of fiber-optic cable has a narrow core (approximately 9\\,\\mum), uses laser light, and is designed for long-distance, high-bandwidth telecommunications?",
    "options": [
      "Single-Mode Fiber (SMF)",
      "Multi-Mode Fiber (MMF)",
      "Coaxial Copper Cable",
      "Shielded Twisted Pair"
    ],
    "correctAnswer": 0,
    "explanation": "Single-Mode Fiber propagates a single light mode with minimal modal dispersion, spanning tens or hundreds of kilometers.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1079,
    "question": "What is Bandwidth Throttling?",
    "options": [
      "Upgrading fiber cables to 100 Gbps",
      "Intentional slowing or limiting of internet bandwidth/speed by an ISP or network administrator",
      "Installing extra Wi-Fi access points",
      "Encrypting DNS queries"
    ],
    "correctAnswer": 1,
    "explanation": "Bandwidth throttling deliberately caps data transfer rates to manage congestion or enforce usage quotas.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1080,
    "question": "In C/C++ and Java, which operator checks whether two values are equal?",
    "options": [
      "=",
      "!=",
      "==",
      ":="
    ],
    "correctAnswer": 2,
    "explanation": "== is the equality comparison operator, whereas = is the assignment operator.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1081,
    "question": "Which cryptographic technique converts readable plaintext into unreadable ciphertext using a secret key to protect confidentiality?",
    "options": [
      "Compression",
      "Indexing",
      "Formatting",
      "Encryption"
    ],
    "correctAnswer": 3,
    "explanation": "Encryption scrambles plaintext into ciphertext so only authorized keyholders can decrypt it.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1082,
    "question": "What is Antivirus / Endpoint Detection Software designed to do?",
    "options": [
      "Detect, quarantine, and remove malicious software from computers and servers",
      "Increase monitor brightness automatically",
      "Defragment SSD drives",
      "Generate SQL schemas"
    ],
    "correctAnswer": 0,
    "explanation": "Antivirus/EDR tools scan files, memory, and behavior to block and remediate malware infections.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1083,
    "question": "Which mobile network technology provides packet-switched data services and is commonly known as 4G?",
    "options": [
      "GSM",
      "LTE (Long-Term Evolution)",
      "CDMA2000 1x",
      "AMPS"
    ],
    "correctAnswer": 1,
    "explanation": "LTE (Long-Term Evolution) is the global 4G mobile broadband standard.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1084,
    "question": "In SQL, which clause is used together with aggregate functions (COUNT, SUM, AVG) to group rows sharing the same column values (such as counting calls per district)?",
    "options": [
      "ORDER BY",
      "WHERE",
      "GROUP BY",
      "LIMIT"
    ],
    "correctAnswer": 2,
    "explanation": "GROUP BY aggregates rows into summary groups based on one or more columns.",
    "subject": "Information Technology & Telecom"
  },
  {
    "id": 1085,
    "question": "In Microsoft Word, which keyboard shortcut is used to Save the current document?",
    "options": [
      "Ctrl + S",
      "Ctrl + P",
      "Ctrl + O",
      "Ctrl + W"
    ],
    "correctAnswer": 0,
    "explanation": "Ctrl + S saves changes to the active document.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 1086,
    "question": "In Microsoft Word, which shortcut Prints the current document?",
    "options": [
      "Ctrl + N",
      "Ctrl + P",
      "Ctrl + R",
      "Ctrl + E"
    ],
    "correctAnswer": 1,
    "explanation": "Ctrl + P opens the Print dialog/preview screen.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 1087,
    "question": "In MS Word, what does Ctrl + Z do?",
    "options": [
      "Redoes the last action",
      "Closes Word immediately",
      "Undoes the most recent action",
      "Zooms out the page"
    ],
    "correctAnswer": 2,
    "explanation": "Ctrl + Z undoes the last edit (Ctrl + Y redoes it).",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 1088,
    "question": "In MS Word, which shortcut selects the entire text of the document at once?",
    "options": [
      "Ctrl + E",
      "Ctrl + T",
      "Ctrl + S",
      "Ctrl + A"
    ],
    "correctAnswer": 3,
    "explanation": "Ctrl + A selects all content in the document.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 1089,
    "question": "Which feature in MS Word checks spelling and grammatical errors throughout a document?",
    "options": [
      "Spelling & Grammar (F7)",
      "Mail Merge",
      "Track Changes",
      "WordArt"
    ],
    "correctAnswer": 0,
    "explanation": "Pressing F7 runs Spelling & Grammar review.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 1090,
    "question": "In MS Word, which alignment option distributes text evenly between both the left and right margins?",
    "options": [
      "Align Left (Ctrl + L)",
      "Justify (Ctrl + J)",
      "Center (Ctrl + E)",
      "Align Right (Ctrl + R)"
    ],
    "correctAnswer": 1,
    "explanation": "Ctrl + J justifies paragraph text flush against both left and right margins.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 1091,
    "question": "What is the default file extension of modern Microsoft Word documents (Word 2007 and later)?",
    "options": [
      ".xlsx",
      ".pptx",
      ".docx",
      ".accdb"
    ],
    "correctAnswer": 2,
    "explanation": "Modern Word documents use the .docx XML-based file format.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 1092,
    "question": "In MS Word, Portrait and Landscape are options under which page setting?",
    "options": [
      "Font Style",
      "Line Spacing",
      "Page Borders",
      "Page Orientation"
    ],
    "correctAnswer": 3,
    "explanation": "Page Orientation controls whether the page is taller than wide (Portrait) or wider than tall (Landscape).",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 1093,
    "question": "In MS Word, text that automatically appears at the top of every printed page (such as a report title or department logo) is called a:",
    "options": [
      "Header",
      "Footer",
      "Footnote",
      "Watermark"
    ],
    "correctAnswer": 0,
    "explanation": "Headers repeat at the top margin of pages; footers repeat at the bottom margin.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 1094,
    "question": "In MS Word, what does Ctrl + B do to selected text?",
    "options": [
      "Underlines the text",
      "Makes the text Bold",
      "Italicizes the text",
      "Changes font color to blue"
    ],
    "correctAnswer": 1,
    "explanation": "Ctrl + B toggles Bold formatting (Ctrl + I for Italic; Ctrl + U for Underline).",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 1095,
    "question": "In Microsoft Excel, every formula must begin with which symbol?",
    "options": [
      "#",
      "@",
      "=",
      "$"
    ],
    "correctAnswer": 2,
    "explanation": "Excel formulas always start with an equals sign (=).",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 1096,
    "question": "In MS Excel, the intersection of a vertical column and a horizontal row is called a:",
    "options": [
      "Sheet",
      "Workbook",
      "Range",
      "Cell"
    ],
    "correctAnswer": 3,
    "explanation": "A single grid box identified by a column letter and row number (e.g., B4) is a cell.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 1097,
    "question": "In MS Excel, which function calculates the arithmetic mean (average) of a range of numbers A1:A10?",
    "options": [
      "=AVERAGE(A1:A10)",
      "=SUM(A1:A10)",
      "=COUNT(A1:A10)",
      "=MAX(A1:A10)"
    ],
    "correctAnswer": 0,
    "explanation": "=AVERAGE(A1:A10) adds the numeric values and divides by their count.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 1098,
    "question": "In MS Excel, which function finds the largest numeric value in a selected range?",
    "options": [
      "=MIN()",
      "=MAX()",
      "=MID()",
      "=LEN()"
    ],
    "correctAnswer": 1,
    "explanation": "=MAX() returns the highest numeric value in a range (=MIN() returns the lowest).",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 1099,
    "question": "What is the default file extension of a modern Microsoft Excel workbook?",
    "options": [
      ".docx",
      ".pptx",
      ".xlsx",
      ".mdb"
    ],
    "correctAnswer": 2,
    "explanation": "Modern Excel workbooks use the .xlsx extension.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 1100,
    "question": "In MS Excel, what error appears when a formula attempts to divide a number by zero (=100/0)?",
    "options": [
      "#NAME?",
      "#REF!",
      "#VALUE!",
      "#DIV/0!"
    ],
    "correctAnswer": 3,
    "explanation": "#DIV/0! indicates division by zero or an empty cell.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 1101,
    "question": "In MS Excel, which feature keeps the top header row visible on screen while you scroll down through thousands of rows?",
    "options": [
      "Freeze Panes",
      "Wrap Text",
      "Merge & Center",
      "Goal Seek"
    ],
    "correctAnswer": 0,
    "explanation": "\"Freeze Panes → Freeze Top Row\" locks header rows in place during vertical scrolling.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 1102,
    "question": "In MS Excel, which symbol makes a cell reference absolute (fixed so it does not shift when copied across cells, e.g., A1)?",
    "options": [
      "%",
      "$",
      "&",
      "*"
    ],
    "correctAnswer": 1,
    "explanation": "Placing before column and row coordinates (A$1) locks the reference during AutoFill/copying.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 1103,
    "question": "In MS Excel, which function returns the current system date (updating automatically whenever the workbook recalculates)?",
    "options": [
      "=NOW()",
      "=DAY()",
      "=TODAY()",
      "=DATEVALUE()"
    ],
    "correctAnswer": 2,
    "explanation": "=TODAY() returns the current date; =NOW() returns both current date and time.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 1104,
    "question": "In Microsoft PowerPoint, which function key starts the Slide Show from the very first slide?",
    "options": [
      "F1",
      "F2",
      "F7",
      "F5"
    ],
    "correctAnswer": 3,
    "explanation": "Pressing F5 starts a PowerPoint presentation from Slide 1 (Shift + F5 starts from the current slide).",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 1105,
    "question": "What is the default file extension of a modern Microsoft PowerPoint presentation?",
    "options": [
      ".pptx",
      ".xlsx",
      ".docx",
      ".pdf"
    ],
    "correctAnswer": 0,
    "explanation": "Modern PowerPoint presentations save with the .pptx extension.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 1106,
    "question": "In MS PowerPoint, visual motion effects applied when moving from one slide to the next are called:",
    "options": [
      "Animations",
      "Slide Transitions",
      "Macros",
      "Bookmarks"
    ],
    "correctAnswer": 1,
    "explanation": "Transitions animate changes between whole slides, whereas Animations apply to individual objects on a slide.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 1107,
    "question": "In MS PowerPoint, which shortcut inserts a New Slide into the presentation?",
    "options": [
      "Ctrl + N",
      "Ctrl + S",
      "Ctrl + M",
      "Ctrl + D"
    ],
    "correctAnswer": 2,
    "explanation": "Ctrl + M inserts a new slide (Ctrl + N creates a new blank presentation file).",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 1108,
    "question": "In Microsoft Access, which object is used to print formatted summaries, invoices, and official management printouts from database tables or queries?",
    "options": [
      "Table",
      "Macro",
      "Module",
      "Report"
    ],
    "correctAnswer": 3,
    "explanation": "Access Reports format and group data cleanly for printing or PDF export.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 1109,
    "question": "Which computer memory is volatile (meaning all stored data is lost immediately when electrical power is turned off)?",
    "options": [
      "RAM (Random Access Memory)",
      "Hard Disk Drive (HDD)",
      "Solid-State Drive (SSD)",
      "Read-Only Memory (ROM)"
    ],
    "correctAnswer": 0,
    "explanation": "RAM requires continuous electrical power to retain data; HDD, SSD, and ROM are non-volatile.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 1110,
    "question": "Which storage device uses NAND flash memory chips with no moving mechanical parts, offering much faster boot and load speeds than traditional hard drives?",
    "options": [
      "Floppy Disk",
      "Solid-State Drive (SSD)",
      "Magnetic Tape",
      "DVD-RW"
    ],
    "correctAnswer": 1,
    "explanation": "SSDs store data electronically on non-volatile flash memory without spinning platters or read/write heads.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 1111,
    "question": "Which of the following is an Output Device?",
    "options": [
      "Keyboard",
      "Barcode Scanner",
      "Printer",
      "Microphone"
    ],
    "correctAnswer": 2,
    "explanation": "A printer produces physical hard-copy output; keyboard, scanner, and microphone are input devices.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 1112,
    "question": "Which of the following is an Input Device?",
    "options": [
      "Monitor",
      "Speaker",
      "Projector",
      "Mouse"
    ],
    "correctAnswer": 3,
    "explanation": "A mouse sends user cursor and click inputs into the computer.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 1113,
    "question": "What does CPU stand for?",
    "options": [
      "Central Processing Unit",
      "Computer Personal Unit",
      "Central Peripheral Utility",
      "Control Program Unit"
    ],
    "correctAnswer": 0,
    "explanation": "CPU stands for Central Processing Unit.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 1114,
    "question": "What does BIOS stand for?",
    "options": [
      "Binary Integrated Operating System",
      "Basic Input/Output System",
      "Built-In Optical Storage",
      "Broadband Internet Online Service"
    ],
    "correctAnswer": 1,
    "explanation": "BIOS (Basic Input/Output System) initializes hardware components during power-on self-test (POST) and loads the operating system bootloader.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 1115,
    "question": "Which unit equals 1,024 Megabytes (MB) in binary computer storage measurement?",
    "options": [
      "1 Kilobyte (KB)",
      "1 Terabyte (TB)",
      "1 Gigabyte (GB)",
      "1 Byte"
    ],
    "correctAnswer": 2,
    "explanation": "1 GiB/GB (binary) = 1,024 MB (1,024 GB = 1 TB).",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 1116,
    "question": "Which standard connector cable carries both high-definition digital video and multi-channel digital audio over a single cable to monitors and TVs?",
    "options": [
      "VGA",
      "PS/2",
      "RJ-11",
      "HDMI"
    ],
    "correctAnswer": 3,
    "explanation": "HDMI (High-Definition Multimedia Interface) transmits uncompressed digital video and audio simultaneously.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 1117,
    "question": "In Windows 10/11, which keyboard shortcut opens File Explorer?",
    "options": [
      "Win + E",
      "Win + R",
      "Win + L",
      "Win + M"
    ],
    "correctAnswer": 0,
    "explanation": "Win + E opens File Explorer (Win + L locks the PC; Win + R opens the Run dialog).",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 1118,
    "question": "In Windows, which shortcut immediately Locks your computer screen when stepping away from your workstation?",
    "options": [
      "Win + D",
      "Win + L",
      "Win + P",
      "Win + U"
    ],
    "correctAnswer": 1,
    "explanation": "Win + L locks the Windows session to protect sensitive data when leaving a desk unattended.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 1119,
    "question": "Which Windows utility lets you view running applications, monitor CPU/RAM/Network usage, and force-close unresponsive programs?",
    "options": [
      "Device Manager",
      "Disk Cleanup",
      "Task Manager (Ctrl + Shift + Esc)",
      "Control Panel"
    ],
    "correctAnswer": 2,
    "explanation": "Task Manager displays live resource metrics and lets users terminate hung processes.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 1120,
    "question": "When you delete a file normally in Windows (by pressing Delete), where does it go first so you can restore it if needed?",
    "options": [
      "System32 Folder",
      "Temp Cache",
      "Windows Registry",
      "Recycle Bin"
    ],
    "correctAnswer": 3,
    "explanation": "Standard deletion moves files to the Recycle Bin (Shift + Delete bypasses the Recycle Bin).",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 1121,
    "question": "Which file format is universally used to distribute read-only electronic documents that preserve exact layout, fonts, and formatting across all devices?",
    "options": [
      "PDF (Portable Document Format)",
      "WAV",
      "EXE",
      "MP3"
    ],
    "correctAnswer": 0,
    "explanation": "PDF preserves identical visual formatting across Windows, macOS, Linux, and mobile platforms.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 1122,
    "question": "What does USB stand for?",
    "options": [
      "United System Base",
      "Universal Serial Bus",
      "Ultra Speed Bandwidth",
      "User Storage Block"
    ],
    "correctAnswer": 1,
    "explanation": "USB stands for Universal Serial Bus.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 1123,
    "question": "Which type of printer uses a laser beam, toner powder, and a heated fuser roller to print crisp text rapidly in offices?",
    "options": [
      "Dot-Matrix Printer",
      "Inkjet Printer",
      "Laser Printer",
      "Plotter"
    ],
    "correctAnswer": 2,
    "explanation": "Laser printers fuse dry toner powder onto paper for fast, high-volume office printing.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 1124,
    "question": "What is DPI used to measure in printers and scanners?",
    "options": [
      "Data Packet Interval",
      "Digital Power Input",
      "Disk Partition Index",
      "Dots Per Inch (print/scan resolution)"
    ],
    "correctAnswer": 3,
    "explanation": "DPI (Dots Per Inch) measures spatial print or optical scan resolution.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 1125,
    "question": "In MS Word, which shortcut creates a New Blank Document?",
    "options": [
      "Ctrl + N",
      "Ctrl + O",
      "Ctrl + W",
      "Ctrl + F"
    ],
    "correctAnswer": 0,
    "explanation": "Ctrl + N opens a new blank document (Ctrl + O opens an existing file).",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 1126,
    "question": "In MS Word, which shortcut opens the Find and Replace dialog box?",
    "options": [
      "Ctrl + G",
      "Ctrl + H",
      "Ctrl + K",
      "Ctrl + Q"
    ],
    "correctAnswer": 1,
    "explanation": "Ctrl + H opens Find and Replace (Ctrl + K inserts a hyperlink).",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 1127,
    "question": "In MS Excel, which function counts only cells that contain numeric values within a range?",
    "options": [
      "=COUNTA()",
      "=COUNTBLANK()",
      "=COUNT()",
      "=CONCAT()"
    ],
    "correctAnswer": 2,
    "explanation": "=COUNT() counts cells containing numbers, whereas =COUNTA() counts all non-empty cells (text + numbers).",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 1128,
    "question": "In MS Excel, what does =SUM(B2:B6) calculate?",
    "options": [
      "Multiplies cells B2 through B6",
      "Counts text cells in B2:B6",
      "Finds the median of B2:B6",
      "Adds together all numeric values from cell B2 through B6"
    ],
    "correctAnswer": 3,
    "explanation": "=SUM(B2:B6) sums all numbers in the contiguous range B2:B6.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 1129,
    "question": "In MS Excel, which chart type uses rectangular vertical or horizontal bars to compare values across distinct categories (such as emergency calls across districts)?",
    "options": [
      "Column / Bar Chart",
      "Scatter Plot",
      "Radar Chart",
      "Doughnut Chart"
    ],
    "correctAnswer": 0,
    "explanation": "Column and Bar charts compare discrete categorical values clearly.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 1130,
    "question": "In MS PowerPoint, which view displays miniature thumbnails of all slides on a single screen so you can easily rearrange or delete slides?",
    "options": [
      "Normal View",
      "Slide Sorter View",
      "Reading View",
      "Notes Page View"
    ],
    "correctAnswer": 1,
    "explanation": "Slide Sorter View lays out all slides in a grid for quick reordering and section organization.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 1131,
    "question": "What is Clipboard in Windows and MS Office?",
    "options": [
      "A physical wooden writing board",
      "A folder on the C: drive",
      "A temporary memory buffer that holds copied or cut text, images, or files ready to be pasted",
      "A browser history list"
    ],
    "correctAnswer": 2,
    "explanation": "When you press Ctrl + C (Copy) or Ctrl + X (Cut), Windows stores the selection in the Clipboard until pasted (Ctrl + V).",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 1132,
    "question": "Which keyboard shortcut Cuts selected text or files so they can be moved to another location?",
    "options": [
      "Ctrl + C",
      "Ctrl + V",
      "Ctrl + Z",
      "Ctrl + X"
    ],
    "correctAnswer": 3,
    "explanation": "Ctrl + X cuts selected content to the clipboard (Ctrl + C copies; Ctrl + V pastes).",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 1133,
    "question": "What does UPS stand for in computer and server room power protection?",
    "options": [
      "Uninterruptible Power Supply",
      "Universal Port System",
      "Unified Processor Speed",
      "Utility Power Switch"
    ],
    "correctAnswer": 0,
    "explanation": "An Uninterruptible Power Supply (UPS) provides immediate battery backup power during mains electricity outages.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 1134,
    "question": "Which type of computer software manages hardware resources and provides common services for application programs (examples: Windows, Linux, macOS)?",
    "options": [
      "Word Processor",
      "Operating System (OS)",
      "Spreadsheet Software",
      "Web Browser"
    ],
    "correctAnswer": 1,
    "explanation": "The Operating System acts as the core intermediary between computer hardware and user applications.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 1135,
    "question": "Which web browser is developed by Google?",
    "options": [
      "Safari",
      "Firefox",
      "Google Chrome",
      "Microsoft Edge"
    ],
    "correctAnswer": 2,
    "explanation": "Google Chrome is Google's web browser (Safari is Apple; Firefox is Mozilla; Edge is Microsoft).",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 1136,
    "question": "What is Spam in electronic communication?",
    "options": [
      "Encrypted government messages",
      "System backup notifications",
      "Firewall security alerts",
      "Unsolicited bulk junk emails or messages sent indiscriminately to many recipients"
    ],
    "correctAnswer": 3,
    "explanation": "Spam refers to unsolicited bulk commercial or malicious messages.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 1137,
    "question": "Which technology enables contactless card payments and tap-to-pair smartphone tags within a few centimeters?",
    "options": [
      "NFC (Near-Field Communication)",
      "Satellite GPS",
      "AM Radio",
      "Fiber Optics"
    ],
    "correctAnswer": 0,
    "explanation": "NFC operates at 13.56 MHz over ranges under 4 cm for secure contactless transactions and access badges.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 1138,
    "question": "In MS Word, what is Page Margin?",
    "options": [
      "The space between two letters",
      "The blank white space surrounding the edges (top, bottom, left, right) of a printed page",
      "The thickness of a table border",
      "The file size in kilobytes"
    ],
    "correctAnswer": 1,
    "explanation": "Page margins frame the printable text area on all four sides of a page.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 1139,
    "question": "In MS Excel, what does =LEN(\"PSCA\") return?",
    "options": [
      "2",
      "3",
      "4",
      "5"
    ],
    "correctAnswer": 2,
    "explanation": "LEN() returns the number of characters in a text string (\"PSCA\" has 4 characters).",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 1140,
    "question": "Which device converts digital signals from a computer into analog/modulated signals suitable for transmission over telephone or cable lines, and vice versa?",
    "options": [
      "Printer",
      "Scanner",
      "Plotter",
      "Modem"
    ],
    "correctAnswer": 3,
    "explanation": "Modem stands for Modulator-Demodulator.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 1141,
    "question": "What is ZIP (.zip) file format primarily used for?",
    "options": [
      "Compressing and bundling one or more files/folders into a smaller single archive",
      "Playing high-definition movies",
      "Editing digital photographs",
      "Formatting hard drives"
    ],
    "correctAnswer": 0,
    "explanation": "ZIP archives reduce file size via lossless compression and group multiple files into a single archive for easy transfer.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 1142,
    "question": "Which key on a standard computer keyboard deletes the character immediately to the left of the text cursor?",
    "options": [
      "Delete",
      "Backspace",
      "Insert",
      "Home"
    ],
    "correctAnswer": 1,
    "explanation": "Backspace deletes characters to the left of the cursor; Delete removes characters to the right.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 1143,
    "question": "Which key moves the text cursor directly to the beginning of the current line in Word or a text editor?",
    "options": [
      "End",
      "Page Down",
      "Home",
      "Tab"
    ],
    "correctAnswer": 2,
    "explanation": "Home jumps to the start of the line (End jumps to the end of the line).",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 1144,
    "question": "What is Cloud Storage (such as Google Drive or Microsoft OneDrive)?",
    "options": [
      "Storing files on a local CD-ROM",
      "Saving data in CPU cache registers",
      "Printing documents onto paper folders",
      "Storing and accessing digital files over the internet on remote managed servers"
    ],
    "correctAnswer": 3,
    "explanation": "Cloud storage hosts user files on remote data-center servers accessible from any internet-connected device.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 1145,
    "question": "Which shortcut key opens the Help window in most Windows applications and MS Office programs?",
    "options": [
      "F1",
      "F4",
      "F8",
      "F12"
    ],
    "correctAnswer": 0,
    "explanation": "F1 is the universal Windows/Office shortcut for Help.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 1146,
    "question": "In MS Excel, which orientation arranges data horizontally across columns (identified by letters A, B, C...) and vertically down rows (identified by numbers 1, 2, 3...)?",
    "options": [
      "Slide Deck",
      "Worksheet Grid",
      "Database Form",
      "Outline Pane"
    ],
    "correctAnswer": 1,
    "explanation": "Excel worksheets organize cells into lettered columns and numbered rows.",
    "subject": "Basic Computer Knowledge & MS Office"
  },
  {
    "id": 1147,
    "question": "Choose the correct preposition: \"The duty officer arrived \\_____\\_ the command center ten minutes before his shift started.\"",
    "options": [
      "at",
      "on",
      "to",
      "into"
    ],
    "correctAnswer": 0,
    "explanation": "Use \"arrive at\" for specific buildings, offices, or locations (\"arrive in\" is used for cities and countries).",
    "subject": "English"
  },
  {
    "id": 1148,
    "question": "Select the synonym most nearly similar in meaning to BRIEF:",
    "options": [
      "Lengthy",
      "Concise",
      "Endless",
      "Detailed"
    ],
    "correctAnswer": 1,
    "explanation": "\"Brief\" and \"concise\" both mean short and expressed in few words.",
    "subject": "English"
  },
  {
    "id": 1149,
    "question": "Select the antonym most nearly opposite in meaning to EXPAND:",
    "options": [
      "Enlarge",
      "Broaden",
      "Contract",
      "Extend"
    ],
    "correctAnswer": 2,
    "explanation": "\"Expand\" means to grow larger; \"contract\" means to shrink or become smaller.",
    "subject": "English"
  },
  {
    "id": 1150,
    "question": "Identify the grammatically correct sentence:",
    "options": [
      "She do not understand the new dispatch software.",
      "She have not understood the new dispatch software.",
      "She not understands the new dispatch software.",
      "She does not understand the new dispatch software."
    ],
    "correctAnswer": 3,
    "explanation": "Third-person singular subject \"She\" takes the auxiliary \"does not\" followed by the base verb \"understand.\"",
    "subject": "English"
  },
  {
    "id": 1151,
    "question": "Fill in the blank with the correct article: \"He is \\_____\\_ honest and dedicated police communication officer.\"",
    "options": [
      "an",
      "a",
      "the",
      "no article"
    ],
    "correctAnswer": 0,
    "explanation": "\"Honest\" begins with a silent h and a vowel sound (/ɒ/), so it takes the indefinite article \"an.\"",
    "subject": "English"
  },
  {
    "id": 1152,
    "question": "Choose the correct spelling:",
    "options": [
      "Occurence",
      "Occurrence",
      "Ocurrence",
      "Occurrance"
    ],
    "correctAnswer": 1,
    "explanation": "Occurrence has double c and double r (o-c-c-u-r-r-e-n-c-e).",
    "subject": "English"
  },
  {
    "id": 1153,
    "question": "Complete the sentence: \"Neither the supervisor nor the operators \\_____\\_ aware of the power outage.\"",
    "options": [
      "was",
      "is",
      "were",
      "has been"
    ],
    "correctAnswer": 2,
    "explanation": "With \"Neither... nor,\" the verb agrees with the nearer subject (\"operators\" → plural \"were\").",
    "subject": "English"
  },
  {
    "id": 1154,
    "question": "Select the synonym most nearly similar in meaning to VIGILANT:",
    "options": [
      "Careless",
      "Sleepy",
      "Distracted",
      "Watchful"
    ],
    "correctAnswer": 3,
    "explanation": "\"Vigilant\" means keeping careful watch for possible danger or difficulties.",
    "subject": "English"
  },
  {
    "id": 1155,
    "question": "Select the antonym most nearly opposite in meaning to TRANSPARENT:",
    "options": [
      "Opaque",
      "Clear",
      "Lucent",
      "Visible"
    ],
    "correctAnswer": 0,
    "explanation": "\"Transparent\" allows light or clear understanding through; \"opaque\" blocks light and is non-transparent.",
    "subject": "English"
  },
  {
    "id": 1156,
    "question": "Choose the correct preposition: \"The citizens thanked the emergency helpline team \\_____\\_ their prompt response.\"",
    "options": [
      "to",
      "for",
      "with",
      "on"
    ],
    "correctAnswer": 1,
    "explanation": "\"Thank someone for something\" is the standard prepositional pattern.",
    "subject": "English"
  },
  {
    "id": 1157,
    "question": "Choose the correct passive voice: \"The technician repaired the surveillance camera.\"",
    "options": [
      "The surveillance camera is repaired by the technician.",
      "The surveillance camera has repaired by the technician.",
      "The surveillance camera was repaired by the technician.",
      "The surveillance camera will be repaired by the technician."
    ],
    "correctAnswer": 2,
    "explanation": "Simple past active (repaired) changes to simple past passive (was repaired).",
    "subject": "English"
  },
  {
    "id": 1158,
    "question": "What is the meaning of the idiom \"Once in a blue moon\"?",
    "options": [
      "Every single night",
      "During a lunar eclipse",
      "Without any warning",
      "Very rarely"
    ],
    "correctAnswer": 3,
    "explanation": "\"Once in a blue moon\" means something happens very infrequently or rarely.",
    "subject": "English"
  },
  {
    "id": 1159,
    "question": "Complete the analogy: DOCTOR : HOSPITAL :: TEACHER : \\_\\_",
    "options": [
      "School",
      "Courtroom",
      "Airport",
      "Pharmacy"
    ],
    "correctAnswer": 0,
    "explanation": "A doctor works in a hospital; a teacher works in a school.",
    "subject": "English"
  },
  {
    "id": 1160,
    "question": "Select the synonym most nearly similar in meaning to ASSIST:",
    "options": [
      "Hinder",
      "Help",
      "Obstruct",
      "Delay"
    ],
    "correctAnswer": 1,
    "explanation": "\"Assist\" means to help or support someone.",
    "subject": "English"
  },
  {
    "id": 1161,
    "question": "Select the antonym most nearly opposite in meaning to ARTIFICIAL:",
    "options": [
      "Synthetic",
      "Manufactured",
      "Natural",
      "Fake"
    ],
    "correctAnswer": 2,
    "explanation": "\"Artificial\" means human-made; \"natural\" means existing in or derived from nature.",
    "subject": "English"
  },
  {
    "id": 1162,
    "question": "Fill in the blank: \"The patrol car has been stationed at the intersection \\_____\\_ 8:00 AM.\"",
    "options": [
      "for",
      "from",
      "during",
      "since"
    ],
    "correctAnswer": 3,
    "explanation": "\"Since\" is used with a specific starting point in time (8:00 AM), whereas \"for\" is used with a duration (two hours).",
    "subject": "English"
  },
  {
    "id": 1163,
    "question": "Choose the correct spelling:",
    "options": [
      "Necessary",
      "Neccessary",
      "Necesary",
      "Necessery"
    ],
    "correctAnswer": 0,
    "explanation": "Necessary has one c and two ss (n-e-c-e-s-s-a-r-y).",
    "subject": "English"
  },
  {
    "id": 1164,
    "question": "Identify the part of speech of the underlined word: \"The patrol unit responded quickly to the emergency call.\"",
    "options": [
      "Adjective",
      "Adverb",
      "Noun",
      "Pronoun"
    ],
    "correctAnswer": 1,
    "explanation": "\"Quickly\" modifies the verb \"responded,\" functioning as an adverb of manner.",
    "subject": "English"
  },
  {
    "id": 1165,
    "question": "Choose the correct indirect speech: Ali said, \"I am working on the night shift.\"",
    "options": [
      "Ali said that he is working on the night shift.",
      "Ali said that I was working on the night shift.",
      "Ali said that he was working on the night shift.",
      "Ali said that he will work on the night shift."
    ],
    "correctAnswer": 2,
    "explanation": "Present continuous (am working) shifts to past continuous (was working) after a past reporting verb (said).",
    "subject": "English"
  },
  {
    "id": 1166,
    "question": "Select the synonym most nearly similar in meaning to MANDATORY:",
    "options": [
      "Optional",
      "Voluntary",
      "Flexible",
      "Compulsory"
    ],
    "correctAnswer": 3,
    "explanation": "\"Mandatory\" and \"compulsory\" both mean required by rule or law.",
    "subject": "English"
  },
  {
    "id": 1167,
    "question": "Select the antonym most nearly opposite in meaning to COURAGE:",
    "options": [
      "Cowardice",
      "Bravery",
      "Valor",
      "Boldness"
    ],
    "correctAnswer": 0,
    "explanation": "\"Courage\" means bravery; \"cowardice\" means lack of bravery.",
    "subject": "English"
  },
  {
    "id": 1168,
    "question": "Complete the sentence: \"One of the wireless microphones \\_____\\_ not working properly.\"",
    "options": [
      "are",
      "is",
      "were",
      "have"
    ],
    "correctAnswer": 1,
    "explanation": "The subject is singular \"One\" (of the wireless microphones), requiring the singular verb \"is.\"",
    "subject": "English"
  },
  {
    "id": 1169,
    "question": "Choose the correct preposition: \"All officers must abide \\_____\\_ the standard operating procedures.\"",
    "options": [
      "with",
      "to",
      "by",
      "on"
    ],
    "correctAnswer": 2,
    "explanation": "\"Abide by\" means to follow or obey rules or decisions.",
    "subject": "English"
  },
  {
    "id": 1170,
    "question": "What does the idiom \"A piece of cake\" mean?",
    "options": [
      "A birthday celebration",
      "A difficult puzzle",
      "An expensive meal",
      "Something very easy to do"
    ],
    "correctAnswer": 3,
    "explanation": "\"A piece of cake\" means a task that is effortless or very easy to accomplish.",
    "subject": "English"
  },
  {
    "id": 1171,
    "question": "Fill in the blank: \"Please \\_____\\_ that all computer terminals are locked before leaving the room.\"",
    "options": [
      "ensure",
      "insure",
      "assure",
      "endure"
    ],
    "correctAnswer": 0,
    "explanation": "\"Ensure\" means to make certain that something happens (\"insure\" relates to financial insurance; \"assure\" removes doubt from a person).",
    "subject": "English"
  },
  {
    "id": 1172,
    "question": "Select the synonym most nearly similar in meaning to ACCURATE:",
    "options": [
      "Vague",
      "Precise",
      "Faulty",
      "Careless"
    ],
    "correctAnswer": 1,
    "explanation": "\"Accurate\" and \"precise\" both mean exact and free from error.",
    "subject": "English"
  },
  {
    "id": 1173,
    "question": "Select the antonym most nearly opposite in meaning to FREQUENT:",
    "options": [
      "Regular",
      "Repeated",
      "Rare",
      "Constant"
    ],
    "correctAnswer": 2,
    "explanation": "\"Frequent\" means occurring often; \"rare\" means occurring seldom.",
    "subject": "English"
  },
  {
    "id": 1174,
    "question": "Identify the grammatically correct sentence:",
    "options": [
      "Each of the candidates have submitted their documents.",
      "Each of the candidates were submitting their documents.",
      "Each of the candidates are submitting their documents.",
      "Each of the candidates has submitted his or her documents."
    ],
    "correctAnswer": 3,
    "explanation": "Singular distributive pronoun \"Each\" takes the singular verb \"has.\"",
    "subject": "English"
  },
  {
    "id": 1175,
    "question": "Complete the analogy: EYE : SEE :: EAR : \\_\\_",
    "options": [
      "Hear",
      "Speak",
      "Walk",
      "Touch"
    ],
    "correctAnswer": 0,
    "explanation": "Eyes are the sensory organ for seeing; ears are the sensory organ for hearing.",
    "subject": "English"
  },
  {
    "id": 1176,
    "question": "Choose the correct preposition: \"The new fiber network is superior \\_____\\_ the old copper wiring.\"",
    "options": [
      "than",
      "to",
      "from",
      "over"
    ],
    "correctAnswer": 1,
    "explanation": "Latin comparatives ending in -ior (superior, inferior, senior, junior) always take \"to.\"",
    "subject": "English"
  },
  {
    "id": 1177,
    "question": "Choose the correct spelling:",
    "options": [
      "Goverment",
      "Governmant",
      "Government",
      "Govermant"
    ],
    "correctAnswer": 2,
    "explanation": "Government retains the n before -ment (g-o-v-e-r-n-m-e-n-t).",
    "subject": "English"
  },
  {
    "id": 1178,
    "question": "Fill in the blank: \"The storm caused a temporary \\_____\\_ in mobile phone coverage across the southern sector.\"",
    "options": [
      "promotion",
      "expansion",
      "acceleration",
      "disruption"
    ],
    "correctAnswer": 3,
    "explanation": "\"Disruption\" means an interruption or disturbance to normal service.",
    "subject": "English"
  },
  {
    "id": 1179,
    "question": "Select the synonym most nearly similar in meaning to DILIGENT:",
    "options": [
      "Hardworking",
      "Lazy",
      "Idle",
      "Negligent"
    ],
    "correctAnswer": 0,
    "explanation": "\"Diligent\" means showing persistent, careful effort and hard work.",
    "subject": "English"
  },
  {
    "id": 1180,
    "question": "Select the antonym most nearly opposite in meaning to PERMANENT:",
    "options": [
      "Lasting",
      "Temporary",
      "Enduring",
      "Eternal"
    ],
    "correctAnswer": 1,
    "explanation": "\"Temporary\" lasts for a limited time, directly opposite to \"permanent.\"",
    "subject": "English"
  },
  {
    "id": 1181,
    "question": "Where are Safe City high-definition cameras primarily installed according to the passage?",
    "options": [
      "Inside private residential bedrooms",
      "Only inside underground subway tunnels",
      "Along busy roads, public squares, and city entry-exit points",
      "Exclusively on agricultural farms"
    ],
    "correctAnswer": 2,
    "explanation": "The first sentence specifies busy roads, public squares, and entry-exit points of major cities.",
    "subject": "English"
  },
  {
    "id": 1182,
    "question": "Who monitors the live video walls inside the central monitoring hall?",
    "options": [
      "Traffic wardens on motorcycles",
      "Highway construction workers",
      "Municipal tax collectors",
      "Trained communication officers"
    ],
    "correctAnswer": 3,
    "explanation": "Sentence two states that trained communication officers watch live video walls and respond to alerts.",
    "subject": "English"
  },
  {
    "id": 1183,
    "question": "Which of the following events can trigger an automated alert mentioned in the passage?",
    "options": [
      "Unusual traffic congestion, abandoned objects, or stolen vehicle license plates",
      "A drop in daytime air temperature",
      "Scheduled streetlamp maintenance",
      "Fuel price updates at petrol stations"
    ],
    "correctAnswer": 0,
    "explanation": "Sentence two lists unusual traffic congestion, abandoned objects, and stolen vehicle license plates.",
    "subject": "English"
  },
  {
    "id": 1184,
    "question": "What does the officer do immediately after spotting an incident on the video wall?",
    "options": [
      "Turns off the monitoring screen",
      "Verifies the location on a digital street map and alerts the nearest patrol unit over a secure radio channel",
      "Drives personally to the scene",
      "Posts the video on social media"
    ],
    "correctAnswer": 1,
    "explanation": "Sentence three describes verifying the location on a digital street map and alerting the nearest mobile patrol unit via secure radio.",
    "subject": "English"
  },
  {
    "id": 1185,
    "question": "What are three key benefits of rapid Safe City coordination mentioned in the final sentence?",
    "options": [
      "Lowering fuel taxes, building new bridges, and printing newspapers",
      "Issuing passports, collecting utility bills, and repairing telephones",
      "Reducing response times, deterring street crime, and providing reliable video evidence",
      "Eliminating all traffic signals in the city"
    ],
    "correctAnswer": 2,
    "explanation": "The final sentence explicitly lists reducing response times, deterring street crime, and providing reliable video evidence.",
    "subject": "English"
  },
  {
    "id": 1186,
    "question": "As used in the passage, the word \"deters\" most nearly means:",
    "options": [
      "Encourages",
      "Celebrates",
      "Ignores",
      "Discourages or prevents"
    ],
    "correctAnswer": 3,
    "explanation": "\"Deters\" means discouraging or preventing criminal acts through fear of detection and consequences.",
    "subject": "English"
  },
  {
    "id": 1187,
    "question": "How does the communication officer contact the nearest mobile patrol unit?",
    "options": [
      "Over a secure radio channel",
      "By sending a postal letter",
      "Through a public loudspeaker",
      "By flashing streetlamps"
    ],
    "correctAnswer": 0,
    "explanation": "Sentence three mentions alerting the nearest patrol unit \"over a secure radio channel.\"",
    "subject": "English"
  },
  {
    "id": 1188,
    "question": "What is the main topic of this passage?",
    "options": [
      "The history of cinema cameras",
      "How Safe City camera monitoring and officer coordination improve urban security and response",
      "How to repair broken car engines",
      "Rules for international air travel"
    ],
    "correctAnswer": 1,
    "explanation": "The passage explains how Safe City surveillance cameras and communication officers work together to enhance public safety.",
    "subject": "English"
  },
  {
    "id": 1189,
    "question": "What does AI stand for in computer science?",
    "options": [
      "Automated Internet",
      "Algorithmic Indexing",
      "Artificial Intelligence",
      "Analog Interface"
    ],
    "correctAnswer": 2,
    "explanation": "AI stands for Artificial Intelligence—enabling machines to perform tasks requiring human-like intelligence.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 1190,
    "question": "Which branch of Artificial Intelligence enables computers to learn patterns from historical data without being explicitly programmed with hard-coded rules for every case?",
    "options": [
      "Compiler Design",
      "Disk Formatting",
      "Cable Routing",
      "Machine Learning (ML)"
    ],
    "correctAnswer": 3,
    "explanation": "Machine Learning builds predictive models automatically from training data.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 1191,
    "question": "In Supervised Machine Learning, the training dataset contains:",
    "options": [
      "Input features paired with known correct target labels (answers)",
      "Only random noise with zero labels",
      "Only unformatted video audio",
      "Hardware circuit diagrams"
    ],
    "correctAnswer": 0,
    "explanation": "Supervised learning trains on labeled pairs (x_i, y_i) to predict outputs for unseen inputs.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 1192,
    "question": "Grouping unlabeled customer records or traffic hotspots into natural clusters based on similarity (without predefined labels) is an example of:",
    "options": [
      "Supervised Regression",
      "Unsupervised Learning",
      "Manual Data Entry",
      "Syntax Parsing"
    ],
    "correctAnswer": 1,
    "explanation": "Unsupervised learning (such as K-Means clustering) discovers hidden structure in unlabeled data.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 1193,
    "question": "Predicting whether an email is \"Spam\" or \"Not Spam\" is an example of which machine learning task?",
    "options": [
      "Clustering",
      "Dimensionality Reduction",
      "Classification",
      "Image Generation"
    ],
    "correctAnswer": 2,
    "explanation": "Classification predicts discrete categorical class labels.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 1194,
    "question": "Predicting a continuous numerical value—such as tomorrow's peak highway traffic volume or house price in rupees—is an example of:",
    "options": [
      "Classification",
      "Clustering",
      "Tokenization",
      "Regression"
    ],
    "correctAnswer": 3,
    "explanation": "Regression models predict continuous real-valued numeric outputs.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 1195,
    "question": "Which AI technology allows Safe City cameras to automatically read vehicle license plate characters from video frames?",
    "options": [
      "ANPR / OCR (Automatic Number Plate Recognition / Optical Character Recognition)",
      "Speech Synthesis",
      "Audio Compression",
      "Packet Sniffing"
    ],
    "correctAnswer": 0,
    "explanation": "ANPR combines object detection and Optical Character Recognition (OCR) to read vehicle registration plates automatically.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 1196,
    "question": "Which subfield of AI focuses on enabling computers to understand, interpret, and generate human text and speech (such as chatbots and voice assistants)?",
    "options": [
      "Computer Graphics",
      "Natural Language Processing (NLP)",
      "Network Switching",
      "Circuit Simulation"
    ],
    "correctAnswer": 1,
    "explanation": "Natural Language Processing (NLP) bridges human language and computational understanding.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 1197,
    "question": "Which subfield of AI enables machines to derive meaningful information from digital images and surveillance video streams?",
    "options": [
      "Relational Algebra",
      "Compiler Optimization",
      "Computer Vision",
      "Operating System Scheduling"
    ],
    "correctAnswer": 2,
    "explanation": "Computer Vision processes and analyzes visual inputs (images/video) for detection, tracking, and recognition.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 1198,
    "question": "What is a Chatbot?",
    "options": [
      "A hardware network switch",
      "A virus that deletes documents",
      "A backup battery unit",
      "An AI software application designed to simulate human conversation via text or voice"
    ],
    "correctAnswer": 3,
    "explanation": "Chatbots interact conversationally with users to answer inquiries, route support tickets, or assist citizens.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 1199,
    "question": "Who proposed the famous Turing Test in 1950 to evaluate whether a machine can exhibit intelligent behavior indistinguishable from a human?",
    "options": [
      "Alan Turing",
      "Charles Babbage",
      "Tim Berners-Lee",
      "Dennis Ritchie"
    ],
    "correctAnswer": 0,
    "explanation": "British mathematician and computer scientist Alan Turing introduced the \"Imitation Game\" (Turing Test) in 1950.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 1200,
    "question": "In Neural Networks, what are the basic computational units inspired by biological brain cells called?",
    "options": [
      "Transistors",
      "Artificial Neurons (Nodes / Perceptrons)",
      "Sectors",
      "Pixels"
    ],
    "correctAnswer": 1,
    "explanation": "Artificial neural networks consist of interconnected layers of artificial neurons (nodes) with learnable weights.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 1201,
    "question": "What is Overfitting in Machine Learning?",
    "options": [
      "When a model is too simple to capture basic trends",
      "When training finishes in 1 second",
      "When a model memorizes noise and specific details of the training data so closely that it performs poorly on new, unseen test data",
      "When the dataset file is larger than 1 GB"
    ],
    "correctAnswer": 2,
    "explanation": "Overfitting yields very low training error but high generalization error on unseen test data.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 1202,
    "question": "Why do we split a dataset into a Training Set and a Test Set?",
    "options": [
      "To save hard disk space",
      "To delete duplicate columns",
      "To speed up internet downloads",
      "To evaluate how accurately a trained model generalizes to new, unseen data"
    ],
    "correctAnswer": 3,
    "explanation": "Holding out an independent test set provides an unbiased estimate of real-world model generalization.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 1203,
    "question": "In Reinforcement Learning, an AI Agent learns optimal actions by interacting with an environment and receiving:",
    "options": [
      "Rewards and Penalties",
      "SQL Tables",
      "HTML Templates",
      "BIOS Updates"
    ],
    "correctAnswer": 0,
    "explanation": "Reinforcement Learning agents maximize cumulative reward through trial-and-error interaction with an environment.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 1204,
    "question": "Which type of neural network with many hidden layers forms the foundation of modern image recognition, speech recognition, and large language models?",
    "options": [
      "Single-Layer Perceptron",
      "Deep Learning (Deep Neural Networks)",
      "Linear Regression",
      "Bubble Sort"
    ],
    "correctAnswer": 1,
    "explanation": "Deep Learning utilizes multi-layered neural architectures to learn hierarchical representations automatically.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 1205,
    "question": "Converting spoken human voice from an emergency phone call into written text automatically is known as:",
    "options": [
      "Text-to-Speech (TTS)",
      "Image Segmentation",
      "Speech-to-Text (Automatic Speech Recognition — ASR)",
      "Sentiment Classification"
    ],
    "correctAnswer": 2,
    "explanation": "Speech-to-Text (ASR) transcribes spoken audio into written words.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 1206,
    "question": "Which classic uninformed search algorithm explores a graph level by level using a FIFO Queue, guaranteeing the shortest path in unweighted graphs?",
    "options": [
      "Depth-First Search (DFS)",
      "Hill Climbing",
      "Random Walk",
      "Breadth-First Search (BFS)"
    ],
    "correctAnswer": 3,
    "explanation": "BFS explores all neighbors at depth d before moving to depth d+1 via a FIFO queue.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 1207,
    "question": "In a Confusion Matrix, what does a True Positive (TP) represent?",
    "options": [
      "A positive case that the model correctly predicted as positive",
      "A negative case that the model wrongly predicted as positive",
      "A positive case that the model missed",
      "A corrupted test image"
    ],
    "correctAnswer": 0,
    "explanation": "True Positive (TP) means both the actual ground truth and the model's prediction are positive.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 1208,
    "question": "Which widely used open-source Python library developed by Google is used for building and training deep neural networks?",
    "options": [
      "Pandas",
      "TensorFlow",
      "Matplotlib",
      "Requests"
    ],
    "correctAnswer": 1,
    "explanation": "TensorFlow (alongside PyTorch) is a premier deep learning framework.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 1209,
    "question": "What is AI Hallucination in Large Language Models (LLMs)?",
    "options": [
      "When a monitor screen flickers",
      "When a server overheats",
      "When an LLM generates plausible-sounding text that is factually incorrect, fabricated, or unsupported by evidence",
      "When a chatbot translates English into Urdu"
    ],
    "correctAnswer": 2,
    "explanation": "Hallucination occurs when generative models confidently produce fabricated facts or citations.",
    "subject": "Artificial Intelligence"
  },
  {
    "id": 1210,
    "question": "What is the Arithmetic Mean of the five numbers: 10, 20, 30, 40, 50?",
    "options": [
      "25",
      "35",
      "40",
      "30"
    ],
    "correctAnswer": 3,
    "explanation": "Mean = \\frac{10 + 20 + 30 + 40 + 50}{5} = \\frac{150}{5} = 30.",
    "subject": "Data Sciences"
  },
  {
    "id": 1211,
    "question": "What is the Median of the sorted dataset: 4, 7, 12, 19, 25?",
    "options": [
      "12",
      "7",
      "19",
      "13.4"
    ],
    "correctAnswer": 0,
    "explanation": "In an ordered list of 5 numbers, the middle (3rd) value is 12.",
    "subject": "Data Sciences"
  },
  {
    "id": 1212,
    "question": "What is the Mode of the dataset: 3, 5, 7, 5, 9, 5, 2?",
    "options": [
      "3",
      "5",
      "7",
      "9"
    ],
    "correctAnswer": 1,
    "explanation": "The Mode is the most frequently occurring value (5 appears three times).",
    "subject": "Data Sciences"
  },
  {
    "id": 1213,
    "question": "In statistics, what is the Range of a numerical dataset?",
    "options": [
      "The sum of all values divided by count",
      "The square root of variance",
      "The difference between the maximum value and the minimum value (Max - Min)",
      "The middle 50% of values"
    ],
    "correctAnswer": 2,
    "explanation": "Range = Maximum - Minimum.",
    "subject": "Data Sciences"
  },
  {
    "id": 1214,
    "question": "What is the probability of getting Heads when tossing a fair two-sided coin once?",
    "options": [
      "0.25",
      "1.0",
      "0.0",
      "0.5 (or 50\\%)"
    ],
    "correctAnswer": 3,
    "explanation": "A fair coin has 2 equally likely outcomes (Heads, Tails), so P(Heads) = \\frac{1}{2} = 0.5.",
    "subject": "Data Sciences"
  },
  {
    "id": 1215,
    "question": "The sum of probabilities of all mutually exclusive and exhaustive outcomes in a sample space always equals:",
    "options": [
      "1",
      "0",
      "0.5",
      "100"
    ],
    "correctAnswer": 0,
    "explanation": "By Kolmogorov's probability axioms, P(\\Omega) = 1.",
    "subject": "Data Sciences"
  },
  {
    "id": 1216,
    "question": "What is Data Cleaning (Data Cleansing) in a Data Science workflow?",
    "options": [
      "Wiping hard drives with magnets",
      "Identifying and fixing missing values, duplicate records, typos, and inconsistent formats in raw datasets",
      "Buying faster CPUs",
      "Designing website logos"
    ],
    "correctAnswer": 1,
    "explanation": "Data cleaning ensures accuracy, consistency, and completeness before analysis or modeling.",
    "subject": "Data Sciences"
  },
  {
    "id": 1217,
    "question": "Which Python library is most widely used for manipulating tabular DataFrames (CSV, Excel, SQL tables)?",
    "options": [
      "Pygame",
      "Tkinter",
      "Pandas",
      "Flask"
    ],
    "correctAnswer": 2,
    "explanation": "Pandas provides fast, expressive DataFrame and Series structures for tabular data analysis.",
    "subject": "Data Sciences"
  },
  {
    "id": 1218,
    "question": "Which chart type is best for displaying trends over time (such as monthly emergency call volume from January to December)?",
    "options": [
      "Pie Chart",
      "Scatter Plot",
      "Histogram",
      "Line Chart"
    ],
    "correctAnswer": 3,
    "explanation": "Line charts connect chronological data points clearly to visualize temporal trends.",
    "subject": "Data Sciences"
  },
  {
    "id": 1219,
    "question": "What is an Outlier in a dataset?",
    "options": [
      "An extreme data point that differs significantly from the majority of observations",
      "The average of the first ten rows",
      "A column header name",
      "A primary key index"
    ],
    "correctAnswer": 0,
    "explanation": "Outliers are unusually high or low observations caused by rare events or measurement/entry errors.",
    "subject": "Data Sciences"
  },
  {
    "id": 1220,
    "question": "Which measure of central tendency is least affected by extreme outliers (such as one billionaire's income in a neighborhood survey)?",
    "options": [
      "Arithmetic Mean",
      "Median",
      "Range",
      "Sum"
    ],
    "correctAnswer": 1,
    "explanation": "The Median depends only on middle rank order, making it robust against extreme outliers.",
    "subject": "Data Sciences"
  },
  {
    "id": 1221,
    "question": "What does ETL stand for in Data Warehousing and Data Engineering?",
    "options": [
      "Encrypt, Transmit, Log",
      "Evaluate, Test, Launch",
      "Extract, Transform, Load",
      "Export, Track, Link"
    ],
    "correctAnswer": 2,
    "explanation": "ETL pipelines Extract raw data from sources, Transform/clean it, and Load it into a data warehouse.",
    "subject": "Data Sciences"
  },
  {
    "id": 1222,
    "question": "What is a CSV file?",
    "options": [
      "Compressed System Video",
      "Central Server Vault",
      "Cloud Security Verification",
      "Comma-Separated Values (plain-text tabular data format)"
    ],
    "correctAnswer": 3,
    "explanation": "CSV stores tabular rows as plain text with fields separated by commas.",
    "subject": "Data Sciences"
  },
  {
    "id": 1223,
    "question": "In Statistics, Standard Deviation (\\sigma) is the square root of which metric?",
    "options": [
      "Variance (\\sigma^2)",
      "Median",
      "Mode",
      "Interquartile Range"
    ],
    "correctAnswer": 0,
    "explanation": "Standard deviation \\sigma = \\sqrt{Variance} measures spread in the same units as the original data.",
    "subject": "Data Sciences"
  },
  {
    "id": 1224,
    "question": "What are the 3 Vs commonly used to define Big Data?",
    "options": [
      "Vision, Voice, Video",
      "Volume, Velocity, Variety",
      "Virtual, Valid, Verified",
      "Vector, Vertex, Value"
    ],
    "correctAnswer": 1,
    "explanation": "Big Data is classically characterized by high Volume (scale), Velocity (streaming speed), and Variety (structured, semi-structured, unstructured formats).",
    "subject": "Data Sciences"
  },
  {
    "id": 1225,
    "question": "A Scatter Plot is primarily used to visualize the relationship between:",
    "options": [
      "A single categorical label",
      "Geographical country borders",
      "Two continuous numerical variables (X and Y)",
      "Folder directory trees"
    ],
    "correctAnswer": 2,
    "explanation": "Scatter plots display paired (x, y) coordinates to reveal correlation, clusters, and outliers.",
    "subject": "Data Sciences"
  },
  {
    "id": 1226,
    "question": "In a Normal Distribution (Bell Curve), approximately what percentage of data falls within \\pm 1 standard deviation of the mean?",
    "options": [
      "50\\%",
      "95\\%",
      "99.7\\%",
      "68\\%"
    ],
    "correctAnswer": 3,
    "explanation": "By the Empirical (68–95–99.7) Rule, approximately 68\\% of values lie within \\mu \\pm 1\\sigma.",
    "subject": "Data Sciences"
  },
  {
    "id": 1227,
    "question": "What is Data Visualization?",
    "options": [
      "Representing data graphically through charts, maps, and dashboards to communicate patterns and insights clearly",
      "Deleting unused database tables",
      "Compressing log files into ZIP archives",
      "Writing SQL stored procedures"
    ],
    "correctAnswer": 0,
    "explanation": "Data visualization translates quantitative data into visual encodings (charts, heatmaps, GIS maps) for rapid human comprehension.",
    "subject": "Data Sciences"
  },
  {
    "id": 1228,
    "question": "Which correlation value indicates no linear relationship between two variables?",
    "options": [
      "+1.0",
      "0",
      "-1.0",
      "+0.95"
    ],
    "correctAnswer": 1,
    "explanation": "A Pearson correlation coefficient of r = 0 indicates zero linear correlation (+1 is perfect positive; -1 is perfect negative).",
    "subject": "Data Sciences"
  },
  {
    "id": 1229,
    "question": "Which open-source Python library is built on top of Matplotlib to create attractive statistical plots (boxplots, heatmaps, violin plots) effortlessly?",
    "options": [
      "NumPy",
      "SciPy",
      "Seaborn",
      "PyTest"
    ],
    "correctAnswer": 2,
    "explanation": "Seaborn provides a high-level statistical data visualization interface built on Matplotlib.",
    "subject": "Data Sciences"
  },
  {
    "id": 1230,
    "question": "What is a Dashboard in Business Intelligence and Safe City Operations?",
    "options": [
      "A physical car steering wheel",
      "A raw text log file",
      "A backup hard drive",
      "A real-time visual display consolidating key performance indicators (KPIs), live maps, and summary charts on one screen"
    ],
    "correctAnswer": 3,
    "explanation": "Operational dashboards display live KPIs (active calls, response times, camera health) for real-time decision-making.",
    "subject": "Data Sciences"
  },
  {
    "id": 1231,
    "question": "What is the capital city of Pakistan?",
    "options": [
      "Islamabad",
      "Lahore",
      "Karachi",
      "Rawalpindi"
    ],
    "correctAnswer": 0,
    "explanation": "Islamabad became the permanent capital of Pakistan in the 1960s (succeeding Karachi and interim capital Rawalpindi).",
    "subject": "General Knowledge"
  },
  {
    "id": 1232,
    "question": "Which is the largest province of Pakistan by land area?",
    "options": [
      "Punjab",
      "Balochistan",
      "Sindh",
      "Khyber Pakhtunkhwa"
    ],
    "correctAnswer": 1,
    "explanation": "Balochistan is the largest province by area (approximately 44\\% of Pakistan's landmass), while Punjab is the largest by population.",
    "subject": "General Knowledge"
  },
  {
    "id": 1233,
    "question": "Which is the longest river in Pakistan?",
    "options": [
      "River Ravi",
      "River Jhelum",
      "River Indus",
      "River Sutlej"
    ],
    "correctAnswer": 2,
    "explanation": "The Indus River (approximately 3,180 km total length) is Pakistan's longest river and primary agricultural lifeline.",
    "subject": "General Knowledge"
  },
  {
    "id": 1234,
    "question": "What is the national language of Pakistan according to Article 251 of the 1973 Constitution?",
    "options": [
      "Punjabi",
      "English",
      "Sindhi",
      "Urdu"
    ],
    "correctAnswer": 3,
    "explanation": "Article 251 designates Urdu as the national language of Pakistan.",
    "subject": "General Knowledge"
  },
  {
    "id": 1235,
    "question": "Who wrote the lyrics of Pakistan's National Anthem (*Qaumi Tarana*)?",
    "options": [
      "Hafeez Jalandhari",
      "Allama Muhammad Iqbal",
      "Faiz Ahmed Faiz",
      "Josh Malihabadi"
    ],
    "correctAnswer": 0,
    "explanation": "Hafeez Jalandhari wrote the lyrics of Pakistan's National Anthem (composed by Ahmad G. Chagla).",
    "subject": "General Knowledge"
  },
  {
    "id": 1236,
    "question": "Which is the highest mountain peak in Pakistan and the second-highest in the world (8,611 m)?",
    "options": [
      "Nanga Parbat",
      "K2 (Mount Godwin-Austen)",
      "Broad Peak",
      "Gasherbrum I"
    ],
    "correctAnswer": 1,
    "explanation": "K2 (8,611 m), located in the Karakoram Range in Gilgit-Baltistan, is Pakistan's highest peak and the world's second-highest peak after Mount Everest.",
    "subject": "General Knowledge"
  },
  {
    "id": 1237,
    "question": "In which year was the Lahore Resolution (*Pakistan Resolution*) passed at Minto Park (now Iqbal Park), Lahore?",
    "options": [
      "1930",
      "1947",
      "1940",
      "1956"
    ],
    "correctAnswer": 2,
    "explanation": "The Lahore Resolution was passed on March 23, 1940, commemorated annually as Pakistan Day.",
    "subject": "General Knowledge"
  },
  {
    "id": 1238,
    "question": "Which seaport in Balochistan is Pakistan's deep-water warm-sea port and the southern hub of the China-Pakistan Economic Corridor (CPEC)?",
    "options": [
      "Port Qasim",
      "Karachi Port",
      "Ormara Port",
      "Gwadar Port"
    ],
    "correctAnswer": 3,
    "explanation": "Gwadar Port sits on the Arabian Sea coast of Balochistan and serves as the flagship maritime hub of CPEC.",
    "subject": "General Knowledge"
  },
  {
    "id": 1239,
    "question": "Which city is famously known as the \"City of Gardens\" and is the provincial capital of Punjab?",
    "options": [
      "Lahore",
      "Multan",
      "Faisalabad",
      "Sialkot"
    ],
    "correctAnswer": 0,
    "explanation": "Lahore is the capital of Punjab and is historically celebrated as the City of Gardens.",
    "subject": "General Knowledge"
  },
  {
    "id": 1240,
    "question": "Which Pakistani city is globally renowned for manufacturing high-quality surgical instruments and sports goods (including FIFA World Cup footballs)?",
    "options": [
      "Gujranwala",
      "Sialkot",
      "Multan",
      "Bahawalpur"
    ],
    "correctAnswer": 1,
    "explanation": "Sialkot is world-famous for its export-oriented sports goods, surgical instruments, and leather industries.",
    "subject": "General Knowledge"
  },
  {
    "id": 1241,
    "question": "What is the national flower of Pakistan?",
    "options": [
      "Rose",
      "Sunflower",
      "Jasmine (Chambeli)",
      "Tulip"
    ],
    "correctAnswer": 2,
    "explanation": "Jasmine (*Jasminum officinale* / Chambeli) is the national flower of Pakistan.",
    "subject": "General Knowledge"
  },
  {
    "id": 1242,
    "question": "What is the national animal of Pakistan?",
    "options": [
      "Snow Leopard",
      "Bengal Tiger",
      "Ibex",
      "Markhor"
    ],
    "correctAnswer": 3,
    "explanation": "The screw-horned Markhor (*Capra falconeri*) is Pakistan's national animal.",
    "subject": "General Knowledge"
  },
  {
    "id": 1243,
    "question": "Which major dam on the Indus River in Khyber Pakhtunkhwa is the largest earth-filled dam in the world?",
    "options": [
      "Tarbela Dam",
      "Mangla Dam",
      "Warsak Dam",
      "Hub Dam"
    ],
    "correctAnswer": 0,
    "explanation": "Tarbela Dam in Haripur District, KP, is the largest earth-filled dam in the world by structural volume.",
    "subject": "General Knowledge"
  },
  {
    "id": 1244,
    "question": "Which mountain pass connects Pakistan's Gilgit-Baltistan with China's Xinjiang region along the Karakoram Highway?",
    "options": [
      "Khyber Pass",
      "Khunjerab Pass",
      "Bolan Pass",
      "Lowari Pass"
    ],
    "correctAnswer": 1,
    "explanation": "Khunjerab Pass (4,693 m) is the highest paved international border crossing in the world, linking Pakistan and China.",
    "subject": "General Knowledge"
  },
  {
    "id": 1245,
    "question": "Which currency is used in Pakistan?",
    "options": [
      "Dirham",
      "Riyal",
      "Pakistani Rupee (PKR)",
      "Taka"
    ],
    "correctAnswer": 2,
    "explanation": "The Pakistani Rupee (PKR / Rs.) is the official currency of Pakistan.",
    "subject": "General Knowledge"
  },
  {
    "id": 1246,
    "question": "Which neighbor shares Pakistan's eastern border?",
    "options": [
      "Iran",
      "Afghanistan",
      "China",
      "India"
    ],
    "correctAnswer": 3,
    "explanation": "India borders Pakistan to the east, Afghanistan to the west/northwest, Iran to the southwest, and China to the northeast.",
    "subject": "General Knowledge"
  },
  {
    "id": 1247,
    "question": "Which international organization, headquartered in New York, was founded in 1945 to maintain international peace and security?",
    "options": [
      "United Nations (UN)",
      "European Union (EU)",
      "SAARC",
      "NATO"
    ],
    "correctAnswer": 0,
    "explanation": "The United Nations (UN) was established on October 24, 1945, with headquarters in New York City.",
    "subject": "General Knowledge"
  },
  {
    "id": 1248,
    "question": "Which desert spans southeastern Punjab (Bahawalpur division) and adjoins the Thar Desert of Sindh?",
    "options": [
      "Kharan Desert",
      "Cholistan Desert (Rohi)",
      "Katpana Cold Desert",
      "Thal Desert"
    ],
    "correctAnswer": 1,
    "explanation": "The Cholistan Desert (locally called *Rohi*) covers southeastern Punjab around Bahawalpur and Derawar Fort.",
    "subject": "General Knowledge"
  },
  {
    "id": 1249,
    "question": "Who was the first Prime Minister of Pakistan?",
    "options": [
      "Khawaja Nazimuddin",
      "Muhammad Ali Bogra",
      "Liaquat Ali Khan",
      "Hussain Shaheed Suhrawardy"
    ],
    "correctAnswer": 2,
    "explanation": "Nawabzada Liaquat Ali Khan served as Pakistan's first Prime Minister from August 1947 until October 1951.",
    "subject": "General Knowledge"
  },
  {
    "id": 1250,
    "question": "Which city in Punjab is famous as the \"City of Saints\" (*Madinat-ul-Auliya*) and is renowned for mangoes and blue pottery?",
    "options": [
      "Rawalpindi",
      "Sargodha",
      "Gujrat",
      "Multan"
    ],
    "correctAnswer": 3,
    "explanation": "Multan in southern Punjab is celebrated as the City of Saints and for its mangoes and traditional blue-glazed ceramics.",
    "subject": "General Knowledge"
  }
];
