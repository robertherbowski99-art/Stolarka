/**
 * Pole wyboru (select) z etykietą i obsługą błędu.
 * Opcje: tablica { value, label }.
 */
export default function SelectField({
  id,
  label,
  value,
  onChange,
  options,
  error,
  required = false,
}) {
  return (
    <div>
      <label htmlFor={id} className="form-label">
        {label}
        {required && <span className="ml-0.5 text-neon">*</span>}
      </label>
      <div className="relative">
        <select
          id={id}
          name={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`form-input appearance-none pr-10 ${
            error ? 'form-input-error' : ''
          }`}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value} className="bg-field text-ink">
              {opt.label}
            </option>
          ))}
        </select>
        <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 text-muted">
          <svg
            className="h-5 w-5"
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M5.3 7.3a1 1 0 0 1 1.4 0L10 10.58l3.3-3.3a1 1 0 1 1 1.4 1.42l-4 4a1 1 0 0 1-1.4 0l-4-4a1 1 0 0 1 0-1.42Z"
              clipRule="evenodd"
            />
          </svg>
        </span>
      </div>
      {error && (
        <p id={`${id}-error`} className="form-error">
          {error}
        </p>
      )}
    </div>
  )
}
