import { Link, useOutletContext } from 'react-router-dom'
import Sorotan from '../components/Sorotan'
import LayarAlbum from '../components/LayarAlbum'
import KartuArtis from '../components/KartuArtis'
import { acakTetap, daftarArtis } from '../lib/album'

const KELOMPOK = [
  { asal: 'indonesia', label: 'Artis Indonesia' },
  { asal: 'barat', label: 'Artis Mancanegara' },
]

function Home() {
  const albums = useOutletContext()
  const artis = daftarArtis(albums)
  const bertanda = albums.filter((a) => a.sorotan)

  return (
    <>
      <title>rMusic</title>
      <h1 className="sr-only">rMusic</h1>

      <Sorotan albums={bertanda.length > 0 ? bertanda : albums.slice(0, 8)} />

      <section aria-labelledby="judul-rak" className="halaman pt-16 lg:pt-28">
        <h2 id="judul-rak" className="judul pb-8 text-[clamp(2.75rem,6vw,5.5rem)]">
          Jelajahi {albums.length} album
        </h2>
        <LayarAlbum albums={acakTetap(albums)} />
      </section>

      <div className="halaman space-y-20 py-24 lg:space-y-28 lg:py-36">
        {KELOMPOK.map((kelompok) => {
          const isi = artis.filter((a) => a.asal === kelompok.asal)
          return (
            <section key={kelompok.asal} aria-labelledby={kelompok.asal}>
              <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3 border-b border-terang pb-4">
                <h2 id={kelompok.asal} className="judul text-[clamp(2.25rem,4.5vw,4rem)]">
                  {kelompok.label}
                </h2>
                <Link
                  to={`/album?asal=${kelompok.asal}`}
                  className="py-2 font-medium underline underline-offset-4 hover:decoration-2 active:text-redup"
                >
                  Lihat semua album
                </Link>
              </div>
              <ul className="grid gap-x-8 sm:grid-cols-2 xl:grid-cols-3">
                {isi.map((a) => (
                  <li key={a.nama}>
                    <KartuArtis artis={a} />
                  </li>
                ))}
              </ul>
            </section>
          )
        })}
      </div>
    </>
  )
}

export default Home
