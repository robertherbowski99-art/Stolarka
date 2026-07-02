/**
 * Narzędzia eksportu PDF.
 *
 * Podejście: renderujemy dedykowany, sformatowany dokument A4 (komponent
 * PdfDocument) poza ekranem, a następnie rasteryzujemy go przez html2canvas
 * i osadzamy w jsPDF w formacie A4. To NIE jest zrzut ekranu aplikacji —
 * to osobny układ dokumentu. Dzięki rasteryzacji polskie znaki renderują
 * się poprawnie (bez potrzeby osadzania fontów Unicode w jsPDF).
 */

// Auto-generowany numer wyceny: WYC/RRRRMMDD/XXXX (data + losowy identyfikator).
export function makeQuoteNumber(date = new Date()) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase()
  return `WYC/${y}${m}${d}/${rand}`
}

// Data w formacie polskim (DD.MM.RRRR).
export function formatDatePl(date = new Date()) {
  return new Intl.DateTimeFormat('pl-PL', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(date)
}

// Data w formacie do nazwy pliku (RRRR-MM-DD).
export function formatDateIso(date = new Date()) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

// Zamienia tekst na bezpieczny fragment nazwy pliku (bez polskich znaków).
function slugify(text) {
  return (text || '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '') // usuń znaki diakrytyczne
    .replace(/ł/gi, 'l') // ł → l (nie rozkłada się przez NFD)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

// Buduje nazwę pliku: wycena-{nazwisko}-{data}.pdf
export function buildFileName(clientFullName, date = new Date()) {
  const parts = (clientFullName || '').trim().split(/\s+/)
  const surname = parts.length > 1 ? parts[parts.length - 1] : parts[0] || ''
  const slug = slugify(surname) || 'klient'
  return `wycena-${slug}-${formatDateIso(date)}.pdf`
}

/**
 * Rasteryzuje węzeł DOM (dokument A4) i zapisuje jako wielostronicowy PDF A4.
 * @param {HTMLElement} node - element dokumentu (poza ekranem)
 * @param {string} fileName - nazwa pliku do pobrania
 */
export async function generatePdf(node, fileName) {
  // Ładujemy ciężkie biblioteki dopiero przy eksporcie (code-splitting),
  // żeby nie obciążać startu aplikacji.
  const [{ default: jsPDF }, { default: html2canvas }] = await Promise.all([
    import('jspdf'),
    import('html2canvas'),
  ])

  const canvas = await html2canvas(node, {
    scale: 2, // ostrość na wydruku
    backgroundColor: '#ffffff',
    useCORS: true,
    logging: false,
  })

  // JPEG (białe tło dokumentu) daje wielokrotnie mniejszy plik niż PNG,
  // zachowując czytelność — ważne przy wysyłce wyceny mailem.
  const imgData = canvas.toDataURL('image/jpeg', 0.92)
  const pdf = new jsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait' })

  const pageWidth = pdf.internal.pageSize.getWidth() // 210
  const pageHeight = pdf.internal.pageSize.getHeight() // 297

  // Skalujemy szerokość obrazu do pełnej strony A4; wysokość proporcjonalnie.
  const imgWidth = pageWidth
  const imgHeight = (canvas.height * imgWidth) / canvas.width

  let heightLeft = imgHeight
  let position = 0

  pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight)
  heightLeft -= pageHeight

  // Kolejne strony, jeśli dokument jest wyższy niż jedna strona A4.
  while (heightLeft > 0) {
    position -= pageHeight
    pdf.addPage()
    pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight)
    heightLeft -= pageHeight
  }

  pdf.save(fileName)
}
