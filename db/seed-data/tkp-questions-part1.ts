import { makeTkpOptions, type SeedQuestion } from "./types";

/**
 * TKP Bagian 1 (TKP-001 s.d. TKP-023):
 * 5 soal baseline + Pelayanan Publik + Jejaring Kerja + Sosial Budaya
 */
export const TKP_QUESTIONS_PART_1: SeedQuestion[] = [
  // -------------------- 5 SOAL BASELINE (TKP-001 s.d. TKP-005) --------------------
  {
    code: "TKP-001",
    subtest: "TKP",
    topic: "Pelayanan Publik",
    prompt:
      "Anda bertugas di loket pelayanan kependudukan yang sedang sangat ramai. Tiba-tiba seorang lansia datang dengan kondisi kelelahan dan tampak kebingungan karena belum mengambil nomor antrean digital melalui mesin anjungan. Sementara itu, antrean di depan Anda masih panjang. Sikap Anda yang paling tepat adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Meminta lansia tersebut kembali ke mesin anjungan dan meminta bantuan satpam karena saya harus fokus melayani antrean.",
        points: 3,
      },
      {
        key: "B",
        text: "Langsung melayani lansia tersebut saat itu juga dengan memotong antrean warga lain yang sudah menunggu lama.",
        points: 2,
      },
      {
        key: "C",
        text: "Menyapa dengan ramah, mempersilakan beliau duduk di kursi prioritas, lalu berkoordinasi dengan petugas pendamping untuk membantu registrasi jalur prioritas sesuai SOP.",
        points: 5,
      },
      {
        key: "D",
        text: "Menjelaskan prosedur pengambilan antrean digital dari balik loket agar beliau dapat mencobanya sendiri.",
        points: 4,
      },
      {
        key: "E",
        text: "Membiarkannya terlebih dahulu sampai antrean reguler sedikit berkurang agar tidak menimbulkan kegaduhan.",
        points: 1,
      },
    ]),
    explanation:
      "Pelayanan publik yang prima mengutamakan empati terhadap kelompok rentan (lansia) tanpa melanggar prosedur/SOP yang berlaku. Sikap menyapa ramah, mempersilakan duduk di kursi prioritas, lalu berkoordinasi dengan petugas pendamping (poin 5) menunjukkan inisiatif sigap dan tetap tertib koordinasi.",
  },
  {
    code: "TKP-002",
    subtest: "TKP",
    topic: "Jejaring Kerja",
    prompt:
      "Anda ditunjuk mewakili instansi dalam tim gugus tugas lintas kementerian untuk menyusun kebijakan bersama. Pada rapat perdana, terjadi perbedaan cara pandang yang cukup tajam antara tim Anda dan perwakilan instansi lain mengenai pembagian peran kerja. Sikap Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Mempertahankan usulan instansi saya secara tegas agar beban kerja tim kami tidak bertambah.",
        points: 2,
      },
      {
        key: "B",
        text: "Mendengarkan argumen mereka secara terbuka, memetakan tujuan bersama, dan mengusulkan pembagian peran berbasis keahlian masing-masing instansi.",
        points: 5,
      },
      {
        key: "C",
        text: "Mengikuti saja seluruh usulan instansi lain agar rapat segera selesai dan tidak terjadi konflik.",
        points: 3,
      },
      {
        key: "D",
        text: "Mengusulkan penundaan rapat agar masing-masing instansi dapat melobi pimpinan terlebih dahulu.",
        points: 1,
      },
      {
        key: "E",
        text: "Mencatat perbedaan pendapat tersebut dan menyerahkan keputusan pembagian tugas kepada ketua rapat.",
        points: 4,
      },
    ]),
    explanation:
      "Jejaring kerja menuntut kemampuan kolaborasi, komunikasi terbuka, dan orientasi pada tujuan bersama lintas unit/instansi. Mendengarkan argumen secara terbuka lalu mengusulkan pembagian peran berbasis keahlian masing-masing instansi (poin 5) mencerminkan kolaborasi konstruktif.",
  },
  {
    code: "TKP-003",
    subtest: "TKP",
    topic: "Sosial Budaya",
    prompt:
      "Anda baru saja dimutasi ke unit kerja di daerah yang memiliki adat istiadat dan bahasa daerah yang sangat berbeda dengan latar belakang Anda. Beberapa rekan kerja sering berkomunikasi menggunakan bahasa daerah saat istirahat sehingga Anda sesekali merasa kurang terlibat. Langkah yang akan Anda ambil adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Menjaga jarak saat jam istirahat dan hanya berinteraksi seperlunya untuk urusan pekerjaan.",
        points: 1,
      },
      {
        key: "B",
        text: "Meminta rekan kerja agar selalu menggunakan Bahasa Indonesia bahkan saat jam istirahat.",
        points: 2,
      },
      {
        key: "C",
        text: "Berinisiatif mempelajari kosakata dasar bahasa daerah dan adat setempat sambil tetap menjalin komunikasi hangat dengan mereka.",
        points: 5,
      },
      {
        key: "D",
        text: "Tetap bersikap ramah dan tersenyum meski tidak memahami pembicaraan mereka.",
        points: 4,
      },
      {
        key: "E",
        text: "Mencari rekan kerja lain yang berasal dari daerah yang sama agar lebih nyaman mengobrol.",
        points: 3,
      },
    ]),
    explanation:
      "Aspek Sosial Budaya mengukur kemampuan adaptasi dan penghormatan terhadap keberagaman. Berinisiatif mempelajari kosakata dasar bahasa daerah dan adat setempat sambil tetap menjalin komunikasi hangat (poin 5) menunjukkan sikap proaktif menghargai kearifan lokal.",
  },
  {
    code: "TKP-004",
    subtest: "TKP",
    topic: "Adaptasi terhadap Perkembangan TIK (Pembaruan 2026)",
    prompt:
      "Instansi Anda baru saja menerapkan sistem persuratan dan analisis data berbasis cloud dan asisten AI guna mempercepat kinerja birokrasi. Namun, beberapa rekan kerja senior merasa kesulitan dan enggan beralih dari cara manual. Sebagai ASN yang melek teknologi, sikap Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Segera mempelajari sistem baru tersebut secara mendalam, menerapkannya dalam tugas harian, dan menawarkan pendampingan sederhana kepada rekan senior.",
        points: 5,
      },
      {
        key: "B",
        text: "Fokus menguasai sistem baru untuk pekerjaan saya sendiri agar target pribadi cepat tercapai.",
        points: 4,
      },
      {
        key: "C",
        text: "Tetap menggunakan cara manual sebagian waktu untuk menghormati rekan senior yang belum terbiasa.",
        points: 2,
      },
      {
        key: "D",
        text: "Menunggu jadwal pelatihan resmi dari bagian SDM sebelum mencoba mengoperasikan sistem baru tersebut.",
        points: 3,
      },
      {
        key: "E",
        text: "Mengeluhkan kepada atasan bahwa rekan senior menghambat proses digitalisasi kantor.",
        points: 1,
      },
    ]),
    explanation:
      "Pembaruan TKP 2026 menekankan Adaptasi terhadap Perkembangan TIK. Segera mempelajari sistem baru, menerapkannya dalam tugas harian, sekaligus menawarkan pendampingan kepada rekan senior (poin 5) menunjukkan kecepatan belajar dan kepedulian mendorong transformasi digital tim.",
  },
  {
    code: "TKP-005",
    subtest: "TKP",
    topic: "Anti-Radikalisme",
    prompt:
      "Di grup percakapan informal rekan sekantor, salah seorang pegawai mengunggah artikel yang merendahkan kelompok keyakinan tertentu dan mengajak anggota grup untuk menolak bekerja sama dengan rekan dari kelompok tersebut. Respons Anda yang paling tepat adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Langsung keluar dari grup tersebut tanpa memberikan tanggapan apa pun.",
        points: 2,
      },
      {
        key: "B",
        text: "Menyampaikan secara santun di grup bahwa narasi tersebut bertentangan dengan nilai persatuan dan etika ASN, serta mengajak menjaga profesionalisme tanpa diskriminasi.",
        points: 5,
      },
      {
        key: "C",
        text: "Mengabaikan pesan tersebut agar tidak memicu perdebatan panjang di dalam grup.",
        points: 3,
      },
      {
        key: "D",
        text: "Menegur rekan tersebut secara pribadi melalui pesan langsung agar tidak mengulanginya lagi.",
        points: 4,
      },
      {
        key: "E",
        text: "Ikut berkomentar keras dengan kata-kata kasar agar rekan tersebut merasa jera.",
        points: 1,
      },
    ]),
    explanation:
      "Aspek Anti-Radikalisme menuntut ketegasan terhadap intoleransi dengan cara yang elegan, edukatif, dan menjaga keutuhan tim. Menyampaikan secara santun di grup bahwa narasi tersebut bertentangan dengan nilai persatuan dan etika ASN (poin 5) meluruskan intoleransi tepat di ruang tempat narasi tersebut muncul.",
  },

  // -------------------- PELAYANAN PUBLIK (TKP-006 s.d. TKP-012) --------------------
  {
    code: "TKP-006",
    subtest: "TKP",
    topic: "Pelayanan Publik",
    prompt:
      "Seorang warga marah dengan nada tinggi di loket pelayanan karena berkas perizinannya ditolak untuk kedua kalinya akibat kekurangan dokumen pendukung. Warga tersebut merasa petugas sebelumnya tidak menjelaskan persyaratan dengan jelas. Sikap Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Menjelaskan bahwa kesalahan berada pada pemohon karena seluruh daftar persyaratan sudah tersedia di situs web.",
        points: 2,
      },
      {
        key: "B",
        text: "Tetap tenang, mendengarkan keluhannya dengan empati, meminta maaf atas ketidaknyamanan informasi, lalu menuliskan daftar dokumen yang masih kurang secara rinci beserta cara mengurusnya.",
        points: 5,
      },
      {
        key: "C",
        text: "Memanggil petugas keamanan agar warga tersebut segera tenang dan tidak mengganggu antrean.",
        points: 1,
      },
      {
        key: "D",
        text: "Meminta warga tersebut mengisi formulir pengaduan tertulis lalu kembali lagi besok pagi.",
        points: 3,
      },
      {
        key: "E",
        text: "Memeriksa ulang berkasnya dan memberi tahu bagian yang masih kurang secara singkat agar antrean tetap jalan.",
        points: 4,
      },
    ]),
    explanation:
      "Pelayanan publik berorientasi solusi menuntut ketenangan menghadapi komplain, empati, dan kejelasan panduan sehingga warga terbantu menyelesaikan kebutuhannya.",
  },
  {
    code: "TKP-007",
    subtest: "TKP",
    topic: "Pelayanan Publik",
    prompt:
      "Lima menit sebelum jam loket tutup, seorang warga dari kecamatan terpencil datang dengan tergesa-gesa untuk mengurus surat keterangan mendesak bagi keperluan pengobatan anaknya keesokan pagi. Sistem masih menyala namun Anda sudah bersiap pulang. Tindakan Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Menolak halus karena jam loket akan tutup lima menit lagi dan menyarankan datang lebih pagi besok.",
        points: 2,
      },
      {
        key: "B",
        text: "Tetap melayani warga tersebut dengan ramah hingga dokumennya selesai diproses sesuai prosedur selama masih dalam batas jam layanan.",
        points: 5,
      },
      {
        key: "C",
        text: "Menerima berkasnya terlebih dahulu dan menjanjikan akan diproses besok siang setelah jam sibuk.",
        points: 3,
      },
      {
        key: "D",
        text: "Melayani dengan cepat sambil mengingatkan bahwa lain kali tidak boleh datang menjelang tutup.",
        points: 4,
      },
      {
        key: "E",
        text: "Mematikan komputer terlebih dahulu lalu mengatakan sistem sedang dalam pemeliharaan.",
        points: 1,
      },
    ]),
    explanation:
      "Warga hadir masih dalam jam operasional resmi dan memiliki urgensi kemanusiaan. Memberikan pelayanan tuntas dengan ramah mencerminkan nilai Berorientasi Pelayanan (BerAKHLAK).",
  },
  {
    code: "TKP-008",
    subtest: "TKP",
    topic: "Pelayanan Publik",
    prompt:
      "Seorang penyandang disabilitas tuli datang ke kantor pelayanan untuk mengurus administrasi, sementara kantor Anda belum memiliki petugas yang fasih bahasa isyarat. Sikap Anda yang paling tepat adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Meminta beliau pulang terlebih dahulu dan kembali membawa anggota keluarga yang dapat menerjemahkan.",
        points: 1,
      },
      {
        key: "B",
        text: "Menyambut dengan gestur ramah, berkomunikasi jelas menggunakan tulisan atau aplikasi teks-ke-suara di layar secara sabar, lalu mengusulkan penyediaan panduan visual ramah disabilitas ke pimpinan.",
        points: 5,
      },
      {
        key: "C",
        text: "Berbicara dengan suara lebih keras dan lambat agar beliau bisa membaca gerak bibir saya.",
        points: 2,
      },
      {
        key: "D",
        text: "Menuliskan langkah-langkah utama di secarik kertas agar beliau dapat memproses sendiri.",
        points: 4,
      },
      {
        key: "E",
        text: "Mencari rekan kerja lain yang mungkin bisa membantu sambil meminta beliau menunggu di ruang tunggu.",
        points: 3,
      },
    ]),
    explanation:
      "Pelayanan publik harus inklusif dan aksesibel bagi penyandang disabilitas. Poin 5 menggabungkan solusi cepat yang menghormati martabat pemohon serta inisiatif perbaikan fasilitas jangka panjang.",
  },
  {
    code: "TKP-009",
    subtest: "TKP",
    topic: "Pelayanan Publik",
    prompt:
      "Server sistem pelayanan online instansi Anda mengalami gangguan teknis mendadak sehingga warga yang sudah datang sesuai jadwal antrean daring tidak dapat langsung dilayani. Sebagai petugas garda terdepan, langkah pertama Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Menunggu tim IT selesai memperbaiki server tanpa memberi pengumuman agar tidak menimbulkan kepanikan.",
        points: 1,
      },
      {
        key: "B",
        text: "Menyampaikan informasi gangguan secara jujur dan sopan, menawarkan opsi pencatatan manual sementara atau penjadwalan prioritas, serta berkala memperbarui estimasi waktu pemulihan.",
        points: 5,
      },
      {
        key: "C",
        text: "Meminta seluruh warga pulang karena gangguan server berada di luar kendali petugas loket.",
        points: 2,
      },
      {
        key: "D",
        text: "Mengumumkan bahwa server sedang bermasalah dan meminta warga menunggu hingga waktu yang belum pasti.",
        points: 3,
      },
      {
        key: "E",
        text: "Mencatat nomor telepon warga untuk dihubungi kembali ketika server sudah normal.",
        points: 4,
      },
    ]),
    explanation:
      "Transparansi komunikasi, empati atas waktu masyarakat, serta penyediaan opsi kontingensi saat gangguan teknis merupakan standar kualitas pelayanan publik modern.",
  },
  {
    code: "TKP-010",
    subtest: "TKP",
    topic: "Pelayanan Publik",
    prompt:
      "Hasil survei kepuasan masyarakat triwulan terakhir menunjukkan skor unit kerja Anda turun pada indikator kejelasan informasi biaya dan waktu penyelesaian layanan. Langkah perbaikan yang paling tepat Anda usulkan adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Menganggap wajar karena masyarakat sering tidak membaca papan pengumuman yang sudah ada.",
        points: 1,
      },
      {
        key: "B",
        text: "Menyusun infografis maklumat pelayanan yang ringkas di loket dan kanal digital, serta menyediakan fitur pelacakan status berkas secara real-time.",
        points: 5,
      },
      {
        key: "C",
        text: "Meminta petugas loket menjelaskan ulang secara lisan hanya jika warga bertanya.",
        points: 3,
      },
      {
        key: "D",
        text: "Mengganti kuesioner survei agar pertanyaannya lebih sederhana.",
        points: 2,
      },
      {
        key: "E",
        text: "Menambah spanduk standar waktu dan tarif di area parkir kantor.",
        points: 4,
      },
    ]),
    explanation:
      "Umpan balik masyarakat harus dijawab dengan perbaikan tiada henti (continuous improvement) yang mempermudah akses informasi secara transparan di kanal luring maupun daring.",
  },
  {
    code: "TKP-011",
    subtest: "TKP",
    topic: "Pelayanan Publik",
    prompt:
      "Seorang kenalan lama menghubungi Anda secara pribadi dan meminta agar permohonan izin usahanya didahulukan dari antrean pemohon lain karena ia terburu-buru mengejar kontrak bisnis. Sikap Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Membantu mendahulukan berkasnya secara diam-diam sebagai bentuk menjaga hubungan baik.",
        points: 1,
      },
      {
        key: "B",
        text: "Menolak secara santun permintaan mendahului antrean, namun tetap membantu mengecek kelengkapan berkasnya secara objektif agar tidak terkendala saat tiba gilirannya.",
        points: 5,
      },
      {
        key: "C",
        text: "Memutus komunikasi sementara sampai berkasnya selesai diproses oleh rekan lain.",
        points: 2,
      },
      {
        key: "D",
        text: "Menjelaskan bahwa semua permohonan diproses sesuai nomor antrean tanpa pengecualian.",
        points: 4,
      },
      {
        key: "E",
        text: "Mengalihkan permintaannya kepada rekan kerja lain agar saya tidak merasa sungkan.",
        points: 3,
      },
    ]),
    explanation:
      "Keadilan pelayanan (non-diskriminatif) harus dijaga tanpa bersikap kasar. Menolak secara santun permintaan mendahului antrean sambil tetap membantu mengecek kelengkapan berkas secara objektif (poin 5) menjaga integritas sekaligus profesionalisme layanan.",
  },
  {
    code: "TKP-012",
    subtest: "TKP",
    topic: "Pelayanan Publik",
    prompt:
      "Di media sosial resmi instansi, seorang warga meninggalkan komentar bernada sinis mengenai lambatnya respons layanan pengaduan. Sebagai admin layanan informasi publik, tindakan Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Menghapus komentar tersebut agar tidak merusak citra instansi di mata warganet.",
        points: 1,
      },
      {
        key: "B",
        text: "Membalas komentar secara sopan dan profesional, meminta nomor tiket laporan melalui pesan langsung, serta memastikan tindak lanjutnya terpantau hingga tuntas.",
        points: 5,
      },
      {
        key: "C",
        text: "Membalas dengan penjelasan panjang bahwa jumlah pengaduan sangat banyak sehingga harap maklum.",
        points: 2,
      },
      {
        key: "D",
        text: "Meneruskan tangkapan layar komentar tersebut ke grup internal tanpa membalas di media sosial.",
        points: 3,
      },
      {
        key: "E",
        text: "Membalas singkat dengan ucapan terima kasih atas masukannya dan menyarankan melapor ulang via email.",
        points: 4,
      },
    ]),
    explanation:
      "Kritik publik di media sosial adalah peluang membuktikan responsivitas negara. Menjawab sopan, meminta detail secara privat (menjaga data pribadi), dan menuntaskan laporan adalah praktik terbaik.",
  },

  // -------------------- JEJARING KERJA (TKP-013 s.d. TKP-018) --------------------
  {
    code: "TKP-013",
    subtest: "TKP",
    topic: "Jejaring Kerja",
    prompt:
      "Unit kerja Anda membutuhkan data lintas dinas untuk menyusun laporan strategis bulanan, namun dinas terkait sering terlambat mengirimkan data karena perbedaan format pencatatan. Langkah paling konstruktif yang Anda lakukan adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Melaporkan keterlambatan dinas tersebut langsung ke pimpinan daerah setiap bulan.",
        points: 2,
      },
      {
        key: "B",
        text: "Menginisiasi pertemuan koordinasi teknis bersama narahubung dinas terkait untuk menyepakati templat data baku dan jadwal pertukaran data yang realistis.",
        points: 5,
      },
      {
        key: "C",
        text: "Mengirimkan surat teguran resmi setiap kali melewati tenggat waktu.",
        points: 3,
      },
      {
        key: "D",
        text: "Menyusun laporan tanpa menyertakan data dinas tersebut disertai catatan kekurangan.",
        points: 1,
      },
      {
        key: "E",
        text: "Menghubungi staf dinas terkait secara rutin beberapa hari sebelum tenggat untuk mengingatkan.",
        points: 4,
      },
    ]),
    explanation:
      "Jejaring kerja efektif menyelesaikan akar masalah koordinasi secara sistemik dan kolaboratif (kesepakatan format & jadwal bersama), bukan sekadar mengingatkan berulang atau menyalahkan.",
  },
  {
    code: "TKP-014",
    subtest: "TKP",
    topic: "Jejaring Kerja",
    prompt:
      "Dalam proyek kolaborasi dengan organisasi masyarakat sipil dan akademisi, usulan ide yang Anda siapkan mendapat kritik cukup tajam dari perwakilan akademisi karena dinilai kurang berbasis bukti lapangan. Respons Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Menolak kritik tersebut karena akademisi dianggap tidak memahami kendala birokrasi.",
        points: 1,
      },
      {
        key: "B",
        text: "Menyambut kritik secara terbuka, menanyakan indikator bukti yang disarankan, dan mengajak mereka bersama-sama menyempurnakan rancangan program.",
        points: 5,
      },
      {
        key: "C",
        text: "Diam saja selama sisa rapat agar tidak memperpanjang perdebatan.",
        points: 2,
      },
      {
        key: "D",
        text: "Mencatat kritik tersebut untuk dipertimbangkan kemudian setelah rapat selesai.",
        points: 4,
      },
      {
        key: "E",
        text: "Menyerahkan seluruh perancangan ulang kepada pihak akademisi agar tidak salah lagi.",
        points: 3,
      },
    ]),
    explanation:
      "Kolaborasi multipihak (pentahelix) memerlukan kerendahan hati intelektual dan keterbukaan terhadap umpan balik untuk menghasilkan kebijakan publik yang lebih kuat.",
  },
  {
    code: "TKP-015",
    subtest: "TKP",
    topic: "Jejaring Kerja",
    prompt:
      "Seorang pegawai baru baru saja bergabung di tim Anda dan terlihat canggung serta ragu untuk bertanya saat mengerjakan tugas perdana. Padahal target tim minggu ini cukup padat. Sikap Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Membiarkannya belajar mandiri seperti yang dulu saya alami saat pertama masuk kerja.",
        points: 1,
      },
      {
        key: "B",
        text: "Menyapa hangat, mengenalkannya pada alur kerja serta rekan lintas bidang, dan meluangkan waktu singkat untuk membimbing tugas perdananya.",
        points: 5,
      },
      {
        key: "C",
        text: "Memberinya berkas panduan SOP tebal untuk dibaca sendiri sepanjang hari.",
        points: 3,
      },
      {
        key: "D",
        text: "Menyampaikan bahwa ia boleh bertanya kapan saja apabila mengalami kesulitan.",
        points: 4,
      },
      {
        key: "E",
        text: "Mengambil alih seluruh tugasnya sementara waktu agar target minggu ini tidak terganggu.",
        points: 2,
      },
    ]),
    explanation:
      "Membangun jejaring internal yang inklusif dan suportif mempercepat adaptasi anggota baru serta memperkuat kinerja tim secara keseluruhan.",
  },
  {
    code: "TKP-016",
    subtest: "TKP",
    topic: "Jejaring Kerja",
    prompt:
      "Saat menghadiri seminar nasional antarinstansi, Anda bertemu dengan banyak pejabat dan praktisi dari daerah lain yang memiliki program unggulan serupa dengan rencana kerja unit Anda. Hal yang paling tepat Anda lakukan adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Hanya duduk bersama rombongan dari kantor sendiri agar merasa lebih nyaman.",
        points: 1,
      },
      {
        key: "B",
        text: "Aktif berdiskusi di sesi tanya jawab dan jam istirahat, bertukar kontak profesional, serta menjajaki peluang studi tiru atau berbagi praktik baik.",
        points: 5,
      },
      {
        key: "C",
        text: "Mencatat materi presentasi narasumber dengan rapi lalu langsung pulang setelah acara selesai.",
        points: 3,
      },
      {
        key: "D",
        text: "Bertukar kartu nama secara singkat dengan peserta yang duduk di sebelah saya saja.",
        points: 4,
      },
      {
        key: "E",
        text: "Mengambil foto bersama narasumber untuk dokumentasi laporan perjalanan dinas semata.",
        points: 2,
      },
    ]),
    explanation:
      "Kemampuan membangun jejaring (networking) ditunjukkan oleh inisiatif menjalin komunikasi profesional lintas daerah guna membawa manfaat nyata (transfer inovasi) bagi instansi.",
  },
  {
    code: "TKP-017",
    subtest: "TKP",
    topic: "Jejaring Kerja",
    prompt:
      "Terjadi kesalahpahaman komunikasi antara dua rekan kerja di tim Anda sehingga keduanya enggan saling berkoordinasi, padahal pekerjaan mereka saling bergantung satu sama lain. Sebagai sesama anggota tim, langkah Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Memilih tidak ikut campur karena itu merupakan masalah pribadi mereka berdua.",
        points: 2,
      },
      {
        key: "B",
        text: "Memihak rekan yang menurut saya paling benar agar masalah cepat selesai.",
        points: 1,
      },
      {
        key: "C",
        text: "Menjadi jembatan komunikasi secara netral, mengajak keduanya berdialog fokus pada solusi pekerjaan bersama, dan membantu menyelaraskan pembagian tugas.",
        points: 5,
      },
      {
        key: "D",
        text: "Melaporkan langsung perselisihan mereka kepada atasan agar segera diberi sanksi.",
        points: 3,
      },
      {
        key: "E",
        text: "Menjadi perantara penyampai pesan di antara keduanya agar pekerjaan tetap berjalan.",
        points: 4,
      },
    ]),
    explanation:
      "Menjaga harmoni dan jejaring kerja tim memerlukan peran mediator yang netral dan berorientasi penyelesaian akar kesalahpahaman agar kolaborasi pulih kembali.",
  },
  {
    code: "TKP-018",
    subtest: "TKP",
    topic: "Jejaring Kerja",
    prompt:
      "Instansi Anda diminta menggandeng pelaku UMKM lokal untuk mendukung program pengadaan katering dan suvenir kegiatan nasional. Namun sebagian panitia khawatir kualitas UMKM lokal belum seragam. Sikap Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Langsung memilih vendor besar dari luar daerah demi keamanan acara.",
        points: 2,
      },
      {
        key: "B",
        text: "Bekerja sama dengan dinas koperasi/UMKM untuk melakukan kurasi, memberikan standar mutu yang jelas, dan mendampingi UMKM lokal terpilih agar memenuhi spesifikasi acara.",
        points: 5,
      },
      {
        key: "C",
        text: "Melibatkan UMKM lokal tanpa standar seleksi apa pun agar semuanya mendapat bagian.",
        points: 1,
      },
      {
        key: "D",
        text: "Memberikan porsi kecil saja kepada UMKM lokal sebagai formalitas.",
        points: 3,
      },
      {
        key: "E",
        text: "Meminta UMKM lokal mengajukan portofolio lalu memilih yang sudah berpengalaman saja.",
        points: 4,
      },
    ]),
    explanation:
      "Kemitraan inklusif dengan masyarakat membutuhkan sinergi lintas unit (dinas UMKM) disertai pembinaan standar kualitas sehingga pemberdayaan ekonomi berjalan selaras dengan mutu kegiatan.",
  },

  // -------------------- SOSIAL BUDAYA (TKP-019 s.d. TKP-023) --------------------
  {
    code: "TKP-019",
    subtest: "TKP",
    topic: "Sosial Budaya",
    prompt:
      "Anda ditugaskan mensosialisasikan program sanitasi modern di sebuah desa adat yang masyarakatnya masih memegang teguh tradisi leluhur dan sempat curiga terhadap program dari luar. Pendekatan sosial budaya terbaik yang Anda pilih adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Menjelaskan langsung regulasi pemerintah pusat dan menegaskan bahwa warga wajib mematuhinya.",
        points: 1,
      },
      {
        key: "B",
        text: "Mendatangi tokoh adat terlebih dahulu dengan santun, mendengarkan kekhawatiran warga, dan menyelaraskan manfaat program kesehatan dengan nilai kearifan lokal setempat.",
        points: 5,
      },
      {
        key: "C",
        text: "Membagikan brosur program kepada anak muda desa saja karena dianggap lebih mudah menerima perubahan.",
        points: 3,
      },
      {
        key: "D",
        text: "Menggelar rapat formal di balai desa dan menampilkan data statistik kesehatan nasional.",
        points: 4,
      },
      {
        key: "E",
        text: "Menunda sosialisasi di desa tersebut dan mengalihkan anggaran ke desa lain yang lebih terbuka.",
        points: 2,
      },
    ]),
    explanation:
      "Kepekaan sosial budaya (cultural competence) mengharuskan pendekatan dialogis melalui tokoh adat/masyarakat serta menghormati kearifan lokal agar kebijakan diterima dengan sukarela.",
  },
  {
    code: "TKP-020",
    subtest: "TKP",
    topic: "Sosial Budaya",
    prompt:
      "Di kantor Anda yang beragam latar belakang agama, jadwal rapat evaluasi lintas bidang kebetulan direncanakan bertepatan dengan waktu ibadah penting salah satu kelompok agama rekan kerja Anda. Sebagai koordinator rapat, tindakan Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Tetap melaksanakan rapat sesuai jadwal awal karena mayoritas peserta dapat hadir.",
        points: 2,
      },
      {
        key: "B",
        text: "Menyesuaikan jam rapat atau memberikan jeda waktu yang memadai agar seluruh rekan kerja dapat menjalankan ibadahnya dengan tenang tanpa tertinggal agenda rapat.",
        points: 5,
      },
      {
        key: "C",
        text: "Mempersilakan rekan yang beribadah untuk tidak hadir dan cukup membaca notulen kemudian.",
        points: 4,
      },
      {
        key: "D",
        text: "Meminta mereka mempersingkat waktu ibadahnya agar rapat tidak tertunda.",
        points: 1,
      },
      {
        key: "E",
        text: "Menyerahkan keputusan jadi atau tidaknya rapat kepada kesepakatan voting di grup.",
        points: 3,
      },
    ]),
    explanation:
      "Menghormati hak beribadah setiap golongan tanpa membedakan mayoritas atau minoritas merupakan cerminan nilai Harmonis dan toleransi di lingkungan kerja ASN.",
  },
  {
    code: "TKP-021",
    subtest: "TKP",
    topic: "Sosial Budaya",
    prompt:
      "Saat jam makan siang di kantin kantor, seorang rekan kerja melontarkan candaan yang menyinggung stereotip suku tertentu terhadap rekan kerja lain. Rekan yang menjadi sasaran tampak tersenyum canggung namun terlihat tidak nyaman. Sikap Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Ikut tertawa agar suasana makan siang tidak menjadi kaku.",
        points: 1,
      },
      {
        key: "B",
        text: "Mengalihkan pembicaraan dengan halus saat itu untuk menjaga kenyamanan bersama, lalu mengingatkan rekan yang bercanda secara santun bahwa candaan bernuansa stereotip suku sebaiknya dihindari.",
        points: 5,
      },
      {
        key: "C",
        text: "Diam saja dan segera menghabiskan makanan lalu kembali ke ruang kerja.",
        points: 2,
      },
      {
        key: "D",
        text: "Menghibur rekan yang menjadi sasaran setelah jam makan siang selesai.",
        points: 4,
      },
      {
        key: "E",
        text: "Langsung memarahi rekan yang bercanda di hadapan seluruh pengunjung kantin.",
        points: 3,
      },
    ]),
    explanation:
      "Menjaga ruang kerja bebas dari diskriminasi/stereotip SARA perlu dilakukan dengan bijak: melindungi rekan yang tidak nyaman secara elegan dan memberikan edukasi santun kepada pelaku.",
  },
  {
    code: "TKP-022",
    subtest: "TKP",
    topic: "Sosial Budaya",
    prompt:
      "Dalam tim kerja lintas generasi, rekan senior lebih nyaman berdiskusi secara tatap muka dan formal, sedangkan rekan generasi muda terbiasa berkomunikasi cepat melalui pesan singkat dan papan kolaborasi daring. Sebagai ketua tim, sikap Anda adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Mewajibkan seluruh anggota hanya memakai aplikasi daring agar sesuai tuntutan zaman.",
        points: 3,
      },
      {
        key: "B",
        text: "Memisahkan tugas tim senior dan tim muda agar tidak sering berinteraksi.",
        points: 1,
      },
      {
        key: "C",
        text: "Membangun kesepakatan komunikasi hibrida yang saling menghormati, memadukan diskusi tatap muka berkala dengan dokumentasi digital yang mudah diakses semua generasi.",
        points: 5,
      },
      {
        key: "D",
        text: "Mengikuti gaya komunikasi rekan senior sepenuhnya karena mereka lebih berpengalaman.",
        points: 2,
      },
      {
        key: "E",
        text: "Membiarkan masing-masing bekerja dengan cara sendiri selama hasil akhirnya terkumpul.",
        points: 4,
      },
    ]),
    explanation:
      "Keberagaman sosial budaya juga mencakup keberagaman generasi di tempat kerja. Menciptakan jembatan kolaborasi hibrida memaksimalkan kekuatan pengalaman senior dan kelincahan generasi muda.",
  },
  {
    code: "TKP-023",
    subtest: "TKP",
    topic: "Sosial Budaya",
    prompt:
      "Saat bertugas survei lapangan di daerah pedalaman, warga tuan rumah menjamu tim Anda dengan hidangan khas tradisional yang belum pernah Anda cicipi dan tampilannya cukup asing bagi Anda. Sikap yang paling tepat adalah...",
    options: makeTkpOptions([
      {
        key: "A",
        text: "Menolak secara langsung dan mengeluarkan bekal makanan instan dari tas di depan tuan rumah.",
        points: 1,
      },
      {
        key: "B",
        text: "Menghargai keramahan warga dengan mencicipi hidangan tersebut secara wajar (selama sesuai keyakinan/kondisi kesehatan) dan mengucapkan terima kasih dengan hangat.",
        points: 5,
      },
      {
        key: "C",
        text: "Mengambil sedikit di piring namun tidak memakannya sama sekali.",
        points: 3,
      },
      {
        key: "D",
        text: "Menanyakan bahan-bahannya terlebih dahulu dengan sopan lalu mencicipi bagian yang sesuai bagi saya.",
        points: 4,
      },
      {
        key: "E",
        text: "Beralasan sedang sakit perut agar tidak perlu mencicipi jamuan warga.",
        points: 2,
      },
    ]),
    explanation:
      "Menghargai jamuan lokal merupakan bentuk sopan santun dan penghormatan terhadap budaya masyarakat setempat, yang memperkuat kepercayaan publik terhadap aparatur negara.",
  },
];
