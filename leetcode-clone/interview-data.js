/* ==================== INTERVIEW PREP SEED DATA ==================== */
(function () {
  'use strict';

  const INTERVIEW_TOPICS = [
    { id: 'dsa', name: 'DSA', short: 'DSA', color: '#ffa116', desc: 'Synced with Striver 180 Master Patterns' },
    { id: 'cs', name: 'CS Fundamentals', short: 'CS', color: '#4da6ff', desc: 'OS, DBMS/SQL, Networks, OOP' },
    { id: 'lld', name: 'LLD / Machine Coding', short: 'LLD', color: '#b388ff', desc: 'Parking Lot, BookMyShow, LRU Cache, Splitwise' },
    { id: 'hld', name: 'HLD Basics', short: 'HLD', color: '#2cbb5d', desc: 'URL Shortener, Rate Limiter, Caching & Sharding' },
    { id: 'stack', name: 'Java / Spring / REST', short: 'Stack', color: '#ff7b72', desc: 'Core Java, Spring Boot, JPA, REST & Project Deep-Dives' },
    { id: 'hr', name: 'HR / Behavioral', short: 'HR', color: '#ffc01e', desc: 'STAR stories, Intro, Amazon Leadership Principles' }
  ];

  const COMPANY_TIERS = [
    { id: 'faang', label: 'Google / Amazon', short: 'FAANG' },
    { id: 'product', label: 'Product / Startup', short: 'Product' },
    { id: 'service', label: 'Service Company', short: 'Service' }
  ];

  const DAILY_ROTATION = [
    { day: 1, label: 'Mon', topicId: 'dsa', focus: 'Arrays, Strings & Hashing' },
    { day: 2, label: 'Tue', topicId: 'cs', focus: 'OS, DBMS/SQL & Networks' },
    { day: 3, label: 'Wed', topicId: 'dsa', focus: 'Two Pointers, Sliding Window & Binary Search' },
    { day: 4, label: 'Thu', topicId: 'stack', focus: 'Java, Spring Boot & REST' },
    { day: 5, label: 'Fri', topicId: 'lld', focus: 'LLD, Machine Coding & HLD Basics' },
    { day: 6, label: 'Sat', topicId: 'weekly', focus: 'Weekly Topic Test + Revision' },
    { day: 0, label: 'Sun', topicId: 'interview', focus: 'AI Interview Day (Full Mock)' }
  ];

  const WEEKLY_SYLLABUS = [
    { week: 1, title: 'Arrays, Hashing & Core OS', focusTopics: ['dsa', 'cs'], dsaModules: ['Arrays', 'Hashing', 'Strings'] },
    { week: 2, title: 'Two Pointers, Sliding Window & DBMS/SQL', focusTopics: ['dsa', 'cs'], dsaModules: ['Two Pointers', 'Sliding Window'] },
    { week: 3, title: 'Binary Search, Linked List & OOP/Java', focusTopics: ['dsa', 'stack'], dsaModules: ['Binary Search', 'Linked List'] },
    { week: 4, title: 'Stack/Queue, Trees & Spring Boot REST', focusTopics: ['dsa', 'stack'], dsaModules: ['Stack', 'Queue', 'Binary Trees'] },
    { week: 5, title: 'Heaps, Recursion & LLD Basics', focusTopics: ['dsa', 'lld'], dsaModules: ['Heaps', 'Recursion', 'Backtracking'] },
    { week: 6, title: 'Graphs, Networks & HLD Basics', focusTopics: ['dsa', 'hld'], dsaModules: ['Graphs'] },
    { week: 7, title: 'Dynamic Programming & Machine Coding', focusTopics: ['dsa', 'lld'], dsaModules: ['Dynamic Programming'] },
    { week: 8, title: 'Full Revision, System Design & HR STAR', focusTopics: ['dsa', 'hr'], dsaModules: ['Dynamic Programming', 'Graphs'] }
  ];

  const DIFFICULTY_LADDER = [
    { label: 'Weeks 1–4', preset: 'product', difficulty: 'Medium', desc: 'Product / Startup focus — build strong Medium consistency.' },
    { label: 'Weeks 5–6', preset: 'faang', difficulty: 'Medium-Hard', desc: 'Amazon-style preset — 2 DSA + Leadership Principles.' },
    { label: 'Weeks 7–8', preset: 'faang', difficulty: 'Hard', desc: 'Google-style preset — deep DSA + clean edge-case reasoning.' },
    { label: 'Weeks 9–10', preset: 'service', difficulty: 'Easy-Medium', desc: 'Speed & accuracy drill — aptitude, CS basics, HR polish.' }
  ];

  const SEED_QUESTIONS = [
    // ---- CS FUNDAMENTALS: OS ----
    {
      id: 'cs-os-1', topicId: 'cs', subtopic: 'OS', type: 'mcq', difficulty: 'Easy',
      companyTiers: ['faang', 'product', 'service'],
      title: 'Process vs Thread Memory Sharing',
      prompt: 'Which of the following is NOT shared among threads of the same process?',
      options: ['Heap memory', 'Global variables', 'Stack memory', 'Open file descriptors'],
      answerIndex: 2,
      answer: 'Each thread has its own stack (local variables & return addresses) and registers, while sharing heap, code, data, and open files.'
    },
    {
      id: 'cs-os-2', topicId: 'cs', subtopic: 'OS', type: 'mcq', difficulty: 'Medium',
      companyTiers: ['faang', 'product', 'service'],
      title: 'Deadlock Coffman Conditions',
      prompt: 'Which of the following is NOT one of the four necessary conditions for a deadlock?',
      options: ['Mutual Exclusion', 'Hold and Wait', 'Preemption', 'Circular Wait'],
      answerIndex: 2,
      answer: 'The four Coffman conditions are Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait.'
    },
    {
      id: 'cs-os-3', topicId: 'cs', subtopic: 'OS', type: 'theory', difficulty: 'Medium',
      companyTiers: ['faang', 'product'],
      title: 'Virtual Memory & Page Faults',
      prompt: 'Explain how virtual memory works with paging and what happens step-by-step during a page fault.',
      options: [],
      answer: 'CPU issues a virtual address → MMU checks TLB → if miss, checks page table → if valid bit = 0, traps to OS (page fault) → OS finds free frame (or evicts via LRU/Clock), loads page from disk, updates page table, and restarts instruction.'
    },
    {
      id: 'cs-os-4', topicId: 'cs', subtopic: 'OS', type: 'mcq', difficulty: 'Easy',
      companyTiers: ['product', 'service'],
      title: 'CPU Scheduling Starvation',
      prompt: 'Which scheduling algorithm is most prone to starvation for long processes?',
      options: ['Round Robin', 'FCFS', 'Shortest Job First (SJF)', 'FIFO'],
      answerIndex: 2,
      answer: 'SJF/SRTF can starve long jobs if short jobs keep arriving. Aging fixes starvation.'
    },

    // ---- CS FUNDAMENTALS: DBMS / SQL ----
    {
      id: 'cs-db-1', topicId: 'cs', subtopic: 'DBMS/SQL', type: 'mcq', difficulty: 'Easy',
      companyTiers: ['faang', 'product', 'service'],
      title: 'ACID Properties — Isolation',
      prompt: 'Which ACID property ensures concurrent transactions execute without interfering with each other?',
      options: ['Atomicity', 'Consistency', 'Isolation', 'Durability'],
      answerIndex: 2,
      answer: 'Isolation ensures intermediate states of one transaction are invisible to others, controlled by isolation levels (Read Committed, Repeatable Read, Serializable).'
    },
    {
      id: 'cs-db-2', topicId: 'cs', subtopic: 'DBMS/SQL', type: 'mcq', difficulty: 'Medium',
      companyTiers: ['faang', 'product'],
      title: 'Database Indexing Data Structure',
      prompt: 'Why do most relational databases use B+ Trees instead of Hash Indexes for range queries?',
      options: ['B+ Trees use less RAM always', 'B+ Trees keep leaf nodes sorted and linked', 'Hash indexes cannot handle equality', 'B+ Trees require no disk I/O'],
      answerIndex: 1,
      answer: 'B+ Tree leaf nodes are sorted and linked sequentially, making BETWEEN/ORDER BY/range scans fast in O(log n + k).'
    },
    {
      id: 'cs-db-3', topicId: 'cs', subtopic: 'DBMS/SQL', type: 'theory', difficulty: 'Medium',
      companyTiers: ['product', 'service'],
      title: 'Normalization (1NF → 3NF) vs Denormalization',
      prompt: 'Define 1NF, 2NF, 3NF briefly and explain when you would intentionally denormalize a table.',
      options: [],
      answer: '1NF: atomic values; 2NF: no partial dependency on composite key; 3NF: no transitive dependency on non-key columns. Denormalize for read-heavy dashboards/analytics to avoid expensive joins when write volume is lower.'
    },
    {
      id: 'cs-db-4', topicId: 'cs', subtopic: 'DBMS/SQL', type: 'theory', difficulty: 'Easy',
      companyTiers: ['product', 'service'],
      title: 'Second Highest Salary SQL Query',
      prompt: 'Write an SQL query to find the second highest distinct salary from an `Employee(id, salary)` table.',
      options: [],
      answer: 'SELECT MAX(salary) FROM Employee WHERE salary < (SELECT MAX(salary) FROM Employee);  (or using DENSE_RANK() OVER (ORDER BY salary DESC) = 2).'
    },

    // ---- CS FUNDAMENTALS: NETWORKS ----
    {
      id: 'cs-net-1', topicId: 'cs', subtopic: 'Networks', type: 'mcq', difficulty: 'Easy',
      companyTiers: ['faang', 'product', 'service'],
      title: 'TCP 3-Way Handshake',
      prompt: 'What is the exact sequence of flags in the TCP 3-way handshake?',
      options: ['SYN → ACK → SYN-ACK', 'SYN → SYN-ACK → ACK', 'ACK → SYN → FIN', 'FIN → ACK → SYN'],
      answerIndex: 1,
      answer: 'Client sends SYN, server replies SYN-ACK, client replies ACK to establish the reliable connection.'
    },
    {
      id: 'cs-net-2', topicId: 'cs', subtopic: 'Networks', type: 'mcq', difficulty: 'Medium',
      companyTiers: ['faang', 'product'],
      title: 'HTTP Status Codes',
      prompt: 'Which HTTP status code indicates the request succeeded and a new resource was created?',
      options: ['200 OK', '201 Created', '204 No Content', '304 Not Modified'],
      answerIndex: 1,
      answer: '201 Created is standard for successful POST requests creating a resource (often paired with a Location header).'
    },
    {
      id: 'cs-net-3', topicId: 'cs', subtopic: 'Networks', type: 'theory', difficulty: 'Medium',
      companyTiers: ['faang', 'product', 'service'],
      title: 'What Happens When You Type a URL in the Browser?',
      prompt: 'Walk through the lifecycle from pressing Enter on https://example.com to page render.',
      options: [],
      answer: 'DNS lookup (cache → resolver → authoritative) → TCP 3-way handshake → TLS handshake → HTTP GET request → server routing & DB/cache → HTTP response → browser parses HTML/CSS/JS, builds DOM/CSSOM, renders.'
    },

    // ---- CS FUNDAMENTALS: OOP ----
    {
      id: 'cs-oop-1', topicId: 'cs', subtopic: 'OOP', type: 'mcq', difficulty: 'Easy',
      companyTiers: ['product', 'service'],
      title: 'Compile-time vs Runtime Polymorphism',
      prompt: 'Method overriding in Java/C++ is an example of:',
      options: ['Encapsulation', 'Runtime polymorphism', 'Compile-time polymorphism', 'Multiple inheritance'],
      answerIndex: 1,
      answer: 'Overriding uses dynamic method dispatch (vtable) at runtime; overloading is resolved at compile time.'
    },
    {
      id: 'cs-oop-2', topicId: 'cs', subtopic: 'OOP', type: 'theory', difficulty: 'Medium',
      companyTiers: ['faang', 'product'],
      title: 'SOLID Principles Overview',
      prompt: 'Explain the 5 SOLID principles with one quick real-world example each.',
      options: [],
      answer: 'S: Single Responsibility (one reason to change); O: Open/Closed (extend via strategy, do not edit core); L: Liskov Substitution (subtypes drop-in safe); I: Interface Segregation (small focused interfaces); D: Dependency Inversion (depend on abstractions, inject via constructor).'
    },

    // ---- LLD / MACHINE CODING ----
    {
      id: 'lld-1', topicId: 'lld', subtopic: 'LLD', type: 'theory', difficulty: 'Medium',
      companyTiers: ['faang', 'product'],
      title: 'Design a Parking Lot',
      prompt: 'Design classes, enums, and spot-allocation strategy for a multi-floor parking lot supporting Bike, Car, and Truck.',
      options: [],
      answer: 'Core entities: ParkingLot, Floor, ParkingSpot (size, occupied), Vehicle, Ticket, Gate, PricingStrategy (hourly/flat), SpotAssignmentStrategy (nearest/lowest floor). Use synchronized/lock per spot to prevent double booking.'
    },
    {
      id: 'lld-2', topicId: 'lld', subtopic: 'LLD', type: 'theory', difficulty: 'Medium',
      companyTiers: ['faang', 'product'],
      title: 'Design BookMyShow (Seat Locking)',
      prompt: 'How would you model Movies, Shows, Seats, and prevent two users from booking the exact same seat concurrently?',
      options: [],
      answer: 'Entities: City, Theater, Screen, Seat, Show, ShowSeat (status: AVAILABLE/LOCKED/BOOKED), Booking. Seat locking: temporary lock with TTL (e.g. 10 min) via DB row lock / optimistic version column or Redis SETNX before payment confirmation.'
    },
    {
      id: 'lld-3', topicId: 'lld', subtopic: 'LLD', type: 'coding', difficulty: 'Medium',
      companyTiers: ['faang', 'product'],
      title: 'Implement Thread-Safe LRU Cache',
      prompt: 'Implement `get(key)` and `put(key, value)` in O(1) time using a HashMap + Doubly Linked List. Discuss thread-safety.',
      options: [],
      answer: 'HashMap<Key, Node> + Doubly Linked List with dummy head/tail. On get/put, move node to MRU head; on overflow, evict tail. For thread safety: ReentrantLock / synchronized wrapper or segmented locking.'
    },
    {
      id: 'lld-4', topicId: 'lld', subtopic: 'LLD', type: 'theory', difficulty: 'Medium',
      companyTiers: ['product'],
      title: 'Design Splitwise (Expense Sharing)',
      prompt: 'Support EQUAL, EXACT, and PERCENT splits plus a simplified debt summary between users.',
      options: [],
      answer: 'Entities: User, Group, Expense, Split (abstract → Equal/Exact/Percent), BalanceSheet (Map<User, Map<User, Double>>). Validate split sums before recording; simplify debts with min-cash-flow greedy heap.'
    },

    // ---- HLD BASICS ----
    {
      id: 'hld-1', topicId: 'hld', subtopic: 'HLD', type: 'theory', difficulty: 'Medium',
      companyTiers: ['faang', 'product'],
      title: 'Design a URL Shortener (bit.ly)',
      prompt: 'Cover APIs, short-code generation, DB choice, caching, and 301 vs 302 redirects.',
      options: [],
      answer: 'POST /shorten, GET /:code. Generate Base62 code from auto-increment/KGS ID (6–7 chars = trillions of URLs). Cache hot mappings in Redis (read-heavy). Use 302 for analytics tracking vs 301 for browser caching.'
    },
    {
      id: 'hld-2', topicId: 'hld', subtopic: 'HLD', type: 'theory', difficulty: 'Medium',
      companyTiers: ['faang', 'product'],
      title: 'Design a Rate Limiter',
      prompt: 'Compare Token Bucket, Leaky Bucket, Fixed Window, and Sliding Window Counter. Where do you store counters?',
      options: [],
      answer: 'Token Bucket allows smooth bursts (great for APIs). Sliding Window Counter avoids boundary spikes with low memory. In distributed setups store counters in Redis using atomic Lua scripts / INCR+EXPIRE and return HTTP 429.'
    },
    {
      id: 'hld-3', topicId: 'hld', subtopic: 'HLD', type: 'mcq', difficulty: 'Easy',
      companyTiers: ['faang', 'product', 'service'],
      title: 'Cache-Aside Pattern',
      prompt: 'In the Cache-Aside (Lazy Loading) pattern, what happens on a cache miss?',
      options: ['App returns 404', 'App reads from DB, writes to cache, and returns data', 'Cache automatically queries the DB', 'DB pushes updates to cache asynchronously'],
      answerIndex: 1,
      answer: 'In Cache-Aside, the application handles both reads and writes: on miss, fetch from DB, populate cache with TTL, and return.'
    },

    // ---- JAVA / SPRING BOOT / REST ----
    {
      id: 'st-java-1', topicId: 'stack', subtopic: 'Java', type: 'mcq', difficulty: 'Medium',
      companyTiers: ['faang', 'product', 'service'],
      title: 'HashMap Internal Working (Java 8+)',
      prompt: 'What happens in a Java 8+ HashMap when a bucket reaches the treeify threshold (8) and table capacity >= 64?',
      options: ['Bucket is dropped', 'Linked list converts to a Red-Black Tree', 'HashMap throws an exception', 'All keys re-hash to strings'],
      answerIndex: 1,
      answer: 'Java 8 converts long collision chains (≥8 nodes, capacity ≥64) from a LinkedList to a Red-Black Tree, lowering worst-case lookup from O(n) to O(log n).'
    },
    {
      id: 'st-java-2', topicId: 'stack', subtopic: 'Java', type: 'theory', difficulty: 'Medium',
      companyTiers: ['product', 'service'],
      title: 'equals() and hashCode() Contract',
      prompt: 'Why must you override `hashCode()` whenever you override `equals()` in Java?',
      options: [],
      answer: 'Hash-based collections (HashMap, HashSet) check hashCode() first to pick a bucket, then equals(). Equal objects with different hashCodes break lookups and allow duplicates.'
    },
    {
      id: 'st-spring-1', topicId: 'stack', subtopic: 'Spring Boot', type: 'mcq', difficulty: 'Easy',
      companyTiers: ['product', 'service'],
      title: 'Dependency Injection — Best Practice',
      prompt: 'Which type of Dependency Injection is recommended in Spring Boot for immutability and easier unit testing?',
      options: ['Field injection (@Autowired on field)', 'Constructor injection', 'Static setter injection', 'Reflection lookup'],
      answerIndex: 1,
      answer: 'Constructor injection allows `final` fields, guarantees required dependencies exist at creation, and simplifies mocking in unit tests without starting Spring context.'
    },
    {
      id: 'st-spring-2', topicId: 'stack', subtopic: 'Spring Boot', type: 'theory', difficulty: 'Medium',
      companyTiers: ['product', 'service'],
      title: 'JPA N+1 Query Problem',
      prompt: 'What causes the N+1 problem in Spring Data JPA / Hibernate, and how do you fix it?',
      options: [],
      answer: 'Fetching N parent rows (1 query) and then lazily loading a child collection per row triggers N extra queries. Fix using `JOIN FETCH`, `@EntityGraph`, or batch fetching.'
    },
    {
      id: 'st-rest-1', topicId: 'stack', subtopic: 'REST', type: 'mcq', difficulty: 'Easy',
      companyTiers: ['product', 'service'],
      title: 'HTTP Idempotency',
      prompt: 'Which of these HTTP methods is NOT idempotent?',
      options: ['GET', 'PUT', 'DELETE', 'POST'],
      answerIndex: 3,
      answer: 'GET, PUT, and DELETE produce the same server state when repeated. POST typically creates a new resource on each call.'
    },
    {
      id: 'st-proj-1', topicId: 'stack', subtopic: 'Project Deep-Dive', type: 'theory', difficulty: 'Medium',
      companyTiers: ['faang', 'product', 'service'],
      title: 'Project Architecture & Hardest Bug',
      prompt: 'Walk through your strongest project: architecture diagram, bottleneck you hit, one tradeoff you made, and how you would scale it 10x.',
      options: [],
      answer: 'Structure: Problem → Architecture (API, DB, Auth, Cache) → Metrics/Scale → Hardest bug (root cause + fix) → Tradeoff (e.g. consistency vs latency) → What you would improve next.'
    },

    // ---- HR / BEHAVIORAL ----
    {
      id: 'hr-1', topicId: 'hr', subtopic: 'Behavioral', type: 'theory', difficulty: 'Easy',
      companyTiers: ['faang', 'product', 'service'],
      title: 'Tell Me About Yourself (90s Pitch)',
      prompt: 'Deliver a crisp 60–90 second pitch covering background, key project/tech stack, impact, and why SDE-1 at this company.',
      options: [],
      answer: 'Present (stack + current work) → Past (1–2 measurable project/internship outcomes) → Future (why this role/company specifically).'
    },
    {
      id: 'hr-2', topicId: 'hr', subtopic: 'STAR', type: 'theory', difficulty: 'Medium',
      companyTiers: ['faang', 'product'],
      title: 'Ownership / Tight Deadline (STAR)',
      prompt: 'Tell me about a time you faced a tight deadline or unclear requirement and still delivered.',
      options: [],
      answer: 'Use STAR: Situation (context & stakes), Task (your responsibility), Action (specific decisions you drove — prioritization, communication, testing), Result (quantified outcome + lesson learned).'
    },
    {
      id: 'hr-3', topicId: 'hr', subtopic: 'Leadership Principles', type: 'theory', difficulty: 'Medium',
      companyTiers: ['faang'],
      title: 'Disagree and Commit / Conflict Resolution',
      prompt: 'Describe a technical disagreement with a teammate or mentor. How did you handle it?',
      options: [],
      answer: 'Show data-driven discussion, listening to the other side, proposing a small benchmark/prototype, and committing cleanly once the decision was made.'
    },

    // ---- APTITUDE (SERVICE PRESET) ----
    {
      id: 'apt-1', topicId: 'cs', subtopic: 'Aptitude', type: 'mcq', difficulty: 'Easy',
      companyTiers: ['service'],
      title: 'Time & Work Quick Drill',
      prompt: 'A completes a task in 12 days and B in 18 days. Working together, how many days will they take?',
      options: ['6.5 days', '7.2 days', '8 days', '15 days'],
      answerIndex: 1,
      answer: 'Combined rate = 1/12 + 1/18 = 5/36 per day → 36/5 = 7.2 days.'
    },
    {
      id: 'apt-2', topicId: 'cs', subtopic: 'Aptitude', type: 'mcq', difficulty: 'Easy',
      companyTiers: ['service'],
      title: 'Time Complexity of Nested Loop',
      prompt: 'What is the time complexity of `for (i = 1; i <= n; i *= 2) for (j = 0; j < n; j++)`?',
      options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'],
      answerIndex: 1,
      answer: 'Outer loop runs O(log n) times, inner loop runs n times → O(n log n).'
    },

    // ---- APPLE SDE-1 TARGETED: UML, DESIGN PATTERNS, ML ----
    {
      id: 'ap-uml-1', topicId: 'lld', subtopic: 'UML', type: 'mcq', difficulty: 'Medium',
      companyTiers: ['faang', 'product'],
      title: 'UML Composition vs Aggregation',
      prompt: 'In a UML class diagram, which relationship means the child object CANNOT exist independently if the parent is destroyed?',
      options: ['Association', 'Aggregation', 'Composition', 'Dependency'],
      answerIndex: 2,
      answer: 'Composition (filled diamond) represents strong ownership & lifecycle dependency (e.g. House → Rooms). Aggregation (hollow diamond) allows independent lifecycles (e.g. Team → Players).'
    },
    {
      id: 'ap-dp-1', topicId: 'lld', subtopic: 'Design Patterns', type: 'mcq', difficulty: 'Medium',
      companyTiers: ['faang', 'product'],
      title: 'Strategy vs Factory Pattern',
      prompt: 'You need to swap pricing/sorting algorithms dynamically at runtime without changing client code. Which pattern fits best?',
      options: ['Singleton', 'Factory', 'Strategy', 'Prototype'],
      answerIndex: 2,
      answer: 'Strategy encapsulates interchangeable algorithms behind a common interface so behavior can be swapped cleanly at runtime.'
    },
    {
      id: 'ap-ml-1', topicId: 'cs', subtopic: 'ML', type: 'mcq', difficulty: 'Medium',
      companyTiers: ['faang', 'product'],
      title: 'Bias-Variance Tradeoff',
      prompt: 'A model gets 99% training accuracy but only 62% validation accuracy. What is this issue and which fix helps?',
      options: ['Underfitting — increase model complexity', 'Overfitting — add regularization / more data', 'Data leakage — remove validation set', 'High bias — remove features'],
      answerIndex: 1,
      answer: 'Large gap between train and validation accuracy indicates overfitting (high variance). Fix with L1/L2 regularization, dropout, pruning, cross-validation, or more training data.'
    },
    {
      id: 'ap-ml-2', topicId: 'cs', subtopic: 'ML', type: 'theory', difficulty: 'Medium',
      companyTiers: ['faang', 'product'],
      title: 'Precision vs Recall Tradeoff',
      prompt: 'For spam detection vs fraud/cancer detection, which metric matters more (Precision or Recall) and why?',
      options: [],
      answer: 'Spam detection favors high Precision (avoid blocking real emails). Fraud/cancer detection favors high Recall (avoid missing real positives). Use F1 score to balance both on imbalanced datasets.'
    }
  ];

  const MOCK_PRESETS = [
    {
      id: 'amazon_oa',
      name: 'Amazon OA',
      tier: 'faang',
      durationMin: 90,
      badge: 'FAANG',
      desc: '2 Medium-Hard DSA coding problems + 2 LP/CS checks under strict 90-min clock.',
      config: { dsaCount: 2, dsaDiff: ['Medium', 'Hard'], otherTopics: ['cs', 'hr'], otherCount: 2 }
    },
    {
      id: 'google_hard',
      name: 'Google Round',
      tier: 'faang',
      durationMin: 90,
      badge: 'FAANG',
      desc: '1 Hard DSA problem (deep edge cases + complexity) + 1 HLD/LLD follow-up.',
      config: { dsaCount: 1, dsaDiff: ['Hard'], otherTopics: ['lld', 'hld'], otherCount: 1 }
    },
    {
      id: 'service_mix',
      name: 'Service Company',
      tier: 'service',
      durationMin: 90,
      badge: 'Service',
      desc: 'Aptitude + Easy DSA + CS basics + Java/Spring + HR quick-fire.',
      config: { dsaCount: 1, dsaDiff: ['Easy', 'Medium'], otherTopics: ['cs', 'stack', 'hr'], otherCount: 6 }
    }
  ];

  const INTERVIEW_DURATIONS = [
    { id: 90, label: '90 min (Express)', budgets: [10, 25, 20, 15, 10, 10] },
    { id: 180, label: '180 min (Full SDE-1)', budgets: [20, 45, 45, 30, 25, 15] },
    { id: 240, label: '240 min (Marathon)', budgets: [25, 60, 60, 40, 35, 20] }
  ];

  const INTERVIEW_ROUNDS_META = [
    { key: 'resume', label: 'Resume Deep-Dive', rubricKey: 'communication' },
    { key: 'dsa1', label: 'DSA 1 (Week Topic)', rubricKey: 'dsa' },
    { key: 'dsa2', label: 'DSA 2 (Weak Topic / Hard)', rubricKey: 'problemSolving' },
    { key: 'cs_stack', label: 'CS + Java / Spring Boot', rubricKey: 'csStack' },
    { key: 'lld_hld', label: 'LLD / HLD Basics', rubricKey: 'lldHld' },
    { key: 'hr', label: 'HR / STAR Behavioral', rubricKey: 'communication' }
  ];

  const RUBRIC_DIMENSIONS = [
    { key: 'dsa', label: 'DSA Correctness & Complexity', weight: 0.30 },
    { key: 'problemSolving', label: 'Problem Solving & Approach', weight: 0.20 },
    { key: 'csStack', label: 'CS + Java / Spring Depth', weight: 0.20 },
    { key: 'lldHld', label: 'LLD / HLD Design', weight: 0.15 },
    { key: 'communication', label: 'Communication & STAR', weight: 0.15 }
  ];

  const APPLE_SDE1_PLAN = {
    title: 'Apple SDE-1 Interview Prep (1.5 Years Experience)',
    subtitle: 'Topic-wise structured roadmap aligned with your exact Mon–Sun weekly schedule — calibrated for 1.5 yrs experience (deep fundamentals, clean LLD/OOP, real production tradeoffs).',
    schedule: [
      {
        day: 1,
        dayLabel: 'सोमवार (Mon)',
        focus: 'DBMS फंडामेंटल्स + OOPS फंडामेंटल्स',
        items: [
          { id: 'ap-mon-1', topic: 'DBMS', title: 'ER Modeling, Keys (PK/FK/Candidate/Composite) & Normalization (1NF–BCNF)', depth: '1.5 yr: schema design tradeoffs & denormalization' },
          { id: 'ap-mon-2', topic: 'DBMS', title: 'SQL Joins, Group By/Having, Subqueries, Window Functions (RANK, DENSE_RANK, LAG/LEAD)', depth: 'Practice top-N per group & duplicate detection queries' },
          { id: 'ap-mon-3', topic: 'OOPS', title: '4 Pillars: Encapsulation, Abstraction, Inheritance, Polymorphism (Compile vs Runtime)', depth: 'Java/C++ vtable & dynamic dispatch internals' },
          { id: 'ap-mon-4', topic: 'OOPS', title: 'Abstract Class vs Interface, Composition over Inheritance, Access Modifiers', depth: 'When to pick which in real Spring/Java services' }
        ]
      },
      {
        day: 2,
        dayLabel: 'मंगलवार (Tue)',
        focus: 'OS + SOLID प्रिंसिपल्स',
        items: [
          { id: 'ap-tue-1', topic: 'OS', title: 'Process vs Thread, Context Switching, IPC (Pipes, Shared Memory, Sockets)', depth: 'Memory layout: Stack, Heap, Text, Data' },
          { id: 'ap-tue-2', topic: 'OS', title: 'CPU Scheduling, Deadlocks (4 Coffman conditions, Banker’s, prevention)', depth: 'Real mutex/lock ordering bugs from prod' },
          { id: 'ap-tue-3', topic: 'OS', title: 'Concurrency: Mutex vs Semaphore, Race Conditions, Virtual Memory, Paging & TLB', depth: 'Page faults, thrashing, LRU eviction' },
          { id: 'ap-tue-4', topic: 'SOLID', title: 'S, O, L, I, D with real refactoring examples (before vs after)', depth: 'Show how SOLID reduces coupling & eases unit testing' }
        ]
      },
      {
        day: 3,
        dayLabel: 'बुधवार (Wed)',
        focus: 'CN + UML एंड क्लास डिज़ाइन',
        items: [
          { id: 'ap-wed-1', topic: 'CN', title: 'OSI vs TCP/IP Model, TCP 3-Way Handshake, Flow & Congestion Control', depth: 'TCP vs UDP tradeoffs for latency-sensitive apps' },
          { id: 'ap-wed-2', topic: 'CN', title: 'DNS Resolution, HTTP/1.1 vs HTTP/2 vs HTTP/3, HTTPS & TLS Handshake', depth: 'Full lifecycle of typing a URL in the browser' },
          { id: 'ap-wed-3', topic: 'UML', title: 'Class Diagrams: Association, Aggregation, Composition, Dependency, Inheritance', depth: 'Draw crisp relationships with cardinality (1..*, 1..1)' },
          { id: 'ap-wed-4', topic: 'Class Design', title: 'Sequence Diagrams & Entity Modeling (E-commerce / Notification / Cab Booking)', depth: 'Separate nouns (entities) vs verbs (services/strategies)' }
        ]
      },
      {
        day: 4,
        dayLabel: 'गुरुवार (Thu)',
        focus: 'DBMS (Advanced) + डिज़ाइन पैटर्न',
        items: [
          { id: 'ap-thu-1', topic: 'DBMS', title: 'ACID Properties, Isolation Levels (Dirty/Non-repeatable/Phantom reads), MVCC', depth: 'Read Committed vs Repeatable Read vs Serializable' },
          { id: 'ap-thu-2', topic: 'DBMS', title: 'Indexing: B+ Tree vs Hash, Clustered vs Non-Clustered, Composite Index Order', depth: 'EXPLAIN plans, slow query debugging, N+1 problem' },
          { id: 'ap-thu-3', topic: 'Design Patterns', title: 'Creational: Singleton (double-checked locking), Factory, Abstract Factory, Builder', depth: 'Thread-safety & when NOT to overuse Singleton' },
          { id: 'ap-thu-4', topic: 'Design Patterns', title: 'Structural & Behavioral: Adapter, Decorator, Facade, Strategy, Observer, State', depth: 'Map each pattern to JDK / Spring Boot usage' }
        ]
      },
      {
        day: 5,
        dayLabel: 'शुक्रवार (Fri)',
        focus: 'Java फंडामेंटल्स + LLD',
        items: [
          { id: 'ap-fri-1', topic: 'Java', title: 'JVM Memory (Heap/Stack/Metaspace), GC (G1/ZGC basics), String Pool & Immutability', depth: 'equals() & hashCode() contract + memory leak signs' },
          { id: 'ap-fri-2', topic: 'Java', title: 'Collections Internals: HashMap (Java 8 treeify), ConcurrentHashMap, ArrayList vs LinkedList', depth: 'Comparable vs Comparator, Streams & Optional' },
          { id: 'ap-fri-3', topic: 'Java', title: 'Multithreading: synchronized, volatile, ReentrantLock, ExecutorService, CompletableFuture', depth: '1.5 yr: thread pool sizing & avoiding deadlocks' },
          { id: 'ap-fri-4', topic: 'LLD', title: 'LLD Approach: Requirements → Entities → APIs → Patterns → Concurrency → Edge Cases', depth: 'Walk through Parking Lot & Rate Limiter design' }
        ]
      },
      {
        day: 6,
        dayLabel: 'शनिवार (Sat)',
        focus: 'CN (Advanced) + ML + LLD कोडिंग',
        items: [
          { id: 'ap-sat-1', topic: 'CN', title: 'REST API Design, Cookies vs Sessions vs JWT, CORS, Load Balancing & Proxies', depth: 'Status codes, idempotency, retries & backoff' },
          { id: 'ap-sat-2', topic: 'ML', title: 'ML Basics: Supervised vs Unsupervised, Bias-Variance, Overfitting & Regularization', depth: 'Evaluation metrics: Precision, Recall, F1, ROC-AUC' },
          { id: 'ap-sat-3', topic: 'ML', title: 'Core Algorithms Overview: Linear/Logistic Regression, Trees/Random Forest, K-Means, Gradient Descent', depth: 'Explain intuition & real feature-engineering tradeoffs' },
          { id: 'ap-sat-4', topic: 'LLD Coding', title: 'Hands-on Machine Coding: Thread-Safe LRU Cache / Splitwise / BookMyShow Seat Lock', depth: 'Clean interfaces, modular classes, unit-testable code' }
        ]
      },
      {
        day: 7,
        dayLabel: 'रविवार (Sun)',
        focus: 'रिवीजन + मॉक इंटरव्यू',
        items: [
          { id: 'ap-sun-1', topic: 'Revision', title: 'Weak-Topic Revision (Spaced Queue + Revisit tags from Mon–Sat)', depth: 'Clear all items with <60% accuracy' },
          { id: 'ap-sun-2', topic: 'DSA Review', title: 'Revise 3–5 high-signal DSA patterns (Arrays, Graphs, DP, Binary Search)', depth: 'Focus on complexity & dry-run clarity' },
          { id: 'ap-sun-3', topic: 'Mock Interview', title: 'Full Apple-style SDE-1 Mock (Resume Deep-Dive + 2 DSA + CS/Java/LLD + HR)', depth: 'Track hints used, timing & rubric verdict' },
          { id: 'ap-sun-4', topic: 'Post-Mortem', title: 'Log mistakes, update 1–2 STAR stories & plan next week’s weak topics', depth: 'Prepare concrete production metrics from your 1.5 yrs' }
        ]
      }
    ],
    experienceTips: [
      'Apple SDE-1 (1.5 Yrs): Fundamentals matter deeply — expect "why does it work internally?" follow-ups on OS, DBMS, CN, and Java.',
      'Explain your own projects with metrics: latency, throughput, bugs fixed, and one tradeoff you would redesign today.',
      'In LLD rounds: write clean, extensible code with clear separation of concerns instead of cramming everything in one class.',
      'Keep communication crisp: clarify assumptions first, state brute-force briefly, then optimize with time/space complexity.'
    ]
  };

  window.INTERVIEW_DATA = {
    INTERVIEW_TOPICS,
    COMPANY_TIERS,
    DAILY_ROTATION,
    WEEKLY_SYLLABUS,
    DIFFICULTY_LADDER,
    SEED_QUESTIONS,
    MOCK_PRESETS,
    INTERVIEW_DURATIONS,
    INTERVIEW_ROUNDS_META,
    RUBRIC_DIMENSIONS,
    APPLE_SDE1_PLAN
  };
})();
