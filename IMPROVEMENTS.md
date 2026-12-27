# Moviesta — Catatan Improvement

> Hasil review kode pada 26 Desember 2026. Temuan berasal dari membaca kode dan belum diuji di browser.
> Saat review: `tsc`, `lint`, dan `build` lolos, `npm audit` 0 kerentanan.

## Rencana perubahan

**Keputusan:** data dummy diganti data film asli, dan panel admin menjadi **kurator**: admin mencari film/series, lalu memilih mana yang tampil di katalog dan mana yang jadi unggulan. Form isi manual dihapus.

**Sumber data:** TMDB (gratis untuk non-komersial). Migrasi selesai 26 Desember 2026.

### Tampilan baru (gaya "Chill")

- [x] Beranda, header, dan footer
- [x] Katalog, detail, dan favorit
- [x] Pemutar dan panel admin (dikerjakan bersama migrasi TMDB)
- [x] Badge batas usia dan "Episode Baru" (butuh data TMDB)

### Langkah pengerjaan

- [x] A. Buat akun TMDB dan simpan API key di `.env.local` (dilakukan pemilik proyek; jangan di-commit)
- [x] B. Buat modul TMDB di sisi server: pencarian, detail, season/episode, trailer; bahasa Indonesia dengan cadangan bahasa Inggris
- [x] C. Sesuaikan tipe data dan rute; ID film dan series di TMDB terpisah, jadi tipe harus ikut disimpan (misalnya `movie-123`, `tv-123`)
- [x] D. Siapkan daftar kurasi awal di repo untuk pengunjung baru; perubahan admin disimpan di localStorage
- [x] E. Ubah panel admin: cari di TMDB, tambah/keluarkan dari katalog, tandai unggulan; hapus `TitleForm`
- [x] F. Sambungkan beranda, katalog, detail, dan favorit ke data baru; pakai kunci localStorage baru karena ID lama tidak berlaku
- [x] G. Ganti pemutar demo dengan trailer asli, dengan tampilan khusus jika trailer tidak ada
- [x] H. Tampilkan logo dan keterangan TMDB di footer/halaman Tentang
- [x] I. Perbarui PRD (API eksternal saat ini tercatat di luar cakupan)

### Batasan

- Kurasi admin hanya terlihat di browser yang sama sampai ada database.
- Syarat TMDB: non-komersial, wajib atribusi, cache maksimal 6 bulan, tidak boleh untuk fitur AI. Info ketersediaan layanan streaming wajib mencantumkan JustWatch.
- Film penuh tidak tersedia, hanya trailer.

### Dampak ke daftar di bawah

- Nomor 1, 2, dan 17 (bagian form) selesai dengan dihapusnya `TitleForm`.
- Nomor 3, 4, 5, dan 6 tetap perlu ditangani, tetapi untuk data kurasi.
- Nomor 14 lebih mudah karena data film tersedia di server.

Path file pada item lama merujuk ke kode sebelum migrasi. Item yang belum dicentang masih berlaku.

## Prioritas 1: Bug

- [x] 1. Edit series menghapus season selain season pertama dan mengganti nama season menjadi "Season 1" — `src/components/admin/TitleForm.tsx`
- [x] 2. Episode tidak bisa dihapus semua karena data lama dipakai lagi — `src/components/admin/TitleForm.tsx`
- [x] 3. Katalog yang sengaja dikosongkan terisi data awal lagi setelah reload — `src/lib/storage.ts`
- [x] 4. "Reset Data Awal" berjalan tanpa konfirmasi, dan ID favorit dari judul yang hilang tertinggal sehingga angka badge bisa salah — `src/components/admin/AdminTitlesClient.tsx`, `src/context/MoviestaContext.tsx`
- [x] 5. Dua tab bisa saling menimpa data karena tidak ada listener `storage` — `src/context/MoviestaContext.tsx`
- [x] 6. Gagal menyimpan ke localStorage tidak diberitahukan ke pengguna — `src/lib/storage.ts`

## Prioritas 2: Pengalaman pengguna

- [x] 7. Filter katalog tidak masuk ke URL: hilang saat kembali dari detail, tidak bisa dibagikan, dan pencarian ulang kata yang sama dari header bisa tidak berefek — `src/app/(public)/catalog/page.tsx`
- [x] 8. Arti "terbaru" tidak konsisten: beranda memakai `createdAt`, katalog memakai `releaseYear`
- [x] 9. Rekomendasi hanya 5 judul pertama dengan genre sama; urutkan menurut jumlah genre yang cocok, lalu popularitas — `src/app/(public)/title/[id]/page.tsx`
- [x] 10. Pencarian katalog hanya mencocokkan judul; tambahkan pemeran dan genre — `src/lib/search.ts`
- [x] 11. Pemutar demo berjalan sekitar 4x waktu nyata, diganti pemutar trailer YouTube — `src/components/VideoPlayerDemo.tsx`

## Prioritas 3: Performa dan SEO

- [x] 12. Gambar belum dioptimalkan (backdrop sampai 832 KB, poster 600px untuk tampilan 40px di tabel admin); selesai dengan ukuran gambar dari TMDB lewat `srcset` — `src/components/SafeImage.tsx`
- [x] 13. Hero baru muncul setelah JavaScript aktif dan gambarnya dimuat `lazy`; prioritaskan gambar pertama — `src/app/(public)/page.tsx`, `src/components/HeroBanner.tsx`
- [ ] 14. Semua halaman memakai metadata yang sama; judul, Open Graph per film, dan status 404 sudah ada; sisa: sitemap

## Prioritas 4: Aksesibilitas

- [x] 15. Dialog hapus dan sidebar mobile admin belum mendukung Escape dan belum menahan fokus
- [x] 16. Hero: jeda hanya saat hover, mengabaikan `prefers-reduced-motion`, slide tersembunyi masih bisa difokus, dan ada beberapa `<h1>` — `src/components/HeroBanner.tsx`
- [x] 17. Pesan error dan label episode belum terhubung ke input — `src/components/admin/TitleForm.tsx`

## Prioritas 5: Kualitas kode

- [ ] 18. Tes dan CI sudah ada untuk `search`, `catalogFilters`, `rows`, dan `storage`; sisa: `tmdb`
- [x] 19. Belum ada `error.tsx` dan validasi isi localStorage; satu data rusak bisa membuat halaman crash
- [x] 20. Warna ditulis langsung lebih dari 100 kali (misalnya `bg-[#121722]`); pakai token di `src/app/globals.css`
- [ ] 21. README sudah ditulis ulang; sisa: lima SVG bawaan di `public/` tidak terpakai

## Ide pengembangan berikutnya

- [ ] Database dan login sungguhan (misalnya Supabase)
- [x] Trailer YouTube
- [x] Fitur "Lanjutkan Menonton" (tersimpan di localStorage)
