import { useMemo, useRef, useState } from 'react'
import { useFormData } from '../context/FormContext'
import TextField from '../components/TextField'
import LogoUpload from '../components/LogoUpload'
import PdfDocument from '../components/PdfDocument'
import { computeQuoteMulti, formatPLN } from '../utils/calculations'
import { validateCompany } from '../lib/validation'
import {
  generatePdf,
  makeQuoteNumber,
  formatDatePl,
  buildFileName,
} from '../utils/pdf'

/**
 * Krok 5 - Export PDF: dane firmy, logo, podgląd i generowanie dokumentu.
 */
export default function StepExport({ onNewQuote }) {
  const { formData, updateSection } = useFormData()
  const { company, client } = formData

  const pdfRef = useRef(null)
  const [errors, setErrors] = useState({})
  const [generating, setGenerating] = useState(false)
  const [genError, setGenError] = useState('')

  // Numer wyceny i data — stałe w obrębie tej wyceny (do podglądu i PDF).
  const [quoteNumber] = useState(() => makeQuoteNumber())
  const [issueDate] = useState(() => new Date())
  const dateStr = formatDatePl(issueDate)

  const quote = useMemo(
    () => computeQuoteMulti(formData.pricing, formData.sets),
    [formData.pricing, formData.sets],
  )

  const setCompany = (field) => (value) => updateSection('company', { [field]: value })

  const handleGenerate = async () => {
    setGenError('')
    const companyErrors = validateCompany(company)
    if (Object.keys(companyErrors).length > 0) {
      setErrors(companyErrors)
      return
    }
    setErrors({})
    setGenerating(true)
    try {
      const fileName = buildFileName(client.fullName, issueDate)
      // Ustępujemy klatkę, aby przeglądarka domalowała dokument przed rasteryzacją.
      await new Promise((r) => requestAnimationFrame(() => r()))
      await generatePdf(pdfRef.current, fileName)
    } catch (e) {
      console.error('Błąd generowania PDF:', e)
      setGenError('Nie udało się wygenerować PDF. Spróbuj ponownie.')
    } finally {
      setGenerating(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Logo */}
      <div className="section-card">
        <LogoUpload logo={company.logo} onChange={setCompany('logo')} />
      </div>

      {/* Dane firmy */}
      <div className="section-card">
        <h3 className="mb-4 text-base font-bold text-ink">
          Dane warsztatu (nagłówek i stopka PDF)
        </h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <TextField
            id="company-name"
            label="Nazwa warsztatu / firmy"
            value={company.name}
            onChange={setCompany('name')}
            error={errors.name}
            placeholder="np. Stolarnia Dębowa Jan Kowalski"
            required
          />
          <TextField
            id="company-phone"
            label="Telefon kontaktowy"
            type="tel"
            value={company.phone}
            onChange={setCompany('phone')}
            placeholder="np. 601 234 567"
            inputMode="tel"
          />
          <TextField
            id="company-address"
            label="Adres warsztatu"
            value={company.address}
            onChange={setCompany('address')}
            placeholder="np. ul. Dębowa 12, 00-001 Warszawa"
          />
          <TextField
            id="company-nip"
            label="NIP (opcjonalnie)"
            value={company.nip}
            onChange={setCompany('nip')}
            placeholder="np. 123-456-32-18"
            inputMode="numeric"
          />
        </div>
        <p className="mt-3 text-xs text-muted">
          Cennik oraz dane firmy z logo zapisujemy w tej przeglądarce — nie
          musisz wpisywać ich przy kolejnej wycenie.
        </p>
      </div>

      {/* Podgląd wyceny */}
      <div className="rounded-2xl border border-line bg-card p-5">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-base font-bold text-ink">Podgląd wyceny</h3>
          <span className="text-xs tabular-nums text-muted">
            Nr {quoteNumber} · {dateStr}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-line bg-base2 p-4">
            <p className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-neon">
              Klient
            </p>
            <p className="font-semibold text-ink">{client.fullName || '—'}</p>
            {client.address && (
              <p className="text-sm text-muted">{client.address}</p>
            )}
            {client.phone && (
              <p className="text-sm text-muted">tel. {client.phone}</p>
            )}
          </div>

          <div className="flex items-start gap-3 rounded-xl border border-line bg-base2 p-4">
            {company.logo && (
              <img
                src={company.logo}
                alt="Logo"
                className="h-12 w-12 shrink-0 rounded-lg bg-base3 object-contain p-1"
              />
            )}
            <div>
              <p className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-neon">
                Warsztat
              </p>
              <p className="font-semibold text-ink">{company.name || '—'}</p>
              {company.address && (
                <p className="text-sm text-muted">{company.address}</p>
              )}
              {company.phone && (
                <p className="text-sm text-muted">tel. {company.phone}</p>
              )}
              {company.nip && (
                <p className="text-sm text-muted">NIP: {company.nip}</p>
              )}
            </div>
          </div>
        </div>

        {/* Mini-tabela: podsumowanie per zestaw + suma całkowita */}
        <div className="mt-4 overflow-x-auto rounded-xl border border-line">
          <table className="w-full text-sm">
            <tbody>
              {quote.sets.map((s, i) => (
                <tr key={s.id} className="border-b border-line last:border-0">
                  <td className="px-3 py-2 text-muted">
                    <span className="mr-1.5 text-muted2">{i + 1}.</span>
                    {s.name}
                  </td>
                  <td className="px-3 py-2 text-right font-medium tabular-nums text-ink">
                    {formatPLN(s.netTotal)}
                  </td>
                </tr>
              ))}
              <tr className="bg-neon-soft">
                <td className="px-3 py-2.5 font-extrabold text-ink">
                  {quote.sets.length > 1 ? 'SUMA CAŁKOWITA' : 'SUMA netto'}
                </td>
                <td className="px-3 py-2.5 text-right font-extrabold tabular-nums text-neon">
                  {formatPLN(quote.grandTotal)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Warianty */}
        <div className="mt-4 grid grid-cols-3 gap-3">
          {quote.variants.map((v) => (
            <div
              key={v.key}
              className={`rounded-xl border px-1.5 py-3 text-center ${
                v.key === 'standard'
                  ? 'border-neon-line bg-neon-soft'
                  : 'border-line bg-base2'
              }`}
            >
              <p className="text-[10px] font-semibold uppercase tracking-wide text-muted">
                {v.label}
              </p>
              <p
                className={`mt-0.5 text-sm font-bold tabular-nums ${
                  v.key === 'standard' ? 'text-neon' : 'text-ink'
                }`}
              >
                {formatPLN(v.price)}
              </p>
            </div>
          ))}
        </div>
      </div>

      {genError && (
        <p className="rounded-xl border border-danger/40 bg-danger/10 px-4 py-3 text-sm text-danger">
          {genError}
        </p>
      )}

      {/* Akcje */}
      <div className="flex flex-col gap-3">
        <button
          type="button"
          onClick={handleGenerate}
          disabled={generating}
          className="btn-primary text-base"
        >
          {generating ? (
            <>
              <svg
                className="h-5 w-5 animate-spin"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <circle
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                  className="opacity-25"
                />
                <path
                  d="M4 12a8 8 0 0 1 8-8"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
              Generowanie…
            </>
          ) : (
            <>
              <span aria-hidden="true">📄</span>
              Generuj PDF
            </>
          )}
        </button>

        <button type="button" onClick={onNewQuote} className="btn-ghost w-full">
          <svg
            className="h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M3 12a9 9 0 0 1 9-9 9 9 0 0 1 6.7 3L21 8M21 3v5h-5" />
            <path d="M21 12a9 9 0 0 1-9 9 9 9 0 0 1-6.7-3L3 16M3 21v-5h5" />
          </svg>
          Nowa wycena
        </button>
      </div>

      {/* Dokument A4 renderowany poza ekranem — źródło dla PDF */}
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          left: '-10000px',
          top: 0,
          zIndex: -1,
          pointerEvents: 'none',
        }}
      >
        <PdfDocument
          ref={pdfRef}
          company={company}
          client={client}
          quote={quote}
          quoteNumber={quoteNumber}
          dateStr={dateStr}
        />
      </div>
    </div>
  )
}
