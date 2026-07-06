/**
 * Karta sekcji z nagłówkiem i ikoną — używana w Kroku 3
 * do wizualnego rozdzielenia grup pól.
 */
export default function SectionCard({ icon, title, subtitle, children }) {
  return (
    <section className="section-card">
      <header className="mb-4 flex items-center gap-3">
        <span className="section-icon">{icon}</span>
        <div>
          <h3 className="text-base font-bold text-ink">{title}</h3>
          {subtitle && <p className="text-xs text-muted">{subtitle}</p>}
        </div>
      </header>
      {children}
    </section>
  )
}
