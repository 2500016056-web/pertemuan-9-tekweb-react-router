import { formatDurasi } from '../lib/album'

function IkonPutar({ aktif }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className="size-4 fill-current">
      {aktif ? <path d="M3 3h10v10H3z" /> : <path d="M4 2v12l10-6z" />}
    </svg>
  )
}

function DaftarLagu({ lagu, idDiputar, berbunyi, progres, onPilih }) {
  return (
    <ol>
      {lagu.map((item) => {
        const aktif = item.trackId === idDiputar
        return (
          <li key={item.trackId} className="relative border-b border-garis">
            <button
              type="button"
              disabled={!item.previewUrl}
              onClick={() => onPilih(item)}
              aria-label={`${aktif ? 'Hentikan' : 'Putar'} cuplikan ${item.trackName}`}
              className="group flex min-h-14 w-full items-center gap-4 px-2 py-2 text-left -outline-offset-3 transition-colors hover:bg-panel active:bg-garis disabled:text-redup"
            >
              <span className="w-7 shrink-0 text-redup tabular-nums">{item.trackNumber}</span>
              <span className={`min-w-0 flex-1 text-lg ${aktif ? 'font-bold' : 'font-medium'}`}>
                {item.trackName}
              </span>
              <span className="text-redup tabular-nums">
                {aktif && !berbunyi ? 'Memuat...' : formatDurasi(item.trackTimeMillis)}
              </span>
              <span
                className={`grid size-9 shrink-0 place-items-center rounded-kecil ${
                  aktif ? 'bg-stabilo text-latar' : 'group-hover:bg-terang group-hover:text-latar'
                }`}
              >
                <IkonPutar aktif={aktif} />
              </span>
            </button>
            {aktif && (
              <span
                aria-hidden="true"
                style={{ scale: `${progres} 1` }}
                className="absolute inset-x-0 -bottom-0.5 h-[3px] origin-left bg-stabilo transition-[scale] duration-300 ease-linear"
              />
            )}
          </li>
        )
      })}
    </ol>
  )
}

export default DaftarLagu
