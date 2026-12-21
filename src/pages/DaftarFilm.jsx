import { useState } from 'react'
import { useLocation, useOutletContext, useSearchParams } from 'react-router-dom'
import KartuFilm from '../components/KartuFilm'
import PencarianFilm from '../components/PencarianFilm'
import { dekade } from '../lib/film'

function DaftarFilm() {
  const films = useOutletContext()

  // Pencarian disimpan di URL (?cari=...&dekade=...), jadi tidak hilang saat kembali dari detail.
  const [params, setParams] = useSearchParams()
  const cariDiUrl = params.get('cari') ?? ''
  const pilihanDekade = params.get('dekade') ?? ''
  const sutradara = params.get('sutradara') ?? ''

  // Teks yang diketik punya state sendiri. React Router memperbarui URL sedikit terlambat,
  // jadi kalau input langsung memakai nilai dari URL, huruf bisa hilang saat mengetik cepat.
  const [cari, setCari] = useState(cariDiUrl)

  // Kalau URL berubah bukan karena ketikan (misalnya menu Film diklik lagi), ikuti URL-nya.
  const { state } = useLocation()
  const [urlTerakhir, setUrlTerakhir] = useState(cariDiUrl)
  if (cariDiUrl !== urlTerakhir) {
    setUrlTerakhir(cariDiUrl)
    if (!state?.dariKetikan) setCari(cariDiUrl)
  }

  function terapkan(cariBaru, dekadeBaru, sutradaraBaru = sutradara) {
    const baru = {}
    if (cariBaru) baru.cari = cariBaru
    if (dekadeBaru) baru.dekade = dekadeBaru
    if (sutradaraBaru) baru.sutradara = sutradaraBaru
    setCari(cariBaru)
    setParams(baru, {
      replace: true,
      preventScrollReset: true,
      state: { dariKetikan: true },
    })
  }

  const kata = cari.trim().toLowerCase()
  const hasil = films.filter(
    (f) =>
      (!sutradara || f.director === sutradara) &&
      (!pilihanDekade || String(dekade(f)) === pilihanDekade) &&
      `${f.title} ${f.director} ${f.tahun}`.toLowerCase().includes(kata),
  )

  return (
    <div className="halaman pb-24">
      <title>Daftar Film | Katalog Ghibli</title>

      <div className="grid items-end gap-8 py-10 lg:grid-cols-12 lg:py-14">
        <h1 className="judul text-[clamp(3.25rem,8vw,7.5rem)] wrap-break-word lg:col-span-5">
          {sutradara || 'Film'}
        </h1>
        <PencarianFilm
          cari={cari}
          pilihanDekade={pilihanDekade}
          daftarDekade={[...new Set(films.map(dekade))].sort()}
          onCari={(nilai) => terapkan(nilai, pilihanDekade)}
          onDekade={(nilai) => terapkan(cari, nilai)}
        />
      </div>

      <div className="flex min-h-14 items-center justify-between gap-4 border-t border-garis text-redup">
        <p role="status">
          {hasil.length} dari {films.length} film
        </p>
        {sutradara && (
          <button
            type="button"
            onClick={() => terapkan('', '', '')}
            className="h-11 font-medium text-terang underline underline-offset-4 hover:decoration-2 active:text-redup"
          >
            Lihat semua sutradara
          </button>
        )}
      </div>

      {hasil.length > 0 ? (
        <ul className="grid grid-cols-2 gap-x-5 gap-y-10 pt-4 md:grid-cols-3 md:gap-x-12 md:gap-y-16 xl:grid-cols-4">
          {hasil.map((film) => (
            <li key={film.id}>
              <KartuFilm film={film} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="py-16">
          <h2 className="judul text-4xl wrap-anywhere">
            {cari ? `Tidak ada hasil untuk "${cari}"` : 'Film tidak ditemukan'}
          </h2>
          <p className="mt-3 text-lg text-redup">
            Gunakan kata kunci yang lebih singkat atau tampilkan semua film.
          </p>
          <button
            type="button"
            onClick={() => terapkan('', '', '')}
            className="tombol-utama mt-8"
          >
            Tampilkan semua film
          </button>
        </div>
      )}
    </div>
  )
}

export default DaftarFilm
