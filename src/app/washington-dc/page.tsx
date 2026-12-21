import { LandingPage } from '@/components/LandingPage'
import { pageMetadata } from '@/lib/metadata'
import { related, REVIEWED } from '@/lib/related'
import { areas } from '@/lib/schema'
import { licensingStatement, site } from '@/lib/site'

const path = '/washington-dc'
const title = 'For Clients in Washington, D.C.'
const description =
  'How Washington, D.C. residents work with Haq Law Firm: Maryland estate planning and employment matters, and D.C. matters handled with D.C.-licensed co-counsel.'

export const metadata = pageMetadata(
  'Legal Help for Washington, D.C. Residents',
  description,
  path,
)

const dcIntro = site.licensing.dcAdmitted
  ? 'Maheen Haq is admitted in both Maryland and the District of Columbia and represents clients on both sides of the line.'
  : 'Many D.C. residents work, own property, or were harmed in Maryland — matters Haq Law Firm can handle directly. For matters governed by D.C. law, the firm works alongside D.C.-licensed co-counsel.'

export default function WashingtonDC() {
  return (
    <LandingPage
      path={path}
      eyebrow="Washington, D.C."
      title={title}
      description={description}
      reviewed={REVIEWED}
      crumbs={[{ name: 'Washington, D.C.', path }]}
      serviceSchema={{
        name: 'Legal services for Washington, D.C. residents',
        path,
        description,
        serviceType:
          'Estate planning, employment law and civil rights (Maryland matters and D.C. co-counsel)',
        areaServed: [areas.dc],
      }}
      intro={<p>{dcIntro}</p>}
      quickAnswer={{
        question: 'Can a D.C. resident hire Haq Law Firm?',
        answer:
          'Yes. If your matter is governed by Maryland law — for example, you work for a Maryland employer, own property in Maryland, or the incident happened in Maryland — the firm can represent you directly. For matters governed by D.C. law, the firm works with D.C.-licensed co-counsel, with your written agreement.',
      }}
      sections={[
        {
          heading: 'When Maryland law applies to D.C. residents',
          bullets: [
            'You work for an employer in Montgomery County, Prince George’s County or elsewhere in Maryland and faced discrimination, harassment or retaliation there.',
            'You own a home or other real estate in Maryland, which may need Maryland planning to avoid a separate Maryland probate.',
            'You were harmed by police or officials in Maryland.',
          ],
        },
        {
          heading: 'D.C. matters, handled with co-counsel',
          paragraphs: [
            'Estate plans for D.C. residents, and claims under the D.C. Human Rights Act or against D.C. agencies, are governed by D.C. law. For those matters, the firm partners with a D.C.-licensed attorney so you get the benefit of both: Maheen’s involvement and a lawyer admitted where your case belongs. Any fee sharing is disclosed to you and agreed to in writing.',
          ],
        },
        {
          heading: 'Islamic estate planning for D.C. families',
          paragraphs: [
            'Muslim families in the District who want an estate plan built on fara’id can start with a consultation. Where D.C. law governs, the documents are prepared with D.C. co-counsel so they meet District requirements.',
          ],
        },
      ]}
      notice={<p>{licensingStatement()}</p>}
      faqs={[
        {
          question: 'Is Maheen Haq licensed in D.C.?',
          answer: site.licensing.dcAdmitted
            ? 'Yes. Maheen Haq is admitted to the District of Columbia Bar as well as in Maryland.'
            : 'Maheen Haq is licensed in Maryland, and her application for admission to the District of Columbia Bar is pending. Until she is admitted, D.C.-law matters are handled with D.C.-licensed co-counsel.',
        },
        {
          question:
            'I live in D.C. but work in Maryland. Which law protects me?',
          answer:
            'Generally the law where you work. A D.C. resident working in Maryland is usually protected by Maryland’s Fair Employment Practices Act and any applicable county law, along with federal law.',
        },
        {
          question:
            'I live in D.C. and own a house in Maryland. Do I need a Maryland plan?',
          answer:
            'Real estate is generally probated where it is located, so Maryland property can require a separate Maryland probate. Holding it in a revocable trust is a common way to avoid that.',
        },
      ]}
      related={[related.maryland, related.virginia, related.coCounsel]}
    />
  )
}
