# Moviesta — Implementation Plan & Feature Tracker

> Dokumen ini digunakan untuk memonitor progres pembangunan prototipe website streaming **Moviesta** (Next.js App Router, TypeScript, Tailwind CSS).

> **Catatan:** dokumen ini mencatat versi pertama yang memakai data dummy. Sejak Desember 2026 data berasal dari TMDB; lihat [PRD.md](PRD.md) dan [IMPROVEMENTS.md](IMPROVEMENTS.md).

## 1. Setup & Fondasi Proyek
- [x] Inisialisasi Next.js App Router, TypeScript, Tailwind CSS, dan ESLint
- [x] Konfigurasi tema gelap sinematik (latar hitam kebiruan `#0b0e14`, permukaan `#121722`, teks putih/abu-abu, aksen merah koral `#f43f5e`)
- [x] Instalasi ikon (`lucide-react`)

## 2. Tipe Data, Dummy Data, & Penyimpanan (`localStorage`)
- [x] Definisi tipe TypeScript (`Title`, `Season`, `Episode`, `ContentType`, `SortOption`, `TitleFormValues`) di [moviesta.ts](file:///c:/Ananda%20Salasa/Vibe%20Coding/Moviesta/src/types/moviesta.ts)
- [x] Data dummy awal (14 judul: campuran film & series, variasi genre, tahun, rating, pemeran, sinopsis, featured, popularity, seasons/episodes) di [titles.ts](file:///c:/Ananda%20Salasa/Vibe%20Coding/Moviesta/src/data/titles.ts)
- [x] Modul akses `localStorage` yang aman dari hydration mismatch ([storage.ts](file:///c:/Ananda%20Salasa/Vibe%20Coding/Moviesta/src/lib/storage.ts) & [MoviestaContext.tsx](file:///c:/Ananda%20Salasa/Vibe%20Coding/Moviesta/src/context/MoviestaContext.tsx) dengan `useSyncExternalStore`)
  - [x] Inisialisasi katalog awal ke `localStorage` hanya jika belum ada data tersimpan
  - [x] Simpan & muat perubahan katalog (CRUD admin) di `localStorage`
  - [x] Simpan & muat daftar favorit (ID judul) di `localStorage`
  - [x] Simulasi sesi login demo admin di `localStorage`

## 3. Komponen Public (`src/components/`)
- [x] `Header` — navigasi responsif, link ke Beranda, Katalog, Favorit, dan pencarian cepat (akses `/admin` langsung melalui URL)
- [x] `HeroBanner` — backdrop lebar dengan gradasi gelap, judul, sinopsis singkat, genre, tombol “Lihat Detail” & “Putar Trailer”, serta kontrol slide untuk multi-unggulan
- [x] `ContentRow` — baris horizontal katalog (Populer Hari Ini, Baru Ditambahkan, Series Pilihan)
- [x] `MovieCard` — poster dengan fallback visual, judul, tahun, rating, badge tipe, kontrol favorit ramah layar sentuh, hover state halus
- [x] `GenreList` — pilihan genre interaktif menuju `/catalog?genre=...`
- [x] `SearchBar` — pencarian real-time berdasarkan judul
- [x] `CatalogFilters` — filter tipe (`all`, `movie`, `series`), genre, dan pengurutan (`popular`, `newest`, `rating`, `title`)
- [x] `TitleDetails` — detail lengkap poster/backdrop, sinopsis, genre, tahun, rating, durasi, pemeran, tombol favorit & putar trailer, serta rekomendasi serupa
- [x] `EpisodeList` — daftar season & episode interaktif untuk konten bertipe `series`
- [x] `VideoPlayerDemo` — pemutar video simulasi/demo dengan kontrol interaktif (bukan streaming sungguhan)
- [x] `Footer` — footer modern dengan navigasi & catatan proyek portofolio
- [x] `SafeImage` — komponen gambar dengan loading state & fallback visual jika URL gagal dimuat

## 4. Halaman & Rute Public (`src/app/(public)/`)
- [x] `/` — Beranda (Hero unggulan dari status `featured`, Populer Hari Ini, Baru Ditambahkan, Series Pilihan, Daftar Genre, Footer)
- [x] `/catalog` — Grid katalog dengan pencarian, filter tipe & genre (dapat dikombinasikan), pengurutan, loading & empty state
- [x] `/title/[id]` — Detail film atau series (+ `EpisodeList` untuk series) & state tidak ditemukan untuk ID tidak valid
- [x] `/favorites` — Daftar judul favorit dengan aksi hapus & empty state
- [x] `/watch/[id]` — Pemutar demo simulasi + info judul & state tidak ditemukan untuk ID tidak valid

## 5. Komponen & Halaman Admin (`src/components/admin/` & `src/app/admin/`)
- [x] `AdminSidebar` — navigasi khusus admin & tautan kembali ke halaman public
- [x] `AdminHeader` — header panel admin dengan info demo & aksi keluar/kembali
- [x] `StatCard` — kartu ringkasan metrik dashboard
- [x] `TitleTable` — tabel/daftar judul responsif dengan aksi edit, hapus, dan toggle unggulan
- [x] `TitleForm` — form tambah/edit dengan validasi wajib (`title`, `type`, `synopsis`, `releaseYear`, `rating`, `posterUrl`, dll.) + dukungan `seasons`/`episodes` opsional
- [x] `DeleteConfirmDialog` — dialog konfirmasi sebelum menghapus judul
- [x] `/admin/login` — halaman login demo admin (tanpa kredensial sungguhan)
- [x] `/admin` — dashboard ringkasan (jumlah judul, film, series, judul unggulan)
- [x] `/admin/titles` — pengelolaan katalog admin (cari, tambah, edit, hapus, reset data awal)
- [x] `/admin/titles/new` — halaman tambah judul baru
- [x] `/admin/titles/[id]/edit` — halaman edit judul berdasarkan ID

## 6. Kualitas, Verifikasi & Penyelesaian
- [x] Responsif di ponsel, tablet, dan desktop
- [x] Aksesibilitas (semantik HTML, label form jelas, kontras teks, fokus keyboard)
- [x] Verifikasi `tsc --noEmit`, `npm run lint`, dan `npm run build` tanpa error
