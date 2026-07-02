import { createContext, useContext, useMemo, useState } from 'react'

/**
 * Centralny stan całego kreatora wyceny.
 *
 * Struktura jest celowo rozbita na sekcje odpowiadające krokom kreatora,
 * dzięki czemu w kolejnych krokach (3-5) łatwo dołożymy nowe pola bez
 * naruszania istniejących. Cały formularz żyje w pamięci przeglądarki -
 * brak backendu, brak bazy danych.
 */
export const initialFormData = {
  // Krok 1 - Dane klienta
  client: {
    fullName: '',
    address: '',
    phone: '',
  },
  // Krok 2 - Cennik stolarza (stawki własne)
  pricing: {
    melaminePerM2: '',
    lacqueredPerM2: '',
    edgingPerMb: '',
    laborPerHour: '',
    hardwareMarkup: '',
  },
  // Krok 3 - Konfigurator projektu (meble kuchenne)
  furniture: {
    lowerCabinets: { qty: '', width: '', height: '', depth: '' },
    upperCabinets: { qty: '', width: '', height: '', depth: '' },
    tallCabinets: { qty: '', width: '', height: '', depth: '' },
    countertop: { length: '', type: 'standard' },
    hardware: { frontType: 'mdf-mat', hingeCount: '' },
  },
  // Kroki 4-5: wyliczenia liczone są na bieżąco z powyższych danych
  calculation: {},
  summary: {},
}

const FormContext = createContext(null)

export function FormProvider({ children }) {
  const [formData, setFormData] = useState(initialFormData)

  const value = useMemo(() => {
    /**
     * Aktualizuje pojedynczą sekcję stanu (np. "client", "pricing"),
     * scalając przekazane pola z już istniejącymi.
     */
    const updateSection = (section, patch) => {
      setFormData((prev) => ({
        ...prev,
        [section]: { ...prev[section], ...patch },
      }))
    }

    /**
     * Aktualizuje zagnieżdżoną podsekcję (np. furniture.lowerCabinets),
     * scalając pola bez naruszania pozostałych podsekcji. Używane w Kroku 3,
     * gdzie stan mebli ma dwa poziomy zagnieżdżenia.
     */
    const updateNested = (section, subsection, patch) => {
      setFormData((prev) => ({
        ...prev,
        [section]: {
          ...prev[section],
          [subsection]: { ...prev[section][subsection], ...patch },
        },
      }))
    }

    const resetForm = () => setFormData(initialFormData)

    return { formData, updateSection, updateNested, resetForm }
  }, [formData])

  return <FormContext.Provider value={value}>{children}</FormContext.Provider>
}

export function useFormData() {
  const ctx = useContext(FormContext)
  if (!ctx) {
    throw new Error('useFormData musi być użyte wewnątrz <FormProvider>')
  }
  return ctx
}
