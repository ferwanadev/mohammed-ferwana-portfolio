import { siteMetadata } from '@/data/siteMetadata';
import { projects } from '@/data/projects';
import { projects as arabicProjects } from '@/data/work.mjs';
import { pathFor } from '@/lib/site.mjs';

const staticRoutes = ['/', '/about', '/projects', '/experience', '/contact'];

export default function sitemap() {
  // Same filter as generateStaticParams in projects/[slug]/page.js, so the
  // sitemap never lists a case study that returns 404.
  const caseStudies = projects
    .filter((project) => project.tier === 1 && project.slug)
    .map((project) => `/projects/${project.slug}`);

  const arabic = [pathFor('ar'), ...arabicProjects.map(({ slug }) => pathFor('ar', slug))];

  return [...staticRoutes, ...caseStudies, ...arabic].map((route) => ({
    url: route === '/' ? siteMetadata.siteUrl : `${siteMetadata.siteUrl}${route}`,
  }));
}
