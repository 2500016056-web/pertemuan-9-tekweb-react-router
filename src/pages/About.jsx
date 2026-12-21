import { useOutletContext } from 'react-router-dom'
import LatarAdegan from '../components/LatarAdegan'
import { pembuat } from '../data/pembuat'
import { daftarSutradara } from '../lib/film'

const KREDIT = [
  ['Dibuat oleh', pembuat.nama],
  ['NIM', pembuat.nim],
  ['Kelas praktikum', pembuat.kelaspraktikum],
  ['Mata kuliah', 'Praktikum Teknologi Web'],
  ['Data film', 'Studio Ghibli API'],
  ['Gambar', 'TMDB'],
]

const TEKNOLOGI = [
  {
    nama: 'React dan Vite',
    isi: 'Antarmuka disusun dari komponen yang dapat digunakan kembali, seperti kartu film, gambar adegan, dan layar display.',
  },
  {
    nama: 'React Router',
    isi: 'Seluruh halaman berada dalam satu layout bersama. Setiap film memiliki alamat dinamis, sedangkan alamat yang tidak dikenal menampilkan halaman 404.',
  },
  {
    nama: 'Tailwind CSS',
    isi: 'Tata letak menyesuaikan ukuran perangkat, dari ponsel hingga monitor lebar.',
  },
  {
    nama: 'Studio Ghibli API',
    isi: 'Judul, sinopsis, sutradara, durasi, dan skor film dimuat langsung saat website dibuka.',
  },
]

function About() {
  const films = useOutletContext()
  const tahun = films.map((f) => f.tahun)
  const filmLatar = films.find((f) => f.title === 'The Wind Rises') ?? films[0]

  return (
    <>
      <title>About | Katalog Ghibli</title>

      <header className="halaman py-10 lg:py-14">
        <h1 className="judul text-[clamp(2.75rem,6vw,5.5rem)]">
          Katalog Ghibli
        </h1>
        <p className="mt-5 max-w-[44ch] text-[clamp(1.125rem,1.6vw,1.5rem)] leading-snug font-medium text-balance">
          Katalog film Studio Ghibli, lengkap dengan sinopsis dan data filmnya. Dibuat untuk praktikum
          Teknologi Web tentang React Router.
        </p>
      </header>

      {/* Disusun seperti kredit di akhir film: peran di kiri, nama di kanan. */}
      <section aria-labelledby="kredit" className="relative py-20 text-white lg:py-32">
        <LatarAdegan film={filmLatar} jalan={false} />
        <div className="halaman relative">
          <h2 id="kredit" className="sr-only">
            Kredit
          </h2>
          <dl className="space-y-4 lg:space-y-5">
            {KREDIT.filter(([, nama]) => nama).map(([peran, nama]) => (
              <div key={peran} className="grid grid-cols-2 items-baseline gap-5 lg:gap-8">
                <dt className="text-right sm:text-lg">{peran}</dt>
                <dd className="judul text-2xl sm:text-3xl lg:text-4xl">
                  {nama}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="tentang" className="halaman grid gap-8 py-20 lg:grid-cols-12 lg:py-32">
        <h2 id="tentang" className="judul text-[clamp(2.5rem,5vw,4.75rem)] lg:col-span-6">
          {films.length} film dari {daftarSutradara(films).length} sutradara, {Math.min(...tahun)}{' '}
          sampai {Math.max(...tahun)}
        </h2>
        <div className="max-w-[60ch] space-y-5 text-lg leading-relaxed text-redup lg:col-span-5 lg:col-start-8">
          <p>
            Film dapat dicari berdasarkan judul, sutradara, atau tahun, lalu disaring menurut dekade
            rilisnya. Setiap halaman film menampilkan sinopsis dan data filmnya.
          </p>
          <p>
            Warna pada tampilan film diambil dari posternya. Latar halaman film menampilkan adegan yang
            bergerak perlahan.
          </p>
        </div>
      </section>

      <section aria-labelledby="teknologi" className="halaman pb-20 lg:pb-32">
        <h2 id="teknologi" className="judul border-b border-terang pb-5 text-[clamp(2.25rem,4.5vw,4rem)]">
          Teknologi yang digunakan
        </h2>
        <dl>
          {TEKNOLOGI.map((item) => (
            <div
              key={item.nama}
              className="grid gap-x-8 gap-y-2 border-b border-garis py-6 lg:grid-cols-12 lg:items-baseline lg:py-8"
            >
              <dt className="judul text-3xl lg:col-span-6 lg:text-4xl">{item.nama}</dt>
              <dd className="max-w-[60ch] text-lg leading-relaxed text-redup lg:col-span-5 lg:col-start-8">
                {item.isi}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  )
}

export default About
