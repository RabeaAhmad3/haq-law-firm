import Link from 'next/link'

import { Container } from '@/components/Container'
import { FadeIn } from '@/components/FadeIn'
import { Logo } from '@/components/Logo'
import { practiceAreas } from '@/lib/practiceAreas'
import { licensingStatement } from '@/lib/site'

const navigation = [
  {
    title: 'Practice Areas',
    links: [
      ...practiceAreas,
      { title: 'Islamic Estate Planning', href: '/islamic-estate-planning' },
    ],
  },
  {
    title: 'Areas We Serve',
    links: [
      { title: 'Maryland', href: '/maryland' },
      { title: 'Washington, D.C.', href: '/washington-dc' },
      { title: 'Virginia', href: '/virginia' },
      { title: 'Co-Counsel & Referrals', href: '/co-counsel' },
    ],
  },
  {
    title: 'Firm',
    links: [
      { title: 'Home', href: '/' },
      { title: 'About', href: '/about' },
      { title: 'Resources', href: '/blog' },
      { title: 'Contact', href: '/contact' },
    ],
  },
]

function Navigation() {
  return (
    <nav>
      <ul role="list" className="grid grid-cols-2 gap-8 sm:grid-cols-3">
        {navigation.map((section, sectionIndex) => (
          <li key={sectionIndex}>
            <div className="font-display text-sm font-semibold tracking-wider text-burgundy-900">
              {section.title}
            </div>
            <ul role="list" className="mt-4 text-sm text-warm-700">
              {section.links.map((link, linkIndex) => (
                <li key={linkIndex} className="mt-4">
                  <Link
                    href={link.href}
                    className="transition hover:text-burgundy-900"
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </nav>
  )
}

function ContactInfo() {
  return (
    <div className="max-w-sm">
      <h2 className="font-display text-sm font-semibold tracking-wider text-burgundy-900">
        Contact Us
      </h2>
      <div className="mt-4 text-sm text-warm-700">
        <p>
          <a
            href="tel:+12404902868"
            className="transition hover:text-burgundy-900"
          >
            (240) 490-2868
          </a>
        </p>
        <p className="mt-1">
          <a
            href="mailto:maheen@haqlegal.com"
            className="transition hover:text-burgundy-900"
          >
            maheen@haqlegal.com
          </a>
        </p>
      </div>
    </div>
  )
}

export function Footer() {
  return (
    <Container as="footer" className="mt-24 w-full sm:mt-32 lg:mt-40">
      <FadeIn>
        <div className="grid grid-cols-1 gap-x-8 gap-y-16 lg:grid-cols-2">
          <Navigation />
          <div className="flex lg:justify-end">
            <ContactInfo />
          </div>
        </div>
        <div className="mt-24 mb-20 flex flex-wrap items-end justify-between gap-x-6 gap-y-4 border-t border-warm-200 pt-12">
          <Link href="/" aria-label="Home">
            <Logo />
          </Link>
          <div className="text-right">
            <p className="mb-2 max-w-xl text-sm text-warm-700 sm:ml-auto">
              {licensingStatement()}
            </p>
            <p className="text-sm text-warm-700">
              © Haq Law Firm {new Date().getFullYear()}. All rights reserved.
            </p>
            <p className="mt-2 text-xs text-warm-500">
              This website is for informational purposes only and does not
              constitute legal advice. Attorney advertising.
            </p>
          </div>
        </div>
      </FadeIn>
    </Container>
  )
}
