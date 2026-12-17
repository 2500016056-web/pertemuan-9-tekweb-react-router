import { Link } from 'react-router-dom'
import { potong } from '../../lib/album'
import Cover from '../Cover'

const ISI = 24

// Petaknya menutup adegan sebelumnya satu per satu, jadi latarnya sengaja tembus.
function DindingCover({ albums, putaran }) {
  return (
    <div className="flex size-full items-center overflow-hidden">
      <ul className="grid w-full shrink-0 grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {potong(albums, putaran * ISI + 5, ISI).map((album, i) => (
          <li
            key={album.id}
            style={{ animationDelay: `${((i * 7) % ISI) * 45}ms` }}
            className="petak max-md:nth-[n+19]:hidden md:max-lg:nth-[n+17]:hidden"
          >
            <Link
              to={`/album/${album.id}`}
              className="block -outline-offset-4 transition-[filter] hover:brightness-125 active:brightness-75"
            >
              <Cover album={album} utama ukuran="(min-width: 64rem) 17vw, 33vw" className="text-sm" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default DindingCover
