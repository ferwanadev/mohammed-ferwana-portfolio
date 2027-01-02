export const LANGS = ['en', 'ar'];

export function pathFor(lang, slug) {
  const root = lang === 'ar' ? '/ar' : '';
  if (slug) return `${root}/projects/${slug}`;
  return root || '/';
}

export function otherLang(lang) {
  return lang === 'ar' ? 'en' : 'ar';
}

export function whatsappUrl(number, text) {
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

// The English site has its own project pages. Sawn keeps its older address there.
const ENGLISH_PATHS = {
  sawn: '/projects/insurflow',
  teamline: '/projects/teamline',
};

/** The English page that shows the same project, or null where there is none. */
export function englishPath(slug) {
  return ENGLISH_PATHS[slug] ?? null;
}
