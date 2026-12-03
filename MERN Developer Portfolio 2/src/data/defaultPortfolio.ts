import { AccentId, PortfolioProfile, TemplateMeta } from '../types/portfolio';

export const ACCENT_THEMES: Record<
  AccentId,
  { label: string; hex: string; hoverHex: string }
> = {
  cobalt: { label: 'Cobalt', hex: '#2563EB', hoverHex: '#1D4ED8' },
  emerald: { label: 'Emerald', hex: '#059669', hoverHex: '#047857' },
  vermilion: { label: 'Vermilion', hex: '#E11D48', hoverHex: '#BE123C' },
  amber: { label: 'Amber', hex: '#D97706', hoverHex: '#B45309' },
};

export const TEMPLATES_META: TemplateMeta[] = [
  {
    id: 'orbit',
    index: '01',
    name: 'Orbit',
    category: 'Experimental & Kinetic',
    tagline: 'Concentric rotating orbital rings with radial target lock',
    description:
      'Projects orbit your MERN core on animated concentric rings. Hovering or clicking any satellite locks a radial vector beam and opens its live schematic.',
    idealFor: 'Creative Technologists & Full-Stack Builders',
    paletteLabel: 'Deep Observatory · Chalk · Cobalt',
    swatches: ['#07090F', '#F4F4F5', '#2563EB'],
    highlights: [
      'Animated orbital project rings with stack filtering',
      'Live radial target beam & floating spec panel',
      'Pause-on-hover orbital physics (reduced-motion safe)',
    ],
  },
  {
    id: 'chronicle',
    index: '02',
    name: 'Chronicle',
    category: 'Experimental & Kinetic',
    tagline: 'Interactive Git branch timeline with auto-tour scrubbing',
    description:
      'Built like a living commit graph: scrub across engineering releases or hit Play Tour to watch animated branch conduits walk through every MERN milestone.',
    idealFor: 'Product Engineers & Open-Source Maintainers',
    paletteLabel: 'Paper Slate · Ink · Emerald',
    swatches: ['#F8F9FA', '#111214', '#059669'],
    highlights: [
      'Animated SVG Git branch graph & milestone scrubber',
      'Play/Pause automated portfolio tour mode',
      'Commit-diff architecture breakdown per release',
    ],
  },
  {
    id: 'mosaic',
    index: '03',
    name: 'Mosaic',
    category: 'Experimental & Kinetic',
    tagline: 'Mechanical split-flap role ticker with expanding blueprint plates',
    description:
      'Pairs a kinetic split-flap MERN role switcher with full-width accordion plates that unfold animated schematics and performance bars on click.',
    idealFor: 'Systems-Minded Designers & Senior Engineers',
    paletteLabel: 'Warm Ivory · Charcoal · Vermilion',
    swatches: ['#F8F7F2', '#111214', '#E11D48'],
    highlights: [
      'Animated split-flap MERN specialty cycle',
      'Full-width kinetic foldout project plates',
      'Animated throughput & latency comparison bars',
    ],
  },
  {
    id: 'blueprint',
    index: '04',
    name: 'Blueprint',
    category: 'Spatial & Interactive',
    tagline: 'Interactive node-graph canvas where projects connect as a live system',
    description:
      'Ditches standard vertical cards for a clickable spatial architecture board. Visitors trace live animated data conduits from your Node/Express core to each MERN build.',
    idealFor: 'Creative Full-Stack & Systems Architects',
    paletteLabel: 'Drafting Slate · Ink · Cobalt',
    swatches: ['#F3F4F0', '#111214', '#2563EB'],
    highlights: [
      'Clickable spatial node graph with animated Bezier conduits',
      'Live system drawer inspecting MongoDB & Express specs',
      'Zero standard card grids—pure engineering topology',
    ],
  },
  {
    id: 'command',
    index: '05',
    name: 'Command',
    category: 'Systems & CLI',
    tagline: 'Live interactive shell paired with a synchronized architecture pane',
    description:
      'Visitors type real commands (projects, stack, open syncboard, contact) or click quick prompts to explore your MERN work inside a responsive split-pane workbench.',
    idealFor: 'Backend-First MERN & DevTools Engineers',
    paletteLabel: 'Carbon · Chalk · Mint',
    swatches: ['#0C0D10', '#F4F4F5', '#10B981'],
    highlights: [
      'Real interactive command prompt with instant autocomplete',
      'Synchronized right-hand animated blueprint inspector',
      'Built-in contact dispatch command simulation',
    ],
  },
  {
    id: 'horizon',
    index: '06',
    name: 'Horizon',
    category: 'Editorial',
    tagline: 'Swiss kinetic broadsheet with ruled columns & morphing capability chart',
    description:
      'An avant-garde typographic broadsheet with oversized kinetic project rows, hover-revealed animated schematics, and an interactive 4-axis MERN capability radar.',
    idealFor: 'Senior Engineers & Design-Minded Builders',
    paletteLabel: 'Newsprint · Charcoal · Vermilion',
    swatches: ['#FAF9F6', '#141413', '#E11D48'],
    highlights: [
      'Ruled broadsheet columns with hover-synced blueprint stage',
      'Interactive animated SVG MERN capability radar',
      'High-impact editorial typography without card clutter',
    ],
  },
  {
    id: 'monograph',
    index: '07',
    name: 'Monograph',
    category: 'Editorial',
    tagline: 'Architectural case studies with kinetic monogram & warm paper contrast',
    description:
      'Designed for staff-level engineers who lead with architectural storytelling, a kinetic monogram dossier, and deep technical writeups.',
    idealFor: 'Staff Engineers & Independent Consultants',
    paletteLabel: 'Warm Stone · Ink · Cobalt',
    swatches: ['#F6F5F0', '#16171A', '#2563EB'],
    highlights: [
      'Split editorial hero with rotating architect monogram',
      'Case-study project essays with system metrics',
      '4-layer MERN architecture breakdown',
    ],
  },
  {
    id: 'gridline',
    index: '08',
    name: 'Gridline',
    category: 'Spatial & Interactive',
    tagline: 'Media-first Swiss bento layout with interactive stack filters',
    description:
      'Pairs wide flagship animated blueprint cards with compact engineering modules and a responsive lightbox inspector for API & database details.',
    idealFor: 'Product-Minded MERN Builders',
    paletteLabel: 'Paper White · Graphite · Cobalt',
    swatches: ['#FFFFFF', '#18181B', '#1D4ED8'],
    highlights: [
      'Asymmetric Bento grid with featured flagship slot',
      'Category filter tabs & instant project lightbox',
      'Clean unboxed stack metadata strip',
    ],
  },
  {
    id: 'ledger',
    index: '09',
    name: 'Ledger',
    category: 'Systems & CLI',
    tagline: 'Structured system index with live Schema & API simulator',
    description:
      'Built like an engineering spec sheet: expandable project rows reveal real Mongoose schemas, Express routes, and interactive JSON response tests.',
    idealFor: 'API & Platform Architects',
    paletteLabel: 'Cool Slate · Charcoal · Cobalt',
    swatches: ['#F4F5F7', '#0F172A', '#2563EB'],
    highlights: [
      'Expandable project dossier with Schema & API tabs',
      'Interactive endpoint response dry-run simulator',
      'Tabular numeric benchmarks and timeline',
    ],
  },
  {
    id: 'noir',
    index: '10',
    name: 'Noir',
    category: 'Dark Studio',
    tagline: 'High-contrast obsidian monograph with architectural scale',
    description:
      'A stark jet-black canvas with crisp optical-weighted typography, vector blueprint frames, and an interactive MERN layer inspector.',
    idealFor: 'Creative Full-Stack & SaaS Founders',
    paletteLabel: 'Obsidian · Chalk · Electric Blue',
    swatches: ['#050505', '#F4F4F5', '#3B82F6'],
    highlights: [
      'Obsidian dark canvas with balanced optical contrast',
      'Animated vector blueprint showcase cards',
      'Interactive MERN stack capability selector',
    ],
  },
];

export const DEFAULT_PORTFOLIO: PortfolioProfile = {
  name: 'Raj Patel',
  role: 'Full Stack Developer · MERN Stack',
  location: 'Valsad, Gujarat',
  availability: 'Full Stack Web Developer (MERN) · CodeSynergiX · Dec 2025–Apr 2026',
  headline: 'MCA graduate with five months of full-stack MERN experience.',
  bio: 'Full-Stack Developer with a Master of Computer Applications (MCA) and five months of real-world MERN stack experience at CodeSynergiX. Proficient in React.js, Node.js, Express.js, MongoDB, JavaScript (ES6+), JWT authentication, and RESTful APIs.',
  email: 'rajpatel603603@gmail.com',
  phone: '7383530982',
  github: 'github.com/gabruking07',
  linkedin: 'linkedin.com/in/rajpatel1804',
  languages: ['English', 'Gujarati', 'Hindi'],
  resumePdfUrl: '/assets/resume/Raj_Patel_Resume.pdf',
  yearsExperience: '5 Months',
  projectsShipped: '3 Projects',
  uptimeMetric: 'MCA · 2024–2026',
  stackLayers: [
    {
      layer: 'MongoDB',
      focus: 'Database operations, structured collections, and efficient CRUD retrieval',
      tools: ['MongoDB', 'REST APIs', 'Data Modeling'],
    },
    {
      layer: 'Express.js',
      focus: 'RESTful backend routing, JWT authentication, and file upload middleware',
      tools: ['Express.js', 'JWT Auth', 'Role-Based Access'],
    },
    {
      layer: 'React',
      focus: 'Dynamic, responsive UI workflows and Axios API integration',
      tools: ['React.js', 'JavaScript (ES6+)', 'HTML & CSS', 'Bootstrap'],
    },
    {
      layer: 'Node.js',
      focus: 'Scalable server logic, debugging, performance optimization, and API testing',
      tools: ['Node.js', 'Axios', 'Postman', 'Git & GitHub'],
    },
  ],
  projects: [
    {
      id: 'jensnmart',
      title: 'JensnMart: Multi-Vendor E-Commerce Platform',
      category: 'MERN Stack',
      year: '',
      summary:
        'Developed a multi-role platform for Admin, Vendor, and Manager workflows with role-based access control. Built a responsive React.js interface, RESTful APIs, MongoDB operations, JWT authentication, and CRUD features for products, users, and orders.',
      architecture:
        'React.js interface, Node.js and Express.js REST APIs, MongoDB, and JWT-based authentication and role-based access.',
      stack: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'JavaScript (ES6+)', 'JWT', 'REST APIs'],
      metrics: 'Admin · Vendor · Manager · Products · Users · Orders',
      endpointSample: 'Resume details: REST APIs · JWT authentication · role-based access.',
      mongoSchemaSample: 'Resume details\nRoles: Admin, Vendor, Manager\nData: Products, users, orders\nAuthentication: JWT-based\nDatabase: MongoDB',
      repoUrl: 'https://github.com/gabruking07',
      liveUrl: 'https://github.com/gabruking07',
      visualKind: 'ledger',
    },
    {
      id: 'book-reselling',
      title: 'Online Book Reselling Platform',
      category: 'Node.js · Express.js · MongoDB',
      year: '',
      summary:
        'Developed a full-stack application for buying and selling used books with user authentication, role-based admin and customer access, book and category CRUD, MongoDB storage, image uploads, and a responsive Bootstrap interface.',
      architecture:
        'Node.js, Express.js, MongoDB, EJS, Bootstrap, JavaScript, and image uploads.',
      stack: ['Node.js', 'Express.js', 'MongoDB', 'EJS', 'Bootstrap', 'JavaScript'],
      metrics: 'Admin & Customer Access · Book and Category CRUD · Image Uploads',
      endpointSample: 'Resume technologies: Node.js · Express.js · MongoDB · EJS · Bootstrap · JavaScript.',
      mongoSchemaSample: 'Resume details\nRoles: Admin and customers\nFeatures: Book and category CRUD\nImages: Upload middleware\nStorage: MongoDB',
      repoUrl: 'https://github.com/gabruking07',
      liveUrl: 'https://github.com/gabruking07',
      visualKind: 'canvas',
    },
    {
      id: 'dentcare',
      title: 'DentCare: Dentist Appointment System',
      category: 'PHP · MySQL',
      year: '',
      summary:
        'Built an online appointment booking system for patients and doctors with separate dashboards, login and signup, and appointment scheduling that reduces manual booking.',
      architecture:
        'PHP and MySQL with HTML, CSS, JavaScript, Bootstrap, jQuery, and AJAX appointment updates.',
      stack: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript', 'Bootstrap', 'jQuery', 'AJAX'],
      metrics: 'Patient & Doctor Dashboards · AJAX Appointment Scheduling',
      endpointSample: 'Resume technologies: PHP · MySQL · HTML · CSS · JavaScript · Bootstrap · jQuery · AJAX.',
      mongoSchemaSample: 'Resume details\nUsers: Patients and doctors\nFeatures: Login, signup, appointments\nScheduling: AJAX updates\nDatabase: MySQL',
      repoUrl: 'https://github.com/gabruking07',
      liveUrl: 'https://github.com/gabruking07',
      visualKind: 'telemetry',
    },
  ],
  experience: [
    {
      id: 'exp-codesynergix',
      role: 'Full Stack Web Developer (MERN)',
      company: 'CodeSynergiX · Valsad, Gujarat',
      period: 'Dec 2025 — Apr 2026',
      summary:
        'Contributed over 5 months delivering modern MERN web solutions including JensnMart, building Node.js/Express.js REST APIs, JWT role-based authentication, MongoDB operations, and responsive React.js UIs.',
      highlights: [
        'Developed JensnMart, a MERN-based multi-vendor e-commerce platform',
        'Built RESTful APIs using Node.js and Express.js',
        'Implemented JWT-based authentication and role-based access control',
        'Managed MongoDB database operations and responsive React.js UI',
        'Collaborated on debugging and performance optimization',
      ],
    },
  ],
  education: [
    {
      id: 'edu-mca',
      degree: 'Master Of Computer Applications (MCA)',
      institution: 'S.S.Agrawal Institute of Management and Technology',
      period: '2024 — 2026',
      location: 'Navsari, Gujarat',
    },
    {
      id: 'edu-bca',
      degree: 'Bachelor of Computer Applications (BCA)',
      institution: 'Dolat-Usha Institute of Applied Sciences And Dhiru-Sarla Institute Of Management And Commerce',
      period: '2021 — 2024',
      location: 'Valsad, Gujarat',
    },
    {
      id: 'edu-12',
      degree: 'Senior Secondary Certificate (12th Grade)',
      institution: 'R.M & V.M Desai Sarvajanik Vidhyadham',
      period: '2020 — 2021',
      location: 'Valsad, Gujarat',
    },
    {
      id: 'edu-10',
      degree: 'Higher Secondary Certificate (10th Grade)',
      institution: 'R.M & V.M Desai Sarvajanik Vidhyadham',
      period: '2018 — 2019',
      location: 'Valsad, Gujarat',
    },
  ],
};
