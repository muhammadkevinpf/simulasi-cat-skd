import { makeBinaryOptions, type SeedQuestion } from "./types";

/**
 * 35 Soal HOTS TIU (Tes Intelegensia Umum) - Kisi-Kisi SKD CPNS 2026
 * Mencakup: Verbal (Analogi, Silogisme, Penalaran Analitis),
 * Numerik (Berhitung, Perbandingan Kuantitatif, Deret Angka, Soal Cerita),
 * dan Figural (Analogi Gambar, Serial Gambar, Penalaran Matriks 3x3 - Baru 2026).
 */
export const TIU_QUESTIONS: SeedQuestion[] = [
  // -------------------- 5 SOAL BASELINE (TIU-001 s.d. TIU-005) --------------------
  {
    code: "TIU-001",
    subtest: "TIU",
    topic: "Verbal (Silogisme & Penalaran)",
    prompt:
      "Semua pegawai yang lulus sertifikasi keamanan data berhak mengakses server utama.\nSebagian staf divisi pelayanan publik tidak berhak mengakses server utama.\n\nKesimpulan yang paling tepat dari kedua premis di atas adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Semua staf divisi pelayanan publik belum lulus sertifikasi keamanan data.",
        },
        {
          key: "B",
          text: "Sebagian staf divisi pelayanan publik tidak lulus sertifikasi keamanan data.",
        },
        {
          key: "C",
          text: "Sebagian pegawai yang lulus sertifikasi bukan staf divisi pelayanan publik.",
        },
        {
          key: "D",
          text: "Semua pegawai yang mengakses server utama berasal dari divisi pelayanan publik.",
        },
        {
          key: "E",
          text: "Tidak ada staf divisi pelayanan publik yang boleh mengakses server utama.",
        },
      ],
      "B"
    ),
    explanation:
      "Gunakan modus tollens: Jika lulus sertifikasi (P), maka berhak akses server (Q). Karena sebagian staf pelayanan publik tidak berhak akses server (~Q), maka disimpulkan sebagian staf pelayanan publik tidak lulus sertifikasi keamanan data (~P).\n\nCara Cepat: Coret frasa yang sama ('akses server utama') pada kedua premis. Premis universal ('Semua') + partikular negatif ('Sebagian ... tidak') selalu menghasilkan kesimpulan partikular negatif ('Sebagian staf divisi pelayanan publik tidak lulus sertifikasi keamanan data').",
  },
  {
    code: "TIU-002",
    subtest: "TIU",
    topic: "Numerik (Soal Cerita)",
    prompt:
      "Tim A dapat menyelesaikan proyek digitalisasi arsip dalam waktu 12 hari, sedangkan Tim B dapat menyelesaikan proyek yang sama dalam waktu 15 hari. Jika Tim A dan Tim B bekerja bersama-sama selama 4 hari, kemudian Tim A dipindahkan ke proyek lain, berapa hari waktu yang dibutuhkan Tim B untuk menyelesaikan sisa pekerjaan tersebut?",
    options: makeBinaryOptions(
      [
        { key: "A", text: "4 hari" },
        { key: "B", text: "5 hari" },
        { key: "C", text: "6 hari" },
        { key: "D", text: "8 hari" },
        { key: "E", text: "9 hari" },
      ],
      "C"
    ),
    explanation:
      "Kecepatan bersama per hari = 1/12 + 1/15 = 5/60 + 4/60 = 9/60 = 3/20 bagian. Dalam 4 hari, selesai = 4 × (3/20) = 12/20 = 3/5 bagian. Sisa pekerjaan = 1 − 3/5 = 2/5 bagian. Waktu Tim B menyelesaikan sisa = (2/5) ÷ (1/15) = (2/5) × 15 = 6 hari.\n\nCara Cepat: Misalkan total pekerjaan = KPK(12, 15) = 60 unit. Kecepatan A = 5 unit/hari, B = 4 unit/hari (bersama = 9 unit/hari). Dalam 4 hari selesai 4 × 9 = 36 unit, tersisa 60 − 36 = 24 unit. Tim B sendiri butuh 24 ÷ 4 = 6 hari.",
  },
  {
    code: "TIU-003",
    subtest: "TIU",
    topic: "Numerik (Deret Angka)",
    prompt:
      "Perhatikan pola deret angka berikut:\n\n4,  6,  12,  14,  28,  30,  ...,  ...\n\nDua bilangan yang tepat untuk melengkapi deret tersebut adalah...",
    options: makeBinaryOptions(
      [
        { key: "A", text: "32 dan 64" },
        { key: "B", text: "60 dan 62" },
        { key: "C", text: "60 dan 120" },
        { key: "D", text: "58 dan 60" },
        { key: "E", text: "62 dan 64" },
      ],
      "B"
    ),
    explanation:
      "Pola deret berselang-seling: (+2), (×2), (+2), (×2), (+2), (×2), (+2). Dari 30, langkah berikutnya adalah 30 × 2 = 60, lalu 60 + 2 = 62.\n\nCara Cepat: Cek lompatan paling mencolok: 6→12 (×2) dan 14→28 (×2), sedangkan 4→6, 12→14, 28→30 semuanya (+2). Karena 28→30 baru saja (+2), berikutnya langsung 30 × 2 = 60, lalu +2 = 62.",
  },
  {
    code: "TIU-004",
    subtest: "TIU",
    topic: "Figural (Serial Gambar)",
    prompt:
      "Perhatikan urutan perubahan gambar dari kiri ke kanan di bawah ini. Tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!",
    visual: {
      type: "serial-sequence",
      items: [
        { angleDeg: 0, dotPos: "tl" },
        { angleDeg: 45, dotPos: "tr" },
        { angleDeg: 90, dotPos: "br" },
        { angleDeg: 135, dotPos: "bl" },
        { angleDeg: 0, dotPos: "tl", isQuestion: true },
      ],
    },
    isSvgOptions: true,
    options: makeBinaryOptions(
      [
        {
          key: "A",
          visual: { type: "serial-box", spec: { angleDeg: 180, dotPos: "tr" } },
        },
        {
          key: "B",
          visual: { type: "serial-box", spec: { angleDeg: 225, dotPos: "tl" } },
        },
        {
          key: "C",
          visual: { type: "serial-box", spec: { angleDeg: 180, dotPos: "tl" } },
        },
        {
          key: "D",
          visual: { type: "serial-box", spec: { angleDeg: 180, dotPos: "br" } },
        },
        {
          key: "E",
          visual: { type: "serial-box", spec: { angleDeg: 135, dotPos: "tl" } },
        },
      ],
      "C"
    ),
    explanation:
      "Terdapat dua pola konsisten: (1) Panah di tengah berputar 45° searah jarum jam setiap langkah (0° → 45° → 90° → 135° → 180°/mengarah tepat ke bawah). (2) Titik hijau berpindah satu sudut searah jarum jam (kiri-atas → kanan-atas → kanan-bawah → kiri-bawah → kembali ke kiri-atas). Jadi gambar yang tepat adalah panah menghadap bawah (180°) dengan titik hijau di sudut kiri-atas.\n\nCara Cepat: Karena kotak memiliki 4 sudut, posisi titik hijau pasti berulang setiap 4 langkah — artinya gambar ke-5 memiliki titik hijau di sudut yang sama dengan gambar ke-1 (kiri-atas), lalu tinggal cocokkan panah ke bawah (180°).",
  },
  {
    code: "TIU-005",
    subtest: "TIU",
    topic: "Figural (Penalaran Matriks 3x3 - Baru 2026)",
    prompt:
      "Perhatikan matriks gambar 3×3 di bawah ini. Analisislah pola perubahan secara horizontal (baris) dan vertikal (kolom), lalu pilihlah gambar yang tepat untuk melengkapi kotak bertanda tanya (?)!",
    visual: {
      type: "matrix-grid",
      rows: [
        [
          { shape: "circle", count: 1, style: "outline" },
          { shape: "circle", count: 2, style: "striped" },
          { shape: "circle", count: 3, style: "solid" },
        ],
        [
          { shape: "square", count: 1, style: "outline" },
          { shape: "square", count: 2, style: "striped" },
          { shape: "square", count: 3, style: "solid" },
        ],
        [
          { shape: "triangle", count: 1, style: "outline" },
          { shape: "triangle", count: 2, style: "striped" },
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
            spec: { shape: "triangle", count: 3, style: "outline" },
          },
        },
        {
          key: "B",
          visual: {
            type: "matrix-option",
            spec: { shape: "triangle", count: 2, style: "solid" },
          },
        },
        {
          key: "C",
          visual: {
            type: "matrix-option",
            spec: { shape: "triangle", count: 3, style: "solid" },
          },
        },
        {
          key: "D",
          visual: {
            type: "matrix-option",
            spec: { shape: "square", count: 3, style: "solid" },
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
      "C"
    ),
    explanation:
      "Analisis Matriks 3×3: (1) Pola baris menentukan bentuk bangun: Baris 1 = Lingkaran, Baris 2 = Persegi, Baris 3 = Segitiga. (2) Pola kolom menentukan jumlah dan warna isi: Kolom 1 = 1 buah putih, Kolom 2 = 2 buah abu-abu, Kolom 3 = 3 buah penuh (navy). Maka kotak (Baris 3, Kolom 3) berisi 3 buah Segitiga penuh.\n\nCara Cepat: Cukup baca 'koordinat' sel (?): lihat bentuk di Baris 3 (Segitiga) + lihat jumlah & warna di Kolom 3 (3 buah penuh) → langsung pilih gambar 3 Segitiga penuh.",
  },

  // -------------------- VERBAL: ANALOGI (TIU-006 s.d. TIU-009) --------------------
  {
    code: "TIU-006",
    subtest: "TIU",
    topic: "Verbal (Analogi)",
    prompt:
      "AUDITOR : LAPORAN KEUANGAN = ...\n\nPilihlah pasangan kata yang memiliki hubungan analogis paling setara dengan pasangan kata di atas!",
    options: makeBinaryOptions(
      [
        { key: "A", text: "Dokter : Apotek" },
        { key: "B", text: "Kurator : Koleksi Museum" },
        { key: "C", text: "Editor : Naskah Buku" },
        { key: "D", text: "Pilot : Bandara" },
        { key: "E", text: "Hakim : Penjara" },
      ],
      "C"
    ),
    explanation:
      "Hubungan analoginya adalah 'profesi pemeriksa/penelaah : objek dokumen yang diperiksa/disunting sebelum final'. Auditor memeriksa laporan keuangan sebagaimana Editor memeriksa dan menyunting naskah buku.\n\nCara Cepat: Buat kalimat pendek dengan kata kerja spesifik: 'AUDITOR memeriksa & menyunting LAPORAN KEUANGAN' → hanya 'EDITOR memeriksa & menyunting NASKAH BUKU' yang cocok; pasangan tempat kerja seperti Dokter:Apotek, Pilot:Bandara, Hakim:Penjara langsung gugur.",
  },
  {
    code: "TIU-007",
    subtest: "TIU",
    topic: "Verbal (Analogi)",
    prompt:
      "BENDUNGAN : AIR : LISTRIK = ...\n\nPasangan tiga kata dengan pola hubungan yang sama adalah...",
    options: makeBinaryOptions(
      [
        { key: "A", text: "Turbin : Angin : Baling-baling" },
        { key: "B", text: "Panel Surya : Cahaya Matahari : Energi" },
        { key: "C", text: "Sungai : Jembatan : Kendaraan" },
        { key: "D", text: "Pabrik : Karyawan : Gaji" },
        { key: "E", text: "Hutan : Kayu : Gergaji" },
      ],
      "B"
    ),
    explanation:
      "Polanya adalah 'infrastruktur/perangkat penangkap : sumber daya alam : keluaran yang dihasilkan'. Bendungan memanfaatkan air untuk menghasilkan listrik; Panel Surya memanfaatkan cahaya matahari untuk menghasilkan energi.\n\nCara Cepat: Kunci kata hubungnya: '[Kata 1] mengubah [Kata 2] menjadi [Kata 3]'. Uji cepat: 'Panel Surya mengubah Cahaya Matahari menjadi Energi' langsung tepat.",
  },
  {
    code: "TIU-008",
    subtest: "TIU",
    topic: "Verbal (Analogi)",
    prompt:
      "VAKSIN : IMUNITAS = ...\n\nHubungan sebab-tujuan yang paling tepat adalah...",
    options: makeBinaryOptions(
      [
        { key: "A", text: "Enkripsi : Keamanan Data" },
        { key: "B", text: "Penyakit : Rumah Sakit" },
        { key: "C", text: "Pelanggaran : Sanksi" },
        { key: "D", text: "Hujan : Payung" },
        { key: "E", text: "Buku : Perpustakaan" },
      ],
      "A"
    ),
    explanation:
      "Vaksin diberikan secara preventif untuk membangun imunitas (perlindungan). Enkripsi diterapkan secara preventif untuk membangun keamanan data.\n\nCara Cepat: Gunakan jembatan kata 'diterapkan untuk menciptakan': Vaksin → menciptakan Imunitas; Enkripsi → menciptakan Keamanan Data. Pilihan lain berpola tempat atau sebab-akibat negatif sehingga langsung bisa dieliminasi.",
  },
  {
    code: "TIU-009",
    subtest: "TIU",
    topic: "Verbal (Analogi)",
    prompt:
      "Peta membantu navigator menentukan rute pelayaran, sebagaimana ... membantu ... menentukan ...",
    options: makeBinaryOptions(
      [
        { key: "A", text: "Cetak biru — arsitek — struktur bangunan" },
        { key: "B", text: "Stetoskop — perawat — harga obat" },
        { key: "C", text: "Kamus — pelukis — warna kanvas" },
        { key: "D", text: "Mikroskop — kasir — jumlah transaksi" },
        { key: "E", text: "Kompas — koki — takaran bumbu" },
      ],
      "A"
    ),
    explanation:
      "Hubungan analoginya adalah 'dokumen panduan teknis — profesi pengguna — objek perencanaan'. Cetak biru membantu arsitek menentukan struktur bangunan.\n\nCara Cepat: Cek pasangan dua kata pertama saja ('dokumen acuan — profesi'): hanya 'Cetak biru — arsitek' yang logis; Stetoskop–harga obat, Kamus–pelukis, Mikroskop–kasir, dan Kompas–koki jelas tidak nyambung.",
  },

  // -------------------- VERBAL: SILOGISME (TIU-010 s.d. TIU-013) --------------------
  {
    code: "TIU-010",
    subtest: "TIU",
    topic: "Verbal (Silogisme & Penalaran)",
    prompt:
      "Jika suatu instansi menerapkan sistem tanda tangan elektronik tersertifikasi, maka proses disposisi surat menjadi lebih cepat.\nJika proses disposisi surat menjadi lebih cepat, maka kepuasan masyarakat meningkat.\nSaat ini kepuasan masyarakat di Instansi X tidak meningkat.\n\nKesimpulan yang sah dari premis-premis tersebut adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Instansi X sudah menerapkan tanda tangan elektronik tersertifikasi tetapi pegawainya lambat.",
        },
        {
          key: "B",
          text: "Instansi X belum menerapkan sistem tanda tangan elektronik tersertifikasi.",
        },
        {
          key: "C",
          text: "Proses disposisi surat di Instansi X sudah cepat namun masyarakat tetap tidak puas.",
        },
        {
          key: "D",
          text: "Sebagian surat di Instansi X menggunakan tanda tangan elektronik.",
        },
        {
          key: "E",
          text: "Tidak dapat ditarik kesimpulan karena jumlah pegawai tidak diketahui.",
        },
      ],
      "B"
    ),
    explanation:
      "Silogisme hipotetis: P → Q dan Q → R menghasilkan P → R. Diketahui ~R (kepuasan masyarakat tidak meningkat). Dengan modus tollens, diperoleh ~P: Instansi X belum menerapkan sistem tanda tangan elektronik tersertifikasi.\n\nCara Cepat: Rantai sebab-akibat (TTE → Cepat → Puas) diputus di ujung dengan ingkaran ('tidak puas'), maka langsung tarik ingkaran ke paling awal ('belum menerapkan TTE').",
  },
  {
    code: "TIU-011",
    subtest: "TIU",
    topic: "Verbal (Silogisme & Penalaran)",
    prompt:
      "Semua peserta seleksi yang lolos tahap SKD berhak mengikuti tahap SKB.\nTidak ada peserta yang terlambat registrasi yang lolos tahap SKD.\n\nKesimpulan yang paling tepat adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Sebagian peserta yang terlambat registrasi tetap boleh mengikuti tahap SKB.",
        },
        {
          key: "B",
          text: "Semua peserta yang tidak terlambat registrasi pasti lolos tahap SKD.",
        },
        {
          key: "C",
          text: "Tidak ada peserta yang terlambat registrasi yang lolos tahap SKD untuk mengikuti tahap SKB.",
        },
        {
          key: "D",
          text: "Peserta yang mengikuti tahap SKB pasti tidak terlambat registrasi.",
        },
        {
          key: "E",
          text: "Semua peserta tahap SKB adalah peserta yang datang paling awal.",
        },
      ],
      "D"
    ),
    explanation:
      "Himpunan peserta SKD yang lolos berada di dalam himpunan 'tidak terlambat registrasi'. Karena syarat mengikuti SKB adalah lolos SKD, maka setiap peserta yang mengikuti tahap SKB pasti tidak terlambat registrasi. Pernyataan 'semua yang tidak terlambat pasti lolos SKD' keliru karena tidak terlambat bukan jaminan lolos nilai SKD.\n\nCara Cepat: Buat rantai syarat: Ikut SKB → Lolos SKD → Tidak terlambat registrasi. Coret bagian tengah ('Lolos SKD'), langsung didapat: Peserta tahap SKB pasti tidak terlambat registrasi.",
  },
  {
    code: "TIU-012",
    subtest: "TIU",
    topic: "Verbal (Silogisme & Penalaran)",
    prompt:
      "Setiap analis kebijakan wajib menguasai analisis data statistik atau analisis hukum administrasi.\nDian adalah seorang analis kebijakan, tetapi ia tidak menguasai analisis hukum administrasi.\n\nKesimpulan yang tepat adalah...",
    options: makeBinaryOptions(
      [
        { key: "A", text: "Dian tidak layak menjadi analis kebijakan." },
        { key: "B", text: "Dian menguasai analisis data statistik." },
        {
          key: "C",
          text: "Dian menguasai analisis data statistik sekaligus hukum administrasi.",
        },
        { key: "D", text: "Sebagian analis kebijakan tidak menguasai keduanya." },
        { key: "E", text: "Dian bukan seorang analis kebijakan." },
      ],
      "B"
    ),
    explanation:
      "Menggunakan silogisme disjungtif: (P ∨ Q) benar dan ~Q benar, maka P pasti benar. Karena Dian analis kebijakan dan tidak menguasai hukum administrasi, maka Dian pasti menguasai analisis data statistik.\n\nCara Cepat: Jika syarat wajibnya 'A atau B' lalu satu pilihan ('B') dicoret, maka pilihan lainnya ('A' = analisis data statistik) otomatis pasti benar.",
  },
  {
    code: "TIU-013",
    subtest: "TIU",
    topic: "Verbal (Silogisme & Penalaran)",
    prompt:
      "Semua arsip vital negara disimpan di ruang tahan api.\nSebagian dokumen kontrak proyek adalah arsip vital negara.\n\nKesimpulan yang paling sahih adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Semua dokumen kontrak proyek disimpan di ruang tahan api.",
        },
        {
          key: "B",
          text: "Sebagian dokumen kontrak proyek disimpan di ruang tahan api.",
        },
        {
          key: "C",
          text: "Semua yang disimpan di ruang tahan api adalah dokumen kontrak proyek.",
        },
        {
          key: "D",
          text: "Sebagian arsip vital negara tidak disimpan di ruang tahan api.",
        },
        {
          key: "E",
          text: "Tidak ada dokumen kontrak proyek yang disimpan di ruang biasa.",
        },
      ],
      "B"
    ),
    explanation:
      "Premis mayor universal (Semua A adalah B) dan premis minor partikular (Sebagian C adalah A) menghasilkan kesimpulan partikular: Sebagian C adalah B (Sebagian dokumen kontrak proyek disimpan di ruang tahan api).\n\nCara Cepat: Rumus baku 'Semua + Sebagian = Sebagian'. Coret kata penghubung yang sama ('arsip vital negara'), langsung gabungkan sisa kalimat menjadi 'Sebagian dokumen kontrak proyek disimpan di ruang tahan api'.",
  },

  // -------------------- VERBAL: PENALARAN ANALITIS (TIU-014 s.d. TIU-017) --------------------
  {
    code: "TIU-014",
    subtest: "TIU",
    topic: "Verbal (Penalaran Analitis)",
    prompt:
      "Lima instansi (K, L, M, N, O) dijadwalkan melakukan presentasi inovasi layanan secara berurutan dari Senin hingga Jumat dengan ketentuan:\n- Instansi M tampil tepat sebelum Instansi K.\n- Instansi O tampil pada hari Rabu.\n- Instansi L tampil setelah Instansi O, tetapi bukan pada hari terakhir.\n\nInstansi manakah yang tampil pada hari Jumat?",
    options: makeBinaryOptions(
      [
        { key: "A", text: "Instansi K" },
        { key: "B", text: "Instansi L" },
        { key: "C", text: "Instansi M" },
        { key: "D", text: "Instansi N" },
        { key: "E", text: "Instansi O" },
      ],
      "D"
    ),
    explanation:
      "Rabu = O. L tampil setelah O (Kamis/Jumat) namun bukan hari terakhir, jadi Kamis = L. Sisa hari adalah Senin, Selasa, Jumat. Pasangan berurutan (M tepat sebelum K) hanya bisa menempati Senin (M) dan Selasa (K). Maka satu-satunya instansi tersisa untuk Jumat adalah N.\n\nCara Cepat: Isi slot pasti dulu: _ , _ , O , L , _. Karena M–K wajib berdampingan (butuh 2 slot bersebelahan), keduanya pasti di Senin–Selasa, sehingga huruf tersisa (N) otomatis mengisi Jumat.",
  },
  {
    code: "TIU-015",
    subtest: "TIU",
    topic: "Verbal (Penalaran Analitis)",
    prompt:
      "Enam pegawai (A, B, C, D, E, F) duduk mengelilingi meja bundar dengan 6 kursi berjarak sama menghadap ke pusat meja:\n- A duduk berhadapan langsung dengan D.\n- B duduk tepat di sebelah kiri A.\n- C duduk di antara B dan D.\n- E duduk tepat di sebelah kiri D.\n\nSiapakah yang duduk berhadapan langsung dengan B?",
    options: makeBinaryOptions(
      [
        { key: "A", text: "A" },
        { key: "B", text: "C" },
        { key: "C", text: "E" },
        { key: "D", text: "F" },
        { key: "E", text: "D" },
      ],
      "C"
    ),
    explanation:
      "Posisikan 6 kursi searah jarum jam (1–6) menghadap pusat meja: A=1 dan D=4 (berhadapan). Sebelah kiri A adalah kursi 2 (B), sehingga C di antara B(2) dan D(4) menempati kursi 3. Menghadap pusat meja dari kursi 4 (D), sebelah kiri D adalah kursi 5 (E), dan kursi terakhir 6 ditempati F. Pasangan berhadapan adalah (A–D), (B–E), dan (C–F). Maka yang berhadapan langsung dengan B adalah E.\n\nCara Cepat: Gunakan simetri garis hadapan: karena A berhadapan dengan D, maka orang tepat di sebelah kiri A (yaitu B) pasti berhadapan langsung dengan orang tepat di sebelah kiri D (yaitu E) tanpa perlu menggambar kursi lain.",
  },
  {
    code: "TIU-016",
    subtest: "TIU",
    topic: "Verbal (Penalaran Analitis)",
    prompt:
      "Dalam evaluasi kinerja empat cabang pelayanan (Utara, Selatan, Timur, Barat):\n- Skor Cabang Timur lebih tinggi daripada Cabang Barat.\n- Skor Cabang Utara lebih rendah daripada Cabang Selatan, tetapi lebih tinggi daripada Cabang Timur.\n\nUrutan cabang dari skor tertinggi hingga terendah adalah...",
    options: makeBinaryOptions(
      [
        { key: "A", text: "Selatan, Utara, Timur, Barat" },
        { key: "B", text: "Utara, Selatan, Timur, Barat" },
        { key: "C", text: "Selatan, Timur, Utara, Barat" },
        { key: "D", text: "Timur, Selatan, Utara, Barat" },
        { key: "E", text: "Selatan, Utara, Barat, Timur" },
      ],
      "A"
    ),
    explanation:
      "Dari premis: Selatan > Utara, Utara > Timur, dan Timur > Barat. Maka urutan lengkap dari tertinggi ke terendah adalah Selatan > Utara > Timur > Barat.\n\nCara Cepat: Cukup identifikasi ujung tertinggi (Selatan, karena Utara < Selatan) dan ujung terendah (Barat, karena Timur > Barat), lalu sambungkan: Selatan – Utara – Timur – Barat.",
  },
  {
    code: "TIU-017",
    subtest: "TIU",
    topic: "Verbal (Penalaran Analitis)",
    prompt:
      "Sebuah tim proyek membutuhkan tepat 3 orang dari 5 kandidat (P, Q, R, S, T) dengan syarat:\n- Jika P dipilih, maka Q harus dipilih.\n- R dan S tidak boleh dipilih bersamaan.\n- T wajib dipilih jika R tidak dipilih.\n\nManakah kombinasi tim berikut yang MEMENUHI seluruh persyaratan?",
    options: makeBinaryOptions(
      [
        { key: "A", text: "P, R, T" },
        { key: "B", text: "Q, R, S" },
        { key: "C", text: "P, Q, S" },
        { key: "D", text: "P, Q, T" },
        { key: "E", text: "P, S, T" },
      ],
      "D"
    ),
    explanation:
      "Uji tiap kombinasi terhadap ketiga syarat: kombinasi 'P, R, T' dan 'P, S, T' gagal karena memuat P tanpa Q; 'Q, R, S' gagal karena R dan S dipilih bersamaan; 'P, Q, S' gagal karena R tidak dipilih tetapi T juga tidak dipilih. Hanya kombinasi 'P, Q, T' yang memenuhi seluruh syarat (P bersama Q, R & S tidak bersama, serta T dipilih saat R absen).\n\nCara Cepat: Eliminasi cepat dengan aturan paling ketat: (1) coret semua kombinasi yang ada P tapi tanpa Q; (2) coret yang memuat R dan S bersama; (3) coret yang tanpa R sekaligus tanpa T → langsung tersisa 'P, Q, T'.",
  },

  // -------------------- NUMERIK: BERHITUNG & PERBANDINGAN KUANTITATIF (TIU-018 s.d. TIU-022) --------------------
  {
    code: "TIU-018",
    subtest: "TIU",
    topic: "Numerik (Berhitung)",
    prompt:
      "Hasil dari (3/4 × 240) + (35% × 200) − 12² adalah...",
    options: makeBinaryOptions(
      [
        { key: "A", text: "96" },
        { key: "B", text: "104" },
        { key: "C", text: "106" },
        { key: "D", text: "116" },
        { key: "E", text: "126" },
      ],
      "C"
    ),
    explanation:
      "Hitung tiap suku: 3/4 × 240 = 180; 35% × 200 = 70; 12² = 144. Maka 180 + 70 − 144 = 250 − 144 = 106.\n\nCara Cepat: Coret angka mudah dulu: 240/4 = 60 (×3 = 180) dan 35 × 2 = 70 → 180 + 70 = 250. Cek angka satuan 250 − 144 → 0 − 4 berakhir digit 6, lalu hitung singkat 250 − 144 = 106.",
  },
  {
    code: "TIU-019",
    subtest: "TIU",
    topic: "Numerik (Berhitung)",
    prompt:
      "Diketahui sistem persamaan 2x + 3y = 31 dan x − y = 3.\nNilai dari 4x − 2y adalah...",
    options: makeBinaryOptions(
      [
        { key: "A", text: "18" },
        { key: "B", text: "20" },
        { key: "C", text: "22" },
        { key: "D", text: "24" },
        { key: "E", text: "26" },
      ],
      "C"
    ),
    explanation:
      "Dari x − y = 3 diperoleh x = y + 3. Substitusi ke persamaan pertama: 2(y + 3) + 3y = 31 → 5y + 6 = 31 → 5y = 25 → y = 5, sehingga x = 8. Maka 4x − 2y = 4(8) − 2(5) = 32 − 10 = 22.\n\nCara Cepat: Perhatikan yang ditanya 4x − 2y = 2(2x − y). Karena x − y = 3, cukup eliminasi cepat: (2x + 3y) + 3(x − y) = 31 + 9 → 5x = 40 → x = 8, y = 5 → 2(16 − 5) = 22.",
  },
  {
    code: "TIU-020",
    subtest: "TIU",
    topic: "Numerik (Perbandingan Kuantitatif)",
    prompt:
      "Diketahui:\nX = 15% dari 360\nY = 0,45 × 120\n\nHubungan yang tepat antara kuantitas X dan Y adalah...",
    options: makeBinaryOptions(
      [
        { key: "A", text: "X > Y" },
        { key: "B", text: "X < Y" },
        { key: "C", text: "X = Y" },
        { key: "D", text: "X = 2Y" },
        { key: "E", text: "Hubungan X dan Y tidak dapat ditentukan" },
      ],
      "C"
    ),
    explanation:
      "X = 0,15 × 360 = 54. Y = 0,45 × 120 = 54. Oleh karena itu, X = Y.\n\nCara Cepat: Tidak perlu dikalikan tuntas! Geser faktor 3 dari 360 ke 15%: 15% × (3 × 120) = (15% × 3) × 120 = 45% × 120 = 0,45 × 120 = Y. Jadi langsung terlihat X = Y.",
  },
  {
    code: "TIU-021",
    subtest: "TIU",
    topic: "Numerik (Perbandingan Kuantitatif)",
    prompt:
      "Suatu proyek pemetaan wilayah direncanakan selesai dalam 20 hari oleh 18 tenaga teknis.\nJika P adalah jumlah tambahan tenaga teknis yang diperlukan agar proyek selesai dalam 12 hari, dan Q = 10, maka hubungan yang tepat antara P dan Q adalah...",
    options: makeBinaryOptions(
      [
        { key: "A", text: "P > Q" },
        { key: "B", text: "P < Q" },
        { key: "C", text: "P = Q" },
        { key: "D", text: "P = 2Q" },
        { key: "E", text: "Tidak dapat ditentukan" },
      ],
      "A"
    ),
    explanation:
      "Perbandingan berbalik nilai: total beban kerja = 18 × 20 = 360 orang-hari. Untuk selesai dalam 12 hari dibutuhkan 360 / 12 = 30 orang. Tambahan tenaga P = 30 − 18 = 12 orang. Karena Q = 10, maka P > Q.\n\nCara Cepat: Pakai rumus langsung tambahan pekerja = pekerja awal × (selisih hari / hari baru) = 18 × (8 / 12) = 18 × (2/3) = 12. Bandingkan 12 > 10 → P > Q.",
  },
  {
    code: "TIU-022",
    subtest: "TIU",
    topic: "Numerik (Perbandingan Kuantitatif)",
    prompt:
      "Sebuah toko alat kantor menjual printer seharga Rp200.000 (harga promo).\n- Kuantitas X adalah harga akhir setelah diskon berturut-turut 20% lalu 10%.\n- Kuantitas Y adalah harga akhir setelah diskon tunggal 30%.\n\nHubungan antara X dan Y adalah...",
    options: makeBinaryOptions(
      [
        { key: "A", text: "X > Y" },
        { key: "B", text: "X < Y" },
        { key: "C", text: "X = Y" },
        { key: "D", text: "X + Y = Rp280.000" },
        { key: "E", text: "Hubungan tidak dapat ditentukan" },
      ],
      "A"
    ),
    explanation:
      "Diskon berturut 20% lalu 10%: X = 200.000 × 0,8 × 0,9 = Rp144.000 (setara diskon efektif 28%). Diskon tunggal 30%: Y = 200.000 × 0,7 = Rp140.000. Jadi X > Y.\n\nCara Cepat: Tanpa menghitung harga Rp200.000! Rumus diskon gabungan a% + b% = (a + b) − (a×b)/100 = 30% − 2% = 28%. Karena diskon X (28%) lebih kecil daripada diskon Y (30%), harga bayar X pasti lebih mahal (X > Y).",
  },

  // -------------------- NUMERIK: DERET ANGKA (TIU-023 s.d. TIU-026) --------------------
  {
    code: "TIU-023",
    subtest: "TIU",
    topic: "Numerik (Deret Angka)",
    prompt:
      "Tentukan bilangan selanjutnya pada deret berikut:\n\n3,  7,  13,  21,  31,  43,  ...",
    options: makeBinaryOptions(
      [
        { key: "A", text: "53" },
        { key: "B", text: "55" },
        { key: "C", text: "57" },
        { key: "D", text: "59" },
        { key: "E", text: "61" },
      ],
      "C"
    ),
    explanation:
      "Selisih antarsuku bertingkat genap: +4, +6, +8, +10, +12. Maka selisih berikutnya adalah +14, sehingga 43 + 14 = 57.\n\nCara Cepat: Cukup cek dua selisih terakhir (31 − 21 = 10 dan 43 − 31 = 12) → beda naik +2 tiap langkah, jadi langsung tambahkan 14 ke 43 → 57.",
  },
  {
    code: "TIU-024",
    subtest: "TIU",
    topic: "Numerik (Deret Angka)",
    prompt:
      "Perhatikan deret angka menurun berikut:\n\n100,  96,  88,  76,  60,  ...\n\nBilangan yang tepat untuk melengkapi deret tersebut adalah...",
    options: makeBinaryOptions(
      [
        { key: "A", text: "36" },
        { key: "B", text: "40" },
        { key: "C", text: "42" },
        { key: "D", text: "44" },
        { key: "E", text: "48" },
      ],
      "B"
    ),
    explanation:
      "Pola pengurangan kelipatan 4: −4, −8, −12, −16. Langkah berikutnya adalah −20, sehingga 60 − 20 = 40.\n\nCara Cepat: Lihat dua selisih terakhir: 88→76 (−12) dan 76→60 (−16). Pengurangan membesar 4 tiap langkah, jadi langkah berikutnya langsung 60 − 20 = 40.",
  },
  {
    code: "TIU-025",
    subtest: "TIU",
    topic: "Numerik (Deret Angka)",
    prompt:
      "Tentukan bilangan selanjutnya dari pola berikut:\n\n2,  5,  11,  23,  47,  ...",
    options: makeBinaryOptions(
      [
        { key: "A", text: "85" },
        { key: "B", text: "91" },
        { key: "C", text: "93" },
        { key: "D", text: "95" },
        { key: "E", text: "97" },
      ],
      "D"
    ),
    explanation:
      "Setiap suku diperoleh dengan rumus (2 × suku sebelumnya) + 1: 2→5→11→23→47→(47×2)+1 = 95.\n\nCara Cepat: Selisih deret berlipat ganda: +3, +6, +12, +24 → berikutnya +48, atau langsung gandakan suku terakhir lalu +1: (47 × 2) + 1 = 95.",
  },
  {
    code: "TIU-026",
    subtest: "TIU",
    topic: "Numerik (Deret Angka)",
    prompt:
      "Lengkapi dua bilangan berikut pada deret dua larik di bawah ini:\n\n5,  40,  10,  36,  15,  32,  ...,  ...",
    options: makeBinaryOptions(
      [
        { key: "A", text: "20 dan 28" },
        { key: "B", text: "20 dan 30" },
        { key: "C", text: "25 dan 28" },
        { key: "D", text: "18 dan 28" },
        { key: "E", text: "20 dan 24" },
      ],
      "A"
    ),
    explanation:
      "Larik posisi ganjil bertambah 5: 5, 10, 15, 20. Larik posisi genap berkurang 4: 40, 36, 32, 28. Jadi dua bilangan berikutnya adalah 20 dan 28.\n\nCara Cepat: Jika angka naik-turun drastis (kecil-besar-kecil-besar), langsung pisahkan jadi 2 larik loncat satu: (5, 10, 15 → 20) dan (40, 36, 32 → 28).",
  },

  // -------------------- NUMERIK: SOAL CERITA KOMPLEKS (TIU-027 s.d. TIU-030) --------------------
  {
    code: "TIU-027",
    subtest: "TIU",
    topic: "Numerik (Soal Cerita)",
    prompt:
      "Jarak antara Kota P dan Kota Q adalah 310 km. Mobil dinas A berangkat dari Kota P menuju Kota Q pukul 07.00 WIB dengan kecepatan rata-rata 60 km/jam. Setengah jam kemudian, Mobil dinas B berangkat dari Kota Q menuju Kota P melalui jalur yang sama dengan kecepatan rata-rata 80 km/jam. Pada pukul berapakah kedua mobil tersebut akan berpapasan?",
    options: makeBinaryOptions(
      [
        { key: "A", text: "09.00 WIB" },
        { key: "B", text: "09.15 WIB" },
        { key: "C", text: "09.30 WIB" },
        { key: "D", text: "09.45 WIB" },
        { key: "E", text: "10.00 WIB" },
      ],
      "C"
    ),
    explanation:
      "Saat pukul 07.30 WIB, Mobil A sudah menempuh 0,5 × 60 = 30 km, sehingga sisa jarak keduanya adalah 310 − 30 = 280 km. Waktu berpapasan sejak 07.30 = 280 / (60 + 80) = 280 / 140 = 2 jam. Jadi keduanya berpapasan pukul 07.30 + 2 jam = 09.30 WIB.\n\nCara Cepat: Rumus berpapasan beda jam berangkat: t = (Jarak − Jarak duluan) / (v₁ + v₂) = (310 − 30) / 140 = 2 jam → hitung dari jam berangkat yang lebih akhir: 07.30 + 2 jam = 09.30 WIB.",
  },
  {
    code: "TIU-028",
    subtest: "TIU",
    topic: "Numerik (Soal Cerita)",
    prompt:
      "Nilai rata-rata ujian diklat dari 18 peserta adalah 75. Setelah 2 peserta ujian susulan ikut dinilai, rata-rata keseluruhan 20 peserta meningkat menjadi 76. Berapakah nilai rata-rata dari 2 peserta ujian susulan tersebut?",
    options: makeBinaryOptions(
      [
        { key: "A", text: "80" },
        { key: "B", text: "82" },
        { key: "C", text: "84" },
        { key: "D", text: "85" },
        { key: "E", text: "88" },
      ],
      "D"
    ),
    explanation:
      "Total nilai 18 peserta = 18 × 75 = 1.350. Total nilai 20 peserta = 20 × 76 = 1.520. Selisih total untuk 2 peserta susulan = 1.520 − 1.350 = 170. Rata-rata keduanya = 170 / 2 = 85.\n\nCara Cepat: Tanpa menghitung 18×75! Rata-rata naik +1 untuk semua 20 orang (total surplus = 20 × 1 = 20). Surplus itu disumbangkan oleh 2 peserta baru (masing-masing +10 di atas rata-rata awal 75) → 75 + 10 = 85.",
  },
  {
    code: "TIU-029",
    subtest: "TIU",
    topic: "Numerik (Soal Cerita)",
    prompt:
      "Sebuah koperasi pegawai membeli 40 paket alat tulis dengan total modal Rp6.000.000. Sebanyak 30 paket terjual dengan keuntungan 20% per paket, sedangkan 10 paket sisanya dijual dengan potongan 10% dari harga beli karena kemasan sedikit rusak. Berapa persentase keuntungan bersih total yang diperoleh koperasi?",
    options: makeBinaryOptions(
      [
        { key: "A", text: "10%" },
        { key: "B", text: "12,5%" },
        { key: "C", text: "15%" },
        { key: "D", text: "17,5%" },
        { key: "E", text: "20%" },
      ],
      "B"
    ),
    explanation:
      "Harga beli per paket = Rp6.000.000 / 40 = Rp150.000. Penjualan 30 paket = 30 × (150.000 × 1,2) = Rp5.400.000. Penjualan 10 paket = 10 × (150.000 × 0,9) = Rp1.350.000. Total penjualan = Rp6.750.000. Laba bersih = Rp750.000, persentase = (750.000 / 6.000.000) × 100% = 12,5%.\n\nCara Cepat: Abaikan nominal Rp6.000.000! Pakai bobot proporsi (30:10 = 3:1 dari total 4 bagian): % laba total = (3 × (+20%) + 1 × (−10%)) / 4 = (60% − 10%) / 4 = 50% / 4 = 12,5%.",
  },
  {
    code: "TIU-030",
    subtest: "TIU",
    topic: "Numerik (Soal Cerita)",
    prompt:
      "Lima tahun yang lalu, perbandingan usia Raka dan Dina adalah 3 : 2. Saat ini jumlah usia mereka berdua adalah 50 tahun. Berapakah usia Dina 4 tahun yang akan datang?",
    options: makeBinaryOptions(
      [
        { key: "A", text: "21 tahun" },
        { key: "B", text: "23 tahun" },
        { key: "C", text: "25 tahun" },
        { key: "D", text: "27 tahun" },
        { key: "E", text: "29 tahun" },
      ],
      "C"
    ),
    explanation:
      "Jumlah usia 5 tahun lalu = 50 − (2 × 5) = 40 tahun. Usia Dina 5 tahun lalu = (2 / (3 + 2)) × 40 = 16 tahun. Usia Dina saat ini = 16 + 5 = 21 tahun. Maka 4 tahun yang akan datang, usia Dina = 21 + 4 = 25 tahun.\n\nCara Cepat: Total rasio 3 + 2 = 5 bagian bernilai 40 tahun (50 − 10), jadi 1 bagian = 8 tahun. Dina 5 tahun lalu = 2 × 8 = 16 tahun → lompat langsung 5 + 4 = 9 tahun ke depan: 16 + 9 = 25 tahun.",
  },

  // -------------------- FIGURAL TAMBAHAN DENGAN SVG (TIU-031 s.d. TIU-035) --------------------
  {
    code: "TIU-031",
    subtest: "TIU",
    topic: "Figural (Analogi Gambar)",
    prompt:
      "Perhatikan hubungan perubahan pada pasangan gambar pertama di sebelah kiri, lalu terapkan pola perubahan yang sama pada gambar di sebelah kanan untuk mengisi tanda tanya (?)!",
    visual: {
      type: "analogy-pair",
      leftA: { shape: "circle", count: 1, style: "outline" },
      leftB: { shape: "circle", count: 3, style: "solid" },
      rightA: { shape: "diamond", count: 1, style: "outline" },
    },
    isSvgOptions: true,
    options: makeBinaryOptions(
      [
        {
          key: "A",
          visual: {
            type: "matrix-option",
            spec: { shape: "diamond", count: 2, style: "solid" },
          },
        },
        {
          key: "B",
          visual: {
            type: "matrix-option",
            spec: { shape: "diamond", count: 3, style: "outline" },
          },
        },
        {
          key: "C",
          visual: {
            type: "matrix-option",
            spec: { shape: "diamond", count: 3, style: "solid" },
          },
        },
        {
          key: "D",
          visual: {
            type: "matrix-option",
            spec: { shape: "square", count: 3, style: "solid" },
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
      "Pada pasangan pertama: bentuk tetap (lingkaran), jumlah berubah dari 1 menjadi 3, dan isian berubah dari putih (outline) menjadi penuh (solid). Menerapkan pola yang sama pada 1 belah ketupat (diamond) putih menghasilkan 3 belah ketupat penuh.\n\nCara Cepat: Catat 3 kode transformasi sekaligus: Bentuk = Tetap (belah ketupat), Jumlah = 1→3, Isi = Putih→Penuh → langsung cari gambar 3 belah ketupat penuh.",
  },
  {
    code: "TIU-032",
    subtest: "TIU",
    topic: "Figural (Analogi Gambar)",
    prompt:
      "Tentukan gambar yang paling tepat menggantikan tanda tanya (?) agar memiliki hubungan analogi yang sama dengan pasangan gambar di sebelah kiri!",
    visual: {
      type: "analogy-pair",
      leftA: { shape: "square", count: 3, style: "solid" },
      leftB: { shape: "square", count: 2, style: "striped" },
      rightA: { shape: "triangle", count: 2, style: "striped" },
    },
    isSvgOptions: true,
    options: makeBinaryOptions(
      [
        {
          key: "A",
          visual: {
            type: "matrix-option",
            spec: { shape: "triangle", count: 1, style: "outline" },
          },
        },
        {
          key: "B",
          visual: {
            type: "matrix-option",
            spec: { shape: "triangle", count: 1, style: "solid" },
          },
        },
        {
          key: "C",
          visual: {
            type: "matrix-option",
            spec: { shape: "triangle", count: 3, style: "outline" },
          },
        },
        {
          key: "D",
          visual: {
            type: "matrix-option",
            spec: { shape: "circle", count: 1, style: "outline" },
          },
        },
        {
          key: "E",
          visual: {
            type: "matrix-option",
            spec: { shape: "triangle", count: 2, style: "outline" },
          },
        },
      ],
      "A"
    ),
    explanation:
      "Pasangan kiri menurunkan satu tingkat jumlah (3 → 2) sekaligus satu tingkat kepekatan warna (penuh → abu-abu) dengan bentuk tetap. Diterapkan pada 2 segitiga abu-abu akan menurunkan jumlah menjadi 1 dan kepekatan menjadi putih/outline, sehingga hasilnya 1 segitiga putih.\n\nCara Cepat: Rumus perubahan = (−1 jumlah, −1 level warna, bentuk tetap). Dari (2 segitiga abu-abu) langsung turun satu tingkat menjadi 1 segitiga putih (outline).",
  },
  {
    code: "TIU-033",
    subtest: "TIU",
    topic: "Figural (Serial Gambar)",
    prompt:
      "Amati pola rotasi panah dan perpindahan titik kuning dari kiri ke kanan berikut ini. Gambar manakah yang tepat untuk mengisi kotak bertanda tanya (?)?",
    visual: {
      type: "serial-sequence",
      items: [
        { angleDeg: 90, dotPos: "br", dotColor: "#f59e0b" },
        { angleDeg: 180, dotPos: "tr", dotColor: "#f59e0b" },
        { angleDeg: 270, dotPos: "tl", dotColor: "#f59e0b" },
        { angleDeg: 0, dotPos: "bl", dotColor: "#f59e0b" },
        { angleDeg: 0, dotPos: "tl", dotColor: "#f59e0b", isQuestion: true },
      ],
    },
    isSvgOptions: true,
    options: makeBinaryOptions(
      [
        {
          key: "A",
          visual: {
            type: "serial-box",
            spec: { angleDeg: 90, dotPos: "tr", dotColor: "#f59e0b" },
          },
        },
        {
          key: "B",
          visual: {
            type: "serial-box",
            spec: { angleDeg: 90, dotPos: "br", dotColor: "#f59e0b" },
          },
        },
        {
          key: "C",
          visual: {
            type: "serial-box",
            spec: { angleDeg: 45, dotPos: "br", dotColor: "#f59e0b" },
          },
        },
        {
          key: "D",
          visual: {
            type: "serial-box",
            spec: { angleDeg: 270, dotPos: "br", dotColor: "#f59e0b" },
          },
        },
        {
          key: "E",
          visual: {
            type: "serial-box",
            spec: { angleDeg: 90, dotPos: "bl", dotColor: "#f59e0b" },
          },
        },
      ],
      "B"
    ),
    explanation:
      "Dua pola berjalan bersamaan: (1) Panah berputar 90° searah jarum jam (90° → 180° → 270° → 0° → kembali ke 90°/mengarah ke kanan). (2) Titik kuning berpindah berlawanan arah jarum jam (kanan-bawah → kanan-atas → kiri-atas → kiri-bawah → kembali ke kanan-bawah). Jadi gambar yang tepat adalah panah menghadap kanan (90°) dengan titik kuning di kanan-bawah.\n\nCara Cepat: Baik rotasi 90° (4 posisi) maupun perpindahan 4 sudut sama-sama bersiklus 4 langkah! Artinya gambar ke-5 PASTI identik dengan gambar ke-1 (panah kanan, titik kanan-bawah).",
  },
  {
    code: "TIU-034",
    subtest: "TIU",
    topic: "Figural (Penalaran Matriks 3x3 - Baru 2026)",
    prompt:
      "Perhatikan matriks 3×3 berikut dengan pola distribusi Latin Square (setiap baris dan kolom memuat variasi bentuk, jumlah, dan warna yang unik). Pilihlah gambar yang tepat untuk melengkapi sel (?)!",
    visual: {
      type: "matrix-grid",
      rows: [
        [
          { shape: "circle", count: 1, style: "outline" },
          { shape: "square", count: 2, style: "striped" },
          { shape: "triangle", count: 3, style: "solid" },
        ],
        [
          { shape: "square", count: 3, style: "solid" },
          { shape: "triangle", count: 1, style: "outline" },
          { shape: "circle", count: 2, style: "striped" },
        ],
        [
          { shape: "triangle", count: 2, style: "striped" },
          { shape: "circle", count: 3, style: "solid" },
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
            spec: { shape: "square", count: 1, style: "solid" },
          },
        },
        {
          key: "B",
          visual: {
            type: "matrix-option",
            spec: { shape: "square", count: 1, style: "outline" },
          },
        },
        {
          key: "C",
          visual: {
            type: "matrix-option",
            spec: { shape: "square", count: 2, style: "outline" },
          },
        },
        {
          key: "D",
          visual: {
            type: "matrix-option",
            spec: { shape: "circle", count: 1, style: "outline" },
          },
        },
        {
          key: "E",
          visual: {
            type: "matrix-option",
            spec: { shape: "triangle", count: 1, style: "outline" },
          },
        },
      ],
      "B"
    ),
    explanation:
      "Pada setiap baris dan kolom, terdapat tepat satu Lingkaran, Persegi, dan Segitiga; satu jumlah (1, 2, 3); serta satu corak (putih, abu-abu, penuh). Pada Baris 3 sudah ada Segitiga (2, abu-abu) dan Lingkaran (3, penuh). Maka yang belum ada adalah 1 Persegi putih (outline).\n\nCara Cepat: Cek 'yang belum muncul' di Baris 3 saja (tanpa melihat Baris 1–2): bentuk kurang Persegi, jumlah kurang 1, corak kurang putih → langsung pilih 1 Persegi putih.",
  },
  {
    code: "TIU-035",
    subtest: "TIU",
    topic: "Figural (Penalaran Matriks 3x3 - Baru 2026)",
    prompt:
      "Analisislah pola perubahan bentuk, jumlah, dan warna isi pada matriks 3×3 di bawah ini, lalu tentukan isi kotak bertanda tanya (?)!",
    visual: {
      type: "matrix-grid",
      rows: [
        [
          { shape: "diamond", count: 3, style: "solid" },
          { shape: "diamond", count: 2, style: "outline" },
          { shape: "diamond", count: 1, style: "striped" },
        ],
        [
          { shape: "circle", count: 3, style: "outline" },
          { shape: "circle", count: 2, style: "striped" },
          { shape: "circle", count: 1, style: "solid" },
        ],
        [
          { shape: "square", count: 3, style: "striped" },
          { shape: "square", count: 2, style: "solid" },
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
            spec: { shape: "square", count: 1, style: "solid" },
          },
        },
        {
          key: "B",
          visual: {
            type: "matrix-option",
            spec: { shape: "square", count: 1, style: "striped" },
          },
        },
        {
          key: "C",
          visual: {
            type: "matrix-option",
            spec: { shape: "square", count: 2, style: "outline" },
          },
        },
        {
          key: "D",
          visual: {
            type: "matrix-option",
            spec: { shape: "square", count: 1, style: "outline" },
          },
        },
        {
          key: "E",
          visual: {
            type: "matrix-option",
            spec: { shape: "diamond", count: 1, style: "outline" },
          },
        },
      ],
      "D"
    ),
    explanation:
      "Tiga pola sekaligus: (1) Bentuk konstan per baris: Baris 3 = Persegi. (2) Jumlah menurun dari kiri ke kanan (3 → 2 → 1), sehingga Kolom 3 berisi 1 buah. (3) Warna isi unik di setiap baris & kolom (putih, abu-abu, penuh): Baris 3 sudah punya abu-abu dan penuh, sehingga sisanya adalah putih/outline. Jadi jawaban yang tepat adalah 1 Persegi putih.\n\nCara Cepat: Cukup baca Baris 3: bentuknya Persegi, jumlahnya turun (3→2→1), dan warna yang belum muncul di Baris 3 adalah putih → langsung pilih 1 Persegi putih.",
  },
];
