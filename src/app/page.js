import HeroSection from '@/components/home/HeroSection';
import StatementSection from '@/components/home/StatementSection';
import FeaturedProjects from '@/components/home/FeaturedProjects';
import ServicesPreview from '@/components/home/ServicesPreview';
import CTASection from '@/components/home/CTASection';
import { buildHomeStructuredData, serializeJsonLd } from '@/lib/structuredData';

export const metadata = {
  alternates: { canonical: '/' },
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
      <ServicesPreview />
      <CTASection />
    </>
  );
}
