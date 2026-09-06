# Bigger Forest Service

Landing page (single-page site) dla firmy skupującej drewno na pniu —
**Bigger Forest Service** (nazwa formalna: Usługi Leśne Paweł Wika).

## Stack technologiczny

- **React 18** + **Vite** (build tool)
- **Tailwind CSS 3** (design system: głęboka zieleń leśna + złoty akcent)
- **Framer Motion** (animacje scroll-reveal i mikrointerakcje)
- **Lucide React** (ikony)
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

## Struktura strony

Strona jest w pełni statyczna (bez backendu) i składa się z jednej strony
podzielonej na sekcje:

```
src/
├── App.jsx                    # układ strony (kolejność sekcji)
├── main.jsx                   # punkt wejścia
├── index.css                  # style bazowe + klasy komponentów (Tailwind)
└── components/
    ├── Navbar.jsx              # sticky nawigacja + menu mobilne
    ├── Hero.jsx                # sekcja startowa z CTA
    ├── Philosophy.jsx          # "Mądra gospodarka leśna" — porównanie
    ├── Process.jsx             # "Jak działamy?" — 6 kroków procesu
    ├── WhyUs.jsx                # "Dlaczego my?" — karty przewag
    ├── Contact.jsx              # stopka + dane kontaktowe + formularz
    └── SectionReveal.jsx       # wspólne warianty animacji scroll-reveal
```

### Formularz kontaktowy

Formularz w sekcji `Contact.jsx` działa w pełni po stronie klienta —
po wysłaniu pokazuje ekran potwierdzenia, ale **nie wysyła jeszcze danych
do żadnego backendu ani e-maila**. Aby podłączyć realną wysyłkę, podmień
`TODO` w funkcji `handleSubmit` na wywołanie właściwego API (np. endpoint
formularza, usługę e-mail typu Formspree/Resend, itp.).

### Dane kontaktowe

- Telefon: **+48 535 869 399**
- Adres: Pęckowo, wybudowanie 18a (woj. wielkopolskie)
- Firma: Usługi Leśne Paweł Wika
