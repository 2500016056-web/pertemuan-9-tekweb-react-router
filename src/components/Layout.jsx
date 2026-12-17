import { useEffect } from 'react'
import { Outlet, useLocation, useNavigationType } from 'react-router-dom'
import { useKoleksi } from '../hooks/useKoleksi'
import Navbar from './Navbar'
import Footer from './Footer'
import StatusMuat from './StatusMuat'
import PenjagaError from './PenjagaError'

function Layout() {
  const koleksi = useKoleksi()
  const { pathname } = useLocation()
  const jenisNavigasi = useNavigationType()

  // Pindah halaman mulai dari atas, kecuali lewat tombol kembali.
  useEffect(() => {
    if (jenisNavigasi !== 'POP') window.scrollTo(0, 0)
  }, [pathname, jenisNavigasi])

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
        {koleksi.status === 'siap' ? (
          <PenjagaError key={pathname}>
            <Outlet context={koleksi.albums} />
          </PenjagaError>
        ) : (
          <StatusMuat status={koleksi.status} />
        )}
      </main>
      <Footer />
    </div>
  )
}

export default Layout
