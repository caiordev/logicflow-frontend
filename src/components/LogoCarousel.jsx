import SectionTitle from './SectionTitle'

function LogoCarousel({ logos }) {
  const looped = [...logos, ...logos]

  return (
    <section className="relative py-20" id="parceiros">
      <div className="mx-auto w-[min(1120px,calc(100%-1.5rem))] md:w-[min(1120px,calc(100%-3rem))]">
        <SectionTitle
          centered
          eyebrow="Clientes e parceiros"
          title="Empresas que confiam na DuneTech"
          description="Atuamos com negócios de diferentes segmentos entregando soluções de alto impacto."
        />
      </div>

      <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="flex w-max animate-marquee gap-4" role="list" aria-label="Logos de clientes e parceiros">
          {looped.map((logo, index) => (
            <span
              key={`${logo}-${index}`}
              className="min-w-[170px] rounded-full border border-slate-700 px-4 py-3 text-center text-slate-400 grayscale transition hover:border-blue-300/80 hover:text-white hover:grayscale-0"
              role="listitem"
            >
              {logo}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

export default LogoCarousel
