/**
 * Trwałe przechowywanie w localStorage.
 *
 * Zapamiętujemy WYŁĄCZNIE dane, których stolarz nie chce wpisywać przy
 * każdej wycenie:
 *  - profile cennika (3 zestawy stawek) pod kluczami cennik_ekonomiczny /
 *    cennik_standard / cennik_premium oraz aktywny profil,
 *  - dane firmy wraz z logo (Krok 5).
 * Dane klienta i konfiguracja projektu NIE są zapisywane trwale.
 */

const KEYS = {
  company: 'wycenomat.company',
  activeProfile: 'wycenomat.activeProfile',
  legacyPricing: 'wycenomat.pricing', // starszy, pojedynczy cennik (migracja)
}

// Klucze profili cennika wymagane przez specyfikację.
export const PROFILE_KEYS = {
  ekonomiczny: 'cennik_ekonomiczny',
  standard: 'cennik_standard',
  premium: 'cennik_premium',
}

function hasStorage() {
  return typeof window !== 'undefined' && !!window.localStorage
}

function safeParse(raw) {
  if (!raw) return null
  try {
    return JSON.parse(raw)
  } catch {
    return null
  }
}

// --- Dane firmy ---

export function loadCompany() {
  if (!hasStorage()) return null
  const company = safeParse(localStorage.getItem(KEYS.company))
  return company && typeof company === 'object' ? company : null
}

// Zapisuje dane firmy (z logo). W razie przekroczenia limitu localStorage
// (duże logo) próbujemy zapisać dane bez logo, żeby nie stracić reszty.
export function saveCompany(company) {
  if (!hasStorage()) return
  try {
    localStorage.setItem(KEYS.company, JSON.stringify(company))
  } catch (e) {
    console.warn('Nie udało się zapisać danych firmy z logo:', e)
    try {
      localStorage.setItem(KEYS.company, JSON.stringify({ ...company, logo: null }))
    } catch {
      /* ignorujemy — pamięć nadal działa w bieżącej sesji */
    }
  }
}

// --- Profile cennika ---

// Wczytuje wszystkie profile. Zwraca { ekonomiczny, standard, premium }
// gdzie każdy to { name, rates } lub null, jeśli nie zapisano.
export function loadProfiles() {
  if (!hasStorage()) return {}
  const result = {}
  for (const [key, storageKey] of Object.entries(PROFILE_KEYS)) {
    const parsed = safeParse(localStorage.getItem(storageKey))
    result[key] = parsed && typeof parsed === 'object' ? parsed : null
  }
  return result
}

export function saveProfile(key, profile) {
  if (!hasStorage() || !PROFILE_KEYS[key]) return
  try {
    localStorage.setItem(PROFILE_KEYS[key], JSON.stringify(profile))
  } catch (e) {
    console.warn(`Nie udało się zapisać profilu cennika "${key}":`, e)
  }
}

export function loadActiveProfile() {
  if (!hasStorage()) return null
  const value = localStorage.getItem(KEYS.activeProfile)
  return value && PROFILE_KEYS[value] ? value : null
}

export function saveActiveProfile(key) {
  if (!hasStorage() || !PROFILE_KEYS[key]) return
  try {
    localStorage.setItem(KEYS.activeProfile, key)
  } catch {
    /* ignorujemy */
  }
}

// Starszy pojedynczy cennik — używany tylko do jednorazowej migracji
// do profilu "Standard", jeśli profile nie istnieją.
export function loadLegacyPricing() {
  if (!hasStorage()) return null
  const parsed = safeParse(localStorage.getItem(KEYS.legacyPricing))
  return parsed && typeof parsed === 'object' ? parsed : null
}
