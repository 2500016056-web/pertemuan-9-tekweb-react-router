# Rancangan: Katalog Ghibli

Disetujui 21 Desember 2026.

## Tujuan
Website tugas praktikum Tekweb pertemuan 9 (React Router) untuk dikumpulkan. Ketentuan mudah ditemukan, dan kodenya cukup sederhana untuk dijelaskan ke asisten. Proyek `toko-kaset` tidak diubah.

## Pilihan cara mengambil data
- **A. Langsung dari Ghibli API (dipilih):** paling sederhana, tetapi butuh internet.
- B. API dengan data cadangan: tetap tampil saat API mati, tetapi kodenya lebih banyak.
- C. Data di dalam proyek: tidak bergantung API, tetapi bonus fetch hilang.

## Halaman
| URL | Isi |
| --- | --- |
| `/` | Sorotan film, layar display lima adegan, tentang Studio Ghibli, daftar sutradara |
| `/film` | 22 film, pencarian judul/sutradara/tahun, filter dekade, keping DVD saat kartu disorot |
| `/film/:id` | Latar adegan, poster, sinopsis, data film, tombol Kembali, film sebelum/sesudah |
| `/about` | Tentang website dan pembuat |
| `*` | 404, juga dipakai untuk ID film yang tidak ada |

## Tampilan
Atas permintaan, tampilan akhir disamakan dengan `toko-kaset`: latar `#0B0B0C`, aksen `#E4FF3A`, font Archivo, layar display, dan piringan (di sini menjadi keping DVD). Warna tiap film diambil dari posternya.

## Di luar cakupan
Video latar dan pemutar audio, karena Ghibli API tidak menyediakan video maupun audio.

## Rencana
1. Tema warna, font, dan fungsi pengambil data.
2. Layout, Navbar, Footer, dan rute.
3. Halaman daftar dan detail.
4. Home dengan sorotan, About, dan 404.
5. Lint, build, lalu cek semua halaman di browser pada ukuran desktop dan ponsel.
