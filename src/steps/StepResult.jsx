import { useMemo } from 'react'
import { useFormData } from '../context/FormContext'
import { computeQuote, formatPLN } from '../utils/calculations'

/**
 * Krok 4 - Wynik. Liczy rozbicie kosztów na bieżąco z danych
 * z Kroku 2 (cennik) i Kroku 3 (konfiguracja projektu).
 */
export default function StepResult() {
  const { formData } = useFormData()

  const { breakdown, netTotal, variants } = useMemo(
    () => computeQuote(formData.pricing, formData.furniture),
    [formData.pricing, formData.furniture],
  )

  return (
    <div className="space-y-8">
      {/* Tabela rozbicia kosztów */}
      <div>
        <h3 className="mb-3 text-base font-semibold text-stone-800">
          Szczegółowe rozbicie kosztów
        </h3>
        <div className="overflow-x-auto rounded-xl border border-stone-200">
          <table className="w-full min-w-[32rem] text-sm">
            <thead>
              <tr className="border-b border-stone-200 bg-stone-50 text-left">
                <th className="px-4 py-3 font-semibold text-stone-600">Pozycja</th>
                <th className="px-4 py-3 font-semibold text-stone-600">
                  Wyliczenie
                </th>
                <th className="px-4 py-3 text-right font-semibold text-stone-600">
                  Kwota
                </th>
              </tr>
            </thead>
            <tbody>
              {breakdown.map((item) => (
                <tr
                  key={item.key}
                  className="border-b border-stone-100 last:border-0"
                >
                  <td className="px-4 py-3 font-medium text-stone-800">
                    {item.label}
                  </td>
                  <td className="px-4 py-3 text-stone-500">{item.detail}</td>
                  <td className="px-4 py-3 text-right font-medium tabular-nums text-stone-800">
                    {formatPLN(item.amount)}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t-2 border-wood-200 bg-wood-50">
                <td
                  className="px-4 py-3.5 text-base font-bold text-stone-900"
                  colSpan={2}
                >
                  SUMA netto
                </td>
                <td className="px-4 py-3.5 text-right text-base font-bold tabular-nums text-wood-800">
                  {formatPLN(netTotal)}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
        <p className="mt-2 text-xs text-stone-400">
          Wartości materiałów, obrzeża, blatu, okuć i robocizny są szacunkowe
          (orientacyjne) — służą jako punkt wyjścia do wyceny.
        </p>
      </div>

      {/* 3 warianty cenowe */}
      <div>
        <h3 className="mb-3 text-base font-semibold text-stone-800">
          3 warianty cenowe
        </h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {variants.map((v) => {
            const isStandard = v.key === 'standard'
            return (
              <div
                key={v.key}
                className={`flex flex-col rounded-xl border p-5 ${
                  isStandard
                    ? 'border-wood-500 bg-white shadow-md ring-1 ring-wood-500'
                    : 'border-stone-200 bg-white shadow-sm'
                }`}
              >
                <div className="mb-3 flex items-center justify-between">
                  <h4 className="text-sm font-semibold uppercase tracking-wide text-stone-500">
                    {v.label}
                  </h4>
                  {isStandard && (
                    <span className="rounded-full bg-wood-600 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white">
                      Bazowy
                    </span>
                  )}
                </div>

                <p className="mb-1 text-2xl font-bold tabular-nums text-stone-900">
                  {formatPLN(v.price)}
                </p>
                <p className="mb-4 text-xs text-stone-500">{v.description}</p>

                <ul className="mt-auto space-y-1.5">
                  {v.features.map((feature, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-xs text-stone-600"
                    >
                      <svg
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-wood-600"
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
