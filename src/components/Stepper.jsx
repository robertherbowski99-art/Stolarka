import { STEPS } from '../lib/steps'

/**
 * Pasek postępu kreatora. Podświetla aktualny krok, oznacza kroki
 * ukończone i pozwala kliknąć w krok już odwiedzony (cofnięcie).
 */
export default function Stepper({ currentStep, maxReachedStep, onStepClick }) {
  return (
    <nav aria-label="Postęp wyceny" className="w-full">
      <ol className="flex items-center">
        {STEPS.map((step, index) => {
          const isCompleted = step.id < currentStep
          const isCurrent = step.id === currentStep
          const isReachable = step.id <= maxReachedStep
          const isLast = index === STEPS.length - 1

          return (
            <li
              key={step.id}
              className={`flex items-center ${isLast ? '' : 'flex-1'}`}
            >
              <button
                type="button"
                onClick={() => isReachable && onStepClick(step.id)}
                disabled={!isReachable}
                aria-current={isCurrent ? 'step' : undefined}
                className={`group flex items-center gap-3 rounded-lg text-left outline-none focus-visible:ring-2 focus-visible:ring-wood-500/40 ${
                  isReachable ? 'cursor-pointer' : 'cursor-not-allowed'
                }`}
              >
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border text-sm font-semibold transition ${
                    isCurrent
                      ? 'border-wood-600 bg-wood-600 text-white shadow-sm'
                      : isCompleted
                        ? 'border-wood-600 bg-wood-50 text-wood-700'
                        : 'border-stone-300 bg-white text-stone-400'
                  }`}
                >
                  {isCompleted ? (
                    <svg
                      className="h-4 w-4"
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
                  ) : (
                    step.id
                  )}
                </span>
                <span className="hidden flex-col sm:flex">
                  <span
                    className={`text-xs font-medium uppercase tracking-wide ${
                      isCurrent ? 'text-wood-700' : 'text-stone-400'
                    }`}
                  >
                    Krok {step.id}
                  </span>
                  <span
                    className={`text-sm font-semibold leading-tight ${
                      isCurrent || isCompleted
                        ? 'text-stone-800'
                        : 'text-stone-400'
                    }`}
                  >
                    {step.title}
                  </span>
                </span>
              </button>

              {!isLast && (
                <span
                  className={`mx-2 h-0.5 flex-1 rounded-full transition sm:mx-4 ${
                    isCompleted ? 'bg-wood-500' : 'bg-stone-200'
                  }`}
                />
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
