import Image from 'next/image'

import { ContactSection } from '@/components/ContactSection'
import { Container } from '@/components/Container'
import { FadeIn, FadeInStagger } from '@/components/FadeIn'
import { RootLayout } from '@/components/RootLayout'
import imageConsultation from '@/images/employment-consultation.png'
import { FaqSection } from '@/components/FaqSection'
import { JsonLd } from '@/components/JsonLd'
import { areas, breadcrumbs, service } from '@/lib/schema'
import { pageMetadata } from '@/lib/metadata'
import Link from 'next/link'

const services = [
  {
    title: 'Workplace Discrimination & Harassment',
    description:
      'I represent employees who have been subjected to workplace injustice and fight to hold employers accountable.',
    items: [
      'Sexual harassment or assault in the workplace',
      'Gender-based discrimination',
      'Ethnic or racial discrimination',
      'Hostile work environment',
      'Religious discrimination and denial of religious accommodation',
    ],
  },
  {
    title: 'Wrongful Termination & Retaliation',
    description:
      'I fight for employees who have been punished for standing up for their rights.',
    items: [
      'Wrongful termination',
      'Retaliation for reporting misconduct',
      'Whistleblower protection',
      'Unpaid wages and overtime violations',
    ],
  },
]

const description =
  'Representation for employees facing workplace discrimination, harassment, religious discrimination, retaliation, wrongful termination and unpaid wages.'

export const metadata = pageMetadata(
  'Employment Lawyer — Discrimination & Retaliation',
  description,
  '/employment',
)

const faqs = [
  {
    question: 'What counts as workplace discrimination?',
    answer:
      'Treating an employee worse in hiring, pay, promotion, discipline, firing or working conditions because of a protected trait such as race, religion, sex, national origin, age, disability, sexual orientation or gender identity.',
  },
  {
    question: 'What is a hostile work environment?',
    answer:
      'Harassment based on a protected trait that is severe or pervasive enough to change the conditions of your job. A single serious incident or a pattern of smaller ones can qualify.',
  },
  {
    question: 'Can I be fired for reporting discrimination?',
    answer:
      'No. Retaliating against an employee for reporting discrimination or harassment, supporting a coworker’s complaint, or taking part in an investigation is illegal under federal and state law.',
  },
  {
    question: 'Is there a deadline to bring a discrimination claim?',
    answer:
      'Yes, and it can be short. Most federal claims require an EEOC charge within 180 or 300 days of the discriminatory act, depending on the state. In Maryland, the deadline is generally 300 days.',
  },
  {
    question: 'Does my employer have to accommodate my religion?',
    answer:
      'Yes. Employers must reasonably accommodate religious practices — such as prayer, religious dress and holiday leave — unless doing so would impose substantial increased costs on the business.',
  },
]

export default function Employment() {
  return (
    <RootLayout>
      <JsonLd
        data={[
          service({
            name: 'Employment Law',
            path: '/employment',
            description,
            serviceType: 'Employment law (employee-side)',
            areaServed: [areas.maryland, areas.dc, areas.virginia],
          }),
          breadcrumbs([{ name: 'Employment', path: '/employment' }]),
        ]}
      />
      <Container className="mt-24 sm:mt-32 lg:mt-40">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <FadeIn>
            <p className="font-display text-base font-semibold text-burgundy-900">
              Practice Areas
            </p>
            <h1 className="mt-6 font-display text-5xl font-medium tracking-tight text-balance text-burgundy-900 sm:text-6xl">
              Employment
            </h1>
            <p className="mt-6 max-w-xl text-xl text-warm-600">
              When your livelihood or dignity is at stake, you deserve an
              advocate. I represent employees facing workplace harassment,
              discrimination, wrongful termination, and retaliation, and fight
              to hold employers accountable.
            </p>
          </FadeIn>
          <FadeIn className="w-full max-w-md justify-self-center lg:justify-self-end">
            <Image
              src={imageConsultation}
              alt="An employee speaking with an attentive advocate during a consultation"
              className="h-auto w-full rounded-3xl"
              sizes="(min-width: 1120px) 448px, (min-width: 1024px) 40vw, (min-width: 496px) 448px, calc(100vw - 48px)"
              placeholder="blur"
              priority
            />
          </FadeIn>
        </div>
      </Container>
      <Container className="mt-16 sm:mt-24">
        <FadeInStagger className="grid gap-8 lg:grid-cols-2">
          {services.map((service) => (
            <FadeIn
              key={service.title}
              className="rounded-3xl bg-white/60 p-8 ring-1 ring-burgundy-900/10 sm:p-10"
            >
              <h2 className="font-display text-2xl font-semibold text-burgundy-900">
                {service.title}
              </h2>
              <p className="mt-6 text-lg text-warm-700">
                {service.description}
              </p>
              <ul className="mt-6 list-disc space-y-3 pl-5 text-base text-warm-700 marker:text-burgundy-600">
                {service.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </FadeIn>
          ))}
        </FadeInStagger>
      </Container>
      <FaqSection faqs={faqs} />
      <Container className="mt-12">
        <p className="max-w-3xl text-base text-warm-700">
          Working in Maryland? See{' '}
          <Link
            href="/maryland/employment-law"
            className="font-semibold text-burgundy-900 underline"
          >
            Maryland employment law
          </Link>{' '}
          for MCCR, county human rights and wage claim rules.
        </p>
      </Container>
      <ContactSection />
    </RootLayout>
  )
}
