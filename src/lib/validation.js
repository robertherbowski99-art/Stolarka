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

// Liczba całkowita nieujemna (np. liczba sztuk, ilość zawiasów).
function isNonNegativeInteger(value) {
  if (value === '' || value === null || value === undefined) return false
  const n = Number(String(value).replace(',', '.'))
  return Number.isInteger(n) && n >= 0
}

function parseNum(value) {
  if (value === '' || value === null || value === undefined) return NaN
  return Number(String(value).replace(',', '.'))
}

// Sensowne zakresy wymiarów szafek (cm).
const DIMENSION_RANGES = {
  width: { min: 10, max: 300, label: 'Szerokość' },
  height: { min: 10, max: 300, label: 'Wysokość' },
  depth: { min: 10, max: 100, label: 'Głębokość' },
}

/**
 * Waliduje jedną sekcję szafek. Jeśli liczba sztuk = 0, wymiary są
 * ignorowane (nic nie liczymy). Jeśli sztuk > 0 — wymiary są wymagane
 * i muszą mieścić się w rozsądnych zakresach.
 */
function validateCabinetSection(section, prefix, errors) {
  const qtyRaw = section?.qty
  if (qtyRaw !== '' && !isNonNegativeInteger(qtyRaw)) {
    errors[`${prefix}_qty`] = 'Podaj liczbę sztuk (0 lub więcej).'
    return
  }

  const qty = parseNum(qtyRaw)
  if (!qty || qty <= 0) return // brak szafek w tej sekcji — pomijamy wymiary

  for (const [field, range] of Object.entries(DIMENSION_RANGES)) {
    const value = parseNum(section?.[field])
    if (!Number.isFinite(value) || value <= 0) {
      errors[`${prefix}_${field}`] = `Podaj ${range.label.toLowerCase()} (cm).`
    } else if (value < range.min || value > range.max) {
      errors[`${prefix}_${field}`] =
        `${range.label}: zakres ${range.min}–${range.max} cm.`
    }
  }
}

/**
 * Krok 3 - konfiguracja projektu. Zwraca płaski obiekt błędów z kluczami
 * typu "lower_width", "countertop_length", "hardware_hingeCount".
 */
export function validateFurniture(furniture) {
  const errors = {}

  validateCabinetSection(furniture?.lowerCabinets, 'lower', errors)
  validateCabinetSection(furniture?.upperCabinets, 'upper', errors)
  validateCabinetSection(furniture?.tallCabinets, 'tall', errors)

  // Blat — długość opcjonalna, ale jeśli podana, musi być dodatnia i sensowna.
  const lengthRaw = furniture?.countertop?.length
  if (lengthRaw !== '' && lengthRaw !== undefined) {
    const length = parseNum(lengthRaw)
    if (!Number.isFinite(length) || length < 0) {
      errors.countertop_length = 'Podaj długość blatu (mb).'
    } else if (length > 30) {
      errors.countertop_length = 'Długość blatu: maksymalnie 30 mb.'
    }
  }

  // Zawiasy — opcjonalne, ale jeśli podane, liczba całkowita nieujemna.
  const hingeRaw = furniture?.hardware?.hingeCount
  if (hingeRaw !== '' && hingeRaw !== undefined && !isNonNegativeInteger(hingeRaw)) {
    errors.hardware_hingeCount = 'Podaj ilość zawiasów (0 lub więcej).'
  }

  // Musi istnieć cokolwiek do wyceny.
  const anyCabinets = ['lowerCabinets', 'upperCabinets', 'tallCabinets'].some(
    (k) => parseNum(furniture?.[k]?.qty) > 0,
  )
  const hasCountertop = parseNum(furniture?.countertop?.length) > 0
  if (!anyCabinets && !hasCountertop) {
    errors._form =
      'Dodaj przynajmniej jedną szafkę lub blat, aby przejść do wyceny.'
  }

  return errors
}

/**
 * Waliduje jeden zestaw mebli. Błędy są prefiksowane identyfikatorem
 * zestawu, aby nie kolidowały między zestawami:
 * np. "set-abc_lower_qty", "set-abc_custom_item-1_amount".
 * Zwraca true, jeśli zestaw zawiera cokolwiek do wyceny.
 */
function validateSet(set, errors) {
  const p = set?.id
  validateCabinetSection(set?.lowerCabinets, `${p}_lower`, errors)
  validateCabinetSection(set?.upperCabinets, `${p}_upper`, errors)
  validateCabinetSection(set?.tallCabinets, `${p}_tall`, errors)

  // Blat
  const lengthRaw = set?.countertop?.length
  if (lengthRaw !== '' && lengthRaw !== undefined) {
    const length = parseNum(lengthRaw)
    if (!Number.isFinite(length) || length < 0) {
      errors[`${p}_countertop_length`] = 'Podaj długość blatu (mb).'
    } else if (length > 30) {
      errors[`${p}_countertop_length`] = 'Długość blatu: maksymalnie 30 mb.'
    }
  }

  // Zawiasy
  const hingeRaw = set?.hardware?.hingeCount
  if (hingeRaw !== '' && hingeRaw !== undefined && !isNonNegativeInteger(hingeRaw)) {
    errors[`${p}_hardware_hingeCount`] = 'Podaj ilość zawiasów (0 lub więcej).'
  }

  // Własne pozycje kosztowe — jeśli dodano wiersz, wymagamy nazwy i kwoty > 0.
  let hasValidCustom = false
  const customItems = Array.isArray(set?.customItems) ? set.customItems : []
  for (const it of customItems) {
    const hasName = !!(it?.name && it.name.trim())
    const amount = parseNum(it?.amount)
    const amountOk = Number.isFinite(amount) && amount > 0
    if (!hasName) errors[`${p}_custom_${it.id}_name`] = 'Podaj nazwę pozycji.'
    if (!amountOk) errors[`${p}_custom_${it.id}_amount`] = 'Podaj dodatnią kwotę (PLN).'
    if (hasName && amountOk) hasValidCustom = true
  }

  const anyCabinets = ['lowerCabinets', 'upperCabinets', 'tallCabinets'].some(
    (k) => parseNum(set?.[k]?.qty) > 0,
  )
  const hasCountertop = parseNum(set?.countertop?.length) > 0
  return anyCabinets || hasCountertop || hasValidCustom
}

/**
 * Krok 3 - wiele zestawów mebli. Zwraca płaski obiekt błędów z kluczami
 * prefiksowanymi identyfikatorem zestawu, oraz "_form" gdy cała wycena
 * jest pusta.
 */
export function validateSets(sets) {
  const errors = {}
  const list = Array.isArray(sets) ? sets : []

  let anyContent = false
  for (const set of list) {
    if (validateSet(set, errors)) anyContent = true
  }

  if (!anyContent) {
    errors._form =
      'Dodaj przynajmniej jedną szafkę, blat lub własną pozycję, aby przejść do wyceny.'
  }

  return errors
}

/**
 * Krok 5 - dane firmy do PDF. Nazwa warsztatu jest wymagana (trafia do
 * nagłówka dokumentu); pozostałe pola są opcjonalne. Walidowane przy
 * próbie wygenerowania PDF.
 */
export function validateCompany(company) {
  const errors = {}
  if (!company?.name || company.name.trim().length < 2) {
    errors.name = 'Podaj nazwę warsztatu — pojawi się w nagłówku wyceny.'
  }
  return errors
}
