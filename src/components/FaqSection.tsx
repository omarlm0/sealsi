import type { FaqItem } from '../i18n/copy'

type FaqSectionProps = {
  id: string
  eyebrow: string
  title1: string
  title2?: string
  items: readonly FaqItem[]
  tone?: 'paper' | 'ivory'
}

export function FaqSection({
  id,
  eyebrow,
  title1,
  title2,
  items,
  tone = 'paper',
}: FaqSectionProps) {
  const headingId = `${id}-title`

  return (
    <section
      className={`section faq-section${tone === 'ivory' ? ' faq-section-ivory' : ''}`}
      id={id}
      aria-labelledby={headingId}
    >
      <div className="wrap">
        <div className="section-head faq-head">
          <div>
            <span className="eyebrow">{eyebrow}</span>
            <h2 id={headingId}>
              {title1}
              {title2 ? (
                <>
                  <br />
                  {title2}
                </>
              ) : null}
            </h2>
          </div>
        </div>

        <div className="faq-list">
          {items.map((item, index) => (
            <details className="faq-item" key={item.question} open={index === 0}>
              <summary>
                <span>{item.question}</span>
                <span className="faq-toggle" aria-hidden="true" />
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
