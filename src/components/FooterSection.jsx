function FooterSection({ navLinks, socialLinks }) {
  return (
    <footer className="border-t border-slate-800 pt-10">
      <div className="mx-auto grid w-[min(1120px,calc(100%-1.5rem))] gap-5 md:w-[min(1120px,calc(100%-3rem))] md:grid-cols-2 xl:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <a className="inline-flex items-center gap-2" href="#topo" aria-label="DuneTech">
            <img src="/Ativo 1.png" alt="DuneTech" className="h-9 w-auto" />
            <span className="font-display text-xl font-semibold tracking-tight text-slate-100">DuneTech</span>
          </a>
          <p className="mt-3 text-slate-400">
            Soluções tecnológicas para automatizar, integrar e escalar operações com inteligência.
          </p>
        </div>

        <div>
          <h4 className="mb-3 text-slate-100">Links rápidos</h4>
          <ul className="grid gap-2 text-slate-400">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a className="transition hover:text-slate-100" href={link.href}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-slate-100">Contato</h4>
          <ul className="grid gap-2 text-slate-400">
            <li>
              <a className="transition hover:text-slate-100" href="mailto:contato@dunetech.com.br">
                contato@dunetech.com.br
              </a>
            </li>
            <li>
              <a className="transition hover:text-slate-100" href="tel:+5500000000000">
                +55 (00) 0000-0000
              </a>
            </li>
            <li>São Paulo, Brasil</li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-slate-100">Redes sociais</h4>
          <ul className="grid gap-2 text-slate-400">
            {socialLinks.map((social) => (
              <li key={social.label}>
                <a className="transition hover:text-slate-100" href={social.href}>
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-8 w-[min(1120px,calc(100%-1.5rem))] border-t border-slate-800 py-4 text-slate-400 md:w-[min(1120px,calc(100%-3rem))]">
        <small>© {new Date().getFullYear()} DuneTech. Todos os direitos reservados.</small>
      </div>
    </footer>
  )
}

export default FooterSection
