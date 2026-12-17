import { Link } from 'react-router-dom'
import Cover from '../Cover'

const ISI = 6

function SatuDekade({ albums, putaran }) {
  const dekade = (album) => Math.floor(album.tahun / 10) * 10
  const daftar = [...new Set(albums.map(dekade))].sort()
  const pilihan = daftar[(putaran + 2) % daftar.length]
  const semua = albums.filter((a) => dekade(a) === pilihan)
  const isi = semua.slice(0, ISI).sort((a, b) => a.tahun - b.tahun)

  return (
    <div className="adegan-naik flex size-full flex-col justify-between gap-4 bg-terang p-6 text-latar sm:p-8 lg:p-12">
      <div className="flex flex-wrap items-start justify-between gap-x-6">
        <p className="judul text-[clamp(5rem,21vw,19rem)] leading-[0.78] tracking-[-0.05em] tabular-nums">
          {pilihan}
          <span className="text-[0.4em] tracking-normal">-an</span>
        </p>
        <p className="text-lg font-medium sm:text-xl">{semua.length} album</p>
      </div>
      <ul className="grid grid-cols-3 gap-3 md:grid-cols-6 lg:gap-5">
        {isi.map((album, i) => (
          <li key={album.id} style={{ animationDelay: `${250 + i * 90}ms` }} className="masuk">
            <Link to={`/album/${album.id}`} className="group block">
              <Cover album={album} utama ukuran="(min-width: 48rem) 15vw, 28vw" className="text-xs" />
              <span className="mt-2 block truncate text-sm font-medium underline-offset-4 group-hover:underline lg:text-base">
                {album.tahun}, {album.artis}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default SatuDekade
