// Every word on the English pages. Keep the same keys as ar.mjs.
export const en = {
  meta: {
    title: 'Mohammed Ferwana (ferwanadev) | Backend Engineer',
    description:
      'Mohammed Ferwana, software engineer. I build management systems and web apps, from the first idea to launch.',
    shareAlt: 'Mohammed Ferwana. Your system, ready in weeks.',
  },
  header: { skip: 'Skip to main content', home: 'Mohammed Ferwana', otherLanguage: 'العربية' },
  hero: {
    // Each line break is a line of the headline.
    title: 'Your system,\nready in weeks.',
    intro:
      "I'm Mohammed Ferwana, a software engineer. I build your platform, system or store, and you see the first screen before you pay.",
  },
  whatsapp: {
    button: 'Message me on WhatsApp',
    home: 'Hi Mohammed, I have an idea for a project.',
    project: 'Hi Mohammed, I saw {name} and I want something like it.',
    want: 'Hi Mohammed, I want {name}.',
    // A project that a message names differently from its page title.
    names: { pced: 'the PCED website' },
  },
  stage: { index: 'Projects', open: 'See the project', more: 'More of my work', watch: 'Watch the demo', close: 'Close' },
  projects: {
    sawn: {
      name: 'Sawn',
      short: 'Sawn',
      line: 'A motor insurance claims platform, built for several companies to share while each one sees only its own data. I am a co-founder and the only backend engineer.',
      stageLine: 'Car insurance claims in one place, and each company sees only its own data. I am a co-founder and built the backend alone. The picture uses sample data.',
      role: 'Co-founder, team lead and the only backend engineer, in a team of four.',
      problem:
        'Several insurance companies need to work on one platform. Each company must see only its own claims, and every claim must go through its steps in the right order.',
      built:
        'Everything behind the screens: filing a claim, assessing the damage on site and the officer’s review. The system refuses any step taken out of order and keeps the full history of each claim.',
      technical: [
        'Node.js, Express and MongoDB, with 70 API endpoints in 11 modules.',
        'Each claim moves through fixed states, and two claims filed at the same moment never get the same number.',
        '1,248 automated tests passed on 11 Nov 2026.',
      ],
      alt: 'Sawn dashboard with the list of claims that need attention',
      detailAlt: 'Close view of the claims list, with the status of each claim',
      note: 'Demo data shown.',
    },
    'saios-academy': {
      name: 'SAIOS Academy',
      short: 'SAIOS',
      line: 'A live Arabic learning platform. I built its whole backend, including accounts and permissions.',
      stageLine: 'A live Arabic learning platform. Each user signs in and reaches only what is theirs. I built its whole backend.',
      role: 'I built the whole backend and I am responsible for it.',
      problem:
        'A learning platform has many kinds of users. Each one must reach only what belongs to them.',
      built:
        'The whole system behind the platform, including accounts, sign-in and permissions. The platform is live today.',
      technical: [
        'Node.js, Express and MongoDB.',
        'Access is checked twice: by the user’s role, then by who owns the content.',
      ],
      alt: 'SAIOS Academy home page in Arabic',
      detailAlt: null,
      note: null,
    },
    teamline: {
      name: 'TeamLine',
      short: 'TeamLine',
      line: 'An Arabic task board for teams. I led the team and was its only backend developer.',
      stageLine: "The team's tasks on one board, and every change shows for everyone at once. I led the team and built the backend alone.",
      role: 'Team leader and the only backend developer, in a team of five.',
      problem: 'Small teams follow their tasks in several places, so nobody is sure who does what.',
      built:
        'A board with tasks and owners, time tracking, and reports you can export. Changes appear to the whole team right away.',
      technical: [
        'Node.js, Express and MongoDB, with 52 API endpoints in 8 modules.',
        'Three workspace roles: lead, member and viewer.',
        'Two people cannot overwrite each other when they move the same task.',
      ],
      alt: 'TeamLine task board in Arabic',
      detailAlt: 'Close view of the board, with tasks to do, in progress and done',
      note: null,
    },
    pced: {
      name: 'PCED website',
      short: 'PCED',
      line: 'A website in two languages and a dashboard for an environmental organisation. I built all of it.',
      stageLine: 'A website in Arabic and English for an environmental organisation, with a control panel. I built all of it.',
      role: 'I built all of it: the website, the dashboard and the backend.',
      problem:
        'The organisation needed one website in Arabic and English, with a dashboard behind it.',
      built: 'A website in two languages, a dashboard, and the system that connects them.',
      technical: ['Node.js, Express and MongoDB.'],
      alt: 'Home page of the Palestinian environmental organisation website',
      detailAlt: 'The goals section of the website',
      note: null,
    },
    talentvault: {
      name: 'TalentVault',
      short: 'TalentVault',
      line: 'Turns CVs and LinkedIn files into one clear profile per candidate. I led the team and its backend.',
      role: 'Team lead and backend lead, in a team of five.',
      problem: 'A candidate’s details are spread over a CV and a LinkedIn file.',
      built:
        'A system that reads both files with artificial intelligence and keeps one clean profile for each candidate.',
      technical: [
        'Node.js, Express and PostgreSQL.',
        '96.3% of fields extracted correctly, with 830 automated tests.',
      ],
      alt: 'TalentVault home page',
      detailAlt: 'How a CV and a LinkedIn file become one profile',
      note: null,
    },
    'pal-store': {
      name: 'Palestinian Marketplace',
      short: 'Marketplace',
      line: 'A marketplace for many sellers, our graduation project. I built the backend and designed the database.',
      role: 'I designed and built the whole backend and the database, tested it by hand, and helped with the frontend. We were a team of three.',
      problem: 'Many sellers needed one place to show their products.',
      built: 'An online marketplace where each seller has a store. It is our graduation project.',
      technical: ['Requirements analysis, database design and API design.'],
      alt: 'Palestinian Marketplace home page',
      detailAlt: 'Close view of the marketplace home page',
      note: null,
    },
    'salla-coffee-demo': {
      name: 'Coffee store',
      short: 'Coffee store',
      line: "A coffee store I set up on Salla. It is a sample, not a client's store.",
      role: 'I set up the whole store.',
      problem: 'A store owner wants to see how the store will look before paying for it.',
      built: 'A ready store on Salla with product pages, prices and packaging images.',
      technical: ['Built on the Salla platform.'],
      alt: 'Product section of the sample coffee store',
      detailAlt: null,
      note: 'The products and prices are for display only.',
    },
  },
  services: {
    title: 'Pick what your business needs.',
    note: 'The time starts once we agree on what you need.',
    from: 'From my work:',
    and: 'and ',
    // A project that is offered under another name than its page title.
    proofNames: { 'salla-coffee-demo': 'Demo coffee store' },
    items: [
      {
        key: 'platform',
        name: 'A platform with customer accounts',
        line: 'Sign-in and permissions, so each user reaches only what is theirs.',
        time: '4 to 6 weeks',
        want: 'a platform with customer accounts',
        ask: 'Ask for a platform',
        proof: ['saios-academy'],
      },
      {
        key: 'system',
        name: 'A system that runs your company',
        line: 'Tasks, requests and reports in one place for your team.',
        time: '2 to 3 weeks for the first version',
        want: 'a system that runs my company',
        ask: 'Ask for a system',
        proof: ['teamline', 'sawn'],
      },
      {
        key: 'website',
        name: 'A website you edit yourself',
        line: 'In Arabic and English, with a control panel.',
        time: '1 to 2 weeks',
        want: 'a website I can edit myself',
        ask: 'Ask for a website',
        proof: ['pced'],
      },
      {
        key: 'store',
        name: 'A store ready to sell',
        line: 'On Salla, with your products, prices and photos.',
        time: '1 to 2 weeks',
        want: 'an online store',
        ask: 'Ask for a store',
        proof: ['salla-coffee-demo'],
      },
    ],
  },
  me: {
    title: 'You talk to me, and I build it.',
    text: 'There is no one between us. You explain your work, and I turn what you need into a system your team and customers use.',
    alt: 'Mohammed Ferwana',
  },
  steps: {
    // Each line break is a line of the headline.
    title: "Don't pay\nuntil you see it.",
    items: [
      { name: 'Tell me your idea', text: 'One WhatsApp message is enough: what you want and who will use it.' },
      { name: 'See the first screen', text: 'You get a sample of it, with the price and time in writing. You have paid nothing yet.' },
      { name: 'Try each part, then pay for it', text: 'You pay in stages, never for a part you have not received.' },
      { name: 'Everything in your name', text: 'You receive the code and the accounts, and the system is yours.' },
    ],
  },
  end: {
    title: 'The stage is yours.',
    text: "Tell me what you want to build, and I'll reply with the next step.",
    screen: {
      kicker: 'Your screen, next',
      empty: 'Your project',
      label: "Type your project's name",
      message: 'Hi Mohammed, I have a project called {name}.',
    },
  },
  footer: { profiles: 'My profiles', cv: 'My CV' },
  projectPage: {
    problem: 'The problem',
    built: 'What I built',
    role: 'My role',
    technical: 'Technical details',
    live: 'Open the site',
    code: 'See the code',
    next: 'Next project',
    back: 'All projects',
  },
  notFound: {
    title: 'This page is not here.',
    text: 'The link may be old. My work is on the home page.',
    home: 'Go to the home page',
  },
};
