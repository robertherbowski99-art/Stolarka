# Wycenomat Stolarza

Kalkulator wycen mebli na wymiar dla jednoosobowych warsztatów stolarskich w Polsce.
Aplikacja typu single-page (SPA) — bez backendu, bez bazy danych, bez logowania.
Cały stan formularza żyje lokalnie w przeglądarce.

## Stack technologiczny

- **React 18** + **Vite** (build tool)
- **Tailwind CSS 3**
- Stan globalny przez **Context API** (`src/context/FormContext.jsx`)
- Hosting docelowy: **Vercel**

## Uruchomienie

```bash
npm install
npm run dev
```

Aplikacja wystartuje domyślnie pod `http://localhost:5173`.

Budowa produkcyjna:

```bash
npm run build     # generuje katalog dist/
npm run preview   # lokalny podgląd builda
```

## Architektura

Aplikacja to kreator (wizard) z **5 krokami** i stepperem u góry:

1. **Dane klienta** — imię i nazwisko, adres, telefon (walidacja formatu PL) ✅
2. **Cennik stolarza** — stawki własne używane do wyliczeń w kroku 4 ✅
3. **Meble i wymiary** — _w budowie_
4. **Wyliczenia** — _w budowie_
5. **Podsumowanie** — _w budowie_

Nawigacja między wszystkimi 5 krokami działa już w pełni (przyciski
„Wstecz” / „Dalej” oraz klikalny stepper dla odwiedzonych kroków).
Walidacja blokuje przejście dalej przy niepoprawnych danych i pokazuje
czytelne komunikaty błędów.

### Struktura katalogów

```
src/
├── App.jsx                  # kreator: stepper, nawigacja, walidacja kroków
├── main.jsx                 # punkt wejścia
├── index.css                # style bazowe + klasy komponentów (Tailwind)
├── context/
│   └── FormContext.jsx      # centralny stan całego formularza
├── components/
│   ├── Stepper.jsx          # pasek postępu 1–5
│   ├── TextField.jsx        # pole tekstowe z obsługą błędu
│   ├── NumberField.jsx      # pole liczbowe z jednostką
│   └── WizardNav.jsx        # przyciski Wstecz / Dalej
├── lib/
│   ├── steps.js             # definicja kroków (źródło prawdy)
│   └── validation.js        # walidatory kroków
└── steps/
    ├── StepClient.jsx       # Krok 1
    ├── StepPricing.jsx      # Krok 2
    └── StepPlaceholder.jsx  # Kroki 3–5 (w budowie)
```

Stan całego formularza trzymany jest w jednym obiekcie z sekcjami
odpowiadającymi krokom (`client`, `pricing`, `furniture`, `calculation`,
`summary`) — kolejne kroki dokładają pola bez naruszania istniejących.
