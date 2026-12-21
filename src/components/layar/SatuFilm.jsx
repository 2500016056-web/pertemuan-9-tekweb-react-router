import { Link } from 'react-router-dom'
import { gayaWarna } from '../../lib/film'
import Gambar from '../Gambar'
import Piringan from '../Piringan'

function SatuFilm({ films, putaran }) {
  const film = films[putaran % films.length]

  return (
    <Link
      to={`/film/${film.id}`}
      style={gayaWarna(film)}
      className="adegan-bundar warna-film group flex size-full flex-col justify-between gap-6 p-6 -outline-offset-8 sm:p-8 lg:flex-row lg:items-center lg:justify-start lg:p-12"
    >
      <span className="relative block h-[52%] w-fit shrink-0 lg:h-full">
        <span className="absolute inset-y-[12%] right-0 aspect-square translate-x-[50%]">
          <Piringan film={film} berputar className="piringan-keluar h-full" />
        </span>
        <Gambar film={film} utama className="h-full text-xl" />
      </span>
      <span className="min-w-0 lg:ml-[20%] lg:flex-1">
        <span className="block text-lg font-medium sm:text-xl">
          {film.director}, {film.tahun}
        </span>
        <span className="judul mt-3 line-clamp-4 pb-[0.12em] text-[clamp(2.5rem,5.6vw,6rem)] wrap-break-word underline-offset-8 group-hover:underline">
          {film.title}
        </span>
      </span>
    </Link>
  )
}

export default SatuFilm
