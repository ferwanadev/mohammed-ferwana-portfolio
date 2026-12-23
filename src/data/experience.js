import { metrics } from './metrics';

const formattedTestRunDate = new Date(`${metrics.testRunDate}T00:00:00Z`).toLocaleDateString('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

export const experiences = [
  {
    id: 'saios',
    type: 'work',
    title: 'Backend Engineer',
    organization: 'SAIOS Technology',
    period: 'Aug 2022 – Present',
    location: 'Remote',
    project: null,
    projectSlug: null,
    isLeadership: true,
    description: 'Responsible for the whole backend of SAIOS Academy, a live Arabic learning platform.',
    responsibilities: [
      'Built the backend of SAIOS Academy.',
      'Built authentication and two-level authorization: user role and resource ownership.',
      'Team lead on other company projects.',
    ],
    technologies: ['Node.js', 'Express.js', 'MongoDB'],
  },
  {
    id: 'sawn',
    type: 'work',
    title: 'Co-founder, Team Lead & Backend Engineer',
    organization: 'Sawn',
    period: 'Jun 2026 – Present',
    location: 'Remote',
    project: 'Sawn',
    projectSlug: 'insurflow',
    isLeadership: true,
    description: 'The only backend engineer of a multi-tenant SaaS for motor insurance claims, live in production.',
    responsibilities: [
      'Built 70 API endpoints in 11 modules.',
      'Designed the 10-state claim lifecycle: every transition is one atomic findOneAndUpdate filtered by organizationId and expected status; invalid moves return 409.',
      'Enforced tenant isolation: organizationId comes from the JWT, never from the client, and cross-tenant access returns 404.',
      `${metrics.integrationTests} tests passing in ${metrics.testSuites} suites (full Jest run, ${formattedTestRunDate}).`,
    ],
    technologies: ['Node.js', 'Express.js', 'MongoDB Atlas', 'Mongoose', 'Jest', 'Docker'],
  },
  {
    id: 'taqat',
    type: 'work',
    title: 'Software Engineer Intern',
    organization: 'TAQAT',
    period: 'Apr 2026 – Jul 2026',
    location: 'On-site',
    project: 'TeamLine',
    projectSlug: 'teamline',
    isLeadership: true,
    description: 'Team leader and the only backend developer of TeamLine, a Kanban workspace for Arabic-speaking teams, in a team of five.',
    responsibilities: [
      'Built a REST API with Node.js, Express.js and MongoDB: 52 endpoints in 8 modules.',
      'JWT login with short-lived access tokens and refresh tokens in httpOnly cookies, plus workspace roles.',
      'Boards, columns and tasks with owners, time tracking, and reports exported to CSV and PDF.',
      'Real-time task updates and version-guarded task moves.',
      'Ran Scrum, Git branches, pull requests and code review with the team.',
    ],
    technologies: ['Node.js', 'Express.js', 'MongoDB', 'JWT', 'RBAC', 'REST APIs'],
  },
];

export const education = [
  {
    id: 'al-azhar-university',
    institution: 'Al-Azhar University',
    degree: 'B.Sc. in Computer Systems Engineering',
    period: '2022 – 2027 (expected)',
    status: 'In Progress',
    description: 'Coursework: Operating Systems, Data Structures & Algorithms, Database Systems, Advanced Database Systems, Computer Networks, Software Architecture, System Analysis & Design.',
  },
];
