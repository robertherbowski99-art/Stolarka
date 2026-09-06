import { motion } from 'framer-motion'
import { Settings, Handshake, Ruler, TreeDeciduous } from 'lucide-react'
import SectionReveal, { staggerContainer, staggerItem } from './SectionReveal'

const REASONS = [
  {
    icon: Settings,
    title: 'Własny park maszynowy',
    desc: 'Nowoczesny sprzęt pozwala nam działać szybko, bezpiecznie i bez opóźnień – nie czekamy na podwykonawców.',
  },
  {
    icon: Handshake,
    title: 'Brak pośredników',
    desc: 'Kupujemy drewno bezpośrednio od właścicieli lasu. Cała marża pośrednika trafia do Twojej kieszeni.',
  },
  {
    icon: Ruler,
    title: 'Rzetelne pomiary',
    desc: 'Każda partia drewna jest dokładnie zmierzona i rozliczona – transparentnie, bez niedomiarów.',
  },
  {
    icon: TreeDeciduous,
    title: 'Zgodnie ze sztuką leśną',
    desc: 'Wycinka prowadzona z poszanowaniem zasad gospodarki leśnej i dbałością o pozostały drzewostan.',
  },
]

export default function WhyUs() {
  return (
    <section id="dlaczego-my" className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <SectionReveal className="mx-auto max-w-2xl text-center">
          <span className="section-eyebrow">Dlaczego my</span>
          <h2 className="mt-3 text-3xl font-extrabold text-forest-950 sm:text-4xl">
            Zaufało nam wielu właścicieli lasów
          </h2>
        </SectionReveal>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
          className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {REASONS.map(({ icon: Icon, title, desc }) => (
            <motion.div
              key={title}
              variants={staggerItem}
              whileHover={{ scale: 1.04, y: -6 }}
              className="rounded-2xl border border-gray-100 bg-gray-50 p-7 text-center shadow-sm transition-shadow hover:shadow-lg"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-forest-700 text-gold-400">
                <Icon size={26} />
              </div>
              <h3 className="mt-5 text-base font-bold text-forest-950">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">
                {desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
