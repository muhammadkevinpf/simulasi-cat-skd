import { makeBinaryOptions, type SeedQuestion } from "./types";

/**
 * Bank Soal 3 (Tingkat Sulit / HOTS Lanjutan) — 30 Soal TWK (TWK-061 s.d. TWK-090)
 * Fokus: Studi kasus konflik norma konstitusi, dilema integritas berlapis,
 * geopolitik nasionalisme, ancaman hibrida bela negara, dan evaluasi literasi C5-C6.
 */
export const TWK_QUESTIONS_BATCH_3: SeedQuestion[] = [
  {
    code: "TWK-061",
    subtest: "TWK",
    topic: "Empat Konsensus Kebangsaan",
    prompt:
      "Sebuah peraturan daerah provinsi mengatur retribusi baru terhadap layanan perizinan telekomunikasi yang sebenarnya menjadi kewenangan pemerintah pusat berdasarkan undang-undang. Ketika sekelompok pelaku usaha hendak menguji keabsahan peraturan daerah tersebut secara konstitusional, lembaga peradilan yang berwenang melakukan uji materiil beserta dasar kewenangannya adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Mahkamah Konstitusi, karena seluruh sengketa peraturan perundang-undangan merupakan objek uji konstitusionalitas.",
        },
        {
          key: "B",
          text: "Mahkamah Agung, karena berwenang menguji peraturan perundang-undangan di bawah undang-undang terhadap undang-undang.",
        },
        {
          key: "C",
          text: "Pengadilan Tata Usaha Negara, karena peraturan daerah diterbitkan oleh pejabat tata usaha negara daerah.",
        },
        {
          key: "D",
          text: "Dewan Perwakilan Daerah, karena memiliki fungsi pengawasan atas pelaksanaan otonomi daerah.",
        },
        {
          key: "E",
          text: "Kementerian Dalam Negeri melalui putusan yudisial yang bersifat final dan mengikat.",
        },
      ],
      "B"
    ),
    explanation:
      "Berdasarkan Pasal 24A ayat (1) UUD NRI Tahun 1945, Mahkamah Agung berwenang menguji peraturan perundang-undangan di bawah undang-undang (termasuk Perda, PP, Perpres) terhadap undang-undang. Mahkamah Konstitusi hanya menguji undang-undang terhadap UUD 1945.",
  },
  {
    code: "TWK-062",
    subtest: "TWK",
    topic: "Empat Konsensus Kebangsaan",
    prompt:
      "Dalam sebuah forum penyusunan kebijakan tata ruang kota, pemerintah menghadapi dilema: memperluas kawasan industri strategis demi pertumbuhan ekonomi dan lapangan kerja, atau mempertahankan lahan resapan air yang melindungi ribuan warga pinggiran sungai dari banjir tahunan. Jika dianalisis secara holistik berdasarkan kesatuan sila-sila Pancasila, keputusan paling konstitusional adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Memilih perluasan kawasan industri sepenuhnya karena peningkatan PAD otomatis menyejahterakan seluruh warga.",
        },
        {
          key: "B",
          text: "Menerapkan pembangunan berkelanjutan dengan merelokasi zona industri ke lahan non-resapan melalui musyawarah terbuka sehingga hak keselamatan warga dan keadilan ekonomi sama-sama terlindungi.",
        },
        {
          key: "C",
          text: "Menghentikan seluruh kegiatan investasi industri di wilayah kota secara permanen.",
        },
        {
          key: "D",
          text: "Membangun kawasan industri di lahan resapan dengan syarat perusahaan memberi bantuan sembako setiap kali banjir terjadi.",
        },
        {
          key: "E",
          text: "Menentukan pilihan semata-mata melalui pemungutan suara daring warga di pusat kota yang tidak terdampak banjir.",
        },
      ],
      "B"
    ),
    explanation:
      "Sila-sila Pancasila merupakan satu kesatuan organis (hierarkis-piramidal). Hak hidup dan keselamatan warga (sila 2) tidak boleh dikorbankan demi pertumbuhan ekonomi semata; pembangunan ekonomi (sila 5) harus ditempuh lewat musyawarah inklusif (sila 4) yang berkelanjutan.",
  },
  {
    code: "TWK-063",
    subtest: "TWK",
    topic: "Empat Konsensus Kebangsaan",
    prompt:
      "Pasal 28J ayat (2) UUD NRI Tahun 1945 menjadi landasan pembatasan pelaksanaan hak asasi manusia di Indonesia. Apabila pemerintah daerah menerbitkan aturan pembatasan jam operasional ruang publik saat kondisi darurat wabah menular, syarat konstitusional agar pembatasan tersebut sah dan tidak sewenang-wenang adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Cukup ditetapkan melalui imbauan lisan kepala daerah agar cepat berlaku di lapangan.",
        },
        {
          key: "B",
          text: "Ditetapkan berdasarkan undang-undang secara proporsional dengan tujuan semata-mata menjamin pengakuan hak orang lain, keselamatan publik, dan ketertiban umum dalam masyarakat demokratis.",
        },
        {
          key: "C",
          text: "Berlaku permanen tanpa batas waktu agar masyarakat terbiasa disiplin meskipun wabah telah berakhir.",
        },
        {
          key: "D",
          text: "Diterapkan lebih ketat hanya kepada kelompok warga pendatang untuk mempermudah pengawasan.",
        },
        {
          key: "E",
          text: "Membekukan seluruh hak konstitusional warga termasuk hak memperoleh keadilan hukum.",
        },
      ],
      "B"
    ),
    explanation:
      "Pasal 28J ayat (2) mensyaratkan pembatasan HAM harus ditetapkan dengan undang-undang, proporsional, non-diskriminatif, dan hanya demi menjamin hak orang lain serta memenuhi tuntutan adil sesuai pertimbangan moral, keamanan, dan ketertiban umum.",
  },
  {
    code: "TWK-064",
    subtest: "TWK",
    topic: "Empat Konsensus Kebangsaan",
    prompt:
      "Dalam praktik ketatanegaraan NKRI, pemerintah daerah memiliki kewenangan mengelola urusan konkuren seperti pendidikan menengah dan kesehatan, tetapi tidak berwenang menjalin perjanjian pertahanan militer dengan negara asing. Dasar konstitusional pembagian kewenangan tersebut adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Urusan pertahanan, keamanan, politik luar negeri, yustisi, moneter/fiskal nasional, dan agama merupakan urusan pemerintahan absolut milik pemerintah pusat.",
        },
        {
          key: "B",
          text: "Pemerintah daerah dilarang melakukan kerja sama luar negeri dalam bentuk apa pun termasuk kerja sama kota kembar (sister city).",
        },
        {
          key: "C",
          text: "Kewenangan pemerintah pusat hanya berlaku apabila pemerintah daerah tidak memiliki anggaran yang cukup.",
        },
        {
          key: "D",
          text: "Setiap provinsi berwenang membentuk pasukan keamanan sendiri selama disetujui DPRD setempat.",
        },
        {
          key: "E",
          text: "Otonomi daerah di Indonesia menganut asas negara federal sehingga kedaulatan terbagi antara pusat dan daerah.",
        },
      ],
      "A"
    ),
    explanation:
      "Dalam UU Pemerintahan Daerah (turunan Pasal 18 UUD 1945), terdapat 6 urusan pemerintahan absolut yang sepenuhnya menjadi kewenangan Pemerintah Pusat: politik luar negeri, pertahanan, keamanan, yustisi, moneter/fiskal nasional, dan agama. Adapun kerja sama non-pertahanan seperti sister city tetap dimungkinkan dengan persetujuan pusat.",
  },
  {
    code: "TWK-065",
    subtest: "TWK",
    topic: "Empat Konsensus Kebangsaan",
    prompt:
      "Sebuah kelompok masyarakat menolak pembangunan menara pemancar telekomunikasi di desanya karena hoaks kesehatan, padahal fasilitas tersebut vital untuk akses pendidikan daring dan layanan kesehatan jarak jauh bagi tiga desa sekitar. Sebagai pejabat daerah yang berpegang pada Empat Konsensus Kebangsaan, pendekatan penyelesaian yang paling tepat adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Menggunakan aparat keamanan untuk memaksa pembangunan tanpa perlu mendengar keberatan warga.",
        },
        {
          key: "B",
          text: "Menghadirkan ahli independen dalam forum musyawarah warga guna mengedukasi keamanan radiasi berbasis bukti ilmiah, mendengarkan aspirasi lokasi alternatif yang aman, dan mencapai kesepakatan bersama demi kemaslahatan umum.",
        },
        {
          key: "C",
          text: "Membatalkan pembangunan selamanya sehingga ketiga desa tetap tanpa jaringan telekomunikasi.",
        },
        {
          key: "D",
          text: "Memberi uang kompensasi diam-diam kepada tokoh penolak agar tidak menghalangi proyek.",
        },
        {
          key: "E",
          text: "Membiarkan perusahaan telekomunikasi bernegosiasi sendiri tanpa pendampingan pemerintah daerah.",
        },
      ],
      "B"
    ),
    explanation:
      "Penyelesaian konflik publik berbasis Pancasila menggabungkan musyawarah inklusif (sila 4), keterbukaan berbasis ilmu pengetahuan, dan orientasi keadilan sosial bagi seluruh warga tiga desa (sila 5) tanpa koersi maupun praktik suap.",
  },
  {
    code: "TWK-066",
    subtest: "TWK",
    topic: "Empat Konsensus Kebangsaan",
    prompt:
      "Konsep 'Bhineka Tunggal Ika' yang diambil dari Kitab Sutasoma karya Mpu Tantular awalnya merujuk pada kerukunan umat Hindu-Siwa dan Buddha pada masa Majapahit. Dalam konteks masyarakat multikultural Indonesia tahun 2026 yang menghadapi polarisasi algoritmik media sosial, relevansi filosofis paling dalam dari semboyan tersebut adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Mengharuskan seluruh kelompok masyarakat melebur identitas kulturalnya menjadi satu budaya tunggal yang seragam.",
        },
        {
          key: "B",
          text: "Mengakui keberagaman identitas sebagai realitas autentik sekaligus menjadikannya modal kolaborasi kebangsaan di bawah kesepakatan nilai konstitusional bersama.",
        },
        {
          key: "C",
          text: "Memisahkan ruang hidup tiap komunitas budaya agar tidak terjadi pergesekan nilai.",
        },
        {
          key: "D",
          text: "Menganggap perbedaan pandangan politik sebagai ancaman yang harus dilarang di ruang digital.",
        },
        {
          key: "E",
          text: "Menjadikan toleransi sebatas sikap pasif saling mengabaikan tanpa komunikasi lintas kelompok.",
        },
      ],
      "B"
    ),
    explanation:
      "Bhinneka Tunggal Ika menolak baik asimilasi paksa (penyeragaman) maupun segregasi (pengotakan). Esensinya adalah persatuan yang menghargai keunikan identitas sambil mengikatnya dalam nilai konstitusi bersama.",
  },
  {
    code: "TWK-067",
    subtest: "TWK",
    topic: "Empat Konsensus Kebangsaan",
    prompt:
      "Mengapa mekanisme perubahan UUD NRI Tahun 1945 (Pasal 37) mensyaratkan usulan minimal 1/3 anggota MPR, kehadiran minimal 2/3 anggota MPR, dan persetujuan sekurang-kurangnya 50% + 1 dari seluruh anggota MPR, serta mengecualikan bentuk Negara Kesatuan Republik Indonesia?",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Agar konstitusi tidak mudah diubah secara impulsif demi kepentingan politik sesaat, sekaligus menjaga konsensus fundamental keutuhan NKRI.",
        },
        {
          key: "B",
          text: "Agar Presiden dapat mengubah pasal-pasal UUD melalui Peraturan Pemerintah Pengganti Undang-Undang.",
        },
        {
          key: "C",
          text: "Agar generasi mendatang sama sekali tidak memiliki hak menyesuaikan aturan ketatanegaraan dengan perkembangan zaman.",
        },
        {
          key: "D",
          text: "Karena seluruh pasal dalam UUD 1945 bersifat sementara dan harus diperbarui setiap lima tahun.",
        },
        {
          key: "E",
          text: "Untuk mempercepat proses legislasi harian agar setara dengan penyusunan undang-undang biasa.",
        },
      ],
      "A"
    ),
    explanation:
      "Sifat konstitusi yang cukup ketat (rigid) melindungi hukum dasar negara dari perubahan pragmatis jangka pendek, sementara ayat (5) Pasal 37 mengunci bentuk NKRI sebagai konsensus final yang tidak dapat diubah.",
  },
  {
    code: "TWK-068",
    subtest: "TWK",
    topic: "Integritas ASN",
    prompt:
      "Seorang pejabat pengadaan tidak menerima uang tunai dari rekanan tender, tetapi menyetujui tawaran rekanan untuk membiayai biaya pendidikan pascasarjana anak pejabat tersebut di luar negeri melalui 'beasiswa yayasan' yang dananya ternyata bersumber dari perusahaan rekanan. Secara hukum antikorupsi dan etika integritas ASN, praktik ini dikategorikan sebagai...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Bantuan filantropi pendidikan yang sah karena diberikan kepada anggota keluarga, bukan langsung kepada pejabat.",
        },
        {
          key: "B",
          text: "Gratifikasi terselubung/suap tidak langsung (indirect bribery) melalui pihak terafiliasi yang mengandung konflik kepentingan jabatan.",
        },
        {
          key: "C",
          text: "Pelanggaran administratif ringan yang cukup diselesaikan dengan mengembalikan sebagian biaya setelah lulus.",
        },
        {
          key: "D",
          text: "Penghargaan prestasi akademik biasa sepanjang nilai seleksi anak tersebut memenuhi syarat kampus.",
        },
        {
          key: "E",
          text: "Hal yang wajar selama pejabat tidak mengubah nilai teknis tender secara terang-terangan.",
        },
      ],
      "B"
    ),
    explanation:
      "Gratifikasi/suap tetap melanggar hukum meskipun disalurkan secara tidak langsung melalui keluarga, yayasan cangkang, atau bentuk non-tunai (beasiswa/fasilitas) bila berasal dari pihak yang berurusan dengan jabatan pejabat tersebut.",
  },
  {
    code: "TWK-069",
    subtest: "TWK",
    topic: "Integritas ASN",
    prompt:
      "Dalam keadaan tanggap darurat bencana alam, regulasi pengadaan barang/jasa memberikan diskresi percepatan melalui penunjukan langsung agar bantuan segera tiba bagi korban. Potensi celah korupsi terbesar yang wajib diantisipasi oleh PPK berintegritas dalam situasi darurat tersebut adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Menunda penyaluran bantuan hingga seluruh proses lelang reguler 30 hari selesai agar aman dari audit.",
        },
        {
          key: "B",
          text: "Penggelembungan harga (mark-up), penurunan spesifikasi mutu logistik, serta pengadaan fiktif; sehingga percepatan tetap wajib disertai pembanding harga pasar wajar, dokumentasi riil, dan audit pascadarurat.",
        },
        {
          key: "C",
          text: "Menghapus seluruh bukti kwitansi pembelian karena kondisi darurat membebaskan pejabat dari pertanggungjawaban keuangan.",
        },
        {
          key: "D",
          text: "Memilih perusahaan milik kerabat sendiri karena dianggap paling mudah dihubungi saat darurat.",
        },
        {
          key: "E",
          text: "Membagikan dana tunai langsung tanpa pencatatan penerima agar tidak memakan waktu administrasi.",
        },
      ],
      "B"
    ),
    explanation:
      "Diskresi pengadaan darurat mempercepat prosedur demi kemanusiaan, bukan menghapus prinsip akuntabilitas. Pencegahan mark-up dan fiktif dilakukan melalui kewajaran harga, bukti serah terima riil, dan pendampingan aparat pengawas (APIP/BPKP).",
  },
  {
    code: "TWK-070",
    subtest: "TWK",
    topic: "Integritas ASN",
    prompt:
      "Seorang pegawai junior menemukan indikasi manipulasi data penerimaan retribusi oleh bendahara senior yang memiliki kedekatan personal dengan kepala unit. Pegawai junior khawatir mengalami intimidasi atau mutasi balasan apabila melapor. Mekanisme berintegritas yang paling tepat ditempuh dalam tata kelola pemerintahan modern adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Diam dan membiarkan praktik tersebut sampai ia sendiri dipindah ke unit lain.",
        },
        {
          key: "B",
          text: "Mengumpulkan bukti dokumen yang valid secara sah lalu melaporkannya melalui Sistem Pelaporan Pelanggaran (Whistleblowing System) Inspektorat/KPK yang menjamin kerahasiaan identitas dan perlindungan pelapor.",
        },
        {
          key: "C",
          text: "Menyebarkan akun anonim di media sosial berisi tuduhan tanpa bukti audit yang jelas.",
        },
        {
          key: "D",
          text: "Mengonfrontasi langsung bendahara dan kepala unit tanpa membawa data pendukung apa pun.",
        },
        {
          key: "E",
          text: "Meminta sebagian hasil retribusi sebagai syarat untuk tutup mulut.",
        },
      ],
      "B"
    ),
    explanation:
      "Whistleblowing System (WBS) resmi Inspektorat/APIP atau KPK dirancang khusus untuk melindungi identitas pelapor dari tindakan balasan (retaliation) sekaligus memastikan tindak lanjut berbasis bukti sah secara hukum.",
  },
  {
    code: "TWK-071",
    subtest: "TWK",
    topic: "Integritas ASN",
    prompt:
      "Seorang analis kebijakan di kementerian yang baru pensiun dini langsung direkrut oleh perusahaan konsultan swasta untuk melobi unit lamanya agar meloloskan izin proyek dengan memanfaatkan informasi rahasia hasil rapat internal yang pernah ia ikuti semasa menjabat. Risiko tata kelola yang dilanggar dalam fenomena 'revolving door' ini adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Tidak ada pelanggaran karena yang bersangkutan sudah tidak berstatus ASN aktif.",
        },
        {
          key: "B",
          text: "Penyalahgunaan informasi rahasia jabatan dan konflik kepentingan pascajabatan (post-employment conflict of interest) yang merusak keadilan persaingan usaha dan integritas birokrasi.",
        },
        {
          key: "C",
          text: "Pelanggaran aturan cuti tahunan aparatur sipil negara.",
        },
        {
          key: "D",
          text: "Hak asasi mantan pegawai untuk bebas memanfaatkan seluruh dokumen negara demi karier barunya.",
        },
        {
          key: "E",
          text: "Efisiensi komunikasi antara sektor publik dan sektor swasta.",
        },
      ],
      "B"
    ),
    explanation:
      "Kewajiban menjaga rahasia negara/jabatan dan masa jeda (cooling-off period) terhadap konflik kepentingan tetap mengikat mantan pejabat agar informasi internal negara tidak diperjualbelikan untuk keuntungan korporasi tertentu.",
  },
  {
    code: "TWK-072",
    subtest: "TWK",
    topic: "Integritas ASN",
    prompt:
      "Dalam pembangunan budaya integritas organisasi, mengapa sanksi hukum yang berat semata sering kali belum cukup menghilangkan praktik korupsi kecil (petty corruption) di loket-loket layanan?",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Karena korupsi kecil tidak diatur di dalam peraturan disiplin ASN maupun undang-undang.",
        },
        {
          key: "B",
          text: "Karena pencegahan korupsi menuntut pendekatan tiga pilar serentak: perbaikan sistem layanan transparan (menutup peluang), keteladanan kepemimpinan & internalisasi nilai integritas, serta penegakan sanksi yang konsisten tanpa pandang bulu.",
        },
        {
          key: "C",
          text: "Karena masyarakat Indonesia secara budaya menyukai praktik pungutan liar.",
        },
        {
          key: "D",
          text: "Karena gaji aparatur negara tidak mungkin diawasi oleh sistem perbankan.",
        },
        {
          key: "E",
          text: "Karena penindakan hukum sebaiknya dihapus dan diganti imbauan moral semata.",
        },
      ],
      "B"
    ),
    explanation:
      "Berdasarkan teori Fraud Triangle (tekanan, peluang, rasionalisasi) dan strategi KPK (Trident: Pendidikan, Pencegahan/Perbaikan Sistem, Penindakan), sanksi tanpa pembenahan sistem transparan dan keteladanan budaya integritas tetap menyisakan peluang pelanggaran.",
  },
  {
    code: "TWK-073",
    subtest: "TWK",
    topic: "Integritas ASN",
    prompt:
      "Seorang kepala dinas secara konsisten menolak fasilitas pengawalan berlebihan dan perjalanan dinas kelas bisnis yang tidak mendesak, serta memublikasikan realisasi anggaran dinasnya secara terbuka di portal publik setiap triwulan. Perilaku tersebut mencerminkan dimensi integritas kepemimpinan berupa...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Kesederhanaan, keteladanan (tone from the top), serta akuntabilitas dan transparansi pengelolaan anggaran publik.",
        },
        {
          key: "B",
          text: "Pelanggaran standar protokol resmi bagi seluruh pejabat eselon di daerah.",
        },
        {
          key: "C",
          text: "Upaya membatasi hak kesejahteraan pegawai melalui pemotongan anggaran layanan.",
        },
        {
          key: "D",
          text: "Pencitraan semata karena laporan anggaran seharusnya bersifat rahasia dari masyarakat.",
        },
        {
          key: "E",
          text: "Ketidakefektifan koordinasi pimpinan dengan DPRD setempat.",
        },
      ],
      "A"
    ),
    explanation:
      "Keteladanan pimpinan (tone from the top), hidup sederhana, dan keterbukaan informasi anggaran adalah instrumen paling kuat menumbuhkan kepercayaan publik dan budaya antikorupsi di seluruh jajaran.",
  },
  {
    code: "TWK-074",
    subtest: "TWK",
    topic: "Nasionalisme",
    prompt:
      "Di era ekonomi data global, banyak perusahaan platform asing mengumpulkan data perilaku konsumen dan sumber daya genetik hayati Indonesia secara masif tanpa skema pembagian manfaat yang adil bagi riset nasional. Respons kebijakan berbasis nasionalisme konstitusional di era digital yang paling tepat adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Memutus total konektivitas internet Indonesia dari jaringan global agar tidak ada data keluar.",
        },
        {
          key: "B",
          text: "Menegakkan kedaulatan data melalui regulasi pelindungan data pribadi, tata kelola transfer data lintas batas yang setara, serta memperkuat ekosistem riset dan pusat data nasional.",
        },
        {
          key: "C",
          text: "Membiarkan arus data tanpa regulasi apa pun agar perusahaan asing bebas berinvestasi.",
        },
        {
          key: "D",
          text: "Melarang seluruh peneliti Indonesia bekerja sama dengan lembaga riset internasional.",
        },
        {
          key: "E",
          text: "Menjual seluruh basis data kependudukan kepada investor asing untuk menambah pendapatan negara.",
        },
      ],
      "B"
    ),
    explanation:
      "Nasionalisme abad ke-21 mencakup kedaulatan data dan kekayaan hayati (bio-sovereignty) melalui regulasi yang adil, kemitraan setara, dan penguatan kapasitas infrastruktur digital nasional tanpa mengisolasi diri.",
  },
  {
    code: "TWK-075",
    subtest: "TWK",
    topic: "Nasionalisme",
    prompt:
      "Indonesia menganut prinsip politik luar negeri 'bebas aktif' sebagaimana diamanatkan Pembukaan UUD 1945 untuk ikut melaksanakan ketertiban dunia. Ketika terjadi rivalitas geopolitik dan perang dagang antara dua blok kekuatan besar dunia, sikap diplomasi Indonesia yang paling mencerminkan nasionalisme bebas aktif adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Bergabung secara permanen ke dalam pakta militer salah satu blok besar demi keamanan.",
        },
        {
          key: "B",
          text: "Menjaga otonomi strategis dengan tidak memihak blok militer mana pun, menjalin kerja sama ekonomi yang saling menguntungkan bagi kepentingan nasional, serta aktif mendorong perdamaian dan multilateralisme.",
        },
        {
          key: "C",
          text: "Bersikap pasif dan menarik diri dari seluruh forum kerja sama internasional seperti ASEAN dan PBB.",
        },
        {
          key: "D",
          text: "Menghentikan seluruh kegiatan ekspor dan impor dengan negara-negara yang sedang berkonflik.",
        },
        {
          key: "E",
          text: "Menyerahkan arah kebijakan perdagangan luar negeri sepenuhnya pada keputusan negara donor terbesar.",
        },
      ],
      "B"
    ),
    explanation:
      "'Bebas' berarti menentukan sikap secara mandiri berdasarkan kepentingan nasional tanpa terikat pakta militer blok tertentu; 'Aktif' berarti berperan nyata memperjuangkan perdamaian dunia dan keadilan ekonomi global.",
  },
  {
    code: "TWK-076",
    subtest: "TWK",
    topic: "Nasionalisme",
    prompt:
      "Fenomena brain drain (hijrahnya talenta ilmuwan dan insinyur terbaik ke luar negeri) kerap menjadi kekhawatiran menjelang Indonesia Emas 2045. Strategi kebangsaan yang paling konstruktif dan menghormati hak warga negara dalam menyikapi fenomena ini adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Mencabut kewarganegaraan setiap lulusan perguruan tinggi yang bekerja di perusahaan luar negeri.",
        },
        {
          key: "B",
          text: "Membangun ekosistem riset, meritokrasi karier, dan insentif inovasi yang kompetitif di dalam negeri sembari melibatkan jaringan diaspora dalam kolaborasi strategis (brain gain / brain circulation).",
        },
        {
          key: "C",
          text: "Menghentikan program beasiswa pendidikan tinggi ke luar negeri secara menyeluruh.",
        },
        {
          key: "D",
          text: "Memaksa seluruh diaspora pulang tanpa memperbaiki iklim riset dan kesempatan kerja domestik.",
        },
        {
          key: "E",
          text: "Mengabaikan pengembangan SDM teknologi karena Indonesia cukup mengandalkan ekspor komoditas mentah.",
        },
      ],
      "B"
    ),
    explanation:
      "Mengubah brain drain menjadi brain circulation dilakukan dengan membenahi ekosistem inovasi & meritokrasi di tanah air sehingga talenta tertarik kembali atau berkolaborasi nyata membangun Indonesia.",
  },
  {
    code: "TWK-077",
    subtest: "TWK",
    topic: "Nasionalisme",
    prompt:
      "Keputusan para pendiri bangsa pada 18 Agustus 1945 untuk menyepakati rumusan sila pertama Pancasila 'Ketuhanan Yang Maha Esa' menunjukkan kearifan kenegarawanan tingkat tinggi. Pelajaran nasionalisme paling berharga dari peristiwa sejarah tersebut bagi pengambil kebijakan masa kini adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Kepentingan kelompok mayoritas selalu harus didahulukan tanpa perlu mempertimbangkan daerah lain.",
        },
        {
          key: "B",
          text: "Kerelaan berjiwa besar melampaui ego golongan demi menjaga persatuan dan keutuhan seluruh wilayah bangsa Indonesia dari Sabang sampai Merauke.",
        },
        {
          key: "C",
          text: "Keputusan kenegaraan sebaiknya diambil tanpa mendengarkan keberatan perwakilan daerah timur.",
        },
        {
          key: "D",
          text: "Nilai agama tidak lagi memiliki tempat dalam kehidupan berbangsa dan bernegara.",
        },
        {
          key: "E",
          text: "Konsensus sejarah tidak perlu dijadikan rujukan lagi dalam perumusan kebijakan modern.",
        },
      ],
      "B"
    ),
    explanation:
      "Kompromi luhur para pendiri bangsa pada 18 Agustus 1945 menjadi teladan abadi tentang kenegarawanan: mengutamakan integrasi nasional dan keutuhan NKRI di atas aspirasi sektoral.",
  },
  {
    code: "TWK-078",
    subtest: "TWK",
    topic: "Nasionalisme",
    prompt:
      "Ketimpangan kualitas infrastruktur digital dan pendidikan antara kawasan perkotaan besar dan wilayah kepulauan terluar berpotensi melemahkan rasa kebangsaan apabila dibiarkan berlarut-larut. Mengapa pemerataan pembangunan fisik dan digital merupakan instrumen vital penguatan nasionalisme?",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Karena rasa memiliki terhadap NKRI tumbuh kuat apabila seluruh warga di berbagai penjuru negeri merasakan kehadiran negara dan keadilan kesempatan secara nyata.",
        },
        {
          key: "B",
          text: "Karena nasionalisme hanya muncul di wilayah yang memiliki gedung pencakar langit.",
        },
        {
          key: "C",
          text: "Karena pembangunan di daerah perbatasan tidak memerlukan partisipasi masyarakat lokal.",
        },
        {
          key: "D",
          text: "Karena pemerataan infrastruktur menghapus perbedaan bahasa dan adat istiadat daerah.",
        },
        {
          key: "E",
          text: "Karena daerah perkotaan tidak lagi membutuhkan pemeliharaan fasilitas publik.",
        },
      ],
      "A"
    ),
    explanation:
      "Nasionalisme sipil (civic nationalism) diperkokoh oleh keadilan sosial dan kehadiran nyata negara di seluruh wilayah, sehingga tidak muncul rasa keterasingan di daerah perbatasan/terluar.",
  },
  {
    code: "TWK-079",
    subtest: "TWK",
    topic: "Bela Negara",
    prompt:
      "Serangan 'ancaman hibrida' modern sering memadukan serangan siber terhadap infrastruktur energi/keuangan dengan kampanye disinformasi terkoordinasi di media sosial untuk memicu kepanikan dan ketidakpercayaan publik terhadap negara. Strategi Bela Negara terpadu yang paling tepat bagi ekosistem birokrasi sipil adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Menyerahkan seluruh respons kepada satuan tempur militer tanpa keterlibatan kementerian sipil.",
        },
        {
          key: "B",
          text: "Memperkuat ketahanan siber instansi, menerapkan protokol komunikasi krisis yang cepat dan transparan, serta melatih literasi informasi publik agar masyarakat tidak mudah terprovokasi.",
        },
        {
          key: "C",
          text: "Menutup seluruh informasi resmi pemerintah agar tidak diketahui media massa.",
        },
        {
          key: "D",
          text: "Menyebarkan kontra-hoaks tandingan yang juga bersifat manipulatif.",
        },
        {
          key: "E",
          text: "Menonaktifkan layanan publik digital secara permanen setiap kali muncul rumor.",
        },
      ],
      "B"
    ),
    explanation:
      "Menghadapi ancaman hibrida memerlukan pertahanan nirmiliter yang tangguh: kesiapsiagaan siber (BSSN/CSIRT), komunikasi krisis berbasis fakta yang cepat dan transparan, serta ketangguhan literasi publik.",
  },
  {
    code: "TWK-080",
    subtest: "TWK",
    topic: "Bela Negara",
    prompt:
      "Dalam Sistem Pertahanan dan Keamanan Rakyat Semesta (Sishankamrata) sebagaimana diatur dalam Pasal 30 UUD 1945 dan UU PSDN, perbedaan peran antara Komponen Utama, Komponen Cadangan, dan Komponen Pendukung yang tepat adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "TNI sebagai Komponen Utama pertahanan; warga negara sukarela terlatih sebagai Komponen Cadangan yang dimobilisasi saat darurat; serta sumber daya nasional/warga sesuai profesi sebagai Komponen Pendukung.",
        },
        {
          key: "B",
          text: "Seluruh ASN otomatis berstatus militer aktif setiap hari kerja sebagai Komponen Utama.",
        },
        {
          key: "C",
          text: "Komponen Cadangan bersifat wajib militer mutlak bagi seluruh warga negara berusia di atas 17 tahun dalam masa damai.",
        },
        {
          key: "D",
          text: "Komponen Pendukung hanya terdiri atas perusahaan pembuat senjata api.",
        },
        {
          key: "E",
          text: "Polri dan TNI tidak memiliki pembagian fungsi antara pertahanan negara dan keamanan/ketertiban masyarakat.",
        },
      ],
      "A"
    ),
    explanation:
      "Sesuai UUD 1945 Pasal 30 dan UU No. 23 Tahun 2019 (PSDN), TNI adalah komponen utama pertahanan, Komponen Cadangan bersifat sukarela dan terlatih untuk memperkuat komponen utama saat mobilisasi, dan Komponen Pendukung mencakup seluruh sumber daya nasional yang meningkatkan kekuatan keduanya.",
  },
  {
    code: "TWK-081",
    subtest: "TWK",
    topic: "Bela Negara",
    prompt:
      "Ketergantungan tinggi suatu negara pada impor bahan bakar fosil dan bahan baku obat-obatan strategis dapat menjadi kerentanan serius saat terjadi krisis geopolitik global. Upaya pengembangan energi terbarukan lokal dan kemandirian bahan baku farmasi nasional termasuk dimensi Bela Negara karena...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Membangun ketahanan energi dan ketahanan kesehatan nasional sehingga kedaulatan serta keselamatan rakyat tidak mudah tersandera guncangan pasokan global.",
        },
        {
          key: "B",
          text: "Menghilangkan kebutuhan terhadap diplomasi kesehatan internasional seperti WHO.",
        },
        {
          key: "C",
          text: "Mengalihkan seluruh anggaran pertahanan militer ke sektor farmasi.",
        },
        {
          key: "D",
          text: "Melarang total penggunaan teknologi medis modern dari luar negeri.",
        },
        {
          key: "E",
          text: "Hanya relevan bagi kementerian yang bergerak di bidang industri pertambangan.",
        },
      ],
      "A"
    ),
    explanation:
      "Ketahanan energi, pangan, dan kesehatan merupakan pilar pertahanan nirmiliter agar negara tetap berdaulat dan mampu melindungi warga negara dalam situasi krisis global maupun embargo.",
  },
  {
    code: "TWK-082",
    subtest: "TWK",
    topic: "Bela Negara",
    prompt:
      "Seorang arsiparis pemerintah menemukan bahwa beberapa peta batas administratif bersejarah dan arsip perjanjian wilayah lama di gudang instansi mulai rusak akibat kelembapan. Ia segera mengusulkan restorasi dan digitalisasi arsip vital tersebut dengan enkripsi standar nasional. Mengapa tindakan ini bernilai strategis bagi Bela Negara?",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Karena arsip wilayah dan perjanjian negara merupakan bukti hukum autentik kedaulatan serta memori kolektif bangsa yang menjaga kepentingan NKRI di tingkat nasional maupun internasional.",
        },
        {
          key: "B",
          text: "Karena digitalisasi arsip hanya bertujuan mengosongkan ruang gudang kantor.",
        },
        {
          key: "C",
          text: "Karena arsip lama dapat dijual kepada kolektor sejarah untuk menambah kas daerah.",
        },
        {
          key: "D",
          text: "Karena arsiparis wajib memusnahkan seluruh dokumen fisik berusia di atas sepuluh tahun.",
        },
        {
          key: "E",
          text: "Karena peta batas administratif tidak memiliki kekuatan pembuktian apa pun.",
        },
      ],
      "A"
    ),
    explanation:
      "Penyelamatan arsip vital negara (termasuk bukti hukum batas wilayah dan perjanjian bersejarah) merupakan bentuk pengabdian sesuai profesi yang secara langsung menjaga kedaulatan hukum dan memori kolektif NKRI.",
  },
  {
    code: "TWK-083",
    subtest: "TWK",
    topic: "Bela Negara",
    prompt:
      "Di sebuah wilayah rawan gempa dan tsunami, seorang ASN bidang tata ruang menolak meloloskan rekomendasi pembangunan permukiman padat di zona merah sesar aktif meskipun proyek tersebut dijanjikan akan mendongkrak investasi daerah secara cepat. Sikap tersebut selaras dengan nilai Bela Negara karena...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Melindungi keselamatan jiwa warga negara dari risiko bencana merupakan wujud tanggung jawab konstitusional negara melindungi segenap bangsa Indonesia.",
        },
        {
          key: "B",
          text: "Menolak seluruh bentuk investasi properti di daerah rawan bencana tanpa solusi zona aman.",
        },
        {
          key: "C",
          text: "Mengutamakan kekakuan birokrasi di atas kebutuhan tempat tinggal masyarakat.",
        },
        {
          key: "D",
          text: "Menghindari beban kerja tambahan dalam proses pemeriksaan dokumen lingkungan.",
        },
        {
          key: "E",
          text: "Memindahkan tanggung jawab mitigasi bencana sepenuhnya kepada masyarakat.",
        },
      ],
      "A"
    ),
    explanation:
      "Mitigasi bencana melalui kepatuhan tata ruang melindungi keselamatan jiwa warga—implementasi langsung amanat Pembukaan UUD 1945 'melindungi segenap bangsa Indonesia' terhadap ancaman bencana alam.",
  },
  {
    code: "TWK-084",
    subtest: "TWK",
    topic: "Bahasa Indonesia (Evaluasi & Refleksi Informasi)",
    prompt:
      'Bacalah dua kutipan laporan berikut dengan cermat!\n\nTeks 1: "Implementasi sistem pengadaan elektronik (e-procurement) di 38 kementerian selama tiga tahun terakhir berhasil menghemat belanja barang rata-rata 11 persen per tahun karena memperluas partisipasi penyedia dari berbagai daerah."\nTeks 2: "Audit tematik pada periode yang sama menemukan bahwa di 14 persen paket pengadaan bernilai besar, praktik persekongkolan harga tetap terjadi secara terselubung melalui kesepakatan di luar sistem sebelum jadwal penawaran dibuka."\n\nSintesis evaluatif yang paling akurat dari kedua teks tersebut adalah...',
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Sistem pengadaan elektronik terbukti gagal total karena masih ditemukan persekongkolan pada 14 persen paket bernilai besar.",
        },
        {
          key: "B",
          text: "Sistem pengadaan elektronik memberi dampak efisiensi signifikan melalui kompetisi terbuka, namun tetap memerlukan pengawasan intelijen pasar dan audit forensik untuk menutup celah kolusi di luar sistem.",
        },
        {
          key: "C",
          text: "Kedua teks saling bertentangan mutlak sehingga data penghematan 11 persen dipastikan tidak valid.",
        },
        {
          key: "D",
          text: "Pengadaan bernilai besar sebaiknya dikembalikan ke sistem lelang manual agar tidak terjadi kolusi di luar sistem.",
        },
        {
          key: "E",
          text: "Perluasan partisipasi penyedia secara otomatis menjamin seluruh paket pengadaan bebas dari kecurangan.",
        },
      ],
      "B"
    ),
    explanation:
      "Sintesis dua teks tidak mempertentangkan secara hitam-putih, melainkan memadukan keduanya: e-procurement efektif menghasilkan efisiensi rata-rata 11%, tetapi celah kolusi off-system (14% paket besar) menuntut pengawasan analitik dan audit forensik tambahan.",
  },
  {
    code: "TWK-085",
    subtest: "TWK",
    topic: "Bahasa Indonesia (Evaluasi & Refleksi Informasi)",
    prompt:
      'Bacalah argumen berikut!\n\n"Sejak Pemerintah Kota Z menambah 300 unit lampu jalan pintar di koridor bisnis pada awal tahun, jumlah kasus pencurian kendaraan di kota tersebut turun 25 persen. Oleh sebab itu, pemasangan lampu jalan pintar adalah satu-satunya faktor penentu yang berhasil menekan angka kriminalitas di Kota Z."\n\nKelemahan penalaran (kekeliruan logika) utama yang terdapat dalam kesimpulan paragraf di atas adalah...',
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Menyamakan korelasi urutan waktu dengan sebab tunggal (false cause / oversimplifikasi) tanpa mempertimbangkan faktor lain seperti patroli polisi, CCTV, atau kondisi ekonomi.",
        },
        {
          key: "B",
          text: "Menggunakan data persentase padahal angka kriminalitas tidak boleh dinyatakan dalam persen.",
        },
        {
          key: "C",
          text: "Tidak menyebutkan merek lampu jalan pintar yang dipasang oleh Pemerintah Kota Z.",
        },
        {
          key: "D",
          text: "Menyimpulkan bahwa lampu jalan pintar menyebabkan angka kriminalitas meningkat.",
        },
        {
          key: "E",
          text: "Menggunakan kalimat pasif pada kalimat pertama sehingga subjeknya tidak jelas.",
        },
      ],
      "A"
    ),
    explanation:
      "Klaim 'satu-satunya faktor penentu' hanya berdasarkan dua kejadian yang berurutan (post hoc / false cause) mengabaikan variabel pengganggu lain (patroli, CCTV, penindakan hukum, dll.).",
  },
  {
    code: "TWK-086",
    subtest: "TWK",
    topic: "Bahasa Indonesia (Evaluasi & Refleksi Informasi)",
    prompt:
      'Bacalah paragraf berikut!\n\n"Banyak negara berkembang berlomba membangun pusat data kecerdasan buatan berskala raksasa demi mengejar daya saing ekonomi digital. Namun, di balik gemerlap inovasi tersebut, satu fasilitas pusat data berkapasitas besar dapat mengonsumsi jutaan liter air bersih per hari untuk sistem pendinginan serta menyerap pasokan listrik setara satu kota kecil. Tanpa perencanaan bauran energi hijau dan teknologi daur ulang air pendingin, ambisi transformasi digital justru berisiko memicu krisis ekologis baru di wilayah sekitarnya."\n\nAsumsi tersirat yang mendasari peringatan penulis dalam paragraf tersebut adalah...',
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Negara berkembang sebaiknya melarang pembangunan seluruh infrastruktur komputasi modern.",
        },
        {
          key: "B",
          text: "Kemajuan ekonomi digital dan keberlanjutan lingkungan dapat berjalan beriringan hanya jika dirancang bersama teknologi energi bersih dan efisiensi air sejak awal.",
        },
        {
          key: "C",
          text: "Konsumsi listrik dan air oleh pusat data tidak dapat dikurangi dengan rekayasa teknologi apa pun.",
        },
        {
          key: "D",
          text: "Kecerdasan buatan tidak memberikan manfaat ekonomi bagi negara berkembang.",
        },
        {
          key: "E",
          text: "Krisis ekologis hanya terjadi di negara yang tidak memiliki pembangkit listrik tenaga air.",
        },
      ],
      "B"
    ),
    explanation:
      "Kalimat terakhir ('Tanpa perencanaan bauran energi hijau dan teknologi daur ulang air...') menyiratkan bahwa penulis tidak anti-AI, melainkan meyakini transformasi digital dan kelestarian lingkungan bisa selaras apabila dirancang dengan teknologi ramah lingkungan.",
  },
  {
    code: "TWK-087",
    subtest: "TWK",
    topic: "Bahasa Indonesia (Evaluasi & Refleksi Informasi)",
    prompt:
      'Bacalah penggalan teks evaluasi kebijakan berikut!\n\n"Subsidi langsung pembelian kendaraan listrik roda dua awalnya diharapkan mempercepat dekarbonisasi transportasi perkotaan. Namun, kajian lapangan memperlihatkan bahwa 72 persen penerima subsidi justru berasal dari rumah tangga berpendapatan menengah ke atas yang sudah memiliki kendaraan berbahan bakar bensin dan menjadikan motor listrik sebagai kendaraan tambahan untuk jarak dekat. Sementara itu, pekerja sektor informal berpenghasilan rendah masih kesulitan mengakses pembiayaan uang muka maupun infrastruktur pengisian daya di permukiman padat."\n\nBerdasarkan evaluasi teks di atas, revisi desain kebijakan yang paling tepat sasaran adalah...',
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Menaikkan besaran subsidi merata bagi seluruh pembeli tanpa syarat pendapatan.",
        },
        {
          key: "B",
          text: "Mengarahkan skema subsidi secara terverifikasi bagi kelompok berpenghasilan rendah disertai fasilitas tukar-tambah (konversi) motor lama, pembiayaan mikro terjangkau, dan perluasan stasiun tukar baterai di kawasan padat.",
        },
        {
          key: "C",
          text: "Menghapus seluruh angkutan umum listrik agar anggaran dialihkan ke subsidi kendaraan pribadi.",
        },
        {
          key: "D",
          text: "Melarang rumah tangga menengah ke atas membeli motor listrik bahkan dengan dana pribadi.",
        },
        {
          key: "E",
          text: "Menunda target pengurangan emisi karbon hingga seluruh warga mampu membeli tanpa subsidi.",
        },
      ],
      "B"
    ),
    explanation:
      "Teks mengungkap dua masalah utama: salah sasaran (72% ke kalangan mampu sebagai kendaraan tambahan, bukan pengganti) dan hambatan akses (uang muka & pengisian daya). Solusi paling presisi menjawab tepat kedua akar masalah tersebut.",
  },
  {
    code: "TWK-088",
    subtest: "TWK",
    topic: "Bahasa Indonesia (Kalimat Efektif)",
    prompt:
      "Perhatikan kalimat panjang dalam draf naskah dinas berikut:\n\"Berdasarkan hasil evaluasi yang mana telah dilakukan oleh tim pemeriksa internal menyatakan bahwa masih ditemukannya beberapa ketidaksesuaian administratif yang mana perlu untuk segera diperbaiki sebelum batas waktu pelaporan berakhir.\"\n\nBentuk penyuntingan kalimat paling efektif, baku, dan ringkas tanpa mengubah makna adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Hasil evaluasi tim pemeriksa internal menyatakan bahwa masih ditemukan beberapa ketidaksesuaian administratif yang perlu segera diperbaiki sebelum batas waktu pelaporan berakhir.",
        },
        {
          key: "B",
          text: "Berdasarkan hasil evaluasi tim pemeriksa internal menyatakan masih ditemukannya beberapa ketidaksesuaian administratif yang mana perlu segera diperbaiki.",
        },
        {
          key: "C",
          text: "Hasil evaluasi yang mana dilakukan tim pemeriksa internal menyatakan bahwa ditemukannya ketidaksesuaian administratif sebelum batas waktu pelaporan.",
        },
        {
          key: "D",
          text: "Menurut hasil evaluasi oleh tim pemeriksa internal maka ditemukan beberapa ketidaksesuaian administratif yang perlu untuk segera diperbaiki.",
        },
        {
          key: "E",
          text: "Berdasarkan hasil evaluasi yang telah dilakukan oleh tim pemeriksa internal adalah masih ditemukan beberapa ketidaksesuaian administratif.",
        },
      ],
      "A"
    ),
    explanation:
      'Kalimat awal rusak karena kehilangan subjek ("Berdasarkan... menyatakan"), pemakaian tidak baku "yang mana", dan pemborosan ("perlu untuk", "ditemukannya"). Kalimat "Hasil evaluasi tim pemeriksa internal menyatakan bahwa masih ditemukan beberapa ketidaksesuaian administratif yang perlu segera diperbaiki sebelum batas waktu pelaporan berakhir." memiliki S-P-O utuh, hemat, dan baku.',
  },
  {
    code: "TWK-089",
    subtest: "TWK",
    topic: "Bahasa Indonesia (Kalimat Efektif)",
    prompt:
      "Manakah kalimat yang penulisan huruf kapital, tanda baca, dan kata tugasnya PALING TEPAT sesuai EYD V?",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Pelatihan itu diikuti oleh pegawai dari Kementerian Keuangan, Pemerintah Provinsi Jawa Barat, dan Badan Kepegawaian Negara.",
        },
        {
          key: "B",
          text: "Pelatihan itu di ikuti oleh Pegawai dari kementerian keuangan, Pemerintah provinsi Jawa Barat dan Badan Kepegawaian Negara.",
        },
        {
          key: "C",
          text: "Semua Menteri dan Gubernur se Indonesia menghadiri rapat koordinasi di Istana Negara pada hari selasa.",
        },
        {
          key: "D",
          text: "Undang-Undang tersebut disahkan oleh presiden bersama Dewan perwakilan rakyat pada bulan Agustus.",
        },
        {
          key: "E",
          text: "Kepala Dinas Pendidikan kabupaten Sleman mengunjungi SMA negeri 1 yang terletak di jalan protokol.",
        },
      ],
      "A"
    ),
    explanation:
      'Kalimat "Pelatihan itu diikuti oleh pegawai dari Kementerian Keuangan, Pemerintah Provinsi Jawa Barat, dan Badan Kepegawaian Negara." benar seluruhnya: nama lembaga resmi dikapitalisasi, kata umum "pegawai" huruf kecil, dan tanda koma sebelum "dan" dalam perincian ≥3 unsur sesuai EYD V. Kalimat lain salah pada "di ikuti", "se Indonesia" (seharusnya se-Indonesia), "selasa" (Selasa), "presiden" dalam jabatan resmi/lembaga, dan kapitalisasi nama tempat/instansi.',
  },
  {
    code: "TWK-090",
    subtest: "TWK",
    topic: "Bahasa Indonesia (Kalimat Efektif)",
    prompt:
      "Manakah di antara kalimat berikut yang terhindar dari ambiguitas makna (ketaksaan) sekaligus memenuhi kaidah kalimat efektif?",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Istri pejabat baru yang bertugas di dinas perhubungan itu menghadiri upacara pelantikan.",
        },
        {
          key: "B",
          text: "Lukisan karya seniman daerah yang dipamerkan di balai kota kemarin menarik perhatian wisatawan.",
        },
        {
          key: "C",
          text: "Rumah dinas bupati lama yang rusak berat sedang direnovasi oleh dinas pekerjaan umum.",
        },
        {
          key: "D",
          text: "Anak kepala bidang keuangan yang baru lulus seleksi itu mulai bekerja pekan depan.",
        },
        {
          key: "E",
          text: "Buku panduan prosedur kerja pegawai baru tersebut belum dibagikan kepada peserta diklat.",
        },
      ],
      "B"
    ),
    explanation:
      'Kalimat "Lukisan karya seniman daerah yang dipamerkan di balai kota kemarin menarik perhatian wisatawan." bermakna tunggal dan jernih. Kalimat lainnya taksa (ambigu): "Istri pejabat baru" (istrinya baru atau pejabatnya baru?), "Rumah dinas bupati lama" (rumahnya lama atau bupatinya lama?), "Anak kepala bidang... yang baru lulus" (anaknya atau kepala bidangnya?), dan "prosedur kerja pegawai baru" (bukunya baru atau pegawainya baru?).',
  },
];
