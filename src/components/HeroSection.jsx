import { useState } from 'react'
import { Calendar, Code, FileText, User, Clock } from 'lucide-react'
import CountUp from './CountUp'
import Reveal from './Reveal'
import RadialOrbitalTimeline from '@/components/ui/radial-orbital-timeline'

const timelineData = [
  {
    id: 1,
    title: "Planning",
    date: "Jan 2024",
    content: "Project planning and requirements gathering phase.",
    category: "Planning",
    icon: Calendar,
    relatedIds: [2],
    status: "completed",
    energy: 100,
  },
  {
    id: 2,
    title: "Design",
    date: "Feb 2024",
    content: "UI/UX design and system architecture.",
    category: "Design",
    icon: FileText,
    relatedIds: [1, 3],
    status: "completed",
    energy: 90,
  },
  {
    id: 3,
    title: "Development",
    date: "Mar 2024",
    content: "Core features implementation and testing.",
    category: "Development",
    icon: Code,
    relatedIds: [2, 4],
    status: "in-progress",
    energy: 60,
  },
  {
    id: 4,
    title: "Testing",
    date: "Apr 2024",
    content: "User testing and bug fixes.",
    category: "Testing",
    icon: User,
    relatedIds: [3, 5],
    status: "pending",
    energy: 30,
  },
  {
    id: 5,
    title: "Release",
    date: "May 2024",
    content: "Final deployment and release.",
    category: "Release",
    icon: Clock,
    relatedIds: [4],
    status: "pending",
    energy: 10,
  },
]

function HeroSection({ navLinks }) {
  const [menuOpen, setMenuOpen] = useState(false)

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <header className="pb-14">
      <nav className="relative z-20 mx-auto flex w-[min(1120px,calc(100%-1.5rem))] items-center justify-between py-5 md:w-[min(1120px,calc(100%-3rem))]">
        <a className="inline-flex items-center gap-2" href="#topo" aria-label="DuneTech">
          <img src="/Ativo 1.png" alt="DuneTech" className="h-9 w-auto" />
          <span className="font-display text-xl font-semibold tracking-tight text-slate-100">DuneTech</span>
        </a>

        <ul className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a className="text-sm text-slate-400 transition hover:text-slate-100" href={link.href}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href="#contato"
            className="hidden rounded-xl bg-gradient-to-r from-[#4f8cff] to-[#8f3dff] px-4 py-2 text-sm font-semibold text-white shadow-[0_10px_25px_rgba(88,94,255,0.35)] transition hover:-translate-y-0.5 lg:inline-flex"
          >
            Falar agora
          </a>

          <button
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700 bg-slate-900/60 lg:hidden"
          >
            {menuOpen ? (
              <svg viewBox="0 0 24 24" className="h-5 w-5 stroke-slate-300" fill="none" strokeWidth="2" strokeLinecap="round">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="h-5 w-5 stroke-slate-300" fill="none" strokeWidth="2" strokeLinecap="round">
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="fixed inset-0 z-10 bg-black/40 backdrop-blur-sm lg:hidden" onClick={closeMenu} />
      )}

      <div
        className={`fixed right-0 top-0 z-20 flex h-full w-72 flex-col gap-1 border-l border-slate-700 bg-[#0a0f22] px-6 py-8 shadow-2xl transition-transform duration-300 lg:hidden ${
          menuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <a className="mb-6 inline-flex items-center gap-2" href="#topo" onClick={closeMenu} aria-label="DuneTech">
          <img src="/Ativo 1.png" alt="DuneTech" className="h-9 w-auto" />
          <span className="font-display text-xl font-semibold tracking-tight text-slate-100">DuneTech</span>
        </a>
        {navLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            onClick={closeMenu}
            className="rounded-xl px-4 py-3 text-sm text-slate-300 transition hover:bg-white/5 hover:text-white"
          >
            {link.label}
          </a>
        ))}
        <a
          href="#contato"
          onClick={closeMenu}
          className="mt-4 rounded-xl bg-gradient-to-r from-[#4f8cff] to-[#8f3dff] px-4 py-3 text-center text-sm font-semibold text-white shadow-[0_10px_25px_rgba(88,94,255,0.35)] transition hover:brightness-110"
        >
          Falar agora
        </a>
      </div>

      <div
        className="mx-auto grid min-h-[72vh] w-[min(1120px,calc(100%-1.5rem))] items-center gap-8 md:w-[min(1120px,calc(100%-3rem))] lg:grid-cols-2"
        id="topo"
      >
        <Reveal>
          <span className="mb-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.12em] text-slate-400 before:h-px before:w-6 before:bg-gradient-to-r before:from-[#4f8cff] before:to-[#8f3dff] before:content-['']">
            Transformação digital para empresas ambiciosas
          </span>
          <h1 className="font-display text-4xl leading-[1.03] text-white md:text-6xl">
            Soluções tecnológicas que escalam resultados e simplificam operações
          </h1>
          <p className="mt-5 max-w-[580px] text-slate-400">
            Desenvolvemos automações, sistemas e estratégias digitais para empresas que
            querem crescer com eficiência, previsibilidade e inovação.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              className="rounded-xl bg-gradient-to-r from-[#4f8cff] to-[#8f3dff] px-5 py-3 font-semibold text-white shadow-[0_14px_30px_rgba(88,94,255,0.35)] transition hover:-translate-y-0.5"
              href="#contato"
            >
              Solicitar orçamento
            </a>
            <a
              className="rounded-xl border border-slate-700 bg-white/5 px-5 py-3 font-semibold text-slate-200 transition hover:-translate-y-0.5"
              href="#contato"
            >
              Falar com especialista
            </a>
          </div>
          <div className="mt-8 flex flex-wrap gap-6">
            <div>
              <strong className="block text-2xl text-white">
                +<CountUp to={120} />
              </strong>
              <span className="text-sm text-slate-400">projetos entregues</span>
            </div>
            <div>
              <strong className="block text-2xl text-white">
                <CountUp to={96} suffix="%" />
              </strong>
              <span className="text-sm text-slate-400">satisfação de clientes</span>
            </div>
            <div>
              <strong className="block text-2xl text-white">
                +<CountUp to={38} suffix="%" />
              </strong>
              <span className="text-sm text-slate-400">média de ganho operacional</span>
            </div>
          </div>
        </Reveal>

        <Reveal className="relative hidden lg:flex items-center justify-center min-h-[430px]" delay={150}>
          <RadialOrbitalTimeline timelineData={timelineData} />
        </Reveal>
      </div>
    </header>
  )
}

export default HeroSection
