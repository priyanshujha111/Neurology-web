import { useId, useState } from 'react'
import { neurologyFaqs } from '../data/neurologyFaqs.js'

// Tailwind classes for each variant. Colours, fonts, sizes and shadows come from the
// theme tokens in index.css. Light is left-aligned on the page background; dark is
// centred, indigo-to-ink with teal accents.
const variants = {
  light: {
    section: 'bg-page font-body',
    container: 'mx-auto max-w-285 px-4 py-14 sm:px-6 sm:py-18',
    inner: 'max-w-170',
    title:
      'mb-6 text-left font-display text-faq-title leading-heading font-bold tracking-heading text-indigo-deep',
    list: 'flex flex-col gap-2.5',
    item: (open) => (open ? 'border-teal-tint-55 bg-white shadow-glow' : 'border-line bg-white'),
    button: () => 'px-5 py-4.5 font-semibold text-indigo-deep sm:px-6 sm:py-5',
    answer: 'px-5 pb-5 text-faq-a leading-answer font-normal text-muted sm:px-6 sm:pb-5.5',
  },
  dark: {
    section: 'bg-faq-dark font-body',
    container: 'mx-auto max-w-285 px-4 py-16 sm:px-6 sm:py-24',
    inner: 'mx-auto max-w-192.5',
    title:
      'mx-auto mb-10 max-w-160 text-center text-balance font-display text-faq-title-dark leading-display font-semibold tracking-display text-white sm:mb-14',
    list: 'flex flex-col gap-3',
    item: (open) =>
      open
        ? 'border-teal-glass-60 bg-glass-6 shadow-faq-open'
        : 'border-glass-10 bg-glass-4 always-hover:border-glass-22',
    button: (open) =>
      `p-4.5 font-medium transition-[color] duration-250 ease-standard motion-reduce:transition-none sm:px-6 sm:py-5.5 ${
        open ? 'text-white' : 'text-mist group-always-hover/faq:text-white'
      }`,
    answer:
      'px-4.5 pb-4.5 text-faq-a leading-answer-loose font-normal text-mist-dim sm:px-6 sm:pb-5.5',
  },
}

function PlusMinusIcon({ open }) {
  return (
    <svg
      className="size-5 shrink-0 text-teal-ink"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M4 10h12" />
      <path
        className={`origin-center transition-transform duration-250 ease-standard motion-reduce:transition-none ${
          open ? 'scale-y-0' : ''
        }`}
        d="M10 4v12"
      />
    </svg>
  )
}

// Points down; the dark variant rotates it 180° when the item is open.
function ChevronIcon({ open }) {
  return (
    <svg
      className={`size-5 shrink-0 text-teal-brand transition-transform duration-300 ease-standard motion-reduce:transition-none ${
        open ? 'rotate-180' : ''
      }`}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 7.5l5 5 5-5" />
    </svg>
  )
}

function FaqSection({
  title = 'Frequently asked questions',
  items = neurologyFaqs,
  variant = 'light', // 'light' | 'dark'
  defaultOpen = null, // index of the item open on first render, or null
}) {
  const [openIndex, setOpenIndex] = useState(defaultOpen)
  const baseId = useId()
  const titleId = `${baseId}-title`
  const isDark = variant === 'dark'
  const v = isDark ? variants.dark : variants.light

  if (!items.length) return null

  return (
    <section className={v.section} aria-labelledby={titleId}>
      <div className={v.container}>
        <div className={v.inner}>
          <h2 id={titleId} className={v.title}>
            {title}
          </h2>
          <ul className={v.list}>
            {items.map((item, i) => {
              const isOpen = openIndex === i
              const buttonId = `${baseId}-q${i}`
              const panelId = `${baseId}-a${i}`
              return (
                <li
                  key={item.question}
                  className={`group/faq rounded-xl border transition-[box-shadow,border-color] duration-250 ease-standard motion-reduce:transition-none ${v.item(isOpen)}`}
                >
                  <h3>
                    <button
                      type="button"
                      id={buttonId}
                      className={`flex w-full cursor-pointer items-center justify-between gap-4 rounded-xl text-left text-base leading-question focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-teal-brand sm:text-faq-q ${v.button(isOpen)}`}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : i)}
                    >
                      <span>{item.question}</span>
                      {isDark ? <ChevronIcon open={isOpen} /> : <PlusMinusIcon open={isOpen} />}
                    </button>
                  </h3>
                  {/* Collapses by animating the grid row from 0fr to 1fr. Visibility flips
                      after the fade when closing (0.3s delay), and immediately when opening. */}
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className={`grid motion-reduce:transition-none ${
                      isOpen
                        ? 'visible grid-rows-[1fr] opacity-100 [transition:grid-template-rows_0.3s_ease,opacity_0.3s_ease,visibility_0s]'
                        : 'invisible grid-rows-[0fr] opacity-0 [transition:grid-template-rows_0.3s_ease,opacity_0.3s_ease,visibility_0s_linear_0.3s]'
                    }`}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <p className={v.answer}>{item.answer}</p>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default FaqSection
