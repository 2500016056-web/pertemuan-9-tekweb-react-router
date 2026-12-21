import { gambarAdegan } from '../lib/ghibli'

// Hiasan keping DVD. Labelnya memakai gambar adegan film.
function Piringan({ film, berputar = false, className = '' }) {
  const label = film && {
    backgroundColor: film.warna,
    backgroundImage: `url(${gambarAdegan(film, 'w300')})`,
  }

  return (
    <div
      aria-hidden="true"
      data-putar={berputar}
      className={`piringan grid aspect-square place-items-center ${className}`}
    >
      <div
        style={label}
        className="piringan-label grid size-[36%] place-items-center overflow-hidden rounded-full bg-stabilo bg-cover bg-center"
      >
        <div className="size-[10%] rounded-full bg-latar" />
      </div>
    </div>
  )
}

export default Piringan
