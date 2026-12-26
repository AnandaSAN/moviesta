# Moviesta — Catatan Improvement

> Hasil review kode pada 26 Desember 2026. Temuan berasal dari membaca kode dan belum diuji di browser.
> Saat review: `tsc`, `lint`, dan `build` lolos, `npm audit` 0 kerentanan.

## Rencana perubahan

**Keputusan:** data dummy diganti data film asli, dan panel admin menjadi **kurator**: admin mencari film/series, lalu memilih mana yang tampil di katalog dan mana yang jadi unggulan. Form isi manual dihapus.

**Usulan sumber data:** TMDB (gratis untuk non-komersial).

### Tampilan baru (gaya "Chill")

- [x] Beranda, header, dan footer
- [x] Katalog, detail, dan favorit
- [ ] Pemutar dan panel admin (dikerjakan bersama migrasi TMDB)
- [ ] Badge batas usia dan "Episode Baru" (butuh data TMDB)

### Langkah pengerjaan

- [ ] A. Buat akun TMDB dan simpan API key di `.env.local` (dilakukan pemilik proyek; jangan di-commit)
- [ ] B. Buat modul TMDB di sisi server: pencarian, detail, season/episode, trailer; bahasa Indonesia dengan cadangan bahasa Inggris
- [ ] C. Sesuaikan tipe data dan rute; ID film dan series di TMDB terpisah, jadi tipe harus ikut disimpan (misalnya `movie-123`, `tv-123`)
- [ ] D. Siapkan daftar kurasi awal di repo untuk pengunjung baru; perubahan admin disimpan di localStorage
- [ ] E. Ubah panel admin: cari di TMDB, tambah/keluarkan dari katalog, tandai unggulan; hapus `TitleForm`
- [ ] F. Sambungkan beranda, katalog, detail, dan favorit ke data baru; pakai kunci localStorage baru karena ID lama tidak berlaku
- [ ] G. Ganti pemutar demo dengan trailer asli, dengan tampilan khusus jika trailer tidak ada
- [ ] H. Tampilkan logo dan keterangan TMDB di footer/halaman Tentang
- [ ] I. Perbarui PRD (API eksternal saat ini tercatat di luar cakupan)

### Batasan

- Kurasi admin hanya terlihat di browser yang sama sampai ada database.
- Syarat TMDB: non-komersial, wajib atribusi, cache maksimal 6 bulan, tidak boleh untuk fitur AI. Info ketersediaan layanan streaming wajib mencantumkan JustWatch.
- Film penuh tidak tersedia, hanya trailer.

### Dampak ke daftar di bawah

- Nomor 1, 2, dan 17 (bagian form) selesai dengan dihapusnya `TitleForm`.
- Nomor 3, 4, 5, dan 6 tetap perlu ditangani, tetapi untuk data kurasi.
- Nomor 14 lebih mudah karena data film tersedia di server.

Item bertanda **(tinjau ulang)** bisa berubah atau tidak relevan lagi jika data film asli dipakai.

## Prioritas 1: Bug

- [ ] 1. Edit series menghapus season selain season pertama dan mengganti nama season menjadi "Season 1" — `src/components/admin/TitleForm.tsx` **(tinjau ulang)**
- [ ] 2. Episode tidak bisa dihapus semua karena data lama dipakai lagi — `src/components/admin/TitleForm.tsx` **(tinjau ulang)**
- [ ] 3. Katalog yang sengaja dikosongkan terisi data awal lagi setelah reload — `src/lib/storage.ts` **(tinjau ulang)**
- [ ] 4. "Reset Data Awal" berjalan tanpa konfirmasi, dan ID favorit dari judul yang hilang tertinggal sehingga angka badge bisa salah — `src/components/admin/AdminTitlesClient.tsx`, `src/context/MoviestaContext.tsx` **(tinjau ulang)**
- [ ] 5. Dua tab bisa saling menimpa data karena tidak ada listener `storage` — `src/context/MoviestaContext.tsx`
- [ ] 6. Gagal menyimpan ke localStorage tidak diberitahukan ke pengguna — `src/lib/storage.ts`

## Prioritas 2: Pengalaman pengguna

- [x] 7. Filter katalog tidak masuk ke URL: hilang saat kembali dari detail, tidak bisa dibagikan, dan pencarian ulang kata yang sama dari header bisa tidak berefek — `src/app/(public)/catalog/page.tsx`
- [ ] 8. Arti "terbaru" tidak konsisten: beranda memakai `createdAt`, katalog memakai `releaseYear`
- [ ] 9. Rekomendasi hanya 5 judul pertama dengan genre sama; urutkan menurut jumlah genre yang cocok, lalu popularitas — `src/app/(public)/title/[id]/page.tsx` **(tinjau ulang)**
- [ ] 10. Pencarian katalog hanya mencocokkan judul; tambahkan pemeran dan genre **(tinjau ulang)**
- [ ] 11. Pemutar demo berjalan sekitar 4x waktu nyata, serta belum punya fullscreen dan tombol episode berikutnya — `src/components/VideoPlayerDemo.tsx` **(tinjau ulang)**

## Prioritas 3: Performa dan SEO

- [ ] 12. Gambar belum dioptimalkan (backdrop sampai 832 KB, poster 600px untuk tampilan 40px di tabel admin); pertimbangkan `next/image` dengan domain yang diatur — `src/components/SafeImage.tsx`
- [x] 13. Hero baru muncul setelah JavaScript aktif dan gambarnya dimuat `lazy`; prioritaskan gambar pertama — `src/app/(public)/page.tsx`, `src/components/HeroBanner.tsx`
- [ ] 14. Semua halaman memakai metadata yang sama; tambahkan judul dan Open Graph per film, sitemap, dan status 404

## Prioritas 4: Aksesibilitas

- [ ] 15. Dialog hapus dan sidebar mobile admin belum mendukung Escape dan belum menahan fokus
- [x] 16. Hero: jeda hanya saat hover, mengabaikan `prefers-reduced-motion`, slide tersembunyi masih bisa difokus, dan ada beberapa `<h1>` — `src/components/HeroBanner.tsx`
- [ ] 17. Pesan error dan label episode belum terhubung ke input — `src/components/admin/TitleForm.tsx`

## Prioritas 5: Kualitas kode

- [ ] 18. Belum ada tes dan CI; mulai dari `storage`, CRUD katalog, dan `TitleForm`
- [ ] 19. Belum ada `error.tsx` dan validasi isi localStorage; satu data rusak bisa membuat halaman crash
- [ ] 20. Warna ditulis langsung lebih dari 100 kali (misalnya `bg-[#121722]`); pakai token di `src/app/globals.css`
- [ ] 21. README masih bawaan Next.js, dan lima SVG bawaan di `public/` tidak terpakai

## Ide pengembangan berikutnya

- [ ] Database dan login sungguhan (misalnya Supabase)
- [ ] Trailer YouTube
- [x] Fitur "Lanjutkan Menonton" (tersimpan di localStorage)
