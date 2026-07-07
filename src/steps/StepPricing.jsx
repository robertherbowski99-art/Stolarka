import { useFormData } from '../context/FormContext'
import NumberField from '../components/NumberField'

const PROFILE_ORDER = ['ekonomiczny', 'standard', 'premium']

/**
 * Krok 2 - Cennik stolarza z 3 profilami (Funkcja 1).
 * Każdy profil ma osobny zestaw stawek zapamiętany w localStorage.
 * Przełączenie profilu natychmiast ładuje jego stawki do formularza.
 */
export default function StepPricing({ errors }) {
  const { formData, updatePricingRate, switchProfile, renameActiveProfile } =
    useFormData()
  const { pricing, profiles, activeProfile } = formData

  const setField = (field) => (value) => updatePricingRate(field, value)

  return (
    <div className="space-y-5">
      {/* Przełącznik profili cennika */}
      <div>
        <span className="form-label">Profil cennika</span>
        <div className="grid grid-cols-3 gap-2">
          {PROFILE_ORDER.map((key) => {
            const isActive = key === activeProfile
            return (
              <button
                key={key}
                type="button"
                onClick={() => switchProfile(key)}
                aria-pressed={isActive}
                className={`truncate rounded-xl border px-2 py-2.5 text-[13px] font-semibold leading-tight transition ${
                  isActive
                    ? 'border-neon-line bg-neon-soft text-neon'
                    : 'border-line bg-base2 text-muted hover:border-neon-hover hover:text-ink'
                }`}
              >
                {profiles[key].name}
              </button>
            )
          })}
        </div>

        {/* Edytowalna nazwa aktywnego profilu */}
        <div className="mt-3">
          <label htmlFor="profile-name" className="form-label">
            Nazwa aktywnego profilu
          </label>
          <input
            id="profile-name"
            type="text"
            value={profiles[activeProfile].name}
            onChange={(e) => renameActiveProfile(e.target.value)}
            placeholder="np. Ekonomiczny"
            className="form-input"
          />
        </div>
      </div>

      <p className="rounded-xl border border-neon-line bg-neon-soft px-4 py-3 text-sm text-ink/90">
        Stawki zapisują się osobno dla każdego profilu — przełączanie nie
        wymaga ponownego wpisywania. Aktywny profil zasila wyliczenia w Kroku 4.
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
