/**
 * Pole tekstowe z etykietą i obsługą komunikatu błędu.
 */
export default function TextField({
  id,
  label,
  value,
  onChange,
  error,
  required = false,
  type = 'text',
  placeholder = '',
  inputMode,
  autoComplete,
}) {
  return (
    <div>
      <label htmlFor={id} className="form-label">
        {label}
        {required && <span className="ml-0.5 text-wood-600">*</span>}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        inputMode={inputMode}
        autoComplete={autoComplete}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`form-input ${error ? 'form-input-error' : ''}`}
      />
      {error && (
        <p id={`${id}-error`} className="form-error">
          {error}
        </p>
      )}
    </div>
  )
}
