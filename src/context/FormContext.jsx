import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { loadPersisted, savePricing, saveCompany } from '../utils/storage'

/**
 * Centralny stan całego kreatora wyceny.
 *
 * Struktura jest rozbita na sekcje odpowiadające krokom kreatora.
 * Cały formularz żyje w pamięci przeglądarki - brak backendu, brak bazy.
 * Trwale (localStorage) zapamiętujemy tylko cennik (Krok 2) i dane
 * firmy z logo (Krok 5) - reszta jest ulotna.
 */
export const initialFormData = {
  // Krok 1 - Dane klienta
  client: {
    fullName: '',
    address: '',
    phone: '',
  },
  // Krok 2 - Cennik stolarza (stawki własne) — zapamiętywany trwale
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
  // Krok 5 - Dane firmy i logo (do PDF) — zapamiętywane trwale
  company: {
    name: '',
    address: '',
    phone: '',
    nip: '',
    logo: null, // data URL (PNG) lub null
  },
}

// Sekcje, które przy "Nowej wycenie" i między sesjami zostają zachowane.
const PERSISTED_SECTIONS = ['pricing', 'company']

function buildInitialState() {
  const persisted = loadPersisted()
  return {
    ...initialFormData,
    pricing: { ...initialFormData.pricing, ...(persisted.pricing || {}) },
    company: { ...initialFormData.company, ...(persisted.company || {}) },
  }
}

const FormContext = createContext(null)

export function FormProvider({ children }) {
  const [formData, setFormData] = useState(buildInitialState)

  // Utrwalanie cennika i danych firmy przy każdej zmianie.
  useEffect(() => {
    savePricing(formData.pricing)
  }, [formData.pricing])

  useEffect(() => {
    saveCompany(formData.company)
  }, [formData.company])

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
     * scalając pola bez naruszania pozostałych podsekcji.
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

    /**
     * "Nowa wycena": czyści dane klienta i konfigurację projektu,
     * ale ZACHOWUJE cennik oraz dane firmy z logo (stolarz nie chce
     * ich wpisywać za każdym razem).
     */
    const resetQuote = () => {
      setFormData((prev) => {
        const next = { ...initialFormData }
        for (const section of PERSISTED_SECTIONS) {
          next[section] = prev[section]
        }
        return next
      })
    }

    return { formData, updateSection, updateNested, resetQuote }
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
