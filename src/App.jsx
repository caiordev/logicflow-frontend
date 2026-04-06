import { useEffect, useState } from 'react'
import HeroSection from './components/HeroSection'
import LogoCarousel from './components/LogoCarousel'
import ProductsSection from './components/ProductsSection'
import ServicesSection from './components/ServicesSection'
import DifferentialsSection from './components/DifferentialsSection'
import ProcessSection from './components/ProcessSection'
import CasesSection from './components/CasesSection'
import TestimonialsSection from './components/TestimonialsSection'
import TeamSection from './components/TeamSection'
import ContactSection from './components/ContactSection'
import FooterSection from './components/FooterSection'
import WhatsAppFloat from './components/WhatsAppFloat'
import ChatBot from './components/ChatBot'
import FAQSection from './components/FAQSection'
import ScrollProgress from './components/ScrollProgress'
import CookieBanner from './components/CookieBanner'
import WhatsAppRagPage from './components/WhatsAppRagPage'
import {
  differentials,
  navLinks,
  partnerLogos,
  portfolioCases,
  processSteps,
  products,
  services,
  socialLinks,
  team,
  faq,
} from './data/landingData'

function App() {
  const [pathname, setPathname] = useState(window.location.pathname)

  useEffect(() => {
    function handleRouteChange() {
      setPathname(window.location.pathname)
    }

    window.addEventListener('popstate', handleRouteChange)
    window.addEventListener('app:navigate', handleRouteChange)

    return () => {
      window.removeEventListener('popstate', handleRouteChange)
      window.removeEventListener('app:navigate', handleRouteChange)
    }
  }, [])

  if (pathname === '/produtos/whatsapp-rag') {
    return <WhatsAppRagPage />
  }

  return (
    <div className="relative overflow-hidden">
      <ScrollProgress />
      <div className="pointer-events-none absolute -left-20 -top-44 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,#4f8cff,transparent_68%)] opacity-30 blur-3xl" />
      <div className="pointer-events-none absolute -right-44 top-72 h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,#8f3dff,transparent_68%)] opacity-30 blur-3xl" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:46px_46px] [mask-image:radial-gradient(ellipse_at_top,rgba(0,0,0,1),transparent_70%)]" />

      <HeroSection navLinks={navLinks} />
      <LogoCarousel logos={partnerLogos} />
      <ProductsSection products={products} />
      <ServicesSection services={services} />
      <DifferentialsSection items={differentials} />
      <ProcessSection steps={processSteps} />
      <CasesSection cases={portfolioCases} />
      <TestimonialsSection />
      <TeamSection members={team} />
      <FAQSection items={faq} />
      <ContactSection />
      <FooterSection navLinks={navLinks} socialLinks={socialLinks} />
      <WhatsAppFloat phone="5500000000000" />
      <ChatBot />
      <CookieBanner />
    </div>
  )
}

export default App
