/**
 * Every indexable page outside the blog, with the date its content last
 * changed. The sitemap and llms.txt read this list, so a new page only needs
 * an entry here. Update `updated` when a page's content changes: honest
 * lastmod dates are what get search engines to recrawl quickly.
 */
export type SitePage = {
  path: string
  title: string
  summary: string
  updated: string
  group: 'firm' | 'practice' | 'location'
}

export const sitePages: Array<SitePage> = [
  {
    path: '/',
    title: 'Haq Law Firm',
    summary:
      'Boutique firm for estate planning, Islamic estate planning, employment law and civil rights.',
    updated: '2026-12-21',
    group: 'firm',
  },
  {
    path: '/about',
    title: 'About Maheen Haq',
    summary:
      'Background of attorney Maheen Haq: Georgetown Law, DOJ Special Litigation Section, civil rights organizing.',
    updated: '2026-12-21',
    group: 'firm',
  },
  {
    path: '/estate-planning',
    title: 'Estate Planning',
    summary:
      'Wills, trusts, powers of attorney, advance directives and guardianship planning.',
    updated: '2026-12-21',
    group: 'practice',
  },
  {
    path: '/islamic-estate-planning',
    title: 'Islamic Estate Planning',
    summary:
      "Islamic wills (wasiyyah) and trusts that follow fara'id inheritance shares and are valid under Maryland law.",
    updated: '2026-12-21',
    group: 'practice',
  },
  {
    path: '/employment',
    title: 'Employment Law',
    summary:
      'Representation for employees facing discrimination, harassment, wrongful termination, retaliation and unpaid wages.',
    updated: '2026-12-21',
    group: 'practice',
  },
  {
    path: '/civil-rights',
    title: 'Civil Rights',
    summary: 'Police misconduct, excessive force and incarceree rights.',
    updated: '2026-12-21',
    group: 'practice',
  },
  {
    path: '/maryland',
    title: 'Maryland Attorney',
    summary:
      'Haq Law Firm serves clients in all 23 Maryland counties and Baltimore City.',
    updated: '2026-12-21',
    group: 'location',
  },
  {
    path: '/maryland/estate-planning',
    title: 'Maryland Estate Planning Attorney',
    summary:
      'Maryland wills, trusts, probate avoidance, and Maryland estate and inheritance tax planning.',
    updated: '2026-12-21',
    group: 'location',
  },
  {
    path: '/maryland/employment-law',
    title: 'Maryland Employment Lawyer',
    summary:
      'Maryland Fair Employment Practices Act, MCCR and EEOC charges, county human rights laws, and wage claims.',
    updated: '2026-12-21',
    group: 'location',
  },
  {
    path: '/maryland/civil-rights',
    title: 'Maryland Civil Rights Attorney',
    summary:
      'Section 1983 and Maryland Declaration of Rights claims for police misconduct and excessive force in Maryland.',
    updated: '2026-12-21',
    group: 'location',
  },
  {
    path: '/washington-dc',
    title: 'Clients in Washington, D.C.',
    summary:
      'How D.C. residents work with Haq Law Firm on Maryland and federal matters, and through D.C. co-counsel.',
    updated: '2026-12-21',
    group: 'location',
  },
  {
    path: '/virginia',
    title: 'Clients in Virginia',
    summary:
      'How Virginia residents work with Haq Law Firm on Maryland matters and through Virginia co-counsel.',
    updated: '2026-12-21',
    group: 'location',
  },
  {
    path: '/co-counsel',
    title: 'Co-Counsel & Referrals Nationwide',
    summary:
      'How clients and attorneys outside Maryland work with Haq Law Firm through co-counsel and referral arrangements.',
    updated: '2026-12-21',
    group: 'location',
  },
  {
    path: '/contact',
    title: 'Contact',
    summary: 'Schedule a confidential consultation.',
    updated: '2026-12-21',
    group: 'firm',
  },
  {
    path: '/blog',
    title: 'Resources',
    summary:
      'Articles on workplace rights, discrimination and estate planning.',
    updated: '2026-12-21',
    group: 'firm',
  },
]
