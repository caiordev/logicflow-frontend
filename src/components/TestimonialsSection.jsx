import { TestimonialsColumn } from '@/components/ui/testimonials-columns-1'
import { motion } from 'motion/react'

const testimonials = [
  {
    text: 'Esse ERP revolucionou nossas operações, integrando financeiro e estoque. A plataforma em nuvem mantém o time produtivo até no trabalho remoto.',
    image: 'https://randomuser.me/api/portraits/women/1.jpg',
    name: 'Briana Patton',
    role: 'Gerente de Operações',
  },
  {
    text: 'A implementação foi rápida e tranquila. A interface personalizável e intuitiva facilitou o treinamento de toda a equipe.',
    image: 'https://randomuser.me/api/portraits/men/2.jpg',
    name: 'Bilal Ahmed',
    role: 'Gerente de TI',
  },
  {
    text: 'O time de suporte é excelente: nos guiou em toda a configuração e segue apoiando com rapidez sempre que precisamos.',
    image: 'https://randomuser.me/api/portraits/women/3.jpg',
    name: 'Saman Malik',
    role: 'Líder de Suporte ao Cliente',
  },
  {
    text: 'A integração desse ERP foi sem fricção e elevou muito nossa eficiência operacional. Recomendo pela usabilidade e clareza.',
    image: 'https://randomuser.me/api/portraits/men/4.jpg',
    name: 'Omar Raza',
    role: 'CEO',
  },
  {
    text: 'Os recursos robustos e o suporte ágil transformaram nosso fluxo de trabalho e aumentaram bastante nossa produtividade.',
    image: 'https://randomuser.me/api/portraits/women/5.jpg',
    name: 'Zainab Hussain',
    role: 'Gerente de Projetos',
  },
  {
    text: 'A implantação superou as expectativas. Os processos ficaram mais organizados e o desempenho geral do negócio melhorou.',
    image: 'https://randomuser.me/api/portraits/women/6.jpg',
    name: 'Aliza Khan',
    role: 'Analista de Negócios',
  },
  {
    text: 'Nossas operações evoluíram com um design fácil de usar e um retorno muito positivo dos clientes internos e externos.',
    image: 'https://randomuser.me/api/portraits/men/7.jpg',
    name: 'Farhan Siddiqui',
    role: 'Diretor de Marketing',
  },
  {
    text: 'Entregaram uma solução acima do esperado, entenderam nossas necessidades e melhoraram de forma real nossa operação.',
    image: 'https://randomuser.me/api/portraits/women/8.jpg',
    name: 'Sana Sheikh',
    role: 'Gerente Comercial',
  },
  {
    text: 'Com esse ERP, nossa presença digital e taxa de conversão cresceram de forma consistente, impulsionando os resultados.',
    image: 'https://randomuser.me/api/portraits/men/9.jpg',
    name: 'Hassan Ali',
    role: 'Gerente de E-commerce',
  },
]

const firstColumn = testimonials.slice(0, 3)
const secondColumn = testimonials.slice(3, 6)
const thirdColumn = testimonials.slice(6, 9)

function TestimonialsSection() {
  return (
    <section className="relative my-20" id="depoimentos">
      <div className="container z-10 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="mx-auto flex max-w-[540px] flex-col items-center justify-center"
        >
          <div className="flex justify-center">
            <div className="rounded-lg border px-4 py-1">Depoimentos</div>
          </div>

          <h2 className="mt-5 text-xl font-bold tracking-tighter sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl">
            O que nossos clientes dizem
          </h2>
          <p className="mt-5 text-center opacity-75">Veja o que nossos clientes falam sobre nós.</p>
        </motion.div>

        <div className="mt-10 flex max-h-[740px] justify-center gap-6 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)]">
          <TestimonialsColumn testimonials={firstColumn} duration={15} />
          <TestimonialsColumn testimonials={secondColumn} className="hidden md:block" duration={19} />
          <TestimonialsColumn testimonials={thirdColumn} className="hidden lg:block" duration={17} />
        </div>
      </div>
    </section>
  )
}

export default TestimonialsSection
