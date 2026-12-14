export const FLAGSHIP_PROJECTS = [
  {
    id: 'employee-management-system',
    number: '01',
    title: 'Employee Management System',
    category: 'Java & Relational Database Application',
    shortDescription:
      'A CRUD-based employee management application designed to manage employee records reliably.',
    technologies: ['Java', 'OOP', 'JDBC', 'MySQL', 'SQL'],
    features: [
      'Add employees with structured details and validation',
      'View employee records in an organized tabular flow',
      'Update existing employee information accurately',
      'Delete employee records safely by identifier',
    ],
    githubUrl: null, // Replace with real repository URL when published
    schematicType: 'crud-db',
    details: {
      problemStatement:
        'Manual or scattered record tracking makes adding, updating, searching, and removing employee entries error-prone and slow.',
      objective:
        'Design and build a structured Java CRUD application backed by a relational database to keep employee records consistent and easy to maintain.',
      architecture: [
        'Model Layer: Employee entity class encapsulating fields, constructors, and getters/setters.',
        'Database Connectivity: JDBC connection helper managing MySQL driver setup and connection lifecycle.',
        'Operations Layer: Dedicated methods for Create, Read, Update, and Delete SQL execution.',
        'Interaction Flow: Menu-driven workflow validating inputs before executing database statements.',
      ],
      challenges: [
        'Handling non-existent employee IDs gracefully during update and delete operations.',
        'Preventing invalid input formats from breaking database queries.',
        'Ensuring database connections and statements close cleanly after every operation.',
      ],
      futureImprovements: [
        'Add role-based search filters and sorting by department.',
        'Build a web interface using HTML, CSS, and JavaScript or a Java backend framework.',
        'Introduce automated unit tests for CRUD service methods.',
      ],
      screenshotNote:
        'Architectural schematic displayed above. Actual application screenshots can be added in src/assets/ and linked in src/data/projects.js.',
    },
  },
  {
    id: 'library-management-system',
    number: '02',
    title: 'Library Management System',
    category: 'Structured Record & Inventory Application',
    shortDescription:
      'A library application designed to organize book and library records with clear categorization and tracking.',
    technologies: ['Java', 'OOP', 'SQL', 'MySQL', 'JDBC'],
    features: [
      'Organize and store book catalog entries systematically',
      'Track book availability and library records',
      'Search and retrieve book entries cleanly',
      'Update and maintain structured inventory data',
    ],
    githubUrl: null, // Replace with real repository URL when published
    schematicType: 'library-catalog',
    details: {
      problemStatement:
        'Tracking books, availability status, and member records manually quickly leads to misplaced entries and inconsistent inventory counts.',
      objective:
        'Build a reliable library record management application using Object-Oriented Programming and structured SQL storage to keep catalog data organized.',
      architecture: [
        'Domain Classes: Book and Library management abstractions structured around OOP principles.',
        'Catalog Operations: Adding new books, querying available titles, and updating record states.',
        'Persistence Layer: Relational MySQL tables storing book identifiers, metadata, and status.',
        'Validation Layer: Guarding against duplicate book entries and invalid record updates.',
      ],
      challenges: [
        'Designing clean table structures that keep book records easy to query and update.',
        'Maintaining consistent availability states across catalog updates.',
        'Structuring the codebase cleanly so new library features can be added without rewriting core logic.',
      ],
      futureImprovements: [
        'Add due-date notifications and overdue record tracking.',
        'Support multi-criteria search by author, category, and availability.',
        'Export catalog summaries for administrative review.',
      ],
      screenshotNote:
        'Architectural schematic displayed above. Actual application screenshots can be added in src/assets/ and linked in src/data/projects.js.',
    },
  },
  {
    id: 'voice-based-digital-payment-simulation',
    number: '03',
    title: 'Voice-Based Digital Payment Simulation',
    category: 'Python Interactive Simulation',
    shortDescription:
      'A Python-based voice-controlled payment simulation designed around voice commands, authentication and transaction confirmation.',
    technologies: ['Python Basics', 'Voice Input Logic', 'Authentication Flow', 'Simulation'],
    features: [
      'Voice command input recognition flow',
      'User authentication concept before sensitive actions',
      'Balance checking via guided prompts',
      'Payment simulation with explicit transaction confirmation',
    ],
    githubUrl: null, // Replace with real repository URL when published
    schematicType: 'voice-payment',
    details: {
      problemStatement:
        'Exploring how hands-free voice interactions can guide users safely through sensitive financial workflows without sacrificing confirmation clarity.',
      objective:
        'Simulate an end-to-end voice-controlled digital payment experience in Python that enforces authentication and explicit confirmation steps.',
      architecture: [
        'Voice Input Handler: Captures spoken commands and maps them to supported actions.',
        'Authentication Gate: Verifies user identity before exposing balance or payment simulation.',
        'Balance & Transaction Engine: Simulates balance checks and validates transfer amounts.',
        'Confirmation Loop: Requires explicit user confirmation prior to completing simulated payment.',
      ],
      challenges: [
        'Handling unclear or unrecognized voice commands without crashing the interaction loop.',
        'Keeping the step-by-step confirmation flow natural yet strict enough to avoid accidental actions.',
        'Validating simulated balance limits before confirming a transaction.',
      ],
      futureImprovements: [
        'Improve command matching tolerance for natural phrasing variations.',
        'Persist simulated transaction history in a lightweight database.',
        'Add multi-language voice prompt support for broader accessibility.',
      ],
      screenshotNote:
        'Architectural schematic displayed above. Actual simulation output captures can be added in src/assets/ and linked in src/data/projects.js.',
    },
  },
];

export const TECHNICAL_ARCHIVE = [
  {
    id: 'java-oop-practice',
    index: '01',
    title: 'Java OOP Practice',
    subtitle: 'Core Language Foundations',
    summary:
      'Focused exercises modeling real-world entities using classes, constructors, encapsulation, inheritance, method overriding, and polymorphism.',
    tags: ['Java', 'OOP', 'IntelliJ IDEA'],
    focusPoints: [
      'Encapsulating state with clean constructors and access modifiers',
      'Designing class hierarchies and reusable interfaces',
      'Practicing exception handling and modular method design',
    ],
  },
  {
    id: 'jdbc-exercises',
    index: '02',
    title: 'JDBC Exercises',
    subtitle: 'Java-to-Database Connectivity',
    summary:
      'Hands-on modules connecting Java applications to MySQL databases using JDBC drivers, Statement/PreparedStatement, and ResultSet traversal.',
    tags: ['Java', 'JDBC', 'MySQL'],
    focusPoints: [
      'Configuring MySQL JDBC connections cleanly',
      'Parameterizing queries with PreparedStatement',
      'Mapping ResultSet rows back into Java objects',
    ],
  },
  {
    id: 'sql-queries',
    index: '03',
    title: 'SQL Queries',
    subtitle: 'Relational Query Practice',
    summary:
      'Structured SQL query drills covering filtering, sorting, aggregations, joins, constraints, and schema refinement in MySQL Workbench.',
    tags: ['SQL', 'MySQL', 'MySQL Workbench'],
    focusPoints: [
      'SELECT filtering with WHERE, ORDER BY, GROUP BY, and HAVING',
      'Multi-table JOINs and foreign key relationships',
      'Schema creation with primary keys and integrity constraints',
    ],
  },
  {
    id: 'dsa-implementations',
    index: '04',
    title: 'DSA Implementations',
    subtitle: 'Algorithmic Problem Solving',
    summary:
      'Practice implementations of foundational data structures and algorithms to build strong problem-solving intuition and dry-run accuracy.',
    tags: ['Java', 'DSA', 'Algorithms'],
    focusPoints: [
      'Arrays, strings, linked structures, stacks, and queues',
      'Searching and sorting fundamentals with edge-case testing',
      'Step-by-step complexity analysis and clean loop invariants',
    ],
  },
  {
    id: 'java-crud-exercises',
    index: '05',
    title: 'Java CRUD Exercises',
    subtitle: 'Record Lifecycle Practice',
    summary:
      'Console and database-backed Create, Read, Update, and Delete drills reinforcing input validation and clean user menu loops.',
    tags: ['Java', 'CRUD', 'OOP'],
    focusPoints: [
      'Structured menu-driven CLI interaction',
      'Validating user inputs before mutating stored records',
      'Separating display formatting from data operations',
    ],
  },
  {
    id: 'database-exercises',
    index: '06',
    title: 'Database Exercises',
    subtitle: 'Schema & Data Modeling',
    summary:
      'Database design exercises normalizing academic and business entities such as employees, books, and records into coherent MySQL schemas.',
    tags: ['MySQL', 'Database Design', 'SQL'],
    focusPoints: [
      'Identifying entities, attributes, and primary/foreign keys',
      'Reducing duplicate data through normalized table design',
      'Testing data integrity with realistic insert/update cases',
    ],
  },
];
