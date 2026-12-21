# Katalog Ghibli

Website multi-halaman berisi 22 film Studio Ghibli. Tugas praktikum Teknologi Web pertemuan 9 (React Router).

## Menjalankan

```bash
npm install
npm run dev
```

Buka http://localhost:5173. Data dan gambar membutuhkan koneksi internet.

## Halaman

| URL | File |
| --- | --- |
| `/` | `src/pages/Home.jsx` |
| `/film` | `src/pages/DaftarFilm.jsx` |
| `/film/:id` | `src/pages/DetailFilm.jsx` |
| `/about` | `src/pages/About.jsx` |
| `*` | `src/pages/NotFound.jsx` |

## Penerapan ketentuan

| Ketentuan | Lokasi |
| --- | --- |
| `NavLink` dan active styling | `src/components/Navbar.jsx` |
| Nested route | `src/App.jsx` |
| Layout bersama (Navbar + Footer) | `src/components/Layout.jsx` |
| `useParams` | `src/pages/DetailFilm.jsx` |
| `useNavigate` | `src/components/TombolKembali.jsx` |
| `useEffect` dengan `[]` | `src/components/Layout.jsx` |
| Fetch API publik | `src/lib/ghibli.js` |
| Pencarian dan filter | `src/pages/DaftarFilm.jsx`, `src/components/PencarianFilm.jsx` |

Nama, NIM, dan kelas praktikum pembuat diisi di `src/data/pembuat.js`.

Data dari [Studio Ghibli API](https://ghibliapi.vercel.app), gambar dari TMDB.
