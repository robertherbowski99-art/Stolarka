import { useRef, useState } from 'react'

const MAX_BYTES = 2 * 1024 * 1024 // 2 MB

/**
 * Wgrywanie logo (.png, max 2MB) z podglądem na żywo i usuwaniem.
 * Plik jest wczytywany jako data URL (base64) i trzymany w stanie/localStorage.
 */
export default function LogoUpload({ logo, onChange }) {
  const inputRef = useRef(null)
  const [error, setError] = useState('')

  const handleFile = (file) => {
    setError('')
    if (!file) return

    const isPng =
      file.type === 'image/png' || file.name.toLowerCase().endsWith('.png')
    if (!isPng) {
      setError('Dozwolone są tylko pliki .png.')
      return
    }
    if (file.size > MAX_BYTES) {
      setError('Plik jest za duży — maksymalny rozmiar to 2 MB.')
      return
    }

    const reader = new FileReader()
    reader.onload = () => onChange(reader.result)
    reader.onerror = () => setError('Nie udało się wczytać pliku.')
    reader.readAsDataURL(file)
  }

  const handleRemove = () => {
    setError('')
    onChange(null)
    if (inputRef.current) inputRef.current.value = ''
  }

  return (
    <div>
      <span className="form-label">Logo warsztatu (.png, do 2 MB)</span>

      {logo ? (
        <div className="flex items-center gap-4 rounded-2xl border border-neon-line bg-card p-4">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-line bg-base3 p-1.5">
            <img
              src={logo}
              alt="Podgląd logo"
              className="max-h-full max-w-full object-contain"
            />
          </div>
          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="inline-flex items-center gap-2 rounded-lg border border-line bg-transparent px-3.5 py-2 text-sm font-semibold text-ink transition hover:border-neon-line"
            >
              Zmień logo
            </button>
            <button
              type="button"
              onClick={handleRemove}
              className="inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-semibold text-danger transition hover:bg-danger/10"
            >
              Usuń logo
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="flex w-full flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-line bg-card px-4 py-8 text-center transition hover:border-neon-line"
        >
          <svg
            className="h-8 w-8 text-muted"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 16V4M7 9l5-5 5 5" />
            <path d="M20 16v3a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-3" />
          </svg>
          <span className="text-sm font-semibold text-ink">
            Kliknij, aby wgrać logo
          </span>
          <span className="text-xs text-muted">Plik PNG, maksymalnie 2 MB</span>
        </button>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/png,.png"
        className="hidden"
        onChange={(e) => handleFile(e.target.files?.[0])}
      />

      {error && <p className="form-error">{error}</p>}
    </div>
  )
}
