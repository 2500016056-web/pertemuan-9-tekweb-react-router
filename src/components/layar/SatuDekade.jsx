import { Link } from 'react-router-dom'
import { dekade } from '../../lib/film'
import Gambar from '../Gambar'

function SatuDekade({ films, putaran }) {
  const daftar = [...new Set(films.map(dekade))].sort()
  const pilihan = daftar[(putaran + 2) % daftar.length]
  const semua = films.filter((f) => dekade(f) === pilihan)
  const isi = semua.slice(0, 6).sort((a, b) => a.tahun - b.tahun)

  return (
    <div className="adegan-naik flex size-full flex-col justify-between gap-4 bg-terang p-6 text-latar sm:p-8 lg:p-12">
      <div className="flex flex-wrap items-start justify-between gap-x-6">
        <p className="judul text-[clamp(5rem,21vw,19rem)] leading-[0.78] tracking-[-0.05em] tabular-nums">
          {pilihan}
          <span className="text-[0.4em] tracking-normal">-an</span>
        </p>
        <p className="text-lg font-medium sm:text-xl">{semua.length} film</p>
      </div>
      <ul className="grid grid-cols-3 gap-3 md:grid-cols-6 lg:gap-5">
        {isi.map((film, i) => (
          <li key={film.id} style={{ animationDelay: `${250 + i * 90}ms` }} className="masuk">
            <Link to={`/film/${film.id}`} className="group block">
              <Gambar film={film} jenis="adegan" utama className="aspect-square! text-xs" />
              <span className="mt-2 block truncate text-sm font-medium underline-offset-4 group-hover:underline lg:text-base">
                {film.tahun}, {film.title}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default SatuDekade
