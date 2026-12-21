import { useEffect, useState } from 'react'
import { Outlet, ScrollRestoration } from 'react-router-dom'
import { ambilSemuaFilm } from '../lib/ghibli'
import Footer from './Footer'
import Navbar from './Navbar'
import StatusMuat from './StatusMuat'

function Layout() {
  const [films, setFilms] = useState([])
  const [status, setStatus] = useState('memuat')

  // Dependency array kosong: daftar film diambil sekali saat website dibuka,
  // lalu dibagikan ke semua halaman lewat context milik Outlet.
  useEffect(() => {
    ambilSemuaFilm()
      .then((data) => {
        setFilms(data)
        setStatus('siap')
      })
      .catch(() => setStatus('gagal'))
  }, [])

  return (
    <div className="flex min-h-svh flex-col">
      <a
        href="#isi"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-stabilo focus:px-4 focus:py-3 focus:font-bold focus:text-latar"
      >
        Langsung ke konten
      </a>
      <Navbar />
      <main id="isi" tabIndex={-1} className="flex flex-1 flex-col outline-none">
        {status === 'siap' ? <Outlet context={films} /> : <StatusMuat status={status} />}
      </main>
      <Footer />
      <ScrollRestoration />
    </div>
  )
}

export default Layout
