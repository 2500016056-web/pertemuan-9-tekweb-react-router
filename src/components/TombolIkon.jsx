const IKON = {
  jeda: 'M3 2h4v12H3zM9 2h4v12H9z',
  jalan: 'M4 2v12l10-6z',
  mundur: 'M10.5 2 4.5 8l6 6 1.5-1.5L7.5 8 12 3.500z',
  maju: 'M5.500 2 4 3.500 8.500 8 4 12.500 5.500 14l6-6z',
}

function TombolIkon({ ikon, label, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="grid size-11 shrink-0 place-items-center rounded-kecil border border-white/50 bg-latar/60 text-white transition-colors hover:bg-white hover:text-latar active:bg-redup"
    >
      <svg viewBox="0 0 16 16" aria-hidden="true" className="size-4 fill-current">
        <path d={IKON[ikon]} />
      </svg>
    </button>
  )
}

export default TombolIkon
