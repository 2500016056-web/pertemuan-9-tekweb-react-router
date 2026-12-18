// Dipakai sebagai CSS variable oleh class `warna-album`.
export function gayaWarna(album) {
  return {
    '--warna': album.warna,
    '--teks': album.teks === 'terang' ? '#ffffff' : '#0b0b0c',
  }
}

// Tiap cover punya dua versi tambahan: `kecil` (240px) dan `latar` (sudah diburamkan).
export function coverVersi(album, versi) {
  return album.cover.replace('/covers/', `/covers/${versi}/`)
}

// Satu baris per artis, urut abjad, dengan salah satu albumnya sebagai sumber warna.
export function daftarArtis(albums) {
  const peta = new Map()
  for (const album of albums) {
    const ada = peta.get(album.artis)
    if (ada) ada.jumlah += 1
    else peta.set(album.artis, { nama: album.artis, asal: album.asal, jumlah: 1, album })
  }
  return [...peta.values()].sort((a, b) => a.nama.localeCompare(b.nama, 'id'))
}

// Melompat 47 album setiap kali, supaya tahun dan artis yang tampil berurutan selalu beragam.
// Urutannya sama di setiap kunjungan.
export function acakTetap(albums) {
  const langkah = albums.length % 47 === 0 ? 1 : 47
  return albums.map((_, i) => albums[(i * langkah) % albums.length])
}

// Ambil `jumlah` album mulai dari `mulai`, dan menyambung ke awal kalau sudah habis.
export function potong(albums, mulai, jumlah) {
  return Array.from({ length: jumlah }, (_, i) => albums[(mulai + i) % albums.length])
}

export function formatDurasi(ms) {
  if (!ms) return ''
  const detik = Math.round(ms / 1000)
  return `${Math.floor(detik / 60)}.${String(detik % 60).padStart(2, '0')}`
}

export function formatTanggal(iso) {
  return new Date(iso).toLocaleDateString('id-ID', { dateStyle: 'long' })
}

export function tautanAppleMusic(album) {
  return `https://music.apple.com/id/album/${album.itunesId}`
}

// Album yang tidak ditemukan di Spotify membuka pencarian judul dan artisnya.
export function tautanSpotify(album) {
  if (album.spotify) return album.spotify
  return `https://open.spotify.com/search/${encodeURIComponent(`${album.judul} ${album.artis}`)}`
}
