import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Phone } from 'lucide-react'

const LINKS = [
  { href: '#o-nas', label: 'O nas' },
  { href: '#jak-dzialamy', label: 'Jak działamy' },
  { href: '#dlaczego-my', label: 'Dlaczego my' },
  { href: '#kontakt', label: 'Kontakt' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLinkClick = () => setOpen(false)

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-forest-950/95 shadow-lg shadow-black/20 backdrop-blur'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 lg:px-8">
        <a href="#top" className="flex items-center gap-3">
          <img
            src="/logo.jpg"
            alt="Bigger Forest Service"
            className="h-10 w-10 rounded-lg object-cover ring-1 ring-white/10"
          />
          <span className="text-sm font-extrabold uppercase leading-tight tracking-wide text-white sm:text-base">
            Bigger Forest
            <br className="sm:hidden" /> Service
          </span>
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-gray-200 transition hover:text-gold-400"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden lg:block">
          <a href="#kontakt" className="btn-gold px-5 py-3 text-xs">
            Darmowa Wycena
          </a>
        </div>

        <button
          type="button"
          aria-label={open ? 'Zamknij menu' : 'Otwórz menu'}
          onClick={() => setOpen((v) => !v)}
          className="rounded-lg p-2 text-white lg:hidden"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden bg-forest-950 lg:hidden"
          >
            <div className="flex flex-col gap-1 px-5 pb-6 pt-2">
              {LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  className="rounded-lg px-3 py-3 text-base font-semibold text-gray-100 transition hover:bg-white/5 hover:text-gold-400"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#kontakt"
                onClick={handleLinkClick}
                className="btn-gold mt-2"
              >
                <Phone size={16} /> Darmowa Wycena
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
