import { useFormData } from '../context/FormContext'
import SectionCard from '../components/SectionCard'
import NumberField from '../components/NumberField'
import SelectField from '../components/SelectField'
import { COUNTERTOP_TYPES, FRONT_TYPES } from '../utils/calculations'

// Ikony sekcji jako emoji (spójne z dark/neon design systemem).
const icons = {
  lower: '🗄️',
  upper: '🔲',
  tall: '🚪',
  countertop: '🪨',
  hardware: '🔩',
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
        <p className="rounded-xl border border-danger/40 bg-danger/10 px-4 py-3 text-sm text-danger">
          {errors._form}
        </p>
      )}

      <p className="rounded-xl border border-neon-line bg-neon-soft px-4 py-3 text-sm text-ink/90">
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
