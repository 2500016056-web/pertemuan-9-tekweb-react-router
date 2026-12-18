import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate, useOutletContext, useParams } from 'react-router-dom'
import Cover from '../components/Cover'
import Piringan from '../components/Piringan'
import DaftarLagu from '../components/DaftarLagu'
import VideoLatar from '../components/VideoLatar'
import TombolJeda from '../components/TombolJeda'
import BadgeSpotify from '../components/BadgeSpotify'
import NotFound from './NotFound'
import { useTerlihat } from '../hooks/useTerlihat'
import { ambilDetail } from '../lib/itunes'
import { formatTanggal, gayaWarna, tautanAppleMusic } from '../lib/album'

function DetailAlbum() {
  const { id } = useParams()
  const albums = useOutletContext()
  const posisi = albums.findIndex((a) => String(a.id) === id)

  if (posisi === -1) return <NotFound />

  // key={id} membuat state (lagu, pemutar) mulai dari awal setiap kali album berganti.
  return (
    <IsiDetail
      key={id}
      album={albums[posisi]}
      sebelum={albums[posisi - 1]}
      sesudah={albums[posisi + 1]}
    />
  )
}

function IsiDetail({ album, sebelum, sesudah }) {
  const navigate = useNavigate()
  const location = useLocation()
  const [info, setInfo] = useState(null)
  const [lagu, setLagu] = useState([])
  const [status, setStatus] = useState('memuat')
  const [percobaan, setPercobaan] = useState(0)
  const [diputar, setDiputar] = useState(null)
  const [berbunyi, setBerbunyi] = useState(false)
  const [progres, setProgres] = useState(0)
  const [audioGagal, setAudioGagal] = useState(false)
  const [videoJalan, setVideoJalan] = useState(true)
  const audioRef = useRef(null)
  const kepalaRef = useRef(null)
  const kepalaTerlihat = useTerlihat(kepalaRef)

  // Diambil ulang kalau album berganti, atau saat tombol "Coba lagi" ditekan.
  useEffect(() => {
    let batal = false
    ambilDetail(album.itunesId)
      .then((data) => {
        if (batal) return
        setInfo(data.info)
        setLagu(data.lagu)
        setStatus('siap')
      })
      .catch(() => {
        if (!batal) setStatus('gagal')
      })
    return () => {
      batal = true
    }
  }, [album.itunesId, percobaan])

  const kembali = () => {
    // location.key "default" = halaman ini dibuka langsung, jadi tidak ada riwayat.
    if (location.key === 'default') navigate('/album')
    else navigate(-1)
  }

  const pilihLagu = (item) => {
    const audio = audioRef.current
    setProgres(0)
    setBerbunyi(false)
    setAudioGagal(false)

    if (diputar?.trackId === item.trackId) {
      audio.pause()
      setDiputar(null)
      return
    }

    setDiputar(item)
    audio.src = item.previewUrl
    audio.play().catch((err) => {
      // AbortError muncul saat pindah lagu sebelum lagu sebelumnya selesai dimuat.
      if (err.name === 'AbortError') return
      setDiputar(null)
      setAudioGagal(true)
    })
  }

  const cobaLagi = () => {
    setStatus('memuat')
    setPercobaan(percobaan + 1)
  }

  return (
    <article className="flex flex-1 flex-col">
      <title>{`${album.judul}, ${album.artis} | rMusic`}</title>

      <div ref={kepalaRef} className="relative overflow-x-clip text-white">
        <VideoLatar album={album} jalan={videoJalan && kepalaTerlihat} />

        <div className="halaman relative pb-12 lg:pb-16">
          <div className="flex items-center justify-between py-4">
            <button
              type="button"
              onClick={kembali}
              className="h-11 font-bold underline underline-offset-4 hover:decoration-2 active:opacity-70"
            >
              Kembali
            </button>
            <TombolJeda
              jalan={videoJalan}
              onUbah={() => setVideoJalan(!videoJalan)}
              label="latar"
            />
          </div>

          <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="relative mr-[34%] lg:col-span-6">
              <div className="absolute inset-[2%] translate-x-[50%]">
                <Piringan album={album} berputar={berbunyi} className="piringan-keluar" />
              </div>
              <Cover album={album} utama className="text-2xl" />
            </div>

            <div className="lg:col-span-6">
              <h1 className="judul text-[clamp(3rem,7vw,7rem)] wrap-break-word">{album.judul}</h1>
              <p className="mt-5 text-2xl font-medium">
                {album.artis}, {album.tahun}
              </p>
              {/* Aturan iTunes: cuplikan dan sampul harus disertai tautan ke albumnya di Apple. */}
              <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3">
                <a
                  href={tautanAppleMusic(album)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex rounded-[7px] transition-opacity hover:opacity-80 active:opacity-60"
                >
                  <img src="/apple-music.svg" alt="Listen on Apple Music" width="140" height="41" />
                </a>
                <BadgeSpotify album={album} />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="halaman grid gap-12 py-14 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-5 lg:pr-[22%]">
          <h2 className="text-lg font-bold">Tentang album</h2>
          {album.tentang && (
            <p className="mt-3 text-lg leading-relaxed text-redup">{album.tentang}</p>
          )}
          {info && (
            <dl className="mt-4 text-redup">
              <div className="flex justify-between gap-4 border-b border-garis py-3">
                <dt>Genre</dt>
                <dd className="text-right text-terang">{info.primaryGenreName}</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-garis py-3">
                <dt>Rilis di iTunes</dt>
                <dd className="text-right text-terang">{formatTanggal(info.releaseDate)}</dd>
              </div>
            </dl>
          )}
          {album.judulVideo && (
            <p className="mt-4 text-redup">Video latar: {album.judulVideo}</p>
          )}
          {album.catatan && (
            <>
              <h2 className="mt-10 text-lg font-bold">Catatan kurator</h2>
              <p className="mt-3 text-lg leading-relaxed text-redup">{album.catatan}</p>
            </>
          )}
          {diputar && (
            <div className="sticky top-10 mt-14 hidden lg:block">
              <Piringan album={album} berputar={berbunyi} className="w-full max-w-72" />
              <p className="mt-6 text-redup">{berbunyi ? 'Sedang diputar' : 'Memuat cuplikan...'}</p>
              <p className="text-lg font-bold">{diputar.trackName}</p>
            </div>
          )}
        </div>

        <section aria-labelledby="judul-lagu" className="lg:col-span-7">
          <div className="flex items-baseline justify-between gap-4 border-b border-terang pb-3">
            <h2 id="judul-lagu" className="text-lg font-bold">
              {status === 'siap' ? `${lagu.length} lagu` : 'Daftar lagu'}
            </h2>
            <p className="text-redup">Cuplikan sekitar 30 detik</p>
          </div>

          {status === 'memuat' && (
            <p role="status" className="min-h-[40rem] py-6 text-lg text-redup">
              Memuat daftar lagu...
            </p>
          )}

          {status === 'gagal' && (
            <div role="alert" className="py-8">
              <p className="max-w-prose text-lg">
                Daftar lagu belum dapat dimuat. Periksa koneksi internet Anda, lalu coba lagi.
              </p>
              <button type="button" onClick={cobaLagi} className="tombol-utama mt-6">
                Coba lagi
              </button>
            </div>
          )}

          {status === 'siap' && lagu.length === 0 && (
            <p className="py-8 text-lg">Daftar lagu untuk album ini belum tersedia di iTunes.</p>
          )}

          {status === 'siap' && lagu.length > 0 && (
            <DaftarLagu
              lagu={lagu}
              idDiputar={diputar?.trackId}
              berbunyi={berbunyi}
              progres={progres}
              onPilih={pilihLagu}
            />
          )}

          {audioGagal && (
            <p role="alert" className="mt-4 text-lg">
              Cuplikan tidak dapat diputar. Periksa koneksi internet Anda, lalu pilih kembali lagunya.
            </p>
          )}

          <audio
            ref={audioRef}
            onPlaying={() => setBerbunyi(true)}
            onWaiting={() => setBerbunyi(false)}
            onTimeUpdate={(e) => setProgres(e.target.currentTime / e.target.duration || 0)}
            // Lagu habis, atau dijeda dari luar (telepon masuk, headset dilepas).
            onPause={(e) => {
              if (!e.target.paused) return
              setDiputar(null)
              setBerbunyi(false)
            }}
            onError={() => {
              setDiputar(null)
              setBerbunyi(false)
              setAudioGagal(true)
            }}
          />
        </section>
      </div>

      <nav aria-label="Album lainnya" className="mt-auto grid sm:grid-cols-2">
        {sebelum ? <AlbumSebelah album={sebelum} arah="Album sebelumnya" /> : <span />}
        {sesudah && <AlbumSebelah album={sesudah} arah="Album berikutnya" kanan />}
      </nav>
    </article>
  )
}

function AlbumSebelah({ album, arah, kanan = false }) {
  return (
    <Link
      to={`/album/${album.id}`}
      style={gayaWarna(album)}
      className={`warna-album group block px-[clamp(1rem,3vw,3rem)] py-8 -outline-offset-8 active:brightness-90 ${kanan ? 'sm:text-right' : ''}`}
    >
      <span className="font-medium">{arah}</span>
      <span className="judul mt-2 block text-3xl underline-offset-4 group-hover:underline lg:text-4xl">
        {album.judul}
      </span>
      <span className="mt-2 block">{album.artis}</span>
    </Link>
  )
}

export default DetailAlbum
