import { useEffect, useRef, useState } from 'react'
import { coverVersi } from '../lib/album'

const KURANGI_GERAK = window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Satu video bisa belasan MB, jadi dilewati kalau koneksinya lambat atau mode hemat data aktif.
function bolehVideo() {
  const koneksi = navigator.connection
  return !KURANGI_GERAK && !koneksi?.saveData && !/2g|3g/.test(koneksi?.effectiveType ?? '')
}

// Video musik tanpa suara sebagai latar. Videonya baru terlihat setelah benar-benar
// berputar. Sebelum itu, atau kalau albumnya tidak punya video, yang tampil adalah
// cover album yang bergerak pelan.
function VideoLatar({ album, jalan = true }) {
  const videoRef = useRef(null)
  const [siap, setSiap] = useState(false)
  const [pakaiVideo] = useState(bolehVideo)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    if (jalan) video.play().catch(() => {})
    else video.pause()
  }, [jalan])

  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden bg-latar">
      <img
        src={coverVersi(album, 'latar')}
        alt=""
        width="160"
        height="160"
        style={{ animationPlayState: jalan && !siap ? 'running' : 'paused' }}
        className="hanyut size-full object-cover"
      />
      {album.video && pakaiVideo && (
        <video
          ref={videoRef}
          src={album.video}
          muted
          loop
          playsInline
          preload="metadata"
          onPlaying={() => setSiap(true)}
          className={`absolute inset-0 size-full object-cover transition-opacity duration-700 ${siap ? 'opacity-100' : 'opacity-0'}`}
        />
      )}
      {/* Lapisan gelap supaya tulisan putih tetap terbaca di atas adegan yang terang. */}
      <div className="absolute inset-0 bg-latar/55" />
      <div className="absolute inset-0 bg-linear-to-t from-latar/80 to-transparent to-70%" />
    </div>
  )
}

export default VideoLatar
