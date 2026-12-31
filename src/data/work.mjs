// Project facts that do not change with the language, in stage order.
// Words live in src/data/content. Crops are parts of a screenshot, in its own
// pixels, that lift off the screen. `blank` is the colour left behind them.
// `hue` shifts the wine colour of the stage. `detail` is a second real image.
export const projects = [
  {
    slug: 'saios-academy',
    size: 'large',
    hue: 14,
    image: { src: '/images/projects/saios-academy.webp', width: 1600, height: 900 },
    detail: null,
    blank: null,
    crops: [
      { x: 259, y: 220, w: 373, h: 373, lift: 105, shape: 'circle' },
      { x: 588, y: 24, w: 596, h: 53, lift: 65, shape: 'pill' },
    ],
    long: '/images/projects/saios-academy-long.webp',
    mobile: '/images/projects/saios-academy-home-phone.webp',
    links: { live: 'https://academy.saios.space/ar', code: null },
  },
  {
    slug: 'sawn',
    size: 'large',
    hue: 8,
    image: { src: '/images/projects/sawn.webp', width: 1600, height: 900 },
    detail: { src: '/images/projects/sawn-detail.webp', width: 1250, height: 600 },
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
    slug: 'teamline',
    size: 'large',
    hue: -5,
    image: { src: '/images/projects/teamline.webp', width: 1600, height: 900 },
    detail: { src: '/images/projects/teamline-detail.webp', width: 1185, height: 440 },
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
    hue: 5,
    image: { src: '/images/projects/pced.webp', width: 1600, height: 900 },
    detail: { src: '/images/projects/pced-detail.webp', width: 2160, height: 1013 },
    blank: '#4b4742',
    crops: [{ x: 142, y: 362, w: 260, h: 207, lift: 125, shape: 'card' }],
    long: '/images/projects/pced-long.webp',
    mobile: '/images/projects/pced-phone.webp',
    links: { live: 'https://pced.vercel.app', code: null },
  },
  {
    slug: 'talentvault',
    size: 'small',
    hue: 4,
    image: { src: '/images/projects/talentvault.webp', width: 1600, height: 900 },
    detail: { src: '/images/projects/talentvault-detail.webp', width: 2160, height: 1215 },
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
    hue: 4,
    image: { src: '/images/projects/pal-store.webp', width: 1600, height: 900 },
    detail: { src: '/images/projects/pal-store-detail.webp', width: 1340, height: 560 },
    blank: null,
    crops: [],
    links: { live: null, code: null },
  },
  {
    slug: 'salla-coffee-demo',
    size: 'small',
    hue: 4,
    image: { src: '/images/projects/demo-salla-store.webp', width: 1308, height: 512 },
    detail: null,
    blank: null,
    crops: [],
    links: { live: null, code: null },
  },
];

export function getProject(slug) {
  return projects.find((project) => project.slug === slug);
}
