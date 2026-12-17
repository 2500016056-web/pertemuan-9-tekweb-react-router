import { Link } from 'react-router-dom'
import { gayaWarna, potong } from '../../lib/album'
import Piringan from '../Piringan'

const ISI = 4

// Empat kolom warna, masing-masing dengan satu piringan yang menggelinding masuk.
function JajaranPiringan({ albums, putaran }) {
  const mulai = Math.floor(albums.length / 2) + putaran * ISI

  return (
    <ul className="grid size-full grid-cols-2 grid-rows-2 lg:grid-cols-4 lg:grid-rows-1">
      {potong(albums, mulai, ISI).map((album, i) => (
        <li key={album.id} style={{ animationDelay: `${i * 110}ms` }} className="kolom min-h-0">
          <Link
            to={`/album/${album.id}`}
            style={gayaWarna(album)}
            className="warna-album group relative flex size-full flex-col justify-end overflow-hidden p-4 -outline-offset-8 lg:p-7"
          >
            <span className="absolute top-[-12%] left-[22%] w-full lg:top-[6%] lg:left-[18%] lg:w-[150%]">
              <span
                style={{ animationDelay: `${250 + i * 110}ms` }}
                className="gelinding block transition-transform duration-500 group-hover:-translate-x-[6%]"
              >
                <Piringan album={album} berputar />
              </span>
            </span>
            <span className="warna-album relative -m-4 block p-4 lg:-m-7 lg:p-7">
              <span className="block truncate">{album.artis}</span>
              <span className="judul mt-1 line-clamp-2 min-h-[2em] pb-[0.1em] text-2xl lg:text-4xl">
                {album.judul}
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}

export default JajaranPiringan
