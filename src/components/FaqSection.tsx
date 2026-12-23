import clsx from 'clsx'

import { Container } from '@/components/Container'
import { FadeIn } from '@/components/FadeIn'
import { JsonLd } from '@/components/JsonLd'
import { type Faq, faqPage } from '@/lib/schema'

/**
 * Visible question-and-answer list plus matching FAQPage markup. Answers are
 * written answer-first so search snippets and AI assistants can quote them.
 * Uses <details> so every answer is in the HTML (crawlable) but collapsed.
 */
export function FaqSection({
  faqs,
  title = 'Frequently asked questions',
  className,
}: {
  faqs: Array<Faq>
  title?: string
  className?: string
}) {
  return (
    <Container className={clsx('mt-24 sm:mt-32', className)}>
      <JsonLd data={faqPage(faqs)} />
      <FadeIn className="max-w-3xl">
        <h2 className="font-display text-3xl font-medium tracking-tight text-burgundy-900">
          {title}
        </h2>
        <div className="mt-8 divide-y divide-burgundy-900/10 border-y border-burgundy-900/10">
          {faqs.map((faq) => (
            <details key={faq.question} className="group py-5">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-left font-display text-lg font-semibold text-burgundy-900 [&::-webkit-details-marker]:hidden">
                <h3>{faq.question}</h3>
                <span
                  aria-hidden="true"
                  className="mt-1 shrink-0 text-burgundy-600 transition group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-4 text-base text-warm-700">{faq.answer}</p>
            </details>
          ))}
        </div>
      </FadeIn>
    </Container>
  )
}
