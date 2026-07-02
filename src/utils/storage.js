/**
 * Trwałe przechowywanie w localStorage.
 *
 * Zapamiętujemy WYŁĄCZNIE dane, których stolarz nie chce wpisywać przy
 * każdej wycenie: cennik (Krok 2) oraz dane firmy wraz z logo (Krok 5).
 * Dane klienta i konfiguracja projektu NIE są zapisywane trwale.
 */

const KEYS = {
  pricing: 'wycenomat.pricing',
  company: 'wycenomat.company',
}

function safeParse(raw) {
  if (!raw) return null
  try {
    return JSON.parse(raw)
  } catch {
    return null
  }
}

// Wczytuje zapamiętane sekcje. Zwraca { pricing?, company? } — tylko te,
// które faktycznie istnieją i są poprawne.
export function loadPersisted() {
  if (typeof window === 'undefined' || !window.localStorage) return {}
  const result = {}
  const pricing = safeParse(localStorage.getItem(KEYS.pricing))
  const company = safeParse(localStorage.getItem(KEYS.company))
  if (pricing && typeof pricing === 'object') result.pricing = pricing
  if (company && typeof company === 'object') result.company = company
  return result
}

// Zapisuje cennik. Logo bywa duże (base64) — dlatego rozdzielamy klucze,
// aby ewentualny błąd limitu przy company nie kasował cennika.
export function savePricing(pricing) {
  if (typeof window === 'undefined' || !window.localStorage) return
  try {
    localStorage.setItem(KEYS.pricing, JSON.stringify(pricing))
  } catch (e) {
    console.warn('Nie udało się zapisać cennika w localStorage:', e)
  }
}

// Zapisuje dane firmy (z logo). W razie przekroczenia limitu localStorage
// (duże logo) próbujemy zapisać dane bez logo, żeby nie stracić reszty.
export function saveCompany(company) {
  if (typeof window === 'undefined' || !window.localStorage) return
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
