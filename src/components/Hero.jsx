import { motion } from 'framer-motion'
import { ArrowRight, ChevronDown } from 'lucide-react'

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15, delayChildren: 0.1 } },
}

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden bg-forest-950 pt-24"
    >
      {/* Background: layered forest gradient + silhouette pattern */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-forest-900 via-forest-950 to-black" />
        <div className="absolute inset-0 bg-forest-radial" />
        <svg
          className="absolute inset-x-0 bottom-0 h-1/2 w-full text-forest-800/60"
          viewBox="0 0 1200 300"
          preserveAspectRatio="xMidYMax slice"
          fill="none"
        >
          {Array.from({ length: 14 }).map((_, i) => {
            const x = i * 95 - 40
            const h = 120 + ((i * 37) % 90)
            return (
              <polygon
                key={i}
                points={`${x},300 ${x + 50},${300 - h} ${x + 100},300`}
                fill="currentColor"
                opacity={0.5 + (i % 3) * 0.15}
              />
            )
          })}
        </svg>
        <div className="absolute inset-0 bg-black/30" />
      </div>

      <motion.div
        initial="hidden"
        animate="visible"
        variants={container}
        className="relative z-10 mx-auto max-w-5xl px-5 py-20 text-center lg:px-8"
      >
        <motion.span
          variants={item}
          className="section-eyebrow inline-block rounded-full border border-gold-400/30 bg-gold-400/10 px-4 py-1.5 text-gold-400"
        >
          Uczciwy skup drewna na pniu
        </motion.span>

        <motion.h1
          variants={item}
          className="mt-6 text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl"
        >
          Skup Drewna na Pniu.
          <br />
          <span className="text-gold-400">Najlepsze Stawki</span> w Okolicy.
        </motion.h1>

        <motion.p
          variants={item}
          className="mx-auto mt-6 max-w-2xl text-lg text-gray-300 sm:text-xl"
        >
          Przyjedziemy, wycenimy, wytniemy, zabierzemy. Działamy bez
          pośredników – zyskujesz najwięcej.
        </motion.p>

        <motion.div
          variants={item}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <a href="#kontakt" className="btn-gold w-full sm:w-auto">
            Skontaktuj się z nami <ArrowRight size={18} />
          </a>
          <a href="#jak-dzialamy" className="btn-outline w-full sm:w-auto">
            Sprawdź proces
          </a>
        </motion.div>
      </motion.div>

      <motion.a
        href="#o-nas"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-white/70"
        aria-label="Przewiń w dół"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={30} />
        </motion.div>
      </motion.a>
    </section>
  )
}
