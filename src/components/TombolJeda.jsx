import TombolIkon from './TombolIkon'

function TombolJeda({ jalan, onUbah, label }) {
  return (
    <TombolIkon
      ikon={jalan ? 'jeda' : 'jalan'}
      label={`${jalan ? 'Jeda' : 'Jalankan'} ${label}`}
      onClick={onUbah}
    />
  )
}

export default TombolJeda
