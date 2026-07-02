/**
 * Funkcje walidacji współdzielone przez kroki kreatora.
 * Każdy walidator kroku zwraca obiekt { pole: "komunikat błędu" }.
 * Pusty obiekt oznacza, że krok jest poprawny.
 */

// Numer telefonu w formacie polskim.
// Akceptuje np.: 123456789, 123 456 789, +48 123 456 789, 48-123-456-789.
export function isValidPolishPhone(value) {
  if (typeof value !== 'string') return false
  const cleaned = value.replace(/[\s-]/g, '')
  return /^(\+?48)?\d{9}$/.test(cleaned)
}

// Liczba dodatnia (dopuszczamy przecinek jako separator dziesiętny).
export function isPositiveNumber(value) {
  if (value === '' || value === null || value === undefined) return false
  const normalized = String(value).replace(',', '.')
  const num = Number(normalized)
  return Number.isFinite(num) && num > 0
}

// Liczba nieujemna (np. narzut procentowy może wynosić 0).
export function isNonNegativeNumber(value) {
  if (value === '' || value === null || value === undefined) return false
  const normalized = String(value).replace(',', '.')
  const num = Number(normalized)
  return Number.isFinite(num) && num >= 0
}

export function validateClient(client) {
  const errors = {}
  if (!client.fullName || client.fullName.trim().length < 3) {
    errors.fullName = 'Podaj imię i nazwisko klienta.'
  }
  if (!client.address || client.address.trim().length < 3) {
    errors.address = 'Podaj adres klienta.'
  }
  if (!client.phone || !client.phone.trim()) {
    errors.phone = 'Podaj numer telefonu.'
  } else if (!isValidPolishPhone(client.phone)) {
    errors.phone = 'Nieprawidłowy numer telefonu (format PL, 9 cyfr).'
  }
  return errors
}

export function validatePricing(pricing) {
  const errors = {}

  const positiveFields = {
    melaminePerM2: 'Podaj dodatnią cenę płyty melaminowej.',
    lacqueredPerM2: 'Podaj dodatnią cenę płyty lakierowanej.',
    edgingPerMb: 'Podaj dodatnią cenę obrzeża.',
    laborPerHour: 'Podaj dodatnią stawkę robocizny.',
  }

  for (const [field, message] of Object.entries(positiveFields)) {
    if (!isPositiveNumber(pricing[field])) {
      errors[field] = message
    }
  }

  // Narzut na okucia może wynosić 0%, ale nie może być ujemny.
  if (!isNonNegativeNumber(pricing.hardwareMarkup)) {
    errors.hardwareMarkup = 'Podaj narzut jako liczbę nieujemną (0 lub więcej).'
  }

  return errors
}
