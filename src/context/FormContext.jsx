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
  // Kroki 3-5 zostaną rozbudowane w kolejnych iteracjach
  furniture: {},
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

    const resetForm = () => setFormData(initialFormData)

    return { formData, updateSection, resetForm }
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
