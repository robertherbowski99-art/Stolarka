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
    <div className="min-h-screen bg-stone-100">
      <header className="border-b border-stone-200 bg-white">
        <div className="mx-auto flex max-w-4xl items-center gap-3 px-4 py-4 sm:px-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-wood-600 text-white shadow-sm">
            <svg
              className="h-6 w-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3 21h18" />
              <path d="M5 21V7l7-4 7 4v14" />
              <path d="M9 21v-6h6v6" />
            </svg>
          </div>
          <div>
            <h1 className="text-lg font-bold leading-tight text-stone-900">
              Wycenomat Stolarza
            </h1>
            <p className="text-xs text-stone-500">
              Kalkulator wycen mebli na wymiar
            </p>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-6 sm:px-6 sm:py-10">
        <div className="mb-8 rounded-xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6">
          <Stepper
            currentStep={currentStep}
            maxReachedStep={maxReachedStep}
            onStepClick={handleStepClick}
          />
        </div>

        <section className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm sm:p-8">
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-wide text-wood-600">
              Krok {currentStep} z {TOTAL_STEPS}
            </p>
            <h2 className="mt-0.5 text-xl font-bold text-stone-900 sm:text-2xl">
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

        <footer className="mt-8 text-center text-xs text-stone-400">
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
