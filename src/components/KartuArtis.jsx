import { Link } from 'react-router-dom'
import { coverVersi, gayaWarna } from '../lib/album'

function KartuArtis({ artis }) {
  return (
    <Link
      to={`/album?artis=${encodeURIComponent(artis.nama)}`}
      style={gayaWarna(artis.album)}
      className="flex h-full items-center gap-4 border-b border-garis py-3 pr-3 transition-colors duration-150 hover:bg-(--warna) hover:text-(--teks) active:brightness-90"
    >
      <img
        src={coverVersi(artis.album, 'kecil')}
        alt=""
        width="240"
        height="240"
        loading="lazy"
        className="size-16 shrink-0"
      />
      <span className="min-w-0 flex-1 text-2xl leading-none font-bold font-stretch-75%">
        {artis.nama}
      </span>
      <span className="shrink-0 tabular-nums">{artis.jumlah} album</span>
    </Link>
  )
}

export default KartuArtis
