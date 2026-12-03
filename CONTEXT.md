\# Project Context: Simulasi CAT SKD CPNS 2026



\## 1. Domain \& Regulasi (KepmenPANRB No. 674 Tahun 2026)

Aplikasi web simulasi ujian SKD CPNS berbasis CAT BKN mengacu pada tren soal 5 tahun terakhir (2021–2026) dan kisi-kisi terbaru 2026.



\### Struktur \& Passing Grade (Kategori Umum)

\- \*\*TWK (Tes Wawasan Kebangsaan):\*\* 30 soal | Benar: +5, Salah/Kosong: 0 | Passing Grade: 65 | Maks: 150

\- \*\*TIU (Tes Intelegensia Umum):\*\* 35 soal | Benar: +5, Salah/Kosong: 0 | Passing Grade: 80 | Maks: 175

\- \*\*TKP (Tes Karakteristik Pribadi):\*\* 45 soal | Skala: 1–5, Kosong: 0 | Passing Grade: 166 | Maks: 225

\- \*\*Total:\*\* 110 soal | Durasi: 100 menit (130 menit khusus disabilitas netra) | Wajib lolos tiap subtes.



\### Fokus Materi \& Perubahan Utama 2026

\- \*\*TWK:\*\* Dominan studi kasus HOTS (bukan hafalan pasal). Pembaruan nomenklatur \*Empat Konsensus Kebangsaan\* dan \*Bahasa Indonesia\* (fokus evaluasi \& refleksi informasi/literasi panjang).

\- \*\*TIU:\*\* Numerik \& verbal berbasis soal cerita kompleks. \*\*Perubahan besar di Figural:\*\* tipe \*Ketidaksamaan\* dihapus dan diganti \*\*Penalaran Matriks\*\* (bersama Serial \& Analogi).

\- \*\*TKP:\*\* Mengacu \*Core Values\* BerAKHLAK dan Anti-Radikalisme. \*\*Pembaruan 2026:\*\* aspek TIK diperluas menjadi \*\*Adaptasi terhadap Perkembangan TIK\*\*.



\## 2. Status Implementasi Saat Ini

File baseline: `simulasi-cat-cpns-2026.html` (single-file HTML/CSS/JS).

Fitur yang sudah ada:

\- Landing page dengan 4 mode: Simulasi Mini (15 soal) serta latihan per subtes (TWK, TIU, TKP).

\- Antarmuka CAT: countdown timer, tombol Ragu-ragu, panel navigasi nomor soal berkode warna, modal konfirmasi selesai.

\- 15 soal HOTS 2026, termasuk visual SVG untuk TIU Figural Serial \& Penalaran Matriks 3x3, serta bobot unik 1–5 untuk TKP.

\- Halaman hasil, kalkulasi kelulusan proporsional per subtes, dan filter pembahasan.



\## 3. Arah Pengembangan Selanjutnya (Opsional)

\- Refactor dari single-file HTML ke proyek modular (mis. React/Vite/Next.js + Tailwind).

\- Pisahkan bank soal ke JSON/database agar mudah diperluas hingga skala penuh 110 soal.

\- Tambahkan fitur acak soal/opsi, penyimpanan riwayat tryout (localStorage/DB), dan ekspor hasil PDF.

