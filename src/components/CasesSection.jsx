import Reveal from './Reveal'
import SectionTitle from './SectionTitle'

function CasesSection({ cases }) {
  return (
    <section className="relative py-20" id="cases">
      <div className="mx-auto w-[min(1120px,calc(100%-1.5rem))] md:w-[min(1120px,calc(100%-3rem))]">
        <SectionTitle
          eyebrow="Portfólio"
          title="Projetos que geram impacto mensurável"
          description="Cases com ganhos reais de performance, produtividade e crescimento digital."
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {cases.map((item, index) => (
            <Reveal
              key={item.title}
              className="rounded-2xl border border-slate-700 bg-slate-900/50 p-6 shadow-[0_20px_45px_rgba(8,13,30,0.35)]"
              delay={100 * index}
            >
              <span className="mb-2 inline-flex font-semibold text-blue-300">{item.metric}</span>
              <h3 className="mb-2 text-xl text-slate-100">{item.title}</h3>
              <p className="text-slate-400">{item.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CasesSection
