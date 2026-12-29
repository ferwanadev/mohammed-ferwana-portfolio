import ProjectPage from '@/components/project/ProjectPage';
import { projects } from '@/data/work.mjs';
import { buildMetadata } from '@/lib/seo';

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return buildMetadata('en', slug);
}

export default async function EnglishProject({ params }) {
  const { slug } = await params;
  return <ProjectPage lang="en" slug={slug} />;
}
