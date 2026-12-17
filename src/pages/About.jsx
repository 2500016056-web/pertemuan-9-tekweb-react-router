import { Link, useOutletContext } from 'react-router-dom'
import Cover from '../components/Cover'
import Piringan from '../components/Piringan'
import { acakTetap, potong } from '../lib/album'

const PEMBUAT = 'M. Rafli Mukhsin'

const TEKNOLOGI = [
  {
    nama: 'React dan Vite',
    isi: 'Antarmuka disusun dari komponen yang dapat digunakan kembali, seperti kartu album, daftar lagu, dan piringan hitam.',
  },
  {
    nama: 'React Router',
    isi: 'Seluruh halaman berada dalam satu layout bersama. Setiap album memiliki alamat dinamis, sedangkan alamat yang tidak dikenal menampilkan halaman 404.',
  },
  {
    nama: 'Tailwind CSS',
    isi: 'Tata letak menyesuaikan ukuran perangkat, dari ponsel hingga monitor lebar.',
  },
  {
    nama: 'iTunes Search API',
    isi: 'Daftar lagu, durasi, genre, dan cuplikan audio dimuat langsung dari katalog iTunes saat halaman album dibuka.',
  },
]

function About() {
  const albums = useOutletContext()
  const tahun = albums.map((a) => a.tahun)
  const jumlahArtis = new Set(albums.map((a) => a.artis)).size

  return (
    <>
      <title>About | rMusic</title>

      <header className="halaman @container pt-8 pb-10 lg:pt-10 lg:pb-14">
        <h1 className="judul pointer-events-none ml-[-0.045em] text-[calc(100cqw/2.46)] leading-[0.82] tracking-[-0.03em] whitespace-nowrap">
          rMusic
        </h1>
        <p className="mt-8 max-w-[38ch] text-[clamp(1.25rem,2.2vw,2rem)] leading-snug font-medium text-balance lg:mt-12">
          Katalog album Indonesia dan mancanegara, lengkap dengan daftar lagu dan cuplikan audionya.
        </p>
      </header>

      <ul className="grid grid-cols-4 md:grid-cols-8">
        {potong(acakTetap(albums), 60, 8).map((album) => (
          <li key={album.id}>
            <Link
              to={`/album/${album.id}`}
              className="block -outline-offset-4 transition-[filter] hover:brightness-125 active:brightness-75"
            >
              <Cover album={album} utama ukuran="(min-width: 48rem) 12.5vw, 25vw" className="text-xs" />
            </Link>
          </li>
        ))}
      </ul>

      <section aria-labelledby="tentang" className="halaman grid gap-8 py-20 lg:grid-cols-12 lg:py-32">
        <h2 id="tentang" className="judul text-[clamp(2.5rem,5vw,4.75rem)] lg:col-span-6">
          {albums.length} album dari {jumlahArtis} artis, {Math.min(...tahun)} sampai {Math.max(...tahun)}
        </h2>
        <div className="max-w-[60ch] space-y-5 text-lg leading-relaxed text-redup lg:col-span-5 lg:col-start-8">
          <p>
            Album di rMusic dapat dicari berdasarkan judul, artis, atau tahun, lalu disaring menurut asal
            artisnya. Setiap halaman album menampilkan daftar lagu beserta cuplikan berdurasi sekitar 30
            detik.
          </p>
          <p>
            Warna pada tampilan album diambil dari sampulnya. Latar halaman album memutar video musik sang
            artis. Jika videonya tidak tersedia, latar menampilkan sampul yang bergerak perlahan.
          </p>
        </div>
      </section>

      {/* Sampul piringan milik pembuat: namanya di sampul, piringannya mengintip dari kanan. */}
      <section aria-labelledby="pembuat" className="halaman overflow-hidden">
        <div className="relative lg:mr-[16%]">
          <div className="absolute inset-y-[4%] right-0 hidden aspect-square translate-x-[42%] lg:block">
            <Piringan berputar className="piringan-about" />
          </div>
          <div className="relative bg-terang text-latar">
            {/* Satu garis untuk setiap album, memakai warna sampulnya, urut dari tahun terlama. */}
            <div aria-hidden="true" className="flex h-44 sm:h-56 lg:h-72">
              {albums.map((album) => (
                <span key={album.id} style={{ backgroundColor: album.warna }} className="flex-1" />
              ))}
            </div>
            <div className="p-6 sm:p-10 lg:px-12 lg:pt-10 lg:pb-12">
              <p className="text-lg font-medium">Dirancang dan dikembangkan oleh</p>
              <div className="@container mt-8 lg:mt-12">
                <h2
                  id="pembuat"
                  className="judul ml-[-0.04em] text-[calc(100cqw/3.6)] sm:text-[calc(100cqw/6.1)] sm:whitespace-nowrap"
                >
                  {PEMBUAT}
                </h2>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="teknologi" className="halaman py-20 lg:py-32">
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
