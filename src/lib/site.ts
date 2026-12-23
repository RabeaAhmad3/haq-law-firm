/**
 * Single source of truth for the firm's identity (NAP), licensing and
 * service area. Schema.org markup, llms.txt, the footer and every location
 * page read from here, so update facts in one place.
 *
 * Licensing drives copy: pages outside Maryland only promise referral or
 * co-counsel work unless the matching flag below is true.
 */

export const site = {
  name: 'Haq Law Firm',
  url: 'https://haqlegal.com',
  phone: '+1-240-490-2868',
  phoneDisplay: '(240) 490-2868',
  email: 'maheen@haqlegal.com',
  foundingYear: 2025 as number | undefined, // August 2025, per Maheen's LinkedIn
  attorney: {
    name: 'Maheen Haq',
    jobTitle: 'Attorney at Law',
    alumniOf: [
      'Georgetown University Law Center',
      'University of Maryland, Baltimore County',
    ],
    /** Maheen's own profiles. Firm profiles go in `sameAs` below. */
    sameAs: ['https://www.linkedin.com/in/maheen-haq-9590bb296'],
  },
  licensing: {
    maryland: true,
    /** Application to the D.C. Bar is pending. Flip to true once admitted. */
    dcAdmitted: false,
    dcPending: true,
    virginia: false,
    /**
     * Federal courts Maheen is admitted to, e.g.
     * 'U.S. District Court for the District of Maryland'.
     * TODO: fill in exact court names before merging.
     */
    federalCourts: [] as string[],
  },
  /**
   * Public profiles of the firm (Google Business Profile, Bing Places,
   * directories that list the firm, etc.). Added to schema `sameAs`,
   * which is how search engines and AI assistants tie listings to this site.
   * TODO: add each URL once the profile exists.
   */
  sameAs: [] as string[],
} as const

export function licensingStatement() {
  const parts = ['Maheen Haq is licensed to practice law in Maryland.']
  if (site.licensing.dcAdmitted) {
    parts.push('She is also admitted to the District of Columbia Bar.')
  } else if (site.licensing.dcPending) {
    parts.push(
      'Her application for admission to the District of Columbia Bar is pending.',
    )
  }
  if (site.licensing.federalCourts.length > 0) {
    parts.push(
      `She is admitted to practice before the ${site.licensing.federalCourts.join(', ')}.`,
    )
  }
  return parts.join(' ')
}

/** Maryland's 23 counties plus Baltimore City, for areaServed and the hub page. */
export const marylandJurisdictions = [
  'Allegany County',
  'Anne Arundel County',
  'Baltimore City',
  'Baltimore County',
  'Calvert County',
  'Caroline County',
  'Carroll County',
  'Cecil County',
  'Charles County',
  'Dorchester County',
  'Frederick County',
  'Garrett County',
  'Harford County',
  'Howard County',
  'Kent County',
  'Montgomery County',
  "Prince George's County",
  "Queen Anne's County",
  "St. Mary's County",
  'Somerset County',
  'Talbot County',
  'Washington County',
  'Wicomico County',
  'Worcester County',
]
