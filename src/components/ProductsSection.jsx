import IconBadge from './IconBadge'
import Reveal from './Reveal'
import SectionTitle from './SectionTitle'

function ProductsSection({ products }) {
  function handleProductNavigate(event, href) {
    if (!href) return

    event.preventDefault()
    window.history.pushState({}, '', href)
    window.dispatchEvent(new Event('app:navigate'))
  }

  return (
    <section className="relative py-20" id="produtos">
      <div className="mx-auto w-[min(1120px,calc(100%-1.5rem))] md:w-[min(1120px,calc(100%-3rem))]">
        <SectionTitle
          eyebrow="Produtos"
          title="Soluções prontas para escalar sua operação"
          description="Produtos especializados para turismo, atendimento e gestão comercial com foco em resultado real."
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {products.map((product, index) => (
            <Reveal
              key={product.title}
              className="rounded-2xl border border-slate-700 bg-slate-900/50 p-6 shadow-[0_20px_50px_rgba(8,13,30,0.35)] transition hover:-translate-y-1 hover:border-blue-300/70"
              delay={80 * index}
            >
              <IconBadge name={product.icon} />
              <h3 className="mb-2 text-xl text-slate-100">{product.title}</h3>
              <p className="text-slate-400">{product.description}</p>
              <a
                href={product.href}
                onClick={(event) => handleProductNavigate(event, product.href)}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-slate-900 transition hover:-translate-y-0.5"
              >
                {product.ctaLabel ?? 'Saiba mais'}
                <span aria-hidden="true">→</span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ProductsSection
