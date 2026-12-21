function Footer() {
  return (
    <footer className="border-t border-garis">
      <div className="halaman flex flex-col gap-2 py-8 text-sm text-redup sm:flex-row sm:justify-between">
        <p>M. Rafli Mukhsin</p>
        <p>
          Data dari{' '}
          <a
            href="https://ghibliapi.vercel.app"
            target="_blank"
            rel="noreferrer"
            className="text-terang underline underline-offset-4 hover:decoration-2"
          >
            Studio Ghibli API
          </a>
          , gambar dari TMDB
        </p>
      </div>
    </footer>
  )
}

export default Footer
