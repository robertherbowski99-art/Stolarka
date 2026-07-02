import { useFormData } from '../context/FormContext'
import SectionCard from '../components/SectionCard'
import NumberField from '../components/NumberField'
import SelectField from '../components/SelectField'
import { COUNTERTOP_TYPES, FRONT_TYPES } from '../utils/calculations'

// Ikony sekcji (spójne z resztą aplikacji — stroke, wood-700).
const IconStroke = ({ children }) => (
  <svg
    className="h-5 w-5"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
)

const icons = {
  lower: (
    <IconStroke>
      <rect x="3" y="10" width="18" height="11" rx="1" />
      <path d="M12 10v11M7 15h.01M17 15h.01" />
    </IconStroke>
  ),
  upper: (
    <IconStroke>
      <rect x="3" y="3" width="18" height="8" rx="1" />
      <path d="M12 3v8M7 7h.01M17 7h.01" />
    </IconStroke>
  ),
  tall: (
    <IconStroke>
      <rect x="6" y="3" width="12" height="18" rx="1" />
      <path d="M6 12h12M14 8h.01M14 16h.01" />
    </IconStroke>
  ),
  countertop: (
    <IconStroke>
      <path d="M3 9h18M3 9l1.5-3h15L21 9M5 9v10M19 9v10M5 19h14" />
    </IconStroke>
  ),
  hardware: (
    <IconStroke>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" />
    </IconStroke>
  ),
}

/**
 * Zestaw pól wymiarów dla jednej sekcji szafek.
 * `sub` to nazwa podsekcji w stanie (np. "lowerCabinets"),
 * `prefix` to prefiks kluczy błędów (np. "lower").
 */
function CabinetFields({ sub, prefix, errors }) {
  const { formData, updateNested } = useFormData()
  const data = formData.furniture[sub]
  const set = (field) => (value) => updateNested('furniture', sub, { [field]: value })

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
      <NumberField
        id={`${prefix}-qty`}
        label="Liczba sztuk"
        value={data.qty}
        onChange={set('qty')}
        error={errors[`${prefix}_qty`]}
        suffix="szt."
        placeholder="np. 4"
      />
      <NumberField
        id={`${prefix}-width`}
        label="Szerokość"
        value={data.width}
        onChange={set('width')}
        error={errors[`${prefix}_width`]}
        suffix="cm"
        placeholder="np. 60"
      />
      <NumberField
        id={`${prefix}-height`}
        label="Wysokość"
        value={data.height}
        onChange={set('height')}
        error={errors[`${prefix}_height`]}
        suffix="cm"
        placeholder="np. 72"
      />
      <NumberField
        id={`${prefix}-depth`}
        label="Głębokość"
        value={data.depth}
        onChange={set('depth')}
        error={errors[`${prefix}_depth`]}
        suffix="cm"
        placeholder="np. 56"
      />
    </div>
  )
}

/**
 * Krok 3 - Konfigurator projektu (meble kuchenne).
 */
export default function StepFurniture({ errors }) {
  const { formData, updateNested } = useFormData()
  const { countertop, hardware } = formData.furniture

  const setCountertop = (field) => (value) =>
    updateNested('furniture', 'countertop', { [field]: value })
  const setHardware = (field) => (value) =>
    updateNested('furniture', 'hardware', { [field]: value })

  return (
    <div className="space-y-5">
      {errors._form && (
        <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {errors._form}
        </p>
      )}

      <p className="rounded-lg bg-wood-50 px-4 py-3 text-sm text-wood-800">
        Podaj wspólne wymiary dla szafek w każdej sekcji. Sekcje bez sztuk
        (0 lub puste) są pomijane w wycenie.
      </p>

      <SectionCard
        icon={icons.lower}
        title="Szafki dolne"
        subtitle="Wspólne wymiary dla wszystkich szafek dolnych"
      >
        <CabinetFields sub="lowerCabinets" prefix="lower" errors={errors} />
      </SectionCard>

      <SectionCard
        icon={icons.upper}
        title="Szafki górne"
        subtitle="Wspólne wymiary dla wszystkich szafek górnych"
      >
        <CabinetFields sub="upperCabinets" prefix="upper" errors={errors} />
      </SectionCard>

      <SectionCard
        icon={icons.tall}
        title="Szafy wysokie"
        subtitle="Słupki, szafy spiżarniane, na zabudowę AGD"
      >
        <CabinetFields sub="tallCabinets" prefix="tall" errors={errors} />
      </SectionCard>

      <SectionCard
        icon={icons.countertop}
        title="Blat"
        subtitle="Długość i rodzaj materiału"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <NumberField
            id="countertop-length"
            label="Długość blatu"
            value={countertop.length}
            onChange={setCountertop('length')}
            error={errors.countertop_length}
            suffix="mb"
            placeholder="np. 3,5"
          />
          <SelectField
            id="countertop-type"
            label="Typ blatu"
            value={countertop.type}
            onChange={setCountertop('type')}
            options={COUNTERTOP_TYPES}
          />
        </div>
      </SectionCard>

      <SectionCard
        icon={icons.hardware}
        title="Okucia i fronty"
        subtitle="Rodzaj frontów oraz liczba zawiasów"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <SelectField
            id="front-type"
            label="Typ frontu"
            value={hardware.frontType}
            onChange={setHardware('frontType')}
            options={FRONT_TYPES}
          />
          <NumberField
            id="hinge-count"
            label="Ilość zawiasów"
            value={hardware.hingeCount}
            onChange={setHardware('hingeCount')}
            error={errors.hardware_hingeCount}
            suffix="szt."
            placeholder="np. 16"
          />
        </div>
      </SectionCard>
    </div>
  )
}
