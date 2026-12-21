import { useRef, useState } from 'react'
import { useTerlihat } from '../hooks/useTerlihat'
import TombolIkon from './TombolIkon'
import TombolJeda from './TombolJeda'
import SatuFilm from './layar/SatuFilm'
import DindingAdegan from './layar/DindingAdegan'
import SatuSutradara from './layar/SatuSutradara'
import JajaranPiringan from './layar/JajaranPiringan'
import SatuDekade from './layar/SatuDekade'

const ADEGAN = [
  { nama: 'Film pilihan', Isi: SatuFilm },
  { nama: 'Galeri adegan', Isi: DindingAdegan },
  { nama: 'Sutradara', Isi: SatuSutradara },
  { nama: 'Keping DVD', Isi: JajaranPiringan },
  { nama: 'Dekade', Isi: SatuDekade },
]

// Layar display di Home. Adegannya bergantian, dan setiap putaran memakai film lain.
// Dua tayangan terakhir dipasang bertumpuk: yang baru masuk menutupi yang lama.
function LayarFilm({ films }) {
  const [tayangan, setTayangan] = useState([{ kunci: 0, urutan: 0 }])
  const [jalan, setJalan] = useState(true)

  const layarRef = useRef(null)
  const bergerak = useTerlihat(layarRef) && jalan

  const kini = tayangan.at(-1)
  const aktif = kini.urutan % ADEGAN.length
  const total = ADEGAN.length * films.length

  function pindah(langkah) {
    const urutan = (kini.urutan + langkah + total) % total
    setTayangan([kini, { kunci: kini.kunci + 1, urutan }])
  }

  return (
    <div ref={layarRef} data-jalan={bergerak} className="layar">
      <div className="bingkai-layar">
        <div className="relative h-[34rem] overflow-hidden bg-latar lg:h-[min(72svh,40rem)]">
          {tayangan.map(({ kunci, urutan }) => {
            const { Isi } = ADEGAN[urutan % ADEGAN.length]
            return (
              <div key={kunci} inert={kunci !== kini.kunci} className="absolute inset-0">
                <Isi films={films} putaran={Math.floor(urutan / ADEGAN.length)} />
              </div>
            )
          })}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-x-10 gap-y-3">
        <ul className="grid min-w-full flex-1 grid-cols-5 gap-2 sm:gap-4 lg:min-w-0">
          {ADEGAN.map(({ nama }, i) => (
            <li key={nama}>
              <button
                type="button"
                aria-current={i === aktif}
                onClick={() => pindah(i === aktif ? ADEGAN.length : i - aktif)}
                className="flex min-h-11 w-full flex-col gap-2 pt-3 text-left text-redup hover:text-terang active:text-white aria-[current=true]:font-semibold aria-[current=true]:text-terang"
              >
                <span className="block h-1 w-full bg-garis">
                  {/* Pewaktu: saat garisnya penuh, layar pindah ke adegan berikutnya. */}
                  {i === aktif && (
                    <span
                      key={kini.kunci}
                      onAnimationEnd={() => pindah(1)}
                      style={{ animationPlayState: bergerak ? 'running' : 'paused' }}
                      className="garis-waktu pewaktu-layar block h-full origin-left bg-stabilo"
                    />
                  )}
                </span>
                <span className="max-sm:sr-only">{nama}</span>
              </button>
            </li>
          ))}
        </ul>
        <p className="font-semibold sm:hidden">{ADEGAN[aktif].nama}</p>
        <div className="ml-auto flex gap-2">
          <TombolIkon ikon="mundur" label="Tampilan sebelumnya" onClick={() => pindah(-1)} />
          <TombolIkon ikon="maju" label="Tampilan berikutnya" onClick={() => pindah(1)} />
          <TombolJeda jalan={jalan} onUbah={() => setJalan(!jalan)} label="tampilan otomatis" />
        </div>
      </div>
    </div>
  )
}

export default LayarFilm
