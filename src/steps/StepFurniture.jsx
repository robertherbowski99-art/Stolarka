import { useFormData, MAX_CUSTOM_ITEMS } from '../context/FormContext'
import SectionCard from '../components/SectionCard'
import NumberField from '../components/NumberField'
import SelectField from '../components/SelectField'
import { COUNTERTOP_TYPES, FRONT_TYPES, formatPLN, num } from '../utils/calculations'

// Ikony sekcji jako emoji (spójne z dark/neon design systemem).
const icons = {
  lower: '🗄️',
  upper: '🔲',
  tall: '🚪',
  countertop: '🪨',
  hardware: '🔩',
}

/**
 * Zestaw pól wymiarów dla jednej sekcji szafek w obrębie danego zestawu.
 */
function CabinetFields({ setId, sub, prefix, data, errors }) {
  const { updateSetSubsection } = useFormData()
  const set = (field) => (value) => updateSetSubsection(setId, sub, { [field]: value })
  const err = (field) => errors[`${prefix}_${field}`]

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
      <NumberField
        id={`${prefix}-qty`}
        label="Liczba sztuk"
        value={data.qty}
        onChange={set('qty')}
        error={err('qty')}
        suffix="szt."
        placeholder="np. 4"
      />
      <NumberField
        id={`${prefix}-width`}
        label="Szerokość"
        value={data.width}
        onChange={set('width')}
        error={err('width')}
        suffix="cm"
        placeholder="np. 60"
      />
      <NumberField
        id={`${prefix}-height`}
        label="Wysokość"
        value={data.height}
        onChange={set('height')}
        error={err('height')}
        suffix="cm"
        placeholder="np. 72"
      />
      <NumberField
        id={`${prefix}-depth`}
        label="Głębokość"
        value={data.depth}
        onChange={set('depth')}
        error={err('depth')}
        suffix="cm"
        placeholder="np. 56"
      />
    </div>
  )
}

/**
 * Sekcja własnych pozycji kosztowych dla danego zestawu (Funkcja 2).
 */
function CustomItems({ setId, items, errors }) {
  const { addCustomItem, updateCustomItem, removeCustomItem } = useFormData()
  const atLimit = items.length >= MAX_CUSTOM_ITEMS

  return (
    <SectionCard
      icon="➕"
      title="Własne pozycje kosztowe"
      subtitle="Dodatkowe koszty, np. cokół, oświetlenie LED, transport"
    >
      {items.length > 0 && (
        <ul className="mb-3 space-y-3">
          {items.map((it) => {
            const nameErr = errors[`custom_${it.id}_name`]
            const amountErr = errors[`custom_${it.id}_amount`]
            return (
              <li key={it.id} className="flex items-start gap-2">
                <div className="flex-1">
                  <input
                    type="text"
                    value={it.name}
                    onChange={(e) =>
                      updateCustomItem(setId, it.id, { name: e.target.value })
                    }
                    placeholder="Nazwa pozycji (np. Cokół aluminiowy)"
                    aria-label="Nazwa pozycji"
                    className={`form-input ${nameErr ? 'form-input-error' : ''}`}
                  />
                  {nameErr && <p className="form-error">{nameErr}</p>}
                </div>
                <div className="w-28 shrink-0 sm:w-36">
                  <div className="relative">
                    <input
                      type="text"
                      inputMode="decimal"
                      value={it.amount}
                      onChange={(e) =>
                        updateCustomItem(setId, it.id, { amount: e.target.value })
                      }
                      placeholder="0"
                      aria-label="Kwota"
                      className={`form-input pr-12 ${amountErr ? 'form-input-error' : ''}`}
                    />
                    <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3.5 text-sm font-medium text-muted">
                      PLN
                    </span>
                  </div>
                  {amountErr && <p className="form-error">{amountErr}</p>}
                </div>
                <button
                  type="button"
                  onClick={() => removeCustomItem(setId, it.id)}
                  aria-label="Usuń pozycję"
                  className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-line text-muted transition hover:border-danger/50 hover:text-danger"
                >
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
                    <path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                  </svg>
                </button>
              </li>
            )
          })}
        </ul>
      )}

      <button
        type="button"
        onClick={() => addCustomItem(setId)}
        disabled={atLimit}
        className="inline-flex items-center gap-2 rounded-lg border border-line bg-transparent px-3.5 py-2 text-sm font-semibold text-ink transition hover:border-neon-line disabled:cursor-not-allowed disabled:opacity-40"
      >
        <span aria-hidden="true">+</span> Dodaj własną pozycję
      </button>
      {atLimit && (
        <span className="ml-2 text-xs text-muted">
          Osiągnięto limit {MAX_CUSTOM_ITEMS} pozycji.
        </span>
      )}
    </SectionCard>
  )
}

/**
 * Pojedynczy zestaw mebli (Funkcja 3): nazwa + pełny konfigurator + pozycje.
 */
function SetBlock({ set, index, canRemove, errors }) {
  const { updateSetSubsection, renameSet, removeSet } = useFormData()
  const p = set.id

  // Podsumowanie własnych pozycji zestawu (informacyjnie).
  const customTotal = set.customItems.reduce((s, it) => s + num(it.amount), 0)

  return (
    <div className="rounded-2xl border border-line bg-base2/50 p-4">
      {/* Nagłówek zestawu: nazwa + usuń */}
      <div className="mb-4 flex items-center gap-2">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-neon-line bg-neon-soft text-xs font-bold text-neon">
          {index + 1}
        </span>
        <input
          type="text"
          value={set.name}
          onChange={(e) => renameSet(set.id, e.target.value)}
          placeholder="Nazwa zestawu (np. Kuchnia)"
          aria-label="Nazwa zestawu"
          className="min-w-0 flex-1 rounded-lg border border-line bg-field px-3 py-2 text-base font-bold text-ink outline-none transition-colors placeholder:text-muted2 focus:border-neon"
        />
        {canRemove && (
          <button
            type="button"
            onClick={() => removeSet(set.id)}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-line px-3 py-2 text-xs font-semibold text-muted transition hover:border-danger/50 hover:text-danger"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
            </svg>
            <span className="hidden sm:inline">Usuń zestaw</span>
          </button>
        )}
      </div>

      <div className="space-y-4">
        <SectionCard
          icon={icons.lower}
          title="Szafki dolne"
          subtitle="Wspólne wymiary dla wszystkich szafek dolnych"
        >
          <CabinetFields
            setId={p}
            sub="lowerCabinets"
            prefix={`${p}_lower`}
            data={set.lowerCabinets}
            errors={errors}
          />
        </SectionCard>

        <SectionCard
          icon={icons.upper}
          title="Szafki górne"
          subtitle="Wspólne wymiary dla wszystkich szafek górnych"
        >
          <CabinetFields
            setId={p}
            sub="upperCabinets"
            prefix={`${p}_upper`}
            data={set.upperCabinets}
            errors={errors}
          />
        </SectionCard>

        <SectionCard
          icon={icons.tall}
          title="Szafy wysokie"
          subtitle="Słupki, szafy spiżarniane, na zabudowę AGD"
        >
          <CabinetFields
            setId={p}
            sub="tallCabinets"
            prefix={`${p}_tall`}
            data={set.tallCabinets}
            errors={errors}
          />
        </SectionCard>

        <SectionCard icon={icons.countertop} title="Blat" subtitle="Długość i rodzaj materiału">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <NumberField
              id={`${p}-countertop-length`}
              label="Długość blatu"
              value={set.countertop.length}
              onChange={(v) => updateSetSubsection(p, 'countertop', { length: v })}
              error={errors[`${p}_countertop_length`]}
              suffix="mb"
              placeholder="np. 3,5"
            />
            <SelectField
              id={`${p}-countertop-type`}
              label="Typ blatu"
              value={set.countertop.type}
              onChange={(v) => updateSetSubsection(p, 'countertop', { type: v })}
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
              id={`${p}-front-type`}
              label="Typ frontu"
              value={set.hardware.frontType}
              onChange={(v) => updateSetSubsection(p, 'hardware', { frontType: v })}
              options={FRONT_TYPES}
            />
            <NumberField
              id={`${p}-hinge-count`}
              label="Ilość zawiasów"
              value={set.hardware.hingeCount}
              onChange={(v) => updateSetSubsection(p, 'hardware', { hingeCount: v })}
              error={errors[`${p}_hardware_hingeCount`]}
              suffix="szt."
              placeholder="np. 16"
            />
          </div>
        </SectionCard>

        <CustomItems setId={p} items={set.customItems} errors={scopedErrors(errors, p)} />
      </div>

      {customTotal > 0 && (
        <p className="mt-3 text-right text-xs text-muted">
          Suma własnych pozycji w zestawie:{' '}
          <span className="font-semibold text-ink">{formatPLN(customTotal)}</span>
        </p>
      )}
    </div>
  )
}

// Zawęża płaski obiekt błędów do kluczy danego zestawu (usuwa prefiks),
// aby CustomItems mógł operować na krótszych kluczach custom_<id>_*.
function scopedErrors(errors, setId) {
  const out = {}
  const prefix = `${setId}_`
  for (const [k, v] of Object.entries(errors)) {
    if (k.startsWith(prefix)) out[k.slice(prefix.length)] = v
  }
  return out
}

/**
 * Krok 3 - Konfigurator projektu z wieloma zestawami mebli.
 */
export default function StepFurniture({ errors }) {
  const { formData, addSet } = useFormData()
  const { sets } = formData

  return (
    <div className="space-y-5">
      {errors._form && (
        <p className="rounded-xl border border-danger/40 bg-danger/10 px-4 py-3 text-sm text-danger">
          {errors._form}
        </p>
      )}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted">
          Dodaj jeden lub więcej zestawów (pomieszczeń). Każdy wyceniany jest
          osobno, a wynik sumuje się w Kroku 4.
        </p>
        <button
          type="button"
          onClick={addSet}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-neon-line bg-neon-soft px-4 py-2.5 text-sm font-bold text-neon transition hover:opacity-90"
        >
          <span aria-hidden="true">+</span> Dodaj kolejny zestaw mebli
        </button>
      </div>

      {sets.map((set, index) => (
        <SetBlock
          key={set.id}
          set={set}
          index={index}
          canRemove={sets.length > 1}
          errors={errors}
        />
      ))}
    </div>
  )
}
