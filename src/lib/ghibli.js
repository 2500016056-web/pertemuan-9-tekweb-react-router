import { WARNA } from '../data/warna'

const API = 'https://ghibliapi.vercel.app/films'
const WARNA_CADANGAN = { warna: '#18181b', teks: 'terang' }

export async function ambilSemuaFilm() {
  const respons = await fetch(API)
  if (!respons.ok) throw new Error(`Ghibli API: status ${respons.status}`)
  const films = await respons.json()
  return films.map((film) => ({
    ...film,
    tahun: Number(film.release_date),
    ...(WARNA[film.id] ?? WARNA_CADANGAN),
  }))
}

// Alamat gambar dari API menunjuk ke TMDB dengan ukuran tetap. File yang sama
// tersedia dalam ukuran lain, jadi tiap tempat cukup memuat yang diperlukan.
function gambarTmdb(url, ukuran) {
  const namaFile = url.split('/').at(-1)
  return `https://image.tmdb.org/t/p/${ukuran}/${namaFile}`
}

export function gambarAdegan(film, ukuran = 'w500') {
  return gambarTmdb(film.movie_banner, ukuran)
}

export function gambarPoster(film, ukuran = 'w500') {
  return gambarTmdb(film.image, ukuran)
}
