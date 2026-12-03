import { makeBinaryOptions, type SeedQuestion } from "./types";

/**
 * Batch 2 — 35 Soal HOTS TIU Tambahan (TIU-036 s.d. TIU-070)
 * Mencakup: Verbal (Analogi, Silogisme, Penalaran Analitis),
 * Numerik (Berhitung, Perbandingan Kuantitatif, Deret Angka, Soal Cerita),
 * dan 7 Soal Figural SVG Baru (Analogi, Serial, & Matriks 3x3).
 */
export const TIU_QUESTIONS_BATCH_2: SeedQuestion[] = [
  // -------------------- VERBAL: ANALOGI (TIU-036 s.d. TIU-039) --------------------
  {
    code: "TIU-036",
    subtest: "TIU",
    topic: "Verbal (Analogi)",
    prompt:
      "SEISMOGRAF : GEMPA BUMI = ...\n\nPilihlah pasangan kata yang memiliki hubungan analogis paling tepat!",
    options: makeBinaryOptions(
      [
        { key: "A", text: "Barometer : Tekanan Udara" },
        { key: "B", text: "Kompas : Peta Dunia" },
        { key: "C", text: "Termometer : Demam Berdarah" },
        { key: "D", text: "Kalender : Jam Dinding" },
        { key: "E", text: "Teleskop : Astronot" },
      ],
      "A"
    ),
    explanation:
      "Hubungan analoginya adalah 'alat ukur/pendeteksi : fenomena/besaran alam yang diukur'. Seismograf mendeteksi gempa bumi sebagaimana Barometer mengukur tekanan udara.\n\nCara Cepat: Buat kalimat 'Alat [1] digunakan untuk mengukur [2]'. Termometer mengukur suhu (bukan penyakit demam berdarah), Kompas menentukan arah (bukan peta) → hanya 'Barometer : Tekanan Udara' yang tepat.",
  },
  {
    code: "TIU-037",
    subtest: "TIU",
    topic: "Verbal (Analogi)",
    prompt:
      "KONSTITUSI : NEGARA = ...\n\nPasangan kata dengan hubungan paling setara adalah...",
    options: makeBinaryOptions(
      [
        { key: "A", text: "Anggaran Dasar : Organisasi" },
        { key: "B", text: "Karcis : Penumpang" },
        { key: "C", text: "Sertifikat : Peserta" },
        { key: "D", text: "Ijazah : Universitas" },
        { key: "E", text: "Resep : Apoteker" },
      ],
      "A"
    ),
    explanation:
      "Konstitusi merupakan hukum dasar tertinggi yang mengatur penyelenggaraan negara, sebagaimana Anggaran Dasar merupakan aturan fundamental tertinggi yang mengatur organisasi.\n\nCara Cepat: Jembatan kata: '[1] adalah aturan dasar tertinggi milik [2]'. Langsung eliminasi dokumen individual (karcis, sertifikat, ijazah, resep) → tersisa 'Anggaran Dasar : Organisasi'.",
  },
  {
    code: "TIU-038",
    subtest: "TIU",
    topic: "Verbal (Analogi)",
    prompt:
      "ARSIPARIS : DOKUMEN : PERKANTORAN = ...\n\nPola hubungan tiga kata yang paling sesuai adalah...",
    options: makeBinaryOptions(
      [
        { key: "A", text: "Pustakawan : Buku : Perpustakaan" },
        { key: "B", text: "Nelayan : Perahu : Pelabuhan" },
        { key: "C", text: "Dokter : Stetoskop : Apotek" },
        { key: "D", text: "Petani : Traktor : Pasar" },
        { key: "E", text: "Masinis : Tiket : Stasiun" },
      ],
      "A"
    ),
    explanation:
      "Polanya adalah 'profesi pengelola koleksi : objek yang dikelola/dikatalogkan : tempat kerjanya'. Arsiparis mengelola dokumen di perkantoran, sebagaimana Pustakawan mengelola buku di perpustakaan.\n\nCara Cepat: Cek kecocokan tempat kerja di kata ke-3: Dokter bukan di Apotek, Petani bukan di Pasar, Masinis tidak mengelola Tiket → langsung cocok ke 'Pustakawan : Buku : Perpustakaan'.",
  },
  {
    code: "TIU-039",
    subtest: "TIU",
    topic: "Verbal (Analogi)",
    prompt:
      "FOTOSINTESIS menghasilkan OKSIGEN, sebagaimana FERMENTASI ragi pada adonan roti menghasilkan ...",
    options: makeBinaryOptions(
      [
        { key: "A", text: "Karbon dioksida yang membuat adonan mengembang" },
        { key: "B", text: "Nitrogen cair yang membekukan adonan" },
        { key: "C", text: "Klorofil yang memberi warna hijau" },
        { key: "D", text: "Ozon yang melindungi permukaan tepung" },
        { key: "E", text: "Helium yang meringankan berat loyang" },
      ],
      "A"
    ),
    explanation:
      "Analogi proses biologis dan gas produknya: fotosintesis menghasilkan oksigen, sedangkan fermentasi ragi pada adonan roti menghasilkan gas karbon dioksida (CO₂) yang membuat roti mengembang.\n\nCara Cepat: Kata kunci 'ragi roti' selalu berpasangan dengan pelepasan gas CO₂ (karbon dioksida) penyebab adonan mengembang.",
  },

  // -------------------- VERBAL: SILOGISME (TIU-040 s.d. TIU-044) --------------------
  {
    code: "TIU-040",
    subtest: "TIU",
    topic: "Verbal (Silogisme & Penalaran)",
    prompt:
      "Semua penerima beasiswa tugas belajar wajib menandatangani ikatan dinas.\nSebagian pegawai di Bagian Perencanaan adalah penerima beasiswa tugas belajar.\n\nKesimpulan yang pasti benar adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Semua pegawai di Bagian Perencanaan wajib menandatangani ikatan dinas.",
        },
        {
          key: "B",
          text: "Sebagian pegawai di Bagian Perencanaan wajib menandatangani ikatan dinas.",
        },
        {
          key: "C",
          text: "Semua yang menandatangani ikatan dinas berasal dari Bagian Perencanaan.",
        },
        {
          key: "D",
          text: "Sebagian penerima beasiswa tugas belajar tidak wajib menandatangani ikatan dinas.",
        },
        {
          key: "E",
          text: "Tidak ada pegawai di Bagian Perencanaan yang bebas dari ikatan dinas.",
        },
      ],
      "B"
    ),
    explanation:
      "Dari premis universal (Semua A adalah B) dan premis partikular (Sebagian C adalah A), kesimpulan sahihnya adalah partikular: Sebagian C adalah B (Sebagian pegawai Bagian Perencanaan wajib menandatangani ikatan dinas).\n\nCara Cepat: Rumus 'Semua + Sebagian = Sebagian'. Coret frasa berulang ('penerima beasiswa tugas belajar'), langsung gabungkan sisa kata menjadi 'Sebagian pegawai di Bagian Perencanaan wajib menandatangani ikatan dinas'.",
  },
  {
    code: "TIU-041",
    subtest: "TIU",
    topic: "Verbal (Silogisme & Penalaran)",
    prompt:
      "Jika kualitas udara di kota berada pada kategori tidak sehat, maka pemerintah kota memberlakukan imbauan kerja dari rumah.\nHari ini pemerintah kota tidak memberlakukan imbauan kerja dari rumah.\n\nKesimpulan yang tepat adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Kualitas udara di kota hari ini tidak berada pada kategori tidak sehat.",
        },
        {
          key: "B",
          text: "Kualitas udara di kota hari ini sangat buruk namun diabaikan.",
        },
        {
          key: "C",
          text: "Sebagian warga kota tetap bekerja dari rumah hari ini.",
        },
        {
          key: "D",
          text: "Pemerintah kota akan memberlakukan kerja dari rumah besok pagi.",
        },
        {
          key: "E",
          text: "Tidak ada hubungan antara kualitas udara dan imbauan kerja dari rumah.",
        },
      ],
      "A"
    ),
    explanation:
      "Modus tollens: P → Q dan ~Q menghasilkan ~P. Jadi kualitas udara di kota hari ini tidak berada pada kategori tidak sehat.\n\nCara Cepat: Jika 'Sebab → Akibat' namun 'Akibat TIDAK terjadi', maka langsung simpulkan 'Sebab TIDAK terjadi' (kualitas udara tidak berada pada kategori tidak sehat).",
  },
  {
    code: "TIU-042",
    subtest: "TIU",
    topic: "Verbal (Silogisme & Penalaran)",
    prompt:
      "Tidak ada peserta ujian yang membawa perangkat komunikasi ke ruang CAT yang diperbolehkan melanjutkan ujian.\nSemua peserta yang duduk di Ruang Melati diperbolehkan melanjutkan ujian.\n\nKesimpulan yang sahih adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Sebagian peserta di Ruang Melati membawa perangkat komunikasi yang dimatikan.",
        },
        {
          key: "B",
          text: "Tidak ada peserta di Ruang Melati yang membawa perangkat komunikasi ke ruang CAT.",
        },
        {
          key: "C",
          text: "Semua peserta yang tidak membawa perangkat komunikasi duduk di Ruang Melati.",
        },
        {
          key: "D",
          text: "Ruang Melati tidak dilengkapi detektor logam.",
        },
        {
          key: "E",
          text: "Sebagian peserta yang diperbolehkan melanjutkan ujian bukan peserta CAT.",
        },
      ],
      "B"
    ),
    explanation:
      "Premis 1: Bawa perangkat → ~Lanjut ujian (kontraposisi: Lanjut ujian → ~Bawa perangkat). Premis 2: Semua Ruang Melati → Lanjut ujian. Maka Semua Ruang Melati → ~Bawa perangkat (tidak ada peserta di Ruang Melati yang membawa perangkat komunikasi).\n\nCara Cepat: Coret frasa penghubung 'diperbolehkan melanjutkan ujian' di kedua premis. Gabungkan 'Tidak ada' + 'peserta Ruang Melati' + 'membawa perangkat komunikasi'.",
  },
  {
    code: "TIU-043",
    subtest: "TIU",
    topic: "Verbal (Silogisme & Penalaran)",
    prompt:
      "Jika anggaran infrastruktur digital disetujui, maka layanan desa akan terhubung serat optik atau satelit.\nAnggaran infrastruktur digital telah disetujui, tetapi wilayah Desa Suka Makmur tidak dapat dijangkau serat optik.\n\nKesimpulan yang tepat adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Desa Suka Makmur tidak akan mendapatkan layanan internet sama sekali.",
        },
        {
          key: "B",
          text: "Layanan Desa Suka Makmur akan terhubung menggunakan satelit.",
        },
        {
          key: "C",
          text: "Anggaran infrastruktur digital untuk Desa Suka Makmur dibatalkan.",
        },
        {
          key: "D",
          text: "Semua desa lain juga pasti menggunakan satelit.",
        },
        {
          key: "E",
          text: "Desa Suka Makmur terhubung serat optik sekaligus satelit.",
        },
      ],
      "B"
    ),
    explanation:
      "Gabungan modus ponens dan silogisme disjungtif: P → (Q ∨ R), P benar maka (Q ∨ R) benar. Karena ~Q (tidak terjangkau serat optik), maka R pasti benar (terhubung menggunakan satelit).\n\nCara Cepat: Syarat terpenuhi → pasti pilih salah satu ('serat optik ATAU satelit'). Karena 'serat optik' dicoret, langsung pilih sisanya: 'menggunakan satelit'.",
  },
  {
    code: "TIU-044",
    subtest: "TIU",
    topic: "Verbal (Silogisme & Penalaran)",
    prompt:
      "Semua inovasi pelayanan publik yang masuk Top 10 Nasional telah melalui uji coba minimal satu tahun.\nAplikasi 'SiCepatLayan' baru diluncurkan empat bulan lalu.\n\nKesimpulan yang paling tepat adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Aplikasi 'SiCepatLayan' belum termasuk inovasi yang masuk Top 10 Nasional.",
        },
        {
          key: "B",
          text: "Aplikasi 'SiCepatLayan' pasti akan masuk Top 10 Nasional delapan bulan lagi.",
        },
        {
          key: "C",
          text: "Aplikasi 'SiCepatLayan' tidak bermanfaat bagi masyarakat.",
        },
        {
          key: "D",
          text: "Semua aplikasi yang berusia lebih dari satu tahun pasti masuk Top 10 Nasional.",
        },
        {
          key: "E",
          text: "Sebagian inovasi Top 10 Nasional berusia di bawah enam bulan.",
        },
      ],
      "A"
    ),
    explanation:
      "Syarat perlu untuk masuk Top 10 Nasional adalah telah melalui uji coba minimal 1 tahun (12 bulan). Karena 'SiCepatLayan' baru berusia 4 bulan (~Q), maka belum termasuk Top 10 Nasional (~P).\n\nCara Cepat: Cek batas angka saja: syarat minimal 12 bulan, usia baru 4 bulan (tidak memenuhi syarat) → langsung simpulkan 'belum termasuk inovasi Top 10 Nasional'.",
  },

  // -------------------- VERBAL: PENALARAN ANALITIS (TIU-045 s.d. TIU-048) --------------------
  {
    code: "TIU-045",
    subtest: "TIU",
    topic: "Verbal (Penalaran Analitis)",
    prompt:
      "Lima peserta wawancara (Rani, Soni, Tika, Umar, Vina) dipanggil bergantian dari urutan ke-1 hingga ke-5 dengan ketentuan:\n- Soni dipanggil pada urutan ke-1.\n- Vina dipanggil pada urutan ke-2.\n- Umar dipanggil tepat setelah Tika.\n- Rani tidak dipanggil pada urutan terakhir.\n\nSiapakah yang dipanggil pada urutan ke-4?",
    options: makeBinaryOptions(
      [
        { key: "A", text: "Rani" },
        { key: "B", text: "Soni" },
        { key: "C", text: "Tika" },
        { key: "D", text: "Umar" },
        { key: "E", text: "Vina" },
      ],
      "C"
    ),
    explanation:
      "Urutan 1 = Soni, 2 = Vina. Tersisa posisi 3, 4, 5 untuk Rani dan pasangan berurutan (Tika–Umar). Karena Rani bukan urutan ke-5 dan pasangan Tika–Umar harus bersebelahan, maka Rani = 3, Tika = 4, dan Umar = 5. Jadi urutan ke-4 adalah Tika.\n\nCara Cepat: Slot sisa hanya (3, 4, 5). Karena Rani tidak boleh di 5 dan Tika–Umar wajib dempet, Rani otomatis di 3 → pasangan [Tika, Umar] mengisi [4, 5] → urutan ke-4 = Tika.",
  },
  {
    code: "TIU-046",
    subtest: "TIU",
    topic: "Verbal (Penalaran Analitis)",
    prompt:
      "Dalam pengajuan lima proyek digitalisasi (A, B, C, D, E), diketahui perbandingan kebutuhan anggarannya:\n- Anggaran Proyek A lebih besar daripada Proyek B.\n- Anggaran Proyek C lebih kecil daripada Proyek D.\n- Anggaran Proyek E lebih besar daripada Proyek A.\n- Anggaran Proyek B lebih besar daripada Proyek D.\n\nProyek manakah yang membutuhkan anggaran TERENDAH KEDUA?",
    options: makeBinaryOptions(
      [
        { key: "A", text: "Proyek A" },
        { key: "B", text: "Proyek B" },
        { key: "C", text: "Proyek C" },
        { key: "D", text: "Proyek D" },
        { key: "E", text: "Proyek E" },
      ],
      "D"
    ),
    explanation:
      "Susun pertidaksamaan dari terbesar ke terkecil: E > A > B > D > C. Proyek dengan anggaran terendah adalah C, sehingga terendah kedua adalah Proyek D.\n\nCara Cepat: Yang ditanya 'terendah kedua', jadi cukup fokus pada sisi kecil: C < D < B → ujung terkecil C, tepat di atasnya adalah D.",
  },
  {
    code: "TIU-047",
    subtest: "TIU",
    topic: "Verbal (Penalaran Analitis)",
    prompt:
      "Empat petugas loket (F, G, H, I) dijadwalkan piket jaga masing-masing tepat satu hari dari Senin sampai Kamis:\n- I bertugas piket pada hari Kamis.\n- G bertugas tepat satu hari sebelum H.\n- F tidak bertugas pada hari Senin.\n\nSiapakah petugas yang bertugas piket pada hari Rabu?",
    options: makeBinaryOptions(
      [
        { key: "A", text: "F" },
        { key: "B", text: "G" },
        { key: "C", text: "H" },
        { key: "D", text: "I" },
        { key: "E", text: "F atau H" },
      ],
      "A"
    ),
    explanation:
      "Kamis = I. Sisa hari adalah Senin, Selasa, Rabu untuk F dan pasangan berurutan G–H. Jika G=Selasa dan H=Rabu, maka F terpaksa di hari Senin (melanggar aturan). Maka satu-satunya susunan valid adalah Senin=G, Selasa=H, Rabu=F, Kamis=I. Jadi Rabu dijaga F.\n\nCara Cepat: Tersisa [Sen, Sel, Rab] untuk F dan blok [G-H]. Karena F dilarang di Senin, blok [G-H] wajib mengambil Senin–Selasa → tersisa Rabu = F.",
  },
  {
    code: "TIU-048",
    subtest: "TIU",
    topic: "Verbal (Penalaran Analitis)",
    prompt:
      "Sebuah unit kerja harus mengirim tepat 3 orang peserta diklat dari 5 pegawai (J, K, L, M, N) dengan syarat:\n- Jika J berangkat, maka K tidak boleh berangkat.\n- L dan M harus selalu berangkat bersama-sama (atau keduanya tidak berangkat).\n- Jika K berangkat, maka N wajib berangkat.\n\nManakah susunan tim 3 orang yang MEMENUHI seluruh aturan di atas?",
    options: makeBinaryOptions(
      [
        { key: "A", text: "J, K, N" },
        { key: "B", text: "J, L, N" },
        { key: "C", text: "K, L, M" },
        { key: "D", text: "J, L, M" },
        { key: "E", text: "K, M, N" },
      ],
      "D"
    ),
    explanation:
      "Uji tiap kombinasi terhadap seluruh syarat: 'J, K, N' gagal karena J dan K berangkat bersama; 'J, L, N' dan 'K, M, N' gagal karena L dan M terpisah; 'K, L, M' gagal karena K berangkat tanpa N. Hanya kombinasi 'J, L, M' yang memenuhi semua ketentuan (J tanpa K, L & M bersama, dan karena K tidak berangkat maka syarat N terpenuhi).\n\nCara Cepat: Saring 3 detik: (1) wajib ada pasangan LM sekaligus atau tidak keduanya → langsung gugurkan yang hanya punya L atau M saja; (2) jika ada K wajib ada N & tanpa J → langsung tersisa 'J, L, M'.",
  },

  // -------------------- NUMERIK: BERHITUNG & PERBANDINGAN KUANTITATIF (TIU-049 s.d. TIU-054) --------------------
  {
    code: "TIU-049",
    subtest: "TIU",
    topic: "Numerik (Berhitung)",
    prompt: "Hasil dari (2/5 × 350) + (45% × 160) − √169 adalah...",
    options: makeBinaryOptions(
      [
        { key: "A", text: "189" },
        { key: "B", text: "197" },
        { key: "C", text: "199" },
        { key: "D", text: "209" },
        { key: "E", text: "212" },
      ],
      "C"
    ),
    explanation:
      "2/5 × 350 = 140; 45% × 160 = 72; √169 = 13. Jadi 140 + 72 − 13 = 212 − 13 = 199.\n\nCara Cepat: Ubah 45% × 160 menjadi 90% × 80 = 72 (gandakan persen, bagi dua angkanya). Lalu 140 + 72 − 13 = 212 − 13 = 199.",
  },
  {
    code: "TIU-050",
    subtest: "TIU",
    topic: "Numerik (Berhitung)",
    prompt:
      "Diketahui 3a − 2b = 17 dan a + b = 9.\nNilai dari a² + b² adalah...",
    options: makeBinaryOptions(
      [
        { key: "A", text: "45" },
        { key: "B", text: "50" },
        { key: "C", text: "53" },
        { key: "D", text: "58" },
        { key: "E", text: "65" },
      ],
      "C"
    ),
    explanation:
      "Substitusikan b = 9 − a ke persamaan pertama: 3a − 2(9 − a) = 17 → 5a − 18 = 17 → 5a = 35 → a = 7, sehingga b = 2. Maka a² + b² = 7² + 2² = 49 + 4 = 53.\n\nCara Cepat: Eliminasi langsung dengan menjumlahkan (3a − 2b) + 2(a + b) = 17 + 18 → 5a = 35 → a = 7, b = 9 − 7 = 2 → 49 + 4 = 53.",
  },
  {
    code: "TIU-051",
    subtest: "TIU",
    topic: "Numerik (Berhitung)",
    prompt: "Nilai dari (12,5% × 640) + (3/8 × 240) adalah...",
    options: makeBinaryOptions(
      [
        { key: "A", text: "150" },
        { key: "B", text: "160" },
        { key: "C", text: "170" },
        { key: "D", text: "180" },
        { key: "E", text: "190" },
      ],
      "C"
    ),
    explanation:
      "Ingat bahwa 12,5% = 1/8. Maka (1/8 × 640) + (3/8 × 240) = 80 + 90 = 170.\n\nCara Cepat: Hafalkan pecahan istimewa 12,5% = 1/8! Langsung bagi 8 keduanya: (640 ÷ 8) + 3 × (240 ÷ 8) = 80 + 3(30) = 170.",
  },
  {
    code: "TIU-052",
    subtest: "TIU",
    topic: "Numerik (Perbandingan Kuantitatif)",
    prompt:
      "Diketahui:\nP = 5/6 dari 72\nQ = 25% dari 248\n\nHubungan yang benar antara P dan Q adalah...",
    options: makeBinaryOptions(
      [
        { key: "A", text: "P > Q" },
        { key: "B", text: "P < Q" },
        { key: "C", text: "P = Q" },
        { key: "D", text: "P = Q + 2" },
        { key: "E", text: "Hubungan P dan Q tidak dapat ditentukan" },
      ],
      "B"
    ),
    explanation:
      "P = (5/6) × 72 = 60. Q = (1/4) × 248 = 62. Dengan demikian P < Q.\n\nCara Cepat: Coret langsung: 72 ÷ 6 = 12 (×5 = 60) dan 25% = seperempat dari 248 = 62 → 60 < 62, jadi P < Q.",
  },
  {
    code: "TIU-053",
    subtest: "TIU",
    topic: "Numerik (Perbandingan Kuantitatif)",
    prompt:
      "Diketahui:\n- X adalah keliling ruang rapat berbentuk persegi panjang berukuran panjang 12 m dan lebar 8 m.\n- Y adalah keliling ruang arsip berbentuk persegi yang memiliki luas 100 m².\n\nHubungan antara X dan Y adalah...",
    options: makeBinaryOptions(
      [
        { key: "A", text: "X > Y" },
        { key: "B", text: "X < Y" },
        { key: "C", text: "X = Y" },
        { key: "D", text: "X = 2Y" },
        { key: "E", text: "Hubungan tidak dapat ditentukan" },
      ],
      "C"
    ),
    explanation:
      "Keliling persegi panjang X = 2 × (12 + 8) = 40 m. Luas persegi = 100 m² berarti sisinya = √100 = 10 m, sehingga keliling Y = 4 × 10 = 40 m. Jadi X = Y.\n\nCara Cepat: Rata-rata panjang dan lebar ruang rapat = (12 + 8)/2 = 10 m, sama persis dengan sisi persegi √100 = 10 m → keliling keduanya otomatis sama (X = Y).",
  },
  {
    code: "TIU-054",
    subtest: "TIU",
    topic: "Numerik (Perbandingan Kuantitatif)",
    prompt:
      "Diketahui m adalah bilangan real yang memenuhi 0 < m < 1.\nJika P = m² dan Q = m, maka hubungan yang pasti berlaku antara P dan Q adalah...",
    options: makeBinaryOptions(
      [
        { key: "A", text: "P > Q" },
        { key: "B", text: "P < Q" },
        { key: "C", text: "P = Q" },
        { key: "D", text: "P + Q > 2" },
        { key: "E", text: "Hubungan P dan Q tidak dapat ditentukan" },
      ],
      "B"
    ),
    explanation:
      "Untuk setiap bilangan pecahan positif antara 0 dan 1 (misal m = 1/2), kuadratnya selalu lebih kecil daripada bilangan itu sendiri (m² = 1/4 < 1/2). Secara aljabar: P − Q = m² − m = m(m − 1) < 0, maka P < Q.\n\nCara Cepat: Uji cepat dengan angka sederhana m = 0,5 → P = 0,25 dan Q = 0,5. Langsung terlihat P < Q (untuk 0 < m < 1, makin besar pangkat makin kecil nilainya).",
  },

  // -------------------- NUMERIK: DERET ANGKA (TIU-055 s.d. TIU-059) --------------------
  {
    code: "TIU-055",
    subtest: "TIU",
    topic: "Numerik (Deret Angka)",
    prompt:
      "Tentukan bilangan berikutnya pada deret angka berikut:\n\n7,  10,  15,  22,  31,  42,  ...",
    options: makeBinaryOptions(
      [
        { key: "A", text: "51" },
        { key: "B", text: "53" },
        { key: "C", text: "55" },
        { key: "D", text: "57" },
        { key: "E", text: "59" },
      ],
      "C"
    ),
    explanation:
      "Selisih antarsuku berupa deret bilangan ganjil berurutan: +3, +5, +7, +9, +11. Langkah selanjutnya +13, sehingga 42 + 13 = 55.\n\nCara Cepat: Cukup cek dua beda terakhir (31 − 22 = 9 dan 42 − 31 = 11) → beda naik +2 tiap langkah, jadi langsung 42 + 13 = 55.",
  },
  {
    code: "TIU-056",
    subtest: "TIU",
    topic: "Numerik (Deret Angka)",
    prompt:
      "Perhatikan pola perkalian berjenjang berikut:\n\n3,  6,  18,  72,  360,  ...\n\nBilangan selanjutnya adalah...",
    options: makeBinaryOptions(
      [
        { key: "A", text: "1.440" },
        { key: "B", text: "1.800" },
        { key: "C", text: "2.160" },
        { key: "D", text: "2.520" },
        { key: "E", text: "2.880" },
      ],
      "C"
    ),
    explanation:
      "Faktor pengali meningkat 1 setiap langkah: ×2, ×3, ×4, ×5. Berikutnya ×6, sehingga 360 × 6 = 2.160.\n\nCara Cepat: Jika angka melonjak sangat cepat, langsung cek rasio antarsuku: 6/3=2, 18/6=3, 72/18=4, 360/72=5 → berikutnya 36 × 6 = 216 lalu tambah nol → 2.160.",
  },
  {
    code: "TIU-057",
    subtest: "TIU",
    topic: "Numerik (Deret Angka)",
    prompt:
      "Lengkapi dua suku selanjutnya dari deret dua larik berikut:\n\n80,  12,  74,  17,  68,  22,  ...,  ...",
    options: makeBinaryOptions(
      [
        { key: "A", text: "62 dan 27" },
        { key: "B", text: "64 dan 27" },
        { key: "C", text: "62 dan 26" },
        { key: "D", text: "60 dan 27" },
        { key: "E", text: "62 dan 29" },
      ],
      "A"
    ),
    explanation:
      "Larik posisi ganjil berkurang 6: 80 → 74 → 68 → 62. Larik posisi genap bertambah 5: 12 → 17 → 22 → 27. Maka dua bilangan selanjutnya adalah 62 dan 27.\n\nCara Cepat: Angka besar dan kecil berselang-seling berarti 2 larik loncat satu: larik turun (−6) dari 68 → 62, larik naik (+5) dari 22 → 27.",
  },
  {
    code: "TIU-058",
    subtest: "TIU",
    topic: "Numerik (Deret Angka)",
    prompt:
      "Tentukan bilangan selanjutnya dari pola deret berikut:\n\n2,  3,  5,  8,  13,  21,  34,  ...",
    options: makeBinaryOptions(
      [
        { key: "A", text: "47" },
        { key: "B", text: "52" },
        { key: "C", text: "55" },
        { key: "D", text: "58" },
        { key: "E", text: "60" },
      ],
      "C"
    ),
    explanation:
      "Pola Fibonacci (setiap suku adalah jumlah dua suku sebelumnya): 2+3=5, 3+5=8, 5+8=13, 8+13=21, 13+21=34, dan berikutnya 21+34 = 55.\n\nCara Cepat: Begitu melihat 2, 3, 5, 8 (2+3=5 dan 3+5=8), langsung kenali pola Fibonacci → cukup jumlahkan dua angka paling kanan: 21 + 34 = 55.",
  },
  {
    code: "TIU-059",
    subtest: "TIU",
    topic: "Numerik (Deret Angka)",
    prompt:
      "Perhatikan pola deret angka berikut:\n\n196,  192,  96,  92,  46,  42,  ...\n\nBilangan yang tepat untuk mengisi titik-titik adalah...",
    options: makeBinaryOptions(
      [
        { key: "A", text: "19" },
        { key: "B", text: "21" },
        { key: "C", text: "23" },
        { key: "D", text: "38" },
        { key: "E", text: "40" },
      ],
      "B"
    ),
    explanation:
      "Pola berselang-seling: (−4), (÷2), (−4), (÷2), (−4), (÷2). Dari 42, operasi selanjutnya adalah 42 ÷ 2 = 21.\n\nCara Cepat: Lihat lompatan separuh: 192→96 (÷2) dan 92→46 (÷2), diselingi (−4). Karena 46→42 baru saja (−4), langkah berikutnya langsung 42 ÷ 2 = 21.",
  },

  // -------------------- NUMERIK: SOAL CERITA KOMPLEKS (TIU-060 s.d. TIU-063) --------------------
  {
    code: "TIU-060",
    subtest: "TIU",
    topic: "Numerik (Soal Cerita)",
    prompt:
      "Renovasi gedung pelayanan publik direncanakan selesai dalam 30 hari dengan 24 pekerja. Setelah bekerja selama 10 hari, pekerjaan terpaksa dihentikan selama 4 hari akibat cuaca ekstrem. Agar renovasi tetap selesai tepat waktu sesuai jadwal awal, berapa banyak tambahan pekerja yang dibutuhkan?",
    options: makeBinaryOptions(
      [
        { key: "A", text: "4 pekerja" },
        { key: "B", text: "5 pekerja" },
        { key: "C", text: "6 pekerja" },
        { key: "D", text: "8 pekerja" },
        { key: "E", text: "10 pekerja" },
      ],
      "C"
    ),
    explanation:
      "Total beban = 30 × 24 = 720 orang-hari. Terlaksana 10 hari = 240 orang-hari, sisa beban = 480 orang-hari. Sisa waktu efektif = 30 − 10 − 4 = 16 hari. Pekerja dibutuhkan = 480 / 16 = 30 orang. Tambahan pekerja = 30 − 24 = 6 pekerja.\n\nCara Cepat: Rumus sakti proyek terhenti: Tambahan pekerja = (pekerja awal × hari terhenti) ÷ sisa hari = (24 × 4) ÷ (30 − 10 − 4) = 96 ÷ 16 = 6 pekerja.",
  },
  {
    code: "TIU-061",
    subtest: "TIU",
    topic: "Numerik (Soal Cerita)",
    prompt:
      "Kurir dokumen A berangkat dari kantor pusat pukul 08.00 WIB dengan kecepatan rata-rata 45 km/jam. Setengah jam kemudian, Kurir B menyusul dari titik keberangkatan yang sama melalui rute yang sama dengan kecepatan rata-rata 60 km/jam. Pada pukul berapakah Kurir B tepat menyusul Kurir A?",
    options: makeBinaryOptions(
      [
        { key: "A", text: "09.30 WIB" },
        { key: "B", text: "09.45 WIB" },
        { key: "C", text: "10.00 WIB" },
        { key: "D", text: "10.15 WIB" },
        { key: "E", text: "10.30 WIB" },
      ],
      "C"
    ),
    explanation:
      "Saat pukul 08.30 WIB, Kurir A sudah menempuh jarak awal = 0,5 × 45 = 22,5 km. Selisih kecepatan = 60 − 45 = 15 km/jam. Waktu menyusul = 22,5 / 15 = 1,5 jam (1 jam 30 menit). Maka Kurir B menyusul pukul 08.30 + 1 jam 30 menit = 10.00 WIB.\n\nCara Cepat: Rumus susul-menyusul: t = (v₁ × Δt) ÷ (v₂ − v₁) = (45 × 0,5) ÷ (60 − 45) = 22,5 ÷ 15 = 1,5 jam → tambahkan ke jam berangkat penyusul: 08.30 + 1 jam 30 menit = 10.00 WIB.",
  },
  {
    code: "TIU-062",
    subtest: "TIU",
    topic: "Numerik (Soal Cerita)",
    prompt:
      "Pada awalnya perbandingan jumlah pegawai pria dan wanita di suatu biro adalah 5 : 3. Setelah 6 pegawai pria dimutasi keluar dan 6 pegawai wanita baru bergabung, jumlah pegawai pria dan wanita menjadi sama banyak (1 : 1). Berapa jumlah seluruh pegawai di biro tersebut pada awalnya?",
    options: makeBinaryOptions(
      [
        { key: "A", text: "32 orang" },
        { key: "B", text: "40 orang" },
        { key: "C", text: "48 orang" },
        { key: "D", text: "56 orang" },
        { key: "E", text: "64 orang" },
      ],
      "C"
    ),
    explanation:
      "Misalkan jumlah awal pria = 5k dan wanita = 3k. Setelah perubahan: 5k − 6 = 3k + 6 → 2k = 12 → k = 6. Maka jumlah seluruh pegawai awal = 5k + 3k = 8k = 8 × 6 = 48 orang.\n\nCara Cepat: Total pegawai tetap (keluar 6, masuk 6), sementara rasio berubah dari 5 : 3 (selisih 2 bagian) menjadi 4 : 4 (seimbang). Pria berkurang 1 bagian = 6 orang → total 8 bagian = 8 × 6 = 48 orang.",
  },
  {
    code: "TIU-063",
    subtest: "TIU",
    topic: "Numerik (Soal Cerita)",
    prompt:
      "Dalam sebuah map terdapat 6 berkas prioritas dan 4 berkas reguler. Jika seorang auditor mengambil 2 berkas sekaligus secara acak, berapakah peluang kedua berkas yang terambil tersebut seluruhnya merupakan berkas prioritas?",
    options: makeBinaryOptions(
      [
        { key: "A", text: "1/5" },
        { key: "B", text: "1/4" },
        { key: "C", text: "1/3" },
        { key: "D", text: "2/5" },
        { key: "E", text: "3/5" },
      ],
      "C"
    ),
    explanation:
      "Banyak cara memilih 2 dari 6 berkas prioritas = C(6,2) = (6×5)/2 = 15. Total cara memilih 2 dari 10 berkas = C(10,2) = (10×9)/2 = 45. Peluangnya = 15 / 45 = 1/3.\n\nCara Cepat: Tanpa rumus kombinasi! Kalikan peluang ambil satu per satu tanpa pengembalian: (6/10) × (5/9) = 30/90 = 1/3.",
  },

  // -------------------- FIGURAL SVG BARU (TIU-064 s.d. TIU-070) --------------------
  {
    code: "TIU-064",
    subtest: "TIU",
    topic: "Figural (Analogi Gambar)",
    prompt:
      "Amati pola transformasi pada pasangan gambar pertama di sebelah kiri, lalu pilih gambar yang tepat untuk mengisi kotak (?) agar hubungan analoginya setara!",
    visual: {
      type: "analogy-pair",
      leftA: { shape: "triangle", count: 1, style: "outline" },
      leftB: { shape: "triangle", count: 2, style: "solid" },
      rightA: { shape: "square", count: 1, style: "outline" },
    },
    isSvgOptions: true,
    options: makeBinaryOptions(
      [
        {
          key: "A",
          visual: {
            type: "matrix-option",
            spec: { shape: "square", count: 2, style: "outline" },
          },
        },
        {
          key: "B",
          visual: {
            type: "matrix-option",
            spec: { shape: "square", count: 3, style: "solid" },
          },
        },
        {
          key: "C",
          visual: {
            type: "matrix-option",
            spec: { shape: "square", count: 2, style: "solid" },
          },
        },
        {
          key: "D",
          visual: {
            type: "matrix-option",
            spec: { shape: "circle", count: 2, style: "solid" },
          },
        },
        {
          key: "E",
          visual: {
            type: "matrix-option",
            spec: { shape: "square", count: 2, style: "striped" },
          },
        },
      ],
      "C"
    ),
    explanation:
      "Pasangan kiri mempertahankan bentuk (segitiga), menggandakan jumlah (1 → 2), dan mengubah corak dari putih (outline) menjadi penuh (solid). Diterapkan pada 1 persegi putih menghasilkan 2 persegi penuh.\n\nCara Cepat: Catat 3 perubahan: Bentuk tetap (persegi), Jumlah 1→2, Isi putih→penuh → langsung pilih gambar 2 persegi penuh.",
  },
  {
    code: "TIU-065",
    subtest: "TIU",
    topic: "Figural (Analogi Gambar)",
    prompt:
      "Tentukan gambar pengganti tanda tanya (?) yang menerapkan aturan perubahan yang sama dengan pasangan gambar di sebelah kiri!",
    visual: {
      type: "analogy-pair",
      leftA: { shape: "circle", count: 2, style: "solid" },
      leftB: { shape: "circle", count: 3, style: "striped" },
      rightA: { shape: "diamond", count: 2, style: "solid" },
    },
    isSvgOptions: true,
    options: makeBinaryOptions(
      [
        {
          key: "A",
          visual: {
            type: "matrix-option",
            spec: { shape: "diamond", count: 3, style: "solid" },
          },
        },
        {
          key: "B",
          visual: {
            type: "matrix-option",
            spec: { shape: "diamond", count: 3, style: "striped" },
          },
        },
        {
          key: "C",
          visual: {
            type: "matrix-option",
            spec: { shape: "diamond", count: 3, style: "outline" },
          },
        },
        {
          key: "D",
          visual: {
            type: "matrix-option",
            spec: { shape: "diamond", count: 1, style: "striped" },
          },
        },
        {
          key: "E",
          visual: {
            type: "matrix-option",
            spec: { shape: "triangle", count: 3, style: "striped" },
          },
        },
      ],
      "B"
    ),
    explanation:
      "Pasangan kiri menambah jumlah +1 (2 → 3) dan mengubah isian dari penuh (solid) menjadi abu-abu (striped) dengan bentuk tetap. Diterapkan pada 2 belah ketupat penuh menghasilkan 3 belah ketupat abu-abu.\n\nCara Cepat: Rumus perubahan = (+1 jumlah, penuh→abu-abu, bentuk tetap). Dari 2 belah ketupat penuh langsung berubah menjadi 3 belah ketupat abu-abu.",
  },
  {
    code: "TIU-066",
    subtest: "TIU",
    topic: "Figural (Serial Gambar)",
    prompt:
      "Perhatikan serial perubahan arah panah dan posisi titik ungu di bawah ini. Gambar manakah yang tepat untuk melanjutkan urutan pada kotak (?)?",
    visual: {
      type: "serial-sequence",
      items: [
        { angleDeg: 180, dotPos: "br", dotColor: "#8b5cf6" },
        { angleDeg: 135, dotPos: "bl", dotColor: "#8b5cf6" },
        { angleDeg: 90, dotPos: "tl", dotColor: "#8b5cf6" },
        { angleDeg: 45, dotPos: "tr", dotColor: "#8b5cf6" },
        { angleDeg: 0, dotPos: "br", dotColor: "#8b5cf6", isQuestion: true },
      ],
    },
    isSvgOptions: true,
    options: makeBinaryOptions(
      [
        {
          key: "A",
          visual: {
            type: "serial-box",
            spec: { angleDeg: 0, dotPos: "br", dotColor: "#8b5cf6" },
          },
        },
        {
          key: "B",
          visual: {
            type: "serial-box",
            spec: { angleDeg: 0, dotPos: "tl", dotColor: "#8b5cf6" },
          },
        },
        {
          key: "C",
          visual: {
            type: "serial-box",
            spec: { angleDeg: 315, dotPos: "br", dotColor: "#8b5cf6" },
          },
        },
        {
          key: "D",
          visual: {
            type: "serial-box",
            spec: { angleDeg: 90, dotPos: "br", dotColor: "#8b5cf6" },
          },
        },
        {
          key: "E",
          visual: {
            type: "serial-box",
            spec: { angleDeg: 0, dotPos: "bl", dotColor: "#8b5cf6" },
          },
        },
      ],
      "A"
    ),
    explanation:
      "Panah berputar 45° berlawanan arah jarum jam setiap langkah (180° → 135° → 90° → 45° → 0°/menghadap ke atas). Titik ungu bergerak searah jarum jam (kanan-bawah → kiri-bawah → kiri-atas → kanan-atas → kembali ke kanan-bawah). Maka gambar yang tepat adalah panah menghadap atas (0°) dengan titik ungu di kanan-bawah.\n\nCara Cepat: Siklus 4 sudut membuat titik ungu di gambar ke-5 PASTI kembali ke posisi gambar ke-1 (kanan-bawah), sementara panah dari 45° mundur 45° langsung tegak ke atas (0°).",
  },
  {
    code: "TIU-067",
    subtest: "TIU",
    topic: "Figural (Serial Gambar)",
    prompt:
      "Analisislah pola rotasi panah dan perpindahan titik biru pada serial gambar berikut, lalu pilih gambar yang tepat untuk mengisi tanda tanya (?)!",
    visual: {
      type: "serial-sequence",
      items: [
        { angleDeg: 0, dotPos: "tl", dotColor: "#0ea5e9" },
        { angleDeg: 135, dotPos: "br", dotColor: "#0ea5e9" },
        { angleDeg: 270, dotPos: "tl", dotColor: "#0ea5e9" },
        { angleDeg: 45, dotPos: "br", dotColor: "#0ea5e9" },
        { angleDeg: 0, dotPos: "tl", dotColor: "#0ea5e9", isQuestion: true },
      ],
    },
    isSvgOptions: true,
    options: makeBinaryOptions(
      [
        {
          key: "A",
          visual: {
            type: "serial-box",
            spec: { angleDeg: 180, dotPos: "br", dotColor: "#0ea5e9" },
          },
        },
        {
          key: "B",
          visual: {
            type: "serial-box",
            spec: { angleDeg: 135, dotPos: "tl", dotColor: "#0ea5e9" },
          },
        },
        {
          key: "C",
          visual: {
            type: "serial-box",
            spec: { angleDeg: 180, dotPos: "tl", dotColor: "#0ea5e9" },
          },
        },
        {
          key: "D",
          visual: {
            type: "serial-box",
            spec: { angleDeg: 225, dotPos: "tl", dotColor: "#0ea5e9" },
          },
        },
        {
          key: "E",
          visual: {
            type: "serial-box",
            spec: { angleDeg: 90, dotPos: "tl", dotColor: "#0ea5e9" },
          },
        },
      ],
      "C"
    ),
    explanation:
      "Panah berputar 135° searah jarum jam tiap langkah: 0° → 135° → 270° → (270+135=405≡45°) → (45+135=180°/mengarah ke bawah). Titik biru berpindah bolak-balik diagonal kiri-atas ↔ kanan-bawah sehingga langkah ke-5 kembali di kiri-atas. Jadi gambar yang tepat adalah panah ke bawah (180°) dengan titik biru di kiri-atas.\n\nCara Cepat: Cek pola selang-seling titik biru (ganjil = kiri-atas, genap = kanan-bawah → langkah ke-5 pasti kiri-atas). Untuk panah, 4 langkah × 135° = 540° = 360° + 180°, jadi dari posisi awal ke atas (0°) langsung berbalik 180° ke bawah.",
  },
  {
    code: "TIU-068",
    subtest: "TIU",
    topic: "Figural (Penalaran Matriks 3x3 - Baru 2026)",
    prompt:
      "Perhatikan matriks 3×3 di bawah ini. Tentukan gambar yang paling tepat melengkapi kotak bertanda tanya (?) berdasarkan keteraturan baris dan kolom!",
    visual: {
      type: "matrix-grid",
      rows: [
        [
          { shape: "circle", count: 1, style: "solid" },
          { shape: "triangle", count: 1, style: "solid" },
          { shape: "diamond", count: 1, style: "solid" },
        ],
        [
          { shape: "circle", count: 2, style: "striped" },
          { shape: "triangle", count: 2, style: "striped" },
          { shape: "diamond", count: 2, style: "striped" },
        ],
        [
          { shape: "circle", count: 3, style: "outline" },
          { shape: "triangle", count: 3, style: "outline" },
          null,
        ],
      ],
    },
    isSvgOptions: true,
    options: makeBinaryOptions(
      [
        {
          key: "A",
          visual: {
            type: "matrix-option",
            spec: { shape: "diamond", count: 3, style: "solid" },
          },
        },
        {
          key: "B",
          visual: {
            type: "matrix-option",
            spec: { shape: "diamond", count: 2, style: "outline" },
          },
        },
        {
          key: "C",
          visual: {
            type: "matrix-option",
            spec: { shape: "diamond", count: 3, style: "outline" },
          },
        },
        {
          key: "D",
          visual: {
            type: "matrix-option",
            spec: { shape: "triangle", count: 3, style: "outline" },
          },
        },
        {
          key: "E",
          visual: {
            type: "matrix-option",
            spec: { shape: "diamond", count: 3, style: "striped" },
          },
        },
      ],
      "C"
    ),
    explanation:
      "Pola kolom menentukan bentuk: Kolom 1 = Lingkaran, Kolom 2 = Segitiga, Kolom 3 = Belah ketupat (diamond). Pola baris menentukan jumlah & corak: Baris 1 = 1 penuh, Baris 2 = 2 abu-abu, Baris 3 = 3 putih (outline). Jadi kotak (3,3) adalah 3 Belah ketupat putih.\n\nCara Cepat: Gabungkan ciri Kolom 3 (bentuk Belah ketupat) dengan ciri Baris 3 (3 buah putih/outline) → langsung pilih 3 Belah ketupat putih.",
  },
  {
    code: "TIU-069",
    subtest: "TIU",
    topic: "Figural (Penalaran Matriks 3x3 - Baru 2026)",
    prompt:
      "Analisislah pola penyebaran bentuk, jumlah, dan warna pada matriks 3×3 di bawah ini, lalu tentukan sel yang tepat untuk mengisi kotak (?)!",
    visual: {
      type: "matrix-grid",
      rows: [
        [
          { shape: "square", count: 1, style: "striped" },
          { shape: "circle", count: 2, style: "outline" },
          { shape: "diamond", count: 3, style: "solid" },
        ],
        [
          { shape: "diamond", count: 2, style: "outline" },
          { shape: "square", count: 3, style: "solid" },
          { shape: "circle", count: 1, style: "striped" },
        ],
        [
          { shape: "circle", count: 3, style: "solid" },
          { shape: "diamond", count: 1, style: "striped" },
          null,
        ],
      ],
    },
    isSvgOptions: true,
    options: makeBinaryOptions(
      [
        {
          key: "A",
          visual: {
            type: "matrix-option",
            spec: { shape: "square", count: 2, style: "outline" },
          },
        },
        {
          key: "B",
          visual: {
            type: "matrix-option",
            spec: { shape: "square", count: 2, style: "solid" },
          },
        },
        {
          key: "C",
          visual: {
            type: "matrix-option",
            spec: { shape: "square", count: 3, style: "outline" },
          },
        },
        {
          key: "D",
          visual: {
            type: "matrix-option",
            spec: { shape: "diamond", count: 2, style: "outline" },
          },
        },
        {
          key: "E",
          visual: {
            type: "matrix-option",
            spec: { shape: "square", count: 1, style: "outline" },
          },
        },
      ],
      "A"
    ),
    explanation:
      "Matriks mengikuti pola Latin Square pada ketiga atribut sekaligus (bentuk: persegi/lingkaran/belah ketupat; jumlah: 1/2/3; warna: abu-abu/putih/penuh). Pada Baris 3 sudah ada 3 Lingkaran penuh dan 1 Belah ketupat abu-abu. Yang tersisa adalah 2 Persegi putih (outline).\n\nCara Cepat: Cukup cek unsur yang hilang di Baris 3 saja: bentuk kurang Persegi, jumlah kurang 2, warna kurang putih → langsung pilih 2 Persegi putih.",
  },
  {
    code: "TIU-070",
    subtest: "TIU",
    topic: "Figural (Penalaran Matriks 3x3 - Baru 2026)",
    prompt:
      "Perhatikan matriks gambar 3×3 berikut dengan saksama. Tentukan gambar yang paling tepat menggantikan tanda tanya (?)!",
    visual: {
      type: "matrix-grid",
      rows: [
        [
          { shape: "triangle", count: 1, style: "outline" },
          { shape: "triangle", count: 2, style: "solid" },
          { shape: "triangle", count: 3, style: "striped" },
        ],
        [
          { shape: "diamond", count: 2, style: "outline" },
          { shape: "diamond", count: 3, style: "solid" },
          { shape: "diamond", count: 1, style: "striped" },
        ],
        [
          { shape: "circle", count: 3, style: "outline" },
          { shape: "circle", count: 1, style: "solid" },
          null,
        ],
      ],
    },
    isSvgOptions: true,
    options: makeBinaryOptions(
      [
        {
          key: "A",
          visual: {
            type: "matrix-option",
            spec: { shape: "circle", count: 2, style: "solid" },
          },
        },
        {
          key: "B",
          visual: {
            type: "matrix-option",
            spec: { shape: "circle", count: 3, style: "striped" },
          },
        },
        {
          key: "C",
          visual: {
            type: "matrix-option",
            spec: { shape: "circle", count: 2, style: "outline" },
          },
        },
        {
          key: "D",
          visual: {
            type: "matrix-option",
            spec: { shape: "circle", count: 2, style: "striped" },
          },
        },
        {
          key: "E",
          visual: {
            type: "matrix-option",
            spec: { shape: "diamond", count: 2, style: "striped" },
          },
        },
      ],
      "D"
    ),
    explanation:
      "Tiga aturan berjalan bersama: (1) Bentuk konstan per baris → Baris 3 = Lingkaran. (2) Warna konstan per kolom → Kolom 3 = abu-abu (striped). (3) Jumlah pada setiap baris & kolom selalu memuat {1, 2, 3} → Baris 3 sudah punya 3 dan 1, sehingga kotak (?) berisi 2 Lingkaran abu-abu.\n\nCara Cepat: Baca silang 3 detik: Baris 3 = Lingkaran, Kolom 3 = abu-abu, angka yang belum ada di Baris 3 dari {1,2,3} = 2 → langsung pilih 2 Lingkaran abu-abu.",
  },
];
