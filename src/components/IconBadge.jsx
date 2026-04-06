const icons = {
  automation: (
    <path d="M5 12h4l3-8 3 16 3-8h3" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  ),
  website: (
    <path d="M4 6h16v12H4zM4 10h16" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  ),
  systems: (
    <path d="M6 6h5v5H6zM13 6h5v5h-5zM6 13h5v5H6zM13 13h5v5h-5z" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  ),
  marketing: (
    <path d="M4 18h16M6 15V9m6 6V6m6 9v-4" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  ),
  api: (
    <path d="M8 8h8M8 16h8M4 8h.01M4 16h.01M20 8h.01M20 16h.01" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  ),
  ai: (
    <path d="M8 8v8m8-8v8M5 12h14M10 5h4M10 19h4" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  ),
  growth: (
    <path d="M4 16l5-5 4 4 7-7M14 8h6v6" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  ),
  shield: (
    <path d="M12 3l7 3v6c0 4.5-3 7-7 9-4-2-7-4.5-7-9V6l7-3z" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  ),
  layers: (
    <path d="M12 4l8 4-8 4-8-4 8-4zm8 8-8 4-8-4m16 4-8 4-8-4" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  ),
  spark: (
    <path d="M12 3l1.8 4.4L18 9l-4.2 1.6L12 15l-1.8-4.4L6 9l4.2-1.6L12 3z" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  ),
  support: (
    <path d="M4 12a8 8 0 1 1 16 0v3a2 2 0 0 1-2 2h-3v-5h5M4 12h5v5H6a2 2 0 0 1-2-2v-3z" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  ),
}

function IconBadge({ name }) {
  return (
    <span
      className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#4f8cff]/40 to-[#8f3dff]/40"
      aria-hidden="true"
    >
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 stroke-[#d7e6ff]">
        {icons[name]}
      </svg>
    </span>
  )
}

export default IconBadge
