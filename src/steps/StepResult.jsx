import { useMemo } from 'react'
import { useFormData } from '../context/FormContext'
import { computeQuoteMulti, formatPLN } from '../utils/calculations'

/**
 * Tabela rozbicia kosztów dla jednego zestawu.
 */
function SetTable({ result }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-line bg-card">
      <table className="w-full min-w-[32rem] text-sm">
        <thead>
          <tr className="border-b border-line bg-base3 text-left">
            <th className="px-4 py-3 font-semibold text-muted">Pozycja</th>
            <th className="px-4 py-3 font-semibold text-muted">Wyliczenie</th>
            <th className="px-4 py-3 text-right font-semibold text-muted">Kwota</th>
          </tr>
        </thead>
        <tbody>
          {result.breakdown.map((item) => (
            <tr key={item.key} className="border-b border-line last:border-0">
              <td className="px-4 py-3 font-medium text-ink">
                {item.label}
                {item.isCustom && (
                  <span className="ml-2 rounded bg-neon-soft px-1.5 py-0.5 text-[10px] font-semibold uppercase text-neon">
                    własna
                  </span>
                )}
              </td>
              <td className="px-4 py-3 text-muted">{item.detail}</td>
              <td className="px-4 py-3 text-right font-medium tabular-nums text-ink">
                {formatPLN(item.amount)}
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr className="border-t border-line bg-base3/60">
            <td className="px-4 py-3 font-bold text-ink" colSpan={2}>
              Suma zestawu
            </td>
            <td className="px-4 py-3 text-right font-bold tabular-nums text-ink">
              {formatPLN(result.netTotal)}
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  )
}

/**
 * Krok 4 - Wynik. Liczy rozbicie kosztów na bieżąco dla wszystkich zestawów
 * i sumuje w SUMĘ CAŁKOWITĄ; 3 warianty liczone od sumy całkowitej.
 */
export default function StepResult() {
  const { formData } = useFormData()

  const { sets, grandTotal, variants } = useMemo(
    () => computeQuoteMulti(formData.pricing, formData.sets),
    [formData.pricing, formData.sets],
  )

  const multi = sets.length > 1

  return (
    <div className="space-y-8">
      {/* Rozbicie per zestaw */}
      <div className="space-y-6">
        {sets.map((result, i) => (
          <div key={result.id}>
            <div className="mb-3 flex items-center gap-2">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-neon-line bg-neon-soft text-xs font-bold text-neon">
                {i + 1}
              </span>
              <h3 className="text-base font-bold text-ink">{result.name}</h3>
            </div>
            <SetTable result={result} />
          </div>
        ))}
      </div>

      {/* Suma całkowita */}
      <div className="flex items-center justify-between rounded-2xl border border-neon-line bg-neon-soft px-5 py-4">
        <span className="text-lg font-extrabold text-ink">
          {multi ? 'SUMA CAŁKOWITA' : 'SUMA netto'}
        </span>
        <span className="text-2xl font-extrabold tabular-nums text-neon">
          {formatPLN(grandTotal)}
        </span>
      </div>

      <p className="text-xs text-muted2">
        Wartości materiałów, obrzeża, blatu, okuć i robocizny są szacunkowe
        (orientacyjne). Własne pozycje kosztowe wliczane są w całości.
      </p>

      {/* 3 warianty cenowe (od sumy całkowitej) */}
      <div>
        <h3 className="mb-3 text-base font-bold text-ink">3 warianty cenowe</h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {variants.map((v) => {
            const isStandard = v.key === 'standard'
            return (
              <div
                key={v.key}
                className={`flex flex-col rounded-2xl border p-5 transition-colors ${
                  isStandard
                    ? 'border-neon-line bg-neon-soft'
                    : 'border-line bg-card hover:border-neon-hover'
                }`}
              >
                <div className="mb-3 flex items-center justify-between">
                  <h4 className="text-sm font-semibold uppercase tracking-wide text-muted">
                    {v.label}
                  </h4>
                  {isStandard && (
                    <span className="rounded-full bg-neon px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-black">
                      Bazowy
                    </span>
                  )}
                </div>

                <p
                  className={`mb-1 text-2xl font-extrabold tabular-nums ${
                    isStandard ? 'text-neon' : 'text-ink'
                  }`}
                >
                  {formatPLN(v.price)}
                </p>
                <p className="mb-4 text-xs text-muted">{v.description}</p>

                <ul className="mt-auto space-y-1.5">
                  {v.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-muted">
                      <svg
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-neon"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.7 5.3a1 1 0 0 1 0 1.4l-7.5 7.5a1 1 0 0 1-1.4 0L3.3 9.7a1 1 0 1 1 1.4-1.4l3.3 3.29 6.8-6.79a1 1 0 0 1 1.4 0Z"
                          clipRule="evenodd"
                        />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
