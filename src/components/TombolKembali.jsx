import { useLocation, useNavigate } from 'react-router-dom'

function TombolKembali() {
  const navigate = useNavigate()
  const location = useLocation()

  function kembali() {
    // key bernilai 'default' kalau halaman ini dibuka langsung dari URL,
    // jadi belum ada halaman sebelumnya di website ini.
    if (location.key === 'default') navigate('/film')
    else navigate(-1)
  }

  return (
    <button
      type="button"
      onClick={kembali}
      className="h-11 font-bold underline underline-offset-4 hover:decoration-2 active:opacity-70"
    >
      Kembali
    </button>
  )
}

export default TombolKembali
