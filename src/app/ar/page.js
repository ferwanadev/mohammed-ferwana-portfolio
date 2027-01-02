import HomePage from '@/components/home/HomePage';
import { buildHomeStructuredData, buildMetadata, serializeJsonLd } from '@/lib/seo';

export const metadata = buildMetadata('ar');

export default function ArabicHome() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildHomeStructuredData('ar')) }}
      />
      <HomePage lang="ar" />
    </>
  );
}
