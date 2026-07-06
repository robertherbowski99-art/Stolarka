import { STEPS } from '../lib/steps'

/**
 * Pasek postępu w stylu mobilnym: 5 poziomych segmentów.
 * - ukończone: pełna neonowa zieleń
 * - aktualny: neon 50% z pulsowaniem
 * - przyszłe: kolor obramowania
 * Segmenty odwiedzone są klikalne (powrót do wcześniejszego kroku).
 */
export default function Stepper({ currentStep, maxReachedStep, onStepClick }) {
  return (
    <nav aria-label="Postęp wyceny" className="flex w-full gap-1.5">
      {STEPS.map((step) => {
        const isCompleted = step.id < currentStep
        const isCurrent = step.id === currentStep
        const isReachable = step.id <= maxReachedStep

        return (
          <button
            key={step.id}
            type="button"
            onClick={() => isReachable && onStepClick(step.id)}
            disabled={!isReachable}
            aria-current={isCurrent ? 'step' : undefined}
            aria-label={`Krok ${step.id}: ${step.title}`}
            className={`group flex-1 py-2 ${
              isReachable ? 'cursor-pointer' : 'cursor-not-allowed'
            }`}
          >
            <span
              className={`block h-[3px] rounded-full transition-colors ${
                isCompleted
                  ? 'bg-neon'
                  : isCurrent
                    ? 'animate-pulse bg-neon/50'
                    : 'bg-line group-hover:bg-neon-hover'
              }`}
            />
          </button>
        )
      })}
    </nav>
  )
}
