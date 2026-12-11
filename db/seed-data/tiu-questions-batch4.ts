import { makeBinaryOptions, type SeedQuestion } from "./types";

/**
 * Bank Soal 4 (HOTS + Lanjutan) — 35 Soal TIU (TIU-106 s.d. TIU-140)
 * Mencakup: Verbal Analogi Kompleks, Silogisme Biimplikasi/De Morgan/Dilema,
 * Penalaran Analitis 2D & Bersyarat, Pecahan Teleskopik/Identitas Aljabar,
 * Deret Prima/Kubik+n/3-Larik, Kerja 3 Tim/Aligasi/Siklis, serta 7 Soal Figural SVG Lanjutan.
 * Seluruh pembahasan bebas huruf opsi dan dilengkapi Cara Cepat.
 */
export const TIU_QUESTIONS_BATCH_4: SeedQuestion[] = [
  // -------------------- VERBAL: ANALOGI KOMPLEKS (TIU-106 s.d. TIU-109) --------------------
  {
    code: "TIU-106",
    subtest: "TIU",
    topic: "Verbal (Analogi)",
    prompt:
      "ANGGARAN : REALISASI : AUDIT = ...\n\nPilihlah rangkaian tiga kata dengan tahapan siklus tata kelola yang paling setara!",
    options: makeBinaryOptions(
      [
        { key: "A", text: "Rencana Kerja : Eksekusi : Evaluasi" },
        { key: "B", text: "Proposal : Printer : Kertas" },
        { key: "C", text: "Sekolah : Ujian : Seragam" },
        { key: "D", text: "Pasien : Resep : Apotek" },
        { key: "E", text: "Gedung : Fondasi : Atap" },
      ],
      "A"
    ),
    explanation:
      "Pola tiga kata tersebut adalah urutan siklus manajemen 'perencanaan → pelaksanaan → pemeriksaan/penilaian akhir'. Anggaran dilaksanakan menjadi realisasi lalu diperiksa lewat audit, sebagaimana Rencana Kerja dijalankan lewat eksekusi lalu dinilai melalui evaluasi.\n\nCara Cepat: Fokus pada urutan proses 'rencana → aksi → cek hasil'. Hanya 'Rencana Kerja : Eksekusi : Evaluasi' yang seluruhnya berupa tahapan proses manajemen.",
  },
  {
    code: "TIU-107",
    subtest: "TIU",
    topic: "Verbal (Analogi)",
    prompt:
      "ANTIBODI : PATOGEN = ...\n\nPasangan kata dengan hubungan mekanisme pertahanan terhadap ancaman yang paling tepat adalah...",
    options: makeBinaryOptions(
      [
        { key: "A", text: "Firewall : Serangan Siber" },
        { key: "B", text: "Virus : Komputer" },
        { key: "C", text: "Banjir : Tanggul" },
        { key: "D", text: "Hama : Pestisida" },
        { key: "E", text: "Api : Pemadam Kebakaran" },
      ],
      "A"
    ),
    explanation:
      "Urutan hubungannya adalah 'sistem pelindung/penangkal : ancaman yang dilawan'. Antibodi menangkal patogen sebagaimana Firewall menangkal serangan siber. Pasangan seperti Banjir:Tanggul, Hama:Pestisida, dan Api:Pemadam Kebakaran terbalik urutannya (ancaman dulu baru penangkal).\n\nCara Cepat: Jaga ARAH analogi! [Pelindung] : [Ancaman]. Langsung coret yang terbalik (ancaman di depan: Virus, Banjir, Hama, Api) → tersisa 'Firewall : Serangan Siber'.",
  },
  {
    code: "TIU-108",
    subtest: "TIU",
    topic: "Verbal (Analogi)",
    prompt:
      "PRESEDEN : HAKIM = ...\n\nPasangan kata yang memiliki hubungan analogis paling setara adalah...",
    options: makeBinaryOptions(
      [
        { key: "A", text: "Pedoman Klinis : Dokter" },
        { key: "B", text: "Pasien : Perawat" },
        { key: "C", text: "Terdakwa : Jaksa" },
        { key: "D", text: "Siswa : Kepala Sekolah" },
        { key: "E", text: "Panggung : Aktor" },
      ],
      "A"
    ),
    explanation:
      "Preseden (putusan pengadilan terdahulu) menjadi acuan normatif/profesional bagi hakim dalam memutus perkara, sebagaimana Pedoman Klinis menjadi acuan profesional bagi dokter dalam menentukan tindakan medis.\n\nCara Cepat: Buat kalimat '[Kata 1] adalah dokumen/standar acuan bagi [Kata 2]'. Empat pilihan lainnya berisi orang atau tempat, bukan standar acuan → langsung pilih 'Pedoman Klinis : Dokter'.",
  },
  {
    code: "TIU-109",
    subtest: "TIU",
    topic: "Verbal (Analogi)",
    prompt:
      "MONOPOLI : KOMPETISI = ...\n\nHubungan peniadaan/pembatasan yang paling analog adalah...",
    options: makeBinaryOptions(
      [
        { key: "A", text: "Sensor : Kebebasan Pers" },
        { key: "B", text: "Demokrasi : Pemilihan Umum" },
        { key: "C", text: "Transparansi : Akuntabilitas" },
        { key: "D", text: "Kolaborasi : Sinergi" },
        { key: "E", text: "Subsidi : Daya Beli" },
      ],
      "A"
    ),
    explanation:
      "Monopoli membatasi atau meniadakan kompetisi yang sehat di pasar, sebagaimana sensor membatasi atau meniadakan kebebasan pers. Empat pasangan lainnya justru saling mendukung/memperkuat.\n\nCara Cepat: Cek tanda hubungannya: Monopoli berlawanan/mematikan Kompetisi (−). Satu-satunya pasangan bertanda negatif (−) adalah 'Sensor : Kebebasan Pers'.",
  },

  // -------------------- VERBAL: SILOGISME MAJEMUK & LOGIKA LANJUTAN (TIU-110 s.d. TIU-114) --------------------
  {
    code: "TIU-110",
    subtest: "TIU",
    topic: "Verbal (Silogisme & Penalaran)",
    prompt:
      'Tentukan pernyataan yang SECARA LOGIS EKUIVALEN dengan kalimat implikasi berikut:\n\n"Jika sebuah aplikasi layanan publik lolos audit keamanan dan uji beban, maka aplikasi tersebut dapat diluncurkan secara nasional."',
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Jika aplikasi tidak dapat diluncurkan secara nasional, maka aplikasi tersebut tidak lolos audit keamanan atau tidak lolos uji beban.",
        },
        {
          key: "B",
          text: "Jika aplikasi tidak dapat diluncurkan secara nasional, maka aplikasi tersebut tidak lolos audit keamanan dan tidak lolos uji beban.",
        },
        {
          key: "C",
          text: "Jika aplikasi dapat diluncurkan secara nasional, maka aplikasi tersebut belum tentu lolos uji beban.",
        },
        {
          key: "D",
          text: "Jika aplikasi tidak lolos audit keamanan, maka aplikasi pasti tidak lolos uji beban.",
        },
        {
          key: "E",
          text: "Aplikasi yang tidak lolos audit keamanan tetap dapat diluncurkan apabila lolos uji beban.",
        },
      ],
      "A"
    ),
    explanation:
      "Bentuk asal adalah (P ∧ Q) → R. Ekuivalensi kontraposisinya adalah ~R → ~(P ∧ Q). Berdasarkan Hukum De Morgan, ~(P ∧ Q) ekuivalen dengan (~P ∨ ~Q), sehingga menjadi: Jika aplikasi tidak dapat diluncurkan secara nasional, maka aplikasi tersebut tidak lolos audit keamanan atau tidak lolos uji beban.\n\nCara Cepat: Kontraposisi membalik arah + menegasikan kedua sisi, dan Hukum De Morgan SELALU mengubah 'DAN' menjadi 'ATAU' saat dinegasikan!",
  },
  {
    code: "TIU-111",
    subtest: "TIU",
    topic: "Verbal (Silogisme & Penalaran)",
    prompt:
      "Suatu daerah menerima dana insentif fiskal JIKA DAN HANYA JIKA tingkat inflasinya terkendali dan serapan anggarannya di atas 90%.\nPada akhir tahun ini, Kabupaten K mencatat tingkat inflasi terkendali dengan serapan anggaran sebesar 93%.\n\nKesimpulan yang pasti sahih adalah...",
    options: makeBinaryOptions(
      [
        { key: "A", text: "Kabupaten K menerima dana insentif fiskal." },
        {
          key: "B",
          text: "Kabupaten K belum tentu menerima dana insentif fiskal karena masih ada syarat lain.",
        },
        {
          key: "C",
          text: "Kabupaten K tidak menerima dana insentif fiskal karena serapannya belum 100%.",
        },
        {
          key: "D",
          text: "Semua kabupaten lain di provinsi yang sama juga menerima dana insentif fiskal.",
        },
        {
          key: "E",
          text: "Dana insentif fiskal hanya ditentukan oleh serapan anggaran semata.",
        },
      ],
      "A"
    ),
    explanation:
      "Kata hubung 'JIKA DAN HANYA JIKA' menyatakan biimplikasi (P ↔ (Q ∧ R)), yakni berlaku dua arah: P → (Q ∧ R) sekaligus (Q ∧ R) → P. Karena Kabupaten K memenuhi Q (inflasi terkendali) dan R (93% > 90%), maka pasti berlaku P: Kabupaten K menerima dana insentif fiskal.\n\nCara Cepat: Beda 'jika' (satu arah) dan 'jika dan hanya jika' (dua arah/syarat perlu & cukup). Karena dua arah dan kedua syarat kanan terpenuhi, langsung simpulkan Kabupaten K menerima dana insentif fiskal.",
  },
  {
    code: "TIU-112",
    subtest: "TIU",
    topic: "Verbal (Silogisme & Penalaran)",
    prompt:
      'Tentukan ingkaran (negasi) logis yang PALING TEPAT dari pernyataan berikut:\n\n"Ada pegawai bagian keuangan yang tidak hadir rapat tetapi menerima tunjangan lembur."',
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Semua pegawai bagian keuangan yang menerima tunjangan lembur hadir dalam rapat.",
        },
        {
          key: "B",
          text: "Semua pegawai bagian keuangan tidak hadir rapat dan tidak menerima tunjangan lembur.",
        },
        {
          key: "C",
          text: "Ada pegawai bagian keuangan yang hadir rapat tetapi tidak menerima tunjangan lembur.",
        },
        {
          key: "D",
          text: "Tidak ada pegawai bagian keuangan yang menerima tunjangan lembur.",
        },
        {
          key: "E",
          text: "Sebagian pegawai bagian keuangan hadir rapat dan menerima tunjangan lembur.",
        },
      ],
      "A"
    ),
    explanation:
      "Pernyataan asal berbentuk ∃x (~H(x) ∧ L(x)). Ingkarannya adalah ∀x ~(~H(x) ∧ L(x)) ≡ ∀x (H(x) ∨ ~L(x)) ≡ ∀x (L(x) → H(x)), yang berarti: Semua pegawai bagian keuangan yang menerima tunjangan lembur hadir dalam rapat.\n\nCara Cepat: Ingat pasangan negasi kebalikannya! 'Ada A yang tidak B' adalah negasi dari 'Semua A adalah B'. Di sini 'Ada penerima lembur yang tidak hadir' → negasinya 'Semua penerima lembur hadir dalam rapat'.",
  },
  {
    code: "TIU-113",
    subtest: "TIU",
    topic: "Verbal (Silogisme & Penalaran)",
    prompt:
      "Semua peneliti muda wajib menerbitkan artikel di jurnal terakreditasi.\nSetiap orang yang menerbitkan artikel di jurnal terakreditasi berhak mengikuti konferensi internasional.\nSebagian staf fungsional di Badan Riset tidak berhak mengikuti konferensi internasional.\n\nKesimpulan yang pasti benar adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Semua staf fungsional di Badan Riset bukan peneliti muda.",
        },
        {
          key: "B",
          text: "Sebagian staf fungsional di Badan Riset bukan peneliti muda.",
        },
        {
          key: "C",
          text: "Sebagian peneliti muda tidak berhak mengikuti konferensi internasional.",
        },
        {
          key: "D",
          text: "Semua orang yang mengikuti konferensi internasional adalah peneliti muda.",
        },
        {
          key: "E",
          text: "Tidak ada staf fungsional di Badan Riset yang menerbitkan artikel jurnal.",
        },
      ],
      "B"
    ),
    explanation:
      "Rantai implikasi universal: Peneliti muda (P) → Jurnal terakreditasi (Q) → Berhak konferensi internasional (R), sehingga P → R. Karena sebagian staf fungsional tidak berhak konferensi (~R), dengan modus tollens disimpulkan sebagian staf fungsional di Badan Riset bukan peneliti muda (~P).\n\nCara Cepat: Coret penghubung tengah ('jurnal terakreditasi' dan 'konferensi internasional'). Universal + partikular negatif ('Sebagian ... tidak') selalu menghasilkan kesimpulan partikular negatif: 'Sebagian staf fungsional di Badan Riset bukan peneliti muda'.",
  },
  {
    code: "TIU-114",
    subtest: "TIU",
    topic: "Verbal (Silogisme & Penalaran)",
    prompt:
      "Jika pembangunan aplikasi dikerjakan secara swakelola, maka biaya lebih hemat tetapi waktu pengerjaan lebih lama.\nJika pembangunan aplikasi dikerjakan pihak ketiga, maka waktu pengerjaan lebih cepat tetapi biaya lebih besar.\nPembangunan aplikasi tersebut wajib dikerjakan secara swakelola atau pihak ketiga.\n\nKesimpulan yang paling sahih dari ketiga premis tersebut adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Biaya pembangunan aplikasi pasti lebih hemat dan waktu pengerjaan lebih cepat.",
        },
        {
          key: "B",
          text: "Waktu pengerjaan aplikasi menjadi lebih lama atau biaya pembangunan menjadi lebih besar.",
        },
        {
          key: "C",
          text: "Pembangunan aplikasi sebaiknya dibatalkan karena kedua pilihan memiliki kelemahan.",
        },
        {
          key: "D",
          text: "Pembangunan aplikasi pasti dikerjakan secara swakelola.",
        },
        {
          key: "E",
          text: "Waktu pengerjaan selalu lebih lama tanpa memengaruhi besaran biaya.",
        },
      ],
      "B"
    ),
    explanation:
      "Gunakan kaidah Dilema Konstruktif: (P → Q), (R → S), dan (P ∨ R) menghasilkan (Q ∨ S). Jika swakelola (P), konsekuensinya waktu lebih lama (Q); jika pihak ketiga (R), konsekuensinya biaya lebih besar (S). Karena salah satu wajib dipilih, maka pasti terjadi waktu pengerjaan lebih lama atau biaya lebih besar.\n\nCara Cepat: Pola Dilema Konstruktif: jika pilihan 1 membawa risiko X dan pilihan 2 membawa risiko Y sementara salah satunya wajib dipilih, kesimpulan pastinya selalu 'X ATAU Y'.",
  },

  // -------------------- VERBAL: PENALARAN ANALITIS HOTS LANJUTAN (TIU-115 s.d. TIU-118) --------------------
  {
    code: "TIU-115",
    subtest: "TIU",
    topic: "Verbal (Penalaran Analitis)",
    prompt:
      "Enam peserta rapat (A, B, C, D, E, F) duduk berderet pada enam kursi bernomor 1 hingga 6 dari kiri ke kanan dengan ketentuan:\n- A duduk di salah satu kursi ujung (kursi 1 atau kursi 6).\n- F duduk tepat di sebelah A.\n- C duduk di kursi nomor 5.\n- E duduk di kursi nomor 6.\n- D duduk tepat di sebelah kiri B.\n\nSiapakah yang duduk di kursi nomor 3?",
    options: makeBinaryOptions(
      [
        { key: "A", text: "Peserta B" },
        { key: "B", text: "Peserta C" },
        { key: "C", text: "Peserta D" },
        { key: "D", text: "Peserta E" },
        { key: "E", text: "Peserta F" },
      ],
      "C"
    ),
    explanation:
      "Kursi 6 sudah ditempati E, sehingga A (harus di ujung) pasti duduk di kursi 1. Karena F tepat di samping A, maka F = kursi 2. Kursi 5 ditempati C. Sisa kursi hanyalah nomor 3 dan 4; karena D duduk tepat di sebelah kiri B, maka D = kursi 3 dan B = kursi 4. Urutan lengkap: A(1)–F(2)–D(3)–B(4)–C(5)–E(6).\n\nCara Cepat: Isi kursi pasti: _ , _ , _ , _ , C(5) , E(6). Karena ujung 6 terisi E, ujung A wajib di 1 dan F di 2 → tersisa (3, 4) langsung diisi pasangan [D, B] → kursi 3 = D.",
  },
  {
    code: "TIU-116",
    subtest: "TIU",
    topic: "Verbal (Penalaran Analitis)",
    prompt:
      "Empat analis kebijakan (Rina, Sinta, Tono, Wawan) masing-masing ditugaskan ke empat kota berbeda (Medan, Makassar, Surabaya, Jayapura) dengan syarat:\n- Sinta ditugaskan di Medan.\n- Rina hanya boleh ditugaskan di Makassar atau Surabaya.\n- Wawan tidak boleh ditugaskan di Surabaya maupun Makassar.\n- Tono tidak boleh ditugaskan di Makassar.\n\nDi kota manakah Rina ditugaskan?",
    options: makeBinaryOptions(
      [
        { key: "A", text: "Medan" },
        { key: "B", text: "Makassar" },
        { key: "C", text: "Surabaya" },
        { key: "D", text: "Jayapura" },
        { key: "E", text: "Makassar atau Surabaya (tidak dapat ditentukan)" },
      ],
      "B"
    ),
    explanation:
      "Sinta = Medan. Wawan tidak boleh di Surabaya maupun Makassar, dan Medan sudah diisi Sinta, sehingga Wawan pasti di Jayapura. Tersisa Makassar dan Surabaya untuk Rina dan Tono. Karena Tono tidak boleh di Makassar, maka Tono = Surabaya dan Rina = Makassar.\n\nCara Cepat: Fokus pada kota yang dicari (Makassar): Sinta=Medan, Wawan dilarang Makassar, Tono dilarang Makassar → satu-satunya orang tersisa yang boleh menempati Makassar hanyalah Rina!",
  },
  {
    code: "TIU-117",
    subtest: "TIU",
    topic: "Verbal (Penalaran Analitis)",
    prompt:
      "Enam berkas perizinan (P, Q, R, S, T, U) diperiksa secara berurutan dari urutan ke-1 hingga ke-6 dengan ketentuan:\n- Berkas U diperiksa pada urutan ke-1.\n- Berkas Q diperiksa pada urutan ke-4.\n- Berkas P diperiksa setelah Berkas R, tetapi sebelum Berkas Q.\n- Berkas S diperiksa tepat sebelum Berkas T.\n\nBerkas manakah yang diperiksa pada urutan ke-5?",
    options: makeBinaryOptions(
      [
        { key: "A", text: "Berkas P" },
        { key: "B", text: "Berkas Q" },
        { key: "C", text: "Berkas R" },
        { key: "D", text: "Berkas S" },
        { key: "E", text: "Berkas T" },
      ],
      "D"
    ),
    explanation:
      "Urutan 1 = U dan urutan 4 = Q. Karena R < P < Q(4), maka R dan P wajib menempati dua slot sebelum Q, yaitu R = 2 dan P = 3. Tersisa slot ke-5 dan ke-6 untuk pasangan berurutan S tepat sebelum T, sehingga S = 5 dan T = 6.\n\nCara Cepat: Slot 1 (U) dan 4 (Q) memisahkan deretan jadi dua blok: [2, 3] diisi R–P (karena keduanya sebelum Q), maka blok [5, 6] otomatis diisi [S, T] → urutan ke-5 = S.",
  },
  {
    code: "TIU-118",
    subtest: "TIU",
    topic: "Verbal (Penalaran Analitis)",
    prompt:
      "Sebuah instansi akan memilih tepat 3 orang delegasi dari 6 kandidat (G, H, I, J, K, L) dengan aturan:\n- G dan H tidak boleh dipilih bersamaan.\n- I dan J harus selalu dipilih bersama-sama (atau keduanya tidak dipilih).\n- Jika L dipilih, maka K wajib dipilih.\n\nApabila diketahui I TIDAK dipilih, pernyataan manakah yang PASTI BENAR?",
    options: makeBinaryOptions(
      [
        { key: "A", text: "K dan L keduanya pasti dipilih." },
        { key: "B", text: "G dan K keduanya pasti dipilih." },
        { key: "C", text: "H dan L keduanya pasti dipilih." },
        { key: "D", text: "J tetap boleh dipilih tanpa I." },
        { key: "E", text: "G dan H keduanya tidak dipilih." },
      ],
      "A"
    ),
    explanation:
      "Karena I tidak dipilih dan I wajib bersama J, maka J juga tidak dipilih. Tersisa 4 kandidat {G, H, K, L} untuk mengisi 3 kursi delegasi. Karena G dan H tidak boleh dipilih bersamaan (maksimal hanya 1 orang dari {G, H}), maka untuk memenuhi 3 orang, kedua kandidat lainnya (K dan L) wajib dipilih keduanya (dan syarat L → K otomatis terpenuhi).\n\nCara Cepat: Gugurkan I dan J sekaligus → sisa 4 orang ({G,H} + K + L) untuk 3 kursi. Karena {G,H} maksimal diambil 1 orang, maka K dan L PASTI diambil keduanya (1 + 2 = 3).",
  },

  // -------------------- NUMERIK: BERHITUNG, ALJABAR, & PERBANDINGAN KUANTITATIF HOTS (TIU-119 s.d. TIU-124) --------------------
  {
    code: "TIU-119",
    subtest: "TIU",
    topic: "Numerik (Berhitung)",
    prompt:
      "Nilai dari deret pecahan berikut:\n\n1/(1×2) + 1/(2×3) + 1/(3×4) + ... + 1/(9×10)\n\nadalah...",
    options: makeBinaryOptions(
      [
        { key: "A", text: "8/9" },
        { key: "B", text: "9/10" },
        { key: "C", text: "10/11" },
        { key: "D", text: "11/10" },
        { key: "E", text: "1" },
      ],
      "B"
    ),
    explanation:
      "Ubah tiap suku menjadi selisih pecahan parsial 1/(k(k+1)) = 1/k − 1/(k+1): (1 − 1/2) + (1/2 − 1/3) + (1/3 − 1/4) + ... + (1/9 − 1/10). Semua suku tengah saling meniadakan (teleskopik), menyisakan 1 − 1/10 = 9/10.\n\nCara Cepat: Hafalkan rumus deret teleskopik 1/(1×2) + ... + 1/(n(n+1)) = n/(n+1). Cukup lihat pecahan terakhir 1/(9×10) → jawabannya langsung 9/10!",
  },
  {
    code: "TIU-120",
    subtest: "TIU",
    topic: "Numerik (Berhitung)",
    prompt: "Diketahui x + (1/x) = 5.\nNilai dari x² + (1/x²) adalah...",
    options: makeBinaryOptions(
      [
        { key: "A", text: "21" },
        { key: "B", text: "23" },
        { key: "C", text: "25" },
        { key: "D", text: "27" },
        { key: "E", text: "29" },
      ],
      "B"
    ),
    explanation:
      "Kuadratkan kedua ruas: (x + 1/x)² = 5² → x² + 2(x)(1/x) + 1/x² = 25 → x² + 2 + 1/x² = 25 → x² + 1/x² = 25 − 2 = 23.\n\nCara Cepat: Hafalkan identitas aljabar kilat: jika x + 1/x = k, maka x² + 1/x² = k² − 2 = 5² − 2 = 23.",
  },
  {
    code: "TIU-121",
    subtest: "TIU",
    topic: "Numerik (Berhitung)",
    prompt: "Hasil dari (81^(3/4) + 32^(3/5)) × 5 adalah...",
    options: makeBinaryOptions(
      [
        { key: "A", text: "155" },
        { key: "B", text: "165" },
        { key: "C", text: "175" },
        { key: "D", text: "185" },
        { key: "E", text: "195" },
      ],
      "C"
    ),
    explanation:
      "Ubah basis ke bentuk pangkat: 81 = 3⁴ sehingga 81^(3/4) = (3⁴)^(3/4) = 3³ = 27; dan 32 = 2⁵ sehingga 32^(3/5) = (2⁵)^(3/5) = 2³ = 8. Maka (27 + 8) × 5 = 35 × 5 = 175.\n\nCara Cepat: Penyebut pangkat 4 dan 5 adalah petunjuk langsung: 81 = 3⁴ dan 32 = 2⁵ → coret penyebutnya langsung jadi (3³ + 2³) × 5 = (27 + 8) × 5 = 175.",
  },
  {
    code: "TIU-122",
    subtest: "TIU",
    topic: "Numerik (Perbandingan Kuantitatif)",
    prompt:
      "Sebuah perangkat komputer kantor memiliki harga dasar M rupiah (M > 0).\n- P adalah harga akhir setelah mendapat diskon 20% terlebih dahulu, lalu dikenai PPN 10%.\n- Q adalah harga akhir setelah dikenai PPN 10% terlebih dahulu, lalu mendapat diskon 20%.\n\nHubungan yang tepat antara P dan Q adalah...",
    options: makeBinaryOptions(
      [
        { key: "A", text: "P > Q" },
        { key: "B", text: "P < Q" },
        { key: "C", text: "P = Q" },
        { key: "D", text: "P = Q + 2% M" },
        { key: "E", text: "Hubungan P dan Q tidak dapat ditentukan" },
      ],
      "C"
    ),
    explanation:
      "Hitung faktor pengali keduanya: P = M × 0,80 × 1,10 = 0,88M; Q = M × 1,10 × 0,80 = 0,88M. Karena perkalian bersifat komutatif, urutan pengenaan diskon persen dan pajak persen menghasilkan harga akhir yang persis sama (P = Q).\n\nCara Cepat: Diskon dan pajak sama-sama operasi perkalian murni (×0,8 dan ×1,1). Karena a × b = b × a, tanpa menghitung angka pun langsung pasti P = Q!",
  },
  {
    code: "TIU-123",
    subtest: "TIU",
    topic: "Numerik (Perbandingan Kuantitatif)",
    prompt:
      "Diketahui dua pecahan besar berikut:\nP = 2025 / 2026\nQ = 2026 / 2027\n\nHubungan yang benar antara P dan Q adalah...",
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
      "Nyatakan masing-masing sebagai jarak dari angka 1: P = 1 − (1/2026) dan Q = 1 − (1/2027). Karena 1/2026 > 1/2027, pengurang P lebih besar daripada pengurang Q, sehingga P < Q.\n\nCara Cepat: Uji pola dengan angka kecil yang selisih pembilang-penyebutnya sama-sama 1: bandingkan 1/2 (0,5) vs 2/3 (0,67) → makin besar angkanya makin dekat ke 1, jadi 2025/2026 < 2026/2027 (P < Q).",
  },
  {
    code: "TIU-124",
    subtest: "TIU",
    topic: "Numerik (Perbandingan Kuantitatif)",
    prompt:
      "Sebuah ruang arsip berbentuk persegi panjang mengalami renovasi sehingga panjangnya diperbesar 20% sedangkan lebarnya diperkecil 20%.\nJika X adalah luas ruang arsip setelah renovasi dan Y adalah luas ruang arsip sebelum renovasi, maka hubungan yang tepat adalah...",
    options: makeBinaryOptions(
      [
        { key: "A", text: "X > Y" },
        { key: "B", text: "X < Y" },
        { key: "C", text: "X = Y" },
        { key: "D", text: "X = 0,8Y" },
        { key: "E", text: "Hubungan tidak dapat ditentukan karena ukuran awal tidak diketahui" },
      ],
      "B"
    ),
    explanation:
      "Luas baru X = (1,2p) × (0,8l) = 0,96 × (p × l) = 0,96Y (turun 4% dari luas awal). Karena Y > 0, maka X < Y.\n\nCara Cepat: Rumus perubahan +a% dan −a% pada perkalian SELALU berkurang sebesar (a²/100)% = (20²/100)% = −4%. Jadi X pasti lebih kecil dari Y (X < Y) tanpa perlu tahu ukuran awal.",
  },

  // -------------------- NUMERIK: DERET ANGKA HOTS LANJUTAN (TIU-125 s.d. TIU-129) --------------------
  {
    code: "TIU-125",
    subtest: "TIU",
    topic: "Numerik (Deret Angka)",
    prompt:
      "Perhatikan deret angka berikut:\n\n4,  6,  9,  14,  21,  32,  45,  ...\n\nBilangan yang tepat untuk melanjutkan deret tersebut adalah...",
    options: makeBinaryOptions(
      [
        { key: "A", text: "58" },
        { key: "B", text: "60" },
        { key: "C", text: "62" },
        { key: "D", text: "64" },
        { key: "E", text: "66" },
      ],
      "C"
    ),
    explanation:
      "Selisih antarsuku membentuk deret bilangan prima berurutan: +2, +3, +5, +7, +11, +13. Bilangan prima setelah 13 adalah 17, sehingga suku berikutnya 45 + 17 = 62.\n\nCara Cepat: Cek beda awal 2, 3, 5, 7, 11, 13 (waspada angka 9 & 15 dilewati karena bukan prima!) → prima selanjutnya +17 → 45 + 17 = 62.",
  },
  {
    code: "TIU-126",
    subtest: "TIU",
    topic: "Numerik (Deret Angka)",
    prompt:
      "Tentukan bilangan selanjutnya pada pola deret berikut:\n\n2,  5,  12,  27,  58,  ...",
    options: makeBinaryOptions(
      [
        { key: "A", text: "115" },
        { key: "B", text: "119" },
        { key: "C", text: "121" },
        { key: "D", text: "123" },
        { key: "E", text: "125" },
      ],
      "C"
    ),
    explanation:
      "Setiap suku mengikuti pola (×2 + n) dengan n naik bertahap 1, 2, 3, 4, 5: (2×2)+1 = 5, (5×2)+2 = 12, (12×2)+3 = 27, (27×2)+4 = 58, dan berikutnya (58×2)+5 = 116 + 5 = 121.\n\nCara Cepat: Suku selalu sedikit di atas 2 kali suku sebelumnya: cek kelebihannya (+1, +2, +3, +4 → berikutnya +5) → langsung (58 × 2) + 5 = 121.",
  },
  {
    code: "TIU-127",
    subtest: "TIU",
    topic: "Numerik (Deret Angka)",
    prompt:
      "Lengkapi dua suku selanjutnya dari deret tiga larik berikut:\n\n1,  81,  4,  3,  27,  8,  9,  9,  16,  ...,  ...",
    options: makeBinaryOptions(
      [
        { key: "A", text: "27 dan 3" },
        { key: "B", text: "18 dan 3" },
        { key: "C", text: "27 dan 1" },
        { key: "D", text: "27 dan 32" },
        { key: "E", text: "15 dan 3" },
      ],
      "A"
    ),
    explanation:
      "Terdapat 3 larik geometris berjalan serentak: Larik 1 (posisi 1, 4, 7, 10) dikali 3 → 1, 3, 9, 27; Larik 2 (posisi 2, 5, 8, 11) dibagi 3 → 81, 27, 9, 3; Larik 3 (posisi 3, 6, 9) dikali 2 → 4, 8, 16. Maka dua suku berikutnya (posisi 10 & 11) adalah 27 dan 3.\n\nCara Cepat: Pecah per kelompok 3 angka: [1, 81, 4] → [3, 27, 8] → [9, 9, 16]. Kolom pertama ×3 (9→27), kolom kedua ÷3 (9→3) → langsung 27 dan 3.",
  },
  {
    code: "TIU-128",
    subtest: "TIU",
    topic: "Numerik (Deret Angka)",
    prompt:
      "Perhatikan deret angka berpangkat berikut:\n\n2,  10,  30,  68,  130,  ...\n\nBilangan selanjutnya pada deret tersebut adalah...",
    options: makeBinaryOptions(
      [
        { key: "A", text: "210" },
        { key: "B", text: "216" },
        { key: "C", text: "220" },
        { key: "D", text: "222" },
        { key: "E", text: "228" },
      ],
      "D"
    ),
    explanation:
      "Setiap suku mengikuti rumus n³ + n: 1³+1 = 2, 2³+2 = 10, 3³+3 = 30, 4³+4 = 68, 5³+5 = 130. Maka suku ke-6 adalah 6³ + 6 = 216 + 6 = 222.\n\nCara Cepat: Bandingkan tiap suku dengan bilangan kubik terdekat (1, 8, 27, 64, 125): selisihnya persis +1, +2, +3, +4, +5 → suku ke-6 langsung 6³ + 6 = 216 + 6 = 222.",
  },
  {
    code: "TIU-129",
    subtest: "TIU",
    topic: "Numerik (Deret Angka)",
    prompt:
      "Tentukan bilangan yang tepat untuk melengkapi deret dua larik berikut:\n\n200,  10,  100,  30,  50,  90,  25,  ...",
    options: makeBinaryOptions(
      [
        { key: "A", text: "120" },
        { key: "B", text: "180" },
        { key: "C", text: "240" },
        { key: "D", text: "270" },
        { key: "E", text: "300" },
      ],
      "D"
    ),
    explanation:
      "Larik posisi ganjil dibagi 2: 200 → 100 → 50 → 25. Larik posisi genap dikali 3: 10 → 30 → 90 → 270. Karena titik-titik berada pada posisi genap ke-4 (suku ke-8), jawabannya adalah 270.\n\nCara Cepat: Posisi yang ditanya adalah larik genap (10, 30, 90, ...). Abaikan larik ganjil sama sekali, langsung kalikan 3: 90 × 3 = 270.",
  },

  // -------------------- NUMERIK: SOAL CERITA HOTS MULTI-TAHAP (TIU-130 s.d. TIU-133) --------------------
  {
    code: "TIU-130",
    subtest: "TIU",
    topic: "Numerik (Soal Cerita)",
    prompt:
      "Proyek migrasi data dapat diselesaikan oleh Tim A dan Tim B bersama-sama dalam 10 hari, oleh Tim B dan Tim C bersama-sama dalam 15 hari, serta oleh Tim A dan Tim C bersama-sama dalam 12 hari. Apabila Tim A, Tim B, dan Tim C bekerja bersama-sama sekaligus, berapa hari proyek tersebut selesai?",
    options: makeBinaryOptions(
      [
        { key: "A", text: "6 hari" },
        { key: "B", text: "7 hari" },
        { key: "C", text: "8 hari" },
        { key: "D", text: "9 hari" },
        { key: "E", text: "10 hari" },
      ],
      "C"
    ),
    explanation:
      "Jumlahkan laju pasangan: (1/A + 1/B) + (1/B + 1/C) + (1/A + 1/C) = 1/10 + 1/15 + 1/12 = (6 + 4 + 5)/60 = 15/60 = 1/4. Karena ruas kiri adalah 2(1/A + 1/B + 1/C), maka laju ketiganya = (1/4) ÷ 2 = 1/8 bagian/hari. Jadi selesai dalam 8 hari.\n\nCara Cepat: Ambil total pekerjaan = KPK(10, 15, 12) = 60 unit. Laju (A+B)=6, (B+C)=4, (A+C)=5 → jumlahkan = 15 lalu bagi 2 → laju (A+B+C) = 7,5 unit/hari → waktu = 60 ÷ 7,5 = 8 hari.",
  },
  {
    code: "TIU-131",
    subtest: "TIU",
    topic: "Numerik (Soal Cerita)",
    prompt:
      "Sebuah laboratorium kesehatan daerah memiliki 20 liter larutan disinfektan dengan konsentrasi zat aktif 30%. Berapa liter air murni (konsentrasi 0%) yang harus ditambahkan agar konsentrasi larutan turun menjadi 20%?",
    options: makeBinaryOptions(
      [
        { key: "A", text: "5 liter" },
        { key: "B", text: "8 liter" },
        { key: "C", text: "10 liter" },
        { key: "D", text: "12 liter" },
        { key: "E", text: "15 liter" },
      ],
      "C"
    ),
    explanation:
      "Jumlah zat aktif tetap sama = 30% × 20 liter = 6 liter. Misalkan tambahan air = x liter, maka 6 / (20 + x) = 20% = 1/5 → 20 + x = 30 → x = 10 liter.\n\nCara Cepat: Rumus pengenceran V₁ × C₁ = V₂ × C₂ → 20 × 30% = V₂ × 20% → V₂ = 30 liter → tambahan air = 30 − 20 = 10 liter.",
  },
  {
    code: "TIU-132",
    subtest: "TIU",
    topic: "Numerik (Soal Cerita)",
    prompt:
      "Lima pejabat (termasuk Ketua dan Sekretaris) akan duduk mengelilingi sebuah meja rapat bundar. Apabila Ketua dan Sekretaris HARUS selalu duduk berdampingan, ada berapa banyak susunan tempat duduk melingkar yang mungkin terjadi?",
    options: makeBinaryOptions(
      [
        { key: "A", text: "6 susunan" },
        { key: "B", text: "12 susunan" },
        { key: "C", text: "24 susunan" },
        { key: "D", text: "48 susunan" },
        { key: "E", text: "120 susunan" },
      ],
      "B"
    ),
    explanation:
      "Gabungkan Ketua dan Sekretaris menjadi 1 kesatuan blok sehingga total ada 4 elemen melingkar. Permutasi siklis 4 elemen = (4 − 1)! = 3! = 6 cara. Di dalam blok, Ketua dan Sekretaris dapat bertukar posisi sebanyak 2! = 2 cara. Total susunan = 6 × 2 = 12 susunan.\n\nCara Cepat: Rumus siklis 2 orang berdampingan dari n orang = (n − 2)! × 2! = (5 − 2)! × 2 = 3! × 2 = 6 × 2 = 12.",
  },
  {
    code: "TIU-133",
    subtest: "TIU",
    topic: "Numerik (Soal Cerita)",
    prompt:
      "Perbandingan alokasi anggaran Unit A dan Unit B adalah 3 : 4, sedangkan perbandingan alokasi anggaran Unit B dan Unit C adalah 6 : 5. Jika selisih anggaran Unit A dan Unit C sebesar Rp20.000.000, berapakah jumlah total anggaran ketiga unit tersebut?",
    options: makeBinaryOptions(
      [
        { key: "A", text: "Rp540.000.000" },
        { key: "B", text: "Rp580.000.000" },
        { key: "C", text: "Rp600.000.000" },
        { key: "D", text: "Rp620.000.000" },
        { key: "E", text: "Rp640.000.000" },
      ],
      "D"
    ),
    explanation:
      "Samakan nilai perbandingan Unit B menggunakan KPK(4, 6) = 12: A : B = 9 : 12 dan B : C = 12 : 10, sehingga A : B : C = 9 : 12 : 10. Selisih rasio C dan A = 10 − 9 = 1 bagian = Rp20.000.000. Total rasio = 9 + 12 + 10 = 31 bagian → 31 × Rp20.000.000 = Rp620.000.000.\n\nCara Cepat: Samakan B ke 12 → rasio langsung jadi 9 : 12 : 10. Selisih A & C kebetulan tepat 1 bagian (= 20 juta) → total tinggal kalikan (9+12+10) × 20 juta = 31 × 20 juta = Rp620.000.000.",
  },

  // -------------------- FIGURAL SVG HOTS LANJUTAN (TIU-134 s.d. TIU-140) --------------------
  {
    code: "TIU-134",
    subtest: "TIU",
    topic: "Figural (Analogi Gambar)",
    prompt:
      "Perhatikan transformasi jumlah dan warna isi pada pasangan gambar kiri, lalu tentukan gambar pengganti (?) di sisi kanan yang menerapkan pola yang sama persis!",
    visual: {
      type: "analogy-pair",
      leftA: { shape: "circle", count: 3, style: "solid" },
      leftB: { shape: "circle", count: 1, style: "outline" },
      rightA: { shape: "triangle", count: 3, style: "solid" },
    },
    isSvgOptions: true,
    options: makeBinaryOptions(
      [
        {
          key: "A",
          visual: {
            type: "matrix-option",
            spec: { shape: "triangle", count: 1, style: "solid" },
          },
        },
        {
          key: "B",
          visual: {
            type: "matrix-option",
            spec: { shape: "triangle", count: 2, style: "outline" },
          },
        },
        {
          key: "C",
          visual: {
            type: "matrix-option",
            spec: { shape: "triangle", count: 1, style: "outline" },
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
            spec: { shape: "triangle", count: 1, style: "striped" },
          },
        },
      ],
      "C"
    ),
    explanation:
      "Pasangan kiri mempertahankan bentuk (lingkaran), mengurangi jumlah sebanyak 2 (3 → 1), dan membalik warna isi dari penuh (solid) menjadi putih (outline). Menerapkan aturan sama pada 3 segitiga penuh menghasilkan 1 segitiga putih (outline).\n\nCara Cepat: Catat 3 kode transformasi: Bentuk tetap (segitiga), Jumlah 3→1, Isi penuh→putih → langsung pilih gambar 1 segitiga putih.",
  },
  {
    code: "TIU-135",
    subtest: "TIU",
    topic: "Figural (Analogi Gambar)",
    prompt:
      "Analisislah pola perubahan pada pasangan gambar pertama di kiri, kemudian pilih gambar yang tepat untuk mengisi kotak (?) di kanan!",
    visual: {
      type: "analogy-pair",
      leftA: { shape: "square", count: 2, style: "striped" },
      leftB: { shape: "square", count: 3, style: "solid" },
      rightA: { shape: "circle", count: 2, style: "striped" },
    },
    isSvgOptions: true,
    options: makeBinaryOptions(
      [
        {
          key: "A",
          visual: {
            type: "matrix-option",
            spec: { shape: "circle", count: 3, style: "striped" },
          },
        },
        {
          key: "B",
          visual: {
            type: "matrix-option",
            spec: { shape: "circle", count: 3, style: "solid" },
          },
        },
        {
          key: "C",
          visual: {
            type: "matrix-option",
            spec: { shape: "circle", count: 1, style: "solid" },
          },
        },
        {
          key: "D",
          visual: {
            type: "matrix-option",
            spec: { shape: "circle", count: 3, style: "outline" },
          },
        },
        {
          key: "E",
          visual: {
            type: "matrix-option",
            spec: { shape: "square", count: 3, style: "solid" },
          },
        },
      ],
      "B"
    ),
    explanation:
      "Pasangan kiri mempertahankan bentuk (persegi), menambah jumlah +1 (2 → 3), dan memekatkan isi dari abu-abu (striped) menjadi penuh (solid). Diterapkan pada 2 lingkaran abu-abu menghasilkan 3 lingkaran penuh.\n\nCara Cepat: Rumus perubahan = (+1 jumlah, abu-abu→penuh, bentuk tetap). Dari 2 lingkaran abu-abu langsung naik menjadi 3 lingkaran penuh.",
  },
  {
    code: "TIU-136",
    subtest: "TIU",
    topic: "Figural (Serial Gambar)",
    prompt:
      "Perhatikan serial gambar berikut dengan rotasi panah berlawanan jarum jam yang BERTINGKAT serta perpindahan titik merah muda. Pilihlah gambar yang tepat untuk menggantikan kotak (?)!",
    visual: {
      type: "serial-sequence",
      items: [
        { angleDeg: 315, dotPos: "tr", dotColor: "#ec4899" },
        { angleDeg: 270, dotPos: "bl", dotColor: "#ec4899" },
        { angleDeg: 180, dotPos: "tr", dotColor: "#ec4899" },
        { angleDeg: 45, dotPos: "bl", dotColor: "#ec4899" },
        { angleDeg: 0, dotPos: "tr", dotColor: "#ec4899", isQuestion: true },
      ],
    },
    isSvgOptions: true,
    options: makeBinaryOptions(
      [
        {
          key: "A",
          visual: {
            type: "serial-box",
            spec: { angleDeg: 225, dotPos: "bl", dotColor: "#ec4899" },
          },
        },
        {
          key: "B",
          visual: {
            type: "serial-box",
            spec: { angleDeg: 225, dotPos: "tr", dotColor: "#ec4899" },
          },
        },
        {
          key: "C",
          visual: {
            type: "serial-box",
            spec: { angleDeg: 135, dotPos: "tr", dotColor: "#ec4899" },
          },
        },
        {
          key: "D",
          visual: {
            type: "serial-box",
            spec: { angleDeg: 315, dotPos: "tr", dotColor: "#ec4899" },
          },
        },
        {
          key: "E",
          visual: {
            type: "serial-box",
            spec: { angleDeg: 180, dotPos: "tr", dotColor: "#ec4899" },
          },
        },
      ],
      "B"
    ),
    explanation:
      "Panah berputar berlawanan jarum jam dengan besar sudut bertingkat (−45°, −90°, −135°, −180°): 315° → 270° → 180° → 45° → (45° − 180° = −135° ≡ 225°/serong kiri-bawah). Sementara titik merah muda bergantian diagonal kanan-atas ↔ kiri-bawah sehingga pada posisi ke-5 (ganjil) kembali berada di kanan-atas. Jadi gambar yang tepat adalah panah serong kiri-bawah (225°) dengan titik di kanan-atas.\n\nCara Cepat: Cek titik dulu: posisi ganjil selalu kanan-atas → gambar ke-5 pasti kanan-atas. Untuk panah, langkah ke-4 ke ke-5 adalah −180° (balik arah lurus!) → dari serong kanan-atas (45°) langsung berbalik arah ke serong kiri-bawah (225°).",
  },
  {
    code: "TIU-137",
    subtest: "TIU",
    topic: "Figural (Serial Gambar)",
    prompt:
      "Analisislah pola rotasi panah berselang-seling dan perpindahan titik hijau toska di bawah ini, lalu tentukan isi kotak (?)!",
    visual: {
      type: "serial-sequence",
      items: [
        { angleDeg: 45, dotPos: "br", dotColor: "#14b8a6" },
        { angleDeg: 135, dotPos: "bl", dotColor: "#14b8a6" },
        { angleDeg: 180, dotPos: "tl", dotColor: "#14b8a6" },
        { angleDeg: 270, dotPos: "tr", dotColor: "#14b8a6" },
        { angleDeg: 0, dotPos: "br", dotColor: "#14b8a6", isQuestion: true },
      ],
    },
    isSvgOptions: true,
    options: makeBinaryOptions(
      [
        {
          key: "A",
          visual: {
            type: "serial-box",
            spec: { angleDeg: 315, dotPos: "br", dotColor: "#14b8a6" },
          },
        },
        {
          key: "B",
          visual: {
            type: "serial-box",
            spec: { angleDeg: 315, dotPos: "tl", dotColor: "#14b8a6" },
          },
        },
        {
          key: "C",
          visual: {
            type: "serial-box",
            spec: { angleDeg: 0, dotPos: "br", dotColor: "#14b8a6" },
          },
        },
        {
          key: "D",
          visual: {
            type: "serial-box",
            spec: { angleDeg: 225, dotPos: "br", dotColor: "#14b8a6" },
          },
        },
        {
          key: "E",
          visual: {
            type: "serial-box",
            spec: { angleDeg: 315, dotPos: "tr", dotColor: "#14b8a6" },
          },
        },
      ],
      "A"
    ),
    explanation:
      "Panah berputar searah jarum jam dengan pola sudut bergantian (+90°, +45°, +90°, +45°): 45° → 135° → 180° → 270° → (270° + 45° = 315°/serong kiri-atas). Titik hijau toska bergerak searah jarum jam satu sudut tiap langkah (kanan-bawah → kiri-bawah → kiri-atas → kanan-atas → kembali ke kanan-bawah). Jadi gambar yang tepat adalah panah serong kiri-atas (315°) dengan titik di kanan-bawah.\n\nCara Cepat: Siklus 4 sudut membuat titik di gambar ke-5 PASTI kembali ke kanan-bawah (identik dengan gambar 1). Karena dari 180° ke 270° baru saja +90°, langkah berikutnya tinggal +45° dari arah kiri (270°) → serong kiri-atas (315°).",
  },
  {
    code: "TIU-138",
    subtest: "TIU",
    topic: "Figural (Penalaran Matriks 3x3 - Baru 2026)",
    prompt:
      "Perhatikan matriks 3×3 berikut yang kotak kosongnya (?) berada di POJOK KANAN ATAS (Baris 1, Kolom 3). Tentukan gambar yang paling tepat melengkapi matriks tersebut!",
    visual: {
      type: "matrix-grid",
      rows: [
        [
          { shape: "square", count: 2, style: "striped" },
          { shape: "circle", count: 3, style: "outline" },
          null,
        ],
        [
          { shape: "triangle", count: 3, style: "outline" },
          { shape: "square", count: 1, style: "solid" },
          { shape: "circle", count: 2, style: "striped" },
        ],
        [
          { shape: "circle", count: 1, style: "solid" },
          { shape: "triangle", count: 2, style: "striped" },
          { shape: "square", count: 3, style: "outline" },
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
            spec: { shape: "triangle", count: 1, style: "outline" },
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
            spec: { shape: "triangle", count: 1, style: "solid" },
          },
        },
        {
          key: "D",
          visual: {
            type: "matrix-option",
            spec: { shape: "square", count: 1, style: "solid" },
          },
        },
        {
          key: "E",
          visual: {
            type: "matrix-option",
            spec: { shape: "triangle", count: 1, style: "striped" },
          },
        },
      ],
      "C"
    ),
    explanation:
      "Setiap baris dan kolom memuat variasi lengkap bentuk (persegi, lingkaran, segitiga), jumlah (1, 2, 3), serta warna isi (abu-abu, putih, penuh). Pada Baris 1 sudah terdapat 2 Persegi abu-abu dan 3 Lingkaran putih, sehingga unsur yang hilang untuk Baris 1 Kolom 3 adalah 1 Segitiga penuh (solid).\n\nCara Cepat: Cek diagonal sekunder dari kiri-bawah ke kanan-atas: (3,1) = 1 penuh, (2,2) = 1 penuh → maka (1,3) pasti 1 penuh! Tinggal cek bentuk yang hilang di Baris 1 = Segitiga → langsung pilih 1 Segitiga penuh.",
  },
  {
    code: "TIU-139",
    subtest: "TIU",
    topic: "Figural (Penalaran Matriks 3x3 - Baru 2026)",
    prompt:
      "Perhatikan matriks gambar 3×3 berikut yang kotak kosongnya (?) berada di TENGAH KIRI (Baris 2, Kolom 1). Tentukan gambar yang paling tepat untuk mengisinya!",
    visual: {
      type: "matrix-grid",
      rows: [
        [
          { shape: "diamond", count: 3, style: "outline" },
          { shape: "triangle", count: 1, style: "outline" },
          { shape: "circle", count: 2, style: "outline" },
        ],
        [
          null,
          { shape: "triangle", count: 2, style: "solid" },
          { shape: "circle", count: 3, style: "solid" },
        ],
        [
          { shape: "diamond", count: 2, style: "striped" },
          { shape: "triangle", count: 3, style: "striped" },
          { shape: "circle", count: 1, style: "striped" },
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
            spec: { shape: "diamond", count: 1, style: "outline" },
          },
        },
        {
          key: "B",
          visual: {
            type: "matrix-option",
            spec: { shape: "diamond", count: 1, style: "solid" },
          },
        },
        {
          key: "C",
          visual: {
            type: "matrix-option",
            spec: { shape: "diamond", count: 2, style: "solid" },
          },
        },
        {
          key: "D",
          visual: {
            type: "matrix-option",
            spec: { shape: "triangle", count: 1, style: "solid" },
          },
        },
        {
          key: "E",
          visual: {
            type: "matrix-option",
            spec: { shape: "diamond", count: 1, style: "striped" },
          },
        },
      ],
      "B"
    ),
    explanation:
      "Tiga aturan berjalan bersama: (1) Bentuk konstan per kolom → Kolom 1 seluruhnya Belah ketupat (diamond). (2) Warna konstan per baris → Baris 2 seluruhnya penuh (solid). (3) Jumlah pada setiap baris dan kolom selalu lengkap {1, 2, 3} → Baris 2 sudah punya 2 dan 3 (Kolom 1 sudah punya 3 dan 2), sehingga tersisa jumlah 1. Maka kotak (?) berisi 1 Belah ketupat penuh.\n\nCara Cepat: Gabungkan 3 ciri silang: Kolom 1 = Belah ketupat, Baris 2 = penuh (solid), angka yang hilang di Baris 2 dari {1,2,3} = 1 → langsung pilih 1 Belah ketupat penuh.",
  },
  {
    code: "TIU-140",
    subtest: "TIU",
    topic: "Figural (Penalaran Matriks 3x3 - Baru 2026)",
    prompt:
      "Analisislah pola penyebaran bentuk, jumlah, dan warna isi pada matriks 3×3 berikut untuk menentukan isi kotak (?) pada Baris 2, Kolom 3!",
    visual: {
      type: "matrix-grid",
      rows: [
        [
          { shape: "circle", count: 1, style: "solid" },
          { shape: "diamond", count: 2, style: "striped" },
          { shape: "square", count: 3, style: "outline" },
        ],
        [
          { shape: "square", count: 2, style: "outline" },
          { shape: "circle", count: 3, style: "solid" },
          null,
        ],
        [
          { shape: "diamond", count: 3, style: "striped" },
          { shape: "square", count: 1, style: "outline" },
          { shape: "circle", count: 2, style: "solid" },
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
            spec: { shape: "diamond", count: 1, style: "solid" },
          },
        },
        {
          key: "B",
          visual: {
            type: "matrix-option",
            spec: { shape: "diamond", count: 1, style: "outline" },
          },
        },
        {
          key: "C",
          visual: {
            type: "matrix-option",
            spec: { shape: "diamond", count: 2, style: "striped" },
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
            spec: { shape: "square", count: 1, style: "striped" },
          },
        },
      ],
      "D"
    ),
    explanation:
      "Ketiga atribut membentuk Latin Square: setiap bentuk selalu berpasangan warna konsisten (Lingkaran = penuh, Belah ketupat = abu-abu, Persegi = putih) dan setiap baris serta kolom memuat {1, 2, 3} tepat sekali. Pada Baris 2 sudah ada 2 Persegi putih dan 3 Lingkaran penuh, sehingga unsur yang belum muncul adalah 1 Belah ketupat abu-abu (striped).\n\nCara Cepat: Cukup baca Baris 2! Bentuk kurang Belah ketupat, jumlah kurang 1, dan setiap Belah ketupat di matriks ini berwarna abu-abu → langsung pilih 1 Belah ketupat abu-abu.",
  },
];
