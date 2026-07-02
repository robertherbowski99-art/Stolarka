import { TOTAL_STEPS } from '../lib/steps'

/**
 * Przyciski nawigacji "Wstecz" / "Dalej" na dole każdego kroku.
 * Na ostatnim kroku przycisk "Dalej" nie jest renderowany.
 */
export default function WizardNav({ currentStep, onBack, onNext }) {
  const isFirst = currentStep === 1
  const isLast = currentStep === TOTAL_STEPS

  return (
    <div className="mt-8 flex items-center justify-between border-t border-stone-200 pt-6">
      <button
        type="button"
        onClick={onBack}
        disabled={isFirst}
        className="inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold text-stone-600 transition hover:bg-stone-100 disabled:cursor-not-allowed disabled:opacity-40"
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
          className="inline-flex items-center gap-2 rounded-lg bg-wood-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-wood-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wood-600"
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
