import { makeBinaryOptions, type SeedQuestion } from "./types";

/**
 * Bank Soal 3 (Tingkat Sulit / HOTS Lanjutan) — 35 Soal TIU (TIU-071 s.d. TIU-105)
 * Mencakup: Verbal Analogi Kompleks, Silogisme Majemuk & Ekuivalensi,
 * Penalaran Analitis Multi-Syarat, Numerik Aljabar/Deret/Cerita HOTS,
 * dan 7 Soal Figural SVG Tingkat Sulit (termasuk Matriks sel tengah/non-sudut).
 * Seluruh pembahasan bebas huruf opsi dan dilengkapi Cara Cepat.
 */
export const TIU_QUESTIONS_BATCH_3: SeedQuestion[] = [
  // -------------------- VERBAL: ANALOGI KOMPLEKS (TIU-071 s.d. TIU-074) --------------------
  {
    code: "TIU-071",
    subtest: "TIU",
    topic: "Verbal (Analogi)",
    prompt:
      "DEMOKRASI : PEMILU : LEGITIMASI = ...\n\nPilihlah rangkaian tiga kata yang memiliki struktur hubungan paling setara!",
    options: makeBinaryOptions(
      [
        { key: "A", text: "Pengadilan : Pembuktian : Keadilan" },
        { key: "B", text: "Sekolah : Seragam : Perpustakaan" },
        { key: "C", text: "Rumah Sakit : Ambulans : Parkir" },
        { key: "D", text: "Pasar : Timbangan : Gudang" },
        { key: "E", text: "Bank : Brankas : Nasabah" },
      ],
      "A"
    ),
    explanation:
      "Struktur hubungannya adalah 'sistem/institusi : mekanisme prosedural utama : tujuan nilai yang dicapai'. Demokrasi menggunakan pemilu untuk mewujudkan legitimasi, sebagaimana Pengadilan menggunakan pembuktian untuk mewujudkan keadilan.\n\nCara Cepat: Cek kata ke-3 sebagai nilai abstrak tujuan akhir ('Legitimasi' ↔ 'Keadilan'). Empat pilihan lainnya diakhiri benda/tempat/orang konkret (Perpustakaan, Parkir, Gudang, Nasabah) sehingga langsung gugur.",
  },
  {
    code: "TIU-072",
    subtest: "TIU",
    topic: "Verbal (Analogi)",
    prompt:
      "INFLASI : DAYA BELI = ...\n\nPasangan kata dengan hubungan sebab-dampak penurunan yang paling tepat adalah...",
    options: makeBinaryOptions(
      [
        { key: "A", text: "Erosi : Kesuburan Tanah" },
        { key: "B", text: "Irigasi : Panen Raya" },
        { key: "C", text: "Investasi : Modal Usaha" },
        { key: "D", text: "Latihan : Stamina Atlet" },
        { key: "E", text: "Katalis : Kecepatan Reaksi" },
      ],
      "A"
    ),
    explanation:
      "Inflasi menyebabkan penurunan/penggerusan daya beli masyarakat, sebagaimana erosi menyebabkan penurunan/penggerusan kesuburan tanah.\n\nCara Cepat: Gunakan kata kunci 'menggerus/menurunkan': hanya 'Erosi menurunkan Kesuburan Tanah' yang bernilai negatif/menurunkan; keempat pilihan lainnya justru meningkatkan.",
  },
  {
    code: "TIU-073",
    subtest: "TIU",
    topic: "Verbal (Analogi)",
    prompt:
      "KATALISATOR : REAKSI KIMIA = ...\n\nHubungan fungsional yang paling analog dengan pasangan di atas adalah...",
    options: makeBinaryOptions(
      [
        { key: "A", text: "Mediator : Penyelesaian Sengketa" },
        { key: "B", text: "Terdakwa : Vonis Hakim" },
        { key: "C", text: "Rem : Laju Kendaraan" },
        { key: "D", text: "Dinding : Kebocoran Air" },
        { key: "E", text: "Karantina : Penyebaran Virus" },
      ],
      "A"
    ),
    explanation:
      "Katalisator mempercepat terjadinya reaksi kimia tanpa ikut habis bereaksi (netral), sebagaimana mediator memfasilitasi percepatan penyelesaian sengketa secara netral tanpa memihak.\n\nCara Cepat: Bedakan arah fungsi: katalisator 'mempercepat/memperlancar' proses (seperti mediator), sedangkan rem, dinding, dan karantina berfungsi 'menghambat/menghentikan'.",
  },
  {
    code: "TIU-074",
    subtest: "TIU",
    topic: "Verbal (Analogi)",
    prompt:
      "HIPOTESIS : EKSPERIMEN : TEORI = ...\n\nUrutan tahapan transformasi yang paling setara adalah...",
    options: makeBinaryOptions(
      [
        { key: "A", text: "Rancangan UU : Pembahasan Parlemen : Undang-Undang" },
        { key: "B", text: "Buku : Penulis : Penerbit" },
        { key: "C", text: "Kertas : Gunting : Sampah" },
        { key: "D", text: "Biji : Hutan : Kayu Bakar" },
        { key: "E", text: "Sketsa : Penghapus : Kertas Kosong" },
      ],
      "A"
    ),
    explanation:
      "Polanya adalah 'rumusan awal/sementara : proses pengujian/pembahasan formal : produk final yang sah/mapan'. Hipotesis diuji lewat eksperimen menjadi teori, sebagaimana Rancangan UU dibahas di parlemen hingga disahkan menjadi Undang-Undang.\n\nCara Cepat: Cari urutan 'draf awal → proses verifikasi → status final sah'. Hanya 'Rancangan UU → Pembahasan Parlemen → Undang-Undang' yang bergerak naik menuju bentuk final sah.",
  },

  // -------------------- VERBAL: SILOGISME MAJEMUK & EKUIVALENSI (TIU-075 s.d. TIU-079) --------------------
  {
    code: "TIU-075",
    subtest: "TIU",
    topic: "Verbal (Silogisme & Penalaran)",
    prompt:
      'Tentukan ingkaran (negasi) logis yang PALING TEPAT dari pernyataan berikut:\n\n"Semua peserta yang lulus tes kesehatan dan tes wawancara diterima sebagai ASN."',
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Tidak ada peserta yang lulus tes kesehatan dan tes wawancara yang diterima sebagai ASN.",
        },
        {
          key: "B",
          text: "Ada peserta yang lulus tes kesehatan dan tes wawancara, tetapi tidak diterima sebagai ASN.",
        },
        {
          key: "C",
          text: "Semua peserta yang tidak lulus tes kesehatan atau tes wawancara tidak diterima sebagai ASN.",
        },
        {
          key: "D",
          text: "Ada peserta yang tidak lulus tes kesehatan tetapi tetap diterima sebagai ASN.",
        },
        {
          key: "E",
          text: "Sebagian peserta yang diterima sebagai ASN tidak lulus tes wawancara.",
        },
      ],
      "B"
    ),
    explanation:
      "Pernyataan berbentuk implikasi universal '∀x (P(x) → Q(x))'. Ingkaran dari 'Semua P adalah Q' adalah 'Ada P yang bukan Q' (∃x (P(x) ∧ ~Q(x))). Maka negasinya: Ada peserta yang lulus tes kesehatan dan tes wawancara, tetapi tidak diterima sebagai ASN.\n\nCara Cepat: Rumus negasi 'Semua A adalah B' SELALU menjadi 'Ada/Beberapa A yang TIDAK B' — jangan pernah mengubah 'Semua' menjadi 'Tidak ada' atau membalik syarat awalnya!",
  },
  {
    code: "TIU-076",
    subtest: "TIU",
    topic: "Verbal (Silogisme & Penalaran)",
    prompt:
      "Jika pusat data nasional beroperasi pada mode siaga penuh, maka seluruh gerbang enkripsi aktif.\nJika seluruh gerbang enkripsi aktif, maka sistem pemantauan otomatis berjalan dan pasokan listrik cadangan siap pakai.\nSaat ini pasokan listrik cadangan tidak siap pakai.\n\nKesimpulan yang pasti sahih adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Sistem pemantauan otomatis pasti tidak berjalan.",
        },
        {
          key: "B",
          text: "Pusat data nasional tidak sedang beroperasi pada mode siaga penuh.",
        },
        {
          key: "C",
          text: "Sebagian gerbang enkripsi masih aktif sementara lainnya padam.",
        },
        {
          key: "D",
          text: "Pusat data nasional sedang beroperasi pada mode siaga penuh tanpa listrik cadangan.",
        },
        {
          key: "E",
          text: "Jika pasokan listrik cadangan siap pakai, pusat data otomatis masuk mode siaga penuh.",
        },
      ],
      "B"
    ),
    explanation:
      "Rantai implikasi: P → Q dan Q → (R ∧ S), sehingga P → (R ∧ S). Karena ~S benar, maka konjungsi (R ∧ S) bernilai salah (~(R ∧ S)). Dengan modus tollens diperoleh ~P: Pusat data nasional tidak sedang beroperasi pada mode siaga penuh.\n\nCara Cepat: Jika ujung rantai berbentuk 'R DAN S', cukup SATU saja yang gagal (~S) maka seluruh rantai runtuh balik ke awal (~P: tidak beroperasi pada mode siaga penuh).",
  },
  {
    code: "TIU-077",
    subtest: "TIU",
    topic: "Verbal (Silogisme & Penalaran)",
    prompt:
      "Jika suatu daerah mengalami defisit anggaran, maka pemda memangkas belanja perjalanan dinas atau menunda pengadaan kendaraan operasional.\nPada triwulan ini, Pemda X tidak memangkas belanja perjalanan dinas dan tidak menunda pengadaan kendaraan operasional.\n\nKesimpulan yang tepat adalah...",
    options: makeBinaryOptions(
      [
        { key: "A", text: "Pemda X mengalami defisit anggaran yang ringan." },
        { key: "B", text: "Pemda X tidak mengalami defisit anggaran." },
        { key: "C", text: "Pemda X mengalami surplus anggaran sebesar dua kali lipat." },
        { key: "D", text: "Sebagian kendaraan operasional Pemda X tidak jadi dibeli." },
        { key: "E", text: "Belanja perjalanan dinas Pemda X naik signifikan." },
      ],
      "B"
    ),
    explanation:
      "Bentuk logika: P → (Q ∨ R). Fakta: ~Q ∧ ~R, yang berdasarkan Hukum De Morgan ekuivalen dengan ~(Q ∨ R). Dengan modus tollens pada P → (Q ∨ R) dan ~(Q ∨ R), disimpulkan ~P: Pemda X tidak mengalami defisit anggaran.\n\nCara Cepat: Jika konsekuensinya 'Q ATAU R', lalu KEDUANYA tidak dilakukan (~Q dan ~R), maka sebab awalnya pasti tidak terjadi (~P: tidak mengalami defisit anggaran).",
  },
  {
    code: "TIU-078",
    subtest: "TIU",
    topic: "Verbal (Silogisme & Penalaran)",
    prompt:
      "Semua dokumen rahasia negara disimpan pada server terenkripsi.\nTidak ada berkas yang disimpan pada server terenkripsi yang boleh diakses melalui jaringan publik.\nSebagian laporan audit khusus adalah dokumen rahasia negara.\n\nKesimpulan yang pasti benar adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Semua laporan audit khusus tidak boleh diakses melalui jaringan publik.",
        },
        {
          key: "B",
          text: "Sebagian laporan audit khusus tidak boleh diakses melalui jaringan publik.",
        },
        {
          key: "C",
          text: "Semua dokumen yang tidak boleh diakses melalui jaringan publik adalah laporan audit khusus.",
        },
        {
          key: "D",
          text: "Tidak ada laporan audit khusus yang disimpan pada server terenkripsi.",
        },
        {
          key: "E",
          text: "Sebagian dokumen rahasia negara boleh diakses melalui jaringan publik.",
        },
      ],
      "B"
    ),
    explanation:
      "Dari premis 1 & 2: Semua dokumen rahasia → server terenkripsi → tidak boleh diakses lewat jaringan publik. Karena sebagian laporan audit khusus adalah dokumen rahasia (premis 3), maka sebagian laporan audit khusus tidak boleh diakses melalui jaringan publik.\n\nCara Cepat: Coret penghubung 'server terenkripsi' lalu coret 'dokumen rahasia negara'. Karena ada satu premis 'Sebagian' dan satu premis negatif 'Tidak ada', kesimpulannya wajib 'Sebagian ... tidak boleh diakses melalui jaringan publik'.",
  },
  {
    code: "TIU-079",
    subtest: "TIU",
    topic: "Verbal (Silogisme & Penalaran)",
    prompt:
      "Seorang pegawai hanya dapat menduduki jabatan pimpinan tinggi jika memiliki pengalaman manajerial minimal 5 tahun dan lulus uji kompetensi.\nPak Hendra telah lulus uji kompetensi dengan nilai tertinggi, tetapi pengalaman manajerialnya baru 3 tahun.\n\nKesimpulan yang tepat adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Pak Hendra dapat menduduki jabatan pimpinan tinggi karena nilai uji kompetensinya tertinggi.",
        },
        {
          key: "B",
          text: "Pak Hendra belum dapat menduduki jabatan pimpinan tinggi.",
        },
        {
          key: "C",
          text: "Semua pegawai dengan pengalaman 5 tahun pasti menduduki jabatan pimpinan tinggi.",
        },
        {
          key: "D",
          text: "Pak Hendra harus mengulang uji kompetensi dua tahun lagi.",
        },
        {
          key: "E",
          text: "Uji kompetensi tidak berpengaruh terhadap pengangkatan jabatan pimpinan tinggi.",
        },
      ],
      "B"
    ),
    explanation:
      "Kalimat 'P hanya jika (Q ∧ R)' berarti P → (Q ∧ R), yakni kedua syarat wajib terpenuhi sekaligus. Karena pengalaman manajerial baru 3 tahun (~Q), syarat gabungan (Q ∧ R) tidak terpenuhi, sehingga Pak Hendra belum dapat menduduki jabatan pimpinan tinggi (~P).\n\nCara Cepat: Kata hubung 'DAN' bersifat mutlak (semua syarat wajib lulus). Begitu satu syarat gugur (3 tahun < 5 tahun), langsung simpulkan belum dapat menduduki jabatan tersebut.",
  },

  // -------------------- VERBAL: PENALARAN ANALITIS TINGKAT SULIT (TIU-080 s.d. TIU-083) --------------------
  {
    code: "TIU-080",
    subtest: "TIU",
    topic: "Verbal (Penalaran Analitis)",
    prompt:
      "Sebuah gedung kementerian bertingkat 6 (lantai 1 terbawah hingga lantai 6 teratas) ditempati oleh 6 unit kerja berbeda (P, Q, R, S, T, U), masing-masing satu lantai:\n- Unit P berada di lantai 5.\n- Unit S berada tepat dua lantai di bawah Unit P.\n- Unit R berada tepat satu lantai di atas Unit Q.\n- Unit U berada di lantai yang lebih tinggi daripada Unit T.\n\nUnit kerja manakah yang menempati lantai 4?",
    options: makeBinaryOptions(
      [
        { key: "A", text: "Unit Q" },
        { key: "B", text: "Unit R" },
        { key: "C", text: "Unit S" },
        { key: "D", text: "Unit T" },
        { key: "E", text: "Unit U" },
      ],
      "D"
    ),
    explanation:
      "Lantai 5 = P, sehingga S (dua lantai di bawah P) = lantai 3. Lantai tersisa adalah {1, 2, 4, 6}. Pasangan berurutan (Q lalu tepat di atasnya R) hanya bisa menempati {1, 2}, sehingga Q = lantai 1 dan R = lantai 2. Tersisa lantai 4 dan 6 untuk T dan U; karena U lebih tinggi daripada T, maka T = lantai 4 dan U = lantai 6.\n\nCara Cepat: Kunci slot tetap dulu: P=5, S=3. Satu-satunya dua lantai bersebelahan tersisa hanyalah (1,2) untuk Q–R → sisa lantai (4,6) langsung terurut T=4 dan U=6.",
  },
  {
    code: "TIU-081",
    subtest: "TIU",
    topic: "Verbal (Penalaran Analitis)",
    prompt:
      "Enam delegasi (A, B, C, D, E, F) duduk mengelilingi meja bundar dengan 6 kursi berjarak sama menghadap pusat meja:\n- A duduk berhadapan langsung dengan D.\n- B duduk tepat di antara A dan C.\n- E tidak duduk bersebelahan dengan A.\n\nDelegasi manakah yang duduk berhadapan langsung dengan C?",
    options: makeBinaryOptions(
      [
        { key: "A", text: "Delegasi A" },
        { key: "B", text: "Delegasi B" },
        { key: "C", text: "Delegasi D" },
        { key: "D", text: "Delegasi E" },
        { key: "E", text: "Delegasi F" },
      ],
      "E"
    ),
    explanation:
      "Tempatkan A=1 dan D=4 (berhadapan). Karena B berada tepat di antara A dan C, urutan satu sisi meja dari A ke D adalah A(1)–B(2)–C(3)–D(4) (atau cerminnya 1–6–5–4). Tersisa dua kursi di sisi berlawanan (5 dan 6) untuk E dan F. Karena E tidak bersebelahan dengan A(1), maka E menempati kursi 5 (bersebelahan D) dan F menempati kursi 6 (bersebelahan A). Pasangan berhadapan pada kedua orientasi selalu (A–D), (B–E), dan (C–F). Jadi yang berhadapan dengan C adalah F.\n\nCara Cepat: Gunakan posisi relatif terhadap A & D: C bersebelahan dengan D di sisi pertama, sedangkan di sisi kedua F bersebelahan dengan A (karena E tidak boleh dekat A). Pada meja bundar 6 kursi, tetangga D di satu sisi SELALU berhadapan dengan tetangga A di sisi lainnya → C berhadapan dengan F.",
  },
  {
    code: "TIU-082",
    subtest: "TIU",
    topic: "Verbal (Penalaran Analitis)",
    prompt:
      "Lima modul diklat (V, W, X, Y, Z) dijadwalkan masing-masing tepat satu hari dari Senin hingga Jumat dengan ketentuan:\n- Modul Z dilaksanakan pada hari Jumat.\n- Modul X dilaksanakan tepat tiga hari setelah Modul V.\n- Modul W dilaksanakan tepat satu hari setelah Modul Y.\n\nModul diklat apakah yang dilaksanakan pada hari Rabu?",
    options: makeBinaryOptions(
      [
        { key: "A", text: "Modul V" },
        { key: "B", text: "Modul W" },
        { key: "C", text: "Modul X" },
        { key: "D", text: "Modul Y" },
        { key: "E", text: "Modul Z" },
      ],
      "B"
    ),
    explanation:
      "Jumat (hari ke-5) = Z. Tersisa hari ke-1 sampai ke-4 (Senin–Kamis). Satu-satunya pasangan dengan selisih tepat 3 hari pada {1, 2, 3, 4} adalah (1, 4), sehingga V = Senin dan X = Kamis. Tersisa Selasa dan Rabu untuk pasangan berurutan Y lalu W, maka Y = Selasa dan W = Rabu.\n\nCara Cepat: Hari 5 sudah terisi Z, jadi selisih 3 hari (V → X) di sisa {1,2,3,4} WAJIB 1 dan 4. Sisa hari 2 & 3 otomatis diisi Y (Selasa) lalu W (Rabu).",
  },
  {
    code: "TIU-083",
    subtest: "TIU",
    topic: "Verbal (Penalaran Analitis)",
    prompt:
      "Enam pegawai (K, L, M, N, O, P) dibagi rata ke dalam Tim Alpha (3 orang) dan Tim Beta (3 orang) dengan syarat:\n- K dan L harus berada di tim yang sama.\n- M dan N harus berada di tim yang berbeda.\n- O ditempatkan di Tim Alpha.\n- Jika P ditempatkan di Tim Alpha, maka K harus ditempatkan di Tim Beta.\n\nApabila diketahui P ditempatkan di Tim Alpha, pernyataan manakah yang PASTI BENAR?",
    options: makeBinaryOptions(
      [
        { key: "A", text: "L berada di Tim Beta." },
        { key: "B", text: "M berada di Tim Alpha." },
        { key: "C", text: "N berada di Tim Beta." },
        { key: "D", text: "K dan O berada di tim yang sama." },
        { key: "E", text: "M dan N keduanya berada di Tim Beta." },
      ],
      "A"
    ),
    explanation:
      "Karena P di Tim Alpha, sesuai syarat keempat maka K harus di Tim Beta. Karena K dan L satu tim, maka L pasti juga di Tim Beta. Sementara M dan N hanya diketahui berbeda tim (bisa M di Alpha & N di Beta, atau sebaliknya), sehingga posisi pasti M maupun N tidak dapat dipastikan tunggal. Maka pernyataan yang pasti benar adalah L berada di Tim Beta.\n\nCara Cepat: Ikuti efek domino langsung dari fakta P ∈ Alpha → K ∈ Beta → L ∈ Beta! Tidak perlu menebak posisi M dan N karena keduanya simetris (bisa bertukar tempat).",
  },

  // -------------------- NUMERIK: BERHITUNG & PERBANDINGAN KUANTITATIF HOTS (TIU-084 s.d. TIU-089) --------------------
  {
    code: "TIU-084",
    subtest: "TIU",
    topic: "Numerik (Berhitung)",
    prompt: "Nilai dari (127² − 123²) ÷ 25 adalah...",
    options: makeBinaryOptions(
      [
        { key: "A", text: "20" },
        { key: "B", text: "32" },
        { key: "C", text: "40" },
        { key: "D", text: "48" },
        { key: "E", text: "50" },
      ],
      "C"
    ),
    explanation:
      "Gunakan identitas selisih kuadrat a² − b² = (a − b)(a + b): (127 − 123)(127 + 123) ÷ 25 = (4 × 250) ÷ 25 = 1.000 ÷ 25 = 40.\n\nCara Cepat: Jangan pernah mengkuadratkan 127² manual! Pakai (selisih × jumlah) ÷ 25 = (4 × 250) ÷ 25 → coret 250/25 = 10 → 4 × 10 = 40 dalam 3 detik.",
  },
  {
    code: "TIU-085",
    subtest: "TIU",
    topic: "Numerik (Berhitung)",
    prompt: "Hasil dari (37,5% × 480) + (62,5% × 320) adalah...",
    options: makeBinaryOptions(
      [
        { key: "A", text: "340" },
        { key: "B", text: "360" },
        { key: "C", text: "380" },
        { key: "D", text: "400" },
        { key: "E", text: "420" },
      ],
      "C"
    ),
    explanation:
      "Ubah persen ke pecahan perdelapan: 37,5% = 3/8 dan 62,5% = 5/8. Maka (3/8 × 480) + (5/8 × 320) = (3 × 60) + (5 × 40) = 180 + 200 = 380.\n\nCara Cepat: Hafalkan deret 1/8 = 12,5%, 3/8 = 37,5%, 5/8 = 62,5%! Langsung bagi 8 kedua bilangan: 480/8 = 60 (×3 = 180) dan 320/8 = 40 (×5 = 200) → 180 + 200 = 380.",
  },
  {
    code: "TIU-086",
    subtest: "TIU",
    topic: "Numerik (Berhitung)",
    prompt:
      "Jika 2^(x + 1) = 32 dan 3^(y − 1) = 27, maka nilai dari x² + 2xy − y² adalah...",
    options: makeBinaryOptions(
      [
        { key: "A", text: "16" },
        { key: "B", text: "24" },
        { key: "C", text: "32" },
        { key: "D", text: "40" },
        { key: "E", text: "48" },
      ],
      "C"
    ),
    explanation:
      "Karena 32 = 2⁵, maka x + 1 = 5 → x = 4. Karena 27 = 3³, maka y − 1 = 3 → y = 4. Substitusi ke x² + 2xy − y² = 4² + 2(4)(4) − 4² = 16 + 32 − 16 = 32.\n\nCara Cepat: Begitu ketemu x = y = 4, perhatikan bahwa x² dan −y² langsung saling meniadakan (nol)! Cukup hitung 2xy = 2 × 4 × 4 = 32.",
  },
  {
    code: "TIU-087",
    subtest: "TIU",
    topic: "Numerik (Perbandingan Kuantitatif)",
    prompt:
      "Anggaran suatu unit kerja pada tahun 2025 dinaikkan sebesar 25% dari anggaran tahun 2024. Kemudian pada tahun 2026, anggaran tahun 2025 tersebut dipangkas sebesar 20%.\nJika P adalah anggaran tahun 2026 dan Q adalah anggaran tahun 2024, maka hubungan yang tepat antara P dan Q adalah...",
    options: makeBinaryOptions(
      [
        { key: "A", text: "P > Q" },
        { key: "B", text: "P < Q" },
        { key: "C", text: "P = Q" },
        { key: "D", text: "P = 1,05Q" },
        { key: "E", text: "Hubungan P dan Q tidak dapat ditentukan" },
      ],
      "C"
    ),
    explanation:
      "Misalkan anggaran 2024 (Q) = 100. Setelah naik 25% pada 2025 menjadi 125. Setelah turun 20% dari 125 pada 2026: P = 125 − (20% × 125) = 125 − 25 = 100. Jadi P = Q.\n\nCara Cepat: Kalikan faktor pecahannya: naik 25% = 5/4, turun 20% = 4/5. Hasil kali (5/4) × (4/5) = 1 → kembali tepat sama dengan awal (P = Q).",
  },
  {
    code: "TIU-088",
    subtest: "TIU",
    topic: "Numerik (Perbandingan Kuantitatif)",
    prompt:
      "Diketahui:\nP = √(144 + 256)\nQ = √144 + √256\n\nHubungan yang benar antara P dan Q adalah...",
    options: makeBinaryOptions(
      [
        { key: "A", text: "P > Q" },
        { key: "B", text: "P < Q" },
        { key: "C", text: "P = Q" },
        { key: "D", text: "P = Q − 4" },
        { key: "E", text: "Hubungan tidak dapat ditentukan" },
      ],
      "B"
    ),
    explanation:
      "P = √(144 + 256) = √400 = 20. Sedangkan Q = √144 + √256 = 12 + 16 = 28. Maka P < Q.\n\nCara Cepat: Sifat mutlak akar bilangan positif a, b > 0: √(a + b) SELALU lebih kecil daripada √a + √b (ketaksamaan segitiga). Tanpa menghitung pun langsung pasti P < Q!",
  },
  {
    code: "TIU-089",
    subtest: "TIU",
    topic: "Numerik (Perbandingan Kuantitatif)",
    prompt:
      "Diketahui x dan y adalah bilangan real yang memenuhi x < y < 0.\nJika P = x² dan Q = y², maka hubungan yang pasti berlaku antara P dan Q adalah...",
    options: makeBinaryOptions(
      [
        { key: "A", text: "P > Q" },
        { key: "B", text: "P < Q" },
        { key: "C", text: "P = Q" },
        { key: "D", text: "P + Q < 0" },
        { key: "E", text: "Hubungan P dan Q tidak dapat ditentukan" },
      ],
      "A"
    ),
    explanation:
      "Karena x < y < 0, nilai mutlak x lebih besar daripada nilai mutlak y (|x| > |y|). Saat dikuadratkan tanda negatif hilang, sehingga x² > y². Secara aljabar: P − Q = (x − y)(x + y); karena (x − y) < 0 dan (x + y) < 0, hasil kalinya positif → P > Q.\n\nCara Cepat: Substitusi angka negatif sederhana yang memenuhi x < y < 0, misal x = −3 dan y = −2 → P = (−3)² = 9 dan Q = (−2)² = 4 → langsung terlihat P > Q.",
  },

  // -------------------- NUMERIK: DERET ANGKA TINGKAT SULIT (TIU-090 s.d. TIU-094) --------------------
  {
    code: "TIU-090",
    subtest: "TIU",
    topic: "Numerik (Deret Angka)",
    prompt:
      "Perhatikan deret angka bertingkat berikut:\n\n1,  5,  14,  30,  55,  91,  ...\n\nBilangan selanjutnya pada deret tersebut adalah...",
    options: makeBinaryOptions(
      [
        { key: "A", text: "127" },
        { key: "B", text: "136" },
        { key: "C", text: "140" },
        { key: "D", text: "145" },
        { key: "E", text: "152" },
      ],
      "C"
    ),
    explanation:
      "Selisih antarsuku adalah bilangan kuadrat berurutan: +4 (2²), +9 (3²), +16 (4²), +25 (5²), +36 (6²). Maka langkah selanjutnya +49 (7²), sehingga 91 + 49 = 140.\n\nCara Cepat: Begitu melihat beda awal 4, 9, 16 (kuadrat 2, 3, 4), langsung hitung suku ke-6 + 7² = 91 + 49 = 140 (cek satuan 1 + 9 = 0).",
  },
  {
    code: "TIU-091",
    subtest: "TIU",
    topic: "Numerik (Deret Angka)",
    prompt:
      "Lengkapi dua bilangan selanjutnya dari deret tiga larik berikut:\n\n3,  40,  100,  6,  35,  90,  12,  30,  80,  ...,  ...",
    options: makeBinaryOptions(
      [
        { key: "A", text: "18 dan 25" },
        { key: "B", text: "24 dan 25" },
        { key: "C", text: "24 dan 70" },
        { key: "D", text: "18 dan 70" },
        { key: "E", text: "24 dan 20" },
      ],
      "B"
    ),
    explanation:
      "Deret terdiri dari 3 larik berpola konsisten: Larik 1 (posisi 1, 4, 7, 10) dikali 2 → 3, 6, 12, 24; Larik 2 (posisi 2, 5, 8, 11) dikurangi 5 → 40, 35, 30, 25; Larik 3 (posisi 3, 6, 9) dikurangi 10 → 100, 90, 80. Dua bilangan berikutnya (posisi 10 & 11) adalah 24 dan 25.\n\nCara Cepat: Kelompokkan per 3 angka: [3, 40, 100] → [6, 35, 90] → [12, 30, 80]. Kolom pertama ×2 (12→24), kolom kedua −5 (30→25) → langsung didapat 24 dan 25.",
  },
  {
    code: "TIU-092",
    subtest: "TIU",
    topic: "Numerik (Deret Angka)",
    prompt:
      "Tentukan bilangan selanjutnya dari pola berikut:\n\n5,  7,  11,  19,  35,  67,  ...",
    options: makeBinaryOptions(
      [
        { key: "A", text: "115" },
        { key: "B", text: "123" },
        { key: "C", text: "131" },
        { key: "D", text: "133" },
        { key: "E", text: "137" },
      ],
      "C"
    ),
    explanation:
      "Selisih antarsuku berlipat dua: +2, +4, +8, +16, +32. Selisih berikutnya adalah +64, sehingga 67 + 64 = 131 (ekuivalen dengan rumus 2n − 3: 2×67 − 3 = 131).\n\nCara Cepat: Cek beda dua suku terakhir: 67 − 35 = 32, gandakan menjadi 64 → 67 + 64 = 131 (atau langsung 67×2 − 3 = 131).",
  },
  {
    code: "TIU-093",
    subtest: "TIU",
    topic: "Numerik (Deret Angka)",
    prompt:
      "Perhatikan deret berikut dan tentukan suku selanjutnya:\n\n0,  7,  26,  63,  124,  ...",
    options: makeBinaryOptions(
      [
        { key: "A", text: "199" },
        { key: "B", text: "215" },
        { key: "C", text: "216" },
        { key: "D", text: "224" },
        { key: "E", text: "242" },
      ],
      "B"
    ),
    explanation:
      "Setiap suku mengikuti pola n³ − 1: 1³ − 1 = 0, 2³ − 1 = 7, 3³ − 1 = 26, 4³ − 1 = 63, 5³ − 1 = 124. Maka suku ke-6 adalah 6³ − 1 = 216 − 1 = 215.\n\nCara Cepat: Tambahkan +1 pada tiap angka di kepala: 1, 8, 27, 64, 125 → langsung terlihat deret kubik (1³, 2³, 3³, 4³, 5³), jadi berikutnya 6³ − 1 = 216 − 1 = 215.",
  },
  {
    code: "TIU-094",
    subtest: "TIU",
    topic: "Numerik (Deret Angka)",
    prompt:
      "Tentukan bilangan yang tepat untuk melengkapi deret berikut:\n\n4,  12,  10,  30,  28,  84,  82,  ...",
    options: makeBinaryOptions(
      [
        { key: "A", text: "80" },
        { key: "B", text: "164" },
        { key: "C", text: "244" },
        { key: "D", text: "246" },
        { key: "E", text: "248" },
      ],
      "D"
    ),
    explanation:
      "Pola operasi bergantian dua langkah: (×3), (−2), (×3), (−2), (×3), (−2). Karena 84 → 82 baru saja operasi (−2), langkah selanjutnya adalah 82 × 3 = 246.\n\nCara Cepat: Cek lompatan besar: 4→12, 10→30, 28→84 semuanya (×3), diselingi (−2). Maka dari 82 langsung kalikan 3: (80×3) + (2×3) = 240 + 6 = 246.",
  },

  // -------------------- NUMERIK: SOAL CERITA HOTS MULTI-TAHAP (TIU-095 s.d. TIU-098) --------------------
  {
    code: "TIU-095",
    subtest: "TIU",
    topic: "Numerik (Soal Cerita)",
    prompt:
      "Sebuah tandon air gedung kantor dapat diisi penuh oleh Pipa A dalam 6 jam atau oleh Pipa B dalam 8 jam. Namun, terdapat keran pembuangan C di dasar tandon yang dapat mengosongkan tandon penuh dalam 12 jam. Jika tandon mula-mula kosong dan ketiga pipa/keran (A, B, dan C) dibuka bersamaan, berapa lama waktu yang dibutuhkan hingga tandon terisi penuh?",
    options: makeBinaryOptions(
      [
        { key: "A", text: "4 jam 20 menit" },
        { key: "B", text: "4 jam 30 menit" },
        { key: "C", text: "4 jam 48 menit" },
        { key: "D", text: "5 jam 12 menit" },
        { key: "E", text: "5 jam 30 menit" },
      ],
      "C"
    ),
    explanation:
      "Laju bersih per jam = 1/6 + 1/8 − 1/12 = 4/24 + 3/24 − 2/24 = 5/24 bagian tandon per jam. Waktu penuh = 24 / 5 = 4,8 jam = 4 jam + (0,8 × 60 menit) = 4 jam 48 menit.\n\nCara Cepat: Misalkan volume tandon = KPK(6, 8, 12) = 24 liter. Debit A = +4 L/jam, B = +3 L/jam, C = −2 L/jam → bersih = +5 L/jam. Waktu = 24 ÷ 5 = 4 4/5 jam = 4 jam 48 menit.",
  },
  {
    code: "TIU-096",
    subtest: "TIU",
    topic: "Numerik (Soal Cerita)",
    prompt:
      "Sebuah kendaraan dinas menempuh perjalanan pulang-pergi antara Kota X dan Kota Y melalui rute yang sama. Saat berangkat menuju Kota Y kecepatan rata-ratanya 60 km/jam, sedangkan saat kembali menuju Kota X kecepatan rata-ratanya 40 km/jam. Berapakah kecepatan rata-rata kendaraan tersebut untuk keseluruhan perjalanan pulang-pergi?",
    options: makeBinaryOptions(
      [
        { key: "A", text: "45 km/jam" },
        { key: "B", text: "48 km/jam" },
        { key: "C", text: "50 km/jam" },
        { key: "D", text: "52 km/jam" },
        { key: "E", text: "54 km/jam" },
      ],
      "B"
    ),
    explanation:
      "Kecepatan rata-rata jarak sama bukan rata-rata aritmetika (50 km/jam), melainkan rata-rata harmonik: v_rata = (2 × v₁ × v₂) / (v₁ + v₂) = (2 × 60 × 40) / (60 + 40) = 4.800 / 100 = 48 km/jam.\n\nCara Cepat: Hafalkan rumus pulang-pergi jarak sama: v = (2 × v₁ × v₂) ÷ (v₁ + v₂) = (2 × 60 × 40) ÷ 100 = 48 km/jam (selalu sedikit di bawah rata-rata biasa 50).",
  },
  {
    code: "TIU-097",
    subtest: "TIU",
    topic: "Numerik (Soal Cerita)",
    prompt:
      "Sebuah tim evaluasi beranggotakan 3 orang akan dipilih secara acak dari 5 analis senior dan 3 analis junior. Berapakah peluang terpilihnya tim yang beranggotakan MINIMAL 1 analis junior?",
    options: makeBinaryOptions(
      [
        { key: "A", text: "5/28" },
        { key: "B", text: "15/28" },
        { key: "C", text: "21/28" },
        { key: "D", text: "23/28" },
        { key: "E", text: "25/28" },
      ],
      "D"
    ),
    explanation:
      "Gunakan peluang komplemen: P(minimal 1 junior) = 1 − P(semua 3 senior). Banyak cara memilih 3 senior dari 5 = C(5,3) = 10. Total cara memilih 3 dari 8 orang = C(8,3) = (8×7×6)/(3×2×1) = 56. Maka P = 1 − 10/56 = 46/56 = 23/28.\n\nCara Cepat: Untuk kata kunci 'MINIMAL 1', SELALU pakai trik 1 − P(nol junior): P(semua senior) = (5/8)×(4/7)×(3/6) = 5/28 → langsung 1 − 5/28 = 23/28!",
  },
  {
    code: "TIU-098",
    subtest: "TIU",
    topic: "Numerik (Soal Cerita)",
    prompt:
      "Di sebuah lembaga terdapat 120 pegawai, terdiri atas 40% pegawai divisi teknis dan sisanya divisi administrasi. Apabila 75% pegawai divisi teknis dan 50% pegawai divisi administrasi telah lulus sertifikasi literasi digital, berapa persen dari SELURUH pegawai lembaga tersebut yang telah lulus sertifikasi?",
    options: makeBinaryOptions(
      [
        { key: "A", text: "55%" },
        { key: "B", text: "58%" },
        { key: "C", text: "60%" },
        { key: "D", text: "62,5%" },
        { key: "E", text: "65%" },
      ],
      "C"
    ),
    explanation:
      "Pegawai teknis = 40% × 120 = 48 orang; yang lulus = 75% × 48 = 36 orang. Pegawai administrasi = 60% × 120 = 72 orang; yang lulus = 50% × 72 = 36 orang. Total lulus = 72 dari 120 orang = (72/120) × 100% = 60%.\n\nCara Cepat: Abaikan angka 120! Langsung kalikan bobot persentase: (40% × 75%) + (60% × 50%) = 30% + 30% = 60%.",
  },

  // -------------------- FIGURAL SVG TINGKAT SULIT (TIU-099 s.d. TIU-105) --------------------
  {
    code: "TIU-099",
    subtest: "TIU",
    topic: "Figural (Analogi Gambar)",
    prompt:
      "Perhatikan transformasi jumlah dan warna isi pada pasangan gambar di sebelah kiri, lalu tentukan gambar pengganti (?) yang menerapkan aturan transformasi persis sama!",
    visual: {
      type: "analogy-pair",
      leftA: { shape: "triangle", count: 2, style: "outline" },
      leftB: { shape: "triangle", count: 1, style: "solid" },
      rightA: { shape: "circle", count: 3, style: "outline" },
    },
    isSvgOptions: true,
    options: makeBinaryOptions(
      [
        {
          key: "A",
          visual: {
            type: "matrix-option",
            spec: { shape: "circle", count: 2, style: "outline" },
          },
        },
        {
          key: "B",
          visual: {
            type: "matrix-option",
            spec: { shape: "circle", count: 2, style: "solid" },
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
            spec: { shape: "circle", count: 2, style: "striped" },
          },
        },
        {
          key: "E",
          visual: {
            type: "matrix-option",
            spec: { shape: "square", count: 2, style: "solid" },
          },
        },
      ],
      "B"
    ),
    explanation:
      "Pasangan kiri mempertahankan bentuk (segitiga), mengurangi jumlah sebanyak 1 (2 → 1), dan membalik corak dari putih (outline) menjadi penuh (solid). Diterapkan pada 3 lingkaran putih menghasilkan 2 lingkaran penuh.\n\nCara Cepat: Kode perubahan: Bentuk tetap (lingkaran), Jumlah −1 (3→2), Warna putih→penuh → langsung pilih gambar 2 lingkaran penuh.",
  },
  {
    code: "TIU-100",
    subtest: "TIU",
    topic: "Figural (Analogi Gambar)",
    prompt:
      "Analisislah pola perubahan pasangan gambar kiri, kemudian pilih gambar yang tepat untuk melengkapi pasangan di kanan!",
    visual: {
      type: "analogy-pair",
      leftA: { shape: "diamond", count: 1, style: "striped" },
      leftB: { shape: "diamond", count: 3, style: "outline" },
      rightA: { shape: "square", count: 1, style: "striped" },
    },
    isSvgOptions: true,
    options: makeBinaryOptions(
      [
        {
          key: "A",
          visual: {
            type: "matrix-option",
            spec: { shape: "square", count: 3, style: "solid" },
          },
        },
        {
          key: "B",
          visual: {
            type: "matrix-option",
            spec: { shape: "square", count: 2, style: "outline" },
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
            spec: { shape: "diamond", count: 3, style: "outline" },
          },
        },
        {
          key: "E",
          visual: {
            type: "matrix-option",
            spec: { shape: "square", count: 3, style: "striped" },
          },
        },
      ],
      "C"
    ),
    explanation:
      "Pasangan kiri mempertahankan bentuk (belah ketupat), menambah jumlah +2 (1 → 3), dan mencerahkan isi dari abu-abu (striped) menjadi putih (outline). Menerapkan aturan sama pada 1 persegi abu-abu menghasilkan 3 persegi putih.\n\nCara Cepat: Fokus 3 kode: Bentuk tetap (persegi), Jumlah 1→3, Isi abu-abu→putih → langsung pilih gambar 3 persegi putih.",
  },
  {
    code: "TIU-101",
    subtest: "TIU",
    topic: "Figural (Serial Gambar)",
    prompt:
      "Perhatikan serial gambar berikut dengan sudut rotasi panah yang BERTINGKAT serta perpindahan titik merah. Tentukan gambar yang tepat untuk mengisi kotak (?)!",
    visual: {
      type: "serial-sequence",
      items: [
        { angleDeg: 0, dotPos: "tl", dotColor: "#ef4444" },
        { angleDeg: 45, dotPos: "tr", dotColor: "#ef4444" },
        { angleDeg: 135, dotPos: "br", dotColor: "#ef4444" },
        { angleDeg: 270, dotPos: "bl", dotColor: "#ef4444" },
        { angleDeg: 0, dotPos: "tl", dotColor: "#ef4444", isQuestion: true },
      ],
    },
    isSvgOptions: true,
    options: makeBinaryOptions(
      [
        {
          key: "A",
          visual: {
            type: "serial-box",
            spec: { angleDeg: 90, dotPos: "tr", dotColor: "#ef4444" },
          },
        },
        {
          key: "B",
          visual: {
            type: "serial-box",
            spec: { angleDeg: 90, dotPos: "tl", dotColor: "#ef4444" },
          },
        },
        {
          key: "C",
          visual: {
            type: "serial-box",
            spec: { angleDeg: 45, dotPos: "tl", dotColor: "#ef4444" },
          },
        },
        {
          key: "D",
          visual: {
            type: "serial-box",
            spec: { angleDeg: 180, dotPos: "tl", dotColor: "#ef4444" },
          },
        },
        {
          key: "E",
          visual: {
            type: "serial-box",
            spec: { angleDeg: 0, dotPos: "tl", dotColor: "#ef4444" },
          },
        },
      ],
      "B"
    ),
    explanation:
      "Sudut rotasi panah searah jarum jam meningkat bertahap (+45°, +90°, +135°, +180°): 0° → 45° → 135° → 270° → (270° + 180° = 450° ≡ 90°/mengarah tepat ke kanan). Sementara titik merah bergerak searah jarum jam satu sudut tiap langkah (kiri-atas → kanan-atas → kanan-bawah → kiri-bawah → kembali ke kiri-atas). Jadi gambar yang tepat adalah panah ke kanan (90°) dengan titik merah di kiri-atas.\n\nCara Cepat: Cek titik merah dulu (siklus 4 sudut → langkah ke-5 pasti kembali di kiri-atas). Lalu rotasi terakhir adalah +180° (balik arah lurus!) dari kiri (270°) langsung berbalik ke kanan (90°).",
  },
  {
    code: "TIU-102",
    subtest: "TIU",
    topic: "Figural (Serial Gambar)",
    prompt:
      "Analisislah pola rotasi panah berlawanan jarum jam dan pergerakan titik biru muda di sudut kotak berikut, lalu pilih gambar yang tepat untuk menggantikan (?)!",
    visual: {
      type: "serial-sequence",
      items: [
        { angleDeg: 225, dotPos: "bl", dotColor: "#06b6d4" },
        { angleDeg: 90, dotPos: "br", dotColor: "#06b6d4" },
        { angleDeg: 315, dotPos: "tr", dotColor: "#06b6d4" },
        { angleDeg: 180, dotPos: "tl", dotColor: "#06b6d4" },
        { angleDeg: 0, dotPos: "bl", dotColor: "#06b6d4", isQuestion: true },
      ],
    },
    isSvgOptions: true,
    options: makeBinaryOptions(
      [
        {
          key: "A",
          visual: {
            type: "serial-box",
            spec: { angleDeg: 45, dotPos: "bl", dotColor: "#06b6d4" },
          },
        },
        {
          key: "B",
          visual: {
            type: "serial-box",
            spec: { angleDeg: 45, dotPos: "tr", dotColor: "#06b6d4" },
          },
        },
        {
          key: "C",
          visual: {
            type: "serial-box",
            spec: { angleDeg: 315, dotPos: "bl", dotColor: "#06b6d4" },
          },
        },
        {
          key: "D",
          visual: {
            type: "serial-box",
            spec: { angleDeg: 90, dotPos: "bl", dotColor: "#06b6d4" },
          },
        },
        {
          key: "E",
          visual: {
            type: "serial-box",
            spec: { angleDeg: 225, dotPos: "bl", dotColor: "#06b6d4" },
          },
        },
      ],
      "A"
    ),
    explanation:
      "Panah berputar 135° berlawanan arah jarum jam tiap langkah: 225° → 90° → 315° → 180° → (180° − 135° = 45°/serong kanan-atas). Titik biru muda berpindah berlawanan arah jarum jam satu sudut tiap langkah (kiri-bawah → kanan-bawah → kanan-atas → kiri-atas → kembali ke kiri-bawah). Jadi gambar yang tepat adalah panah serong kanan-atas (45°) dengan titik di kiri-bawah.\n\nCara Cepat: Titik bersiklus 4 sudut sehingga gambar ke-5 PASTI kembali di kiri-bawah (sama dengan gambar 1). Untuk panah, dari gambar 4 (menghadap bawah/180°) putar 135° berlawanan jarum jam (= 90° ke kanan + 45° lagi) → langsung menunjuk serong kanan-atas (45°).",
  },
  {
    code: "TIU-103",
    subtest: "TIU",
    topic: "Figural (Penalaran Matriks 3x3 - Baru 2026)",
    prompt:
      "Perhatikan matriks 3×3 berikut dengan distribusi unik pada setiap baris dan kolom. Gambar manakah yang tepat untuk mengisi sel (?) di sudut kanan bawah?",
    visual: {
      type: "matrix-grid",
      rows: [
        [
          { shape: "diamond", count: 1, style: "outline" },
          { shape: "circle", count: 2, style: "solid" },
          { shape: "triangle", count: 3, style: "striped" },
        ],
        [
          { shape: "circle", count: 3, style: "striped" },
          { shape: "triangle", count: 1, style: "outline" },
          { shape: "diamond", count: 2, style: "solid" },
        ],
        [
          { shape: "triangle", count: 2, style: "solid" },
          { shape: "diamond", count: 3, style: "striped" },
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
            spec: { shape: "circle", count: 1, style: "solid" },
          },
        },
        {
          key: "B",
          visual: {
            type: "matrix-option",
            spec: { shape: "circle", count: 1, style: "outline" },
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
            spec: { shape: "diamond", count: 1, style: "outline" },
          },
        },
        {
          key: "E",
          visual: {
            type: "matrix-option",
            spec: { shape: "circle", count: 1, style: "striped" },
          },
        },
      ],
      "B"
    ),
    explanation:
      "Ketiga atribut (bentuk: belah ketupat/lingkaran/segitiga; jumlah: 1/2/3; warna: putih/penuh/abu-abu) tersebar tepat sekali di setiap baris dan kolom. Pada Baris 3 sudah terdapat 2 Segitiga penuh dan 3 Belah ketupat abu-abu, sehingga unsur yang hilang untuk melengkapi baris dan kolom ke-3 adalah 1 Lingkaran putih (outline).\n\nCara Cepat: Perhatikan diagonal utama dari kiri-atas ke kanan-bawah: (1,1) = 1 putih, (2,2) = 1 putih → sel (3,3) pasti 1 putih, lalu cek bentuk yang belum muncul di Baris 3 = Lingkaran → langsung pilih 1 Lingkaran putih.",
  },
  {
    code: "TIU-104",
    subtest: "TIU",
    topic: "Figural (Penalaran Matriks 3x3 - Baru 2026)",
    prompt:
      "Perhatikan matriks gambar 3×3 berikut yang kotak kosongnya (?) berada di PUSAT matriks (Baris 2, Kolom 2). Tentukan gambar yang paling tepat melengkapi matriks tersebut!",
    visual: {
      type: "matrix-grid",
      rows: [
        [
          { shape: "square", count: 3, style: "solid" },
          { shape: "square", count: 2, style: "striped" },
          { shape: "square", count: 1, style: "outline" },
        ],
        [
          { shape: "triangle", count: 2, style: "striped" },
          null,
          { shape: "triangle", count: 3, style: "solid" },
        ],
        [
          { shape: "diamond", count: 1, style: "outline" },
          { shape: "diamond", count: 3, style: "solid" },
          { shape: "diamond", count: 2, style: "striped" },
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
            spec: { shape: "diamond", count: 1, style: "outline" },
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
      "C"
    ),
    explanation:
      "Analisis dua arah pada pusat matriks (Baris 2, Kolom 2): (1) Bentuk konstan per baris → Baris 2 seluruhnya adalah Segitiga. (2) Setiap baris dan kolom selalu memuat pasangan lengkap {1 putih, 2 abu-abu, 3 penuh}. Pada Baris 2 sudah ada 2 abu-abu dan 3 penuh (demikian juga di Kolom 2), sehingga pasangan yang hilang adalah 1 Segitiga putih (outline).\n\nCara Cepat: Cukup baca Baris 2 saja! Bentuk = Segitiga, sudah ada 2 abu-abu & 3 penuh → langsung ambil yang belum muncul: 1 Segitiga putih.",
  },
  {
    code: "TIU-105",
    subtest: "TIU",
    topic: "Figural (Penalaran Matriks 3x3 - Baru 2026)",
    prompt:
      "Analisislah keteraturan tiga atribut independen (bentuk, jumlah, dan warna isi) pada matriks 3×3 berikut, lalu tentukan isi kotak (?) pada Baris 3, Kolom 2!",
    visual: {
      type: "matrix-grid",
      rows: [
        [
          { shape: "circle", count: 3, style: "solid" },
          { shape: "diamond", count: 3, style: "outline" },
          { shape: "square", count: 3, style: "striped" },
        ],
        [
          { shape: "circle", count: 1, style: "outline" },
          { shape: "diamond", count: 1, style: "striped" },
          { shape: "square", count: 1, style: "solid" },
        ],
        [
          { shape: "circle", count: 2, style: "striped" },
          null,
          { shape: "square", count: 2, style: "outline" },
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
            spec: { shape: "diamond", count: 2, style: "outline" },
          },
        },
        {
          key: "B",
          visual: {
            type: "matrix-option",
            spec: { shape: "diamond", count: 2, style: "striped" },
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
            spec: { shape: "diamond", count: 2, style: "solid" },
          },
        },
        {
          key: "E",
          visual: {
            type: "matrix-option",
            spec: { shape: "square", count: 2, style: "solid" },
          },
        },
      ],
      "D"
    ),
    explanation:
      "Tiga pola independen berjalan serentak: (1) Bentuk konstan per kolom → Kolom 2 seluruhnya adalah Belah ketupat (diamond). (2) Jumlah konstan per baris → Baris 3 seluruhnya berjumlah 2 buah. (3) Warna isi bersifat unik di tiap baris dan kolom (putih, abu-abu, penuh) → Baris 3 sudah punya abu-abu dan putih (Kolom 2 juga sudah punya putih dan abu-abu), sehingga tersisa penuh (solid). Jadi sel (?) berisi 2 Belah ketupat penuh.\n\nCara Cepat: Ambil 1 ciri dari Kolom 2 (Belah ketupat), 1 ciri dari Baris 3 (jumlah 2), dan 1 warna yang belum muncul di Baris 3 (penuh/solid) → langsung pilih 2 Belah ketupat penuh.",
  },
];
