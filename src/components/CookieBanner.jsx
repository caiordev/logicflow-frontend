import { useState } from 'react'

function CookieBanner() {
  const [visible, setVisible] = useState(() => {
    return !localStorage.getItem('lgpd-accepted')
  })

  function accept() {
    localStorage.setItem('lgpd-accepted', '1')
    setVisible(false)
  }

  function decline() {
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[70] border-t border-slate-700 bg-[#0d1224]/95 px-4 py-4 backdrop-blur-md md:px-6">
      <div className="mx-auto flex w-[min(1120px,100%)] flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
        <p className="text-sm text-slate-300">
          Utilizamos cookies para melhorar sua experiência e analisar o tráfego do site, em conformidade com a{' '}
          <strong className="text-slate-100">LGPD</strong>. Ao continuar navegando, você concorda com nossa{' '}
          <a href="#" className="text-blue-400 underline underline-offset-2 hover:text-blue-300">
            Política de Privacidade
          </a>
          .
        </p>
        <div className="flex shrink-0 gap-2">
          <button
            onClick={decline}
            className="rounded-xl border border-slate-600 bg-transparent px-4 py-2 text-sm text-slate-400 transition hover:border-slate-400 hover:text-slate-200"
          >
            Recusar
          </button>
          <button
            onClick={accept}
            className="rounded-xl bg-gradient-to-r from-[#4f8cff] to-[#8f3dff] px-4 py-2 text-sm font-semibold text-white shadow-[0_6px_20px_rgba(88,94,255,0.35)] transition hover:brightness-110"
          >
            Aceitar cookies
          </button>
        </div>
      </div>
    </div>
  )
}

export default CookieBanner
