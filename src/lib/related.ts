import { type RelatedLink } from '@/components/LandingPage'

export const related = {
  estatePlanning: {
    title: 'Estate Planning',
    href: '/estate-planning',
    description:
      'Wills, trusts, powers of attorney, directives and guardianship.',
  },
  islamic: {
    title: 'Islamic Estate Planning',
    href: '/islamic-estate-planning',
    description: "Wills and trusts that follow fara'id and Maryland law.",
  },
  employment: {
    title: 'Employment Law',
    href: '/employment',
    description:
      'Discrimination, harassment, wrongful termination, retaliation.',
  },
  civilRights: {
    title: 'Civil Rights',
    href: '/civil-rights',
    description: 'Police misconduct, excessive force and incarceree rights.',
  },
  maryland: {
    title: 'Serving All of Maryland',
    href: '/maryland',
    description: 'Every Maryland county and Baltimore City.',
  },
  mdEstate: {
    title: 'Maryland Estate Planning',
    href: '/maryland/estate-planning',
    description: 'Maryland wills, probate, and estate and inheritance tax.',
  },
  mdEmployment: {
    title: 'Maryland Employment Law',
    href: '/maryland/employment-law',
    description:
      'MCCR and EEOC charges, county human rights laws, wage claims.',
  },
  mdCivilRights: {
    title: 'Maryland Civil Rights',
    href: '/maryland/civil-rights',
    description: 'Section 1983 and Maryland Declaration of Rights claims.',
  },
  dc: {
    title: 'Washington, D.C. Clients',
    href: '/washington-dc',
    description: 'Maryland and federal matters, plus D.C. co-counsel.',
  },
  virginia: {
    title: 'Virginia Clients',
    href: '/virginia',
    description: 'Maryland matters for Virginians, plus Virginia co-counsel.',
  },
  coCounsel: {
    title: 'Co-Counsel & Referrals',
    href: '/co-counsel',
    description: 'For clients and attorneys outside Maryland.',
  },
} satisfies Record<string, RelatedLink>

/** Date of the content draft; update when Maheen reviews or edits a page. */
export const REVIEWED = '2026-12-21'
