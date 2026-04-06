import { useState } from 'react'
import Reveal from './Reveal'
import SectionTitle from './SectionTitle'

function FAQSection({ items }) {
  const [open, setOpen] = useState(null)

  function toggle(index) {
    setOpen((prev) => (prev === index ? null : index))
  }

  return (
    <section className="relative py-20" id="faq">
      <div className="mx-auto w-[min(1120px,calc(100%-1.5rem))] md:w-[min(1120px,calc(100%-3rem))]">
        <SectionTitle
          centered
          eyebrow="FAQ"
          title="Perguntas frequentes"
          description="Tire suas dúvidas sobre nossos serviços, processo e tecnologias."
        />

        <div className="mx-auto max-w-3xl space-y-3">
          {items.map((item, index) => (
            <Reveal key={item.question} delay={60 * index}>
              <div className="overflow-hidden rounded-2xl border border-slate-700 bg-slate-900/50 shadow-[0_10px_35px_rgba(8,13,30,0.35)]">
                <button
                  onClick={() => toggle(index)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-white/5"
                  aria-expanded={open === index}
                >
                  <span className="font-medium text-slate-100">{item.question}</span>
                  <span
                    className={`shrink-0 text-blue-400 transition-transform duration-300 ${open === index ? 'rotate-45' : 'rotate-0'}`}
                  >
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </button>

                <div
                  className="overflow-hidden transition-all duration-300"
                  style={{ maxHeight: open === index ? '300px' : '0px' }}
                >
                  <p className="border-t border-slate-700/60 px-5 py-4 text-sm leading-relaxed text-slate-400">
                    {item.answer}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQSection
