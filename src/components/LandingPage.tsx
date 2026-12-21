import Link from 'next/link'

import { Button } from '@/components/Button'
import { ContactSection } from '@/components/ContactSection'
import { Container } from '@/components/Container'
import { FadeIn } from '@/components/FadeIn'
import { FaqSection } from '@/components/FaqSection'
import { JsonLd } from '@/components/JsonLd'
import { RootLayout } from '@/components/RootLayout'
import {
  type Crumb,
  type Faq,
  breadcrumbs,
  service,
  webPage,
} from '@/lib/schema'
import { formatDate } from '@/lib/formatDate'
import { site } from '@/lib/site'

export type LandingSection = {
  id?: string
  heading: string
  paragraphs?: Array<React.ReactNode>
  bullets?: Array<React.ReactNode>
}

export type RelatedLink = { title: string; href: string; description: string }

export type LandingPageProps = {
  path: string
  eyebrow: string
  title: string
  /** Meta description; also used for schema. */
  description: string
  intro: React.ReactNode
  /** 40–60 word answer to the page's main question, for snippets and AI answers. */
  quickAnswer: { question: string; answer: string }
  sections: Array<LandingSection>
  notice?: React.ReactNode
  faqs: Array<Faq>
  related?: Array<RelatedLink>
  crumbs: Array<Crumb>
  serviceSchema?: Parameters<typeof service>[0]
  /** ISO date the attorney last reviewed the page. */
  reviewed: string
}

export function LandingPage(props: LandingPageProps) {
  const schema: Array<object> = [
    webPage({
      path: props.path,
      name: props.title,
      description: props.description,
      reviewed: props.reviewed,
    }),
    breadcrumbs(props.crumbs),
  ]
  if (props.serviceSchema) schema.push(service(props.serviceSchema))

  return (
    <RootLayout>
      <JsonLd data={schema} />

      <Container className="mt-24 sm:mt-32 lg:mt-40">
        <FadeIn>
          <nav aria-label="Breadcrumb" className="text-sm text-warm-600">
            <ol className="flex flex-wrap gap-x-2">
              <li>
                <Link href="/" className="hover:text-burgundy-900">
                  Home
                </Link>
              </li>
              {props.crumbs.map((crumb, i) => (
                <li key={crumb.path} className="flex gap-x-2">
                  <span aria-hidden="true">/</span>
                  {i === props.crumbs.length - 1 ? (
                    <span aria-current="page">{crumb.name}</span>
                  ) : (
                    <Link href={crumb.path} className="hover:text-burgundy-900">
                      {crumb.name}
                    </Link>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <p className="mt-10 font-display text-base font-semibold text-burgundy-900">
            {props.eyebrow}
          </p>
          <h1 className="mt-6 max-w-5xl font-display text-5xl font-medium tracking-tight text-balance text-burgundy-900 sm:text-6xl">
            {props.title}
          </h1>
          <div className="mt-6 max-w-3xl text-xl text-warm-600">
            {props.intro}
          </div>
          <p className="mt-6 text-sm text-warm-600">
            By{' '}
            <Link href="/about" className="font-semibold text-burgundy-900">
              {site.attorney.name}
            </Link>
            , {site.attorney.jobTitle} · Last reviewed{' '}
            <time dateTime={props.reviewed}>{formatDate(props.reviewed)}</time>
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="/contact">Schedule a Consultation</Button>
            <Button href={`tel:${site.phone.replace(/-/g, '')}`} invert>
              Call {site.phoneDisplay}
            </Button>
          </div>
        </FadeIn>
      </Container>

      <Container className="mt-16">
        <FadeIn className="max-w-3xl rounded-3xl bg-gold-100 p-8 sm:p-10">
          <h2 className="font-display text-xl font-semibold text-burgundy-900">
            {props.quickAnswer.question}
          </h2>
          <p className="mt-4 text-lg text-warm-800">
            {props.quickAnswer.answer}
          </p>
        </FadeIn>
      </Container>

      <Container className="mt-16 sm:mt-24">
        <div className="max-w-3xl space-y-16">
          {props.sections.map((section) => (
            <FadeIn key={section.heading}>
              <section id={section.id} className="scroll-mt-10">
                <h2 className="font-display text-3xl font-medium tracking-tight text-burgundy-900">
                  {section.heading}
                </h2>
                {section.paragraphs?.map((p, i) => (
                  <p key={i} className="mt-6 text-lg text-warm-700">
                    {p}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="mt-6 list-disc space-y-3 pl-5 text-base text-warm-700 marker:text-burgundy-600">
                    {section.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                )}
              </section>
            </FadeIn>
          ))}
        </div>
      </Container>

      {props.notice && (
        <Container className="mt-16">
          <FadeIn className="max-w-3xl rounded-2xl border border-burgundy-900/15 bg-white/60 p-6 text-sm text-warm-700">
            {props.notice}
          </FadeIn>
        </Container>
      )}

      <FaqSection faqs={props.faqs} />

      {props.related && props.related.length > 0 && (
        <Container className="mt-24 sm:mt-32">
          <FadeIn>
            <h2 className="font-display text-2xl font-semibold text-burgundy-900">
              Related
            </h2>
            <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {props.related.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="block h-full rounded-3xl bg-white/60 p-6 ring-1 ring-burgundy-900/10 transition hover:bg-gold-100"
                  >
                    <span className="font-display text-lg font-semibold text-burgundy-900">
                      {link.title}
                    </span>
                    <span className="mt-2 block text-sm text-warm-700">
                      {link.description}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </FadeIn>
        </Container>
      )}

      <ContactSection />
    </RootLayout>
  )
}
