import { useEffect, useState } from 'react'
import { ambilAlbumLokal } from '../lib/itunes'

export function useKoleksi() {
  const [albums, setAlbums] = useState([])
  const [status, setStatus] = useState('memuat')

  // [] = dijalankan sekali saja, saat komponen pertama kali tampil.
  useEffect(() => {
    ambilAlbumLokal()
      .then((data) => {
        setAlbums(data)
        setStatus('siap')
      })
      .catch(() => setStatus('gagal'))
  }, [])

  return { albums, status }
}
