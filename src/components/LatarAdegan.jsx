import { gambarAdegan } from '../lib/ghibli'

// Gambar adegan yang bergerak pelan sebagai latar.
function LatarAdegan({ film, jalan = true }) {
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden bg-latar">
      <img
        src={gambarAdegan(film, 'w1280')}
        alt=""
        width="1280"
        height="720"
        fetchPriority="high"
        style={{
          animationPlayState: jalan ? 'running' : 'paused',
          // Versi kecil terlihat dulu selama versi besar diunduh.
          backgroundImage: `url(${gambarAdegan(film, 'w300')})`,
        }}
        className="hanyut size-full bg-cover bg-center object-cover"
      />
      {/* Lapisan gelap supaya tulisan putih tetap terbaca di atas adegan yang terang. */}
      <div className="absolute inset-0 bg-latar/45" />
      <div className="absolute inset-0 bg-linear-to-t from-latar/85 to-transparent to-70%" />
    </div>
  )
}

export default LatarAdegan
