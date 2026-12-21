import { useState } from 'react'
import { gayaWarna } from '../lib/film'
import { gambarAdegan, gambarPoster } from '../lib/ghibli'

// Judul selalu ada di belakang gambar. Jadi selama gambar dimuat,
// atau kalau gagal dimuat, kotaknya tidak pernah kosong.
// jenis: 'poster' (tegak) atau 'adegan' (melebar).
function Gambar({ film, jenis = 'poster', utama = false, className = '' }) {
  const [rusak, setRusak] = useState(false)
  const poster = jenis === 'poster'

  return (
    <div
      style={gayaWarna(film)}
      className={`warna-film relative overflow-hidden ${poster ? 'aspect-2/3' : 'aspect-video'} ${className}`}
    >
      <span aria-hidden="true" className="judul block p-[8%] text-[1.6em]">
        {film.title}
      </span>
      {!rusak && (
        <img
          src={poster ? gambarPoster(film) : gambarAdegan(film)}
          alt={`${poster ? 'Poster' : 'Adegan'} film ${film.title}`}
          width="500"
          height={poster ? 750 : 281}
          loading={utama ? 'eager' : 'lazy'}
          onError={() => setRusak(true)}
          decoding="async"
          className="absolute inset-0 size-full object-cover text-transparent"
        />
      )}
    </div>
  )
}

export default Gambar
