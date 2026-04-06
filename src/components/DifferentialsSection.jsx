import IconBadge from './IconBadge'
import Reveal from './Reveal'
import SectionTitle from './SectionTitle'

function DifferentialsSection({ items }) {
  return (
    <section className="relative py-20" id="diferenciais">
      <div className="mx-auto grid w-[min(1120px,calc(100%-1.5rem))] gap-4 md:w-[min(1120px,calc(100%-3rem))] lg:grid-cols-[1.1fr_1fr]">
        <Reveal>
          <SectionTitle
            eyebrow="Diferenciais"
            title="Tecnologia orientada a performance"
            description="Combinamos arquitetura moderna, design funcional e visão estratégica para impulsionar crescimento sustentável."
          />
        </Reveal>

        <div className="grid gap-3">
          {items.map((item, index) => (
            <Reveal
              key={item.title}
              className="flex items-center gap-4 rounded-2xl border border-slate-700 bg-slate-900/50 px-4 py-3 shadow-[0_20px_45px_rgba(8,13,30,0.35)]"
              delay={80 * index}
            >
              <IconBadge name={item.icon} />
              <span className="text-slate-100">{item.title}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default DifferentialsSection
