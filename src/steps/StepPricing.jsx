import { useFormData } from '../context/FormContext'
import NumberField from '../components/NumberField'

/**
 * Krok 2 - Cennik stolarza.
 * Stawki własne wpisywane raz, wykorzystywane do wyliczeń w Kroku 4.
 */
export default function StepPricing({ errors }) {
  const { formData, updateSection } = useFormData()
  const { pricing } = formData

  const setField = (field) => (value) => updateSection('pricing', { [field]: value })

  return (
    <div className="space-y-5">
      <p className="rounded-xl border border-neon-line bg-neon-soft px-4 py-3 text-sm text-ink/90">
        Wpisz swoje stawki jednorazowo — posłużą do automatycznych wyliczeń
        wyceny w kolejnych krokach.
      </p>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <NumberField
          id="melaminePerM2"
          label="Cena płyty melamina za m²"
          value={pricing.melaminePerM2}
          onChange={setField('melaminePerM2')}
          error={errors.melaminePerM2}
          suffix="PLN/m²"
          placeholder="np. 85"
          required
        />

        <NumberField
          id="lacqueredPerM2"
          label="Cena płyty lakierowanej za m²"
          value={pricing.lacqueredPerM2}
          onChange={setField('lacqueredPerM2')}
          error={errors.lacqueredPerM2}
          suffix="PLN/m²"
          placeholder="np. 320"
          required
        />

        <NumberField
          id="edgingPerMb"
          label="Cena obrzeża za mb"
          value={pricing.edgingPerMb}
          onChange={setField('edgingPerMb')}
          error={errors.edgingPerMb}
          suffix="PLN/mb"
          placeholder="np. 4"
          required
        />

        <NumberField
          id="laborPerHour"
          label="Stawka robocizny za godzinę"
          value={pricing.laborPerHour}
          onChange={setField('laborPerHour')}
          error={errors.laborPerHour}
          suffix="PLN/h"
          placeholder="np. 80"
          required
        />

        <NumberField
          id="hardwareMarkup"
          label="Narzut na okucia"
          value={pricing.hardwareMarkup}
          onChange={setField('hardwareMarkup')}
          error={errors.hardwareMarkup}
          suffix="%"
          placeholder="np. 15"
          required
        />
      </div>
    </div>
  )
}
