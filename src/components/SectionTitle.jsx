function SectionTitle({ eyebrow, title, description, centered = false }) {
  return (
    <div className={`mb-9 max-w-[620px] ${centered ? 'mx-auto text-center' : ''}`.trim()}>
      <span className="mb-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.12em] text-slate-400 before:h-px before:w-6 before:bg-gradient-to-r before:from-[#4f8cff] before:to-[#8f3dff] before:content-['']">
        {eyebrow}
      </span>
      <h2 className="font-display text-3xl leading-tight text-slate-100 md:text-5xl">{title}</h2>
      {description ? <p className="mt-3 text-slate-400">{description}</p> : null}
    </div>
  )
}

export default SectionTitle
