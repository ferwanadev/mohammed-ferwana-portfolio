import HeroSection from '@/components/home/HeroSection';
import StatementSection from '@/components/home/StatementSection';
import FeaturedProjects from '@/components/home/FeaturedProjects';
import CTASection from '@/components/home/CTASection';
import { buildHomeStructuredData, serializeJsonLd } from '@/lib/structuredData';

export const metadata = {
  alternates: { canonical: '/', languages: { en: '/', ar: '/ar', 'x-default': '/' } },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildHomeStructuredData()) }}
      />
      <HeroSection />
      <StatementSection />
      <FeaturedProjects />
      <CTASection />
    </>
  );
}
