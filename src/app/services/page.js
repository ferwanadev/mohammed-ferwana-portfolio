import {
  ArrowsLeftRight, Article, BellRinging, Buildings, CalendarCheck, ChartBar, CloudArrowUp,
  CreditCard, Database, DeviceMobile, FileCsv, FileText, Gauge, Lock, MagnifyingGlass, Plugs, Rocket,
  ShieldCheck, ShoppingCart, Sparkle, Storefront, TestTube, UploadSimple, Wrench,
} from '@phosphor-icons/react/dist/ssr';
import Link from 'next/link';
import SectionHeading from '@/components/shared/SectionHeading';
import RevealOnScroll from '@/components/shared/RevealOnScroll';
import SpotlightCard from '@/components/shared/SpotlightCard';
import Button from '@/components/shared/Button';
import { serviceNeeds, serviceGroups, deliverables, workSteps, faqs } from '@/data/services';

const icons = {
  ArrowsLeftRight, Article, BellRinging, Buildings, CalendarCheck, ChartBar, CloudArrowUp,
  CreditCard, Database, DeviceMobile, FileCsv, FileText, Gauge, Lock, MagnifyingGlass, Plugs, Rocket,
  ShieldCheck, ShoppingCart, Sparkle, Storefront, TestTube, UploadSimple, Wrench,
};

const title = 'Backend Development Services';
const description =
  'Backend services by Mohammed Ferwana: REST APIs, e-commerce and SaaS backends, payments, login and permissions, integrations, testing, bug fixing and deployment.';

export const metadata = {
  alternates: { canonical: '/services' },
  title,
  description,
};

export default function ServicesPage() {
  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-5 sm:px-8">
      <RevealOnScroll>
        <SectionHeading
          as="h1"
          eyebrow="Services"
          title="The backend your product runs on"
          description="Tell me what your product needs to do. I build the server side: the data, the rules, the accounts, the payments and the API your app or website calls."
          className="mb-8 md:mb-10"
        />
        <div className="flex flex-wrap gap-3">
          <Button href="/contact" variant="primary" size="lg">
            Tell me about your project →
          </Button>
          <Button href="#build" variant="secondary" size="lg" external={false}>
            Browse services
          </Button>
        </div>
      </RevealOnScroll>

      <section aria-labelledby="needs-heading" className="mt-16 lg:mt-24">
        <h2 id="needs-heading" className="text-2xl sm:text-3xl font-bold tracking-tight text-text-primary mb-6">
          What do you need?
        </h2>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {serviceNeeds.map((item) => (
            <li key={item.need}>
              <SpotlightCard as="a" href={`#${item.target}`} className="block h-full p-6 focus-visible:ring-2 focus-visible:ring-accent">
                <h3 className="text-lg font-semibold text-text-primary leading-snug">“{item.need}”</h3>
                <p className="mt-2 text-sm text-text-secondary leading-relaxed">{item.answer}</p>
              </SpotlightCard>
            </li>
          ))}
        </ul>
      </section>

      {serviceGroups.map((group) => (
        <section
          key={group.id}
          id={group.id}
          aria-labelledby={`${group.id}-heading`}
          className="mt-16 lg:mt-24 pt-16 lg:pt-24 border-t border-border-subtle scroll-mt-24"
        >
          <RevealOnScroll>
            <div className="flex items-center gap-3 mb-3">
              <span aria-hidden="true" className="w-7 h-px bg-sun shrink-0" />
              <p className="font-mono text-xs uppercase tracking-widest text-ink-muted">{group.summary}</p>
            </div>
            <h2 id={`${group.id}-heading`} className="text-2xl sm:text-3xl font-bold tracking-tight text-text-primary">
              {group.title}
            </h2>
          </RevealOnScroll>

          <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {group.services.map((service) => {
              const Icon = icons[service.icon];
              return (
                <li key={service.title}>
                  <SpotlightCard className="h-full p-6">
                    <Icon aria-hidden="true" className="w-7 h-7 text-accent" />
                    <h3 className="mt-4 text-base font-semibold text-text-primary">{service.title}</h3>
                    <p className="mt-2 text-sm text-text-secondary leading-relaxed">{service.description}</p>
                  </SpotlightCard>
                </li>
              );
            })}
          </ul>

          {group.proof && (
            <Link
              href={group.proof.href}
              className="inline-block mt-6 font-mono text-xs uppercase tracking-wider text-ink underline underline-offset-4"
            >
              {group.proof.label}
            </Link>
          )}
        </section>
      ))}

      <section aria-labelledby="process-heading" className="mt-16 lg:mt-24 pt-16 lg:pt-24 border-t border-border-subtle">
        <h2 id="process-heading" className="text-2xl sm:text-3xl font-bold tracking-tight text-text-primary">
          How we work
        </h2>
        <ol className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {workSteps.map((step, index) => (
            <li key={step.title} className="rounded-[14px] bg-surface border border-line p-6">
              <span aria-hidden="true" className="font-mono text-sm text-sun">0{index + 1}</span>
              <h3 className="mt-3 text-base font-semibold text-text-primary">{step.title}</h3>
              <p className="mt-2 text-sm text-text-secondary leading-relaxed">{step.description}</p>
            </li>
          ))}
        </ol>

        <div className="mt-4 rounded-[14px] bg-surface border border-line p-6 sm:p-8">
          <h3 className="text-lg font-semibold text-text-primary">What you get</h3>
          <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-text-secondary">
            {deliverables.map((item) => (
              <li key={item} className="flex gap-3">
                <span aria-hidden="true" className="text-accent">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="faq-heading" className="mt-16 lg:mt-24 pt-16 lg:pt-24 border-t border-border-subtle">
        <h2 id="faq-heading" className="text-2xl sm:text-3xl font-bold tracking-tight text-text-primary">
          Questions clients ask
        </h2>
        <div className="mt-8 divide-y divide-border-subtle rounded-2xl bg-bg-secondary border border-border-default">
          {faqs.map((faq) => (
            <details key={faq.question} className="group p-5 sm:p-6">
              <summary className="cursor-pointer text-base font-semibold text-text-primary focus-visible:ring-2 focus-visible:ring-accent rounded">
                {faq.question}
              </summary>
              <p className="mt-3 text-sm text-text-secondary leading-relaxed max-w-[65ch]">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <div className="mt-16 lg:mt-24 rounded-2xl bg-bg-secondary border border-border-default p-6 sm:p-8 md:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <h2 className="text-xl sm:text-2xl font-bold text-text-primary tracking-tight">
            Not on the list?
          </h2>
          <p className="text-sm text-text-secondary leading-relaxed">
            Describe what you want to build. I will tell you if I am the right person for it.
          </p>
        </div>
        <Button href="/contact" variant="primary" size="md" className="shrink-0">
          Start a conversation →
        </Button>
      </div>
    </div>
  );
}
