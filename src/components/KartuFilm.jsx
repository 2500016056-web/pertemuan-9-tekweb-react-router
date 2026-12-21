import { Link } from 'react-router-dom'
import Gambar from './Gambar'
import Piringan from './Piringan'

function KartuFilm({ film }) {
  return (
    <Link to={`/film/${film.id}`} className="group block">
      <div className="relative">
        <Piringan
          film={film}
          className="absolute! top-[18%] right-[3%] w-[94%] transition-transform duration-500 ease-rak group-hover:translate-x-[22%] group-focus-visible:translate-x-[22%] pointer-coarse:hidden"
        />
        <Gambar
          film={film}
          className="transition-transform duration-500 ease-rak group-hover:-translate-x-[4%] group-focus-visible:-translate-x-[4%] group-active:brightness-90"
        />
      </div>
      <h2 className="mt-4 text-lg leading-tight font-bold underline-offset-4 group-hover:underline">
        {film.title}
      </h2>
      <p className="mt-1 flex justify-between gap-4 text-redup">
        <span>{film.director}</span>
        <span className="tabular-nums">{film.tahun}</span>
      </p>
    </Link>
  )
}

export default KartuFilm
