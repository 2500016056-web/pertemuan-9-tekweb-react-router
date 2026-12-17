import { useState } from 'react'
import { coverVersi, gayaWarna } from '../lib/album'

// Judul dan artis selalu ada di belakang gambar. Jadi selama cover dimuat,
// atau kalau gagal dimuat, kotaknya tidak pernah kosong.
// `ukuran` = lebar cover di layar, supaya browser memilih file kecil kalau cukup.
function Cover({ album, utama = false, ukuran = '600px', className = '' }) {
  const [rusak, setRusak] = useState(false)

  return (
    <div
      style={gayaWarna(album)}
      className={`warna-album relative aspect-square overflow-hidden ${className}`}
    >
      <div aria-hidden="true" className="flex size-full flex-col justify-between p-[8%]">
        <span className="judul text-[1.6em]">{album.judul}</span>
        <span className="text-[0.95em] font-medium">{album.artis}</span>
      </div>
      {album.cover && !rusak && (
        <img
          src={album.cover}
          srcSet={`${coverVersi(album, 'kecil')} 240w, ${album.cover} 600w`}
          sizes={ukuran}
          alt={`Sampul album ${album.judul} dari ${album.artis}`}
          width="600"
          height="600"
          loading={utama ? 'eager' : 'lazy'}
          fetchPriority={utama ? 'high' : 'auto'}
          onError={() => setRusak(true)}
          decoding="async"
          className="absolute inset-0 size-full object-cover text-transparent"
        />
      )}
    </div>
  )
}

export default Cover
