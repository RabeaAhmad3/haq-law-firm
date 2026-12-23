import { LandingPage } from '@/components/LandingPage'
import { pageMetadata } from '@/lib/metadata'
import { related, REVIEWED } from '@/lib/related'
import { areas } from '@/lib/schema'
import { licensingStatement } from '@/lib/site'

const path = '/virginia'
const title = 'For Clients in Virginia'
const description =
  'How Virginia residents work with Haq Law Firm: Maryland employment and estate matters handled directly, and Virginia matters through Virginia-licensed co-counsel.'

export const metadata = pageMetadata(
  'Legal Help for Virginia Residents',
  description,
  path,
)

export default function Virginia() {
  return (
    <LandingPage
      path={path}
      eyebrow="Virginia"
      title={title}
      description={description}
      reviewed={REVIEWED}
      crumbs={[{ name: 'Virginia', path }]}
      serviceSchema={{
        name: 'Legal services for Virginia residents',
        path,
        description,
        serviceType:
          'Maryland estate planning and employment matters; Virginia co-counsel',
        areaServed: [areas.virginia],
      }}
      intro={
        <p>
          Northern Virginia and Maryland are one region for work and family.
          When your matter touches Maryland, Haq Law Firm can help directly.
          When it is governed by Virginia law, the firm brings in
          Virginia-licensed co-counsel.
        </p>
      }
      quickAnswer={{
        question: 'Can a Virginia resident work with Haq Law Firm?',
        answer:
          'Yes, when the matter involves Maryland — for example, a job with a Maryland employer, property in Maryland, or an incident in Maryland. Haq Law Firm is not licensed in Virginia, so matters governed by Virginia law are handled together with a Virginia-licensed attorney.',
      }}
      sections={[
        {
          heading: 'Maryland matters for Virginia residents',
          bullets: [
            'Discrimination, harassment or retaliation at a job located in Maryland.',
            'Maryland real estate owned by a Virginia resident, which can otherwise require an ancillary probate in Maryland.',
            'Police misconduct or civil rights violations that took place in Maryland.',
          ],
        },
        {
          heading: 'Virginia matters, handled with co-counsel',
          paragraphs: [
            'Wills and trusts for Virginia residents and claims under the Virginia Human Rights Act are governed by Virginia law. Through referral and co-counsel relationships with Virginia attorneys, the firm can stay involved while making sure a lawyer licensed in Virginia handles the Virginia-law work. Any fee sharing is explained to you and agreed to in writing.',
          ],
        },
      ]}
      notice={<p>{licensingStatement()} She is not licensed in Virginia.</p>}
      faqs={[
        {
          question: 'Is Haq Law Firm licensed in Virginia?',
          answer:
            'No. Maheen Haq is licensed in Maryland. For matters governed by Virginia law, the firm works with Virginia-licensed co-counsel or refers you to a trusted Virginia attorney.',
        },
        {
          question:
            'I live in Virginia and own property in Maryland. What should I do?',
          answer:
            'Without planning, Maryland real estate can require an ancillary probate in Maryland in addition to probate in Virginia. A revocable trust that holds the Maryland property is a common way to avoid that second proceeding.',
        },
        {
          question:
            'I live in Virginia but work in Maryland. Which law protects me?',
          answer:
            'Usually the law where you work. Maryland’s Fair Employment Practices Act, any county human rights law, and federal law can all apply to a job located in Maryland.',
        },
      ]}
      related={[related.maryland, related.dc, related.coCounsel]}
    />
  )
}
