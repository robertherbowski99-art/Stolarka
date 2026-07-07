/**
 * Silnik wyliczeń wyceny (Krok 4).
 *
 * Cała logika kosztowa jest tutaj, w jednym miejscu, aby w przyszłości
 * łatwo dostroić formuły i mnożniki bez grzebania w komponentach UI.
 * Wszystkie obliczenia wykonują się po stronie klienta.
 *
 * WAŻNE: część współczynników (cena bazowa blatu, cena zawiasu, roboczo-
 * godziny) to wartości ORIENTACYJNE — służą jako rozsądny punkt wyjścia
 * i są zebrane poniżej jako nazwane stałe do swobodnej edycji.
 */

// ---------------------------------------------------------------------------
// Stałe konfiguracyjne (łatwe do zmiany)
// ---------------------------------------------------------------------------

// Cena bazowa blatu za mb (orientacyjna) — mnożona przez współczynnik typu.
export const COUNTERTOP_BASE_PRICE_PER_MB = 180

// Mnożniki ceny blatu w zależności od materiału (orientacyjne).
export const COUNTERTOP_MULTIPLIERS = {
  standard: 1, // laminat
  granite: 3,
  hpl: 1.5,
}

// Szacunkowa cena jednego zawiasu (orientacyjna), przed narzutem z cennika.
export const HINGE_UNIT_PRICE = 12

// Szacunkowe roboczogodziny na element (orientacyjne).
export const LABOR_HOURS = {
  perLowerCabinet: 2,
  perUpperCabinet: 1.5,
  perTallCabinet: 3,
  perCountertopMb: 0.5,
  perHinge: 0.1,
}

// Warianty cenowe — mnożnik sumy netto.
export const VARIANTS = [
  {
    key: 'eco',
    label: 'Ekonomiczny',
    multiplier: 0.9,
    description: 'Materiały budżetowe, podstawowe okucia.',
    features: [
      'Płyta i fronty z niższej półki cenowej',
      'Standardowe zawiasy bez cichego domyku',
      'Zakres prac ograniczony do niezbędnego minimum',
    ],
  },
  {
    key: 'standard',
    label: 'Standard',
    multiplier: 1.0,
    description: 'Zbilansowany zakres — wycena bazowa.',
    features: [
      'Materiały i okucia w standardzie warsztatu',
      'Pełny montaż i regulacja frontów',
      'Wycena wprost z wprowadzonych danych',
    ],
  },
  {
    key: 'premium',
    label: 'Premium',
    multiplier: 1.25,
    description: 'Wyższa jakość okuć i wykończenia.',
    features: [
      'Okucia premium z cichym domykiem',
      'Staranniejsze wykończenie i pasowanie frontów',
      'Zapas na detale i indywidualne rozwiązania',
    ],
  },
]

// ---------------------------------------------------------------------------
// Opcje selectów (współdzielone przez formularz Kroku 3 i wyliczenia)
// ---------------------------------------------------------------------------

export const COUNTERTOP_TYPES = [
  { value: 'standard', label: 'Standard (laminat)' },
  { value: 'granite', label: 'Granit' },
  { value: 'hpl', label: 'HPL' },
]

export const FRONT_TYPES = [
  { value: 'mdf-mat', label: 'MDF mat' },
  { value: 'mdf-gloss', label: 'MDF połysk' },
  { value: 'foil', label: 'Folia' },
]

// ---------------------------------------------------------------------------
// Pomocnicze
// ---------------------------------------------------------------------------

// Parsuje wartość z pola (string z ewentualnym przecinkiem) na liczbę.
// Puste/niepoprawne → 0, dzięki czemu wyliczenia są odporne na braki.
export function num(value) {
  if (value === '' || value === null || value === undefined) return 0
  const n = Number(String(value).replace(',', '.'))
  return Number.isFinite(n) ? n : 0
}

const plnFormatter = new Intl.NumberFormat('pl-PL', {
  style: 'currency',
  currency: 'PLN',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

export function formatPLN(amount) {
  return plnFormatter.format(Number.isFinite(amount) ? amount : 0)
}

// Powierzchnia płyty na jedną szafkę (m²): góra+dół, dwa boki, front.
// Wymiary w cm → cm² → m². Uproszczenie orientacyjne (bez pleców i półek).
function cabinetBoardAreaM2({ width, height, depth }) {
  const cm2 = 2 * (width * depth) + 2 * (height * depth) + width * height
  return cm2 / 10000
}

// Orientacyjna długość obrzeża na jedną szafkę (mb): obwód frontu.
function cabinetEdgingMb({ width, height }) {
  return (2 * (width + height)) / 100
}

// ---------------------------------------------------------------------------
// Główna funkcja wyceny
// ---------------------------------------------------------------------------

/**
 * Liczy pełne rozbicie kosztów na podstawie cennika (Krok 2)
 * i konfiguracji projektu (Krok 3).
 *
 * @returns {{
 *   breakdown: Array<{key,label,detail,amount}>,
 *   netTotal: number,
 *   variants: Array<{key,label,multiplier,price,description,features}>
 * }}
 */
export function computeQuote(pricing, furniture) {
  const p = {
    melaminePerM2: num(pricing?.melaminePerM2),
    lacqueredPerM2: num(pricing?.lacqueredPerM2),
    edgingPerMb: num(pricing?.edgingPerMb),
    laborPerHour: num(pricing?.laborPerHour),
    hardwareMarkup: num(pricing?.hardwareMarkup),
  }

  const lower = readCabinet(furniture?.lowerCabinets)
  const upper = readCabinet(furniture?.upperCabinets)
  const tall = readCabinet(furniture?.tallCabinets)

  const countertopLength = num(furniture?.countertop?.length)
  const countertopType = furniture?.countertop?.type || 'standard'
  const frontType = furniture?.hardware?.frontType || 'mdf-mat'
  const hingeCount = num(furniture?.hardware?.hingeCount)

  // --- Materiał płytowy ---
  const totalBoardArea =
    cabinetBoardAreaM2(lower) * lower.qty +
    cabinetBoardAreaM2(upper) * upper.qty +
    cabinetBoardAreaM2(tall) * tall.qty

  // Folia → traktujemy jak melaminę, MDF mat/połysk → jak płytę lakierowaną.
  const usesMelamine = frontType === 'foil'
  const boardPricePerM2 = usesMelamine ? p.melaminePerM2 : p.lacqueredPerM2
  const boardMaterialLabel = usesMelamine ? 'melamina' : 'lakier'
  const materialCost = totalBoardArea * boardPricePerM2

  // --- Obrzeże ---
  const totalEdgingMb =
    cabinetEdgingMb(lower) * lower.qty +
    cabinetEdgingMb(upper) * upper.qty +
    cabinetEdgingMb(tall) * tall.qty
  const edgingCost = totalEdgingMb * p.edgingPerMb

  // --- Blat ---
  const countertopMultiplier = COUNTERTOP_MULTIPLIERS[countertopType] ?? 1
  const countertopUnitPrice = COUNTERTOP_BASE_PRICE_PER_MB * countertopMultiplier
  const countertopCost = countertopLength * countertopUnitPrice

  // --- Okucia ---
  const hardwareBase = hingeCount * HINGE_UNIT_PRICE
  const hardwareCost = hardwareBase * (1 + p.hardwareMarkup / 100)

  // --- Robocizna ---
  const laborHours =
    lower.qty * LABOR_HOURS.perLowerCabinet +
    upper.qty * LABOR_HOURS.perUpperCabinet +
    tall.qty * LABOR_HOURS.perTallCabinet +
    countertopLength * LABOR_HOURS.perCountertopMb +
    hingeCount * LABOR_HOURS.perHinge
  const laborCost = laborHours * p.laborPerHour

  const breakdown = [
    {
      key: 'material',
      label: 'Materiał płytowy',
      detail: `${round2(totalBoardArea)} m² × ${formatPLN(boardPricePerM2)}/m² (${boardMaterialLabel})`,
      amount: materialCost,
    },
    {
      key: 'edging',
      label: 'Obrzeże',
      detail: `${round2(totalEdgingMb)} mb × ${formatPLN(p.edgingPerMb)}/mb (orientacyjnie)`,
      amount: edgingCost,
    },
    {
      key: 'countertop',
      label: 'Blat',
      detail: `${round2(countertopLength)} mb × ${formatPLN(countertopUnitPrice)}/mb (${countertopTypeLabel(countertopType)}, ×${countertopMultiplier})`,
      amount: countertopCost,
    },
    {
      key: 'hardware',
      label: 'Okucia',
      detail: `${hingeCount} zaw. × ${formatPLN(HINGE_UNIT_PRICE)} + narzut ${round2(p.hardwareMarkup)}%`,
      amount: hardwareCost,
    },
    {
      key: 'labor',
      label: 'Robocizna',
      detail: `${round2(laborHours)} h × ${formatPLN(p.laborPerHour)}/h (szacunek)`,
      amount: laborCost,
    },
  ]

  const netTotal = breakdown.reduce((sum, item) => sum + item.amount, 0)

  const variants = VARIANTS.map((v) => ({
    ...v,
    price: netTotal * v.multiplier,
  }))

  return { breakdown, netTotal, variants }
}

/**
 * Wycena pojedynczego zestawu mebli = standardowe rozbicie (computeQuote)
 * + własne pozycje kosztowe (customItems) dodane jako osobne wiersze.
 * Nie modyfikuje computeQuote — buduje na jego wyniku.
 */
export function computeSetQuote(pricing, set) {
  const base = computeQuote(pricing, set)

  const customItems = Array.isArray(set?.customItems) ? set.customItems : []
  const customRows = customItems
    .filter((it) => (it?.name && it.name.trim()) || num(it?.amount) > 0)
    .map((it, i) => ({
      key: `custom-${it.id ?? i}`,
      label: it.name?.trim() || 'Pozycja własna',
      detail: 'pozycja własna',
      amount: num(it.amount),
      isCustom: true,
    }))

  const breakdown = [...base.breakdown, ...customRows]
  const netTotal = breakdown.reduce((sum, item) => sum + item.amount, 0)
  return { breakdown, netTotal }
}

/**
 * Wycena całej oferty złożonej z wielu zestawów.
 * Zwraca rozbicie per zestaw, sumę całkowitą oraz 3 warianty cenowe
 * liczone od sumy całkowitej (te same mnożniki co dotychczas).
 */
export function computeQuoteMulti(pricing, sets) {
  const list = Array.isArray(sets) ? sets : []

  const setResults = list.map((set) => {
    const { breakdown, netTotal } = computeSetQuote(pricing, set)
    return {
      id: set?.id,
      name: (set?.name && set.name.trim()) || 'Zestaw',
      breakdown,
      netTotal,
    }
  })

  const grandTotal = setResults.reduce((sum, r) => sum + r.netTotal, 0)
  const variants = VARIANTS.map((v) => ({ ...v, price: grandTotal * v.multiplier }))

  return { sets: setResults, grandTotal, variants }
}

// --- pomocnicze wewnętrzne ---

function readCabinet(section) {
  return {
    qty: num(section?.qty),
    width: num(section?.width),
    height: num(section?.height),
    depth: num(section?.depth),
  }
}

function round2(n) {
  return Math.round((Number.isFinite(n) ? n : 0) * 100) / 100
}

function countertopTypeLabel(type) {
  return COUNTERTOP_TYPES.find((t) => t.value === type)?.label ?? type
}
