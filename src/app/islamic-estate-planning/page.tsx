import Link from 'next/link'

import { LandingPage } from '@/components/LandingPage'
import { pageMetadata } from '@/lib/metadata'
import { related, REVIEWED } from '@/lib/related'
import { areas } from '@/lib/schema'

const path = '/islamic-estate-planning'
const title = 'Islamic Estate Planning: Wills and Trusts That Honor Your Faith'
const description =
  "Islamic wills (wasiyyah) and trusts that follow fara'id inheritance shares and are valid under Maryland law. Shariah-informed estate planning for Muslim families from attorney Maheen Haq."

export const metadata = pageMetadata(
  'Islamic Estate Planning & Shariah Wills Attorney',
  description,
  path,
)

export default function IslamicEstatePlanning() {
  return (
    <LandingPage
      path={path}
      eyebrow="Islamic Estate Planning"
      title={title}
      description={description}
      reviewed={REVIEWED}
      crumbs={[
        { name: 'Estate Planning', path: '/estate-planning' },
        { name: 'Islamic Estate Planning', path },
      ]}
      serviceSchema={{
        name: 'Islamic Estate Planning',
        path,
        description,
        serviceType: 'Islamic estate planning (Islamic wills and trusts)',
        areaServed: [areas.maryland, areas.dc, areas.virginia],
      }}
      intro={
        <p>
          A Muslim family&apos;s estate plan has two jobs: it should reflect
          Islamic inheritance principles, and it has to hold up under state law.
          I draft wills and trusts that do both, so your wishes are carried out
          — not replaced by default state rules.
        </p>
      }
      quickAnswer={{
        question: 'What is an Islamic will?',
        answer:
          "An Islamic will (wasiyyah) directs that your estate be divided according to Islamic inheritance rules (fara'id), with up to one-third set aside for bequests to non-heirs or charity. To be enforceable in Maryland, it must also meet state formalities: it must be in writing, signed by you, and signed by two credible witnesses in your presence.",
      }}
      sections={[
        {
          heading: 'Why Muslims in America need a written estate plan',
          paragraphs: [
            "If you die without a valid will, Maryland's intestacy statute decides who inherits your probate property. Those rules were not written with fara'id in mind. For example, they give sons and daughters equal shares and set the surviving spouse's share by a different formula, and they say nothing about bequests to charity.",
            'A properly drafted plan lets you choose Islamic distribution instead, name the people you trust to carry it out, and give clear instructions for the things that matter most to a Muslim family — from guardianship of children to a prompt, dignified janazah.',
          ],
        },
        {
          heading: 'What an Islamic estate plan includes',
          bullets: [
            "An Islamic will (wasiyyah) that directs distribution according to fara'id after funeral costs and debts — including any unpaid mahr — are paid.",
            'Bequests of up to one-third of the estate for charity (sadaqah jariyah), a masjid or Islamic school, or relatives who are not heirs under Islamic law.',
            "A revocable living trust, when it fits, to hold assets outside probate, keep the plan private, and apply fara'id shares when the trust is distributed.",
            'Coordination of retirement accounts and life insurance, which pass by beneficiary designation rather than through your will.',
            'Guardian nominations for minor children, including a guardian who will raise them in the faith.',
            'Burial instructions and an advance medical directive that reflect your wishes on ghusl, janazah, prompt burial and end-of-life care.',
            'A durable power of attorney naming someone you trust to manage your finances if you cannot.',
          ],
        },
        {
          heading: 'How Maryland law interacts with Islamic inheritance',
          paragraphs: [
            "Maryland law generally lets you leave your property as you choose, which is what makes an Islamic will possible. One important exception is the surviving spouse's elective share: a spouse who is left less can elect to take one-third of the estate subject to election if you have surviving children or descendants, or one-half if you do not. That estate is broader than what passes under your will: it also counts revocable trusts, jointly owned property and certain lifetime transfers. Under fara'id, a wife's share is typically one-eighth when there are children, so this difference should be addressed directly, for example through a written agreement between spouses.",
            'Assets that pass by beneficiary designation or joint ownership also bypass a will entirely. A plan that only changes your will can leave much of your estate outside Islamic distribution. Reviewing every account and title is part of the work.',
          ],
        },
        {
          heading: 'Mixed-faith families, converts and blended families',
          paragraphs: [
            'Many families include relatives who are not Muslim, or children from more than one marriage. Under the prevailing view in Islamic law, a non-Muslim relative does not inherit a fixed share but can receive a bequest within the one-third portion. We can structure the plan to provide for the people you love within the guidance you follow.',
          ],
        },
        {
          heading: 'My role, and your scholar’s',
          paragraphs: [
            "Schools of thought (madhahib) differ on some inheritance questions, and every family's circumstances are different. My role is to draft documents that are legally valid and carry out your instructions precisely. For questions of fiqh — such as the shares appropriate to your family — I encourage you to consult a scholar you trust, and I will build the plan around that guidance.",
          ],
        },
        {
          heading: 'Islamic estate planning outside Maryland',
          paragraphs: [
            <>
              Wills and trusts are governed largely by the law of the state
              where you live and where your real estate is located. I prepare
              plans under Maryland law. If you live in Washington, D.C.,
              Virginia or another state, I can work with you alongside a locally
              licensed attorney —{' '}
              <Link href="/co-counsel" className="font-semibold underline">
                see how co-counsel works
              </Link>
              .
            </>,
          ],
        },
      ]}
      faqs={[
        {
          question: 'Is an Islamic will legally valid in Maryland?',
          answer:
            "Yes. Maryland does not require any particular distribution scheme, so a will that follows fara'id is valid as long as it meets Maryland's formal requirements: it must be in writing, signed by you, and attested and signed by two credible witnesses in your presence.",
        },
        {
          question: 'Can I leave more than one-third of my estate to charity?',
          answer:
            'Maryland law does not cap charitable gifts, but under the prevailing Islamic view, bequests to non-heirs are limited to one-third of the estate unless the heirs consent after death. Your plan can be written to follow the limit you and your scholar choose.',
        },
        {
          question: 'Do I need a trust, or is an Islamic will enough?',
          answer:
            'A will is enough for many families. A revocable living trust adds privacy, avoids probate for assets titled in the trust, can manage inheritances for young children, and can be especially useful if you own real estate in more than one state.',
        },
        {
          question: 'What happens to my 401(k), IRA and life insurance?',
          answer:
            "They go to whoever is named on the beneficiary designation form, regardless of what your will says. An Islamic estate plan should coordinate those forms, often by naming a trust that applies the fara'id shares.",
        },
        {
          question: 'Can my spouse override my Islamic will?',
          answer:
            'In Maryland, a surviving spouse can choose the statutory elective share — one-third of the estate subject to election with surviving descendants, one-half without — instead of what the will provides. That estate includes revocable trusts and jointly owned property, so a trust alone does not avoid it. Couples who both want Islamic distribution can address this in writing as part of their planning.',
        },
        {
          question: 'Can I name a guardian for my children in an Islamic will?',
          answer:
            'Yes. You can nominate a guardian and an alternate in your will. A court makes the final appointment based on the child’s best interests, but it gives significant weight to a parent’s written nomination.',
        },
        {
          question: 'Do you help Muslim families outside Maryland?',
          answer:
            'Plans are prepared under Maryland law. For families in Washington, D.C., Virginia and other states, Haq Law Firm works with locally licensed co-counsel so the documents meet your home state’s requirements.',
        },
      ]}
      related={[related.estatePlanning, related.mdEstate, related.coCounsel]}
    />
  )
}
