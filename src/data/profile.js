export const PROFILE = {
  initials: 'S.',
  name: 'Santhosh',
  title: 'Java Developer',
  identity: 'Aspiring Java Developer / Software Engineer',
  location: 'Vijayawada, Andhra Pradesh, India',
  education: {
    degree: 'B.Tech Computer Science and Engineering',
    college: 'DVR & Dr HS MIC College of Technology',
    aggregate: '8.5',
    aggregateContext: 'Academic Aggregate: 8.5',
  },
  careerGoal:
    'To start my career as a software engineer and build useful, reliable software applications.',
  heroDescription:
    "I'm a computer science student passionate about Java development, problem-solving and building meaningful software applications.",
  roles: ['Software Developer', 'Problem Solver', 'Application Builder'],
  strengths: [
    {
      title: 'Quick Learner',
      detail: 'Picks up new programming concepts, tools, and database workflows rapidly through hands-on practice.',
    },
    {
      title: 'Adaptable',
      detail: 'Comfortable switching between backend logic in Java, SQL schema design, and foundational web or Python tasks.',
    },
    {
      title: 'Optimistic',
      detail: 'Approaches unfamiliar bugs and architectural constraints with steady patience and constructive focus.',
    },
    {
      title: 'Problem Solver',
      detail: 'Breaks larger requirements into clear steps, edge cases, and maintainable code structures.',
    },
  ],
  heroStats: [
    { label: 'Academic Aggregate', value: '8.5', sub: 'B.Tech CSE' },
    { label: 'Core Focus', value: 'Java & SQL', sub: 'OOP · JDBC · MySQL' },
    { label: 'Flagship Builds', value: '03', sub: 'Documented Systems' },
    { label: 'Location', value: 'Vijayawada', sub: 'Andhra Pradesh, India' },
  ],
  // Replace null URLs with your real links when ready.
  // Keeping unconfigured links clearly marked prevents fabricated profiles.
  contact: {
    email: null, // Example: 'santhosh.dev@example.com'
    emailPlaceholder: '[Add your email in src/data/profile.js]',
    github: {
      label: 'GitHub',
      handlePlaceholder: 'github.com/[your-username]',
      url: null, // Example: 'https://github.com/your-username'
      summary: 'Java OOP exercises, JDBC practice, SQL scripts, and academic project repositories.',
    },
    linkedin: {
      label: 'LinkedIn',
      handlePlaceholder: 'linkedin.com/in/[your-profile]',
      url: null, // Example: 'https://linkedin.com/in/your-profile'
      summary: 'B.Tech CSE journey, software engineering goals, and academic milestones.',
    },
    instagram: {
      label: 'Instagram',
      handlePlaceholder: 'instagram.com/[optional-handle]',
      url: null, // Optional: leave null if you prefer not to link Instagram
      summary: 'Personal updates and creative notes beyond code.',
    },
  },
};

export const STORYBOOK_PAGES = [
  {
    page: 1,
    chapter: 'Chapter I',
    title: 'Introduction',
    subtitle: 'Where curiosity meets structured engineering.',
    motif: 'compass',
    body: [
      "I'm Santhosh, a Computer Science and Engineering student based in Vijayawada, Andhra Pradesh, India.",
      'I enjoy building software that feels dependable under the hood—applications grounded in clear logic, clean object-oriented structure, and well-organized data.',
      'This short digital volume shares the thinking, academic foundation, and steady practice shaping my path as an aspiring Java developer and software engineer.',
    ],
    quote: 'Good software begins with understanding the problem before writing the first line.',
  },
  {
    page: 2,
    chapter: 'Chapter II',
    title: 'My Educational Journey',
    subtitle: 'DVR & Dr HS MIC College of Technology.',
    motif: 'campus',
    body: [
      'I am pursuing my B.Tech in Computer Science and Engineering at DVR & Dr HS MIC College of Technology, maintaining an academic aggregate of 8.5.',
      'University coursework introduced me to how computation works from first principles—data representation, structured programming, relational databases, and algorithmic thinking.',
      'Alongside classroom fundamentals, consistent lab practice turned theory into working code.',
    ],
    quote: 'Academic Aggregate: 8.5 — B.Tech Computer Science and Engineering.',
  },
  {
    page: 3,
    chapter: 'Chapter III',
    title: 'How I Started Coding',
    subtitle: 'From curiosity to problem decomposition.',
    motif: 'spark',
    body: [
      'My interest in computer science began with a simple curiosity: how everyday digital tools take user input, validate rules, and return accurate answers in milliseconds.',
      'Writing my earliest programs taught me that code is less about memorizing syntax and more about expressing clear reasoning step by step.',
      'Once small console programs started working reliably, I knew software development was the craft I wanted to pursue.',
    ],
    quote: 'Every working program starts as a clear sequence of small, testable decisions.',
  },
  {
    page: 4,
    chapter: 'Chapter IV',
    title: 'My Java Learning Journey',
    subtitle: 'Structure, Object-Oriented Programming & JDBC.',
    motif: 'java',
    body: [
      'Java became my primary language because its strong typing and object-oriented model encourage disciplined software design.',
      'By practicing classes, inheritance, polymorphism, encapsulation, and exception handling in IntelliJ IDEA, I learned how modular code stays readable as programs grow.',
      'Pairing Java with JDBC and MySQL bridged the gap between application logic and persistent relational storage.',
    ],
    quote: 'Java · Object-Oriented Programming · JDBC · MySQL',
  },
  {
    page: 5,
    chapter: 'Chapter V',
    title: 'My Problem-Solving Approach',
    subtitle: 'Understand, analyze, plan, implement, optimize.',
    motif: 'diagram',
    body: [
      'When facing an unfamiliar task—whether a Data Structures and Algorithms exercise or a database bug—I resist rushing straight into code.',
      'First I clarify requirements, trace inputs and edge cases, and choose a straightforward algorithm or schema design.',
      'Only then do I write clean, readable code and verify every boundary condition through systematic debugging.',
    ],
    quote: 'Clarity first. Optimization follows naturally once correctness is verified.',
  },
  {
    page: 6,
    chapter: 'Chapter VI',
    title: 'My Projects',
    subtitle: 'Turning fundamentals into working applications.',
    motif: 'projects',
    body: [
      'To test what I learned in real scenarios, I built focused applications including an Employee Management System with full CRUD operations and a Library Management System for organizing book and member records.',
      'I also explored Python through a Voice-Based Digital Payment Simulation centered on voice commands, authentication flow, balance checks, and transaction confirmation.',
      'Each build reinforced how data validation, user flow, and backend storage work together.',
    ],
    quote: 'Employee Management · Library Management · Voice Payment Simulation',
  },
  {
    page: 7,
    chapter: 'Chapter VII',
    title: 'My Strengths',
    subtitle: 'Mindset behind the keyboard.',
    motif: 'strengths',
    body: [
      'Technical skills evolve quickly, so I rely on four personal habits: being a quick learner, staying adaptable, keeping an optimistic outlook, and approaching obstacles as a problem solver.',
      'When a query fails or a concept feels unfamiliar, I break it down calmly until the root cause is clear.',
      'These habits help me collaborate well and absorb new stacks without losing momentum.',
    ],
    quote: 'Quick Learner · Adaptable · Optimistic · Problem Solver',
  },
  {
    page: 8,
    chapter: 'Chapter VIII',
    title: 'My Career Ambition',
    subtitle: 'Building useful, reliable software.',
    motif: 'horizon',
    body: [
      'My career goal is straightforward: to start my career as a software engineer and build useful, reliable software applications.',
      'I am eager to join an engineering team where I can contribute my Java, SQL, and problem-solving foundation while learning production engineering practices from experienced mentors.',
      'Long term, I want to grow into a dependable backend and full-stack developer trusted with meaningful systems.',
    ],
    quote: 'Focused on reliability, maintainability, and steady engineering growth.',
  },
  {
    page: 9,
    chapter: 'Epilogue',
    title: 'A Personal Closing Message',
    subtitle: 'Thank you for reading beyond the code.',
    motif: 'signature',
    body: [
      'Thank you for taking the time to explore my work and story.',
      'As an aspiring developer, every project I build and every problem I solve is a step toward becoming a thoughtful, dependable engineer.',
      'If you are looking for an earnest, adaptable Computer Science graduate ready to learn fast and contribute meaningfully, I would welcome a conversation.',
    ],
    quote: '— Santhosh · Vijayawada, Andhra Pradesh, India',
  },
];

export const APPROACH_CARDS = [
  {
    id: 'problem-solver',
    number: '01',
    title: 'The Problem Solver',
    description: 'Logical thinking, algorithmic problem-solving and DSA.',
    tags: ['DSA', 'Logic', 'Edge Cases', 'Debugging'],
    detail:
      'Breaks requirements down into clear inputs, constraints, and step-by-step algorithms before writing implementation code.',
  },
  {
    id: 'java-developer',
    number: '02',
    title: 'The Java Developer',
    description: 'Java fundamentals, object-oriented programming and application development.',
    tags: ['Java', 'OOP', 'Collections', 'IntelliJ IDEA'],
    detail:
      'Applies encapsulation, inheritance, modular classes, and clean control flow to build structured Java applications.',
  },
  {
    id: 'database-enthusiast',
    number: '03',
    title: 'The Database Enthusiast',
    description: 'SQL, MySQL, database design and data management.',
    tags: ['SQL', 'MySQL', 'JDBC', 'MySQL Workbench'],
    detail:
      'Designs relational tables, writes accurate CRUD queries, and connects Java applications cleanly via JDBC.',
  },
  {
    id: 'project-builder',
    number: '04',
    title: 'The Project Builder',
    description: 'Turning ideas into practical software applications.',
    tags: ['CRUD Systems', 'HTML/CSS', 'Python Basics', 'Git'],
    detail:
      'Translates academic concepts into complete applications—from Employee and Library systems to voice-driven payment logic.',
  },
];

export const THINKING_NODES = [
  {
    id: 'understand',
    step: '01',
    label: 'Understand',
    heading: 'First understand the actual problem and requirements.',
    description:
      'Before opening an IDE, clarify what the application or algorithm must achieve, who uses it, and what reliable behavior looks like.',
    details: [
      'Read the prompt or user workflow carefully without assuming hidden requirements.',
      'Separate core functional needs from optional enhancements.',
      'Define what a correct, verifiable outcome looks like.',
    ],
    javaContext: 'Example: In an Employee Management System, clarify required fields, unique ID rules, and CRUD flows first.',
  },
  {
    id: 'analyze',
    step: '02',
    label: 'Analyze',
    heading: 'Identify inputs, outputs, constraints and edge cases.',
    description:
      'Map out valid and invalid inputs, data relationships, boundary values, and failure scenarios early.',
    details: [
      'Check null values, empty records, duplicate keys, and unexpected user input.',
      'Examine how data moves between user input, Java classes, and MySQL tables.',
      'Estimate time and space constraints for DSA problems.',
    ],
    javaContext: 'Example: Checking what happens when updating or deleting an employee ID that does not exist in MySQL.',
  },
  {
    id: 'plan',
    step: '03',
    label: 'Plan',
    heading: 'Choose a suitable algorithm and implementation strategy.',
    description:
      'Select the right data structures, class responsibilities, and SQL schema before writing the actual syntax.',
    details: [
      'Sketch class structure using Object-Oriented Programming principles.',
      'Pick appropriate collections, loops, or search strategies.',
      'Design clean separation between UI/console input, logic, and JDBC queries.',
    ],
    javaContext: 'Example: Separating Employee model, database connection utility, and CRUD operations into distinct methods.',
  },
  {
    id: 'implement',
    step: '04',
    label: 'Implement',
    heading: 'Write readable, maintainable Java code.',
    description:
      'Translate the plan into clean, well-named classes, methods, and parameterized queries that another developer can follow easily.',
    details: [
      'Use meaningful variable and method names with consistent formatting.',
      'Handle exceptions thoughtfully rather than ignoring runtime errors.',
      'Keep methods focused on single, testable responsibilities.',
    ],
    javaContext: 'Example: Using PreparedStatement in JDBC with try-with-resources to keep SQL operations safe and clean.',
  },
  {
    id: 'optimize',
    step: '05',
    label: 'Optimize',
    heading: 'Test, debug and improve performance.',
    description:
      'Verify every path with test inputs, trace bugs methodically, and refine both code clarity and efficiency.',
    details: [
      'Test normal paths alongside boundary and invalid-input cases.',
      'Remove redundant loops, repeated queries, or duplicated logic.',
      'Review code in Git diffs to ensure everything remains clean and intentional.',
    ],
    javaContext: 'Example: Replacing repeated database lookups with targeted SQL queries and validating inputs before execution.',
  },
];
