import { Link } from 'react-router-dom'
import { potong } from '../../lib/film'
import Gambar from '../Gambar'

const ISI = 20

// Petaknya menutup adegan sebelumnya satu per satu, jadi latarnya sengaja tembus.
function DindingAdegan({ films, putaran }) {
  return (
    <div className="flex size-full items-center overflow-hidden">
      <ul className="grid w-full shrink-0 grid-cols-3 md:grid-cols-4 xl:grid-cols-5">
        {potong(films, putaran * ISI + 5, ISI).map((film, i) => (
          <li
            key={film.id}
            style={{ animationDelay: `${((i * 7) % ISI) * 45}ms` }}
            className="petak max-md:nth-[n+19]:hidden"
          >
            <Link
              to={`/film/${film.id}`}
              className="block -outline-offset-4 transition-[filter] hover:brightness-125 active:brightness-75"
            >
              <Gambar
                film={film}
                jenis="adegan"
                utama
                className="max-xl:aspect-square! text-sm xl:aspect-3/2!"
              />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default DindingAdegan
