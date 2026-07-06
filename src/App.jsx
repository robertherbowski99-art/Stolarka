import { useState } from 'react'
import { FormProvider, useFormData } from './context/FormContext'
import Stepper from './components/Stepper'
import WizardNav from './components/WizardNav'
import StepClient from './steps/StepClient'
import StepPricing from './steps/StepPricing'
import StepFurniture from './steps/StepFurniture'
import StepResult from './steps/StepResult'
import StepExport from './steps/StepExport'
import { STEPS, TOTAL_STEPS } from './lib/steps'
import {
  validateClient,
  validatePricing,
  validateFurniture,
} from './lib/validation'

function Wizard() {
  const { formData, resetQuote } = useFormData()
  const [currentStep, setCurrentStep] = useState(1)
  const [maxReachedStep, setMaxReachedStep] = useState(1)
  const [errors, setErrors] = useState({})

  const stepMeta = STEPS.find((s) => s.id === currentStep)

  // Walidacja bieżącego kroku. Krok 4 (wynik) i 5 nie mają pól do walidacji.
  const validateCurrentStep = () => {
    if (currentStep === 1) return validateClient(formData.client)
    if (currentStep === 2) return validatePricing(formData.pricing)
    if (currentStep === 3) return validateFurniture(formData.furniture)
    return {}
  }

  const goToStep = (step) => {
    setErrors({})
    setCurrentStep(step)
  }

  const handleNext = () => {
    const stepErrors = validateCurrentStep()
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors)
      return
    }
    const next = Math.min(currentStep + 1, TOTAL_STEPS)
    setErrors({})
    setCurrentStep(next)
    setMaxReachedStep((prev) => Math.max(prev, next))
  }

  const handleBack = () => {
    setErrors({})
    setCurrentStep((prev) => Math.max(prev - 1, 1))
  }

  // Ze steppera pozwalamy skakać tylko do kroków już osiągniętych.
  const handleStepClick = (step) => {
    if (step <= maxReachedStep) goToStep(step)
  }

  // "Nowa wycena": czyścimy dane klienta i projekt (cennik + firma zostają),
  // wracamy na start kreatora.
  const handleNewQuote = () => {
    resetQuote()
    setErrors({})
    setCurrentStep(1)
    setMaxReachedStep(1)
  }

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <StepClient errors={errors} />
      case 2:
        return <StepPricing errors={errors} />
      case 3:
        return <StepFurniture errors={errors} />
      case 4:
        return <StepResult />
      case 5:
        return <StepExport onNewQuote={handleNewQuote} />
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-base">
      {/* Topbar + pasek postępu (przyklejone u góry) */}
      <div className="sticky top-0 z-20">
        <header className="border-b border-line bg-base/90 backdrop-blur-lg">
          <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-4 py-3.5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-neon-line bg-neon-soft text-lg">
                🪵
              </span>
              <span className="text-lg font-extrabold tracking-tight">
                Wycenomat<span className="ml-1 font-medium text-muted">Stolarza</span>
              </span>
            </div>
            <span className="text-sm font-bold tabular-nums text-neon">
              {currentStep} / {TOTAL_STEPS}
            </span>
          </div>
        </header>
        <div className="border-b border-line bg-base/90 backdrop-blur-lg">
          <div className="mx-auto max-w-3xl px-4">
            <Stepper
              currentStep={currentStep}
              maxReachedStep={maxReachedStep}
              onStepClick={handleStepClick}
            />
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-3xl px-4 py-6 sm:py-10">
        <section key={currentStep} className="step-enter step-card">
          <div className="mb-6">
            <p className="eyebrow">
              Krok {currentStep} — {stepMeta?.short}
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-ink sm:text-3xl">
              {stepMeta?.title}
            </h2>
          </div>

          {renderStep()}

          <WizardNav
            currentStep={currentStep}
            onBack={handleBack}
            onNext={handleNext}
          />
        </section>

        <footer className="mt-8 text-center text-xs text-muted2">
          Wycenomat Stolarza — narzędzie dla warsztatów stolarskich
        </footer>
      </main>
    </div>
  )
}

export default function App() {
  return (
    <FormProvider>
      <Wizard />
    </FormProvider>
  )
}
