# PRD — Moviesta

## 1. Ringkasan produk

**Moviesta&#x20;**&#x61;dalah prototipe website streaming untuk portofolio dan latihan vibe coding. Pengunjung dapat menjelajahi katalog film dan series, mencari judul, melihat detail, dan menyimpan favorit. Data film dan series berasal dari TMDB, dan admin menjadi kurator yang memilih judul mana yang tampil.

Produk ini merupakan demo antarmuka. Film penuh, pembayaran, akun pengguna sungguhan, dan backend tidak termasuk dalam versi pertama.

## 2. Tujuan

- Membuat pengalaman menjelajah katalog yang terasa seperti platform streaming modern.
- Menampilkan keterampilan membangun antarmuka, integrasi API, dan alur kurasi dengan Next.js App Router dan Tailwind CSS.
- Menghubungkan perubahan katalog admin dengan tampilan public menggunakan localStorage.

## 3. Pengguna

### Pengunjung

Ingin menemukan film atau series berdasarkan judul, genre, atau kategori, melihat informasi konten, dan menyimpan judul untuk nanti.

### Admin demo

Ingin mencari judul di TMDB, menambahkannya ke katalog, mengeluarkannya, serta menandai judul sebagai konten unggulan.

## 4. Fitur dan kebutuhan

### Panel public

- Beranda menampilkan navigasi, judul unggulan, baris katalog, “Lanjutkan Menonton”, dan footer berisi genre.
- Katalog menampilkan grid judul dengan pencarian serta filter tipe konten, genre (bisa lebih dari satu), tahun rilis, dan rating.
- Panel pencarian cepat bisa dibuka dari semua halaman publik dan mencocokkan judul, pemeran, genre, dan tahun.
- Halaman detail menampilkan poster atau backdrop, sinopsis, genre, tahun, rating, durasi, pemeran, serta season dan episode untuk series.
- Pengunjung dapat menambah atau menghapus judul dari favorit.
- Halaman favorit menampilkan judul yang tersimpan.
- Tombol “Tonton Trailer” membuka trailer YouTube. Tombol disembunyikan jika trailer tidak ada.
- Footer menampilkan logo dan keterangan TMDB sesuai syarat penggunaan.
- Beranda dan katalog menampilkan keadaan kosong atau pesan yang sesuai saat tidak ada hasil.

### Panel admin

- Rute admin memiliki navigasi khusus dan tautan kembali ke halaman public.
- Dashboard menampilkan jumlah judul, jumlah film, jumlah series, dan jumlah judul unggulan.
- Halaman katalog admin menampilkan daftar judul beserta aksi tambah, keluarkan, dan tandai unggulan.
- Halaman tambah judul mencari film dan series di TMDB, dan menampilkan yang sedang trending sebelum ada pencarian.
- Mengeluarkan judul dan mereset katalog meminta konfirmasi.
- Akses admin menggunakan login demo sederhana atau gerbang demo, tanpa autentikasi backend.

## 5. Rute

| Rute                      | Fungsi                  |
| ------------------------- | ----------------------- |
| `/`                       | Beranda public          |
| `/film`                   | Jelajah film            |
| `/series`                 | Jelajah series          |
| `/catalog`                | Katalog dan filter      |
| `/title/[id]`             | Detail film atau series |
| `/favorites`              | Daftar favorit          |
| `/watch/[id]`             | Pemutar trailer         |
| `/admin`                  | Dashboard admin         |
| `/admin/titles`           | Pengelolaan katalog     |
| `/admin/titles/new`       | Cari dan tambah judul   |
| `/admin/login`            | Login demo admin        |

## 6. Data dan penyimpanan

- Data judul diambil dari TMDB di sisi server dan di-cache harian. Token API hanya ada di server (`TMDB_ACCESS_TOKEN` di `.env.local`).
- ID judul memuat tipenya, misalnya `movie-27205` atau `tv-1396`, karena TMDB memisahkan ID film dan series.
- Sinopsis memakai bahasa Indonesia jika tersedia, dengan cadangan bahasa Inggris.
- Katalog awal berasal dari daftar ID di `src/data/curation.ts`.
- localStorage hanya menyimpan daftar ID kurasi dan status unggulan, ID favorit, progres menonton trailer, dan sesi admin demo.
- Kurasi admin hanya tersimpan pada browser dan perangkat yang sama.
- TMDB hanya untuk pemakaian non-komersial, wajib atribusi, dan cache maksimal 6 bulan.

## 7. Arah visual

- Nuansa gelap, sinematik, dan modern.
- Latar abu-abu gelap; teks utama putih; teks pendukung abu-abu.
- Gunakan satu warna aksen, yaitu biru.
- Poster menjadi elemen visual utama.
- Hero memakai gambar backdrop dengan gradasi gelap agar teks tetap terbaca.
- Tata letak responsif untuk ponsel, tablet, dan desktop.
- Admin tetap menggunakan sistem warna yang sama, dengan navigasi dan tabel yang mudah dibaca.

## 8. Komponen yang disarankan

**Public:** `Header`, `HeroBanner`, `BrowsePage`, `ContentRow`, `PosterRow`, `ContinueWatchingRow`, `MovieCard`, `SearchBar`, `SearchDialog`, `CatalogFilters`, `FilterMenu`, `TitleDetails`, `EpisodeList`, `TrailerPlayer`, `Footer`.

**Admin:** `AdminSidebar`, `AdminHeader`, `StatCard`, `TitleTable`, `ConfirmDialog`.

Gunakan ulang `MovieCard` di katalog, favorit, dan rekomendasi.

## 9. Di luar cakupan versi pertama

- Hosting dan streaming video sungguhan.
- Pembayaran atau langganan.
- Akun pengguna dan autentikasi backend.
- Sinkronisasi data antarperangkat.
- Database.
- Mengubah data judul secara manual.

## 10. Kriteria penerimaan

- Pengunjung dapat membuka beranda, katalog, detail judul, favorit, dan halaman trailer.
- Pencarian dan filter katalog bekerja pada data yang tersedia.
- Pengunjung dapat menyimpan dan menghapus favorit.
- Admin demo dapat mencari judul di TMDB, menambahkannya, dan mengeluarkannya dari katalog.
- Perubahan katalog tetap terlihat setelah halaman dimuat ulang pada browser yang sama.
- Judul unggulan yang dipilih admin tampil sebagai konten unggulan di beranda.
- Layout dapat digunakan pada layar ponsel dan desktop.
- Rute yang memakai ID tidak valid menampilkan keadaan tidak ditemukan yang jelas.
