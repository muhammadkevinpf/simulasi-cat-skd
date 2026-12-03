import { makeTkpOptions, type SeedQuestion } from "./types";

/**
 * TKP Bagian 2 (TKP-024 s.d. TKP-045):
 * Sosial Budaya (lanjutan) + Adaptasi terhadap Perkembangan TIK (Pembaruan 2026)
 * + Profesionalisme + Anti-Radikalisme
 */
export const TKP_QUESTIONS_PART_2: SeedQuestion[] = [
  // -------------------- SOSIAL BUDAYA LANJUTAN (TKP-024) --------------------
  {
    code: "TKP-024",
    subtest: "TKP",
    topic: "Sosial Budaya",
    prompt:
      "Kantor Anda akan menyelenggarakan acara peringatan hari besar nasional yang melibatkan masyarakat sekitar dari beragam latar belakang budaya. Agar acara berlangsung inklusif dan mempererat kohesi sosial, usulan terbaik Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Menampilkan kesenian dari satu budaya mayoritas saja agar persiapan lebih sederhana.",
        points: 2,
      },
      {
        key: "B",
        text: "Melibatkan perwakilan beragam komunitas lokal untuk menampilkan ragam seni budaya Nusantara secara kolaboratif dalam satu panggung kebersamaan.",
        points: 5,
      },
      {
        key: "C",
        text: "Mengadakan upacara formal singkat saja tanpa melibatkan masyarakat sekitar.",
        points: 1,
      },
      {
        key: "D",
        text: "Mengundang artis ibu kota agar seluruh warga tertarik datang menonton.",
        points: 3,
      },
      {
        key: "E",
        text: "Membuka stan kuliner khas daerah secara umum bagi warga yang berminat mendaftar.",
        points: 4,
      },
    ]),
    explanation:
      "Melibatkan beragam komunitas lokal dalam ruang ekspresi bersama secara nyata menumbuhkan rasa memiliki dan semangat Bhinneka Tunggal Ika.",
  },

  // -------------------- ADAPTASI TERHADAP PERKEMBANGAN TIK - PEMBARUAN 2026 (TKP-025 s.d. TKP-031) --------------------
  {
    code: "TKP-025",
    subtest: "TKP",
    topic: "Adaptasi terhadap Perkembangan TIK (Pembaruan 2026)",
    prompt:
      "Anda memanfaatkan asisten kecerdasan buatan (AI generatif) untuk membantu menyusun draf awal naskah analisis kebijakan. Namun, Anda menyadari bahwa AI terkadang menghasilkan kutipan regulasi yang keliru (halusinasi). Praktik adaptasi TIK yang paling bertanggung jawab adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Menghindari penggunaan AI sama sekali karena dianggap tidak pernah akurat.",
        points: 2,
      },
      {
        key: "B",
        text: "Menggunakan AI sebagai alat bantu brainstorming tanpa memasukkan data rahasia negara, lalu memverifikasi setiap fakta dan dasar hukum secara manual terhadap sumber resmi.",
        points: 5,
      },
      {
        key: "C",
        text: "Langsung menyalin hasil draf AI ke laporan resmi agar pekerjaan selesai jauh lebih cepat.",
        points: 1,
      },
      {
        key: "D",
        text: "Hanya memperbaiki susunan bahasanya tanpa mengecek ulang nomor peraturan yang dikutip AI.",
        points: 3,
      },
      {
        key: "E",
        text: "Meminta rekan kerja lain mengecek draf AI yang saya buat.",
        points: 4,
      },
    ]),
    explanation:
      "Adaptasi TIK 2026 menuntut literasi AI yang kritis dan etis: memanfaatkan efisiensi AI sambil menjaga kerahasiaan data negara dan tetap melakukan verifikasi manusia (human-in-the-loop).",
  },
  {
    code: "TKP-026",
    subtest: "TKP",
    topic: "Adaptasi terhadap Perkembangan TIK (Pembaruan 2026)",
    prompt:
      "Anda menerima email yang terlihat berasal dari bagian kepegawaian berisi tautan pembaruan data gaji yang meminta Anda segera memasukkan kata sandi akun SSO instansi dan kode OTP dalam waktu 30 menit. Tindakan Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Segera mengklik tautan dan mengisi data tersebut agar pembayaran gaji tidak tertunda.",
        points: 1,
      },
      {
        key: "B",
        text: "Tidak mengklik tautan, memeriksa alamat domain pengirim, mengonfirmasi ke bagian kepegawaian melalui kanal resmi, serta melaporkan email phishing tersebut ke tim keamanan siber kantor.",
        points: 5,
      },
      {
        key: "C",
        text: "Menghapus email tersebut tanpa memberi tahu rekan kerja maupun tim IT.",
        points: 4,
      },
      {
        key: "D",
        text: "Meneruskan email tersebut ke grup kantor sambil bertanya apakah tautannya asli.",
        points: 2,
      },
      {
        key: "E",
        text: "Mengabaikannya terlebih dahulu sampai ada pengumuman resmi di papan informasi.",
        points: 3,
      },
    ]),
    explanation:
      "Kesadaran keamanan siber (cyber hygiene) adalah bagian inti adaptasi TIK. Melaporkan upaya phishing melindungi tidak hanya diri sendiri tetapi juga seluruh ekosistem digital instansi.",
  },
  {
    code: "TKP-027",
    subtest: "TKP",
    topic: "Adaptasi terhadap Perkembangan TIK (Pembaruan 2026)",
    prompt:
      "Proses rekapitulasi laporan bulanan di unit Anda masih dilakukan dengan menyalin data secara manual dari puluhan file spreadsheet terpisah sehingga rawan salah hitung dan memakan waktu tiga hari. Sikap adaptif Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Tetap mengikuti cara manual yang sudah berjalan bertahun-tahun agar tidak mengubah kebiasaan unit.",
        points: 1,
      },
      {
        key: "B",
        text: "Membuat rancangan otomatisasi penggabungan data menggunakan formula/skrip atau dashboard sederhana, menguji akurasinya, lalu mengusulkannya kepada atasan untuk dipakai bersama.",
        points: 5,
      },
      {
        key: "C",
        text: "Menggunakan otomatisasi untuk pekerjaan saya sendiri saja agar bisa pulang lebih cepat.",
        points: 4,
      },
      {
        key: "D",
        text: "Mengusulkan pengadaan perangkat lunak mahal kepada vendor luar tanpa mencoba solusi sederhana terlebih dahulu.",
        points: 3,
      },
      {
        key: "E",
        text: "Meminta tambahan tenaga honorer untuk membantu menyalin data manual lebih cepat.",
        points: 2,
      },
    ]),
    explanation:
      "Adaptasi TIK mendorong inovasi proses kerja yang efisien, akurat, hemat anggaran, dan dapat direplikasi untuk meningkatkan kinerja seluruh unit.",
  },
  {
    code: "TKP-028",
    subtest: "TKP",
    topic: "Adaptasi terhadap Perkembangan TIK (Pembaruan 2026)",
    prompt:
      "Instansi Anda memigrasikan seluruh dokumen kerja ke sistem komputasi awan (cloud) pemerintah dengan pengaturan hak akses berbasis peran. Rekan kerja dari unit lain meminta Anda mengirimkan tautan folder dokumen rahasia dengan pengaturan 'siapa saja yang memiliki tautan dapat melihat' agar praktis. Sikap Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Langsung membuka akses publik tautan tersebut lalu menutupnya kembali keesokan hari.",
        points: 1,
      },
      {
        key: "B",
        text: "Menolak membuka akses tautan publik secara santun, memverifikasi kewenangan kebutuhannya, dan memberikan akses terbatas hanya kepada akun dinas yang berhak sesuai prinsip keamanan data.",
        points: 5,
      },
      {
        key: "C",
        text: "Mengunduh seluruh dokumen rahasia itu lalu mengirimkannya lewat aplikasi pesan pribadi.",
        points: 2,
      },
      {
        key: "D",
        text: "Menolak permintaan tersebut sama sekali tanpa menjelaskan prosedurnya.",
        points: 3,
      },
      {
        key: "E",
        text: "Mengarahkan rekan tersebut untuk mengajukan permohonan akses resmi terlebih dahulu kepada administrator.",
        points: 4,
      },
    ]),
    explanation:
      "Tata kelola data di era cloud menuntut prinsip least privilege (akses terbatas hanya pada akun dinas berwenang) untuk mencegah kebocoran informasi publik maupun data pribadi.",
  },
  {
    code: "TKP-029",
    subtest: "TKP",
    topic: "Adaptasi terhadap Perkembangan TIK (Pembaruan 2026)",
    prompt:
      "Pemerintah meluncurkan pembaruan besar pada aplikasi SPBE (Sistem Pemerintahan Berbasis Elektronik) nasional yang antarmukanya berubah total dan wajib mulai dipakai minggu depan. Belum ada modul tutorial berbahasa Indonesia yang lengkap. Langkah Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Menunda penggunaan aplikasi baru sampai pelatihan tatap muka resmi diselenggarakan.",
        points: 2,
      },
      {
        key: "B",
        text: "Secara mandiri mengeksplorasi fitur baru di lingkungan uji coba, merangkum panduan langkah cepat (cheat sheet), dan membagikannya kepada rekan satu tim.",
        points: 5,
      },
      {
        key: "C",
        text: "Mencoba-coba langsung pada data produksi asli tanpa membaca dokumentasi sama sekali.",
        points: 1,
      },
      {
        key: "D",
        text: "Mempelajari fitur yang hanya relevan dengan tugas saya sendiri terlebih dahulu.",
        points: 4,
      },
      {
        key: "E",
        text: "Menghubungi helpdesk pusat setiap kali menemui menu baru yang membingungkan.",
        points: 3,
      },
    ]),
    explanation:
      "Pembelajar mandiri (agile learner) yang proaktif menguji di sandbox/uji coba lalu mendokumentasikan panduan bagi tim merupakan teladan adaptasi TIK ASN 2026.",
  },
  {
    code: "TKP-030",
    subtest: "TKP",
    topic: "Adaptasi terhadap Perkembangan TIK (Pembaruan 2026)",
    prompt:
      "Anda memimpin rapat koordinasi daring lintas provinsi yang diikuti 40 peserta. Di tengah rapat, koneksi internet beberapa peserta dari daerah kepulauan sering terputus sehingga mereka kesulitan mengikuti paparan secara utuh. Langkah adaptif Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Melanjutkan rapat seperti biasa karena kendala jaringan adalah tanggung jawab masing-masing peserta.",
        points: 1,
      },
      {
        key: "B",
        text: "Mengoptimalkan rapat ramah bandwidth (mematikan kamera saat paparan, membagikan materi ringkas di awal, merekam rapat, serta membuka kanal masukan tertulis asinkron bagi peserta terkendala jaringan).",
        points: 5,
      },
      {
        key: "C",
        text: "Membatalkan rapat daring dan meminta semua peserta datang rapat luring ke ibu kota minggu depan.",
        points: 2,
      },
      {
        key: "D",
        text: "Mengirimkan salinan slide presentasi setelah rapat selesai.",
        points: 4,
      },
      {
        key: "E",
        text: "Meminta peserta yang terkendala jaringan mencari lokasi dengan sinyal lebih baik.",
        points: 3,
      },
    ]),
    explanation:
      "Adaptasi TIK yang inklusif memahami kesenjangan konektivitas antarwilayah dan memanfaatkan mode kolaborasi ramah bandwidth serta asinkron agar partisipasi tetap merata.",
  },
  {
    code: "TKP-031",
    subtest: "TKP",
    topic: "Adaptasi terhadap Perkembangan TIK (Pembaruan 2026)",
    prompt:
      "Saat melakukan analisis data layanan masyarakat menggunakan alat visualisasi data, Anda menemukan anomali angka lonjakan keluhan yang tidak biasa di satu kecamatan tertentu. Langkah berbasis data (data-driven) yang paling tepat Anda lakukan adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Menghapus data anomali tersebut dari grafik agar tampilan laporan bulanan terlihat rapi.",
        points: 1,
      },
      {
        key: "B",
        text: "Memverifikasi validitas sumber datanya terlebih dahulu, menelusuri penyebab lonjakan keluhan di kecamatan tersebut, lalu menyajikannya sebagai bahan rekomendasi perbaikan layanan.",
        points: 5,
      },
      {
        key: "C",
        text: "Langsung menyebarkan grafik lonjakan keluhan tersebut di grup umum sebelum mengecek kebenaran datanya.",
        points: 2,
      },
      {
        key: "D",
        text: "Menampilkan data apa adanya di laporan tanpa memberikan catatan analisis.",
        points: 4,
      },
      {
        key: "E",
        text: "Menunggu data bulan berikutnya untuk melihat apakah lonjakan tersebut masih terjadi.",
        points: 3,
      },
    ]),
    explanation:
      "Literasi data ASN modern menuntut verifikasi keabsahan data sebelum menarik kesimpulan dan menerjemahkan temuan data menjadi rekomendasi kebijakan yang akurat.",
  },

  // -------------------- PROFESIONALISME (TKP-032 s.d. TKP-039) --------------------
  {
    code: "TKP-032",
    subtest: "TKP",
    topic: "Profesionalisme",
    prompt:
      "Anda diberi dua penugasan penting dengan tenggat waktu yang sama pada akhir pekan ini: menyusun laporan akuntabilitas kinerja tahunan dan menyiapkan bahan paparan pimpinan. Anda menyadari keduanya membutuhkan ketelitian tinggi. Langkah profesional Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Mengerjakan seadanya agar keduanya selesai cepat meskipun kurang teliti.",
        points: 2,
      },
      {
        key: "B",
        text: "Memetakan skala prioritas dan jadwal kerja terukur, mengomunikasikan rencana pengerjaan kepada pimpinan, serta menyelesaikan kedua tugas secara tuntas tepat waktu tanpa mengorbankan mutu.",
        points: 5,
      },
      {
        key: "C",
        text: "Menolak salah satu tugas secara sepihak karena merasa beban kerja tidak adil.",
        points: 1,
      },
      {
        key: "D",
        text: "Fokus pada satu tugas hingga sempurna lalu meminta perpanjangan waktu untuk tugas kedua.",
        points: 4,
      },
      {
        key: "E",
        text: "Menyerahkan sebagian besar pekerjaan kepada staf magang tanpa supervisi.",
        points: 3,
      },
    ]),
    explanation:
      "Profesionalisme ASN tampak dari manajemen prioritas, komunikasi transparan dengan atasan, dan komitmen menjaga standar mutu meski berada di bawah tekanan tenggat.",
  },
  {
    code: "TKP-033",
    subtest: "TKP",
    topic: "Profesionalisme",
    prompt:
      "Setelah laporan resmi yang Anda susun dikirim ke pimpinan, Anda baru menyadari terdapat kekeliruan minor pada salah satu tabel perhitungan yang tidak terdeteksi saat pemeriksaan awal. Sikap Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Membiarkannya saja dan berharap pimpinan tidak menyadari kesalahan kecil tersebut.",
        points: 1,
      },
      {
        key: "B",
        text: "Segera mengakui kekeliruan secara jujur kepada pimpinan, mengirimkan versi perbaikan (ralat) beserta penjelasannya, dan membuat daftar cek (checklist) agar tidak terulang.",
        points: 5,
      },
      {
        key: "C",
        text: "Menyalahkan rekan kerja yang memberikan data mentah kepada saya.",
        points: 2,
      },
      {
        key: "D",
        text: "Menyiapkan versi perbaikan dan baru memberikannya jika pimpinan menanyakan.",
        points: 3,
      },
      {
        key: "E",
        text: "Langsung mengirim ulang file revisi tanpa menjelaskan bagian mana yang keliru.",
        points: 4,
      },
    ]),
    explanation:
      "Akuntabilitas dan profesionalisme menuntut keberanian mengakui kesalahan dengan segera, memperbaikinya secara transparan, serta membangun sistem pencegahan.",
  },
  {
    code: "TKP-034",
    subtest: "TKP",
    topic: "Profesionalisme",
    prompt:
      "Anda mengalami masalah keluarga yang cukup menyita pikiran pada pagi hari sebelum berangkat kerja, sementara hari itu Anda dijadwalkan menjadi fasilitator utama pelatihan pegawai. Sikap profesional Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Tetap hadir namun menyampaikan di depan peserta bahwa pikiran saya sedang kacau sehingga materi disingkat.",
        points: 2,
      },
      {
        key: "B",
        text: "Mengelola emosi dengan tenang, tetap menjalankan tugas fasilitasi secara penuh dan objektif, serta menangani urusan keluarga secara terpisah di luar jam tugas atau mengajukan izin resmi jika darurat.",
        points: 5,
      },
      {
        key: "C",
        text: "Tidak masuk kerja tanpa pemberitahuan agar dapat menenangkan diri di rumah.",
        points: 1,
      },
      {
        key: "D",
        text: "Meminta rekan kerja menggantikan sementara saya menunggu di ruang kerja.",
        points: 3,
      },
      {
        key: "E",
        text: "Menjalankan tugas fasilitasi sesuai jadwal sambil sesekali membalas pesan keluarga saat jeda.",
        points: 4,
      },
    ]),
    explanation:
      "Kecerdasan emosional dan kemampuan memisahkan urusan pribadi dari tanggung jawab kedinasan adalah fondasi profesionalisme ASN.",
  },
  {
    code: "TKP-035",
    subtest: "TKP",
    topic: "Profesionalisme",
    prompt:
      "Pimpinan menugaskan Anda menangani bidang pekerjaan baru yang belum pernah Anda geluti sebelumnya dan menuntut pemahaman regulasi teknis yang cukup kompleks. Respons Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Menolak penugasan tersebut karena tidak sesuai dengan latar belakang pendidikan saya.",
        points: 1,
      },
      {
        key: "B",
        text: "Menerima amanah dengan antusias, segera mempelajari regulasi terkait secara sistematis, dan berkonsultasi dengan senior atau ahli di bidang tersebut agar cepat kompeten.",
        points: 5,
      },
      {
        key: "C",
        text: "Menerima tugas namun bekerja sebisanya sambil berharap segera dimutasi kembali.",
        points: 2,
      },
      {
        key: "D",
        text: "Menerima tugas dengan syarat diberikan waktu adaptasi yang sangat panjang tanpa target.",
        points: 3,
      },
      {
        key: "E",
        text: "Mempelajari regulasinya secara perlahan seiring berjalannya tugas harian.",
        points: 4,
      },
    ]),
    explanation:
      "Nilai Kompeten dan Adaptif (BerAKHLAK) menuntut kesiapan belajar hal baru secara cepat dan proaktif demi menjawab kebutuhan organisasi.",
  },
  {
    code: "TKP-036",
    subtest: "TKP",
    topic: "Profesionalisme",
    prompt:
      "Di ruang kerja Anda, beberapa rekan memiliki kebiasaan menunda penyelesaian berkas hingga mendekati batas akhir sehingga suasana kerja selalu tergesa-gesa di akhir bulan. Sebagai bagian dari tim, sikap Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Mengikuti ritme mereka agar tidak dianggap terlalu ambisius oleh rekan kerja.",
        points: 1,
      },
      {
        key: "B",
        text: "Menjaga disiplin penyelesaian tugas saya lebih awal dari tenggat, lalu mengajak tim secara persuasif menyusun target mingguan bersama agar beban akhir bulan merata.",
        points: 5,
      },
      {
        key: "C",
        text: "Menyelesaikan pekerjaan saya sendiri tepat waktu dan membiarkan rekan lain kewalahan.",
        points: 4,
      },
      {
        key: "D",
        text: "Menegur kebiasaan mereka secara sinis di grup percakapan kantor.",
        points: 2,
      },
      {
        key: "E",
        text: "Menyampaikan keluhan kepada atasan agar jam lembur akhir bulan dihapus.",
        points: 3,
      },
    ]),
    explanation:
      "Profesionalisme tidak hanya menjaga standar diri sendiri, tetapi juga memberi teladan (role model) dan mendorong budaya kerja yang terencana di lingkungan tim.",
  },
  {
    code: "TKP-037",
    subtest: "TKP",
    topic: "Profesionalisme",
    prompt:
      "Saat audit internal berlangsung, auditor meminta dokumen pendukung dari kegiatan tahun lalu yang sebagian arsipnya tersimpan di unit lain. Sikap profesional Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Menyampaikan kepada auditor bahwa dokumen tersebut bukan tanggung jawab saya dan memintanya mencari sendiri.",
        points: 1,
      },
      {
        key: "B",
        text: "Bersikap kooperatif dan transparan, segera berkoordinasi dengan unit penyimpan arsip untuk melengkapi dokumen secara akurat sesuai jadwal audit.",
        points: 5,
      },
      {
        key: "C",
        text: "Memberikan dokumen yang ada saja tanpa berupaya melengkapi sisanya.",
        points: 3,
      },
      {
        key: "D",
        text: "Membuat dokumen pengganti secara cepat agar terlihat lengkap di hadapan auditor.",
        points: 2,
      },
      {
        key: "E",
        text: "Memberikan kontak penanggung jawab unit lain kepada auditor untuk ditindaklanjuti.",
        points: 4,
      },
    ]),
    explanation:
      "Keterbukaan dan sikap kooperatif terhadap pengawasan/audit mencerminkan akuntabilitas profesional tanpa rekayasa dokumen.",
  },
  {
    code: "TKP-038",
    subtest: "TKP",
    topic: "Profesionalisme",
    prompt:
      "Anda mendapatkan kesempatan mengikuti kursus sertifikasi kompetensi profesional daring secara gratis dari instansi, namun jadwalnya berlangsung di luar jam kerja pada hari Sabtu. Sikap Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Menolak karena hari Sabtu adalah waktu istirahat mutlak dan tidak dibayar uang lembur.",
        points: 1,
      },
      {
        key: "B",
        text: "Mengikuti kursus tersebut dengan sungguh-sungguh, menuntaskan sertifikasinya, dan menerapkan ilmu yang diperoleh untuk meningkatkan mutu layanan unit kerja.",
        points: 5,
      },
      {
        key: "C",
        text: "Mendaftar dan hadir secara daring hanya agar mendapatkan sertifikat kehadiran.",
        points: 2,
      },
      {
        key: "D",
        text: "Mengikuti sebagian sesi saja yang dirasa paling mudah diikuti.",
        points: 3,
      },
      {
        key: "E",
        text: "Mengikuti kursus tersebut dengan baik apabila jadwalnya bisa digeser ke hari kerja.",
        points: 4,
      },
    ]),
    explanation:
      "ASN yang profesional memiliki semangat pengembangan kompetensi berkelanjutan (lifelong learning) demi memberikan dampak nyata bagi instansi.",
  },
  {
    code: "TKP-039",
    subtest: "TKP",
    topic: "Profesionalisme",
    prompt:
      "Dalam rapat pengambilan keputusan, ide Anda tidak terpilih dan tim memutuskan menggunakan rancangan milik rekan kerja lain. Sikap profesional Anda setelah rapat selesai adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Bekerja setengah hati agar terlihat bahwa rancangan yang dipilih tidak sebaik ide saya.",
        points: 1,
      },
      {
        key: "B",
        text: "Menerima keputusan tim secara lapang dada, mendukung penuh pelaksanaan rancangan terpilih, dan tetap berkontribusi aktif menyempurnakan eksekusinya.",
        points: 5,
      },
      {
        key: "C",
        text: "Tetap memengaruhi rekan lain di luar rapat agar kembali menggunakan ide saya.",
        points: 2,
      },
      {
        key: "D",
        text: "Mengerjakan bagian tugas yang dibebankan saja tanpa memberikan masukan tambahan.",
        points: 4,
      },
      {
        key: "E",
        text: "Meminta dipindahkan ke sub-tim lain yang tidak terkait dengan proyek tersebut.",
        points: 3,
      },
    ]),
    explanation:
      "Profesionalisme dan kedewasaan berorganisasi ditunjukkan dengan loyalitas terhadap keputusan kolektif tim meskipun usulan pribadi tidak terpilih.",
  },

  // -------------------- ANTI-RADIKALISME (TKP-040 s.d. TKP-045) --------------------
  {
    code: "TKP-040",
    subtest: "TKP",
    topic: "Anti-Radikalisme",
    prompt:
      "Seorang rekan kerja yang baru Anda kenal mengajak Anda menghadiri kajian tertutup di luar kantor yang menurut informasi rekan lain kerap menyebarkan narasi menolak Pancasila sebagai dasar negara dan menganggap sistem pemerintahan RI tidak sah. Sikap Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Ikut hadir sekali saja karena penasaran dan tidak enak menolak ajakan rekan kerja.",
        points: 1,
      },
      {
        key: "B",
        text: "Menolak secara tegas namun santun dengan menegaskan komitmen kesetiaan pada Pancasila dan NKRI, serta melaporkan indikasi penyebaran paham anti-Pancasila melalui kanal pengawasan internal sesuai prosedur.",
        points: 5,
      },
      {
        key: "C",
        text: "Menolak halus dengan alasan sibuk tanpa menanggapi isi ajakannya.",
        points: 4,
      },
      {
        key: "D",
        text: "Menyarankan rekan lain saja yang datang untuk mencari tahu kebenarannya.",
        points: 2,
      },
      {
        key: "E",
        text: "Langsung menjauhi dan tidak mau berbicara lagi dengan rekan tersebut dalam urusan pekerjaan.",
        points: 3,
      },
    ]),
    explanation:
      "Pencegahan radikalisme di lingkungan ASN menuntut ketegasan ideologis pada Pancasila/NKRI dan kepedulian melaporkan potensi infiltrasi paham ekstrem melalui jalur resmi yang objektif.",
  },
  {
    code: "TKP-041",
    subtest: "TKP",
    topic: "Anti-Radikalisme",
    prompt:
      "Anda menemukan seseorang menempelkan pamflet provokatif di papan pengumuman lingkungan perumahan Anda yang menghasut warga agar menolak kehadiran rumah ibadah kelompok lain yang telah mengantongi izin resmi pemerintah. Sikap Anda sebagai warga negara dan ASN adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Membiarkannya karena bukan berada di lingkungan kantor saya.",
        points: 2,
      },
      {
        key: "B",
        text: "Mengambil foto sebagai dokumentasi, berkoordinasi dengan pengurus RT/RW dan tokoh masyarakat untuk mencabut pamflet tersebut secara tertib, serta mendorong dialog menjaga kerukunan sesuai hukum.",
        points: 5,
      },
      {
        key: "C",
        text: "Memotret lalu mengunggahnya ke media sosial dengan narasi yang memicu amarah warganet.",
        points: 1,
      },
      {
        key: "D",
        text: "Langsung merobek pamflet itu diam-diam tanpa memberi tahu pengurus lingkungan.",
        points: 4,
      },
      {
        key: "E",
        text: "Menunggu warga lain bertindak terlebih dahulu agar tidak menjadi sasaran konflik.",
        points: 3,
      },
    ]),
    explanation:
      "Penanganan provokasi intoleran dilakukan secara terukur, melibatkan pengurus lingkungan/tokoh masyarakat, menjunjung kepastian hukum, dan mencegah eskalasi konflik.",
  },
  {
    code: "TKP-042",
    subtest: "TKP",
    topic: "Anti-Radikalisme",
    prompt:
      "Salah satu anggota tim Anda menolak mengikuti upacara bendera hari kemerdekaan dan enggan menghormati bendera Merah Putih dengan alasan keyakinan pribadi yang baru dianutnya dari media sosial. Sebagai atasannya langsung, langkah paling tepat yang Anda ambil adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Membiarkannya tidak ikut upacara agar tidak menimbulkan perdebatan.",
        points: 1,
      },
      {
        key: "B",
        text: "Melakukan pembinaan dialogis secara persuasif dan edukatif mengenai wawasan kebangsaan serta kewajiban kode etik ASN, lalu menindaklanjuti pembinaan berjenjang sesuai peraturan disiplin ASN jika tetap menolak.",
        points: 5,
      },
      {
        key: "C",
        text: "Mempermalukannya di depan seluruh pegawai saat apel pagi agar jera.",
        points: 2,
      },
      {
        key: "D",
        text: "Langsung mengusulkan pemecatan tanpa melakukan klarifikasi maupun pembinaan terlebih dahulu.",
        points: 3,
      },
      {
        key: "E",
        text: "Memberinya surat peringatan tertulis tanpa mengajaknya berdiskusi.",
        points: 4,
      },
    ]),
    explanation:
      "Pembinaan wawasan kebangsaan terhadap ASN yang mulai terpapar paham ekstrem dilakukan secara dialogis, edukatif, sekaligus tetap tegas menegakkan aturan disiplin ASN secara berjenjang.",
  },
  {
    code: "TKP-043",
    subtest: "TKP",
    topic: "Anti-Radikalisme",
    prompt:
      "Di media sosial, Anda melihat akun milik seorang pemuda menyebarkan potongan ceramah yang membenarkan aksi kekerasan terhadap kelompok masyarakat yang berbeda pandangan. Sebagai warganet yang berkesadaran anti-radikalisme, tindakan terbaik Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Membalas unggahan tersebut dengan makian agar pemilik akun merasa takut.",
        points: 1,
      },
      {
        key: "B",
        text: "Melaporkan (report) konten bermuatan kekerasan/ekstremisme kepada platform dan kanal resmi aduan konten pemerintah, serta turut menyebarkan narasi damai dan moderasi.",
        points: 5,
      },
      {
        key: "C",
        text: "Membagikan ulang unggahan tersebut agar teman-teman ikut mengecamnya.",
        points: 2,
      },
      {
        key: "D",
        text: "Melaporkan akun tersebut ke fitur pelaporan platform lalu memblokirnya.",
        points: 4,
      },
      {
        key: "E",
        text: "Melewati saja unggahan tersebut karena sudah banyak konten serupa di internet.",
        points: 3,
      },
    ]),
    explanation:
      "Melawan radikalisme digital dilakukan dengan memutus amplifikasi (tidak membagikan ulang), melaporkan melalui mekanisme resmi (platform & pemerintah), serta memperkuat kontra-narasi damai.",
  },
  {
    code: "TKP-044",
    subtest: "TKP",
    topic: "Anti-Radikalisme",
    prompt:
      "Anda diminta panitia kegiatan pembinaan generasi muda di lingkungan tempat tinggal untuk memilih tema diskusi akhir pekan. Belakangan muncul gejala eksklusivisme dan saling curiga antarkelompok remaja di wilayah tersebut. Tema dan pendekatan yang paling tepat Anda usulkan adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Debat terbuka untuk membuktikan kelompok mana yang paling benar pandangannya.",
        points: 1,
      },
      {
        key: "B",
        text: "Lokakarya kolaborasi sosial lintas komunitas dan literasi digital untuk membangun empati, moderasi, serta pencegahan ujaran kebencian.",
        points: 5,
      },
      {
        key: "C",
        text: "Ceramah satu arah mengenai hukuman pidana bagi pelaku tindak kekerasan.",
        points: 3,
      },
      {
        key: "D",
        text: "Kegiatan olahraga bersama tanpa agenda diskusi kebangsaan sama sekali.",
        points: 4,
      },
      {
        key: "E",
        text: "Memisahkan jadwal kegiatan masing-masing kelompok remaja agar tidak bertemu.",
        points: 2,
      },
    ]),
    explanation:
      "Pencegahan radikalisme paling efektif sejak dini melalui perjumpaan lintas kelompok (intergroup contact) yang kolaboratif serta penguatan literasi digital dan moderasi.",
  },
  {
    code: "TKP-045",
    subtest: "TKP",
    topic: "Anti-Radikalisme",
    prompt:
      "Dalam sebuah forum diskusi kebijakan publik, seorang peserta menganggap bahwa perbedaan pendapat dan kritik terhadap program pemerintah adalah bentuk pengkhianatan sehingga pengkritik harus dicap radikal. Pandangan moderat dan konstitusional yang paling tepat Anda sampaikan adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Menyetujui pandangan tersebut karena seluruh warga negara tidak boleh mengkritik pemerintah.",
        points: 1,
      },
      {
        key: "B",
        text: "Menjelaskan bahwa kritik konstruktif secara damai dilindungi konstitusi dalam negara demokrasi, sedangkan radikalisme yang ditolak adalah paham kekerasan, intoleransi, dan upaya mengganti ideologi Pancasila secara inkonstitusional.",
        points: 5,
      },
      {
        key: "C",
        text: "Menyatakan bahwa seluruh bentuk protes termasuk aksi anarkis harus dibiarkan demi kebebasan.",
        points: 2,
      },
      {
        key: "D",
        text: "Meminta moderator menghentikan pembicaraan karena topik terlalu sensitif.",
        points: 3,
      },
      {
        key: "E",
        text: "Menyampaikan bahwa kritik boleh dilakukan asalkan disampaikan lewat jalur tertutup saja.",
        points: 4,
      },
    ]),
    explanation:
      "Pemahaman anti-radikalisme yang matang membedakan secara jernih antara kritik demokratis yang konstitusional dengan ekstremisme kekerasan/intoleransi yang mengancam Pancasila dan NKRI.",
  },
];
