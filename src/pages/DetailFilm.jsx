import { useRef, useState } from 'react'
import { Link, useOutletContext, useParams } from 'react-router-dom'
import Gambar from '../components/Gambar'
import LatarAdegan from '../components/LatarAdegan'
import Piringan from '../components/Piringan'
import TombolJeda from '../components/TombolJeda'
import TombolKembali from '../components/TombolKembali'
import { useTerlihat } from '../hooks/useTerlihat'
import { gayaWarna } from '../lib/film'
import NotFound from './NotFound'

function DetailFilm() {
  const { id } = useParams()
  const films = useOutletContext()
  const posisi = films.findIndex((f) => f.id === id)

  if (posisi === -1) return <NotFound />

  return <IsiDetail film={films[posisi]} sebelum={films[posisi - 1]} sesudah={films[posisi + 1]} />
}

function IsiDetail({ film, sebelum, sesudah }) {
  const [latarJalan, setLatarJalan] = useState(true)
  const kepalaRef = useRef(null)
  const kepalaTerlihat = useTerlihat(kepalaRef)

  const data = [
    ['Judul Jepang', <span lang="ja">{film.original_title}</span>],
    ['Dibaca', <span lang="ja-Latn">{film.original_title_romanised}</span>],
    ['Sutradara', film.director],
    ['Produser', film.producer],
    ['Tahun rilis', film.tahun],
    ['Durasi', `${film.running_time} menit`],
    ['Skor Rotten Tomatoes', `${film.rt_score} dari 100`],
  ]

  return (
    <article className="flex flex-1 flex-col">
      <title>{`${film.title} | Katalog Ghibli`}</title>

      <div ref={kepalaRef} className="relative overflow-x-clip text-white">
        <LatarAdegan key={film.id} film={film} jalan={latarJalan && kepalaTerlihat} />

        <div className="halaman relative pb-12 lg:pb-16">
          <div className="flex items-center justify-between py-4">
            <TombolKembali />
            <TombolJeda
              jalan={latarJalan}
              onUbah={() => setLatarJalan(!latarJalan)}
              label="latar"
            />
          </div>

          <div key={film.id} className="grid items-end gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="relative w-[56%] max-w-88 lg:col-span-5 lg:w-[70%]">
              <div className="absolute top-[18%] right-0 w-[94%] translate-x-[50%]">
                <Piringan film={film} berputar className="piringan-keluar piringan-pelan" />
              </div>
              <Gambar film={film} utama className="text-2xl" />
            </div>

            <div className="lg:col-span-7">
              <h1 className="judul text-[clamp(3rem,7vw,7rem)] wrap-break-word">{film.title}</h1>
              <p className="mt-5 text-2xl font-medium">
                {film.director}, {film.tahun}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="halaman grid gap-12 py-14 lg:grid-cols-12 lg:py-20">
        <section aria-labelledby="sinopsis" className="lg:col-span-6">
          <h2 id="sinopsis" className="border-b border-terang pb-3 text-lg font-bold">
            Sinopsis
          </h2>
          <p lang="en" className="mt-5 max-w-[60ch] text-lg leading-relaxed text-redup">
            {film.description}
          </p>
        </section>

        <section aria-labelledby="data-film" className="lg:col-span-5 lg:col-start-8">
          <h2 id="data-film" className="border-b border-terang pb-3 text-lg font-bold">
            Data film
          </h2>
          <dl className="text-redup">
            {data.map(([label, nilai]) => (
              <div key={label} className="flex justify-between gap-4 border-b border-garis py-3">
                <dt>{label}</dt>
                <dd className="text-right text-terang">{nilai}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      <nav aria-label="Film lainnya" className="mt-auto grid sm:grid-cols-2">
        {sebelum ? <FilmSebelah film={sebelum} arah="Film sebelumnya" /> : <span />}
        {sesudah && <FilmSebelah film={sesudah} arah="Film berikutnya" kanan />}
      </nav>
    </article>
  )
}

function FilmSebelah({ film, arah, kanan = false }) {
  return (
    <Link
      to={`/film/${film.id}`}
      style={gayaWarna(film)}
      className={`warna-film group block px-[clamp(1rem,3vw,3rem)] py-8 -outline-offset-8 active:brightness-90 ${kanan ? 'sm:text-right' : ''}`}
    >
      <span className="font-medium">{arah}</span>
      <span className="judul mt-2 block text-3xl underline-offset-4 group-hover:underline lg:text-4xl">
        {film.title}
      </span>
      <span className="mt-2 block">{film.director}</span>
    </Link>
  )
}

export default DetailFilm
