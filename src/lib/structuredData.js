import { siteMetadata } from '@/data/siteMetadata';

const personId = `${siteMetadata.siteUrl}/#person`;
const websiteId = `${siteMetadata.siteUrl}/#website`;

/**
 * JSON-LD graph for the home page: one Person and one WebSite.
 * `sameAs` ties every public profile to the same person, so search engines
 * can treat the handle, the site and the profiles as one identity.
 */
export function buildHomeStructuredData() {
  const { social } = siteMetadata;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': personId,
        name: siteMetadata.name,
        alternateName: [
          siteMetadata.handle,
          siteMetadata.alternateName,
          ...siteMetadata.nameVariants,
        ],
        url: siteMetadata.siteUrl,
        jobTitle: siteMetadata.title,
        description: siteMetadata.description,
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Gaza',
          addressCountry: 'PS',
        },
        knowsAbout: ['Node.js', 'Express', 'MongoDB', 'REST APIs', 'Backend development'],
        sameAs: [
          social.github,
          social.linkedin,
          social.instagram,
          social.khamsat,
          social.mostaql,
          social.baaeed,
          social.devto,
          social.hashnode,
          social.stackoverflow,
        ],
      },
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: siteMetadata.siteUrl,
        name: siteMetadata.name,
        alternateName: siteMetadata.handle,
        inLanguage: 'en',
        publisher: { '@id': personId },
      },
    ],
  };
}

/** Serialise JSON-LD for an inline script tag without letting "<" close it. */
export function serializeJsonLd(data) {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
