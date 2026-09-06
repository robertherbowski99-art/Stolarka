import { motion } from 'framer-motion'
import {
  MapPin,
  ClipboardCheck,
  Calculator,
  Axe,
  Truck,
  Banknote,
} from 'lucide-react'
import SectionReveal, { staggerContainer, staggerItem } from './SectionReveal'

const STEPS = [
  {
    icon: MapPin,
    title: 'Przyjeżdżamy na miejsce',
    desc: 'Umawiamy termin i osobiście oglądamy Twoją działkę leśną.',
  },
  {
    icon: ClipboardCheck,
    title: 'Wizja lokalna',
    desc: 'Oceniamy stan drzewostanu, gatunki i ilość surowca do pozyskania.',
  },
  {
    icon: Calculator,
    title: 'Bezpłatna wycena',
    desc: 'Przedstawiamy uczciwą, konkretną ofertę – bez zobowiązań.',
  },
  {
    icon: Axe,
    title: 'Wycinamy',
    desc: 'Profesjonalny sprzęt i doświadczona ekipa – zgodnie ze sztuką leśną.',
  },
  {
    icon: Truck,
    title: 'Wywozimy drewno',
    desc: 'Cały transport i porządkowanie terenu leży po naszej stronie.',
  },
  {
    icon: Banknote,
    title: 'Płacimy za drewno',
    desc: 'Gotówka lub przelew – szybko i bez zbędnych formalności.',
  },
]

export default function Process() {
  return (
    <section id="jak-dzialamy" className="bg-forest-950 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <SectionReveal className="mx-auto max-w-2xl text-center">
          <span className="section-eyebrow">Prosty proces</span>
          <h2 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">
            Jak działamy?
          </h2>
          <p className="mt-4 text-gray-400">
            Sześć kroków od pierwszego kontaktu do gotówki w Twojej kieszeni.
          </p>
        </SectionReveal>

        <motion.ol
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={staggerContainer}
          className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {STEPS.map(({ icon: Icon, title, desc }, i) => (
            <motion.li
              key={title}
              variants={staggerItem}
              whileHover={{ scale: 1.03, y: -4 }}
              className="relative rounded-2xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm"
            >
              <span className="absolute -top-4 -left-2 text-6xl font-black text-white/5">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-gold-400/15 text-gold-400">
                <Icon size={24} />
              </div>
              <h3 className="relative mt-5 text-lg font-bold text-white">
                {i + 1}. {title}
              </h3>
              <p className="relative mt-2 text-sm leading-relaxed text-gray-400">
                {desc}
              </p>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  )
}
