function StatusMuat({ status }) {
  if (status === 'memuat') {
    return (
      <p role="status" className="halaman min-h-[80svh] py-16 text-lg text-redup">
        Memuat koleksi album...
      </p>
    )
  }

  return (
    <div role="alert" className="halaman min-h-[80svh] py-16">
      <h1 className="judul text-5xl">Koleksi album gagal dimuat</h1>
      <p className="mt-4 max-w-prose text-lg text-redup">
        Periksa koneksi internet Anda, lalu muat ulang halaman ini.
      </p>
      <button type="button" onClick={() => window.location.reload()} className="tombol-utama mt-8">
        Muat ulang halaman
      </button>
    </div>
  )
}

export default StatusMuat
