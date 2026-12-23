import { site, marylandJurisdictions } from '@/lib/site'

/**
 * Schema.org JSON-LD builders. Entities share stable @ids so search engines
 * and AI answer engines can join the firm, the attorney and each service
 * into one knowledge-graph entity, whichever page they read first.
 */

export const ids = {
  website: `${site.url}/#website`,
  firm: `${site.url}/#firm`,
  attorney: `${site.url}/#maheen-haq`,
}

const maryland = {
  '@type': 'State',
  name: 'Maryland',
  sameAs: 'https://en.wikipedia.org/wiki/Maryland',
}
const dc = {
  '@type': 'AdministrativeArea',
  name: 'Washington, D.C.',
  sameAs: 'https://en.wikipedia.org/wiki/Washington,_D.C.',
}
const virginia = {
  '@type': 'State',
  name: 'Virginia',
  sameAs: 'https://en.wikipedia.org/wiki/Virginia',
}

export const areas = { maryland, dc, virginia }

export function firmGraph() {
  const sameAs = site.sameAs.length ? { sameAs: [...site.sameAs] } : {}
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': ids.website,
        url: site.url,
        name: site.name,
        publisher: { '@id': ids.firm },
        inLanguage: 'en-US',
      },
      {
        '@type': 'LegalService',
        '@id': ids.firm,
        name: site.name,
        url: site.url,
        logo: `${site.url}/logo.png`,
        image: `${site.url}/opengraph-image`,
        telephone: site.phone,
        email: site.email,
        priceRange: '$$',
        description:
          'Boutique law firm providing estate planning (including Islamic, Shariah-informed wills and trusts), employment law, and civil rights representation in Maryland, with referral and co-counsel relationships for clients in Washington, D.C., Virginia and other states.',
        ...(site.foundingYear
          ? { foundingDate: String(site.foundingYear) }
          : {}),
        founder: { '@id': ids.attorney },
        employee: { '@id': ids.attorney },
        areaServed: [
          maryland,
          ...marylandJurisdictions.map((name) => ({
            '@type': 'AdministrativeArea',
            name: `${name}, Maryland`,
          })),
          dc,
          virginia,
        ],
        knowsAbout: [
          'Estate planning',
          'Islamic estate planning',
          'Islamic wills (wasiyyah)',
          "Islamic inheritance (fara'id)",
          'Wills',
          'Revocable living trusts',
          'Power of attorney',
          'Advance medical directives',
          'Guardianship of minor children',
          'Employment discrimination',
          'Workplace harassment',
          'Wrongful termination',
          'Retaliation',
          'Whistleblower protection',
          'Wage and hour claims',
          'Civil rights',
          'Police misconduct',
          'Excessive force',
          'Incarceree rights',
          'Religious discrimination',
        ],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Legal services',
          itemListElement: [
            serviceRef('Estate Planning', '/estate-planning'),
            serviceRef('Islamic Estate Planning', '/islamic-estate-planning'),
            serviceRef('Employment Law', '/employment'),
            serviceRef('Civil Rights', '/civil-rights'),
          ],
        },
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'new client consultations',
          telephone: site.phone,
          email: site.email,
          areaServed: ['US-MD', 'US-DC', 'US-VA'],
          availableLanguage: ['English'],
        },
        ...sameAs,
      },
      {
        '@type': 'Person',
        '@id': ids.attorney,
        name: site.attorney.name,
        jobTitle: site.attorney.jobTitle,
        url: `${site.url}/about`,
        image: `${site.url}/maheen-haq.jpg`,
        worksFor: { '@id': ids.firm },
        alumniOf: site.attorney.alumniOf.map((name) => ({
          '@type': 'CollegeOrUniversity',
          name,
        })),
        hasCredential: [
          {
            '@type': 'EducationalOccupationalCredential',
            credentialCategory: 'Juris Doctor',
            recognizedBy: {
              '@type': 'CollegeOrUniversity',
              name: 'Georgetown University Law Center',
            },
          },
          {
            '@type': 'EducationalOccupationalCredential',
            credentialCategory: 'Bar admission',
            name: 'Admitted to the Maryland Bar',
            recognizedBy: {
              '@type': 'Organization',
              name: 'Supreme Court of Maryland',
            },
          },
        ],
        knowsAbout: [
          'Estate planning',
          'Islamic estate planning',
          'Employment law',
          'Civil rights litigation',
          'Police accountability',
        ],
        sameAs: [...site.attorney.sameAs, ...site.sameAs],
      },
    ],
  }
}

function serviceRef(name: string, path: string) {
  return {
    '@type': 'Offer',
    itemOffered: {
      '@type': 'Service',
      '@id': `${site.url}${path}#service`,
      name,
      url: `${site.url}${path}`,
    },
  }
}

export type Crumb = { name: string; path: string }

export function breadcrumbs(crumbs: Array<Crumb>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Home', path: '/' }, ...crumbs].map(
      (crumb, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: crumb.name,
        item: `${site.url}${crumb.path === '/' ? '' : crumb.path}`,
      }),
    ),
  }
}

export function service({
  name,
  path,
  description,
  serviceType,
  areaServed = [maryland],
}: {
  name: string
  path: string
  description: string
  serviceType: string
  areaServed?: Array<object>
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${site.url}${path}#service`,
    name,
    serviceType,
    description,
    url: `${site.url}${path}`,
    provider: { '@id': ids.firm },
    areaServed,
  }
}

export type Faq = { question: string; answer: string }

export function faqPage(faqs: Array<Faq>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  }
}

export function webPage({
  path,
  name,
  description,
  reviewed,
}: {
  path: string
  name: string
  description: string
  reviewed?: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${site.url}${path}#webpage`,
    url: `${site.url}${path}`,
    name,
    description,
    isPartOf: { '@id': ids.website },
    about: { '@id': ids.firm },
    author: { '@id': ids.attorney },
    ...(reviewed
      ? { lastReviewed: reviewed, reviewedBy: { '@id': ids.attorney } }
      : {}),
    inLanguage: 'en-US',
  }
}

export function article({
  path,
  title,
  description,
  date,
}: {
  path: string
  title: string
  description: string
  date: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${site.url}${path}#article`,
    headline: title,
    description,
    datePublished: date,
    dateModified: date,
    url: `${site.url}${path}`,
    mainEntityOfPage: `${site.url}${path}`,
    author: {
      '@id': ids.attorney,
      '@type': 'Person',
      name: site.attorney.name,
    },
    publisher: { '@id': ids.firm },
    inLanguage: 'en-US',
  }
}
