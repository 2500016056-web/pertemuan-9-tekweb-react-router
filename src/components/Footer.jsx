function Footer() {
  return (
    <footer className="border-t border-garis">
      <div className="halaman flex flex-col gap-2 py-8 text-sm text-redup sm:flex-row sm:justify-between">
        <p>rMusic</p>
        <p>
          Sampul dan cuplikan lagu dari{' '}
          <a
            href="https://performance-partners.apple.com/search-api"
            target="_blank"
            rel="noreferrer"
            className="text-terang underline underline-offset-4 hover:decoration-2"
          >
            iTunes Search API
          </a>
        </p>
      </div>
    </footer>
  )
}

export default Footer
