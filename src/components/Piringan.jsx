import { coverVersi } from '../lib/album'

// Hiasan piringan hitam. Labelnya memakai cover album dan berputar saat lagu diputar.
function Piringan({ album, berputar = false, className = '' }) {
  const label = album && {
    backgroundColor: album.warna,
    backgroundImage: `url(${coverVersi(album, 'kecil')})`,
  }

  return (
    <div
      aria-hidden="true"
      data-putar={berputar}
      className={`piringan grid aspect-square place-items-center ${className}`}
    >
      <div
        style={label}
        className="piringan-label grid size-[36%] place-items-center overflow-hidden rounded-full bg-stabilo bg-cover"
      >
        <div className="size-[10%] rounded-full bg-latar" />
      </div>
    </div>
  )
}

export default Piringan
