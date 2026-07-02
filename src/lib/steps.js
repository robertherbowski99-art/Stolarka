/**
 * Definicja kroków kreatora. Pojedyncze źródło prawdy o liczbie
 * i kolejności kroków - używane przez Stepper oraz App.
 */
export const STEPS = [
  { id: 1, title: 'Dane klienta', short: 'Klient' },
  { id: 2, title: 'Cennik stolarza', short: 'Cennik' },
  { id: 3, title: 'Meble i wymiary', short: 'Meble' },
  { id: 4, title: 'Wyliczenia', short: 'Wyliczenia' },
  { id: 5, title: 'Podsumowanie', short: 'Podsumowanie' },
]

export const TOTAL_STEPS = STEPS.length
