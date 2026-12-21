import Link from 'next/link'

import { LandingPage } from '@/components/LandingPage'
import { pageMetadata } from '@/lib/metadata'
import { related, REVIEWED } from '@/lib/related'
import { areas } from '@/lib/schema'

const path = '/maryland/estate-planning'
const title = 'Maryland Estate Planning Attorney'
const description =
  'Maryland wills, revocable trusts, powers of attorney, advance directives and guardianship, with planning for Maryland probate and Maryland estate and inheritance tax.'

export const metadata = pageMetadata(
  'Maryland Estate Planning Attorney — Wills & Trusts',
  description,
  path,
)

export default function MarylandEstatePlanning() {
  return (
    <LandingPage
      path={path}
      eyebrow="Maryland Estate Planning"
      title={title}
      description={description}
      reviewed={REVIEWED}
      crumbs={[
        { name: 'Maryland', path: '/maryland' },
        { name: 'Estate Planning', path },
      ]}
      serviceSchema={{
        name: 'Maryland Estate Planning',
        path,
        description,
        serviceType: 'Estate planning',
        areaServed: [areas.maryland],
      }}
      intro={
        <p>
          Maryland has its own rules for signing a will, its own probate
          process, and — unusually — both an estate tax and an inheritance tax.
          A plan built around those rules saves your family time, money and
          uncertainty.
        </p>
      }
      quickAnswer={{
        question: 'What makes a will valid in Maryland?',
        answer:
          'A Maryland will must be in writing, signed by the person making it (or by someone else in their presence and at their direction), and attested and signed by two or more credible witnesses in that person’s presence. The person must be at least 18 and of sound mind.',
      }}
      sections={[
        {
          heading: 'Estate planning documents for Maryland families',
          bullets: [
            'Last will and testament, naming your personal representative (Maryland’s term for an executor) and guardians for minor children.',
            'Revocable living trust, to keep assets out of probate and manage inheritances over time.',
            'Durable financial power of attorney, using the framework of the Maryland General and Limited Power of Attorney Act.',
            'Advance directive under the Maryland Health Care Decisions Act, naming a health care agent and recording your treatment wishes.',
            <>
              <Link
                href="/islamic-estate-planning"
                className="font-semibold text-burgundy-900 underline"
              >
                Islamic wills and trusts
              </Link>{' '}
              that follow fara&apos;id and Maryland law.
            </>,
          ],
        },
        {
          heading: 'How Maryland probate works',
          paragraphs: [
            "In Maryland, estates are opened with the Register of Wills in the county where the person lived, and disputes go to that county's Orphans' Court. A small estate — Maryland probate assets worth $50,000 or less, or $100,000 or less when the surviving spouse is the only heir or beneficiary — can use a simplified process. Larger estates go through regular administration, which takes longer and involves inventories, accountings and notice to creditors.",
            'Assets held in a revocable trust, owned jointly with survivorship rights, or passing by beneficiary designation do not go through probate. Thoughtful titling is often the simplest way to spare your family a long administration.',
          ],
        },
        {
          heading: 'Maryland estate tax and inheritance tax',
          paragraphs: [
            'Maryland is the only state that imposes both an estate tax and an inheritance tax. The Maryland estate tax applies to estates above a $5 million exemption. The inheritance tax depends on who receives property: spouses, children and other lineal relatives are exempt, while some beneficiaries — such as nieces, nephews, cousins and friends — may owe tax on what they receive. Your plan should account for both.',
          ],
        },
        {
          heading: 'Protecting a surviving spouse and children',
          paragraphs: [
            "Maryland gives a surviving spouse the right to an elective share of the estate, and Maryland courts appoint guardians for minor children based on the children's best interests — giving weight to the guardian you nominate. Naming guardians, setting up a trust for children's inheritances, and coordinating beneficiary designations are core parts of every family plan.",
          ],
        },
      ]}
      faqs={[
        {
          question: 'Does a Maryland will need to be notarized?',
          answer:
            'No. Maryland requires two credible witnesses, not a notary. Signing in a supervised ceremony, with adult witnesses who receive nothing under the will and can be reached later, helps avoid disputes during probate.',
        },
        {
          question: 'How long does probate take in Maryland?',
          answer:
            'A small estate can often be handled in a few months. Regular estates generally stay open at least six months to allow creditors to come forward and frequently take a year or longer, depending on the assets and any disputes.',
        },
        {
          question: 'Does Maryland have an estate tax?',
          answer:
            'Yes. Maryland taxes estates above a $5 million exemption, and it also has a separate inheritance tax that applies to some beneficiaries who are not close relatives.',
        },
        {
          question: 'Who is exempt from Maryland inheritance tax?',
          answer:
            'Property passing to a spouse, children and other lineal descendants, parents and grandparents is exempt, along with several other categories. Property passing to more distant relatives and friends may be taxed. Confirm current rules with an attorney or the Register of Wills, as the statute is amended from time to time.',
        },
        {
          question: 'Do I need a living trust in Maryland?',
          answer:
            'Not always. A trust is most valuable if you want to avoid probate, keep your plan private, own real estate in more than one state, or manage inheritances for young or vulnerable beneficiaries.',
        },
        {
          question: 'What happens if I die without a will in Maryland?',
          answer:
            "Maryland's intestacy law decides who inherits your probate property, the court appoints a personal representative, and a court decides who raises your minor children without any guidance from you.",
        },
      ]}
      related={[related.islamic, related.estatePlanning, related.virginia]}
    />
  )
}
