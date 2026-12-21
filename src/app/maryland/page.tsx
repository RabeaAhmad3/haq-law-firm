import Link from 'next/link'

import { LandingPage } from '@/components/LandingPage'
import { pageMetadata } from '@/lib/metadata'
import { related, REVIEWED } from '@/lib/related'
import { areas } from '@/lib/schema'
import { marylandJurisdictions } from '@/lib/site'

const path = '/maryland'
const title = 'A Maryland Law Firm for Your Family, Your Work and Your Rights'
const description =
  'Haq Law Firm serves clients across all 23 Maryland counties and Baltimore City in estate planning, Islamic estate planning, employment law and civil rights.'

export const metadata = pageMetadata(
  'Maryland Law Firm Serving All 23 Counties',
  description,
  path,
)

const link = 'font-semibold text-burgundy-900 underline underline-offset-4'

export default function Maryland() {
  return (
    <LandingPage
      path={path}
      eyebrow="Serving Maryland"
      title={title}
      description={description}
      reviewed={REVIEWED}
      crumbs={[{ name: 'Maryland', path }]}
      serviceSchema={{
        name: 'Maryland legal services',
        path,
        description,
        serviceType: 'Estate planning, employment law and civil rights',
        areaServed: [areas.maryland],
      }}
      intro={
        <p>
          Maheen Haq is a Maryland-licensed attorney who grew up organizing in
          Hagerstown and studied at UMBC. Haq Law Firm represents individuals
          and families throughout the state.
        </p>
      }
      quickAnswer={{
        question: 'What does Haq Law Firm do for Maryland clients?',
        answer:
          'Haq Law Firm prepares wills, trusts, powers of attorney and advance directives — including Islamic estate plans — and represents employees and individuals in discrimination, harassment, wrongful termination, police misconduct and other civil rights matters anywhere in Maryland.',
      }}
      sections={[
        {
          heading: 'Practice areas for Maryland clients',
          bullets: [
            <>
              <Link href="/maryland/estate-planning" className={link}>
                Maryland estate planning
              </Link>{' '}
              — wills, revocable trusts, powers of attorney, advance directives
              and guardian nominations under Maryland law.
            </>,
            <>
              <Link href="/islamic-estate-planning" className={link}>
                Islamic estate planning
              </Link>{' '}
              — wills and trusts that follow fara&apos;id and satisfy Maryland
              requirements.
            </>,
            <>
              <Link href="/maryland/employment-law" className={link}>
                Maryland employment law
              </Link>{' '}
              — discrimination, harassment, retaliation, wrongful termination
              and unpaid wages.
            </>,
            <>
              <Link href="/maryland/civil-rights" className={link}>
                Maryland civil rights
              </Link>{' '}
              — police misconduct, excessive force and the rights of
              incarcerated people.
            </>,
          ],
        },
        {
          heading: 'Where we serve in Maryland',
          paragraphs: [
            `Haq Law Firm works with clients in every Maryland jurisdiction: ${marylandJurisdictions.join(', ')}.`,
            "Estate matters are handled through each county's Register of Wills and Orphans' Court. Employment and civil rights cases may be brought in Maryland circuit courts, before the Maryland Commission on Civil Rights or a county human rights agency, or in the U.S. District Court for the District of Maryland, which sits in Baltimore and Greenbelt.",
          ],
        },
        {
          heading: 'Working with the firm',
          paragraphs: [
            'Your first step is a confidential consultation, where we talk through your situation, your goals and your options. Much of the work can be done by phone, video and secure document exchange. Maryland wills must still be signed in front of witnesses, and we arrange that signing with you.',
          ],
        },
      ]}
      faqs={[
        {
          question: 'Is Maheen Haq licensed in Maryland?',
          answer:
            'Yes. Maheen Haq is licensed to practice law in Maryland and represents clients statewide.',
        },
        {
          question: 'Which Maryland counties does Haq Law Firm serve?',
          answer:
            'All of them — all 23 counties and Baltimore City, including Montgomery, Prince George’s, Howard, Anne Arundel, Baltimore County, Frederick and Washington County.',
        },
        {
          question: 'Do I need to meet in person?',
          answer:
            'Usually not for consultations and planning meetings, which can be held by phone or video. Signing a Maryland will requires witnesses, so that step is arranged in person.',
        },
        {
          question:
            'I live in D.C. or Virginia but my issue is in Maryland. Can you help?',
          answer:
            'Often, yes. If you work in Maryland, own property in Maryland, or the events happened in Maryland, Maryland law may apply and the firm may be able to represent you directly.',
        },
      ]}
      related={[related.dc, related.virginia, related.coCounsel]}
    />
  )
}
