import { Link, NavLink } from 'react-router-dom'

const MENU = [
  { ke: '/', label: 'Home', end: true },
  { ke: '/film', label: 'Film' },
  { ke: '/about', label: 'About' },
]

function kelasMenu({ isActive }) {
  const dasar = 'flex h-16 items-center border-b-3 px-3 pt-[3px] transition-colors sm:px-4'
  return isActive
    ? `${dasar} border-stabilo font-bold`
    : `${dasar} border-transparent font-medium text-redup hover:border-redup hover:text-terang active:text-white`
}

function Navbar() {
  // z-10: kotak teks judul raksasa meluber ke atas, jadi menu harus selalu di lapisan depan.
  return (
    <header className="relative z-10 border-b border-garis bg-latar">
      <nav aria-label="Menu utama" className="halaman flex items-center justify-between">
        <Link to="/" className="judul flex h-16 items-center text-xl sm:text-2xl">
          Katalog Ghibli
        </Link>
        <div className="-mr-3 flex sm:-mr-4">
          {MENU.map((item) => (
            <NavLink key={item.ke} to={item.ke} end={item.end} className={kelasMenu}>
              {item.label}
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  )
}

export default Navbar
