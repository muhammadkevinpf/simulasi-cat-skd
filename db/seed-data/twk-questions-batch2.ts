import { makeBinaryOptions, type SeedQuestion } from "./types";

/**
 * Batch 2 — 30 Soal HOTS TWK Tambahan (TWK-031 s.d. TWK-060)
 * Mengacu kisi-kisi KepmenPANRB No. 674 Tahun 2026.
 */
export const TWK_QUESTIONS_BATCH_2: SeedQuestion[] = [
  {
    code: "TWK-031",
    subtest: "TWK",
    topic: "Empat Konsensus Kebangsaan",
    prompt:
      "Sebuah pemerintah kabupaten berencana merelokasi pedagang kaki lima di kawasan heritage kota. Agar kebijakan penataan kota tetap selaras dengan sila kedua dan keempat Pancasila, pendekatan terbaik yang harus dilakukan pemerintah daerah adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Melakukan penertiban mendadak pada malam hari agar tidak terjadi penolakan dari pedagang.",
        },
        {
          key: "B",
          text: "Membuka dialog partisipatif bersama perwakilan pedagang untuk merancang lokasi relokasi yang layak, manusiawi, dan tetap strategis bagi penghidupan mereka.",
        },
        {
          key: "C",
          text: "Membatalkan seluruh rencana penataan kota demi menghindari potensi unjuk rasa.",
        },
        {
          key: "D",
          text: "Memberikan denda tinggi kepada pedagang yang masih berjualan tanpa menyediakan lokasi alternatif.",
        },
        {
          key: "E",
          text: "Menyerahkan sepenuhnya pengelolaan kawasan heritage kepada pihak swasta untuk ditertibkan sendiri.",
        },
      ],
      "B"
    ),
    explanation:
      "Sila kedua menekankan penghormatan martabat dan hak hidup manusia, sedangkan sila keempat menuntut musyawarah. Dialog partisipatif yang menghasilkan relokasi layak mencerminkan kedua sila tersebut.",
  },
  {
    code: "TWK-032",
    subtest: "TWK",
    topic: "Empat Konsensus Kebangsaan",
    prompt:
      "Dalam kerangka Negara Kesatuan Republik Indonesia yang menganut desentralisasi asimetris (seperti kekhususan DIY, Aceh, dan Papua), tujuan konstitusional pemberian otonomi khusus menurut UUD NRI Tahun 1945 adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Mempersiapkan daerah-daerah tertentu untuk menjadi negara bagian dalam sistem federal.",
        },
        {
          key: "B",
          text: "Mengakui dan menghormati satuan pemerintahan daerah yang bersifat khusus/istimewa guna mempercepat kesejahteraan serta memperkukuh integrasi NKRI.",
        },
        {
          key: "C",
          text: "Membebaskan daerah khusus dari seluruh ketentuan hukum nasional dan pengawasan pemerintah pusat.",
        },
        {
          key: "D",
          text: "Menyeragamkan struktur pemerintahan desa di seluruh provinsi tanpa kecuali.",
        },
        {
          key: "E",
          text: "Mengurangi tanggung jawab APBN terhadap pembangunan daerah tertinggal.",
        },
      ],
      "B"
    ),
    explanation:
      "Pasal 18B ayat (1) UUD 1945 menegaskan negara mengakui dan menghormati satuan pemerintahan daerah bersifat khusus/istimewa dalam bingkai NKRI untuk keadilan pembangunan dan harmoni kebangsaan.",
  },
  {
    code: "TWK-033",
    subtest: "TWK",
    topic: "Empat Konsensus Kebangsaan",
    prompt:
      "Di sebuah sekolah negeri, komite sekolah mengusulkan kewajiban mengenakan atribut keagamaan tertentu bagi seluruh siswa tanpa memandang latar belakang agama mereka dengan alasan kedisiplinan seragam. Ditinjau dari UUD 1945 dan Bhinneka Tunggal Ika, usulan tersebut...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Tepat karena sekolah berwenang penuh mengatur keseragaman penampilan seluruh siswa.",
        },
        {
          key: "B",
          text: "Bertentangan dengan jaminan kebebasan beragama (Pasal 29 UUD 1945) serta prinsip inklusivitas pendidikan publik dalam kebinekaan.",
        },
        {
          key: "C",
          text: "Dapat dibenarkan apabila disetujui oleh lebih dari separuh orang tua siswa.",
        },
        {
          key: "D",
          text: "Hanya berlaku bagi siswa baru agar mudah beradaptasi dengan lingkungan sekolah.",
        },
        {
          key: "E",
          text: "Sesuai dengan sila ketiga Pancasila karena menciptakan kesamaan identitas di sekolah.",
        },
      ],
      "B"
    ),
    explanation:
      "Institusi pendidikan negeri tidak boleh memaksakan atribut keagamaan tertentu kepada peserta didik yang berbeda keyakinan maupun melarangnya secara diskriminatif, karena melanggar Pasal 28E dan Pasal 29 UUD 1945.",
  },
  {
    code: "TWK-034",
    subtest: "TWK",
    topic: "Empat Konsensus Kebangsaan",
    prompt:
      "Pasal 33 ayat (3) UUD NRI Tahun 1945 menyatakan bahwa bumi, air, dan kekayaan alam yang terkandung di dalamnya dikuasai oleh negara dan dipergunakan untuk sebesar-besar kemakmuran rakyat. Implementasi kebijakan yang paling selaras dengan amanat konstitusi tersebut pada sektor pertambangan adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Mengekspor seluruh bahan mentah mineral tanpa pengolahan agar devisa cepat masuk.",
        },
        {
          key: "B",
          text: "Mendorong hilirisasi industri bernilai tambah, menegakkan standar reklamasi lingkungan, dan mendistribusikan manfaat ekonomi bagi masyarakat sekitar serta negara.",
        },
        {
          key: "C",
          text: "Menyerahkan kepemilikan penuh lahan tambang kepada korporasi asing tanpa batas waktu.",
        },
        {
          key: "D",
          text: "Mengizinkan penambangan tanpa izin di kawasan hutan lindung demi membuka lapangan kerja cepat.",
        },
        {
          key: "E",
          text: "Menghapus kewajiban royalti tambang agar investasi meningkat drastis.",
        },
      ],
      "B"
    ),
    explanation:
      "Amanat Pasal 33 ayat (3) dan ayat (4) menuntut pengelolaan sumber daya alam secara berkelanjutan, berwawasan lingkungan, dan memaksimalkan nilai tambah bagi kemakmuran rakyat.",
  },
  {
    code: "TWK-035",
    subtest: "TWK",
    topic: "Empat Konsensus Kebangsaan",
    prompt:
      "Dalam dinamika masyarakat digital, muncul fenomena 'ruang gema' (echo chamber) di mana warga hanya mengonsumsi informasi yang sejalan dengan kelompoknya dan mudah memusuhi kelompok berbeda. Penerapan nilai sila ketiga Pancasila untuk mengatasi fenomena ini adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Memblokir seluruh media sosial secara permanen di wilayah Indonesia.",
        },
        {
          key: "B",
          text: "Membangun literasi ruang publik yang sehat, membuka dialog lintas kelompok, dan mengutamakan kepentingan persatuan bangsa di atas sentimen golongan.",
        },
        {
          key: "C",
          text: "Mewajibkan seluruh warga memiliki pandangan politik yang seragam.",
        },
        {
          key: "D",
          text: "Menghapus kebebasan berpendapat di ruang digital agar tidak ada perbedaan opini.",
        },
        {
          key: "E",
          text: "Membuat grup media sosial eksklusif berbasis asal daerah agar lebih tenang.",
        },
      ],
      "B"
    ),
    explanation:
      "Persatuan Indonesia dibangun bukan melalui pembungkaman, melainkan melalui dialog lintas kelompok, literasi publik, dan kesadaran mengutamakan kepentingan nasional di atas fanatisme sempit.",
  },
  {
    code: "TWK-036",
    subtest: "TWK",
    topic: "Empat Konsensus Kebangsaan",
    prompt:
      "Seorang kepala daerah mengeluarkan surat edaran yang mewajibkan seluruh kantor pelayanan publik menyediakan ruang laktasi serta akses jalur kursi roda bagi penyandang disabilitas. Kebijakan tersebut paling erat kaitannya dengan pengamalan nilai Pancasila terutama...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Sila kedua dan kelima karena menjunjung kemanusiaan serta keadilan akses fasilitas publik bagi semua warga.",
        },
        {
          key: "B",
          text: "Sila pertama semata karena berkaitan dengan kewajiban ibadah.",
        },
        {
          key: "C",
          text: "Sila keempat semata karena merupakan hasil pemungutan suara.",
        },
        {
          key: "D",
          text: "Sila ketiga semata karena menyamakan arsitektur seluruh gedung daerah.",
        },
        {
          key: "E",
          text: "Tidak berkaitan dengan Pancasila karena hanya urusan teknis bangunan.",
        },
      ],
      "A"
    ),
    explanation:
      "Penyediaan fasilitas inklusif bagi ibu menyusui dan penyandang disabilitas merupakan wujud nyata kemanusiaan yang adil dan beradab (sila 2) sekaligus keadilan sosial dalam akses layanan publik (sila 5).",
  },
  {
    code: "TWK-037",
    subtest: "TWK",
    topic: "Empat Konsensus Kebangsaan",
    prompt:
      "Mengapa Pembukaan UUD NRI Tahun 1945 memiliki kedudukan yang sangat fundamental sehingga tidak diubah saat MPR melakukan amandemen UUD 1945 pada 1999–2002?",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Karena bahasanya terlalu singkat sehingga sulit ditambahkan pasal baru.",
        },
        {
          key: "B",
          text: "Karena memuat pokok kaidah fundamental negara (Staatsfundamentalnorm), tujuan bernegara, dan dasar negara Pancasila; mengubahnya berarti membubarkan negara proklamasi 1945.",
        },
        {
          key: "C",
          text: "Karena Pembukaan UUD 1945 tidak memiliki kekuatan hukum mengikat bagi peraturan di bawahnya.",
        },
        {
          key: "D",
          text: "Karena seluruh anggotanya sepakat bahwa hanya pasal tentang pemilu yang boleh diubah.",
        },
        {
          key: "E",
          text: "Karena Pembukaan UUD 1945 hanya berlaku sebagai dokumen sejarah non-konstitusional.",
        },
      ],
      "B"
    ),
    explanation:
      "Pembukaan UUD 1945 adalah Staatsfundamentalnorm yang mengandung Pancasila dan cita-cita kemerdekaan. Kesepakatan dasar MPR mempertahankan Pembukaan agar eksistensi NKRI Proklamasi 17 Agustus 1945 tetap utuh.",
  },
  {
    code: "TWK-038",
    subtest: "TWK",
    topic: "Integritas ASN",
    prompt:
      "Dina merupakan operator sistem informasi kependudukan di sebuah dinas. Suatu hari, seorang teman dekatnya yang bekerja di perusahaan pinjaman daring menawarkan imbalan uang agar Dina mengirimkan daftar nomor telepon dan alamat warga di kecamatannya. Sikap berintegritas yang wajib diambil Dina adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Memberikan sebagian kecil data lama saja agar tidak merugikan warga saat ini.",
        },
        {
          key: "B",
          text: "Menolak tegas permintaan tersebut, menjaga kerahasiaan data pribadi warga sesuai UU Pelindungan Data Pribadi, dan melaporkan upaya penyuapan tersebut kepada atasan/unit pengawasan.",
        },
        {
          key: "C",
          text: "Menolak halus namun tidak perlu memberi tahu siapa pun agar pertemanan tetap terjaga.",
        },
        {
          key: "D",
          text: "Meminta temannya menghubungi rekan operator lain yang mungkin bersedia.",
        },
        {
          key: "E",
          text: "Mengirimkan data tanpa nama lengkap dengan asumsi sudah aman.",
        },
      ],
      "B"
    ),
    explanation:
      "Membocorkan data kependudukan melanggar sumpah jabatan, integritas ASN, dan UU Pelindungan Data Pribadi. Penolakan tegas sekaligus pelaporan melindungi keamanan data publik secara sistemik.",
  },
  {
    code: "TWK-039",
    subtest: "TWK",
    topic: "Integritas ASN",
    prompt:
      "Dalam rapat penyusunan spesifikasi teknis pengadaan laptop kantor, seorang anggota tim mengusulkan spesifikasi yang sangat sempit sehingga secara faktual hanya dapat dipenuhi oleh satu merek milik kerabatnya, meskipun ada beberapa merek lain dengan kinerja setara dan harga lebih hemat. Tindakan berintegritas yang tepat bagi ketua tim adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Menyetujui spesifikasi tersebut agar proses evaluasi lelang lebih cepat karena peserta sedikit.",
        },
        {
          key: "B",
          text: "Menolak spesifikasi yang mengarah pada merek tertentu dan menyusun spesifikasi fungsional yang terbuka, kompetitif, serta akuntabel sesuai aturan pengadaan barang/jasa.",
        },
        {
          key: "C",
          text: "Tetap memakai spesifikasi tersebut tetapi menaikkan pagu anggarannya.",
        },
        {
          key: "D",
          text: "Membagi dua paket pengadaan agar merek kerabat tetap mendapat sebagian porsi.",
        },
        {
          key: "E",
          text: "Membiarkan usulan tersebut lewat asalkan harga tidak melebihi pagu.",
        },
      ],
      "B"
    ),
    explanation:
      "Mengarahkan spesifikasi pengadaan ke merek tertentu (pengaturan tender) merupakan praktik koruptif. Pengadaan berintegritas menggunakan spesifikasi berbasis kinerja/kebutuhan yang adil dan kompetitif.",
  },
  {
    code: "TWK-040",
    subtest: "TWK",
    topic: "Integritas ASN",
    prompt:
      "Seorang ASN secara rutin melakukan presensi wajah pada pagi hari di kantor, kemudian pergi mengurus usaha pribadinya hingga sore dan kembali hanya untuk presensi pulang. Rekan-rekan satu ruangannya cenderung membiarkan hal tersebut karena merasa sungkan. Dampak utama pembiaran terhadap perilaku ini dalam perspektif integritas organisasi adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Tidak berdampak selama kehadiran tercatat 100 persen di aplikasi presensi.",
        },
        {
          key: "B",
          text: "Menormalisasi korupsi waktu, menurunkan moral kerja pegawai yang disiplin, dan merugikan keuangan negara serta kualitas pelayanan publik.",
        },
        {
          key: "C",
          text: "Membantu mengurangi kepadatan ruang kerja dan menghemat listrik kantor.",
        },
        {
          key: "D",
          text: "Hanya menjadi persoalan pribadi antara pegawai tersebut dengan bagian SDM.",
        },
        {
          key: "E",
          text: "Meningkatkan kemandirian ekonomi pegawai di luar jam tugas.",
        },
      ],
      "B"
    ),
    explanation:
      "Korupsi waktu adalah bentuk pelanggaran integritas. Pembiaran akan menciptakan budaya permisif yang meruntuhkan keadilan internal, akuntabilitas anggaran gaji/tukin, dan kepercayaan publik.",
  },
  {
    code: "TWK-041",
    subtest: "TWK",
    topic: "Integritas ASN",
    prompt:
      "Seorang pejabat fungsional menerima honorarium sebagai narasumber dalam seminar resmi yang diselenggarakan instansi lain. Sebelum menerima honorarium tersebut, prinsip integritas yang harus diperiksa terlebih dahulu adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Langsung menerima selama dibayarkan secara tunai agar tidak tercatat di rekening.",
        },
        {
          key: "B",
          text: "Memastikan adanya surat tugas resmi, tidak adanya konflik kepentingan, kesesuaian dengan standar biaya masukan (SBM) yang sah, serta keterbukaan pelaporan sesuai ketentuan.",
        },
        {
          key: "C",
          text: "Menolak seluruh undangan menjadi narasumber di instansi lain tanpa kecuali.",
        },
        {
          key: "D",
          text: "Menerima honorarium berapapun besarnya selama dilakukan pada hari kerja.",
        },
        {
          key: "E",
          text: "Meminta panitia mentransfer honorarium ke rekening anggota keluarga.",
        },
      ],
      "B"
    ),
    explanation:
      "Honorarium narasumber yang sah bukan gratifikasi ilegal apabila ada penugasan resmi, tidak melanggar larangan konflik kepentingan, sesuai batas standar biaya peraturan keuangan negara, dan transparan.",
  },
  {
    code: "TWK-042",
    subtest: "TWK",
    topic: "Integritas ASN",
    prompt:
      "Pelaporan Laporan Harta Kekayaan Penyelenggara Negara (LHKPN) dan Laporan Harta Kekayaan ASN (LHKASN) secara jujur dan tepat waktu memiliki fungsi strategis dalam tata kelola pemerintahan, yaitu...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Memamerkan tingkat kesejahteraan aparatur negara kepada masyarakat umum.",
        },
        {
          key: "B",
          text: "Menjadi instrumen transparansi dan pencegahan korupsi untuk memverifikasi kewajaran perubahan harta kekayaan pejabat terhadap penghasilan sahnya.",
        },
        {
          key: "C",
          text: "Menggantikan kewajiban pelaporan Surat Pemberitahuan (SPT) Tahunan Pajak.",
        },
        {
          key: "D",
          text: "Membatasi hak ASN untuk memiliki tabungan maupun investasi legal.",
        },
        {
          key: "E",
          text: "Menentukan besaran tunjangan kinerja bulanan secara langsung.",
        },
      ],
      "B"
    ),
    explanation:
      "LHKPN/LHKASN merupakan alat deteksi dini dan transparansi publik untuk memastikan tidak terjadi penambahan harta tidak wajar (illicit enrichment) dari penyalahgunaan jabatan.",
  },
  {
    code: "TWK-043",
    subtest: "TWK",
    topic: "Integritas ASN",
    prompt:
      "Ketika menyusun berita acara serah terima hasil pekerjaan renovasi gedung kantor, Anda mendapati bahwa 15 persen item pekerjaan belum diselesaikan oleh kontraktor, padahal tahun anggaran berakhir tiga hari lagi. Kontraktor berjanji menyelesaikannya bulan depan jika berita acara ditandatangani 100 persen sekarang. Sikap berintegritas Anda adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Menandatangani 100 persen agar anggaran tidak hangus dikembalikan ke kas negara.",
        },
        {
          key: "B",
          text: "Menolak menandatangani berita acara fiktif dan mencatat progres riil sesuai kondisi lapangan serta menerapkan mekanisme adendum/denda keterlambatan sesuai kontrak dan aturan keuangan negara.",
        },
        {
          key: "C",
          text: "Menandatangani 100 persen dengan meminta surat pernyataan bermeterai pribadi dari kontraktor.",
        },
        {
          key: "D",
          text: "Menyerahkan penandatanganan kepada staf lain yang bersedia.",
        },
        {
          key: "E",
          text: "Membayar penuh terlebih dahulu lalu memotong biaya dari proyek tahun depan.",
        },
      ],
      "B"
    ),
    explanation:
      "Menandatangani BAST 100% padahal pekerjaan belum selesai adalah dokumen fiktif yang berpotensi merugikan keuangan negara (tindak pidana korupsi). Progres harus dicatat jujur sesuai fakta lapangan dan aturan kontrak.",
  },
  {
    code: "TWK-044",
    subtest: "TWK",
    topic: "Nasionalisme",
    prompt:
      "Di tengah derasnya arus globalisasi budaya, banyak generasi muda lebih mengenal budaya populer luar negeri dibandingkan kekayaan tradisi daerah sendiri. Strategi pelestarian budaya berbasis nasionalisme kreatif yang paling efektif bagi pemerintah daerah adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Melarang pemutaran film dan musik luar negeri di seluruh ruang publik daerah.",
        },
        {
          key: "B",
          text: "Mengemas warisan budaya lokal melalui medium kreatif digital, kolaborasi seniman muda, dan integrasi ekonomi kreatif agar relevan serta membanggakan di kancah global.",
        },
        {
          key: "C",
          text: "Menyimpan benda-benda budaya di gudang tertutup agar tidak terpengaruh budaya luar.",
        },
        {
          key: "D",
          text: "Mewajibkan seluruh konten media sosial warga daerah hanya menggunakan bahasa kuno.",
        },
        {
          key: "E",
          text: "Membiarkan budaya lokal punah secara alami sebagai konsekuensi modernisasi.",
        },
      ],
      "B"
    ),
    explanation:
      "Nasionalisme budaya yang adaptif menghidupkan tradisi melalui inovasi digital dan ekonomi kreatif (seperti batik, kuliner, gim/animasi berbasis folklore) sehingga dicintai generasi muda dan mendunia.",
  },
  {
    code: "TWK-045",
    subtest: "TWK",
    topic: "Nasionalisme",
    prompt:
      "Semangat kebangkitan nasional yang dipelopori Budi Utomo pada 1908 menandai pergeseran strategi perjuangan bangsa Indonesia dari perlawanan bersifat kedaerahan dan fisik semata menjadi perjuangan modern berbasis organisasi dan pendidikan. Makna kontekstual semangat tersebut bagi pembangunan SDM Indonesia 2026 adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Membangun keunggulan ilmu pengetahuan, organisasi yang solid, serta kolaborasi lintas daerah untuk meningkatkan daya saing bangsa.",
        },
        {
          key: "B",
          text: "Membatasi akses pendidikan tinggi hanya bagi kalangan elite birokrasi.",
        },
        {
          key: "C",
          text: "Memfokuskan pembangunan pendidikan hanya di Pulau Jawa terlebih dahulu.",
        },
        {
          key: "D",
          text: "Menghapus organisasi profesi agar seluruh kegiatan terpusat pada satu lembaga.",
        },
        {
          key: "E",
          text: "Mengutamakan pencapaian individu tanpa memperhatikan pemerataan pendidikan nasional.",
        },
      ],
      "A"
    ),
    explanation:
      "Esensi Kebangkitan Nasional 1908 adalah kesadaran kolektif lintas daerah melalui pendidikan dan organisasi modern. Di era 2026, hal ini diwujudkan melalui penguatan talenta, iptek, dan pemerataan kualitas SDM.",
  },
  {
    code: "TWK-046",
    subtest: "TWK",
    topic: "Nasionalisme",
    prompt:
      "Bahasa Indonesia ditetapkan sebagai bahasa persatuan sejak Sumpah Pemuda 1928 dan bahasa negara dalam Pasal 36 UUD 1945. Di ruang publik modern, marak penggunaan istilah asing secara berlebihan pada papan nama instansi dan dokumen resmi padahal padanan Bahasa Indonesianya sudah mapan. Sikap nasionalisme kebahasaan yang tepat adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Mengutamakan penggunaan Bahasa Indonesia yang baik dan benar di ruang publik serta naskah dinas, melestarikan bahasa daerah, dan menguasai bahasa asing secara proporsional untuk pergaulan global.",
        },
        {
          key: "B",
          text: "Menolak mempelajari bahasa asing sama sekali demi menjaga kemurnian Bahasa Indonesia.",
        },
        {
          key: "C",
          text: "Menggunakan bahasa Inggris pada seluruh dokumen layanan publik agar terlihat modern.",
        },
        {
          key: "D",
          text: "Menghapus pelajaran bahasa daerah di sekolah agar siswa fokus pada Bahasa Indonesia.",
        },
        {
          key: "E",
          text: "Membiarkan pencampuran bahasa tidak baku dalam peraturan daerah selama mudah dipahami.",
        },
      ],
      "A"
    ),
    explanation:
      "Trigatra Bangun Bahasa menegaskan prinsip: Utamakan Bahasa Indonesia, Lestarikan Bahasa Daerah, dan Kuasai Bahasa Asing secara proporsional.",
  },
  {
    code: "TWK-047",
    subtest: "TWK",
    topic: "Nasionalisme",
    prompt:
      "Seorang pengusaha muda Indonesia memproduksi sepatu berkualitas ekspor menggunakan bahan lokal dan mempekerjakan perajin daerah, lalu memasarkannya dengan bangga mencantumkan identitas 'Buatan Indonesia' alih-alih menyamarkannya sebagai merek luar negeri. Tindakan tersebut mencerminkan...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Nasionalisme produktif yang mengangkat martabat karya bangsa dan memperkuat ekosistem ekonomi lokal di pasar global.",
        },
        {
          key: "B",
          text: "Sikap anti-asing yang menolak standar mutu perdagangan internasional.",
        },
        {
          key: "C",
          text: "Strategi pemasaran yang hanya cocok untuk pasar pedesaan.",
        },
        {
          key: "D",
          text: "Pelanggaran prinsip persaingan usaha bebas internasional.",
        },
        {
          key: "E",
          text: "Ketergantungan penuh pada subsidi ekspor dari pemerintah.",
        },
      ],
      "A"
    ),
    explanation:
      "Kepercayaan diri membawa identitas 'Buatan Indonesia' dengan mutu bersaing global merupakan perwujudan nyata nasionalisme ekonomi yang memberdayakan perajin lokal dan membangun citra bangsa.",
  },
  {
    code: "TWK-048",
    subtest: "TWK",
    topic: "Nasionalisme",
    prompt:
      "Konsep Wawasan Nusantara memandang kepulauan Indonesia beserta laut di antaranya sebagai satu kesatuan politik, ekonomi, sosial budaya, dan pertahanan keamanan. Implikasi langsung Wawasan Nusantara terhadap kebijakan logistik nasional adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Memandang laut sebagai pemisah antar-pulau sehingga tiap provinsi mengurus ekonominya sendiri.",
        },
        {
          key: "B",
          text: "Menjadikan laut sebagai penghubung strategis melalui konektivitas tol laut dan pelabuhan terpadu guna menekan disparitas harga antarwilayah barat dan timur.",
        },
        {
          key: "C",
          text: "Memusatkan seluruh pelabuhan ekspor hanya di satu pulau terbesar agar efisien.",
        },
        {
          key: "D",
          text: "Membatasi pergerakan barang antarprovinsi untuk melindungi pasar lokal masing-masing.",
        },
        {
          key: "E",
          text: "Mengalihkan seluruh angkutan logistik antarpulau hanya menggunakan pesawat kargo.",
        },
      ],
      "B"
    ),
    explanation:
      "Deklarasi Djuanda 1957 dan Wawasan Nusantara menempatkan laut sebagai pemersatu (bukan pemisah). Konektivitas maritim/tol laut mewujudkan kesatuan ekonomi nasional dan menurunkan disparitas harga.",
  },
  {
    code: "TWK-049",
    subtest: "TWK",
    topic: "Bela Negara",
    prompt:
      "Perubahan iklim ekstrem menyebabkan ancaman krisis air bersih dan gagal panen di sejumlah wilayah Indonesia. Dalam spektrum ancaman kontemporer, mengapa gerakan penghijauan, konservasi daerah aliran sungai, dan pengurangan sampah plastik oleh warga negara termasuk bagian dari Bela Negara?",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Karena ancaman lingkungan dapat menggoyahkan ketahanan pangan, kesehatan, dan keselamatan bangsa (ancaman non-militer).",
        },
        {
          key: "B",
          text: "Karena kegiatan lingkungan menggantikan sepenuhnya peran TNI dalam menjaga perbatasan.",
        },
        {
          key: "C",
          text: "Karena hanya program lingkungan yang mendapat dana dari kementerian pertahanan.",
        },
        {
          key: "D",
          text: "Karena bela negara kini tidak lagi mencakup pertahanan wilayah darat dan laut.",
        },
        {
          key: "E",
          text: "Karena krisis iklim semata-mata merupakan syarat diplomasi luar negeri.",
        },
      ],
      "A"
    ),
    explanation:
      "Bela Negara menghadapi ancaman militer maupun non-militer (termasuk bencana ekologis dan krisis pangan/air). Menjaga kelestarian lingkungan secara langsung melindungi keberlangsungan hidup dan ketahanan nasional.",
  },
  {
    code: "TWK-050",
    subtest: "TWK",
    topic: "Bela Negara",
    prompt:
      "Seorang tenaga kesehatan ASN secara sukarela mendaftar dalam tim penugasan darurat wabah penyakit menular di wilayah kepulauan terpencil dengan akses transportasi terbatas. Tindakan ini mencerminkan pengamalan Bela Negara sesuai profesi karena...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Bela Negara hanya sah jika dilakukan dengan mengenakan seragam militer.",
        },
        {
          key: "B",
          text: "Setiap warga negara berhak dan wajib membela negara melalui pengabdian sesuai keahlian profesinya untuk melindungi segenap bangsa dari ancaman kesehatan.",
        },
        {
          key: "C",
          text: "Tenaga kesehatan adalah satu-satunya profesi yang diwajibkan mengikuti bela negara.",
        },
        {
          key: "D",
          text: "Penugasan darurat membebaskan pegawai dari kode etik pelayanan medis.",
        },
        {
          key: "E",
          text: "Pengabdian di daerah terpencil hanya dilakukan untuk mempercepat kenaikan pangkat.",
        },
      ],
      "B"
    ),
    explanation:
      "UU Pengelolaan Sumber Daya Nasional untuk Pertahanan Negara menegaskan pengabdian sesuai profesi adalah salah satu bentuk utama penyelenggaraan Bela Negara, terlebih dalam menghadapi ancaman biologis/kesehatan.",
  },
  {
    code: "TWK-051",
    subtest: "TWK",
    topic: "Bela Negara",
    prompt:
      "Peredaran narkotika lintas negara menargetkan generasi produktif Indonesia dan menjadi ancaman serius terhadap masa depan bonus demografi 2045. Peran aktif Bela Negara yang paling relevan bagi masyarakat di lingkungan tempat tinggal dan kerja adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Menutup mata terhadap indikasi penyalahgunaan di lingkungan sekitar demi menjaga nama baik kampung.",
        },
        {
          key: "B",
          text: "Menolak tegas penyalahgunaan narkoba, memperkuat edukasi keluarga/komunitas, serta berani melaporkan jaringan peredaran gelap kepada aparat berwenang (BNN/Polri).",
        },
        {
          key: "C",
          text: "Menghukum fisik sendiri pelaku yang dicurigai tanpa proses hukum.",
        },
        {
          key: "D",
          text: "Menganggap masalah narkoba sepenuhnya urusan lembaga pemasyarakatan.",
        },
        {
          key: "E",
          text: "Mengucilkan keluarga korban penyalahgunaan yang sedang menjalani rehabilitasi medis.",
        },
      ],
      "B"
    ),
    explanation:
      "Narkotika merupakan ancaman non-militer (proxy war) yang merusak kualitas SDM bangsa. Pencegahan berbasis komunitas dan pelaporan resmi kepada aparat penegak hukum adalah wujud nyata Bela Negara.",
  },
  {
    code: "TWK-052",
    subtest: "TWK",
    topic: "Bela Negara",
    prompt:
      "Menjaga kebugaran jasmani, kedisiplinan kerja, dan kesiapsiagaan menghadapi bencana alam di kantor merupakan wujud dari salah satu nilai dasar Bela Negara, yaitu...",
    options: makeBinaryOptions(
      [
        { key: "A", text: "Kemampuan awal bela negara secara fisik maupun psikis." },
        { key: "B", text: "Kewajiban pendaftaran wajib militer bagi seluruh ASN." },
        { key: "C", text: "Penghapusan batas antara fungsi sipil dan militer." },
        { key: "D", text: "Kompetisi olahraga antarkementerian." },
        { key: "E", text: "Kepatuhan terhadap standar keselamatan kerja swasta." },
      ],
      "A"
    ),
    explanation:
      "Salah satu dari lima nilai dasar Bela Negara adalah memiliki kemampuan awal bela negara, yang secara fisik diwujudkan melalui kesehatan/kebugaran dan kesiapsiagaan, serta secara psikis melalui kecerdasan emosional, integritas, dan ketangguhan mental.",
  },
  {
    code: "TWK-053",
    subtest: "TWK",
    topic: "Bela Negara",
    prompt:
      "Saat terjadi ketegangan informasi di perbatasan maritim yang melibatkan pemberitaan provokatif dari akun anonim luar negeri, sikap sadar berbangsa dan bernegara yang bijak bagi seorang ASN adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Menyebarkan kembali rumor tersebut di media sosial agar masyarakat marah.",
        },
        {
          key: "B",
          text: "Mengacu pada pernyataan resmi kementerian/lembaga terkait (Kemenlu/TNI/Bakamla), menjaga ketenangan publik, dan mendukung diplomasi serta penegakan kedaulatan negara.",
        },
        {
          key: "C",
          text: "Membuat analisis spekulatif pribadi menggunakan akun beridentitas instansi pemerintah.",
        },
        {
          key: "D",
          text: "Mengajak boikot layanan publik bagi warga negara asing yang berkunjung secara legal.",
        },
        {
          key: "E",
          text: "Mengabaikan seluruh isu kedaulatan wilayah karena bukan bidang tugasnya.",
        },
      ],
      "B"
    ),
    explanation:
      "Disiplin informasi strategis menjaga ruang publik dari provokasi dan mendukung posisi resmi diplomasi serta kedaulatan RI tanpa memicu kepanikan atau tindakan melanggar hukum.",
  },
  {
    code: "TWK-054",
    subtest: "TWK",
    topic: "Bahasa Indonesia (Evaluasi & Refleksi Informasi)",
    prompt:
      'Bacalah paragraf berikut!\n\n"Pemerintah daerah meluncurkan perpustakaan digital gratis yang dapat diakses dari ponsel untuk meningkatkan minat baca pelajar. Setelah satu tahun berjalan, jumlah pengunduhan aplikasi mencapai 120 ribu kali, tetapi rata-rata durasi membaca pengguna hanya empat menit per pekan. Evaluasi kualitatif menunjukkan sebagian besar pelajar membuka aplikasi semata untuk memenuhi tugas pendaftaran dari sekolah, sementara koleksi bacaan populer dan buku interaktif masih sangat terbatas."\n\nBerdasarkan teks di atas, mengapa tingginya angka pengunduhan aplikasi belum mencerminkan peningkatan minat baca yang sesungguhnya?',
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Karena pelajar di daerah tersebut tidak memiliki akses terhadap ponsel.",
        },
        {
          key: "B",
          text: "Karena pengunduhan didorong kewajiban administratif sekolah, sementara durasi membaca sangat rendah akibat koleksi bacaan yang kurang menarik dan kurang interaktif.",
        },
        {
          key: "C",
          text: "Karena aplikasi perpustakaan digital tersebut memungut biaya langganan tinggi.",
        },
        {
          key: "D",
          text: "Karena guru melarang pelajar membaca buku melalui perangkat digital.",
        },
        {
          key: "E",
          text: "Karena jumlah buku di perpustakaan fisik jauh lebih sedikit daripada di aplikasi.",
        },
      ],
      "B"
    ),
    explanation:
      "Teks menjelaskan bahwa 120 ribu unduhan hanya dipicu tugas pendaftaran sekolah, sedangkan durasi baca baru 4 menit/pekan karena keterbatasan koleksi bacaan populer dan interaktif.",
  },
  {
    code: "TWK-055",
    subtest: "TWK",
    topic: "Bahasa Indonesia (Evaluasi & Refleksi Informasi)",
    prompt:
      'Bacalah teks berikut dengan saksama!\n\n"Kebijakan bekerja dari mana saja (work from anywhere) bagi sebagian jabatan fungsional tertentu memang berhasil menekan biaya operasional kantor sebesar 22 persen dan mengurangi kemacetan jam sibuk. Namun, bagi unit pelayanan langsung yang berhadapan dengan masyarakat rentan digital, penerapan kebijakan serupa justru memperlambat penyelesaian berkas. Oleh karena itu, fleksibilitas kerja aparatur perlu dirancang secara selektif berdasarkan karakteristik beban tugas dan dampak terhadap kualitas layanan publik."\n\nSikap penulis terhadap kebijakan fleksibilitas kerja aparatur dalam paragraf tersebut adalah...',
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Menolak sepenuhnya kebijakan kerja fleksibel di seluruh instansi pemerintah.",
        },
        {
          key: "B",
          text: "Mendukung penerapan penuh tanpa pengecualian di semua unit pelayanan publik.",
        },
        {
          key: "C",
          text: "Bersikap objektif dan proporsional dengan menyarankan penerapan selektif sesuai karakteristik tugas dan mutu layanan.",
        },
        {
          key: "D",
          text: "Menganggap penghematan biaya operasional lebih penting daripada kecepatan layanan warga.",
        },
        {
          key: "E",
          text: "Menyimpulkan bahwa seluruh masyarakat sudah mampu mengakses layanan secara daring.",
        },
      ],
      "C"
    ),
    explanation:
      "Penulis menimbang sisi positif (efisiensi biaya, kurangi macet) dan keterbatasan (layanan langsung bagi warga rentan digital), lalu menyimpulkan perlunya penerapan selektif—sikap objektif dan proporsional.",
  },
  {
    code: "TWK-056",
    subtest: "TWK",
    topic: "Bahasa Indonesia (Evaluasi & Refleksi Informasi)",
    prompt:
      'Bacalah kutipan tajuk berikut!\n\n"Penambahan kamera pengawas lalu lintas berbasis kecerdasan buatan di 50 persimpangan utama menurunkan angka pelanggaran penerobosan lampu merah hingga 48 persen dalam tiga bulan. Akan tetapi, di jalan-jalan penghubung yang belum terpasang kamera, tingkat pelanggaran justru naik 15 persen karena sebagian pengendara mencari rute alternatif untuk menghindari pengawasan."\n\nImplikasi strategis yang paling logis dari temuan tersebut adalah...',
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Kamera pengawas lalu lintas tidak berguna karena melanggar privasi pengendara.",
        },
        {
          key: "B",
          text: "Penegakan hukum berbasis teknologi perlu dibarengi edukasi budaya tertib berlalu lintas yang konsisten dan perluasan pengawasan di jalur penghubung.",
        },
        {
          key: "C",
          text: "Semua jalan penghubung harus ditutup agar pengendara wajib melewati persimpangan utama.",
        },
        {
          key: "D",
          text: "Kamera pengawas di persimpangan utama sebaiknya dilepas agar pelanggaran tidak berpindah.",
        },
        {
          key: "E",
          text: "Kepatuhan pengendara di kota tersebut sudah terbentuk secara intrinsik tanpa pengawasan.",
        },
      ],
      "B"
    ),
    explanation:
      "Perpindahan pelanggaran ke jalur tanpa kamera menunjukkan kepatuhan masih bersifat eksternal (takut tilang). Maka teknologi pengawasan harus diiringi edukasi kesadaran berlalu lintas dan cakupan jalur penghubung.",
  },
  {
    code: "TWK-057",
    subtest: "TWK",
    topic: "Bahasa Indonesia (Evaluasi & Refleksi Informasi)",
    prompt:
      'Bacalah penggalan paragraf berikut!\n\n"(1) Penggunaan plastik sekali pakai di pasar tradisional masih tinggi meskipun peraturan pembatasannya telah diterbitkan dua tahun lalu. (2) Sebagian pedagang mengaku kantong ramah lingkungan berbahan singkong harganya masih tiga kali lebih mahal daripada kantong plastik biasa. (3) Selain itu, banyak pembeli belum terbiasa membawa tas belanja sendiri dari rumah. (4) Oleh karena itu, harga bahan pokok di pasar tradisional sering mengalami fluktuasi menjelang hari raya. (5) Dibutuhkan insentif produksi kemasan ramah lingkungan serta kampanye kebiasaan membawa tas guna ulang secara berkelanjutan."\n\nKalimat manakah yang TIDAK padu (sumbang) dalam paragraf tersebut?',
    options: makeBinaryOptions(
      [
        { key: "A", text: "Kalimat (1)" },
        { key: "B", text: "Kalimat (2)" },
        { key: "C", text: "Kalimat (3)" },
        { key: "D", text: "Kalimat (4)" },
        { key: "E", text: "Kalimat (5)" },
      ],
      "D"
    ),
    explanation:
      "Topik utama paragraf adalah tingginya penggunaan plastik sekali pakai di pasar tradisional, penyebabnya, dan solusinya. Kalimat (4) tiba-tiba membahas fluktuasi harga bahan pokok menjelang hari raya sehingga tidak padu.",
  },
  {
    code: "TWK-058",
    subtest: "TWK",
    topic: "Bahasa Indonesia (Kalimat Efektif)",
    prompt:
      "Manakah di antara kalimat berikut yang bebas dari kesalahan logika dan kehematan kata (kalimat efektif)?",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Waktu dan tempat kami persilakan kepada Bapak Kepala Dinas untuk memberikan sambutan.",
        },
        {
          key: "B",
          text: "Untuk mempersingkat waktu, mari kita langsung memasuki acara inti rapat koordinasi.",
        },
        {
          key: "C",
          text: "Kepala Dinas Pendidikan menyampaikan sambutan pada pembukaan rapat koordinasi daerah.",
        },
        {
          key: "D",
          text: "Kepada seluruh peserta yang namanya dipanggil diharap maju ke depan panggung.",
        },
        {
          key: "E",
          text: "Laporan pertanggungjawaban keuangan tersebut telah diserahkan kembali ulang kemarin lusa.",
        },
      ],
      "C"
    ),
    explanation:
      'Kalimat "Kepala Dinas Pendidikan menyampaikan sambutan pada pembukaan rapat koordinasi daerah." logis, baku, dan ringkas. Kalimat lain salah karena "waktu dan tempat dipersilakan" dan "mempersingkat waktu" (seharusnya menghemat waktu) tidak logis; "Kepada seluruh peserta... maju ke depan" kehilangan subjek & pleonasme; serta "kembali ulang" merupakan pleonasme.',
  },
  {
    code: "TWK-059",
    subtest: "TWK",
    topic: "Bahasa Indonesia (Kalimat Efektif)",
    prompt:
      "Perhatikan kalimat berikut:\n\"Kementerian menyelenggarakan pelatihan peningkatan kapasitas aparatur meliputi perencanaan anggaran, pengelolaan arsip digital, dan mengevaluasi kinerja layanan.\"\n\nAgar kalimat tersebut memenuhi syarat kesejajaran bentuk (paralelisme), perbaikan yang tepat adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Mengubah 'mengevaluasi kinerja layanan' menjadi 'evaluasi kinerja layanan'.",
        },
        {
          key: "B",
          text: "Mengubah 'perencanaan anggaran' menjadi 'merencanakan anggaran' saja.",
        },
        {
          key: "C",
          text: "Menghapus kata 'dan' sebelum frasa terakhir.",
        },
        {
          key: "D",
          text: "Menambahkan kata 'yang' sebelum 'meliputi'.",
        },
        {
          key: "E",
          text: "Mengubah 'menyelenggarakan' menjadi 'terselenggara'.",
        },
      ],
      "A"
    ),
    explanation:
      "Rincian sebelumnya berbentuk frasa nomina ('perencanaan anggaran', 'pengelolaan arsip digital'), sehingga unsur ketiga harus sejajar dalam bentuk nomina pula: 'evaluasi kinerja layanan'.",
  },
  {
    code: "TWK-060",
    subtest: "TWK",
    topic: "Bahasa Indonesia (Kalimat Efektif)",
    prompt:
      "Manakah penulisan kata serapan, gabungan kata, dan gelar yang seluruhnya BENAR sesuai EYD V dan KBBI?",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Kualitas layanan publik di bidang teknologi informasi perlu disinergikan secara antarkementerian.",
        },
        {
          key: "B",
          text: "Kwalitas layanan publik di bidang tehnologi informasi perlu di sinergikan secara antar kementerian.",
        },
        {
          key: "C",
          text: "Standarisasi metoda kerja di lingkungan birokrasi harus di evaluasi secara berkala.",
        },
        {
          key: "D",
          text: "Tanggungjawab pengelolaan sistim informasi daerah berada di bawah sekertaris dinas.",
        },
        {
          key: "E",
          text: "Para pegawai di himbau untuk merubah kata sandi akun kerja setiap tiga bulan sekali.",
        },
      ],
      "A"
    ),
    explanation:
      'Kalimat "Kualitas layanan publik di bidang teknologi informasi perlu disinergikan secara antarkementerian." sepenuhnya baku ("kualitas", "teknologi", "disinergikan", dan bentuk terikat "antarkementerian" ditulis serangkai). Kalimat lainnya salah pada bentuk tidak baku seperti "kwalitas/tehnologi/di sinergikan/antar kementerian", "standarisasi/metoda/di evaluasi", "tanggungjawab/sistim/sekertaris", serta "di himbau/merubah" (seharusnya diimbau/mengubah).',
  },
];
