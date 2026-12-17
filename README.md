# rMusic

Katalog 140 album Indonesia dan mancanegara, lengkap dengan daftar lagu dan cuplikan audionya. Dibuat untuk Praktikum 9 Teknologi Web (React Router).

## Menjalankan

```bash
npm install
npm run dev
```

Buka http://localhost:5173. Daftar lagu, cuplikan audio, dan video membutuhkan koneksi internet.

## Halaman

| Alamat | Halaman |
| --- | --- |
| `/` | Home |
| `/album` | Koleksi album, dengan pencarian dan filter |
| `/album/:id` | Detail album |
| `/about` | About |
| `*` | 404 |

## Penerapan materi

| Materi | Lokasi |
| --- | --- |
| Nested route dan shared layout | `src/App.jsx`, `src/components/Layout.jsx` |
| `NavLink` dengan penanda aktif | `src/components/Navbar.jsx` |
| `useParams` dan `useNavigate` | `src/pages/DetailAlbum.jsx` |
| `useEffect` dengan `[]` | `src/hooks/useKoleksi.js` |
| `useSearchParams` | `src/pages/DaftarAlbum.jsx` |
| API publik | `src/lib/itunes.js` |

## Teknologi

React, Vite, React Router, Tailwind CSS, dan iTunes Search API.

## Sumber

Data lagu, sampul, cuplikan audio, dan video berasal dari iTunes Search API. Hak ciptanya dimiliki oleh artis dan label masing-masing. Proyek ini dibuat untuk keperluan belajar.
