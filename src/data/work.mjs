// Project facts that do not change with the language, in stage order.
// Words live in src/data/content. Crops are parts of a screenshot, in its own
// pixels, that lift off the screen. `blank` is the colour left behind them.
export const projects = [
  {
    slug: 'sawn',
    size: 'large',
    image: { src: '/images/projects/sawn.webp', width: 1600, height: 900 },
    blank: '#f5f7f9',
    crops: [
      { x: 552, y: 173, w: 189, h: 140, lift: 120, shape: 'card' },
      { x: 1377, y: 173, w: 188, h: 140, lift: 70, shape: 'card' },
      { x: 346, y: 400, w: 1219, h: 126, lift: 95, shape: 'card' },
    ],
    links: {
      live: 'https://insurflow-dashboard.vercel.app',
      code: 'https://github.com/InsurFlow-Team/insurflow-backend',
    },
  },
  {
    slug: 'saios-academy',
    size: 'large',
    image: { src: '/images/projects/saios-academy.webp', width: 2160, height: 1215 },
    blank: null,
    crops: [
      { x: 350, y: 297, w: 504, h: 504, lift: 105, shape: 'circle' },
      { x: 794, y: 33, w: 805, h: 72, lift: 65, shape: 'pill' },
    ],
    links: { live: 'https://academy.saios.space/ar', code: null },
  },
  {
    slug: 'teamline',
    size: 'large',
    image: { src: '/images/projects/teamline.webp', width: 1600, height: 900 },
    blank: '#f8f9fc',
    crops: [
      { x: 892, y: 291, w: 370, h: 377, lift: 120, shape: 'card' },
      { x: 498, y: 291, w: 368, h: 377, lift: 75, shape: 'card' },
      { x: 1363, y: 167, w: 219, h: 50, lift: 100, shape: 'card' },
    ],
    links: {
      live: 'https://team-line-frontend-eight.vercel.app/',
      code: 'https://github.com/Team-line/TeamLine-Backend',
    },
  },
  {
    slug: 'pced',
    size: 'large',
    image: { src: '/images/projects/pced.webp', width: 2160, height: 1215 },
    blank: '#4b4742',
    crops: [{ x: 192, y: 489, w: 351, h: 280, lift: 125, shape: 'card' }],
    links: { live: 'https://pced.vercel.app', code: null },
  },
  {
    slug: 'talentvault',
    size: 'small',
    image: { src: '/images/projects/talentvault.webp', width: 2160, height: 1215 },
    blank: null,
    crops: [],
    links: {
      live: 'https://simera-p3-web.vercel.app',
      code: 'https://github.com/ferwanadev/simera-project-p3',
    },
  },
  {
    slug: 'pal-store',
    size: 'small',
    image: { src: '/images/projects/pal-store.webp', width: 1600, height: 900 },
    blank: null,
    crops: [],
    links: { live: null, code: null },
  },
  {
    slug: 'salla-coffee-demo',
    size: 'small',
    image: { src: '/images/projects/demo-salla-store.webp', width: 1308, height: 512 },
    blank: null,
    crops: [],
    links: { live: null, code: null },
  },
];

export function getProject(slug) {
  return projects.find((project) => project.slug === slug);
}
