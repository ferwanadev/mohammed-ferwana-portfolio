import { projects } from '@/data/work.mjs';
import { languagesFor, urlFor } from '@/lib/seo';
import { LANGS } from '@/lib/site.mjs';

export default function sitemap() {
  const pages = [undefined, ...projects.map(({ slug }) => slug)];
  return LANGS.flatMap((lang) =>
    pages.map((slug) => ({ url: urlFor(lang, slug), alternates: { languages: languagesFor(slug) } })),
  );
}
