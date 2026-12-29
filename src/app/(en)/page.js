import HomePage from '@/components/home/HomePage';
import { buildHomeStructuredData, buildMetadata, serializeJsonLd } from '@/lib/seo';

export const metadata = buildMetadata('en');

export default function EnglishHome() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildHomeStructuredData('en')) }}
      />
      <HomePage lang="en" />
    </>
  );
}
