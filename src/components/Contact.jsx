import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, MapPin, Send, CheckCircle2 } from 'lucide-react'
import SectionReveal from './SectionReveal'

const initialForm = { name: '', phone: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [sent, setSent] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.phone.trim()) return
    // TODO: podłączyć wysyłkę do faktycznego API/e-maila.
    setSent(true)
    setForm(initialForm)
  }

  return (
    <footer id="kontakt" className="relative overflow-hidden bg-forest-950">
      <div className="absolute inset-0 bg-forest-radial" />
      <div className="relative mx-auto max-w-6xl px-5 py-24 sm:py-32 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2">
          <SectionReveal>
            <span className="section-eyebrow">Kontakt</span>
            <h2 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">
              Wyceń swój las bezpłatnie
            </h2>
            <p className="mt-4 max-w-md text-gray-400">
              Zadzwoń lub napisz do nas – odpowiadamy szybko i bez
              zobowiązań.
            </p>

            <a
              href="tel:+48535869399"
              className="mt-10 flex items-center gap-4 text-white transition hover:text-gold-400"
            >
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gold-400/15 text-gold-400">
                <Phone size={26} />
              </span>
              <span className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                +48 535 869 399
              </span>
            </a>

            <div className="mt-8 flex items-start gap-4 text-gray-300">
              <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/5">
                <MapPin size={20} className="text-gold-400" />
              </span>
              <div>
                <p className="font-semibold text-white">
                  Usługi Leśne Paweł Wika
                </p>
                <p>Pęckowo, wybudowanie 18a</p>
                <p>woj. wielkopolskie</p>
              </div>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.15}>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm">
              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-10 text-center"
                >
                  <CheckCircle2 size={48} className="text-gold-400" />
                  <p className="mt-4 text-lg font-bold text-white">
                    Dziękujemy za wiadomość!
                  </p>
                  <p className="mt-1 text-sm text-gray-400">
                    Skontaktujemy się z Tobą najszybciej, jak to możliwe.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="mt-6 text-sm font-semibold text-gold-400 underline underline-offset-4"
                  >
                    Wyślij kolejną wiadomość
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-gray-400"
                    >
                      Imię i nazwisko
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Jan Kowalski"
                      className="w-full rounded-xl border border-white/10 bg-forest-950/60 px-4 py-3 text-white placeholder:text-gray-500 outline-none transition focus:border-gold-400 focus:ring-2 focus:ring-gold-400/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-gray-400"
                    >
                      Telefon
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+48 600 000 000"
                      className="w-full rounded-xl border border-white/10 bg-forest-950/60 px-4 py-3 text-white placeholder:text-gray-500 outline-none transition focus:border-gold-400 focus:ring-2 focus:ring-gold-400/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-gray-400"
                    >
                      Wiadomość
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Opisz krótko lokalizację i wielkość działki leśnej…"
                      className="w-full resize-none rounded-xl border border-white/10 bg-forest-950/60 px-4 py-3 text-white placeholder:text-gray-500 outline-none transition focus:border-gold-400 focus:ring-2 focus:ring-gold-400/20"
                    />
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="btn-gold w-full"
                  >
                    Wyślij zapytanie <Send size={16} />
                  </motion.button>
                </form>
              )}
            </div>
          </SectionReveal>
        </div>

        <div className="mt-20 flex flex-col items-center gap-2 border-t border-white/10 pt-8 text-center text-sm text-gray-500 sm:flex-row sm:justify-between sm:text-left">
          <p>
            &copy; {new Date().getFullYear()} Usługi Leśne Paweł Wika — Bigger
            Forest Service. Wszelkie prawa zastrzeżone.
          </p>
          <p>Pęckowo, wybudowanie 18a · woj. wielkopolskie</p>
        </div>
      </div>
    </footer>
  )
}
