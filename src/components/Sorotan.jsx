import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useTerlihat } from '../hooks/useTerlihat'
import { gambarAdegan } from '../lib/ghibli'
import LatarAdegan from './LatarAdegan'
import TombolJeda from './TombolJeda'

// Banner di Home yang berganti sendiri. Pewaktunya adalah animasi CSS pada garis
// di bawah gambar kecil: saat garis penuh, onAnimationEnd memanggil film berikutnya.
function Sorotan({ films }) {
  const [posisi, setPosisi] = useState(0)
  const [jalan, setJalan] = useState(true)
  const bagianRef = useRef(null)
  const bergerak = useTerlihat(bagianRef) && jalan
  const film = films[posisi]

  return (
    <section
      ref={bagianRef}
      aria-label="Film sorotan"
      className="relative flex h-[min(78svh,46rem)] min-h-[34rem] flex-col justify-end"
    >
      <LatarAdegan key={film.id} film={film} jalan={bergerak} />

      <div className="halaman relative flex flex-col gap-8 pb-8 text-white lg:pb-10">
        <div key={film.id} className="masuk">
          <p className="text-xl font-medium">
            {film.director}, {film.tahun}
          </p>
          <h2 className="judul mt-3 max-w-[14ch] text-[clamp(3rem,9vw,8.5rem)] wrap-break-word">
            {film.title}
          </h2>
        </div>

        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-6">
          <Link to={`/film/${film.id}`} className="tombol-utama">
            Buka film
          </Link>

          <div className="flex items-end gap-2 sm:gap-3">
            {films.map((f, i) => (
              <button
                key={f.id}
                type="button"
                aria-label={`Tampilkan ${f.title}`}
                aria-current={i === posisi}
                onClick={() => setPosisi(i)}
                className={`relative overflow-hidden transition-[width,opacity] duration-500 ease-rak hover:opacity-100 ${
                  i === posisi ? 'w-11 sm:w-20' : 'hidden w-12 opacity-65 sm:block'
                }`}
              >
                <img
                  src={gambarAdegan(f, 'w300')}
                  alt=""
                  width="300"
                  height="169"
                  className="aspect-square w-full object-cover"
                />
                {i === posisi && (
                  <span
                    onAnimationEnd={() => setPosisi((posisi + 1) % films.length)}
                    style={{ animationPlayState: bergerak ? 'running' : 'paused' }}
                    className="garis-waktu absolute inset-x-0 bottom-0 h-1 origin-left bg-stabilo"
                  />
                )}
              </button>
            ))}
            <TombolJeda jalan={jalan} onUbah={() => setJalan(!jalan)} label="sorotan" />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Sorotan
