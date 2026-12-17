import { Link } from 'react-router-dom'
import { gayaWarna } from '../../lib/album'
import Cover from '../Cover'
import Piringan from '../Piringan'

function SatuAlbum({ albums, putaran }) {
  const album = albums[putaran % albums.length]

  return (
    <Link
      to={`/album/${album.id}`}
      style={gayaWarna(album)}
      className="adegan-bundar warna-album group flex size-full flex-col justify-between gap-6 p-6 -outline-offset-8 sm:p-8 lg:flex-row lg:items-center lg:justify-start lg:p-12"
    >
      <span className="relative block w-[68%] max-w-80 shrink-0 lg:h-full lg:w-auto lg:max-w-[38%]">
        <span className="absolute inset-[2%] translate-x-[42%]">
          <Piringan album={album} berputar className="piringan-keluar" />
        </span>
        <Cover album={album} utama className="text-xl lg:h-full" />
      </span>
      <span className="min-w-0 lg:ml-[17%] lg:flex-1">
        <span className="block text-lg font-medium sm:text-xl">
          {album.artis}, {album.tahun}
        </span>
        <span className="judul mt-3 line-clamp-4 pb-[0.12em] text-[clamp(2.5rem,5.6vw,6rem)] wrap-break-word underline-offset-8 group-hover:underline">
          {album.judul}
        </span>
      </span>
    </Link>
  )
}

export default SatuAlbum
