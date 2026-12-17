const ALAMAT = 'https://itunes.apple.com/lookup?country=ID'
const BATAS_WAKTU = 20000

async function ambil(url) {
  const res = await fetch(url, { signal: AbortSignal.timeout(BATAS_WAKTU) })
  if (!res.ok) throw new Error(`Permintaan gagal (${res.status})`)
  return res.json()
}

export async function ambilAlbumLokal() {
  const data = await ambil('/albums.json')
  if (!Array.isArray(data) || data.length === 0) throw new Error('albums.json kosong')
  return data
}

// iTunes membatasi sekitar 20 permintaan per menit, jadi album yang sudah pernah
// dibuka tidak diminta lagi.
const tersimpan = new Map()

export async function ambilDetail(itunesId) {
  if (tersimpan.has(itunesId)) return tersimpan.get(itunesId)

  // Hasil pertama dari iTunes adalah info albumnya, sisanya lagu.
  const data = await ambil(`${ALAMAT}&entity=song&id=${itunesId}`)
  const detail = {
    info: data.results.find((item) => item.wrapperType === 'collection'),
    lagu: data.results.filter((item) => item.kind === 'song'),
  }
  if (detail.lagu.length > 0) tersimpan.set(itunesId, detail)
  return detail
}
