import { TOTAL_STEPS } from '../lib/steps'

/**
 * Przyciski nawigacji "Wstecz" / "Dalej" na dole każdego kroku.
 * Na ostatnim kroku przycisk "Dalej" nie jest renderowany (Krok 5 ma
 * własne akcje: Generuj PDF / Nowa wycena).
 */
export default function WizardNav({ currentStep, onBack, onNext }) {
  const isFirst = currentStep === 1
  const isLast = currentStep === TOTAL_STEPS

  return (
    <div className="mt-8 flex items-center gap-3 border-t border-line pt-6">
      <button
        type="button"
        onClick={onBack}
        disabled={isFirst}
        className="inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-transparent px-5 py-3.5 text-sm font-semibold text-muted transition hover:border-neon-line hover:text-ink disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-line disabled:hover:text-muted"
      >
        <svg
          className="h-4 w-4"
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M12.7 4.3a1 1 0 0 1 0 1.4L8.42 10l4.3 4.3a1 1 0 0 1-1.42 1.4l-5-5a1 1 0 0 1 0-1.4l5-5a1 1 0 0 1 1.42 0Z"
            clipRule="evenodd"
          />
        </svg>
        Wstecz
      </button>

      {!isLast && (
        <button
          type="button"
          onClick={onNext}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-neon px-6 py-3.5 text-sm font-bold text-black transition hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon"
        >
          Dalej
          <svg
            className="h-4 w-4"
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M7.3 15.7a1 1 0 0 1 0-1.4L11.58 10l-4.3-4.3a1 1 0 0 1 1.42-1.4l5 5a1 1 0 0 1 0 1.4l-5 5a1 1 0 0 1-1.42 0Z"
              clipRule="evenodd"
            />
          </svg>
        </button>
      )}
    </div>
  )
}
