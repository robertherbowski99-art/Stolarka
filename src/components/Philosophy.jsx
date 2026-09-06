import { motion } from 'framer-motion'
import { Check, X, TreePine } from 'lucide-react'
import SectionReveal, { staggerContainer, staggerItem } from './SectionReveal'

const GOOD = [
  'Drzewa proste, dorodne i pełne światła',
  'Solidny, regularny przyrost drewna',
  'Odporność na choroby i szkodniki',
  'Wysoka jakość i wartość surowca',
]

const BAD = [
  'Drzewa krzywe, przegęszczone, bez światła',
  'Wolny, nieregularny przyrost',
  'Podatność na wiatrołomy i choroby',
  'Niska jakość i wartość surowca',
]

export default function Philosophy() {
  return (
    <section id="o-nas" className="bg-gray-50 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <SectionReveal className="mx-auto max-w-2xl text-center">
          <span className="section-eyebrow">Mądra gospodarka leśna</span>
          <h2 className="mt-3 text-3xl font-extrabold text-forest-950 sm:text-4xl">
            Twój las zasługuje na profesjonalną opiekę
          </h2>
        </SectionReveal>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
          className="mt-14 grid gap-6 md:grid-cols-2"
        >
          <motion.div
            variants={staggerItem}
            whileHover={{ scale: 1.02 }}
            className="rounded-2xl border-2 border-forest-500/30 bg-white p-8 shadow-sm"
          >
            <div className="mb-6 flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-forest-500/10 text-forest-600">
                <TreePine size={24} />
              </span>
              <h3 className="text-xl font-bold text-forest-800">
                Dobrze prowadzony las
              </h3>
            </div>
            <ul className="space-y-4">
              {GOOD.map((line) => (
                <li key={line} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-forest-500/15 text-forest-600">
                    <Check size={15} strokeWidth={3} />
                  </span>
                  <span className="text-gray-700">{line}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            variants={staggerItem}
            whileHover={{ scale: 1.02 }}
            className="rounded-2xl border-2 border-gray-200 bg-white p-8 shadow-sm"
          >
            <div className="mb-6 flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gray-100 text-gray-500">
                <TreePine size={24} />
              </span>
              <h3 className="text-xl font-bold text-gray-500">
                Las zaniedbany
              </h3>
            </div>
            <ul className="space-y-4">
              {BAD.map((line) => (
                <li key={line} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-400">
                    <X size={15} strokeWidth={3} />
                  </span>
                  <span className="text-gray-500">{line}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>

        <SectionReveal delay={0.15} className="mx-auto mt-12 max-w-2xl text-center">
          <p className="text-lg font-medium text-forest-800">
            Odpowiednia gospodarka leśna to inwestycja, która się zwraca.
            Zadbaj o swój las z profesjonalistami.
          </p>
        </SectionReveal>
      </div>
    </section>
  )
}
