import { useState, useRef, useEffect } from 'react'

const INITIAL_MESSAGE = {
  from: 'bot',
  text: 'Olá! 👋 Sou o assistente da DuneTech. Como posso te ajudar hoje?',
}

const QUICK_REPLIES = [
  'Quero um orçamento',
  'Quais serviços vocês oferecem?',
  'Como funciona o processo?',
  'Falar com um especialista',
]

const BOT_RESPONSES = {
  'Quero um orçamento': 'Ótimo! Para preparar um orçamento personalizado, acesse nosso formulário de contato ou fale diretamente com nossa equipe. Vamos retornar em até 1 dia útil! 🚀',
  'Quais serviços vocês oferecem?': 'Oferecemos:\n• Automação de processos\n• Desenvolvimento de sites\n• Desenvolvimento de sistemas\n• Integrações e APIs\n• Inteligência artificial aplicada\n\nQual desses te interessa mais?',
  'Como funciona o processo?': 'Nosso processo tem 4 etapas:\n1️⃣ Entendemos seu negócio\n2️⃣ Planejamos a solução\n3️⃣ Desenvolvemos e implementamos\n4️⃣ Acompanhamos os resultados\n\nSimples, transparente e orientado a resultados!',
  'Falar com um especialista': 'Claro! Você pode nos chamar diretamente no WhatsApp ou preencher o formulário de contato na página. Nossa equipe responde rapidinho! 💬',
}

function ChatBot() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([INITIAL_MESSAGE])
  const [input, setInput] = useState('')
  const bottomRef = useRef(null)

  useEffect(() => {
    if (open) bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, open])

  function sendMessage(text) {
    const userMsg = { from: 'user', text }
    const botText =
      BOT_RESPONSES[text] ||
      'Não entendi muito bem, mas posso te conectar com nossa equipe! Quer entrar em contato via WhatsApp ou formulário?'
    const botMsg = { from: 'bot', text: botText }

    setMessages((prev) => [...prev, userMsg])
    setTimeout(() => setMessages((prev) => [...prev, botMsg]), 650)
    setInput('')
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (input.trim()) sendMessage(input.trim())
  }

  return (
    <>
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'Fechar chat' : 'Abrir chat'}
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#4f8cff] to-[#8f3dff] shadow-[0_8px_30px_rgba(88,94,255,0.5)] transition hover:scale-110 hover:shadow-[0_12px_36px_rgba(88,94,255,0.65)]"
      >
        {open ? (
          <svg viewBox="0 0 24 24" className="h-6 w-6 stroke-white" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" className="h-6 w-6 stroke-white" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
        )}
      </button>

      <div
        className={`fixed bottom-24 right-6 z-50 flex w-[340px] flex-col overflow-hidden rounded-2xl border border-slate-700 bg-[#0d1224] shadow-[0_20px_60px_rgba(8,13,30,0.7)] transition-all duration-300 ${
          open ? 'pointer-events-auto translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
        }`}
        style={{ maxHeight: '480px' }}
      >
        <div className="flex items-center gap-3 bg-gradient-to-r from-[#4f8cff] to-[#8f3dff] px-4 py-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-sm font-bold text-white">
            DT
          </div>
          <div>
            <p className="text-sm font-semibold text-white">DuneTech</p>
            <span className="flex items-center gap-1 text-xs text-blue-100">
              <span className="h-1.5 w-1.5 rounded-full bg-green-300" />
              Online agora
            </span>
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-3 overflow-y-auto p-4" style={{ minHeight: '220px', maxHeight: '280px' }}>
          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-line ${
                  msg.from === 'user'
                    ? 'rounded-br-sm bg-gradient-to-br from-[#4f8cff] to-[#8f3dff] text-white'
                    : 'rounded-bl-sm bg-slate-800 text-slate-200'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        <div className="flex flex-wrap gap-1.5 px-4 pb-2">
          {QUICK_REPLIES.map((reply) => (
            <button
              key={reply}
              onClick={() => sendMessage(reply)}
              className="rounded-full border border-slate-600 bg-slate-800 px-3 py-1 text-xs text-slate-300 transition hover:border-blue-400/60 hover:text-white"
            >
              {reply}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="flex items-center gap-2 border-t border-slate-700 px-3 py-3">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Digite sua mensagem..."
            className="flex-1 rounded-xl border border-slate-600 bg-slate-800 px-3 py-2 text-sm text-slate-100 outline-none placeholder:text-slate-500 focus:border-blue-400/60 focus:ring-1 focus:ring-blue-400/30"
          />
          <button
            type="submit"
            disabled={!input.trim()}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#4f8cff] to-[#8f3dff] transition disabled:opacity-40 hover:brightness-110"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4 stroke-white" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 2 11 13M22 2 15 22l-4-9-9-4 20-7z" />
            </svg>
          </button>
        </form>
      </div>
    </>
  )
}

export default ChatBot
