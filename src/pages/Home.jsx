import { Link, useOutletContext } from 'react-router-dom'
import KartuSutradara from '../components/KartuSutradara'
import LayarFilm from '../components/LayarFilm'
import Sorotan from '../components/Sorotan'
import { acakTetap, daftarSutradara } from '../lib/film'

const JUDUL_SOROTAN = [
  'Spirited Away',
  'My Neighbor Totoro',
  "Howl's Moving Castle",
  'Princess Mononoke',
  "Kiki's Delivery Service",
  'Ponyo',
]

function Home() {
  const films = useOutletContext()
  const sorotan = films.filter((film) => JUDUL_SOROTAN.includes(film.title))

  return (
    <>
      <title>Katalog Ghibli</title>
      <h1 className="sr-only">Katalog Ghibli</h1>

      <Sorotan films={sorotan.length > 0 ? sorotan : films.slice(0, 6)} />

      <section aria-labelledby="judul-rak" className="halaman pt-16 lg:pt-28">
        <h2 id="judul-rak" className="judul pb-8 text-[clamp(2.75rem,6vw,5.5rem)]">
          Jelajahi {films.length} film
        </h2>
        <LayarFilm films={acakTetap(films)} />
      </section>

      <section
        aria-labelledby="tentang-studio"
        className="halaman grid gap-8 pt-24 lg:grid-cols-12 lg:pt-36"
      >
        <h2 id="tentang-studio" className="judul text-[clamp(2.5rem,5vw,4.75rem)] lg:col-span-6">
          Studio Ghibli, sejak 1985
        </h2>
        <div className="max-w-[60ch] space-y-5 text-lg leading-relaxed text-redup lg:col-span-5 lg:col-start-8">
          <p>
            Studio Ghibli didirikan di Tokyo oleh sutradara Hayao Miyazaki dan Isao Takahata bersama
            produser Toshio Suzuki. Film pertamanya, Castle in the Sky, tayang pada 1986.
          </p>
          <p>
            Pada 2003, Spirited Away memenangkan Oscar untuk film animasi terbaik. Totoro, tokoh dari
            My Neighbor Totoro, menjadi logo studio ini.
          </p>
        </div>
      </section>

      <section aria-labelledby="sutradara" className="halaman py-24 lg:py-36">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3 border-b border-terang pb-4">
          <h2 id="sutradara" className="judul text-[clamp(2.25rem,4.5vw,4rem)]">
            Sutradara
          </h2>
          <Link
            to="/film"
            className="py-2 font-medium underline underline-offset-4 hover:decoration-2 active:text-redup"
          >
            Lihat semua film
          </Link>
        </div>
        <ul className="grid gap-x-8 sm:grid-cols-2 xl:grid-cols-3">
          {daftarSutradara(films).map((s) => (
            <li key={s.nama}>
              <KartuSutradara sutradara={s} />
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}

export default Home
