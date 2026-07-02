import { useFormData } from '../context/FormContext'
import TextField from '../components/TextField'

/**
 * Krok 1 - Dane klienta.
 * Błędy walidacji przekazywane są z App (walidacja przy próbie przejścia dalej).
 */
export default function StepClient({ errors }) {
  const { formData, updateSection } = useFormData()
  const { client } = formData

  const setField = (field) => (value) => updateSection('client', { [field]: value })

  return (
    <div className="space-y-5">
      <TextField
        id="fullName"
        label="Imię i nazwisko klienta"
        value={client.fullName}
        onChange={setField('fullName')}
        error={errors.fullName}
        placeholder="np. Jan Kowalski"
        autoComplete="name"
        required
      />

      <TextField
        id="address"
        label="Adres"
        value={client.address}
        onChange={setField('address')}
        error={errors.address}
        placeholder="np. ul. Dębowa 12, 00-001 Warszawa"
        autoComplete="street-address"
        required
      />

      <TextField
        id="phone"
        label="Numer telefonu"
        type="tel"
        value={client.phone}
        onChange={setField('phone')}
        error={errors.phone}
        placeholder="np. 601 234 567"
        inputMode="tel"
        autoComplete="tel"
        required
      />
    </div>
  )
}
