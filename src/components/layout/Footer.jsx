'use client';

import Link from 'next/link';
import { navigation } from '@/data/navigation';
import { siteMetadata } from '@/data/siteMetadata';

// Public profiles of the same person. Each link points back to this site's
// owner, which helps search engines treat them as one identity.
const profileLinks = [
  { label: 'Instagram', href: siteMetadata.social.instagram },
  { label: 'Facebook', href: siteMetadata.social.facebook },
  { label: 'X', href: siteMetadata.social.x },
  { label: 'Khamsat', href: siteMetadata.social.khamsat },
  { label: 'Mostaql', href: siteMetadata.social.mostaql },
  { label: 'Baaeed', href: siteMetadata.social.baaeed },
  { label: 'dev.to', href: siteMetadata.social.devto },
  { label: 'Hashnode', href: siteMetadata.social.hashnode },
  { label: 'Stack Overflow', href: siteMetadata.social.stackoverflow },
];

export default function Footer() {
  // The Arabic services page is listed here only, so it has an internal link
  // without taking a place in the header navigation.
  const allNavLinks = [
    ...navigation.main,
    ...navigation.secondary,
    { label: 'Services (Arabic)', href: '/services' },
  ];

  return (
    <footer className="bg-bg-secondary/60 border-t border-border-subtle mt-24 md:mt-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12">
          {/* Brand Column */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-bg-primary border border-border-default flex items-center justify-center font-mono font-bold text-accent text-sm">
                MF
              </div>
              <span className="text-base font-bold text-text-primary tracking-tight">
                {siteMetadata.name}
              </span>
            </div>
            <p className="text-sm text-text-secondary max-w-sm leading-relaxed">
              {siteMetadata.tagline} I build REST APIs with guarded state machines and tenant isolation.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="space-y-4">
            <h3 className="font-mono text-xs uppercase tracking-widest text-text-muted">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {allNavLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-text-secondary hover:text-text-primary hover:translate-x-0.5 transition-all inline-block duration-150"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect & Direct Channels */}
          <div className="space-y-4">
            <h3 className="font-mono text-xs uppercase tracking-widest text-text-muted">
              Connect
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={siteMetadata.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-secondary hover:text-accent transition-colors inline-flex items-center gap-1.5 break-all"
                >
                  GitHub
                  <span className="text-xs text-text-muted">↗</span>
                </a>
              </li>
              <li>
                <a
                  href={siteMetadata.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-secondary hover:text-accent transition-colors inline-flex items-center gap-1.5 break-all"
                >
                  LinkedIn
                  <span className="text-xs text-text-muted">↗</span>
                </a>
              </li>
              {profileLinks.map((profile) => (
                <li key={profile.label}>
                  <a
                    href={profile.href}
                    target="_blank"
                    rel="me noopener noreferrer"
                    className="text-text-secondary hover:text-accent transition-colors inline-flex items-center gap-1.5 break-all"
                  >
                    {profile.label}
                    <span className="text-xs text-text-muted">↗</span>
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${siteMetadata.email}`}
                  className="text-text-secondary hover:text-accent transition-colors inline-flex items-center gap-1.5 break-all"
                >
                  {siteMetadata.email}
                </a>
              </li>
              <li>
                <a
                  href="/resume/Mohammed_Ferwana_Resume.pdf"
                  download="Mohammed_Ferwana_Resume.pdf"
                  className="text-text-secondary hover:text-accent transition-colors inline-flex items-center gap-1.5 break-all"
                >
                  Download Résumé (PDF)
                  <span className="text-xs text-text-muted">↓</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 pt-8 border-t border-border-subtle flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-text-muted">
          <p>© {new Date().getFullYear()} {siteMetadata.name}.</p>
        </div>
      </div>
    </footer>
  );
}
