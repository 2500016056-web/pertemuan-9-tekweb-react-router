import { Link } from 'react-router-dom'
import { gayaWarna } from '../lib/film'
import { gambarPoster } from '../lib/ghibli'

function KartuSutradara({ sutradara }) {
  const film = sutradara.films[0]

  return (
    <Link
      to={`/film?sutradara=${encodeURIComponent(sutradara.nama)}`}
      style={gayaWarna(film)}
      className="flex h-full items-center gap-4 border-b border-garis py-3 pr-3 transition-colors duration-150 hover:bg-(--warna) hover:text-(--teks) active:brightness-90"
    >
      <img
        src={gambarPoster(film, 'w154')}
        alt=""
        width="154"
        height="231"
        loading="lazy"
        className="size-16 shrink-0 object-cover"
      />
      <span className="min-w-0 flex-1 text-2xl leading-none font-bold font-stretch-75%">
        {sutradara.nama}
      </span>
      <span className="shrink-0 tabular-nums">{sutradara.films.length} film</span>
    </Link>
  )
}

export default KartuSutradara
