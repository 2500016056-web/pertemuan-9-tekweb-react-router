import { Component } from 'react'

// Kalau satu halaman error, yang tampil adalah pesan ini, bukan layar kosong.
// React hanya menyediakan fitur ini lewat class component.
class PenjagaError extends Component {
  state = { error: false }

  static getDerivedStateFromError() {
    return { error: true }
  }

  render() {
    if (!this.state.error) return this.props.children

    return (
      <div role="alert" className="halaman min-h-[80svh] py-16">
        <h1 className="judul text-5xl">Halaman gagal ditampilkan</h1>
        <p className="mt-4 max-w-prose text-lg text-redup">
          Muat ulang halaman ini. Jika masalah berlanjut, buka halaman lain melalui menu di atas.
        </p>
        <button type="button" onClick={() => window.location.reload()} className="tombol-utama mt-8">
          Muat ulang halaman
        </button>
      </div>
    )
  }
}

export default PenjagaError
