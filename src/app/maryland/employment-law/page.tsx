import { LandingPage } from '@/components/LandingPage'
import { pageMetadata } from '@/lib/metadata'
import { related, REVIEWED } from '@/lib/related'
import { areas } from '@/lib/schema'

const path = '/maryland/employment-law'
const title = 'Maryland Employment Lawyer for Employees'
const description =
  'Representation for Maryland employees facing discrimination, harassment, religious discrimination, retaliation, wrongful termination and unpaid wages — before the MCCR, EEOC, county agencies and the courts.'

export const metadata = pageMetadata(
  'Maryland Employment Discrimination Lawyer',
  description,
  path,
)

export default function MarylandEmploymentLaw() {
  return (
    <LandingPage
      path={path}
      eyebrow="Maryland Employment Law"
      title={title}
      description={description}
      reviewed={REVIEWED}
      crumbs={[
        { name: 'Maryland', path: '/maryland' },
        { name: 'Employment Law', path },
      ]}
      serviceSchema={{
        name: 'Maryland Employment Law',
        path,
        description,
        serviceType: 'Employment law (employee-side)',
        areaServed: [areas.maryland],
      }}
      intro={
        <p>
          Maryland employees are protected by federal law, Maryland&apos;s own
          anti-discrimination statute, and — in several counties — local human
          rights laws that go further still. Knowing which applies, and which
          deadline is running, is where a strong claim starts.
        </p>
      }
      quickAnswer={{
        question:
          'How long do I have to file a discrimination complaint in Maryland?',
        answer:
          'In most cases, you must file a charge with the Maryland Commission on Civil Rights (MCCR) or the EEOC within 300 days of the discriminatory act. Some claims, such as harassment and claims under county human rights laws, follow different deadlines, so speak with an attorney as early as possible.',
      }}
      sections={[
        {
          heading: 'Laws that protect Maryland workers',
          bullets: [
            'Maryland Fair Employment Practices Act — prohibits discrimination based on race, color, religion, sex, age, national origin, marital status, sexual orientation, gender identity, genetic information, disability and other protected traits, and prohibits retaliation.',
            'Title VII of the Civil Rights Act, the Americans with Disabilities Act and the Age Discrimination in Employment Act at the federal level.',
            "County human rights laws in Montgomery County, Prince George's County, Howard County and Baltimore City, each enforced by a local agency.",
            'Maryland Wage Payment and Collection Law and Maryland Wage and Hour Law, along with the federal Fair Labor Standards Act, for unpaid wages and overtime.',
          ],
        },
        {
          heading: 'Religious discrimination and accommodation',
          paragraphs: [
            'Employers must reasonably accommodate an employee’s religious practice unless doing so would cause substantial increased costs to the business — the standard the U.S. Supreme Court set in Groff v. DeJoy (2023). That can include time and space for daily prayer, Jumu’ah, schedule changes during Ramadan, leave for Eid, and religious dress and grooming such as hijab and beards. Harassment or adverse treatment because of your faith, ethnicity or national origin is unlawful as well.',
          ],
        },
        {
          heading: 'Wrongful termination and retaliation',
          paragraphs: [
            'Maryland is an at-will state, but an employer cannot fire you for a discriminatory reason, in retaliation for complaining about discrimination or harassment, for taking protected leave, or for reasons that violate a clear public policy. Retaliation claims are often the strongest claims in a case, even when the underlying complaint is disputed.',
          ],
        },
        {
          heading: 'Unpaid wages',
          paragraphs: [
            'Under the Maryland Wage Payment and Collection Law, a court that finds wages were withheld without a bona fide dispute may award up to three times the unpaid amount, plus reasonable attorney’s fees.',
          ],
        },
        {
          heading: 'Where Maryland employment claims are filed',
          paragraphs: [
            'Most discrimination claims begin with an administrative charge at the MCCR, the EEOC, or a county human rights agency — a charge filed with one is usually cross-filed with the other. After the agency process, claims can proceed in a Maryland circuit court or the U.S. District Court for the District of Maryland.',
          ],
        },
      ]}
      faqs={[
        {
          question: 'Do I have to file with the EEOC or MCCR before suing?',
          answer:
            'For most discrimination and retaliation claims under Title VII and Maryland’s Fair Employment Practices Act, yes — you must first file an administrative charge. Wage claims and some other claims can go directly to court.',
        },
        {
          question: 'What is the deadline to file an EEOC charge in Maryland?',
          answer:
            'Because Maryland has its own fair employment agency, the federal EEOC deadline is generally 300 days from the discriminatory act, rather than the 180 days that applies in some states.',
        },
        {
          question: 'Can my employer fire me for complaining about harassment?',
          answer:
            'No. Firing, demoting or otherwise punishing an employee for reporting discrimination or harassment, or for taking part in an investigation, is unlawful retaliation under both federal and Maryland law.',
        },
        {
          question: 'Does my employer have to let me pray at work?',
          answer:
            'Employers must reasonably accommodate religious practices, such as prayer breaks, unless the accommodation would impose substantial increased costs on the business. Many prayer accommodations cost little or nothing.',
        },
        {
          question: 'What should I bring to a consultation?',
          answer:
            'A timeline of what happened, any emails, texts or messages, performance reviews, your offer letter or contract, pay records, and the names of witnesses. Do not take confidential company documents you are not authorized to access.',
        },
      ]}
      related={[related.employment, related.dc, related.virginia]}
    />
  )
}
