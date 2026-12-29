import { siteMetadata } from '@/data/siteMetadata';
import { projects } from '@/data/work.mjs';
import { LANGS, pathFor } from '@/lib/site.mjs';

export default function sitemap() {
  return LANGS.flatMap((lang) => [pathFor(lang), ...projects.map(({ slug }) => pathFor(lang, slug))]).map((path) => ({
    url: path === '/' ? siteMetadata.siteUrl : `${siteMetadata.siteUrl}${path}`,
  }));
}
