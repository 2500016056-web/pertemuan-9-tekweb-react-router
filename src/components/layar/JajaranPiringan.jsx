import { Link } from 'react-router-dom'
import { gayaWarna, potong } from '../../lib/film'
import Piringan from '../Piringan'

const ISI = 4

// Empat kolom warna, masing-masing dengan satu keping yang menggelinding masuk.
function JajaranPiringan({ films, putaran }) {
  const mulai = Math.floor(films.length / 2) + putaran * ISI

  return (
    <ul className="grid size-full grid-cols-2 grid-rows-2 lg:grid-cols-4 lg:grid-rows-1">
      {potong(films, mulai, ISI).map((film, i) => (
        <li key={film.id} style={{ animationDelay: `${i * 110}ms` }} className="kolom min-h-0">
          <Link
            to={`/film/${film.id}`}
            style={gayaWarna(film)}
            className="warna-film group relative flex size-full flex-col justify-end overflow-hidden p-4 -outline-offset-8 lg:p-7"
          >
            <span className="absolute top-[-12%] left-[22%] w-full lg:top-[6%] lg:left-[18%] lg:w-[150%]">
              <span
                style={{ animationDelay: `${250 + i * 110}ms` }}
                className="gelinding block transition-transform duration-500 group-hover:-translate-x-[6%]"
              >
                <Piringan film={film} berputar />
              </span>
            </span>
            <span className="warna-film relative -m-4 block p-4 lg:-m-7 lg:p-7">
              <span className="block truncate">{film.director}</span>
              <span className="judul mt-1 line-clamp-2 min-h-[2em] pb-[0.1em] text-2xl lg:text-4xl">
                {film.title}
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}

export default JajaranPiringan
