import { useState } from 'react'
import { useLocation, useOutletContext, useSearchParams } from 'react-router-dom'
import KartuAlbum from '../components/KartuAlbum'

const FILTER = [
  { nilai: '', label: 'Semua' },
  { nilai: 'indonesia', label: 'Indonesia' },
  { nilai: 'barat', label: 'Mancanegara' },
]

function DaftarAlbum() {
  const albums = useOutletContext()

  // Pencarian disimpan di URL (?cari=...&asal=...), jadi tidak hilang saat kembali dari detail.
  const [params, setParams] = useSearchParams()
  const cariDiUrl = params.get('cari') ?? ''
  const asal = params.get('asal') ?? ''
  const artis = params.get('artis') ?? ''

  // Teks yang diketik punya state sendiri. React Router memperbarui URL sedikit terlambat,
  // jadi kalau input langsung memakai nilai dari URL, huruf bisa hilang saat mengetik cepat.
  const [cari, setCari] = useState(cariDiUrl)

  // Kalau URL berubah bukan karena ketikan (misalnya menu Koleksi diklik lagi), ikuti URL-nya.
  const { state } = useLocation()
  const [urlTerakhir, setUrlTerakhir] = useState(cariDiUrl)
  if (cariDiUrl !== urlTerakhir) {
    setUrlTerakhir(cariDiUrl)
    if (!state?.dariKetikan) setCari(cariDiUrl)
  }

  const terapkan = (cariBaru, asalBaru) => {
    const baru = {}
    if (cariBaru) baru.cari = cariBaru
    if (asalBaru) baru.asal = asalBaru
    setCari(cariBaru)
    setParams(baru, { replace: true, state: { dariKetikan: true } })
  }

  const kata = cari.trim().toLowerCase()
  const hasil = albums.filter(
    (a) =>
      (!artis || a.artis === artis) &&
      (!asal || a.asal === asal) &&
      `${a.judul} ${a.artis} ${a.tahun}`.toLowerCase().includes(kata),
  )

  return (
    <div className="halaman pb-24">
      <title>Koleksi | rMusic</title>

      <div className="grid items-end gap-8 py-10 lg:grid-cols-12 lg:py-14">
        <h1 className="judul text-[clamp(3.25rem,8vw,7.5rem)] wrap-break-word lg:col-span-5">
          {artis || 'Koleksi'}
        </h1>

        <div className="flex flex-col gap-6 sm:flex-row sm:items-end lg:col-span-7">
          <div className="flex-1">
            <label htmlFor="cari" className="mb-2 block font-bold">
              Cari album
            </label>
            <input
              id="cari"
              type="search"
              value={cari}
              onChange={(e) => terapkan(e.target.value, asal)}
              placeholder="Judul, artis, atau tahun"
              className="h-12 w-full rounded-kecil border border-[#6b6b72] bg-transparent px-4 text-lg placeholder:text-redup hover:border-redup focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-stabilo"
            />
          </div>
          <div
            role="group"
            aria-label="Filter asal artis"
            className="flex h-12 overflow-hidden rounded-kecil border border-[#6b6b72]"
          >
            {FILTER.map((f) => (
              <button
                key={f.label}
                type="button"
                aria-pressed={asal === f.nilai}
                onClick={() => terapkan(cari, f.nilai)}
                className="flex-1 px-2 font-medium -outline-offset-4 transition-colors hover:bg-panel active:bg-garis aria-pressed:bg-stabilo aria-pressed:font-bold aria-pressed:text-latar sm:px-5"
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex min-h-14 items-center justify-between gap-4 border-t border-garis text-redup">
        <p role="status">
          {hasil.length} dari {albums.length} album
        </p>
        {artis && (
          <button
            type="button"
            onClick={() => terapkan('', '')}
            className="h-11 font-medium text-terang underline underline-offset-4 hover:decoration-2 active:text-redup"
          >
            Lihat semua artis
          </button>
        )}
      </div>

      {hasil.length > 0 ? (
        <ul className="grid grid-cols-2 gap-x-5 gap-y-10 pt-4 md:grid-cols-3 md:gap-x-12 md:gap-y-16 xl:grid-cols-4">
          {hasil.map((album) => (
            <li key={album.id} className="pointer-coarse:[contain-intrinsic-size:auto_16rem] pointer-coarse:[content-visibility:auto]">
              <KartuAlbum album={album} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="py-16">
          <h2 className="judul text-4xl wrap-anywhere">
            {cari ? `Tidak ada hasil untuk "${cari}"` : 'Album tidak ditemukan'}
          </h2>
          <p className="mt-3 text-lg text-redup">
            Gunakan kata kunci yang lebih singkat atau tampilkan seluruh koleksi.
          </p>
          <button
            type="button"
            onClick={() => terapkan('', '')}
            className="tombol-utama mt-8"
          >
            Tampilkan semua album
          </button>
        </div>
      )}
    </div>
  )
}

export default DaftarAlbum
