import { siteMetadata } from '@/data/siteMetadata';

const personId = `${siteMetadata.siteUrl}/#person`;
const websiteId = `${siteMetadata.siteUrl}/#website`;

function buildPerson() {
  const { social } = siteMetadata;

  return {
    '@type': 'Person',
    '@id': personId,
    name: siteMetadata.name,
    givenName: 'Mohammed',
    familyName: 'Ferwana',
    alternateName: [
      siteMetadata.handle,
      siteMetadata.alternateName,
      ...siteMetadata.nameVariants,
    ],
    url: siteMetadata.siteUrl,
    image: `${siteMetadata.siteUrl}/images/portrait.jpg`,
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
      social.facebook,
      social.x,
      social.khamsat,
      social.mostaql,
      social.baaeed,
      social.devto,
      social.hashnode,
      social.stackoverflow,
    ],
  };
}

function buildWebSite() {
  return {
    '@type': 'WebSite',
    '@id': websiteId,
    url: siteMetadata.siteUrl,
    name: siteMetadata.name,
    alternateName: siteMetadata.handle,
    inLanguage: 'en',
    publisher: { '@id': personId },
  };
}

/**
 * JSON-LD graph for the home page: one Person and one WebSite.
 * `sameAs` ties every public profile to the same person, so search engines
 * can treat the handle, the site and the profiles as one identity.
 */
export function buildHomeStructuredData() {
  return {
    '@context': 'https://schema.org',
    '@graph': [buildPerson(), buildWebSite()],
  };
}

/**
 * JSON-LD graph for /about: a ProfilePage whose main entity is the same
 * Person as on the home page (same `@id`).
 */
export function buildProfileStructuredData() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': `${siteMetadata.siteUrl}/about#profile`,
        url: `${siteMetadata.siteUrl}/about`,
        inLanguage: 'en',
        isPartOf: { '@id': websiteId },
        mainEntity: { '@id': personId },
      },
      buildPerson(),
      buildWebSite(),
    ],
  };
}

/** Serialise JSON-LD for an inline script tag without letting "<" close it. */
export function serializeJsonLd(data) {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
