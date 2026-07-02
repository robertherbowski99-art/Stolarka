/**
 * Pole liczbowe (ceny, stawki) z sufiksem jednostki i obsługą błędu.
 * Używa type="text" z inputMode="decimal", aby akceptować przecinek
 * jako separator dziesiętny (typowy w PL) - normalizację robi walidacja.
 */
export default function NumberField({
  id,
  label,
  value,
  onChange,
  error,
  suffix,
  placeholder = '',
  required = false,
}) {
  return (
    <div>
      <label htmlFor={id} className="form-label">
        {label}
        {required && <span className="ml-0.5 text-wood-600">*</span>}
      </label>
      <div className="relative">
        <input
          id={id}
          name={id}
          type="text"
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`form-input ${suffix ? 'pr-16' : ''} ${
            error ? 'form-input-error' : ''
          }`}
        />
        {suffix && (
          <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3.5 text-sm font-medium text-stone-400">
            {suffix}
          </span>
        )}
      </div>
      {error && (
        <p id={`${id}-error`} className="form-error">
          {error}
        </p>
      )}
    </div>
  )
}
