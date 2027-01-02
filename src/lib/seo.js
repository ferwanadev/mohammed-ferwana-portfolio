import { getContent } from '@/data/content';
import { siteMetadata } from '@/data/siteMetadata';
import { LANGS, englishPath, pathFor } from './site.mjs';

const { siteUrl, social } = siteMetadata;
const PERSON = `${siteUrl}/#person`;
const WEBSITE = `${siteUrl}/#website`;

/** Absolute address of a page. The home page has no slash at the end. */
export function urlFor(lang, slug) {
  const path = pathFor(lang, slug);
  return path === '/' ? siteUrl : siteUrl + path;
}

/** The same page in each language. English is for everyone else, where it has the page. */
export function languagesFor(slug) {
  const ar = urlFor('ar', slug);
  const path = slug ? englishPath(slug) : '/';
  const en = path && (path === '/' ? siteUrl : siteUrl + path);
  return { ...(en && { en }), ar, 'x-default': en || ar };
}

/** Metadata of the home page, or of one project when a slug is given. */
export function buildMetadata(lang, slug) {
  const { meta, header, projects } = getContent(lang);
  const title = slug ? `${projects[slug].name} | ${header.home}` : meta.title;
  const description = slug ? projects[slug].line : meta.description;
  // Made by scripts/make-share-images.mjs.
  const image = { url: `${siteUrl}/images/share/${lang}.jpg`, width: 1200, height: 630, alt: meta.shareAlt };

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    authors: [{ name: siteMetadata.name, url: siteUrl }],
    alternates: { canonical: urlFor(lang, slug), languages: languagesFor(slug) },
    openGraph: {
      type: 'website',
      locale: lang === 'ar' ? 'ar_AR' : 'en_US',
      url: urlFor(lang, slug),
      siteName: header.home,
      title,
      description,
      images: [image],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}

/**
 * JSON-LD for the home page. `sameAs` ties every public profile to one person,
 * so search engines treat the handle, the site and the profiles as one identity.
 * The Arabic page leaves the city out on purpose.
 */
export function buildHomeStructuredData(lang) {
  const english = lang === 'en';

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': `${urlFor(lang)}#profile`,
        url: urlFor(lang),
        inLanguage: lang,
        isPartOf: { '@id': WEBSITE },
        mainEntity: { '@id': PERSON },
      },
      {
        '@type': 'Person',
        '@id': PERSON,
        name: siteMetadata.name,
        givenName: 'Mohammed',
        familyName: 'Ferwana',
        alternateName: [siteMetadata.handle, siteMetadata.alternateName, ...siteMetadata.nameVariants],
        url: siteUrl,
        image: `${siteUrl}/images/portrait.jpg`,
        jobTitle: siteMetadata.title,
        description: english ? siteMetadata.description : getContent(lang).meta.description,
        ...(english && { address: { '@type': 'PostalAddress', addressLocality: 'Gaza', addressCountry: 'PS' } }),
        knowsAbout: ['Node.js', 'Express', 'MongoDB', 'REST APIs', 'Backend development'],
        sameAs: Object.values(social),
      },
      {
        '@type': 'WebSite',
        '@id': WEBSITE,
        url: siteUrl,
        name: siteMetadata.name,
        alternateName: siteMetadata.handle,
        inLanguage: LANGS,
        publisher: { '@id': PERSON },
      },
    ],
  };
}

/** Text for an inline script tag. "<" is escaped so that it cannot close the tag. */
export function serializeJsonLd(data) {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
