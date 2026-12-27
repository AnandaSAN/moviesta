# Moviesta

Katalog film dan series bergaya platform streaming, dibuat sebagai proyek portofolio front end. Data film, poster, dan trailer berasal dari TMDB.

**[Lihat situsnya →](https://moviesta-nine.vercel.app)**

[![CI](https://github.com/AnandaSAN/moviesta/actions/workflows/ci.yml/badge.svg)](https://github.com/AnandaSAN/moviesta/actions/workflows/ci.yml)

![Beranda Moviesta dengan banner film unggulan](docs/screenshots/home.jpg)

## Yang bisa dilakukan

- Menjelajahi film dan series lewat banner unggulan dan baris poster yang bisa digeser
- Mencari judul, pemeran, genre, atau tahun dari halaman publik mana pun
- Menyaring katalog menurut tipe, genre, tahun rilis, dan rating
- Melihat detail judul, termasuk season dan episode untuk series
- Menonton trailer, lalu melanjutkannya dari posisi terakhir
- Menyimpan judul ke Daftar Saya
- Mengatur isi katalog lewat panel admin demo

| Katalog | Detail |
| --- | --- |
| ![Katalog yang diurutkan menurut rating](docs/screenshots/catalog.jpg) | ![Halaman detail series dengan daftar episode](docs/screenshots/detail.jpg) |

<p align="center">
  <img src="docs/screenshots/mobile.jpg" alt="Beranda dan halaman detail di layar ponsel" width="600">
</p>

## Keputusan front end

**Filter tersimpan di URL.** Hasil saringan bisa dibagikan dan tidak hilang saat kembali dari halaman detail. Contohnya [katalog menurut rating](https://moviesta-nine.vercel.app/catalog?sort=rating). Kode: [`filterUrl.ts`](src/lib/filterUrl.ts)

**Pencarian yang memaklumi cara orang mengetik.** "spiderman" tetap menemukan "Spider-Man", dan aksen serta apostrof diabaikan. Judul yang paling cocok muncul lebih dulu. Kode: [`search.ts`](src/lib/search.ts)

**Bisa dipakai dengan keyboard.** Tekan `/` atau `Ctrl+K` untuk mencari, tombol panah untuk memilih, dan `Esc` untuk menutup. Panel memakai elemen `<dialog>` bawaan browser, sehingga fokus terjaga tanpa library tambahan. Kode: [`SearchDialog.tsx`](src/components/SearchDialog.tsx), [`ModalDialog.tsx`](src/components/ModalDialog.tsx)

**Banner yang tidak mengganggu.** Pergantian otomatis berhenti saat banner disorot atau difokus, dan tidak berjalan jika pengguna memilih *reduced motion*. Kode: [`HeroBanner.tsx`](src/components/HeroBanner.tsx)

**Gambar sesuai ukuran layar.** Browser memilih ukuran lewat `srcset`, gambar utama diprioritaskan, dan ada tampilan pengganti jika gambar gagal dimuat. Kode: [`SafeImage.tsx`](src/components/SafeImage.tsx)

**Data lokal tetap sinkron.** Favorit, riwayat tontonan, dan kurasi disimpan di `localStorage`, dibaca dengan `useSyncExternalStore`, dan ikut berubah di tab lain yang terbuka. Kode: [`MoviestaContext.tsx`](src/context/MoviestaContext.tsx)

## Teknologi

- [Next.js 16](https://nextjs.org) (App Router, Cache Components) dan React 19
- TypeScript
- Tailwind CSS 4
- [Lucide](https://lucide.dev) untuk ikon
- [Vitest](https://vitest.dev) untuk tes, dijalankan otomatis dengan GitHub Actions
- [TMDB API](https://developer.themoviedb.org), dipanggil dari server supaya token tidak sampai ke browser

## Batasan

Proyek ini berfokus pada antarmuka, jadi tidak memakai database atau akun pengguna.

- Hanya trailer yang tersedia, bukan film penuh.
- Login di [`/admin`](https://moviesta-nine.vercel.app/admin) adalah simulasi tanpa kata sandi. Perubahan katalog hanya terlihat di browser yang dipakai.
- Katalog bawaan untuk semua pengunjung diatur di [`curation.ts`](src/data/curation.ts).

## Menjalankan di komputer sendiri

1. Pasang dependensi:

   ```bash
   npm install
   ```

2. Buat akun di [TMDB](https://www.themoviedb.org), lalu salin **API Read Access Token** dari halaman [pengaturan API](https://www.themoviedb.org/settings/api).

3. Buat file `.env.local` di folder proyek:

   ```
   TMDB_ACCESS_TOKEN=token_anda
   ```

   File ini tidak ikut ter-commit. Jangan memakai awalan `NEXT_PUBLIC_`, karena token akan terlihat di browser.

4. Jalankan server pengembangan, lalu buka [http://localhost:3000](http://localhost:3000):

   ```bash
   npm run dev
   ```

Token juga dibutuhkan saat `npm run build`.

### Pemeriksaan

```bash
npm test
npm run lint
npm run typecheck
```

Tes mencakup pencarian, filter, pembagian baris poster, dan penyimpanan lokal. Semua perintah ini berjalan tanpa token TMDB.

## Atribusi

This website uses TMDB and the TMDB APIs but is not endorsed, certified, or otherwise approved by TMDB. API TMDB hanya boleh dipakai untuk proyek non-komersial. Poster dan gambar film di screenshot adalah milik pemegang haknya masing-masing.
