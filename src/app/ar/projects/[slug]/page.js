import ProjectPage from '@/components/project/ProjectPage';
import { getContent } from '@/data/content';
import { projects } from '@/data/work.mjs';

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const { name, line } = getContent('ar').projects[slug];
  return { title: name, description: line };
}

export default async function ArabicProject({ params }) {
  const { slug } = await params;
  return <ProjectPage lang="ar" slug={slug} />;
}
