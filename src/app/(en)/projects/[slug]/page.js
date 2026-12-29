import ProjectPage from '@/components/project/ProjectPage';
import { getContent } from '@/data/content';
import { projects } from '@/data/work.mjs';

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const { name, line } = getContent('en').projects[slug];
  return { title: name, description: line };
}

export default async function EnglishProject({ params }) {
  const { slug } = await params;
  return <ProjectPage lang="en" slug={slug} />;
}
