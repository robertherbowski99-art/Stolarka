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

1. **Dane klienta** — imię i nazwisko, adres, telefon (walidacja formatu PL)
2. **Cennik stolarza** — 3 profile stawek (Ekonomiczny / Standard / Premium),
   przełączane i zapamiętywane osobno w localStorage
3. **Konfigurator projektu** — wiele zestawów mebli (pomieszczeń) w jednej
   wycenie; każdy z szafkami, blatem, okuciami oraz własnymi pozycjami kosztowymi
4. **Wynik** — rozbicie kosztów per zestaw, SUMA CAŁKOWITA + 3 warianty cenowe
5. **Export PDF** — logo, dane firmy, podgląd i generowanie dokumentu wyceny (PDF)

### Rozszerzenia (Krok 2 i 3)

- **Profile cenników** — 3 niezależne zestawy stawek pod kluczami
  `cennik_ekonomiczny` / `cennik_standard` / `cennik_premium`; aktywny profil
  (domyślnie Standard) zasila wyliczenia. Nazwy profili są edytowalne.
- **Własne pozycje kosztowe** — do 10 dodatkowych pozycji per zestaw
  (nazwa + kwota), wliczane do sumy i wszystkich 3 wariantów.
- **Multi-element** — dowolna liczba nazwanych zestawów; w Kroku 4 i w PDF
  każdy zestaw to osobna sekcja, a warianty liczone są od sumy całkowitej.

Nawigacja między wszystkimi krokami działa w pełni (przyciski „Wstecz” /
„Dalej” oraz klikalny stepper dla odwiedzonych kroków). Walidacja blokuje
przejście dalej przy niepoprawnych danych i pokazuje czytelne komunikaty.

### Wyliczenia i eksport PDF

- Cała logika kosztowa siedzi w `src/utils/calculations.js` (nazwane stałe:
  ceny bazowe, mnożniki blatu, roboczogodziny) — łatwa do dostrojenia.
- PDF powstaje z dedykowanego, sformatowanego dokumentu A4
  (`components/PdfDocument.jsx`) rasteryzowanego przez **html2canvas** i
  składanego w **jsPDF** — to osobny układ dokumentu, nie zrzut ekranu.
  Dzięki rasteryzacji polskie znaki renderują się poprawnie. Biblioteki
  PDF ładowane są leniwie (`import()`), aby nie obciążać startu aplikacji.

### Trwałe dane (localStorage)

Zapamiętujemy **wyłącznie** cennik (Krok 2) oraz dane firmy z logo (Krok 5)
— stolarz nie wpisuje ich przy każdej wycenie. Dane klienta i konfiguracja
projektu są ulotne. „Nowa wycena” czyści klienta i projekt, zachowując
cennik i dane firmy.

### Struktura katalogów

```
src/
├── App.jsx                  # kreator: stepper, nawigacja, walidacja, "Nowa wycena"
├── main.jsx                 # punkt wejścia
├── index.css                # style bazowe + klasy komponentów (Tailwind)
├── context/
│   └── FormContext.jsx      # centralny stan + hydracja/zapis do localStorage
├── components/
│   ├── Stepper.jsx          # pasek postępu 1–5
│   ├── TextField.jsx        # pole tekstowe z obsługą błędu
│   ├── NumberField.jsx      # pole liczbowe z jednostką
│   ├── SelectField.jsx      # pole wyboru (typ blatu/frontu)
│   ├── SectionCard.jsx      # karta sekcji z ikoną (Krok 3)
│   ├── LogoUpload.jsx       # wgrywanie logo .png z podglądem (Krok 5)
│   ├── PdfDocument.jsx      # sformatowany dokument A4 (źródło PDF)
│   └── WizardNav.jsx        # przyciski Wstecz / Dalej
├── lib/
│   ├── steps.js             # definicja kroków (źródło prawdy)
│   └── validation.js        # walidatory kroków
├── utils/
│   ├── calculations.js      # silnik wyceny (stałe + formuły)
│   ├── pdf.js               # generowanie PDF, numer wyceny, nazwa pliku
│   └── storage.js           # zapis/odczyt localStorage
└── steps/
    ├── StepClient.jsx       # Krok 1
    ├── StepPricing.jsx      # Krok 2
    ├── StepFurniture.jsx    # Krok 3
    ├── StepResult.jsx       # Krok 4
    └── StepExport.jsx       # Krok 5
```

Stan całego formularza trzymany jest w jednym obiekcie z sekcjami
odpowiadającymi krokom (`client`, `pricing`, `furniture`, `company`) —
kolejne pola dokłada się bez naruszania istniejących.
