import Reveal from './Reveal'
import SectionTitle from './SectionTitle'

function TeamSection({ members }) {
  return (
    <section className="relative py-20" id="equipe">
      <div className="mx-auto w-[min(1120px,calc(100%-1.5rem))] md:w-[min(1120px,calc(100%-3rem))]">
        <SectionTitle
          centered
          eyebrow="Equipe"
          title="Quem está por trás da DuneTech"
          description="Profissionais apaixonados por tecnologia, focados em entregar soluções reais e impacto mensurável."
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {members.map((member, index) => (
            <Reveal
              key={member.name}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-700 bg-slate-900/50 text-center shadow-[0_20px_50px_rgba(8,13,30,0.4)] transition hover:-translate-y-1 hover:border-slate-500"
              delay={120 * index}
            >
              <div className={`relative h-72 w-full bg-gradient-to-br ${member.gradient} overflow-hidden`}>
                {member.photo ? (
                  <img
                    src={member.photo}
                    alt={member.name}
                    className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-6xl font-bold text-white/80">
                    {member.initials}
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />
              </div>

              <div className="flex flex-col items-center px-6 py-5">
                <h3 className="font-display text-xl font-semibold text-slate-100">{member.name}</h3>
                <span className="mt-1.5 inline-block rounded-full bg-gradient-to-r from-[#4f8cff]/20 to-[#8f3dff]/20 px-3 py-0.5 text-xs font-medium text-blue-300 ring-1 ring-blue-400/30">
                  {member.role}
                </span>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">{member.bio}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TeamSection
