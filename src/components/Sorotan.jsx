import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import VideoLatar from './VideoLatar'
import TombolJeda from './TombolJeda'
import { useTerlihat } from '../hooks/useTerlihat'
import { coverVersi } from '../lib/album'

// Banner di Home yang berganti sendiri. Pewaktunya adalah animasi CSS pada garis
// di bawah cover kecil: saat garis penuh, onAnimationEnd memanggil album berikutnya.
function Sorotan({ albums }) {
  const [posisi, setPosisi] = useState(0)
  const [jalan, setJalan] = useState(true)
  const bagianRef = useRef(null)
  const bergerak = useTerlihat(bagianRef) && jalan
  const album = albums[posisi]

  return (
    <section
      ref={bagianRef}
      aria-label="Album sorotan"
      className="relative flex h-[min(78svh,46rem)] min-h-[34rem] flex-col justify-end"
    >
      <VideoLatar key={album.id} album={album} jalan={bergerak} />

      <div className="halaman relative flex flex-col gap-8 pb-8 text-white lg:pb-10">
        <div key={album.id} className="masuk">
          <p className="text-xl font-medium">
            {album.artis}, {album.tahun}
          </p>
          <h2 className="judul mt-3 max-w-[14ch] text-[clamp(3rem,9vw,8.5rem)] wrap-break-word">
            {album.judul}
          </h2>
        </div>

        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-6">
          <Link to={`/album/${album.id}`} className="tombol-utama">
            Buka album
          </Link>

          <div className="flex items-end gap-2 sm:gap-3">
            {albums.map((a, i) => (
              <button
                key={a.id}
                type="button"
                aria-label={`Tampilkan ${a.judul}, ${a.artis}`}
                aria-current={i === posisi}
                onClick={() => setPosisi(i)}
                className={`relative overflow-hidden transition-[width,opacity] duration-500 ease-rak hover:opacity-100 ${
                  i === posisi ? 'w-11 sm:w-20' : 'hidden w-12 opacity-65 sm:block'
                }`}
              >
                <img src={coverVersi(a, 'kecil')} alt="" width="240" height="240" className="aspect-square w-full" />
                {i === posisi && (
                  <span
                    onAnimationEnd={() => setPosisi((posisi + 1) % albums.length)}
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
