import Reveal from './Reveal'

function ContactSection() {
  return (
    <section className="relative py-20" id="contato">
      <div className="mx-auto w-[min(1120px,calc(100%-1.5rem))] md:w-[min(1120px,calc(100%-3rem))]">
        <Reveal className="rounded-3xl border border-blue-200/40 bg-gradient-to-r from-[#4f8cff]/20 to-[#8f3dff]/20 p-8 text-center">
          <h2 className="font-display text-3xl text-slate-100 md:text-4xl">
            Pronto para transformar seu negócio com tecnologia?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-slate-300">
            Converse com nossa equipe e receba um plano estratégico para acelerar seus resultados.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <a
              className="rounded-xl bg-gradient-to-r from-[#4f8cff] to-[#8f3dff] px-5 py-3 font-semibold text-white shadow-[0_14px_30px_rgba(88,94,255,0.35)] transition hover:-translate-y-0.5"
              href="#formulario"
            >
              Solicitar orçamento
            </a>
            <a
              className="rounded-xl border border-slate-700 bg-white/5 px-5 py-3 font-semibold text-slate-100 transition hover:-translate-y-0.5"
              href="https://wa.me/5500000000000"
              target="_blank"
              rel="noreferrer"
            >
              Falar no WhatsApp
            </a>
          </div>
        </Reveal>

        <div className="mt-4 grid gap-4 lg:grid-cols-[0.9fr_1.1fr]" id="formulario">
          <Reveal className="rounded-2xl border border-slate-700 bg-slate-900/50 p-6 shadow-[0_20px_45px_rgba(8,13,30,0.35)]">
            <span className="mb-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.12em] text-slate-400 before:h-px before:w-6 before:bg-gradient-to-r before:from-[#4f8cff] before:to-[#8f3dff] before:content-['']">
              Fale com a DuneTech
            </span>
            <h3 className="text-2xl text-slate-100">Vamos desenhar a solução ideal para sua empresa</h3>
            <p className="mt-3 text-slate-400">
              Conte seus desafios e objetivos. Retornamos com uma proposta técnica e estratégica sob medida.
            </p>
            <ul className="mt-4 list-disc space-y-1 pl-5 text-slate-400">
              <li>Resposta inicial em até 1 dia útil</li>
              <li>Diagnóstico técnico e comercial sem custo</li>
              <li>Especialistas em automação, sistemas e IA</li>
            </ul>
          </Reveal>

          <Reveal
            className="rounded-2xl border border-slate-700 bg-slate-900/50 p-6 shadow-[0_20px_45px_rgba(8,13,30,0.35)]"
            delay={100}
          >
            <form className="grid gap-3">
              <label className="text-sm text-slate-300" htmlFor="nome">
                Nome
              </label>
              <input
                className="rounded-xl border border-slate-600 bg-slate-950/80 px-3 py-2 text-slate-100 outline-none transition focus:border-transparent focus:ring-2 focus:ring-blue-400/60"
                id="nome"
                type="text"
                name="nome"
                placeholder="Seu nome completo"
                required
              />

              <label className="text-sm text-slate-300" htmlFor="email">
                Email
              </label>
              <input
                className="rounded-xl border border-slate-600 bg-slate-950/80 px-3 py-2 text-slate-100 outline-none transition focus:border-transparent focus:ring-2 focus:ring-blue-400/60"
                id="email"
                type="email"
                name="email"
                placeholder="voce@empresa.com"
                required
              />

              <label className="text-sm text-slate-300" htmlFor="empresa">
                Empresa
              </label>
              <input
                className="rounded-xl border border-slate-600 bg-slate-950/80 px-3 py-2 text-slate-100 outline-none transition focus:border-transparent focus:ring-2 focus:ring-blue-400/60"
                id="empresa"
                type="text"
                name="empresa"
                placeholder="Nome da empresa"
                required
              />

              <label className="text-sm text-slate-300" htmlFor="servico">
                Serviço de interesse
              </label>
              <select
                className="rounded-xl border border-slate-600 bg-slate-950/80 px-3 py-2 text-slate-100 outline-none transition focus:border-transparent focus:ring-2 focus:ring-blue-400/60"
                id="servico"
                name="servico"
                defaultValue=""
              >
                <option value="" disabled>
                  Selecione uma opção
                </option>
                <option value="automacao">Automação de processos</option>
                <option value="sites">Desenvolvimento de sites</option>
                <option value="sistemas">Desenvolvimento de sistemas</option>
                <option value="trafego">Tráfego pago e marketing digital</option>
                <option value="integracoes">Integração de APIs</option>
                <option value="ia">Soluções com IA</option>
              </select>

              <label className="text-sm text-slate-300" htmlFor="mensagem">
                Mensagem
              </label>
              <textarea
                className="rounded-xl border border-slate-600 bg-slate-950/80 px-3 py-2 text-slate-100 outline-none transition focus:border-transparent focus:ring-2 focus:ring-blue-400/60"
                id="mensagem"
                name="mensagem"
                rows="4"
                placeholder="Descreva seu projeto"
                required
              />

              <button
                className="mt-2 rounded-xl bg-gradient-to-r from-[#4f8cff] to-[#8f3dff] px-5 py-3 font-semibold text-white shadow-[0_14px_30px_rgba(88,94,255,0.35)] transition hover:-translate-y-0.5"
                type="submit"
              >
                Enviar mensagem
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default ContactSection
