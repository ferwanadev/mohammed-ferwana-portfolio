import Link from 'next/link';
import SectionHeading from '@/components/shared/SectionHeading';
import RevealOnScroll from '@/components/shared/RevealOnScroll';
import SpotlightCard from '@/components/shared/SpotlightCard';
import Button from '@/components/shared/Button';
import { serviceGroups } from '@/data/services';

export default function ServicesPreview() {
  return (
    <section className="py-16 lg:py-24 border-t border-border-subtle">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <SectionHeading
            title="Services"
            description="What I build for clients, from a new API to fixing the one you have."
            className="mb-0 md:mb-0"
          />
          <Button href="/services" variant="secondary" size="md">
            View All Services →
          </Button>
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
          {serviceGroups.map((group, idx) => (
            <li key={group.id}>
              <RevealOnScroll delay={0.08 * idx} className="h-full">
                <SpotlightCard className="h-full p-6">
                  <h3 className="text-base font-semibold text-text-primary">
                    <Link href={`/services#${group.id}`} className="hover:text-accent transition-colors">
                      {group.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm text-text-secondary leading-relaxed">{group.summary}</p>
                </SpotlightCard>
              </RevealOnScroll>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
