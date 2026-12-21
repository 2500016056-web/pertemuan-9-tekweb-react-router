import { Link } from 'react-router-dom'
import Piringan from '../components/Piringan'

function NotFound() {
  return (
    <div className="halaman flex flex-1 flex-col justify-center py-16">
      <title>Halaman tidak ditemukan | Katalog Ghibli</title>

      <div
        aria-hidden="true"
        className="judul flex items-center gap-[0.04em] text-[clamp(9rem,28vw,24rem)] leading-[0.75]"
      >
        4<Piringan className="w-[0.72em]" />4
      </div>
      <h1 className="judul mt-12 text-[clamp(2.25rem,5vw,4rem)]">Halaman tidak ditemukan</h1>
      <p className="mt-4 max-w-prose text-lg text-redup">
        Alamat yang Anda buka tidak tersedia. Periksa kembali penulisannya atau kembali ke daftar film.
      </p>
      <Link to="/film" className="tombol-utama mt-8 self-start">
        Lihat daftar film
      </Link>
    </div>
  )
}

export default NotFound
