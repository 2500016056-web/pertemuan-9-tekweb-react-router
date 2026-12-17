import { Link } from 'react-router-dom'
import Cover from './Cover'
import Piringan from './Piringan'

function KartuAlbum({ album }) {
  return (
    <Link to={`/album/${album.id}`} className="group block">
      <div className="relative">
        <Piringan
          album={album}
          className="absolute inset-[3%] pointer-coarse:hidden transition-transform duration-500 ease-rak group-hover:translate-x-[22%] group-focus-visible:translate-x-[22%]"
        />
        <Cover
          album={album}
          ukuran="(min-width: 80rem) 22vw, (min-width: 48rem) 30vw, 45vw"
          className="transition-transform duration-500 ease-rak group-hover:-translate-x-[4%] group-focus-visible:-translate-x-[4%] group-active:brightness-90"
        />
      </div>
      <h2 className="mt-4 text-lg leading-tight font-bold underline-offset-4 group-hover:underline">
        {album.judul}
      </h2>
      <p className="mt-1 flex justify-between gap-4 text-redup">
        <span>{album.artis}</span>
        <span className="tabular-nums">{album.tahun}</span>
      </p>
    </Link>
  )
}

export default KartuAlbum
