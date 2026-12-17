import { useEffect, useState } from 'react'

// true selama elemennya ada di layar. Dipakai supaya video dan pewaktu
// tidak terus berjalan saat bagiannya sudah digulir lewat.
export function useTerlihat(ref) {
  const [terlihat, setTerlihat] = useState(true)

  useEffect(() => {
    const pengamat = new IntersectionObserver(([hasil]) => setTerlihat(hasil.isIntersecting))
    pengamat.observe(ref.current)
    return () => pengamat.disconnect()
  }, [ref])

  return terlihat
}
