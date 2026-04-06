import Reveal from './Reveal'
import SectionTitle from './SectionTitle'

function ProcessSection({ steps }) {
  return (
    <section className="relative py-20" id="como-funciona">
      <div className="mx-auto w-[min(1120px,calc(100%-1.5rem))] md:w-[min(1120px,calc(100%-3rem))]">
        <SectionTitle
          centered
          eyebrow="Como funciona"
          title="Um processo claro para gerar resultados consistentes"
          description="Da estratégia ao acompanhamento contínuo, cada etapa é orientada por metas reais de negócio."
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          {steps.map((step, index) => (
            <Reveal
              key={step.title}
              className="rounded-2xl border border-slate-700 bg-slate-900/50 p-5 shadow-[0_20px_45px_rgba(8,13,30,0.35)]"
              delay={100 * index}
            >
              <span className="mb-2 inline-flex font-semibold text-blue-300">{String(index + 1).padStart(2, '0')}</span>
              <h3 className="mb-2 text-xl text-slate-100">{step.title}</h3>
              <p className="text-slate-400">{step.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ProcessSection
