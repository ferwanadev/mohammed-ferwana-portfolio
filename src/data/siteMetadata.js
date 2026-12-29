// Single source of truth for the canonical origin. It does not read Vercel
// environment variables, so the canonical URL, sitemap and structured data
// always agree. When a custom domain is bought, change this one line.
export const SITE_URL = 'https://ferwanadev.vercel.app';

export const siteMetadata = {
  name: 'Mohammed Ferwana',
  alternateName: 'محمد فروانة',
  // Other spellings of the name, used in structured data, keywords and the About page.
  nameVariants: ['Mohamed Ferwana', 'Muhammad Ferwana', 'Ferwana Mohammed', 'محمد فروانه'],
  handle: 'ferwanadev',
  title: 'Backend Engineer',
  tagline: 'Backend engineer. Node.js, Express, MongoDB.',
  description: 'Backend engineer in Gaza building multi-tenant REST APIs with guarded state machines, tenant isolation and tested business rules.',
  siteUrl: SITE_URL,
  email: 'mohammedferwana2@gmail.com',
  // Digits only, for wa.me links.
  whatsapp: '972567551441',
  location: 'Gaza, Palestine',
  social: {
    linkedin: 'https://www.linkedin.com/in/mohammed-ferwana/',
    github: 'https://github.com/ferwanadev',
    // The keys below feed structured data and the footer profile links.
    instagram: 'https://www.instagram.com/ferwanadev/',
    facebook: 'https://www.facebook.com/ferwanadev',
    x: 'https://x.com/ferwanadev',
    khamsat: 'https://khamsat.com/user/ferwanadev',
    mostaql: 'https://mostaql.com/u/ferwanadev',
    baaeed: 'https://baaeed.com/u/ferwanadev',
    devto: 'https://dev.to/ferwanadev',
    hashnode: 'https://hashnode.com/@ferwanadev',
    stackoverflow: 'https://stackoverflow.com/users/28443669/mohammed-ferwana',
  },
  ogImage: '/opengraph-image',
  formspreeKey: process.env.NEXT_PUBLIC_FORMSPREE_KEY || 'myewyldg',
};
