import { makeTkpOptions, type SeedQuestion } from "./types";

/**
 * Bank Soal 4 (HOTS + Lanjutan) — TKP Bagian 2 (TKP-158 s.d. TKP-180)
 * Adaptasi terhadap Perkembangan TIK Pembaruan 2026 (8),
 * Profesionalisme (8), Anti-Radikalisme (7)
 */
export const TKP_QUESTIONS_BATCH_4_PART_2: SeedQuestion[] = [
  // -------------------- ADAPTASI TIK 2026 (TKP-158 s.d. TKP-165) --------------------
  {
    code: "TKP-158",
    subtest: "TKP",
    topic: "Adaptasi terhadap Perkembangan TIK (Pembaruan 2026)",
    prompt:
      "Instansi Anda berencana mengadopsi asisten AI internal untuk membantu menjawab pertanyaan regulasi dari masyarakat secara otomatis. Sebagai bagian dari tim peninjau kesiapan peluncuran, aspek tata kelola TIK paling penting yang Anda usulkan sebelum sistem dibuka untuk publik adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Langsung meluncurkannya ke publik secepat mungkin agar instansi terlihat paling inovatif, lalu memperbaiki kesalahan jawaban jika ada warga protes.",
        points: 1,
      },
      {
        key: "B",
        text: "Menerapkan basis pengetahuan khusus dari dokumen regulasi resmi terverifikasi (RAG), uji akurasi dan batas halusinasi, transparansi bahwa pengguna berinteraksi dengan AI, serta mekanisme eskalasi cepat ke petugas manusia.",
        points: 5,
      },
      {
        key: "C",
        text: "Menunda penggunaan AI selama lima tahun ke depan hingga teknologi tidak mungkin salah sama sekali.",
        points: 2,
      },
      {
        key: "D",
        text: "Cukup menambahkan tulisan kecil di bagian bawah halaman bahwa instansi tidak bertanggung jawab atas jawaban chatbot.",
        points: 3,
      },
      {
        key: "E",
        text: "Melakukan uji coba internal singkat selama satu hari pada lima pertanyaan umum lalu langsung meluncurkannya.",
        points: 4,
      },
    ]),
    explanation:
      "Tata kelola AI sektor publik 2026 menuntut grounding pada regulasi resmi, pengujian akurasi/mitigasi halusinasi, transparansi ke warga, dan jalur eskalasi ke petugas manusia.",
  },
  {
    code: "TKP-159",
    subtest: "TKP",
    topic: "Adaptasi terhadap Perkembangan TIK (Pembaruan 2026)",
    prompt:
      "Anda mendapati bahwa akun email dinas seorang rekan senior yang sudah pensiun enam bulan lalu ternyata masih aktif dan masih memiliki hak akses baca-tulis ke server dokumen strategis unit kerja. Tindakan keamanan digital yang paling tepat Anda lakukan adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Membiarkannya aktif karena rekan senior tersebut adalah orang baik dan mungkin suatu saat perlu dimintai bantuan.",
        points: 1,
      },
      {
        key: "B",
        text: "Segera melaporkan temuan tersebut ke administrator TI/keamanan informasi agar akses dicabut (offboarding access revocation), sekaligus mengusulkan integrasi pencabutan hak akses otomatis saat pegawai pensiun atau mutasi.",
        points: 5,
      },
      {
        key: "C",
        text: "Mencoba masuk ke akun pensiunan tersebut untuk memeriksa apakah masih ada file penting di dalamnya.",
        points: 2,
      },
      {
        key: "D",
        text: "Menghubungi pensiunan tersebut secara pribadi dan memintanya berjanji tidak membuka server lagi.",
        points: 3,
      },
      {
        key: "E",
        text: "Melaporkan agar akun tersebut dinonaktifkan saat itu saja tanpa membenahi prosedur pencabutan akses kepegawaian.",
        points: 4,
      },
    ]),
    explanation:
      "Manajemen identitas dan akses (IAM) mewajibkan pencabutan hak akses segera saat pegawai pensiun/mutasi (zero-trust) guna mencegah akun yatim (orphan accounts) dieksploitasi peretas.",
  },
  {
    code: "TKP-160",
    subtest: "TKP",
    topic: "Adaptasi terhadap Perkembangan TIK (Pembaruan 2026)",
    prompt:
      "Saat Anda sedang mengolah data besar lintas kabupaten, rekan kerja menawarkan untuk memasang perangkat lunak bajakan (cracked software) di komputer kantor agar pekerjaan olah data lebih cepat karena lisensi resmi perangkat lunak tersebut belum dianggarkan. Sikap adaptif dan patuh keamanan TIK Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Memasangnya sementara lalu menghapusnya setelah laporan selesai agar tidak ketahuan.",
        points: 1,
      },
      {
        key: "B",
        text: "Menolak pemasangan perangkat lunak bajakan karena melanggar hukum hak cipta dan berisiko tinggi menyisipkan malware/backdoor ke jaringan kantor, lalu memanfaatkan alternatif open-source resmi yang aman atau mengusulkan pengadaan lisensi resmi.",
        points: 5,
      },
      {
        key: "C",
        text: "Memasang perangkat lunak bajakan di laptop pribadi saya saja lalu memindahkan data kantor ke sana.",
        points: 2,
      },
      {
        key: "D",
        text: "Menolak pemasangan perangkat lunak bajakan lalu mengerjakan semuanya secara manual pelan-pelan tanpa mencari alternatif perangkat legal.",
        points: 4,
      },
      {
        key: "E",
        text: "Menunggu persetujuan lisan dari sesama rekan kerja sebelum memasang perangkat lunak bajakan tersebut.",
        points: 3,
      },
    ]),
    explanation:
      "Perangkat lunak bajakan merupakan salah satu pintu masuk utama ransomware dan pelanggaran HKI di instansi pemerintah. Memanfaatkan perangkat open-source terverifikasi (seperti Python/R/LibreOffice/QGIS) atau pengadaan lisensi sah adalah sikap TIK cerdas dan berintegritas.",
  },
  {
    code: "TKP-161",
    subtest: "TKP",
    topic: "Adaptasi terhadap Perkembangan TIK (Pembaruan 2026)",
    prompt:
      "Pemerintah menerapkan sistem pencadangan (backup) terpadu dan simulasi pemulihan bencana digital (disaster recovery drill) setiap enam bulan. Namun sebagian staf menganggap simulasi tersebut hanya membuang waktu kerja rutin karena selama ini server belum pernah mengalami gangguan besar. Sikap Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Ikut menghindari simulasi agar bisa lebih fokus menyelesaikan pekerjaan administrasi harian.",
        points: 1,
      },
      {
        key: "B",
        text: "Berpartisipasi aktif dalam simulasi pemulihan, menguji keutuhan data cadangan unit saya, mencatat celah waktu pemulihan (RTO/RPO), serta mengajak rekan memahami bahwa kesiapsiagaan mencegah kelumpuhan layanan saat insiden nyata terjadi.",
        points: 5,
      },
      {
        key: "C",
        text: "Cukup menandatangani daftar hadir simulasi lalu kembali ke meja kerja.",
        points: 2,
      },
      {
        key: "D",
        text: "Mengikuti simulasi sekadarnya sebagai pemenuhan instruksi pimpinan tanpa mengevaluasi kesiapan data unit.",
        points: 3,
      },
      {
        key: "E",
        text: "Mengikuti simulasi dengan serius untuk tugas saya sendiri tanpa membantu rekan memahami urgensinya.",
        points: 4,
      },
    ]),
    explanation:
      "Ketahanan digital (cyber resilience) hanya teruji lewat simulasi pemulihan berkala. Data cadangan yang tidak pernah diuji pemulihannya berisiko gagal saat bencana siber/teknis benar-benar terjadi.",
  },
  {
    code: "TKP-162",
    subtest: "TKP",
    topic: "Adaptasi terhadap Perkembangan TIK (Pembaruan 2026)",
    prompt:
      "Tim Anda diminta membuat dasbor pemantauan publik mengenai progres proyek infrastruktur daerah secara real-time. Ketika merancang dasbor tersebut, Anda melihat banyak istilah teknis pengadaan yang sulit dipahami warga awam. Langkah adaptasi TIK berorientasi publik terbaik adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Menampilkan tabel kode rekening anggaran mentah apa adanya karena standar akuntansi pemerintah memang demikian.",
        points: 2,
      },
      {
        key: "B",
        text: "Menyajikan visualisasi peta dan progres fisik-keuangan dengan bahasa sederhana, keterangan indikator yang mudah dicerna warga, tampilan responsif di ponsel, serta tetap menyediakan opsi unduh data rinci bagi peneliti/auditor.",
        points: 5,
      },
      {
        key: "C",
        text: "Hanya menampilkan foto proyek yang sudah selesai 100 persen agar masyarakat tidak bingung melihat progres berjalan.",
        points: 1,
      },
      {
        key: "D",
        text: "Membuat dasbor yang tampilannya bagus di layar komputer kantor saja tanpa mengujinya di layar ponsel.",
        points: 3,
      },
      {
        key: "E",
        text: "Menyederhanakan tampilan grafik untuk warga awam tanpa menyediakan akses data rinci bagi pemerhati publik.",
        points: 4,
      },
    ]),
    explanation:
      "Desain produk digital publik unggul (human-centered design) memadukan keterpahaman visual di ponsel bagi warga awam dengan keterbukaan data rinci untuk akuntabilitas publik.",
  },
  {
    code: "TKP-163",
    subtest: "TKP",
    topic: "Adaptasi terhadap Perkembangan TIK (Pembaruan 2026)",
    prompt:
      "Anda menerima pesan WhatsApp dari nomor tak dikenal yang mengaku sebagai pihak ekspedisi mengirimkan paket dinas dan melampirkan file berformat '.APK' bertuliskan 'Resi_Pengiriman_Resmi.apk' untuk segera dibuka. Sikap waspada keamanan digital Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Langsung menginstal file tersebut di ponsel untuk mengecek siapa pengirim paketnya.",
        points: 1,
      },
      {
        key: "B",
        text: "Tidak mengunduh maupun membuka file APK tersebut, memblokir dan melaporkan nomor penipu, mengecek paket hanya melalui situs/aplikasi resmi ekspedisi, serta membagikan peringatan singkat modus social engineering APK di grup kantor.",
        points: 5,
      },
      {
        key: "C",
        text: "Meneruskan file APK tersebut ke rekan tim IT lewat WhatsApp sambil bertanya apakah aman dibuka.",
        points: 2,
      },
      {
        key: "D",
        text: "Langsung menghapus pesan dan memblokir nomornya tanpa mengingatkan rekan kerja lain.",
        points: 4,
      },
      {
        key: "E",
        text: "Membalas pesan tersebut dengan menanyakan isi paket dan alamat kantor saya.",
        points: 3,
      },
    ]),
    explanation:
      "File '.APK' dari sumber tidak dikenal adalah modus malware pencuri OTP/perbankan (smishing). Tidak mengunduh, tidak meneruskan file berbahaya, memblokir, dan mengedukasi rekan kantor mencegah korban di lingkungan instansi.",
  },
  {
    code: "TKP-164",
    subtest: "TKP",
    topic: "Adaptasi terhadap Perkembangan TIK (Pembaruan 2026)",
    prompt:
      "Dalam rapat evaluasi kinerja berbasis data, Anda menemukan bahwa sistem analitik baru menunjukkan penurunan angka transaksi di salah satu loket kecamatan. Sebagian peserta rapat langsung menyimpulkan petugas kecamatan tersebut malas bekerja. Sikap literasi data kritis Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Langsung menyetujui kesimpulan tersebut dan mengusulkan pemotongan tunjangan petugas kecamatan.",
        points: 1,
      },
      {
        key: "B",
        text: "Mengajak tim memverifikasi konteks data terlebih dahulu—seperti apakah ada gangguan sinkronisasi jaringan, peralihan warga ke kanal daring mandiri, atau faktor musiman—sebelum menarik kesimpulan kinerja SDM.",
        points: 5,
      },
      {
        key: "C",
        text: "Menyatakan bahwa data dasbor digital tidak dapat dipercaya sama sekali.",
        points: 2,
      },
      {
        key: "D",
        text: "Diam saja karena saya tidak bertugas di kecamatan tersebut.",
        points: 3,
      },
      {
        key: "E",
        text: "Menyarankan agar menunggu laporan bulan depan sebelum mengambil keputusan apa pun.",
        points: 4,
      },
    ]),
    explanation:
      "Literasi data tingkat lanjut membedakan angka mentah dari kesimpulan terburu-buru: penurunan transaksi loket fisik justru bisa berarti keberhasilan adopsi layanan daring atau gangguan teknis sinkronisasi data.",
  },
  {
    code: "TKP-165",
    subtest: "TKP",
    topic: "Adaptasi terhadap Perkembangan TIK (Pembaruan 2026)",
    prompt:
      "Instansi Anda memperkenalkan asisten rapat berbasis AI yang dapat merekam audio dan membuat transkrip notulen otomatis. Dalam rapat yang membahas strategi hukum sensitif dan data pribadi warga, praktik penggunaan alat transkripsi AI yang paling bijak adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Tetap menyalakan bot perekam AI milik pihak ketiga secara diam-diam agar tidak perlu mencatat manual.",
        points: 1,
      },
      {
        key: "B",
        text: "Memastikan klasifikasi kerahasiaan rapat terlebih dahulu; untuk rapat sensitif gunakan pencatatan manual atau sistem internal terenkripsi resmi yang disetujui instansi serta meminta persetujuan seluruh peserta rapat sebelum merekam.",
        points: 5,
      },
      {
        key: "C",
        text: "Menolak seluruh penggunaan alat transkripsi AI bahkan untuk rapat sosialisasi umum yang bersifat terbuka.",
        points: 2,
      },
      {
        key: "D",
        text: "Menyalakan perekam AI publik di rapat sensitif dengan syarat file transkripnya disimpan di komputer saya saja.",
        points: 3,
      },
      {
        key: "E",
        text: "Meminta izin peserta sebelum menyalakan perekam AI publik tanpa memeriksa kebijakan keamanan informasi instansi.",
        points: 4,
      },
    ]),
    explanation:
      "Adaptasi TIK yang bijak bersifat kontekstual sesuai klasifikasi keamanan informasi: memanfaatkan efisiensi AI untuk rapat publik/non-rahasia, namun menerapkan kontrol ketat untuk rapat strategis/data pribadi.",
  },

  // -------------------- PROFESIONALISME (TKP-166 s.d. TKP-173) --------------------
  {
    code: "TKP-166",
    subtest: "TKP",
    topic: "Profesionalisme",
    prompt:
      "Anda ditugaskan menyelesaikan naskah kajian teknis untuk rapat pimpinan besok pagi, namun di sore hari ditemukan fakta bahwa dua regulasi baru yang relevan baru saja terbit hari ini dan memengaruhi sebagian rekomendasi Anda. Waktu tersisa sangat terbatas. Sikap profesional Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Tetap menyerahkan kajian versi lama dengan asumsi pimpinan belum membaca regulasi baru tersebut.",
        points: 1,
      },
      {
        key: "B",
        text: "Segera menelaah pasal kunci regulasi terbaru tersebut, memutakhirkan rekomendasi utama secara cermat tepat waktu, dan memberi catatan transparan atas bagian teknis lanjutan yang perlu pendalaman pascarapat.",
        points: 5,
      },
      {
        key: "C",
        text: "Meminta pembatalan rapat pimpinan besok pagi secara mendadak agar saya punya waktu dua minggu.",
        points: 2,
      },
      {
        key: "D",
        text: "Menempelkan salinan PDF regulasi baru di halaman lampiran tanpa menyesuaikan isi rekomendasi saya.",
        points: 3,
      },
      {
        key: "E",
        text: "Menambahkan satu paragraf peringatan singkat di awal dokumen bahwa kajian dibuat sebelum regulasi baru terbit tanpa memperbarui rekomendasinya.",
        points: 4,
      },
    ]),
    explanation:
      "Profesionalisme tingkat tinggi ditunjukkan lewat respons cepat menjaga relevansi dan akurasi keputusan pimpinan terhadap pembaruan regulasi di bawah keterbatasan waktu.",
  },
  {
    code: "TKP-167",
    subtest: "TKP",
    topic: "Profesionalisme",
    prompt:
      "Anda memimpin proyek dengan jadwal ketat. Salah satu bawahan Anda menyampaikan bahwa ia baru saja melakukan kesalahan penghitungan data yang berpotensi menggeser jadwal pelaporan dua hari. Ia tampak sangat takut dimarahi. Respons kepemimpinan profesional Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Memarahinya keras di depan seluruh anggota tim agar menjadi pelajaran bagi yang lain.",
        points: 1,
      },
      {
        key: "B",
        text: "Mengapresiasi keberaniannya melapor lebih awal, tetap tenang menganalisis dampak kesalahan bersama, menyusun langkah koreksi cepat serta komunikasi penyesuaian kepada pemangku kepentingan, lalu memperbaiki mekanisme pengecekan ganda (four-eyes principle).",
        points: 5,
      },
      {
        key: "C",
        text: "Menyuruhnya menutupi kesalahan itu dengan menyamakan angka secara paksa agar jadwal tidak mundur.",
        points: 2,
      },
      {
        key: "D",
        text: "Mengambil alih seluruh tugasnya dan tidak lagi melibatkannya pada proyek strategis berikutnya.",
        points: 3,
      },
      {
        key: "E",
        text: "Menenangkannya dan memintanya segera menghitung ulang sendiri secepat mungkin tanpa mengubah prosedur verifikasi tim.",
        points: 4,
      },
    ]),
    explanation:
      "Kepemimpinan profesional membangun budaya jujur melapor dini (no-blame problem solving), fokus pada pemulihan akurasi, dan memperkuat sistem kendali mutu agar kesalahan serupa tidak terulang.",
  },
  {
    code: "TKP-168",
    subtest: "TKP",
    topic: "Profesionalisme",
    prompt:
      "Dalam proses seleksi beasiswa tugas belajar internal, Anda gagal lolos pada percobaan pertama meskipun merasa sudah mempersiapkan diri dengan sangat baik, sementara rekan kerja yang masa kerjanya lebih singkat dinyatakan lolos. Sikap profesional Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Menyebarkan isu di kantor bahwa panitia seleksi tidak objektif dan bermain belakang.",
        points: 1,
      },
      {
        key: "B",
        text: "Memberikan selamat dengan tulus kepada rekan yang lolos, mengevaluasi secara objektif aspek penilaian yang masih lemah dari hasil saya, dan menyusun rencana peningkatan kompetensi untuk persiapan periode berikutnya sembari tetap bekerja optimal.",
        points: 5,
      },
      {
        key: "C",
        text: "Menurunkan intensitas kerja harian karena merasa pengabdian saya kurang dihargai instansi.",
        points: 2,
      },
      {
        key: "D",
        text: "Memutuskan tidak akan pernah mendaftar pengembangan kompetensi lagi di masa depan.",
        points: 3,
      },
      {
        key: "E",
        text: "Tetap bekerja seperti biasa dan menerima hasil seleksi tanpa pernah mengevaluasi bagian mana yang perlu diperbaiki.",
        points: 4,
      },
    ]),
    explanation:
      "Resiliensi profesional mengubah kegagalan menjadi bahan refleksi objektif untuk bertumbuh tanpa mengorbankan sportivitas maupun mutu pengabdian harian.",
  },
  {
    code: "TKP-169",
    subtest: "TKP",
    topic: "Profesionalisme",
    prompt:
      "Seorang pemangku kepentingan eksternal yang memiliki pengaruh besar menghubungi Anda di luar jalur resmi untuk meminta hasil evaluasi teknis diubah agar usulan proyek daerahnya mendapat prioritas utama, sembari menyiratkan dapat membantu promosi karier Anda. Sikap Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Menaikkan sedikit nilainya secara halus agar ia senang sekaligus peluang karier saya terbuka.",
        points: 1,
      },
      {
        key: "B",
        text: "Menolak secara tegas namun tetap santun dengan menjelaskan bahwa evaluasi berpedoman penuh pada kriteria teknis objektif yang transparan, serta melaporkan upaya intervensi tersebut kepada atasan/unit pengawasan sesuai prosedur.",
        points: 5,
      },
      {
        key: "C",
        text: "Menghindar dan mengalihkan seluruh tanggung jawab evaluasi kepada rekan kerja junior.",
        points: 2,
      },
      {
        key: "D",
        text: "Menjanjikan akan mempertimbangkan permintaannya terlebih dahulu agar pembicaraan cepat berakhir.",
        points: 3,
      },
      {
        key: "E",
        text: "Menolak secara sopan dan tetap menilai objektif tanpa mendokumentasikan atau melaporkan upaya intervensi tersebut.",
        points: 4,
      },
    ]),
    explanation:
      "Independensi ASN diuji saat berhadapan dengan iming-iming jabatan dan tekanan kekuasaan. Penolakan tegas-santun yang diikuti pelaporan resmi melindungi integritas diri dan institusi.",
  },
  {
    code: "TKP-170",
    subtest: "TKP",
    topic: "Profesionalisme",
    prompt:
      "Anda diminta menjadi narasumber sosialisasi peraturan baru di hadapan 100 peserta lintas daerah. Di sesi tanya jawab, seorang peserta mengajukan pertanyaan teknis yang sangat spesifik tentang pengecualian kasus yang jujur belum Anda ketahui jawaban pastinya. Sikap profesional Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Mengarang jawaban yang terdengar meyakinkan agar kewibawaan saya sebagai narasumber tetap terjaga.",
        points: 1,
      },
      {
        key: "B",
        text: "Mengakui secara jujur dan tenang bahwa detail pengecualian tersebut perlu diverifikasi terhadap ketentuan teknis resminya, mencatat pertanyaan dan kontak peserta, lalu mengirimkan jawaban resmi terverifikasi kepada seluruh peserta setelah acara.",
        points: 5,
      },
      {
        key: "C",
        text: "Menyatakan bahwa pertanyaan tersebut tidak relevan dengan materi hari ini agar tidak perlu menjawab.",
        points: 2,
      },
      {
        key: "D",
        text: "Menyarankan peserta membaca sendiri peraturan lengkapnya di internet.",
        points: 3,
      },
      {
        key: "E",
        text: "Mengakui belum mengetahui jawaban pastinya saat itu tanpa menindaklanjutinya setelah acara selesai.",
        points: 4,
      },
    ]),
    explanation:
      "Kejujuran intelektual dan tindak lanjut terverifikasi jauh lebih menjaga kredibilitas aparatur negara daripada memberikan informasi keliru yang dapat menyesatkan pelaksanaan regulasi.",
  },
  {
    code: "TKP-171",
    subtest: "TKP",
    topic: "Profesionalisme",
    prompt:
      "Instansi Anda menerapkan kebijakan efisiensi anggaran perjalanan dinas dan operasional rapat sebesar 30% tahun ini tanpa menurunkan target kinerja layanan. Sebagai penanggung jawab kegiatan, langkah manajemen profesional terbaik Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Memotong kualitas substansi dan jumlah penerima manfaat program sebesar 30% juga.",
        points: 2,
      },
      {
        key: "B",
        text: "Meninjau ulang seluruh pos biaya, mengalihkan rapat koordinasi rutin ke format daring/hibrida, mengutamakan perjalanan dinas hanya untuk verifikasi lapangan kritis, dan merampingkan belanja seremonial sehingga target dampak layanan tetap tercapai 100%.",
        points: 5,
      },
      {
        key: "C",
        text: "Mengeluhkan kebijakan efisiensi sebagai alasan resmi jika target kinerja tahunan tidak tercapai.",
        points: 1,
      },
      {
        key: "D",
        text: "Tetap menjalankan seluruh perjalanan dinas seperti biasa di semester pertama meski anggaran habis sebelum akhir tahun.",
        points: 3,
      },
      {
        key: "E",
        text: "Mengurangi frekuensi rapat koordinasi secara merata tanpa memetakan mana kegiatan prioritas tinggi dan rendah.",
        points: 4,
      },
    ]),
    explanation:
      "Efisiensi belanja publik (value for money) dilakukan dengan memangkas biaya non-esensial/seremonial sambil melindungi penuh kualitas output dan dampak bagi masyarakat.",
  },
  {
    code: "TKP-172",
    subtest: "TKP",
    topic: "Profesionalisme",
    prompt:
      "Anda mendapatkan evaluasi kinerja akhir tahun yang sangat baik dari atasan dan menerima penghargaan pegawai teladan. Namun secara pribadi Anda merasa masih ada dua keterampilan analitis baru yang berkembang pesat di bidang Anda dan belum Anda kuasai. Sikap profesional Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Merasa sudah cukup puas karena penilaian atasan dan penghargaan sudah membuktikan kompetensi saya unggul.",
        points: 2,
      },
      {
        key: "B",
        text: "Menjadikan penghargaan sebagai motivasi untuk tetap rendah hati, menyusun rencana belajar mandiri maupun pelatihan terarah atas dua keterampilan baru tersebut, lalu menerapkannya dan berbagi ilmu dengan tim.",
        points: 5,
      },
      {
        key: "C",
        text: "Menolak tugas baru yang menuntut keterampilan tersebut agar rekor penilaian sempurna saya tidak terganggu.",
        points: 1,
      },
      {
        key: "D",
        text: "Baru akan mempelajarinya nanti apabila sudah menjadi syarat wajib kenaikan jabatan.",
        points: 3,
      },
      {
        key: "E",
        text: "Mempelajari keterampilan baru tersebut diam-diam untuk kepentingan pengembangan karier pribadi saja.",
        points: 4,
      },
    ]),
    explanation:
      "Profesionalisme unggul terbebas dari zona nyaman: terus mengasah relevansi kompetensi masa depan dan menularkannya bagi kemajuan kapasitas tim.",
  },
  {
    code: "TKP-173",
    subtest: "TKP",
    topic: "Profesionalisme",
    prompt:
      "Saat memeriksa dokumen perjanjian kerja sama yang akan segera ditandatangani pimpinan dalam satu jam, Anda menemukan satu klausul kecil yang berpotensi menimbulkan beban biaya tak terduga bagi negara apabila terjadi sengketa di kemudian hari. Rekan Anda menyarankan tidak usah diubah agar acara penandatanganan seremonial tidak tertunda. Sikap Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Membiarkannya agar acara seremonial berjalan sesuai susunan acara yang sudah siap.",
        points: 1,
      },
      {
        key: "B",
        text: "Segera melaporkan risiko klausul tersebut secara ringkas dan jelas kepada pimpinan beserta rumusan perbaikan redaksi bersama bagian hukum sebelum ditandatangani, demi melindungi kepentingan hukum dan keuangan negara.",
        points: 5,
      },
      {
        key: "C",
        text: "Menandatangani dulu sekarang lalu berharap tidak pernah terjadi sengketa di masa depan.",
        points: 2,
      },
      {
        key: "D",
        text: "Mencatat keberatan saya di buku catatan pribadi saja sebagai bukti bahwa saya sudah teliti.",
        points: 3,
      },
      {
        key: "E",
        text: "Melaporkan adanya potensi risiko kepada pimpinan tanpa menyiapkan opsi usulan perbaikan klausul.",
        points: 4,
      },
    ]),
    explanation:
      "Ketelitian dan keberanian menjaga kepentingan hukum/keuangan negara jauh lebih utama daripada kelancaran acara seremonial, apalagi disertai solusi rumusan perbaikan yang siap diputuskan.",
  },

  // -------------------- ANTI-RADIKALISME (TKP-174 s.d. TKP-180) --------------------
  {
    code: "TKP-174",
    subtest: "TKP",
    topic: "Anti-Radikalisme",
    prompt:
      "Di sebuah forum diskusi daring generasi muda yang Anda ikuti, beberapa peserta terpengaruh potongan konten manipulatif yang mengaitkan ketidakadilan ekonomi secara langsung dengan doktrin bahwa sistem negara Pancasila adalah sumber segala kerusakan dan harus diganti sistem ideologi eksklusif tertentu. Sikap edukatif paling efektif yang Anda lakukan adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Mencaci maki mereka sebagai pengkhianat bangsa lalu langsung memblokir seluruh peserta diskusi.",
        points: 1,
      },
      {
        key: "B",
        text: "Menyajikan sudut pandang jernih dan berbasis fakta bahwa perbaikan ketimpangan ekonomi justru merupakan amanat sila kelima Pancasila yang dapat diperjuangkan secara demokratis dan konstitusional, bukan dengan membongkar konsensus kebangsaan yang menjaga keberagaman Indonesia.",
        points: 5,
      },
      {
        key: "C",
        text: "Membiarkan narasi tersebut berkembang karena beranggapan anak muda hanya sedang mencari jati diri.",
        points: 2,
      },
      {
        key: "D",
        text: "Menyuruh mereka membaca ulang buku pelajaran PPKn tanpa menanggapi akar kegelisahan ekonominya.",
        points: 3,
      },
      {
        key: "E",
        text: "Mengingatkan secara singkat bahwa Pancasila sudah final tanpa mengaitkannya dengan solusi persoalan ekonomi yang mereka gelisahkan.",
        points: 4,
      },
    ]),
    explanation:
      "Kontra-narasi anti-radikalisme yang paling efektif menyentuh akar kegelisahan (keadilan ekonomi) lalu menunjukkan bahwa solusi konstitusional berada di dalam pengamalan Pancasila itu sendiri, bukan dengan menghakimi secara kasar.",
  },
  {
    code: "TKP-175",
    subtest: "TKP",
    topic: "Anti-Radikalisme",
    prompt:
      "Sebagai pengurus kegiatan keagamaan/kerohanian resmi di kantor, Anda melihat seorang penceramah tamu yang diundang panitia mulai menyelipkan sindiran politik praktis dan narasi merendahkan kelompok agama lain serta mempertanyakan kesetiaan pada NKRI di tengah ceramahnya. Tindakan cepat dan bijak Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Membiarkannya berbicara hingga selesai karena tidak enak memotong pembicaraan tamu.",
        points: 1,
      },
      {
        key: "B",
        text: "Memberikan isyarat tertib/pengingat moderator untuk mengembalikan materi ke tema moderasi dan etika kerja, menyampaikan klarifikasi penutup yang menyejukkan tentang nilai persatuan ASN, serta mengevaluasi standar kurasi penceramah panitia ke depannya.",
        points: 5,
      },
      {
        key: "C",
        text: "Langsung mencabut mikrofon secara kasar di depan seluruh pegawai sehingga menimbulkan keributan besar.",
        points: 2,
      },
      {
        key: "D",
        text: "Keluar dari ruangan diam-diam tanpa mengambil langkah pengendalian forum maupun evaluasi panitia.",
        points: 3,
      },
      {
        key: "E",
        text: "Tidak lagi mengundangnya di kesempatan mendatang tetapi membiarkan ceramahnya berlangsung tanpa pelurusan apa pun saat acara.",
        points: 4,
      },
    ]),
    explanation:
      "Pengelolaan forum kerohanian di instansi pemerintah harus menjaga ruang tetap sejuk, moderat, dan netral. Pengendalian moderator secara elegan, klarifikasi penutup, dan perbaikan standar kurasi mencegah infiltrasi intoleransi.",
  },
  {
    code: "TKP-176",
    subtest: "TKP",
    topic: "Anti-Radikalisme",
    prompt:
      "Di media sosial muncul tren boikot dan perundungan digital terhadap seorang pelaku UMKM lokal hanya karena ia memiliki latar belakang keyakinan berbeda dengan mayoritas warga setempat, padahal produknya halal, higienis, dan mematuhi seluruh izin usaha. Sikap warga negara dan ASN yang berkesadaran anti-radikalisme adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Ikut menyebarkan seruan boikot tersebut demi solidaritas kelompok.",
        points: 1,
      },
      {
        key: "B",
        text: "Menolak narasi diskriminasi berbasis SARA, melaporkan konten hasutan/perundungan ke platform resmi, dan mendukung iklim usaha yang adil serta inklusif bagi seluruh warga negara yang taat hukum.",
        points: 5,
      },
      {
        key: "C",
        text: "Menganggap itu urusan persaingan bisnis biasa yang tidak perlu dipedulikan.",
        points: 2,
      },
      {
        key: "D",
        text: "Berdebat kasar dengan akun-akun provokator di kolom komentar hingga larut malam.",
        points: 3,
      },
      {
        key: "E",
        text: "Tidak ikut memboikot namun tidak melakukan upaya apa pun untuk melaporkan konten hasutan kebencian tersebut.",
        points: 4,
      },
    ]),
    explanation:
      "Intoleransi ekonomi berbasis SARA menggerogoti persatuan bangsa dan keadilan berusaha. Menolak tegas, memutus hasutan lewat pelaporan resmi, dan membela kesetaraan warga taat hukum adalah sikap anti-radikalisme nyata.",
  },
  {
    code: "TKP-177",
    subtest: "TKP",
    topic: "Anti-Radikalisme",
    prompt:
      "Anda mendapati sebuah tautan grup percakapan tertutup di aplikasi pesan yang mengajak para peserta seleksi CPNS membeli 'modul wawasan kebangsaan versi khusus' yang ternyata menyisipkan paham anti-demokrasi dan meremehkan konstitusi RI. Langkah paling tepat Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Ikut bergabung dan menyebarkan modul tersebut ke teman lain sebagai bahan bacaan pembanding.",
        points: 1,
      },
      {
        key: "B",
        text: "Tidak ikut menyebarkan, mendokumentasikan bukti konten bermuatan paham anti-Pancasila tersebut, melaporkannya ke kanal pengaduan konten resmi pemerintah/platform, dan mengingatkan rekan sesama pelamar agar merujuk sumber belajar kredibel.",
        points: 5,
      },
      {
        key: "C",
        text: "Mengabaikannya karena merasa saya sendiri tidak akan terpengaruh paham tersebut.",
        points: 3,
      },
      {
        key: "D",
        text: "Membagikan tangkapan layar isi modulnya secara utuh di media sosial terbuka tanpa sensor agar ramai dibahas.",
        points: 2,
      },
      {
        key: "E",
        text: "Melaporkan grup tersebut ke fitur report aplikasi tanpa mengingatkan rekan-rekan yang sempat menerima tautannya.",
        points: 4,
      },
    ]),
    explanation:
      "Propaganda ekstrem kerap menyasar ruang belajar generasi muda. Melaporkan lewat kanal resmi, mencegah amplifikasi konten ekstrem, dan mengarahkan rekan ke sumber resmi memutus rantai penyebaran.",
  },
  {
    code: "TKP-178",
    subtest: "TKP",
    topic: "Anti-Radikalisme",
    prompt:
      "Seorang rekan kerja mengkritik keras kebijakan instansi secara konstruktif berbasis data dalam rapat internal resmi. Namun rekan lain menuduhnya 'terpapar radikalisme' hanya karena ia sering berbeda pendapat dengan pimpinan. Sikap adil dan berwawasan anti-radikalisme yang tepat Anda sampaikan adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Ikut mencurigainya karena pegawai yang setia tidak seharusnya pernah berbeda pendapat dengan pimpinan.",
        points: 1,
      },
      {
        key: "B",
        text: "Meluruskan secara objektif bahwa kritik konstruktif berbasis data dalam forum resmi justru menyehatkan perbaikan kinerja organisasi, sehingga pelabelan 'radikal' tidak boleh disalahgunakan untuk membungkam perbedaan pendapat profesional.",
        points: 5,
      },
      {
        key: "C",
        text: "Diam saja agar saya sendiri tidak ikut dituduh membela orang yang berbeda pendapat.",
        points: 2,
      },
      {
        key: "D",
        text: "Menyarankan rekan yang mengkritik agar tidak lagi menyampaikan pendapat dalam rapat demi keamanan kariernya.",
        points: 3,
      },
      {
        key: "E",
        text: "Mengalihkan pembicaraan rapat ke agenda berikutnya tanpa meluruskan salah kaprah pelabelan tersebut.",
        points: 4,
      },
    ]),
    explanation:
      "Pemahaman anti-radikalisme yang dewasa melindungi ruang dialog demokratis dan kritik profesional berbasis data agar tuduhan radikalisme tidak disalahgunakan secara sewenang-wenang.",
  },
  {
    code: "TKP-179",
    subtest: "TKP",
    topic: "Anti-Radikalisme",
    prompt:
      "Di lingkungan tempat tinggal Anda, terdapat sekelompok remaja yang mulai gemar menyebarkan simbol dan meme ekstremis luar negeri yang mengagungkan supremasi ras dan kekerasan sebagai 'candaan gelap' (dark jokes) di media sosial. Sebagai tokoh muda/ASN di lingkungan tersebut, langkah pencegahan dini paling tepat adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Menganggapnya wajar karena hanya candaan remaja di internet yang tidak berbahaya.",
        points: 1,
      },
      {
        key: "B",
        text: "Mengajak dialog santai yang tidak menghakimi bersama orang tua/karang taruna untuk mengedukasi bahaya normalisasi simbol kebencian dan kekerasan digital, serta mengarahkan kreativitas mereka ke kegiatan komunitas positif dan literasi digital.",
        points: 5,
      },
      {
        key: "C",
        text: "Langsung memviralkan identitas dan alamat rumah remaja tersebut di media sosial agar diberi sanksi sosial.",
        points: 2,
      },
      {
        key: "D",
        text: "Memarahi mereka secara keras di depan umum dan melarang mereka memakai ponsel.",
        points: 3,
      },
      {
        key: "E",
        text: "Menasihati salah satu remaja secara singkat tanpa melibatkan orang tua maupun wadah kegiatan positif lingkungan.",
        points: 4,
      },
    ]),
    explanation:
      "Normalisasi ekstremisme sering masuk lewat meme/'dark jokes' pada remaja (radikalisasi digital). Pendekatan edukatif persuasif bersama orang tua dan komunitas mengarahkan mereka keluar dari paparan tanpa merusak masa depan mereka.",
  },
  {
    code: "TKP-180",
    subtest: "TKP",
    topic: "Anti-Radikalisme",
    prompt:
      "Ketika terjadi aksi terorisme di suatu wilayah yang pelakunya kebetulan mengatasnamakan identitas kelompok tertentu, sebagian warganet langsung menggeneralisasi dan menyerang seluruh warga dari kelompok identitas tersebut di media sosial. Sikap kenegarawanan dan anti-radikalisme yang paling tepat Anda tunjukkan adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Ikut mencurigai seluruh warga yang memiliki kesamaan identitas dengan pelaku teror demi kewaspadaan.",
        points: 1,
      },
      {
        key: "B",
        text: "Mengutuk tegas aksi terorisme sebagai kejahatan kemanusiaan tanpa membenarkan alasan apa pun, sekaligus menolak generalisasi/stigma terhadap kelompok masyarakat yang tidak bersalah serta mendukung penuh penegakan hukum yang adil dan persatuan bangsa.",
        points: 5,
      },
      {
        key: "C",
        text: "Menyebarkan foto-foto mengerikan korban di grup percakapan agar semua orang ikut merasakan ketakutan.",
        points: 2,
      },
      {
        key: "D",
        text: "Tidak berkomentar sama sekali meskipun melihat rekan menyebarkan stigma kebencian terhadap kelompok tak bersalah.",
        points: 3,
      },
      {
        key: "E",
        text: "Mengutuk aksi teror tersebut di media sosial tanpa mengingatkan bahaya generalisasi SARA yang sedang ramai.",
        points: 4,
      },
    ]),
    explanation:
      "Salah satu tujuan utama terorisme adalah memecah belah masyarakat lewat rasa takut dan saling curiga. Mengutuk keras terorisme, menolak penyebaran konten teror, serta menolak stigma terhadap warga tak bersalah menggagalkan agenda pemecah belah tersebut.",
  },
];
