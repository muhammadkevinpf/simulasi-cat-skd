import { makeBinaryOptions, type SeedQuestion } from "./types";

/**
 * 30 Soal HOTS TWK (Tes Wawasan Kebangsaan) - Kisi-Kisi SKD CPNS 2026
 * Mencakup: Empat Konsensus Kebangsaan, Integritas ASN, Nasionalisme,
 * Bela Negara, dan Bahasa Indonesia (Literasi & Kalimat Efektif).
 */
export const TWK_QUESTIONS: SeedQuestion[] = [
  {
    code: "TWK-001",
    subtest: "TWK",
    topic: "Empat Konsensus Kebangsaan",
    prompt:
      "Di sebuah kecamatan yang warganya majemuk, muncul rencana pembangunan fasilitas umum di lahan milik pemerintah daerah. Sebagian warga mengusulkan agar fasilitas tersebut dibangun sebagai ruang terbuka hijau, sementara kelompok lain menginginkan balai pertemuan adat. Ketegangan sempat terjadi di media sosial lokal. Sebagai camat, langkah paling tepat yang mencerminkan pengamalan sila keempat Pancasila sekaligus menjaga semangat Bhinneka Tunggal Ika adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Memutuskan pembangunan ruang terbuka hijau secara sepihak karena dianggap paling ramah lingkungan.",
        },
        {
          key: "B",
          text: "Mengadakan forum musyawarah terbuka yang melibatkan seluruh perwakilan kelompok untuk mencari solusi pemanfaatan lahan terpadu.",
        },
        {
          key: "C",
          text: "Menunda pembangunan hingga waktu yang tidak ditentukan agar tidak ada pihak yang merasa dirugikan.",
        },
        {
          key: "D",
          text: "Mengadakan pemungutan suara cepat melalui media sosial agar kelompok mayoritas dapat segera menentukan hasil.",
        },
        {
          key: "E",
          text: "Menyerahkan sepenuhnya keputusan kepada tokoh yang paling berpengaruh di kecamatan tersebut.",
        },
      ],
      "B"
    ),
    explanation:
      "Sila keempat Pancasila menekankan musyawarah untuk mufakat, sedangkan Bhinneka Tunggal Ika menuntut inklusivitas terhadap keberagaman. Mengadakan forum musyawarah terbuka untuk merumuskan solusi terpadu adalah implementasi paling ideal.",
  },
  {
    code: "TWK-002",
    subtest: "TWK",
    topic: "Integritas ASN",
    prompt:
      "Rina adalah seorang pejabat pembuat komitmen (PPK) di sebuah instansi pemerintah. Menjelang proses evaluasi tender pengadaan perangkat lunak, salah satu vendor mengirimkan parsel mewah ke rumah Rina disertai pesan ucapan terima kasih atas kerja sama sebelumnya. Tidak ada permintaan eksplisit dalam pesan tersebut. Tindakan berintegritas yang wajib dilakukan Rina adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Menerima parsel tersebut karena tidak ada permintaan khusus dan dianggap sebagai bentuk silaturahmi biasa.",
        },
        {
          key: "B",
          text: "Membagikan isi parsel kepada seluruh staf di kantor agar tidak terkesan dinikmati secara pribadi.",
        },
        {
          key: "C",
          text: "Menolak atau mengembalikan parsel tersebut dan melaporkannya kepada Unit Pengendali Gratifikasi (UPG) atau KPK.",
        },
        {
          key: "D",
          text: "Menyimpan parsel di gudang kantor hingga proses tender selesai agar tidak memengaruhi objektivitas penilaian.",
        },
        {
          key: "E",
          text: "Menerima parsel namun tetap menilai tender secara objektif sesuai standar teknis yang berlaku.",
        },
      ],
      "C"
    ),
    explanation:
      "Pemberian dari pihak yang memiliki konflik kepentingan (vendor tender) termasuk kategori gratifikasi yang berhubungan dengan jabatan. ASN berintegritas wajib menolak dan melaporkan gratifikasi tersebut kepada UPG/KPK sesuai regulasi antikorupsi.",
  },
  {
    code: "TWK-003",
    subtest: "TWK",
    topic: "Bela Negara",
    prompt:
      "Menjelang perhelatan agenda nasional, beredar potongan video hasil rekayasa kecerdasan buatan (deepfake) yang memicu sentimen SARA dan berpotensi memecah belah persatuan masyarakat. Wujud nyata sikap Bela Negara yang relevan bagi seorang warga negara sekaligus ASN di era digital terhadap fenomena tersebut adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Ikut membagikan video tersebut di grup keluarga dengan tambahan peringatan agar semua orang waspada.",
        },
        {
          key: "B",
          text: "Memverifikasi kebenaran informasi melalui kanal resmi, melaporkannya sebagai konten disinformasi, dan mengedukasi lingkungan sekitar.",
        },
        {
          key: "C",
          text: "Menonaktifkan seluruh akun media sosial pribadi agar tidak terpapar informasi negatif.",
        },
        {
          key: "D",
          text: "Berdebat secara emosional di kolom komentar untuk membela kelompok yang dirugikan.",
        },
        {
          key: "E",
          text: "Membiarkan saja karena penanganan hoaks sepenuhnya merupakan tugas aparat penegak hukum.",
        },
      ],
      "B"
    ),
    explanation:
      "Bela Negara di era modern mencakup ketahanan informasi dan ruang siber. Melakukan cek fakta, melaporkan konten disinformasi, dan mengedukasi publik merupakan kontribusi aktif menjaga keutuhan bangsa.",
  },
  {
    code: "TWK-004",
    subtest: "TWK",
    topic: "Bahasa Indonesia (Evaluasi & Refleksi Informasi)",
    prompt:
      'Bacalah paragraf berikut dengan saksama!\n\n"Integrasi layanan publik berbasis kecerdasan buatan di berbagai instansi daerah terbukti memangkas waktu tunggu administrasi hingga enam puluh persen. Meskipun demikian, keberhasilan transformasi digital tersebut tidak semata-mata ditentukan oleh kecanggihan perangkat lunak yang digunakan. Kesiapan literasi digital aparatur serta perlindungan data pribadi masyarakat justru menjadi fondasi utama agar inovasi tersebut dapat berjalan berkelanjutan dan dipercaya publik."\n\nGagasan utama paragraf di atas adalah...',
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Kecerdasan buatan memangkas waktu tunggu administrasi hingga enam puluh persen.",
        },
        {
          key: "B",
          text: "Perangkat lunak canggih merupakan syarat mutlak transformasi digital daerah.",
        },
        {
          key: "C",
          text: "Keberhasilan transformasi digital layanan publik bergantung pada literasi aparatur dan perlindungan data pribadi.",
        },
        {
          key: "D",
          text: "Masyarakat belum sepenuhnya memercayai layanan publik berbasis digital.",
        },
        {
          key: "E",
          text: "Instansi daerah wajib mengganti seluruh sistem manual dengan kecerdasan buatan.",
        },
      ],
      "C"
    ),
    explanation:
      "Paragraf tersebut menggunakan pola induktif/campuran yang menegaskan inti pesan pada kalimat terakhir: fondasi utama keberhasilan transformasi digital adalah kesiapan literasi digital aparatur dan perlindungan data pribadi masyarakat.",
  },
  {
    code: "TWK-005",
    subtest: "TWK",
    topic: "Bahasa Indonesia (Kalimat Efektif)",
    prompt:
      "Manakah di antara kalimat berikut yang merupakan kalimat efektif dan sesuai dengan kaidah kebakuan Bahasa Indonesia untuk naskah dinas?",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Bagi seluruh peserta seleksi diharapkan agar segera mengumpulkan berkas persyaratan di loket.",
        },
        {
          key: "B",
          text: "Rapat koordinasi tersebut membahas mengenai strategi percepatan digitalisasi arsip nasional.",
        },
        {
          key: "C",
          text: "Meskipun anggaran terbatas, tetapi pelaksanaan program pelatihan tetap berjalan sesuai jadwal.",
        },
        {
          key: "D",
          text: "Seluruh pegawai wajib mengikuti pelatihan keamanan siber untuk meningkatkan kompetensi kerja.",
        },
        {
          key: "E",
          text: "Para hadirin sekalian dimohon untuk berdiri sejenak menyanyikan lagu Indonesia Raya.",
        },
      ],
      "D"
    ),
    explanation:
      'Kalimat "Seluruh pegawai wajib mengikuti pelatihan keamanan siber untuk meningkatkan kompetensi kerja." efektif, hemat kata, dan memiliki struktur S-P-O-K yang jelas. Kalimat berawalan "Bagi..." salah karena kehilangan subjek; "membahas mengenai" boros kata; "Meskipun... tetapi" memakai konjungsi ganda; dan "Para hadirin sekalian" mengandung pleonasme.',
  },
  {
    code: "TWK-006",
    subtest: "TWK",
    topic: "Empat Konsensus Kebangsaan",
    prompt:
      "Sebuah peraturan daerah melarang warga dari luar wilayah kabupaten mengakses layanan fasilitas kesehatan milik pemda meskipun dalam kondisi darurat medis. Jika ditelaah berdasarkan UUD NRI Tahun 1945 dan prinsip NKRI, kebijakan tersebut bermasalah karena...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Pemerintah daerah tidak memiliki kewenangan sama sekali dalam mengelola rumah sakit daerah.",
        },
        {
          key: "B",
          text: "Otonomi daerah harus tetap berada dalam kerangka NKRI dan menghormati hak konstitusional setiap warga negara atas pelayanan kesehatan.",
        },
        {
          key: "C",
          text: "Pelayanan kesehatan hanya boleh diselenggarakan oleh pemerintah pusat melalui kementerian terkait.",
        },
        {
          key: "D",
          text: "Kebijakan tersebut mengurangi potensi pendapatan asli daerah dari retribusi kesehatan.",
        },
        {
          key: "E",
          text: "Setiap daerah wajib menyamakan tarif layanan tanpa memperhatikan kemampuan fiskal lokal.",
        },
      ],
      "B"
    ),
    explanation:
      "Dalam sistem NKRI, otonomi daerah bukan kedaulatan terpisah. Pasal 28H ayat (1) UUD 1945 menjamin hak setiap orang memperoleh pelayanan kesehatan; regulasi daerah tidak boleh diskriminatif terhadap sesama WNI.",
  },
  {
    code: "TWK-007",
    subtest: "TWK",
    topic: "Empat Konsensus Kebangsaan",
    prompt:
      "Dalam penyelenggaraan pemerintahan daerah, muncul usulan agar seluruh anggaran bantuan sosial diprioritaskan bagi warga asli setempat dengan mengurangi kuota bagi warga pendatang yang sudah ber-KTP resmi di daerah tersebut dan tergolong miskin. Sikap kebijakan yang sesuai dengan sila kelima Pancasila adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Menyetujui usulan tersebut sebagai bentuk penghargaan terhadap penduduk asli.",
        },
        {
          key: "B",
          text: "Menyalurkan bantuan berdasarkan indikator kemiskinan objektif dan domisili sah tanpa membedakan asal-usul etnis atau daerah.",
        },
        {
          key: "C",
          text: "Membagi kuota bantuan secara sama rata 50% untuk penduduk asli dan 50% untuk pendatang tanpa verifikasi kemiskinan.",
        },
        {
          key: "D",
          text: "Menghapus program bantuan sosial agar tidak memicu kecemburuan antarwarga.",
        },
        {
          key: "E",
          text: "Menyerahkan penentuan penerima bantuan sepenuhnya kepada kesepakatan ketua adat setempat.",
        },
      ],
      "B"
    ),
    explanation:
      "Sila kelima (Keadilan Sosial bagi Seluruh Rakyat Indonesia) menuntut distribusi sumber daya negara secara proporsional dan objektif berdasarkan kebutuhan nyata, bukan diskriminasi berbasis asal-usul.",
  },
  {
    code: "TWK-008",
    subtest: "TWK",
    topic: "Empat Konsensus Kebangsaan",
    prompt:
      "Salah satu tantangan menjaga Empat Konsensus Kebangsaan di ruang publik modern adalah polarisasi politik berbasis identitas saat pemilihan kepala daerah. Peran strategis ASN untuk menjaga keutuhan konsensus kebangsaan dalam situasi tersebut adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Secara terbuka mendukung pasangan calon yang memiliki program paling sejalan dengan instansi.",
        },
        {
          key: "B",
          text: "Menjaga netralitas mutlak, menolak politik identitas, serta memastikan pelayanan publik tetap adil bagi seluruh golongan.",
        },
        {
          key: "C",
          text: "Tidak menggunakan hak pilih pada hari pemungutan suara sebagai bentuk netralitas.",
        },
        {
          key: "D",
          text: "Membatasi interaksi dengan warga yang berbeda pilihan politik selama masa kampanye.",
        },
        {
          key: "E",
          text: "Memantau akun media sosial warga dan menandai pendukung calon tertentu untuk evaluasi layanan.",
        },
      ],
      "B"
    ),
    explanation:
      "ASN berfungsi sebagai perekat dan pemersatu bangsa. Menjaga netralitas (tetap memiliki hak pilih namun tidak berpihak dalam tugas/kampanye) dan memberikan pelayanan non-diskriminatif adalah wujud nyata menjaga NKRI dan Bhinneka Tunggal Ika.",
  },
  {
    code: "TWK-009",
    subtest: "TWK",
    topic: "Empat Konsensus Kebangsaan",
    prompt:
      "Pasca amandemen UUD NRI Tahun 1945, sistem ketatanegaraan Indonesia menerapkan mekanisme checks and balances antar lembaga tinggi negara. Contoh penerapan mekanisme tersebut yang tepat adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Presiden dapat membubarkan DPR apabila rancangan APBN ditolak dua kali berturut-turut.",
        },
        {
          key: "B",
          text: "Mahkamah Konstitusi berwenang menguji undang-undang yang dibentuk DPR dan Presiden terhadap UUD 1945.",
        },
        {
          key: "C",
          text: "MPR menetapkan Garis-Garis Besar Haluan Negara dan mengangkat langsung menteri-menteri kabinet.",
        },
        {
          key: "D",
          text: "DPR dapat langsung memberhentikan Presiden tanpa melalui proses peradilan konstitusional.",
        },
        {
          key: "E",
          text: "BPK berada di bawah koordinasi Menteri Keuangan agar audit anggaran berjalan lebih cepat.",
        },
      ],
      "B"
    ),
    explanation:
      "Kewenangan judicial review oleh MK atas UU produk DPR dan Presiden merupakan perwujudan nyata checks and balances. Presiden tidak dapat membubarkan DPR (Pasal 7C), dan pemberhentian Presiden harus melalui putusan MK dan sidang MPR.",
  },
  {
    code: "TWK-010",
    subtest: "TWK",
    topic: "Empat Konsensus Kebangsaan",
    prompt:
      "Di sebuah desa wisata multietnis, muncul konflik kecil karena jadwal kegiatan ritual keagamaan kelompok minoritas bertepatan dengan jadwal festival budaya tahunan desa. Prinsip Bhinneka Tunggal Ika dalam menyelesaikan persoalan ini adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Meminta kelompok minoritas menunda ritual keagamaannya karena festival desa dihadiri lebih banyak orang.",
        },
        {
          key: "B",
          text: "Menyusun kesepakatan pengaturan ruang dan waktu bersama sehingga kedua kegiatan dapat berlangsung khidmat dan saling menghormati.",
        },
        {
          key: "C",
          text: "Membatalkan festival budaya desa agar tidak terkesan mengabaikan kelompok minoritas.",
        },
        {
          key: "D",
          text: "Melarang pelaksanaan ritual keagamaan di ruang terbuka demi menghindari gesekan sosial.",
        },
        {
          key: "E",
          text: "Menyerahkan keputusan kepada investor pariwisata sebagai penyandang dana utama festival.",
        },
      ],
      "B"
    ),
    explanation:
      "Bhinneka Tunggal Ika mengajarkan harmoni dalam keberagaman tanpa mengorbankan hak konstitusional beribadah maupun ekspresi budaya lokal. Pengaturan ruang dan waktu secara dialogis menciptakan solusi saling menghormati.",
  },
  {
    code: "TWK-011",
    subtest: "TWK",
    topic: "Empat Konsensus Kebangsaan",
    prompt:
      "Pancasila disebut sebagai ideologi terbuka yang mampu beradaptasi dengan perkembangan zaman seperti ekonomi digital dan kecerdasan buatan. Makna keterbukaan ideologi Pancasila yang tepat adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Nilai dasar Pancasila dapat diubah sewaktu-waktu mengikuti tren global demi kemajuan ekonomi.",
        },
        {
          key: "B",
          text: "Nilai dasar tetap lestari, sementara nilai instrumental dan praksisnya dikembangkan secara kreatif untuk menjawab tantangan zaman.",
        },
        {
          key: "C",
          text: "Semua nilai ideologi asing dapat langsung diadopsi ke dalam sistem hukum nasional tanpa penyaringan.",
        },
        {
          key: "D",
          text: "Pancasila hanya berfungsi sebagai simbol historis sehingga kebijakan teknis cukup mengikuti standar internasional.",
        },
        {
          key: "E",
          text: "Pemerintah bebas menafsirkan sila-sila Pancasila secara sepihak tanpa partisipasi masyarakat.",
        },
      ],
      "B"
    ),
    explanation:
      "Sebagai ideologi terbuka, Pancasila memiliki nilai dasar (kelima sila) yang tetap, sedangkan nilai instrumental (regulasi/kebijakan) dan nilai praksis (implementasi nyata) bersifat dinamis menyesuaikan perkembangan zaman.",
  },
  {
    code: "TWK-012",
    subtest: "TWK",
    topic: "Integritas ASN",
    prompt:
      "Budi menemukan kejanggalan berupa penggelembungan anggaran perjalanan dinas pada laporan keuangan unit kerjanya yang sudah ditandatangani oleh atasannya langsung. Atasan meminta Budi tetap mengunggah laporan tersebut ke sistem agar serapan anggaran triwulan terlihat tinggi. Langkah berintegritas yang tepat bagi Budi adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Mengunggah laporan tersebut karena tanggung jawab hukum sepenuhnya berada pada atasan yang menandatangani.",
        },
        {
          key: "B",
          text: "Menolak memanipulasi data secara santun dengan menunjukkan bukti ketidaksesuaian, dan melapor melalui mekanisme whistleblowing internal jika tetap dipaksa.",
        },
        {
          key: "C",
          text: "Memublikasikan dokumen keuangan internal tersebut ke media sosial agar segera viral dan diusut publik.",
        },
        {
          key: "D",
          text: "Mengajukan cuti mendadak agar tugas pengunggahan laporan dialihkan kepada rekan kerja lain.",
        },
        {
          key: "E",
          text: "Mengubah nominal sedikit demi sedikit tanpa sepengetahuan atasan agar terlihat wajar.",
        },
      ],
      "B"
    ),
    explanation:
      "Integritas ASN menuntut keberanian menolak kecurangan secara profesional dan menempuh jalur pelaporan resmi (whistleblowing system/Inspektorat), bukan diam, menghindar, atau membocorkan dokumen negara secara ilegal ke media sosial.",
  },
  {
    code: "TWK-013",
    subtest: "TWK",
    topic: "Integritas ASN",
    prompt:
      "Seorang pegawai negeri menggunakan kendaraan dinas operasional berpelat merah beserta bahan bakar yang dibiayai kantor untuk mengantar keluarganya berlibur ke luar kota pada akhir pekan. Pelanggaran nilai integritas utama dalam tindakan tersebut adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Ketidakpatuhan terhadap aturan lalu lintas antarprovinsi.",
        },
        {
          key: "B",
          text: "Penyalahgunaan fasilitas dan aset negara untuk kepentingan pribadi yang bertentangan dengan akuntabilitas publik.",
        },
        {
          key: "C",
          text: "Kurangnya koordinasi dengan bagian keamanan kantor sebelum bepergian.",
        },
        {
          key: "D",
          text: "Ketidakefisienan waktu kerja pada hari libur nasional.",
        },
        {
          key: "E",
          text: "Rendahnya empati terhadap rekan kerja yang tidak mendapatkan fasilitas kendaraan.",
        },
      ],
      "B"
    ),
    explanation:
      "Aset negara dan anggaran BBM dibiayai pajak rakyat untuk mendukung tugas kedinasan. Memakainya untuk keperluan pribadi merupakan bentuk penyalahgunaan wewenang dan pelanggaran integritas serta akuntabilitas ASN.",
  },
  {
    code: "TWK-014",
    subtest: "TWK",
    topic: "Integritas ASN",
    prompt:
      "Sinta ditugaskan menjadi anggota tim seleksi penerimaan pegawai kontrak di instansinya. Ia mendapati bahwa adik sepupunya merupakan salah satu pelamar yang ikut tahap wawancara. Tindakan yang paling mencerminkan integritas dan pencegahan konflik kepentingan adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Tetap mewawancarai adik sepupunya dengan janji dalam hati untuk menilai secara objektif.",
        },
        {
          key: "B",
          text: "Secara sengaja memberi nilai rendah kepada adik sepupunya agar tidak dituduh melakukan nepotisme.",
        },
        {
          key: "C",
          text: "Mendeklarasikan hubungan kekerabatan tersebut secara tertulis kepada ketua panitia dan mengundurkan diri dari penilaian peserta yang bersangkutan.",
        },
        {
          key: "D",
          text: "Meminta adik sepupunya membatalkan lamaran agar tidak merepotkan proses seleksi.",
        },
        {
          key: "E",
          text: "Tidak memberi tahu siapa pun karena hubungan sepupu bukan termasuk keluarga inti.",
        },
      ],
      "C"
    ),
    explanation:
      "Pengelolaan konflik kepentingan (conflict of interest) yang profesional mengharuskan deklarasi transparan dan recusal (mengundurkan diri dari proses penilaian kandidat yang memiliki afiliasi keluarga) tanpa menghilangkan hak kandidat untuk ikut seleksi secara adil.",
  },
  {
    code: "TWK-015",
    subtest: "TWK",
    topic: "Integritas ASN",
    prompt:
      "Seorang analis perizinan mendapati berkas permohonan izin usaha milik perusahaan besar belum memenuhi syarat analisis dampak lingkungan (AMDAL). Perwakilan perusahaan menawarkan bantuan dana sponsor untuk kegiatan HUT instansi apabila izin dapat diterbitkan lebih cepat. Sikap yang paling tepat adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Menerima dana sponsor karena digunakan untuk kepentingan kantor, bukan pribadi, lalu menerbitkan izin sementara.",
        },
        {
          key: "B",
          text: "Menolak tegas tawaran sponsor yang dikaitkan dengan percepatan izin dan tetap mewajibkan pemenuhan seluruh persyaratan AMDAL sesuai regulasi.",
        },
        {
          key: "C",
          text: "Menerima sponsor terlebih dahulu, kemudian tetap menolak izin jika dokumen AMDAL tidak kunjung dilengkapi.",
        },
        {
          key: "D",
          text: "Meminta perusahaan menyerahkan sponsor melalui pihak ketiga agar tidak tercatat secara langsung.",
        },
        {
          key: "E",
          text: "Menunda pemeriksaan berkas tersebut tanpa batas waktu agar perusahaan menarik tawarannya.",
        },
      ],
      "B"
    ),
    explanation:
      "Sponsor yang mensyaratkan pelonggaran aturan perizinan merupakan bentuk suap/gratifikasi terselubung meskipun diatasnamakan acara instansi. ASN wajib menolak tegas dan tetap menegakkan kepatuhan persyaratan teknis.",
  },
  {
    code: "TWK-016",
    subtest: "TWK",
    topic: "Integritas ASN",
    prompt:
      "Dalam upaya membangun Zona Integritas menuju Wilayah Bebas dari Korupsi (WBK), sebuah kantor pelayanan publik ingin memangkas praktik pungutan liar. Strategi sistemik yang paling efektif dan berkelanjutan adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Memasang spanduk imbauan antikorupsi di depan kantor tanpa mengubah alur layanan manual.",
        },
        {
          key: "B",
          text: "Mendigitalisasi alur layanan secara transparan, memublikasikan standar biaya dan waktu resmi, serta menyediakan kanal pengaduan yang terlindungi.",
        },
        {
          key: "C",
          text: "Menambah jumlah petugas loket tatap muka agar antrean menjadi lebih cepat selesai.",
        },
        {
          key: "D",
          text: "Memindahkan seluruh pegawai lama ke unit lain setiap bulan secara bergantian.",
        },
        {
          key: "E",
          text: "Melarang masyarakat bertanya langsung mengenai progres berkas perizinan mereka.",
        },
      ],
      "B"
    ),
    explanation:
      "Pencegahan korupsi secara sistemik membutuhkan pengurangan ruang transaksi gelap melalui digitalisasi, transparansi SLA/tarif, dan kanal pengaduan publik yang kredibel.",
  },
  {
    code: "TWK-017",
    subtest: "TWK",
    topic: "Nasionalisme",
    prompt:
      "Pemerintah mendorong penggunaan Produk Dalam Negeri (PDN) melalui kebijakan Tingkat Komponen Dalam Negeri (TKDN) dalam pengadaan barang dan jasa pemerintah. Meskipun harga produk lokal sedikit lebih mahal dari produk impor yang bersubsidi negara lain, kebijakan ini mencerminkan semangat nasionalisme ekonomi karena...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Menutup total Indonesia dari perdagangan internasional agar menjadi negara tertutup.",
        },
        {
          key: "B",
          text: "Memperkuat kemandirian industri nasional, membuka lapangan kerja domestik, dan menggerakkan perekonomian rakyat secara berkelanjutan.",
        },
        {
          key: "C",
          text: "Menghapus kewajiban standar kualitas produk demi memenangkan produsen lokal.",
        },
        {
          key: "D",
          text: "Mempermudah proses tender karena tidak perlu membandingkan spesifikasi teknis.",
        },
        {
          key: "E",
          text: "Mengurangi penerimaan bea masuk negara dari barang impor.",
        },
      ],
      "B"
    ),
    explanation:
      "Nasionalisme ekonomi modern bukan isolasionisme, melainkan keberpihakan strategis melalui belanja negara (APBN/APBD) untuk menumbuhkan daya saing industri dalam negeri, kemandirian bangsa, dan penyerapan tenaga kerja nasional.",
  },
  {
    code: "TWK-018",
    subtest: "TWK",
    topic: "Nasionalisme",
    prompt:
      "Di media sosial berkembang narasi chauvinistik yang merendahkan bangsa lain dan menganggap budaya luar seluruhnya merusak jati diri Indonesia. Sikap nasionalisme Pancasila yang tepat dalam menyikapi fenomena tersebut adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Mendukung narasi tersebut agar rasa bangga generasi muda terhadap Indonesia semakin tinggi.",
        },
        {
          key: "B",
          text: "Menumbuhkan cinta tanah air yang sehat dan bangga pada budaya bangsa sembari tetap menghormati bangsa lain serta bersikap selektif terbuka terhadap kemajuan global.",
        },
        {
          key: "C",
          text: "Mengabaikan budaya lokal agar lebih mudah diterima dalam pergaulan masyarakat internasional.",
        },
        {
          key: "D",
          text: "Melarang penggunaan bahasa asing di seluruh sektor pendidikan dan bisnis.",
        },
        {
          key: "E",
          text: "Mengikuti tren budaya global sepenuhnya karena batas negara sudah tidak relevan.",
        },
      ],
      "B"
    ),
    explanation:
      "Nasionalisme Indonesia berlandaskan sila kedua dan ketiga Pancasila (nasionalisme yang berperikemanusiaan), menolak chauvinisme sempit yang merendahkan bangsa lain sekaligus tetap menjaga jati diri bangsa.",
  },
  {
    code: "TWK-019",
    subtest: "TWK",
    topic: "Nasionalisme",
    prompt:
      "Sumpah Pemuda 28 Oktober 1928 menjadi tonggak penting persatuan Indonesia karena para pemuda dari berbagai organisasi kedaerahan berhasil melampaui ego primordial. Aktualisasi nilai Sumpah Pemuda bagi ASN yang bertugas di wilayah 3T (Tertinggal, Terdepan, Terluar) adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Menuntut tunjangan yang sama dengan kota besar sebelum bersedia menjalankan tugas pelayanan.",
        },
        {
          key: "B",
          text: "Mengabdi dengan dedikasi penuh untuk menghadirkan kehadiran negara, memperkecil ketimpangan layanan, serta menjaga persatuan sosial di daerah perbatasan.",
        },
        {
          key: "C",
          text: "Mengajukan mutasi ke daerah asal setelah menjalani masa percobaan satu tahun.",
        },
        {
          key: "D",
          text: "Mengganti seluruh tradisi lokal masyarakat setempat agar seragam dengan budaya ibu kota.",
        },
        {
          key: "E",
          text: "Bekerja seminimal mungkin menyesuaikan keterbatasan infrastruktur daerah tersebut.",
        },
      ],
      "B"
    ),
    explanation:
      "Semangat Sumpah Pemuda diwujudkan melalui pengabdian lintas daerah demi kesetaraan kemajuan seluruh wilayah Indonesia, bukan mementingkan kenyamanan pribadi atau penyeragaman budaya.",
  },
  {
    code: "TWK-020",
    subtest: "TWK",
    topic: "Nasionalisme",
    prompt:
      "Sebuah inovasi teknologi pertanian hasil riset peneliti muda Indonesia diadopsi secara luas oleh petani lokal sehingga mampu menekan impor pangan strategis. Mengapa dukungan pemerintah terhadap riset dan inovasi lokal tersebut merupakan wujud penguatan nasionalisme?",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Karena riset dalam negeri tidak membutuhkan biaya operasional yang besar.",
        },
        {
          key: "B",
          text: "Karena kedaulatan pangan dan penguasaan ilmu pengetahuan anak bangsa memperkuat ketahanan dan kemandirian nasional.",
        },
        {
          key: "C",
          text: "Karena Indonesia tidak perlu lagi bekerja sama dengan lembaga riset internasional.",
        },
        {
          key: "D",
          text: "Karena hasil riset lokal pasti bebas dari kesalahan teknis.",
        },
        {
          key: "E",
          text: "Karena inovasi lokal hanya bertujuan untuk kepentingan ekspor semata.",
        },
      ],
      "B"
    ),
    explanation:
      "Nasionalisme kontemporer diwujudkan melalui penguatan kedaulatan pangan, sains, dan teknologi anak bangsa agar Indonesia tidak bergantung secara rentan pada pasokan luar negeri.",
  },
  {
    code: "TWK-021",
    subtest: "TWK",
    topic: "Nasionalisme",
    prompt:
      "Seorang diaspora Indonesia yang bekerja sebagai insinyur energi terbarukan di luar negeri secara sukarela membimbing tim riset universitas daerah di Indonesia untuk mengembangkan pembangkit listrik mikrohidro desa. Sikap tersebut menunjukkan bahwa...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Nasionalisme hanya dapat diukur dari keberadaan fisik seseorang di dalam wilayah Indonesia.",
        },
        {
          key: "B",
          text: "Cinta tanah air dapat diwujudkan secara nyata melalui kontribusi keilmuan dan pengabdian untuk kemajuan bangsa di mana pun seseorang berada.",
        },
        {
          key: "C",
          text: "Tenaga ahli Indonesia sebaiknya tidak bekerja di luar negeri agar tidak kehilangan nasionalisme.",
        },
        {
          key: "D",
          text: "Pembangunan energi desa sepenuhnya bergantung pada bantuan luar negeri.",
        },
        {
          key: "E",
          text: "Nasionalisme cukup ditunjukkan melalui simbol dan perayaan hari besar nasional.",
        },
      ],
      "B"
    ),
    explanation:
      "Nasionalisme substantif diukur dari kontribusi nyata bagi kemajuan bangsa dan kesejahteraan rakyat Indonesia, termasuk melalui transfer pengetahuan oleh diaspora.",
  },
  {
    code: "TWK-022",
    subtest: "TWK",
    topic: "Bela Negara",
    prompt:
      "Serangan siber jenis ransomware menargetkan pusat data layanan kependudukan dan berpotensi melumpuhkan pelayanan publik nasional. Upaya Bela Negara preventif yang menjadi tanggung jawab setiap ASN pengguna sistem informasi pemerintah adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Menyerahkan seluruh aspek keamanan data kepada tim IT pusat tanpa perlu mengubah kebiasaan kerja.",
        },
        {
          key: "B",
          text: "Menerapkan disiplin keamanan informasi seperti autentikasi multifaktor, tidak sembarangan membuka tautan mencurigakan, dan menjaga kerahasiaan data negara.",
        },
        {
          key: "C",
          text: "Menyimpan seluruh salinan data kependudukan di perangkat pribadi agar aman jika server diserang.",
        },
        {
          key: "D",
          text: "Kembali menggunakan pencatatan kertas sepenuhnya untuk seluruh layanan publik.",
        },
        {
          key: "E",
          text: "Membagikan kata sandi akun kerja kepada seluruh rekan satu ruangan agar pekerjaan lebih cepat.",
        },
      ],
      "B"
    ),
    explanation:
      "Ancaman non-militer seperti serangan siber menuntut kesadaran bela negara berupa disiplin keamanan siber oleh seluruh aparatur negara. Menyimpan data di perangkat pribadi atau berbagi sandi justru memperbesar celah kebocoran.",
  },
  {
    code: "TWK-023",
    subtest: "TWK",
    topic: "Bela Negara",
    prompt:
      "Di wilayah perbatasan maritim Indonesia, marak praktik penangkapan ikan ilegal (illegal fishing) oleh kapal asing yang merusak ekosistem laut dan merugikan nelayan lokal. Bentuk partisipasi Bela Negara yang tepat bagi masyarakat pesisir dan nelayan adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Melakukan tindakan main hakim sendiri dengan menyerang kapal asing tersebut secara langsung.",
        },
        {
          key: "B",
          text: "Melaporkan keberadaan kapal asing ilegal kepada aparat pengawas kelautan/TNI AL serta menjaga kelestarian ekosistem laut secara berkelanjutan.",
        },
        {
          key: "C",
          text: "Menjual hasil tangkapan secara langsung di tengah laut kepada kapal asing karena harganya lebih tinggi.",
        },
        {
          key: "D",
          text: "Menggunakan alat tangkap peledak agar nelayan lokal tidak kalah bersaing.",
        },
        {
          key: "E",
          text: "Membiarkan aktivitas tersebut karena menjaga laut sepenuhnya tanggung jawab militer.",
        },
      ],
      "B"
    ),
    explanation:
      "Dalam Sistem Pertahanan dan Keamanan Rakyat Semesta (Sishankamrata), komponen pendukung (warga negara) berperan aktif melalui pelaporan dini kepada aparat berwenang dan menjaga sumber daya alam tanpa bertindak main hakim sendiri.",
  },
  {
    code: "TWK-024",
    subtest: "TWK",
    topic: "Bela Negara",
    prompt:
      "Bencana banjir bandang melanda sebagian wilayah kabupaten sehingga memutus jalur distribusi logistik. Seorang ASN yang sedang tidak bertugas di lokasi bencana berinisiatif menggalang bantuan resmi bersama rekan kantor dan ikut mendata kebutuhan pengungsi secara terkoordinasi dengan BPBD. Indikator nilai dasar Bela Negara yang paling menonjol dari tindakan tersebut adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Rela berkorban untuk bangsa dan negara serta solidaritas kemanusiaan terhadap sesama warga.",
        },
        {
          key: "B",
          text: "Penguasaan keterampilan militer dalam operasi penyelamatan darurat.",
        },
        {
          key: "C",
          text: "Kepatuhan administratif demi mendapatkan penghargaan kinerja tahunan.",
        },
        {
          key: "D",
          text: "Pengambilalihan kewenangan BPBD oleh instansi lain.",
        },
        {
          key: "E",
          text: "Pemenuhan kewajiban retribusi daerah saat masa tanggap darurat.",
        },
      ],
      "A"
    ),
    explanation:
      "Lima nilai dasar Bela Negara meliputi: cinta tanah air, sadar berbangsa dan bernegara, setia pada Pancasila, rela berkorban untuk bangsa dan negara, serta kemampuan awal bela negara. Membantu korban bencana secara sukarela dan terkoordinasi mencerminkan nilai rela berkorban.",
  },
  {
    code: "TWK-025",
    subtest: "TWK",
    topic: "Bela Negara",
    prompt:
      "Kepatuhan wajib pajak dalam melaporkan dan membayar pajak secara jujur sering dikaitkan dengan implementasi Bela Negara di bidang ekonomi. Alasan paling mendasar dari pernyataan tersebut adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Pajak hanya digunakan untuk membiayai pengadaan alat utama sistem persenjataan.",
        },
        {
          key: "B",
          text: "Penerimaan pajak menopang kedaulatan fiskal negara untuk membiayai pertahanan, pendidikan, kesehatan, dan pembangunan infrastruktur publik.",
        },
        {
          key: "C",
          text: "Pembayar pajak otomatis dibebaskan dari kewajiban mematuhi peraturan daerah lainnya.",
        },
        {
          key: "D",
          text: "Kepatuhan pajak semata-mata bertujuan menghindari denda administratif.",
        },
        {
          key: "E",
          text: "Pajak hanya dibebankan kepada aparatur sipil negara dan perusahaan milik negara.",
        },
      ],
      "B"
    ),
    explanation:
      "Kemandirian fiskal melalui pajak merupakan tulang punggung APBN yang menjaga keberlangsungan negara, pertahanan, dan kesejahteraan rakyat—esensi dari kesadaran berbangsa dan bernegara.",
  },
  {
    code: "TWK-026",
    subtest: "TWK",
    topic: "Bahasa Indonesia (Evaluasi & Refleksi Informasi)",
    prompt:
      'Bacalah teks berikut dengan cermat!\n\n"Program transisi energi bersih di sektor transportasi publik perkotaan mulai menunjukkan dampak positif terhadap penurunan emisi karbon. Namun, survei terbaru mengungkapkan bahwa tingkat perpindahan pengguna kendaraan pribadi ke angkutan umum baru mencapai delapan belas persen. Kendala utamanya bukan terletak pada harga tiket, melainkan integrasi antarmoda yang belum merata dari kawasan permukiman penyangga menuju pusat kota serta ketidakpastian jadwal kedatangan armada."\n\nBerdasarkan evaluasi teks di atas, rekomendasi kebijakan paling tepat untuk meningkatkan penggunaan angkutan umum adalah...',
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Menurunkan tarif tiket angkutan umum hingga gratis di seluruh rute pusat kota.",
        },
        {
          key: "B",
          text: "Memperluas konektivitas pengumpan (feeder) dari kawasan penyangga serta menjamin ketepatan jadwal operasional armada.",
        },
        {
          key: "C",
          text: "Mengganti seluruh bus berbahan bakar fosil dengan bus listrik tanpa mengubah rute.",
        },
        {
          key: "D",
          text: "Melarang penjualan kendaraan pribadi di seluruh wilayah perkotaan mulai tahun depan.",
        },
        {
          key: "E",
          text: "Mengurangi frekuensi perjalanan angkutan umum pada jam non-sibuk untuk menghemat anggaran.",
        },
      ],
      "B"
    ),
    explanation:
      "Teks secara eksplisit menyebut kendala utama bukan tarif tiket, melainkan integrasi antarmoda dari kawasan penyangga dan ketidakpastian jadwal. Maka solusi yang tepat menjawab akar masalah adalah memperkuat feeder/integrasi dan kepastian jadwal.",
  },
  {
    code: "TWK-027",
    subtest: "TWK",
    topic: "Bahasa Indonesia (Evaluasi & Refleksi Informasi)",
    prompt:
      'Bacalah kutipan laporan berikut!\n\n"Penggunaan aplikasi pelaporan kerusakan jalan berbasis partisipasi warga di Kota X meningkatkan jumlah laporan masuk hingga tiga kali lipat dalam enam bulan. Sayangnya, rata-rata waktu penyelesaian perbaikan di lapangan tetap bertahan di angka 21 hari. Akibatnya, sebagian warga menilai aplikasi tersebut hanya memindahkan antrean keluhan dari loket fisik ke layar gawai."\n\nSimpulan reflektif yang paling sesuai dengan isi kutipan di atas adalah...',
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Warga Kota X tidak antusias menggunakan aplikasi pelaporan digital.",
        },
        {
          key: "B",
          text: "Aplikasi pelaporan berhasil mempercepat perbaikan jalan hingga tiga kali lipat.",
        },
        {
          key: "C",
          text: "Digitalisasi kanal pengaduan belum efektif meningkatkan kepuasan publik jika tidak diimbangi perbaikan kapasitas tindak lanjut di lapangan.",
        },
        {
          key: "D",
          text: "Pemerintah Kota X sebaiknya menutup aplikasi pelaporan dan kembali ke loket fisik.",
        },
        {
          key: "E",
          text: "Kerusakan jalan di Kota X meningkat tiga kali lipat akibat faktor cuaca.",
        },
      ],
      "C"
    ),
    explanation:
      "Kutipan menunjukkan kontras antara lonjakan laporan digital dan lambatnya eksekusi perbaikan (tetap 21 hari). Refleksi yang tepat adalah teknologi pelaporan harus diikuti pembenahan proses bisnis/eksekusi di lapangan.",
  },
  {
    code: "TWK-028",
    subtest: "TWK",
    topic: "Bahasa Indonesia (Evaluasi & Refleksi Informasi)",
    prompt:
      'Perhatikan dua pernyataan berikut dalam sebuah artikel kebijakan publik:\n(1) "Seluruh desa yang menerima akses internet satelit pada 2025 mengalami peningkatan omzet UMKM sebesar 40 persen dalam satu bulan."\n(2) "Data evaluasi kementerian menunjukkan hanya 62 persen desa penerima akses internet yang telah memiliki pendampingan pemasaran digital, dan peningkatan omzet bervariasi antara 5 hingga 38 persen selama satu tahun."\n\nEvaluasi paling tepat terhadap konsistensi informasi kedua pernyataan di atas adalah...',
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Pernyataan (1) dan (2) saling mendukung karena sama-sama membuktikan internet langsung menaikkan omzet 40 persen.",
        },
        {
          key: "B",
          text: "Pernyataan (1) mengandung generalisasi berlebihan dan tidak sesuai dengan bukti empiris pada pernyataan (2).",
        },
        {
          key: "C",
          text: "Pernyataan (2) tidak relevan karena membahas pemasaran digital, bukan akses internet.",
        },
        {
          key: "D",
          text: "Pernyataan (1) lebih valid karena menyajikan angka tunggal yang mudah dipahami publik.",
        },
        {
          key: "E",
          text: "Kedua pernyataan membuktikan bahwa akses internet satelit tidak bermanfaat bagi UMKM desa.",
        },
      ],
      "B"
    ),
    explanation:
      "Pernyataan (1) mengklaim 'seluruh desa' naik '40% dalam satu bulan', sedangkan data evaluasi pada (2) menunjukkan rentang 5–38% dalam satu tahun dan bergantung pada pendampingan. Artinya pernyataan (1) over-generalisasi/tidak akurat.",
  },
  {
    code: "TWK-029",
    subtest: "TWK",
    topic: "Bahasa Indonesia (Kalimat Efektif)",
    prompt:
      "Perhatikan kalimat berikut:\n\"Dalam rapat evaluasi kinerja tahunan kemarin menyepakati bahwa seluruh unit kerja harus meningkatkan kualitas pelayanan publik secara berkelanjutan.\"\n\nPerbaikan kalimat agar menjadi kalimat efektif yang baku adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Menambahkan kata 'agar' setelah kata 'bahwa'.",
        },
        {
          key: "B",
          text: "Menghilangkan kata 'Dalam' di awal kalimat atau mengubah 'menyepakati' menjadi 'disepakati'.",
        },
        {
          key: "C",
          text: "Mengubah kata 'seluruh' menjadi 'semua para'.",
        },
        {
          key: "D",
          text: "Menghilangkan kata 'tahunan' dan 'secara berkelanjutan'.",
        },
        {
          key: "E",
          text: "Memindahkan kata 'kemarin' ke bagian paling akhir kalimat tanpa mengubah struktur lain.",
        },
      ],
      "B"
    ),
    explanation:
      "Kalimat asal kehilangan subjek karena diawali preposisi 'Dalam' sehingga frasa 'Dalam rapat...' menjadi keterangan, sementara predikatnya aktif ('menyepakati'). Menghapus 'Dalam' menjadikan 'Rapat evaluasi...' sebagai subjek, atau mengubah predikat menjadi pasif 'disepakati'.",
  },
  {
    code: "TWK-030",
    subtest: "TWK",
    topic: "Bahasa Indonesia (Kalimat Efektif)",
    prompt:
      "Manakah penggunaan ejaan, tanda baca, dan kata baku sesuai EYD V yang paling tepat untuk surat dinas pemerintah?",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Atas perhatian Bapak/Ibu, kami ucapkan terima kasih.",
        },
        {
          key: "B",
          text: "Kami menghimbau agar seluruh pegawai meng-upload laporan aktifitas sebelum hari Jum'at.",
        },
        {
          key: "C",
          text: "Analisa resiko sistim keamanan siber perlu segera di tindaklanjuti oleh tim tehnis.",
        },
        {
          key: "D",
          text: "Daftar nama-nama peserta yang lulus seleksi administrasi terlampir di bawah ini.",
        },
        {
          key: "E",
          text: "Dimohon kehadirannya pada rapat koordinasi di aula lantai 2, jam 09.00 WIB s/d selesai.",
        },
      ],
      "A"
    ),
    explanation:
      'Kalimat "Atas perhatian Bapak/Ibu, kami ucapkan terima kasih." baku dan sesuai EYD V ("terima kasih" dipisah, koma setelah keterangan di awal kalimat). Kalimat lainnya tidak baku karena kesalahan ejaan seperti "menghimbau" (seharusnya mengimbau), "aktifitas" (aktivitas), "Jum\'at" (Jumat), "analisa/resiko/sistim/tehnis" (analisis/risiko/sistem/teknis), "di tindaklanjuti" (ditindaklanjuti), pleonasme "Daftar nama-nama", serta "jam"/"s/d" (seharusnya pukul/s.d.).',
  },
];
