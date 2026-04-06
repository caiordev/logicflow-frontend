import { useState } from 'react'
import Reveal from './Reveal'

const testimonials = [
  {
    id: 'ricardo',
    name: 'Ricardo Bertolucci',
    role: 'Secretário de Turismo de Gramado',
    avatar:
      'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=120&q=80',
    quote:
      'O uso da automação no WhatsApp foi fundamental para entender rapidamente a demanda dos visitantes e responder com precisão, mesmo em períodos de alta sazonalidade.',
  },
  {
    id: 'carla',
    name: 'Carla Menezes',
    role: 'Head de Marketing de Operadora',
    avatar:
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=120&q=80',
    quote:
      'Com RAG integrado ao atendimento, nosso time reduziu retrabalho e aumentou conversão de leads sem perder qualidade nas respostas.',
  },
  {
    id: 'diego',
    name: 'Diego Soares',
    role: 'Gestor de Operações',
    avatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80',
    quote:
      'A automação trouxe padronização e velocidade. Hoje conseguimos escalar atendimento com contexto de negócio e dados atualizados.',
  },
  {
    id: 'ana',
    name: 'Ana Beatriz',
    role: 'Diretora Comercial',
    avatar:
      'https://images.unsplash.com/photo-1546961329-78bef0414d7c?auto=format&fit=crop&w=120&q=80',
    quote:
      'A jornada no WhatsApp ficou mais fluida e inteligente. O bot entende intenção, consulta a base e direciona melhor para o fechamento.',
  },
  {
    id: 'marcos',
    name: 'Marcos Almeida',
    role: 'CEO de Agência de Viagens',
    avatar:
      'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&w=120&q=80',
    quote:
      'Conseguimos atender muito mais pessoas sem aumentar equipe. O ganho em produtividade e satisfação foi imediato.',
  },
]

function WhatsAppRagPage() {
  const [activeId, setActiveId] = useState(testimonials[0].id)
  const activeTestimonial = testimonials.find((item) => item.id === activeId) ?? testimonials[0]

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#030626]">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:56px_56px] opacity-15" />
      <div className="pointer-events-none absolute left-1/2 top-56 h-[360px] w-[760px] -translate-x-1/2 rounded-[100%] bg-[radial-gradient(ellipse_at_center,rgba(72,177,255,0.6)_0%,rgba(148,63,255,0.72)_44%,transparent_68%)] blur-2xl" />

      <header className="relative z-10 mx-auto flex w-[min(1120px,calc(100%-1.5rem))] items-center justify-between py-6 md:w-[min(1120px,calc(100%-3rem))]">
        <a className="inline-flex items-center gap-2" href="/" aria-label="DuneTech">
          <img src="/Ativo 1.png" alt="DuneTech" className="h-9 w-auto" />
          <span className="font-display text-xl font-semibold tracking-tight text-slate-100">DuneTech</span>
        </a>
        <a
          href="/"
          className="rounded-xl border border-slate-600 bg-slate-900/70 px-4 py-2 text-sm text-slate-200 transition hover:border-slate-300"
        >
          Voltar para início
        </a>
      </header>

      <main className="relative z-10 pb-20">
        <section className="mx-auto w-[min(980px,calc(100%-1.5rem))] py-10 text-center md:w-[min(980px,calc(100%-3rem))] md:py-20">
          <Reveal>
            <span className="inline-flex rounded-full border border-slate-700 bg-slate-900/70 px-4 py-1 text-xs uppercase tracking-[0.12em] text-slate-300">
              Transformamos dados em decisões inteligentes
            </span>
            <h1 className="mx-auto mt-6 max-w-[800px] font-display text-4xl leading-tight text-slate-100 md:text-6xl">
              Com IA validada por múltiplas fontes, a automação de WhatsApp com <span className="text-fuchsia-300">RAG</span> acelera atendimento com precisão e impacto real.
            </h1>
          </Reveal>

          <div className="mt-12 grid gap-4 md:grid-cols-2">
            <Reveal className="rounded-2xl border border-slate-700 bg-slate-900/55 p-6 text-left shadow-[0_25px_60px_rgba(8,13,30,0.45)]">
              <span className="text-[11px] uppercase tracking-[0.14em] text-slate-400">Gestão inteligente de atendimento</span>
              <h2 className="mt-4 text-2xl text-slate-100">Respostas consistentes com base no seu próprio conteúdo</h2>
              <p className="mt-3 text-slate-300">
                Unifique FAQs, documentos e políticas em uma base única para o bot responder com contexto e segurança.
              </p>
            </Reveal>

            <Reveal
              className="rounded-2xl border border-slate-700 bg-slate-900/55 p-6 text-left shadow-[0_25px_60px_rgba(8,13,30,0.45)]"
              delay={120}
            >
              <span className="text-[11px] uppercase tracking-[0.14em] text-slate-400">Soluções orientadas por dados</span>
              <h2 className="mt-4 text-2xl text-slate-100">Antecipe demandas e aumente conversão de contatos</h2>
              <p className="mt-3 text-slate-300">
                Analise intenções, gargalos e oportunidades em tempo real para escalar atendimento sem perder qualidade.
              </p>
            </Reveal>
          </div>

          <Reveal className="mt-10 flex flex-wrap items-center justify-center gap-3" delay={180}>
            <a
              href="#contato"
              className="rounded-xl bg-white px-5 py-3 text-sm font-semibold text-slate-900 shadow-[0_12px_30px_rgba(20,28,60,0.45)] transition hover:-translate-y-0.5"
            >
              Fale com especialista
            </a>
            <a
              href="#depoimentos"
              className="rounded-xl border border-fuchsia-400/50 px-5 py-3 text-sm font-semibold text-fuchsia-200 transition hover:border-fuchsia-300"
            >
              Ver depoimentos
            </a>
          </Reveal>
        </section>

        <section id="depoimentos" className="mx-auto w-[min(1120px,calc(100%-1.5rem))] py-12 md:w-[min(1120px,calc(100%-3rem))]">
          <Reveal>
            <span className="mb-2 block text-center text-xs uppercase tracking-[0.12em] text-slate-400">Depoimentos</span>
            <h2 className="text-center font-display text-4xl text-slate-100 md:text-5xl">O que falam os gestores?</h2>
          </Reveal>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            {testimonials.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id)}
                className={`overflow-hidden rounded-full border transition ${
                  item.id === activeId ? 'border-fuchsia-400 shadow-[0_0_0_2px_rgba(217,70,239,0.25)]' : 'border-slate-700 opacity-70'
                }`}
                aria-label={`Ver depoimento de ${item.name}`}
              >
                <img src={item.avatar} alt={item.name} className="h-12 w-12 object-cover" />
              </button>
            ))}
          </div>

          <Reveal className="mt-10 rounded-[56px] border border-slate-700 bg-slate-900/55 p-8 text-center shadow-[0_35px_80px_rgba(8,13,30,0.4)] md:p-14" delay={120}>
            <p className="mx-auto max-w-[830px] text-3xl leading-snug text-slate-100 md:text-5xl">
              “{activeTestimonial.quote}”
            </p>
            <strong className="mt-8 block text-lg text-slate-100">{activeTestimonial.name}</strong>
            <span className="mt-1 block text-xs uppercase tracking-[0.12em] text-slate-400">{activeTestimonial.role}</span>
          </Reveal>
        </section>
      </main>
    </div>
  )
}

export default WhatsAppRagPage
