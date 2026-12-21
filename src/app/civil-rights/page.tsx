import Image from 'next/image'

import { ContactSection } from '@/components/ContactSection'
import { Container } from '@/components/Container'
import { FadeIn } from '@/components/FadeIn'
import { RootLayout } from '@/components/RootLayout'
import imageProtest from '@/images/maheen-palestine-protest.png'
import { FaqSection } from '@/components/FaqSection'
import { JsonLd } from '@/components/JsonLd'
import { areas, breadcrumbs, service } from '@/lib/schema'
import { pageMetadata } from '@/lib/metadata'
import Link from 'next/link'

const description =
  'Civil rights representation — police misconduct, excessive force, and incarceree rights — from Haq Law Firm.'

export const metadata = pageMetadata(
  'Civil Rights & Police Misconduct Attorney',
  description,
  '/civil-rights',
)

const faqs = [
  {
    question: 'What is a Section 1983 claim?',
    answer:
      'Section 1983 is the federal law that lets people sue state and local officials, including police officers and jail staff, who violate their constitutional rights while acting under government authority.',
  },
  {
    question: 'What counts as excessive force?',
    answer:
      'Force that is objectively unreasonable under the circumstances, judged by factors such as the seriousness of the suspected offense, whether the person posed an immediate threat, and whether they were resisting or trying to flee.',
  },
  {
    question: 'What is qualified immunity?',
    answer:
      'A defense that shields officials from damages unless they violated clearly established law. It does not apply to every claim, and it does not protect local governments themselves.',
  },
  {
    question: 'What should I do after police misconduct?',
    answer:
      'Get medical care, photograph injuries, write down what happened while it is fresh, preserve any video and witness names, and talk to a civil rights attorney before making statements. Some notice deadlines are as short as one year.',
  },
]

export default function CivilRights() {
  return (
    <RootLayout>
      <JsonLd
        data={[
          service({
            name: 'Civil Rights',
            path: '/civil-rights',
            description,
            serviceType: 'Civil rights litigation',
            areaServed: [areas.maryland, areas.dc, areas.virginia],
          }),
          breadcrumbs([{ name: 'Civil Rights', path: '/civil-rights' }]),
        ]}
      />
      <Container className="mt-24 sm:mt-32 lg:mt-40">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <FadeIn>
            <p className="font-display text-base font-semibold text-burgundy-900">
              Practice Areas
            </p>
            <h1 className="mt-6 font-display text-5xl font-medium tracking-tight text-balance text-burgundy-900 sm:text-6xl">
              Civil Rights
            </h1>
            <p className="mt-6 max-w-xl text-xl text-warm-600">
              I advocate for individuals whose rights have been violated. My
              practice brings together civil rights litigation, years of
              grassroots organizing, and a commitment to meeting clients with
              compassion and respect.
            </p>
          </FadeIn>
          <FadeIn className="w-full max-w-md justify-self-center lg:justify-self-end">
            <Image
              src={imageProtest}
              alt="Maheen Haq speaking into a microphone with her fist raised at a Palestine protest"
              className="h-auto w-full rounded-3xl"
              sizes="(min-width: 1120px) 448px, (min-width: 1024px) 40vw, (min-width: 496px) 448px, calc(100vw - 48px)"
              placeholder="blur"
              priority
            />
          </FadeIn>
        </div>
      </Container>
      <Container className="mt-16 sm:mt-24">
        <FadeIn className="max-w-3xl">
          <h2 className="font-display text-3xl font-medium tracking-tight text-burgundy-900">
            Civil Rights &amp; Discrimination
          </h2>
          <p className="mt-6 text-lg text-warm-700">
            When your rights or your dignity are at stake, you need an advocate
            who will listen. I provide compassionate, skilled, and determined
            legal representation to individuals and families seeking
            accountability.
          </p>
          <ul className="mt-6 list-disc space-y-3 pl-5 text-base text-warm-700 marker:text-burgundy-600">
            <li>Police misconduct and brutality</li>
            <li>Excessive force</li>
            <li>Incarceree rights</li>
          </ul>
          <div className="mt-10 border-t border-burgundy-900/10 pt-10">
            <h2 className="font-display text-2xl font-semibold text-burgundy-900">
              Rooted in community
            </h2>
            <p className="mt-6 text-base text-warm-700">
              With over a decade of experience as a grassroots organizer, Maheen
              understands community-centered and movement lawyering. Her
              trauma-informed training and personal experience navigating police
              violence inform a practice where clients can feel heard and
              supported every step of the way.
            </p>
          </div>
        </FadeIn>
      </Container>
      <FaqSection faqs={faqs} />
      <Container className="mt-12">
        <p className="max-w-3xl text-base text-warm-700">
          Harmed in Maryland? See{' '}
          <Link
            href="/maryland/civil-rights"
            className="font-semibold text-burgundy-900 underline"
          >
            Maryland civil rights
          </Link>{' '}
          for Maryland notice deadlines and state constitutional claims.
        </p>
      </Container>
      <ContactSection />
    </RootLayout>
  )
}
