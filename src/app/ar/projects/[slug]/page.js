import ProjectPage from '@/components/project/ProjectPage';
import { projects } from '@/data/work.mjs';
import { buildMetadata } from '@/lib/seo';

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return buildMetadata('ar', slug);
}

export default async function ArabicProject({ params }) {
  const { slug } = await params;
  return <ProjectPage lang="ar" slug={slug} />;
}
