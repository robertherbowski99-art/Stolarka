/**
 * Karta sekcji z nagłówkiem i ikoną — używana w Kroku 3
 * do wizualnego rozdzielenia grup pól.
 */
export default function SectionCard({ icon, title, subtitle, children }) {
  return (
    <section className="rounded-xl border border-stone-200 bg-stone-50/60 p-5">
      <header className="mb-4 flex items-center gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-wood-100 text-wood-700">
          {icon}
        </span>
        <div>
          <h3 className="text-base font-semibold text-stone-800">{title}</h3>
          {subtitle && <p className="text-xs text-stone-500">{subtitle}</p>}
        </div>
      </header>
      {children}
    </section>
  )
}
