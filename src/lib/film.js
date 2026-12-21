// Dipakai sebagai CSS variable oleh class `warna-film`.
export function gayaWarna(film) {
  return {
    '--warna': film.warna,
    '--teks': film.teks === 'terang' ? '#ffffff' : '#0b0b0c',
  }
}

export function dekade(film) {
  return Math.floor(film.tahun / 10) * 10
}

// Satu baris per sutradara, urut dari yang filmnya paling banyak.
export function daftarSutradara(films) {
  return [...new Set(films.map((f) => f.director))]
    .map((nama) => ({ nama, films: films.filter((f) => f.director === nama) }))
    .sort((a, b) => b.films.length - a.films.length)
}

// Melompat 5 film setiap kali, supaya tahun yang tampil berurutan selalu beragam.
export function acakTetap(films) {
  const langkah = films.length % 5 === 0 ? 1 : 5
  return films.map((_, i) => films[(i * langkah) % films.length])
}

// Ambil `jumlah` film mulai dari `mulai`, dan menyambung ke awal kalau sudah habis.
export function potong(films, mulai, jumlah) {
  return Array.from({ length: jumlah }, (_, i) => films[(mulai + i) % films.length])
}
