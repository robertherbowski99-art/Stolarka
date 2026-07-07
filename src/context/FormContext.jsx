import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import {
  loadCompany,
  saveCompany,
  loadProfiles,
  saveProfile,
  loadActiveProfile,
  saveActiveProfile,
  loadLegacyPricing,
  PROFILE_KEYS,
} from '../utils/storage'

/**
 * Centralny stan całego kreatora wyceny.
 *
 * Trwale (localStorage) zapamiętujemy tylko: 3 profile cennika (Krok 2)
 * oraz dane firmy z logo (Krok 5). Dane klienta i konfiguracja projektu
 * (zestawy mebli) są ulotne.
 */

const MAX_SETS = 12
export const MAX_CUSTOM_ITEMS = 10

export const DEFAULT_PROFILE_NAMES = {
  ekonomiczny: 'Ekonomiczny',
  standard: 'Standard',
  premium: 'Premium',
}

// Prosty generator unikalnych identyfikatorów (do kluczy React i mapowań).
let idCounter = 0
function nextId(prefix = 'id') {
  idCounter += 1
  return `${prefix}-${Date.now().toString(36)}-${idCounter.toString(36)}`
}

function emptyRates() {
  return {
    melaminePerM2: '',
    lacqueredPerM2: '',
    edgingPerMb: '',
    laborPerHour: '',
    hardwareMarkup: '',
  }
}

export function makeCustomItem() {
  return { id: nextId('item'), name: '', amount: '' }
}

// Jeden "zestaw mebli" — ma dokładnie te same pola co dotychczasowy Krok 3,
// plus nazwę i listę własnych pozycji kosztowych.
export function makeSet(name = 'Kuchnia') {
  return {
    id: nextId('set'),
    name,
    lowerCabinets: { qty: '', width: '', height: '', depth: '' },
    upperCabinets: { qty: '', width: '', height: '', depth: '' },
    tallCabinets: { qty: '', width: '', height: '', depth: '' },
    countertop: { length: '', type: 'standard' },
    hardware: { frontType: 'mdf-mat', hingeCount: '' },
    customItems: [],
  }
}

function defaultProfiles() {
  return {
    ekonomiczny: { name: DEFAULT_PROFILE_NAMES.ekonomiczny, rates: emptyRates() },
    standard: { name: DEFAULT_PROFILE_NAMES.standard, rates: emptyRates() },
    premium: { name: DEFAULT_PROFILE_NAMES.premium, rates: emptyRates() },
  }
}

// Domyślne, ulotne sekcje (klient + zestawy) — świeże przy starcie i resecie.
function freshVolatile() {
  return {
    client: { fullName: '', address: '', phone: '' },
    sets: [makeSet('Kuchnia')],
  }
}

function buildInitialState() {
  const profiles = defaultProfiles()

  // Hydracja profili z localStorage (jeśli istnieją).
  const stored = loadProfiles()
  let anyStored = false
  for (const key of Object.keys(PROFILE_KEYS)) {
    const p = stored[key]
    if (p && typeof p === 'object') {
      anyStored = true
      if (typeof p.name === 'string' && p.name.trim()) profiles[key].name = p.name
      if (p.rates && typeof p.rates === 'object') {
        profiles[key].rates = { ...emptyRates(), ...p.rates }
      }
    }
  }

  // Migracja: jeśli nie ma zapisanych profili, ale istnieje starszy cennik,
  // przenosimy go do profilu "Standard".
  if (!anyStored) {
    const legacy = loadLegacyPricing()
    if (legacy) profiles.standard.rates = { ...emptyRates(), ...legacy }
  }

  const activeProfile = loadActiveProfile() || 'standard'

  return {
    ...freshVolatile(),
    profiles,
    activeProfile,
    // Żywe stawki używane do wyliczeń — kopia stawek aktywnego profilu.
    pricing: { ...emptyRates(), ...profiles[activeProfile].rates },
    company: {
      name: '',
      address: '',
      phone: '',
      nip: '',
      logo: null,
      ...(loadCompany() || {}),
    },
  }
}

const FormContext = createContext(null)

export function FormProvider({ children }) {
  const [formData, setFormData] = useState(buildInitialState)

  // Utrwalanie: dane firmy, profile cennika, aktywny profil.
  useEffect(() => {
    saveCompany(formData.company)
  }, [formData.company])

  useEffect(() => {
    for (const key of Object.keys(PROFILE_KEYS)) {
      saveProfile(key, formData.profiles[key])
    }
  }, [formData.profiles])

  useEffect(() => {
    saveActiveProfile(formData.activeProfile)
  }, [formData.activeProfile])

  const value = useMemo(() => {
    const updateSection = (section, patch) => {
      setFormData((prev) => ({
        ...prev,
        [section]: { ...prev[section], ...patch },
      }))
    }

    // --- Profile cennika (Funkcja 1) ---

    // Zmiana pojedynczej stawki: aktualizuje żywe stawki ORAZ zapisuje je
    // do aktywnego profilu (write-through).
    const updatePricingRate = (field, value) => {
      setFormData((prev) => {
        const rates = { ...prev.pricing, [field]: value }
        return {
          ...prev,
          pricing: rates,
          profiles: {
            ...prev.profiles,
            [prev.activeProfile]: { ...prev.profiles[prev.activeProfile], rates },
          },
        }
      })
    }

    // Przełączenie profilu — natychmiast ładuje jego stawki do formularza.
    const switchProfile = (key) => {
      setFormData((prev) => {
        if (!prev.profiles[key]) return prev
        return {
          ...prev,
          activeProfile: key,
          pricing: { ...emptyRates(), ...prev.profiles[key].rates },
        }
      })
    }

    // Zmiana nazwy aktywnego profilu (stolarz może nazwać po swojemu).
    const renameActiveProfile = (name) => {
      setFormData((prev) => ({
        ...prev,
        profiles: {
          ...prev.profiles,
          [prev.activeProfile]: { ...prev.profiles[prev.activeProfile], name },
        },
      }))
    }

    // --- Zestawy mebli (Funkcja 3) ---

    const patchSet = (setId, updater) => {
      setFormData((prev) => ({
        ...prev,
        sets: prev.sets.map((s) => (s.id === setId ? updater(s) : s)),
      }))
    }

    const updateSetSubsection = (setId, subsection, patch) => {
      patchSet(setId, (s) => ({
        ...s,
        [subsection]: { ...s[subsection], ...patch },
      }))
    }

    const renameSet = (setId, name) => patchSet(setId, (s) => ({ ...s, name }))

    const addSet = () => {
      setFormData((prev) => {
        if (prev.sets.length >= MAX_SETS) return prev
        return { ...prev, sets: [...prev.sets, makeSet(`Zestaw ${prev.sets.length + 1}`)] }
      })
    }

    const removeSet = (setId) => {
      setFormData((prev) => {
        if (prev.sets.length <= 1) return prev
        return { ...prev, sets: prev.sets.filter((s) => s.id !== setId) }
      })
    }

    // --- Własne pozycje kosztowe (Funkcja 2) — w obrębie zestawu ---

    const addCustomItem = (setId) => {
      patchSet(setId, (s) => {
        if (s.customItems.length >= MAX_CUSTOM_ITEMS) return s
        return { ...s, customItems: [...s.customItems, makeCustomItem()] }
      })
    }

    const updateCustomItem = (setId, itemId, patch) => {
      patchSet(setId, (s) => ({
        ...s,
        customItems: s.customItems.map((it) =>
          it.id === itemId ? { ...it, ...patch } : it,
        ),
      }))
    }

    const removeCustomItem = (setId, itemId) => {
      patchSet(setId, (s) => ({
        ...s,
        customItems: s.customItems.filter((it) => it.id !== itemId),
      }))
    }

    /**
     * "Nowa wycena": czyści dane klienta i zestawy mebli, ale ZACHOWUJE
     * profile cennika, aktywny profil oraz dane firmy z logo.
     */
    const resetQuote = () => {
      setFormData((prev) => ({
        ...freshVolatile(),
        profiles: prev.profiles,
        activeProfile: prev.activeProfile,
        pricing: prev.pricing,
        company: prev.company,
      }))
    }

    return {
      formData,
      updateSection,
      updatePricingRate,
      switchProfile,
      renameActiveProfile,
      updateSetSubsection,
      renameSet,
      addSet,
      removeSet,
      addCustomItem,
      updateCustomItem,
      removeCustomItem,
      resetQuote,
    }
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
