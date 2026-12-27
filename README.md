# Moviesta

Katalog film dan series bergaya platform streaming, dibuat sebagai proyek portofolio dengan Next.js dan Tailwind CSS. Data film dan trailer berasal dari TMDB. Tidak ada film penuh yang diputar.

## Menjalankan proyek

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

## Panel admin

Buka `/admin`. Login-nya simulasi tanpa kata sandi. Di sana Anda bisa mencari judul di TMDB, menambahkannya ke katalog, dan memilih judul unggulan. Perubahan hanya tersimpan di browser yang dipakai. Katalog bawaan untuk semua pengunjung diatur di `src/data/curation.ts`.

## Atribusi

This website uses TMDB and the TMDB APIs but is not endorsed, certified, or otherwise approved by TMDB. API TMDB hanya boleh dipakai untuk proyek non-komersial.
