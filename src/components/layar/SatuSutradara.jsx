import { Link } from 'react-router-dom'
import { daftarSutradara, gayaWarna, potong } from '../../lib/film'
import Gambar from '../Gambar'

function SatuSutradara({ films, putaran }) {
  const daftar = daftarSutradara(films).filter((s) => s.films.length > 1)
  const sutradara = daftar[putaran % daftar.length]
  const isi = potong(sutradara.films, putaran, Math.min(3, sutradara.films.length))

  return (
    <div
      style={gayaWarna(isi[0])}
      className="adegan-samping warna-film flex size-full flex-col justify-between gap-6 p-6 sm:p-8 lg:p-12"
    >
      <Link
        to={`/film?sutradara=${encodeURIComponent(sutradara.nama)}`}
        className="judul self-start pb-[0.08em] text-[clamp(3rem,7.2vw,7.5rem)] wrap-break-word underline-offset-8 hover:underline"
      >
        {sutradara.nama}
      </Link>
      <ul className="grid grid-cols-3 gap-3 sm:gap-6">
        {isi.map((film, i) => (
          <li key={film.id} style={{ animationDelay: `${300 + i * 140}ms` }} className="masuk">
            <Link to={`/film/${film.id}`} className="group block">
              <Gambar film={film} jenis="adegan" utama className="text-sm" />
              <span className="mt-3 block truncate font-semibold underline-offset-4 group-hover:underline">
                {film.title}
              </span>
              <span className="block tabular-nums">{film.tahun}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default SatuSutradara
