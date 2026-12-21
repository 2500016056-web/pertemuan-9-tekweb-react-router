function PencarianFilm({ cari, pilihanDekade, daftarDekade, onCari, onDekade }) {
  const filter = [
    { nilai: '', label: 'Semua' },
    ...daftarDekade.map((d) => ({ nilai: String(d), label: `${String(d).slice(2)}-an` })),
  ]

  return (
    <div className="flex flex-col gap-6 sm:flex-row sm:items-end lg:col-span-7">
      <div className="flex-1">
        <label htmlFor="cari" className="mb-2 block font-bold">
          Cari film
        </label>
        <input
          id="cari"
          type="search"
          value={cari}
          onChange={(e) => onCari(e.target.value)}
          placeholder="Judul, sutradara, atau tahun"
          className="h-12 w-full rounded-kecil border border-[#6b6b72] bg-transparent px-4 text-lg placeholder:text-redup hover:border-redup focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-stabilo"
        />
      </div>
      <div
        role="group"
        aria-label="Filter dekade"
        className="flex h-12 overflow-hidden rounded-kecil border border-[#6b6b72]"
      >
        {filter.map((f) => (
          <button
            key={f.label}
            type="button"
            aria-pressed={pilihanDekade === f.nilai}
            aria-label={f.nilai ? `Tahun ${f.nilai}-an` : 'Semua tahun'}
            onClick={() => onDekade(f.nilai)}
            className="flex-1 px-1 font-medium whitespace-nowrap -outline-offset-4 transition-colors hover:bg-panel active:bg-garis aria-pressed:bg-stabilo aria-pressed:font-bold aria-pressed:text-latar sm:px-3"
          >
            {f.label}
          </button>
        ))}
      </div>
    </div>
  )
}

export default PencarianFilm
