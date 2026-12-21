import { LandingPage } from '@/components/LandingPage'
import { pageMetadata } from '@/lib/metadata'
import { related, REVIEWED } from '@/lib/related'
import { areas } from '@/lib/schema'

const path = '/maryland/civil-rights'
const title = 'Maryland Civil Rights Attorney'
const description =
  'Representation for people in Maryland harmed by police misconduct, excessive force, and violations of incarcerated people’s rights, under Section 1983 and the Maryland Declaration of Rights.'

export const metadata = pageMetadata(
  'Maryland Civil Rights & Police Misconduct Attorney',
  description,
  path,
)

export default function MarylandCivilRights() {
  return (
    <LandingPage
      path={path}
      eyebrow="Maryland Civil Rights"
      title={title}
      description={description}
      reviewed={REVIEWED}
      crumbs={[
        { name: 'Maryland', path: '/maryland' },
        { name: 'Civil Rights', path },
      ]}
      serviceSchema={{
        name: 'Maryland Civil Rights Litigation',
        path,
        description,
        serviceType: 'Civil rights litigation',
        areaServed: [areas.maryland],
      }}
      intro={
        <p>
          Maheen Haq began investigating police violence in Hagerstown as a law
          student at the Georgetown Civil Rights Clinic and worked on policing
          cases at the Department of Justice&apos;s Special Litigation Section.
          She brings that experience to people across Maryland seeking
          accountability.
        </p>
      }
      quickAnswer={{
        question:
          'What is the deadline to sue the police for misconduct in Maryland?',
        answer:
          'Federal civil rights claims under 42 U.S.C. § 1983 in Maryland generally must be filed within three years. But claims against a county or city usually also require written notice to the local government within one year of the injury under the Local Government Tort Claims Act, so act quickly.',
      }}
      sections={[
        {
          heading: 'Civil rights claims we handle in Maryland',
          bullets: [
            'Excessive force during arrests, stops and protests',
            'False arrest, unlawful searches and malicious prosecution',
            'Police misconduct and brutality',
            'Medical neglect, abuse and unsafe conditions in jails and prisons',
            'Religious rights of incarcerated people, including religious diet and prayer',
          ],
        },
        {
          heading: 'Federal and Maryland law',
          paragraphs: [
            'Section 1983 lets people sue state and local officials who violate their constitutional rights. Maryland adds its own protections: Articles 24 and 26 of the Maryland Declaration of Rights protect due process and freedom from unreasonable searches and seizures, and Maryland courts recognize damages claims for their violation.',
            "The Maryland Police Accountability Act of 2021 repealed the Law Enforcement Officers' Bill of Rights and created a statewide use-of-force standard. Records of police misconduct investigations may also be requested under the Maryland Public Information Act.",
          ],
        },
        {
          heading: 'Notice requirements you cannot miss',
          paragraphs: [
            "Claims against a Maryland county, city or its employees under state law generally require written notice to the local government within one year of the injury under the Local Government Tort Claims Act. Claims against state agencies, such as state corrections facilities, have their own claim-filing requirements under the Maryland Tort Claims Act. People in prison generally must use the facility's grievance process before filing a federal lawsuit. Missing any of these steps can end a strong case.",
          ],
        },
      ]}
      faqs={[
        {
          question: 'Can I sue a police officer in Maryland?',
          answer:
            'Yes. You can bring federal claims under Section 1983 and state claims under the Maryland Declaration of Rights and Maryland tort law. Officers may raise defenses such as qualified immunity, and local governments are often responsible for paying judgments against their officers.',
        },
        {
          question: 'What is the Local Government Tort Claims Act notice?',
          answer:
            'It is a written notice of your claim that generally must be given to the county or municipality within one year of the injury before you can sue it or its employees for damages under Maryland law.',
        },
        {
          question: 'What should I do after police use force against me?',
          answer:
            'Get medical care and keep the records, photograph your injuries, write down everything you remember, save any video, collect witness names, and speak with a civil rights attorney before giving any statement about the incident.',
        },
        {
          question:
            'Can I file a lawsuit about conditions in a Maryland jail or prison?',
          answer:
            "Yes, but federal law generally requires people in prison to first exhaust the facility's grievance process, and the deadlines for grievances can be very short.",
        },
      ]}
      related={[related.civilRights, related.dc, related.coCounsel]}
    />
  )
}
