/**
 * Placeholder dla kroków 3-5, które zaimplementujemy w kolejnych iteracjach.
 * Nawigacja między krokami działa już w pełni.
 */
export default function StepPlaceholder({ title }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-stone-200 py-16 text-center">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-wood-50 text-wood-600">
        <svg
          className="h-7 w-7"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 2 2 7l10 5 10-5-10-5Z" />
          <path d="m2 17 10 5 10-5" />
          <path d="m2 12 10 5 10-5" />
        </svg>
      </div>
      <h3 className="text-lg font-semibold text-stone-700">{title}</h3>
      <p className="mt-1 text-sm text-stone-400">
        Ta sekcja jest w budowie — pojawi się w kolejnej wersji.
      </p>
    </div>
  )
}
