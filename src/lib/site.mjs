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
