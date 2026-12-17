import { Link } from 'react-router-dom'
import { gayaWarna } from '../../lib/album'
import Cover from '../Cover'

function SatuArtis({ albums, putaran }) {
  const nama = [...new Set(albums.map((a) => a.artis))]
  const artis = nama[(putaran + 3) % nama.length]
  const isi = albums.filter((a) => a.artis === artis).sort((a, b) => a.tahun - b.tahun)

  const ukuran = artis.length > 13 ? 'text-[clamp(3rem,7.2vw,7.5rem)]' : 'text-[clamp(3.25rem,10vw,10rem)]'

  return (
    <div
      style={gayaWarna(isi[0])}
      className="adegan-samping warna-album flex size-full flex-col justify-between gap-6 p-6 sm:p-8 lg:p-12"
    >
      <Link
        to={`/album?artis=${encodeURIComponent(artis)}`}
        className={`judul self-start pb-[0.08em] wrap-break-word underline-offset-8 hover:underline ${ukuran}`}
      >
        {artis}
      </Link>
      <ul className="grid grid-cols-3 gap-3 sm:gap-6 lg:ml-auto lg:w-[min(78%,calc((72svh-19rem)*3))]">
        {isi.map((album, i) => (
          <li key={album.id} style={{ animationDelay: `${300 + i * 140}ms` }} className="masuk">
            <Link to={`/album/${album.id}`} className="group block">
              <Cover album={album} utama ukuran="(min-width: 64rem) 22vw, 28vw" className="text-sm" />
              <span className="mt-3 block truncate font-semibold underline-offset-4 group-hover:underline">
                {album.judul}
              </span>
              <span className="block tabular-nums">{album.tahun}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default SatuArtis
