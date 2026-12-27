import { LINKS } from './constants'

interface Project {
  name: string
  summary: string
  stack: string[]
  href: string
}

interface FeaturedProject extends Project {
  role: string
  status?: string
  highlights: string[]
  scene: 'ledger' | 'calendar' | 'camera' | 'game'
}

const repo = (name: string) => `${LINKS.github}${name}`

export const FEATURED: FeaturedProject[] = [
  {
    name: 'AI Stock Intelligence',
    role: 'Solo project',
    summary:
      'A personal platform that turns broker statements into an auditable investment ledger. It estimates and compares, but never trades or connects to a broker.',
    highlights: [
      'Transaction ledger with FIFO lots, dividends and splits, compared against the S&P 500.',
      'Imports XLSX and PDF statements and keeps both versions when two sources disagree.',
      'Runs locally with SQLite or on a private server with Docker and HTTPS.',
    ],
    stack: ['Python', 'Django REST', 'Next.js', 'Docker', 'MCP'],
    href: repo('ai-stock-intelligence'),
    scene: 'ledger',
  },
  {
    name: 'Medical Appointments System',
    role: 'Team of three',
    summary:
      'A web app where patients book appointments, doctors manage their availability and administrators set up clinics, specialties and accounts.',
    highlights: [
      'Every booking is validated again inside a transaction to prevent overlapping schedules.',
      'Appointments are kept as history, with an audit of each status change.',
      'Automated tests for the API, run against PostgreSQL, and for the interface.',
    ],
    stack: ['React', 'TypeScript', 'Django REST', 'PostgreSQL', 'Docker'],
    href: repo('sistema-citas-medicas'),
    scene: 'calendar',
  },
  {
    name: 'FaroLink',
    role: 'Solo project',
    status: 'Lab prototype',
    summary:
      'Uses an Android phone as a PC camera over USB, with no accounts, cloud or network. In secure mode, the PC approves the session before the camera starts streaming.',
    highlights: [
      'USB messages travel over TLS 1.3 between devices paired with a single-use QR code.',
      'H.264 video from the phone to a desktop app for Windows 11.',
      'Native virtual camera, already tested with Windows Camera.',
    ],
    stack: ['Kotlin', 'C++', 'Android', 'Windows', 'TLS 1.3'],
    href: repo('FaroLink'),
    scene: 'camera',
  },
  {
    name: 'General Game Player',
    role: 'Degree project, team of two',
    status: 'In progress',
    summary:
      'An agent designed to play different board games from a rules file, without being programmed for each one. Tic-Tac-Toe and Chess are the test cases.',
    highlights: [
      'Rules are written in GDL and stay separate from the decision engine.',
      'Planned search: Minimax with alpha-beta pruning.',
      'The interface already runs with a recorded demo; the engine is next.',
    ],
    stack: ['Python', 'Tkinter', 'GDL'],
    href: repo('GGP'),
    scene: 'game',
  },
]

export const OTHERS: Project[] = [
  {
    name: 'Users API',
    summary:
      'REST API to create, read, update and delete users, with duplicate email checks and Swagger docs.',
    stack: ['C#', 'ASP.NET Core', 'EF Core'],
    href: repo('CRUD-Usuario'),
  },
  {
    name: 'Contact manager',
    summary: 'Create, list, edit and delete contacts from an MVC web app.',
    stack: ['C#', 'ASP.NET Core MVC'],
    href: repo('CRUD-ASP'),
  },
  {
    name: 'WhatsApp assistant',
    summary:
      'Sorts incoming messages by rules, detects job leads and support requests, and lets a person take over the chat.',
    stack: ['Node.js', 'Baileys'],
    href: repo('wp-bot'),
  },
  {
    name: 'ActiviteFinance',
    summary:
      'Offline Android app that teaches 12 currencies and 8 macroeconomic concepts with lessons, simulators and a quiz.',
    stack: ['Kotlin', 'Jetpack Compose'],
    href: repo('Divisas-macro-economia'),
  },
  {
    name: 'Wumpus World agent',
    summary:
      'Logic agent that infers which cells are safe through propositional resolution and forward chaining.',
    stack: ['Python', 'Tkinter'],
    href: repo('Mundo_Wumpus'),
  },
  {
    name: 'Titanic survival model',
    summary:
      'Reproducible comparison of five classifiers. The selected one reached a ROC-AUC of 0.81 on test data.',
    stack: ['Python', 'scikit-learn'],
    href: repo('titanic-survival-ml-pipeline'),
  },
  {
    name: 'Scalar vs. NEON simulator',
    summary:
      'Step-by-step view of how SIMD adds several numbers per instruction instead of one.',
    stack: ['JavaScript'],
    href: repo('Simulador-Escalar-vs-NEON-SIMD'),
  },
  {
    name: 'Real-time notifications',
    summary: 'Users send each other notifications that arrive instantly.',
    stack: ['React', 'Node.js', 'Socket.IO'],
    href: repo('Notification-Socket'),
  },
]

// Tecnologías que filtran la lista: todas aparecen en algún proyecto
export const FILTERS = [
  'React',
  'TypeScript',
  'JavaScript',
  'Python',
  'C#',
  'Kotlin',
  'Node.js',
  'Docker',
]

// Mismas categorías que el CV
export const SKILLS = [
  {
    area: 'Languages',
    items: ['C#', 'TypeScript', 'JavaScript', 'Python', 'SQL'],
  },
  {
    area: 'Backend',
    items: ['.NET 10', 'ASP.NET Core', 'REST APIs', 'Flask', 'Django'],
  },
  {
    area: 'Frontend',
    items: ['Vue', 'React', 'Svelte', 'Next.js', 'HTML', 'CSS', 'WCAG'],
  },
  { area: 'Databases', items: ['SQL Server', 'MongoDB'] },
  {
    area: 'Cloud and DevOps',
    items: [
      'Azure',
      'AWS',
      'Google Cloud',
      'Docker',
      'CI/CD',
      'GitLab',
      'Git',
      'Linux',
    ],
  },
]
