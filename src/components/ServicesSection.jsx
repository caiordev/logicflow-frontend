import IconBadge from './IconBadge'
import Reveal from './Reveal'
import SectionTitle from './SectionTitle'

function ServicesSection({ services }) {
  return (
    <section className="relative py-20" id="servicos">
      <div className="mx-auto w-[min(1120px,calc(100%-1.5rem))] md:w-[min(1120px,calc(100%-3rem))]">
        <SectionTitle
          eyebrow="Serviços"
          title="Soluções completas para acelerar sua operação"
          description="Desenvolvemos tecnologia ponta a ponta para transformar processos em resultados mensuráveis."
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => (
            <Reveal
              key={service.title}
              className="rounded-2xl border border-slate-700 bg-slate-900/50 p-6 shadow-[0_20px_50px_rgba(8,13,30,0.35)] transition hover:-translate-y-1 hover:border-blue-300/70"
              delay={80 * index}
            >
              <IconBadge name={service.icon} />
              <h3 className="mb-2 text-xl text-slate-100">{service.title}</h3>
              <p className="text-slate-400">{service.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ServicesSection
