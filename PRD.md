# PRD — Moviesta

## 1. Ringkasan produk

**Moviesta&#x20;**&#x61;dalah prototipe website streaming untuk portofolio dan latihan vibe coding. Pengunjung dapat menjelajahi katalog film dan series, mencari judul, melihat detail, dan menyimpan favorit. Admin dapat mengelola katalog melalui panel admin.

Produk ini merupakan demo antarmuka. Konten video sungguhan, pembayaran, akun pengguna sungguhan, dan backend tidak termasuk dalam versi pertama.

## 2. Tujuan

- Membuat pengalaman menjelajah katalog yang terasa seperti platform streaming modern.
- Menampilkan keterampilan membangun antarmuka dan alur CRUD dengan Next.js App Router dan Tailwind CSS.
- Menghubungkan perubahan katalog admin dengan tampilan public menggunakan localStorage.

## 3. Pengguna

### Pengunjung

Ingin menemukan film atau series berdasarkan judul, genre, atau kategori, melihat informasi konten, dan menyimpan judul untuk nanti.

### Admin demo

Ingin melihat ringkasan katalog dan menambah, mengedit, menghapus, serta menandai judul sebagai konten unggulan.

## 4. Fitur dan kebutuhan

### Panel public

- Beranda menampilkan navigasi, judul unggulan, baris katalog, pilihan genre, dan footer.
- Katalog menampilkan grid judul dengan pencarian serta filter genre dan tipe konten.
- Halaman detail menampilkan poster atau backdrop, sinopsis, genre, tahun, rating, durasi, pemeran, serta season dan episode untuk series.
- Pengunjung dapat menambah atau menghapus judul dari favorit.
- Halaman favorit menampilkan judul yang tersimpan.
- Tombol “Putar Trailer” atau “Tonton Demo” membuka pemutar demo atau tampilan simulasi, bukan konten streaming sungguhan.
- Beranda dan katalog menampilkan keadaan kosong atau pesan yang sesuai saat tidak ada hasil.

### Panel admin

- Rute admin memiliki navigasi khusus dan tautan kembali ke halaman public.
- Dashboard menampilkan jumlah judul, jumlah film, jumlah series, dan jumlah judul unggulan.
- Halaman katalog admin menampilkan daftar judul beserta aksi tambah, edit, dan hapus.
- Form tambah/edit mencakup judul, tipe, sinopsis, URL poster, URL backdrop, genre, tahun rilis, rating, durasi, pemeran, dan status unggulan.
- Penghapusan meminta konfirmasi.
- Akses admin menggunakan login demo sederhana atau gerbang demo, tanpa autentikasi backend.

## 5. Rute

| Rute                      | Fungsi                  |
| ------------------------- | ----------------------- |
| `/`                       | Beranda public          |
| `/catalog`                | Katalog dan filter      |
| `/title/[id]`             | Detail film atau series |
| `/favorites`              | Daftar favorit          |
| `/watch/[id]`             | Pemutar demo            |
| `/admin`                  | Dashboard admin         |
| `/admin/titles`           | Pengelolaan katalog     |
| `/admin/titles/new`       | Tambah judul            |
| `/admin/titles/[id]/edit` | Edit judul              |
| `/admin/login`            | Login demo admin        |

## 6. Data dan penyimpanan

Setiap judul memiliki setidaknya:

- `id`

- `title`

- `type` (`movie` atau `series`)

- `synopsis`

- `posterUrl`

- `backdropUrl`

- `genres`

- `releaseYear`

- `rating`

- `duration` (opsional)

- `cast`

- `featured`

- `popularity`

- `seasons` dan `episodes` (opsional, untuk series)

- Katalog awal berasal dari data dummy lokal.

- Saat pertama kali aplikasi dibuka, data awal disalin ke localStorage jika belum ada.

- Perubahan dari admin disimpan di localStorage dan digunakan oleh panel public.

- Favorit disimpan sebagai daftar ID judul di localStorage.

- Akses localStorage dilakukan di sisi browser, bukan saat server merender halaman.

- Data hanya tersimpan pada browser dan perangkat yang sama.

## 7. Arah visual

- Nuansa gelap, sinematik, dan modern.
- Latar hitam kebiruan atau abu-abu gelap; teks utama putih; teks pendukung abu-abu.
- Gunakan satu warna aksen, misalnya merah koral.
- Poster menjadi elemen visual utama.
- Hero memakai gambar backdrop dengan gradasi gelap agar teks tetap terbaca.
- Tata letak responsif untuk ponsel, tablet, dan desktop.
- Admin tetap menggunakan sistem warna yang sama, dengan navigasi dan tabel yang mudah dibaca.

## 8. Komponen yang disarankan

**Public:** `Header`, `HeroBanner`, `ContentRow`, `MovieCard`, `GenreList`, `SearchBar`, `CatalogFilters`, `TitleDetails`, `EpisodeList`, `VideoPlayerDemo`, `Footer`.

**Admin:** `AdminSidebar`, `AdminHeader`, `StatCard`, `TitleTable`, `TitleForm`, `DeleteConfirmDialog`.

Gunakan ulang `MovieCard` di beranda, katalog, favorit, dan rekomendasi.

## 9. Di luar cakupan versi pertama

- Hosting dan streaming video sungguhan.
- Pembayaran atau langganan.
- Akun pengguna dan autentikasi backend.
- Sinkronisasi data antarperangkat.
- Database dan API eksternal.
- Moderasi atau unggah file poster ke server.

## 10. Kriteria penerimaan

- Pengunjung dapat membuka beranda, katalog, detail judul, favorit, dan halaman demo pemutar.
- Pencarian dan filter katalog bekerja pada data yang tersedia.
- Pengunjung dapat menyimpan dan menghapus favorit.
- Admin demo dapat menambah, mengedit, dan menghapus judul.
- Perubahan katalog tetap terlihat setelah halaman dimuat ulang pada browser yang sama.
- Judul unggulan yang dipilih admin tampil sebagai konten unggulan di beranda.
- Layout dapat digunakan pada layar ponsel dan desktop.
- Rute yang memakai ID tidak valid menampilkan keadaan tidak ditemukan yang jelas.
