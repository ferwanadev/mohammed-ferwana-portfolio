// Services offered as a backend engineer. `proof` links only to work that
// backs the claim; groups without proof stay without a link.

export const serviceNeeds = [
  {
    need: 'I have a design or an app and it needs a backend',
    answer: 'API, database, accounts and permissions your frontend or mobile team can connect to.',
    target: 'build',
  },
  {
    need: 'I want to sell online',
    answer: 'Products, cart, orders, payments and the dashboard that runs the store.',
    target: 'commerce',
  },
  {
    need: 'I have a SaaS or startup idea',
    answer: 'A first version with the rules that matter, ready for real users.',
    target: 'build',
  },
  {
    need: 'My backend is broken, slow or hard to change',
    answer: 'I find the cause, fix it and add tests so it stays fixed.',
    target: 'care',
  },
];

export const serviceGroups = [
  {
    id: 'build',
    title: 'Build a new backend',
    summary: 'From an idea or a design to an API in production.',
    services: [
      {
        icon: 'Plugs',
        title: 'REST API development',
        description: 'Node.js, Express.js and MongoDB APIs with input validation and clear error responses.',
      },
      {
        icon: 'DeviceMobile',
        title: 'Backend for web and mobile apps',
        description: 'One API for your website, your dashboard and your mobile app.',
      },
      {
        icon: 'Rocket',
        title: 'MVP backend for startups',
        description: 'The first version of your product, scoped to what you need to test with real users.',
      },
      {
        icon: 'Buildings',
        title: 'SaaS and multi-tenant systems',
        description: 'One system for many companies. Each company sees only its own data.',
      },
      {
        icon: 'Database',
        title: 'Database design',
        description: 'MongoDB data models and indexes planned around the questions your product asks.',
      },
      {
        icon: 'FileText',
        title: 'API design and documentation',
        description: 'Endpoints and data shapes agreed before the code, so frontend and backend work in parallel.',
      },
    ],
    proof: { label: 'See Sawn, a multi-tenant SaaS', href: '/projects/insurflow' },
  },
  {
    id: 'commerce',
    title: 'E-commerce and business systems',
    summary: 'The server side of selling, booking and running a business.',
    services: [
      {
        icon: 'ShoppingCart',
        title: 'Online store backend',
        description: 'Catalog, cart, checkout, orders, stock and discount codes.',
      },
      {
        icon: 'CreditCard',
        title: 'Payment gateway integration',
        description: 'Connect a payment provider and keep order status in step with each payment.',
      },
      {
        icon: 'Storefront',
        title: 'Multi-vendor marketplaces',
        description: 'Seller accounts, their products and orders, and an admin who approves and oversees.',
      },
      {
        icon: 'CalendarCheck',
        title: 'Booking and reservations',
        description: 'Time slots, availability and rules that stop double booking.',
      },
      {
        icon: 'ChartBar',
        title: 'Admin dashboard APIs',
        description: 'Users, roles, records and reports behind your control panel.',
      },
      {
        icon: 'Article',
        title: 'Content and learning platforms',
        description: 'Courses, articles and media, with access by role and ownership.',
      },
    ],
  },
  {
    id: 'features',
    title: 'Features and integrations',
    summary: 'Add what your product is missing.',
    services: [
      {
        icon: 'ShieldCheck',
        title: 'Login and permissions',
        description: 'JWT sign-in, password reset and role-based access for every type of user.',
      },
      {
        icon: 'ArrowsLeftRight',
        title: 'Third-party integrations',
        description: 'Email, SMS, maps and other external APIs connected to your system.',
      },
      {
        icon: 'BellRinging',
        title: 'Real-time updates and notifications',
        description: 'Live changes on screen, plus email and push messages.',
      },
      {
        icon: 'UploadSimple',
        title: 'File and image uploads',
        description: 'Upload, check, store and serve files with the right access rules.',
      },
      {
        icon: 'FileCsv',
        title: 'Reports and exports',
        description: 'Summaries your team reads, exported to CSV or PDF.',
      },
      {
        icon: 'Sparkle',
        title: 'AI features',
        description: 'Connect a language model to read, extract or summarize your data, with checks on its output.',
      },
    ],
    proof: { label: 'See TeamLine: roles, live updates, task workflows', href: '/projects/teamline' },
  },
  {
    id: 'care',
    title: 'Fix, secure and ship',
    summary: 'For a product that already exists.',
    services: [
      {
        icon: 'Wrench',
        title: 'Bug fixing',
        description: 'Reproduce the problem, fix the cause and add a test for it.',
      },
      {
        icon: 'MagnifyingGlass',
        title: 'Code and API review',
        description: 'A written list of risks in your Node.js backend, ordered by what to fix first.',
      },
      {
        icon: 'TestTube',
        title: 'Automated testing',
        description: 'Jest tests for your business rules and endpoints.',
      },
      {
        icon: 'Lock',
        title: 'Security hardening',
        description: 'Access checks, input validation, rate limiting and safe handling of secrets.',
      },
      {
        icon: 'Gauge',
        title: 'Performance',
        description: 'Find slow queries and endpoints, then fix them with indexes and better queries.',
      },
      {
        icon: 'CloudArrowUp',
        title: 'Deployment and handover',
        description: 'Docker, CI, hosting setup and notes your next developer can follow.',
      },
    ],
    proof: { label: 'See the tests behind Sawn', href: '/projects/insurflow' },
  },
];

export const deliverables = [
  'Source code in your Git repository',
  'API endpoints documented for your frontend team',
  'Automated tests for the important rules',
  'Setup and deployment instructions',
];

export const workSteps = [
  { title: 'You describe the problem', description: 'Plain words are enough. No technical spec needed.' },
  { title: 'You get a written scope', description: 'What is included, the timeline and the price, before any work starts.' },
  { title: 'I build in small milestones', description: 'You see working parts early and change direction while it is cheap.' },
  { title: 'Handover', description: 'Code, documentation and deployment, explained to you or your team.' },
];

export const faqs = [
  {
    question: 'Do you build the frontend too?',
    answer: 'My focus is the backend. I work with your frontend or mobile developer and give them a documented API.',
  },
  {
    question: 'Can you work on an existing project?',
    answer: 'Yes, if the backend runs on Node.js. Send me the repository or describe the problem.',
  },
  {
    question: 'How much does it cost and how long does it take?',
    answer: 'It depends on the scope. You get both in writing before I start.',
  },
  {
    question: 'Who owns the code?',
    answer: 'You do, once the agreed work is paid.',
  },
];
