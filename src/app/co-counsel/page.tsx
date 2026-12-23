import { LandingPage } from '@/components/LandingPage'
import { pageMetadata } from '@/lib/metadata'
import { related, REVIEWED } from '@/lib/related'
import { licensingStatement } from '@/lib/site'

const path = '/co-counsel'
const title = 'Co-Counsel and Referrals, Nationwide'
const description =
  'How clients and attorneys outside Maryland work with Haq Law Firm on Islamic estate planning, employment and civil rights matters through co-counsel and referral relationships.'

export const metadata = pageMetadata(
  'Co-Counsel & Attorney Referrals Nationwide',
  description,
  path,
)

export default function CoCounsel() {
  return (
    <LandingPage
      path={path}
      eyebrow="Outside Maryland"
      title={title}
      description={description}
      reviewed={REVIEWED}
      crumbs={[{ name: 'Co-Counsel & Referrals', path }]}
      intro={
        <p>
          Families and workers across the country reach out to Haq Law Firm —
          often for Islamic estate planning, or for an advocate who understands
          their community. When your matter is outside Maryland, the firm works
          with attorneys licensed in your state so you can still get that
          perspective on your case.
        </p>
      }
      quickAnswer={{
        question: 'What does co-counsel mean for me as a client?',
        answer:
          'Co-counsel means two law firms work on your matter together: an attorney licensed in your state handles the work that requires that license, and Haq Law Firm contributes its experience. You agree to the arrangement in writing, including how any fee is shared, and the arrangement does not increase the total fee because of the division.',
      }}
      sections={[
        {
          heading: 'For clients outside Maryland',
          bullets: [
            'Islamic estate planning: documents prepared under your state’s law with local co-counsel, built around fara’id.',
            'Employment discrimination, including religious discrimination and accommodation claims.',
            'Civil rights claims, including police misconduct and the rights of incarcerated people.',
          ],
          paragraphs: [
            'Start with a consultation. If your matter is a good fit, the firm will introduce you to a trusted attorney in your state and propose how the two firms will work together. If it is not, you will get a referral.',
          ],
        },
        {
          heading: 'For attorneys',
          paragraphs: [
            'Haq Law Firm welcomes referrals of Maryland estate planning, employment and civil rights matters, and partners with attorneys in other jurisdictions who would like co-counsel on Islamic estate planning or on employment and civil rights cases involving Muslim clients and communities. Referral and fee-sharing arrangements follow the rules of professional conduct in each jurisdiction, including written client consent.',
          ],
        },
      ]}
      notice={<p>{licensingStatement()}</p>}
      faqs={[
        {
          question: 'Can Haq Law Firm help me if I don’t live in Maryland?',
          answer:
            'Often, yes — either directly, if Maryland or federal law applies to your matter, or through a co-counsel arrangement with an attorney licensed in your state.',
        },
        {
          question: 'Does co-counsel cost more?',
          answer:
            'No. When two firms share a fee, the division is disclosed to you and agreed to in writing, and it does not increase the total fee because of the division.',
        },
        {
          question: 'How do attorneys refer a case to Haq Law Firm?',
          answer:
            'Call or email the firm with a short summary of the matter and the client’s contact preferences. The firm will run a conflict check and respond promptly.',
        },
      ]}
      related={[related.islamic, related.dc, related.virginia]}
    />
  )
}
