import { makeBinaryOptions, type SeedQuestion } from "./types";

/**
 * Bank Soal 4 (HOTS + Lanjutan) — 30 Soal TWK (TWK-091 s.d. TWK-120)
 * Fokus: Studi kasus konstitusional mendalam, dilema integritas sistemik,
 * geopolitik & kedaulatan digital, ancaman strategis bela negara, serta literasi kritis C5–C6.
 */
export const TWK_QUESTIONS_BATCH_4: SeedQuestion[] = [
  {
    code: "TWK-091",
    subtest: "TWK",
    topic: "Empat Konsensus Kebangsaan",
    prompt:
      "Berdasarkan Pasal 22 UUD NRI Tahun 1945, Presiden berhak menetapkan Peraturan Pemerintah Pengganti Undang-Undang (Perppu) dalam hal ihwal kegentingan yang memaksa. Mengapa mekanisme persetujuan DPR pada persidangan berikutnya menjadi syarat konstitusional yang mutlak dalam prinsip negara hukum demokratis?",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Agar Presiden dapat memperpanjang masa berlaku Perppu tanpa batas waktu meskipun kondisi darurat telah berakhir.",
        },
        {
          key: "B",
          text: "Sebagai instrumen pengawasan legislatif (checks and balances) untuk mencegah penyalahgunaan kewenangan darurat eksekutif dan memastikan norma setingkat undang-undang tetap memiliki legitimasi perwakilan rakyat.",
        },
        {
          key: "C",
          text: "Karena Perppu secara otomatis kedudukannya berada di bawah Peraturan Menteri sampai disetujui oleh Mahkamah Agung.",
        },
        {
          key: "D",
          text: "Untuk membuktikan bahwa DPR tidak lagi memiliki fungsi legislasi saat kondisi negara normal.",
        },
        {
          key: "E",
          text: "Agar seluruh Perppu yang diterbitkan Presiden wajib otomatis disahkan menjadi undang-undang tanpa pembahasan.",
        },
      ],
      "B"
    ),
    explanation:
      "Kewenangan menerbitkan Perppu adalah diskresi konstitusional Presiden saat kegentingan memaksa, tetapi Pasal 22 ayat (2) dan (3) UUD 1945 mewajibkan persetujuan DPR di masa sidang berikutnya (jika ditolak harus dicabut) guna menjaga checks and balances dan kedaulatan rakyat.",
  },
  {
    code: "TWK-092",
    subtest: "TWK",
    topic: "Empat Konsensus Kebangsaan",
    prompt:
      "Dalam penyelenggaraan negara demokratis, kebebasan berekspresi dijamin Pasal 28E ayat (3) UUD 1945. Namun di ruang digital muncul akun-akun yang secara sistematis menyebarkan ujaran kebencian yang menghasut kekerasan terhadap kelompok etnis tertentu dengan dalih kebebasan berpendapat. Penilaian konstitusional yang paling tepat terhadap kasus tersebut adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Negara tidak boleh menindak konten tersebut karena kebebasan berekspresi bersifat mutlak tanpa batas apa pun.",
        },
        {
          key: "B",
          text: "Hasutan kebencian dan kekerasan bukan bagian dari kebebasan berekspresi yang dilindungi, sehingga negara wajib menindaknya secara proporsional berdasarkan hukum (Pasal 28J ayat 2) demi melindungi hak hidup dan keamanan warga lain.",
        },
        {
          key: "C",
          text: "Seluruh kritik warga terhadap kinerja pemerintah juga harus disamakan dengan ujaran kebencian agar mudah diawasi.",
        },
        {
          key: "D",
          text: "Penindakan cukup diserahkan kepada sanksi sosial warganet tanpa penegakan hukum negara.",
        },
        {
          key: "E",
          text: "Kebebasan berekspresi hanya berlaku di media cetak dan tidak mencakup ruang digital.",
        },
      ],
      "B"
    ),
    explanation:
      "Kebebasan berekspresi melindungi kritik demokratis yang damai, tetapi dibatasi oleh Pasal 28J ayat (2) UUD 1945 ketika melanggar hak asasi orang lain—termasuk hasutan kebencian SARA dan kekerasan—melalui penegakan hukum yang adil dan terukur.",
  },
  {
    code: "TWK-093",
    subtest: "TWK",
    topic: "Empat Konsensus Kebangsaan",
    prompt:
      "Sebuah provinsi penghasil sumber daya alam menuntut agar 100 persen penerimaan pajak dan royalti dari wilayahnya hanya dibelanjakan di provinsi tersebut tanpa dibagi melalui mekanisme dana perimbangan nasional ke provinsi kepulauan miskin. Ditinjau dari prinsip NKRI dan sila kelima Pancasila, tuntutan tersebut tidak tepat karena...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Daerah penghasil sama sekali tidak berhak menerima bagian dari dana bagi hasil sumber daya alam.",
        },
        {
          key: "B",
          text: "Dalam negara kesatuan, kekayaan alam dikelola untuk keadilan sosial seluruh rakyat Indonesia melalui perimbangan fiskal yang adil: daerah penghasil mendapat porsi proporsional sambil tetap menopang pemerataan daerah tertinggal.",
        },
        {
          key: "C",
          text: "Pemerintah provinsi tidak berwenang mengelola APBD sendiri dalam sistem otonomi daerah.",
        },
        {
          key: "D",
          text: "Provinsi kepulauan miskin seharusnya membiayai seluruh infrastrukturnya dari pinjaman luar negeri sendiri.",
        },
        {
          key: "E",
          text: "Penerimaan sumber daya alam sepenuhnya hanya boleh dipakai membiayai ibu kota negara.",
        },
      ],
      "B"
    ),
    explanation:
      "Hubungan keuangan pusat dan daerah (Pasal 18A ayat 2 UUD 1945) menerapkan asas keadilan dan keselarasan: daerah penghasil tetap menerima Dana Bagi Hasil (DBH) lebih besar, sementara sebagian lainnya didistribusikan (DAU/DAK) untuk memperkecil ketimpangan antarwilayah dalam bingkai NKRI.",
  },
  {
    code: "TWK-094",
    subtest: "TWK",
    topic: "Empat Konsensus Kebangsaan",
    prompt:
      "Dalam pembentukan sebuah rancangan undang-undang yang berdampak luas pada hajat hidup masyarakat adat, pembentuk undang-undang membuka ruang partisipasi bermakna (meaningful participation) yang meliputi hak didengarkan pendapatnya, hak dipertimbangkan pendapatnya, dan hak mendapatkan penjelasan atas pendapat yang diberikan. Praktik tersebut merupakan pengejawantahan paling mendalam dari...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Demokrasi prosedural semata yang cukup diukur dari mayoritas suara di parlemen.",
        },
        {
          key: "B",
          text: "Demokrasi deliberatif berlandaskan sila keempat Pancasila dan prinsip kedaulatan rakyat dalam UUD 1945.",
        },
        {
          key: "C",
          text: "Pengalihan kewenangan legislasi penuh dari DPR kepada kelompok masyarakat sipil.",
        },
        {
          key: "D",
          text: "Penghapusan asas kepastian hukum dalam pembentukan peraturan perundang-undangan.",
        },
        {
          key: "E",
          text: "Sentralisasi pengambilan keputusan publik oleh lembaga eksekutif semata.",
        },
      ],
      "B"
    ),
    explanation:
      "Putusan MK mengenai meaningful participation menegaskan bahwa musyawarah (sila keempat) bukan sekadar formalitas rapat, melainkan dialog substantif yang menghormati hak konstitusional warga terdampak.",
  },
  {
    code: "TWK-095",
    subtest: "TWK",
    topic: "Empat Konsensus Kebangsaan",
    prompt:
      "Dewan Perwakilan Daerah (DPD) memiliki peran konstitusional dalam sistem perwakilan Indonesia pasca amandemen UUD 1945. Pernyataan manakah yang PALING TEPAT menggambarkan batas kewenangan DPD menurut Pasal 22D UUD NRI Tahun 1945?",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "DPD berwenang mengajukan RUU terkait otonomi daerah serta ikut membahasnya bersama DPR dan Presiden, tetapi keputusan persetujuan pengesahan akhir tetap berada pada DPR dan Presiden.",
        },
        {
          key: "B",
          text: "DPD memiliki hak veto mutlak untuk membatalkan setiap undang-undang yang telah disetujui DPR dan Presiden.",
        },
        {
          key: "C",
          text: "DPD hanya bertugas memilih kepala daerah provinsi secara langsung tanpa fungsi legislasi apa pun.",
        },
        {
          key: "D",
          text: "DPD berwenang mengesahkan APBN secara sepihak apabila DPR tidak mencapai kuorum.",
        },
        {
          key: "E",
          text: "DPD berwenang memutus pembubaran partai politik yang melanggar otonomi daerah.",
        },
      ],
      "A"
    ),
    explanation:
      "Berdasarkan Pasal 22D UUD 1945 (dan Putusan MK terkait kewenangan DPD), DPD dapat mengajukan RUU terkait daerah, ikut membahasnya secara tripartit dengan DPR dan Presiden, memberi pertimbangan (mis. APBN/pajak/pendidikan/agama), serta mengawasi pelaksanaannya, sedangkan persetujuan pengesahan akhir tetap di DPR dan Presiden.",
  },
  {
    code: "TWK-096",
    subtest: "TWK",
    topic: "Empat Konsensus Kebangsaan",
    prompt:
      "Sebuah peraturan kepala daerah mewajibkan penyediaan fasilitas ibadah yang memadai di mal dan pusat layanan publik milik pemda bagi berbagai pemeluk agama secara proporsional, bukan hanya bagi satu agama tertentu. Kebijakan ini merefleksikan pemaknaan sila pertama Pancasila yang...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Menjadikan Indonesia sebagai negara teokrasi berdasarkan satu agama tunggal.",
        },
        {
          key: "B",
          text: "Menempatkan negara sebagai fasilitator kehidupan beragama yang adil, inklusif, dan melindungi kebebasan beribadah seluruh warga sesuai keyakinan masing-masing.",
        },
        {
          key: "C",
          text: "Mewajibkan negara mencampuri urusan doktrin internal setiap agama.",
        },
        {
          key: "D",
          text: "Memisahkan secara mutlak nilai moral ketuhanan dari seluruh ruang publik.",
        },
        {
          key: "E",
          text: "Membatasi pembangunan ruang ibadah hanya di kawasan permukiman khusus.",
        },
      ],
      "B"
    ),
    explanation:
      "Sila pertama Pancasila berpasangan dengan Pasal 29 UUD 1945 menjadikan Indonesia bukan negara agama tunggal dan bukan negara sekuler ekstrem, melainkan negara berketuhanan yang adil menjamin dan memfasilitasi kebebasan beribadah semua pemeluk agama.",
  },
  {
    code: "TWK-097",
    subtest: "TWK",
    topic: "Empat Konsensus Kebangsaan",
    prompt:
      "Pancasila memiliki tiga dimensi sebagai ideologi terbuka: dimensi idealitas, dimensi normatif, dan dimensi realitas. Apabila nilai keadilan sosial dalam Pancasila berhasil diterjemahkan secara konkret ke dalam UU Sistem Jaminan Sosial Nasional dan program perlindungan pekerja informal yang terukur, maka dimensi yang paling terwujud adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Dimensi normatif (penjabaran nilai dasar ke dalam norma hukum) yang bergerak menuju dimensi realitas (dampak nyata di masyarakat).",
        },
        {
          key: "B",
          text: "Dimensi dogmatis yang menutup ruang evaluasi terhadap efektivitas kebijakan publik.",
        },
        {
          key: "C",
          text: "Dimensi simbolik semata karena peraturan perundang-undangan terpisah dari Pancasila.",
        },
        {
          key: "D",
          text: "Dimensi elitis karena hanya dirumuskan oleh kalangan akademisi hukum.",
        },
        {
          key: "E",
          text: "Dimensi statis karena menolak penyesuaian terhadap perubahan struktur ketenagakerjaan.",
        },
      ],
      "A"
    ),
    explanation:
      "Penerjemahan nilai ideal (idealitas) menjadi regulasi hukum operasional (normatif) yang benar-benar dirasakan manfaatnya oleh pekerja informal (realitas) menunjukkan bekerjanya ketiga dimensi ideologi terbuka Pancasila secara utuh.",
  },
  {
    code: "TWK-098",
    subtest: "TWK",
    topic: "Integritas ASN",
    prompt:
      "Dalam pengadaan berbasis e-katalog pemerintah, seorang pejabat pembuat komitmen (PPK) memecah satu paket pekerjaan konstruksi bernilai besar menjadi delapan paket kecil terpisah di bawah ambang batas tender agar dapat menunjuk langsung perusahaan milik koleganya. Pelanggaran integritas dan tata kelola pengadaan dalam modus 'pemecahan paket' (split procurement) ini adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Strategi efisiensi pengadaan yang sah karena mempercepat realisasi belanja modal daerah.",
        },
        {
          key: "B",
          text: "Rekayasa administratif untuk menghindari mekanisme kompetisi terbuka (tender) yang melanggar prinsip transparansi, persaingan sehat, dan akuntabilitas keuangan negara.",
        },
        {
          key: "C",
          text: "Kebijakan afirmasi usaha mikro yang dibenarkan meski seluruh delapan paket dimenangkan satu pihak terafiliasi.",
        },
        {
          key: "D",
          text: "Kekeliruan ketik dokumen perencanaan yang tidak memiliki konsekuensi hukum maupun etik.",
        },
        {
          key: "E",
          text: "Bentuk fleksibilitas diskresi anggaran selama pekerjaan fisik akhirnya terbangun.",
        },
      ],
      "B"
    ),
    explanation:
      "Memecah paket pengadaan untuk menghindari tender/seleksi terbuka (split procurement) secara tegas dilarang dalam regulasi Pengadaan Barang/Jasa Pemerintah dan merupakan modus klasik korupsi pengadaan.",
  },
  {
    code: "TWK-099",
    subtest: "TWK",
    topic: "Integritas ASN",
    prompt:
      "Seorang pegawai bidang pengawasan perbankan/keuangan menemukan celah data kinerja perusahaan publik yang belum diumumkan ke pasar (inside information) saat melakukan pemeriksaan resmi. Ia tidak membeli saham atas namanya sendiri, tetapi membisikkan informasi tersebut kepada saudara iparnya untuk meraup keuntungan di pasar modal. Perilaku tersebut merupakan pelanggaran integritas berat berupa...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Wajar dilakukan karena pegawai yang bersangkutan tidak memiliki rekening efek pribadi.",
        },
        {
          key: "B",
          text: "Penyalahgunaan informasi rahasia jabatan untuk keuntungan pribadi/pihak terafiliasi (insider trading / tipping) yang mencederai sumpah jabatan dan integritas pasar.",
        },
        {
          key: "C",
          text: "Bentuk literasi investasi keluarga yang tidak merugikan keuangan negara secara langsung.",
        },
        {
          key: "D",
          text: "Pelanggaran ringan etika komunikasi yang cukup diselesaikan dengan permintaan maaf lisan.",
        },
        {
          key: "E",
          text: "Kewajiban keterbukaan informasi publik sesuai UU KIP.",
        },
      ],
      "B"
    ),
    explanation:
      "Membocorkan informasi rahasia jabatan (tipping) kepada kerabat untuk memperoleh keuntungan finansial melanggar sumpah rahasia jabatan, etika ASN, dan hukum pasar modal (insider trading), meskipun tidak bertransaksi atas nama sendiri.",
  },
  {
    code: "TWK-100",
    subtest: "TWK",
    topic: "Integritas ASN",
    prompt:
      "Dalam seleksi terbuka pengisian Jabatan Pimpinan Tinggi (JPT), panitia menemukan bahwa seorang kandidat yang memiliki kedekatan politis dengan pejabat pembina kepegawaian memperoleh nilai wawancara subjektif melonjak drastis sehingga melampaui kandidat lain yang jauh unggul pada rekam jejak, karya tulis, dan asesmen kompetensi objektif. Ancaman utama praktik semacam ini terhadap sistem merit ASN adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Mempercepat keselarasan politik antara birokrasi dan partai pendukung pemerintah.",
        },
        {
          key: "B",
          text: "Meruntuhkan prinsip meritokrasi, memicu demotivasi talenta berintegritas, serta menurunkan kualitas pelayanan dan objektivitas kebijakan publik.",
        },
        {
          key: "C",
          text: "Tidak berdampak signifikan karena penilaian wawancara memang seharusnya bersifat bebas tanpa rubrik.",
        },
        {
          key: "D",
          text: "Meningkatkan efisiensi anggaran karena proses asesmen kompetensi bisa ditiadakan di masa depan.",
        },
        {
          key: "E",
          text: "Menjamin seluruh bawahan akan lebih patuh pada instruksi pimpinan baru.",
        },
      ],
      "B"
    ),
    explanation:
      "Sistem merit (UU ASN) mewajibkan pengangkatan berbasis kualifikasi, kompetensi, dan kinerja secara adil tanpa diskriminasi/patronase politik. Intervensi subjektif merusak kepercayaan internal birokrasi dan mutu layanan publik.",
  },
  {
    code: "TWK-101",
    subtest: "TWK",
    topic: "Integritas ASN",
    prompt:
      "Seorang pegawai teknologi informasi pemerintah mengembangkan kode sumber (source code) aplikasi layanan publik selama jam dinas menggunakan fasilitas dan anggaran instansi. Kemudian ia menjual kode sumber yang sama secara pribadi kepada pemerintah daerah lain melalui perusahaan rintisan miliknya. Pelanggaran integritas utama dalam kasus tersebut adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Tidak melanggar apa pun karena kode sumber adalah hasil pemikiran kreatif pribadinya.",
        },
        {
          key: "B",
          text: "Penggelapan/komersialisasi aset kekayaan intelektual milik negara yang dihasilkan dalam hubungan dinas dan konflik kepentingan jabatan.",
        },
        {
          key: "C",
          text: "Inovasi kewirausahaan ASN yang patut dicontoh untuk mempercepat replikasi SPBE.",
        },
        {
          key: "D",
          text: "Pelanggaran hak cipta hanya terjadi apabila aplikasi tersebut dijual ke luar negeri.",
        },
        {
          key: "E",
          text: "Kesalahan administratif ringan karena tidak mengambil barang fisik dari kantor.",
        },
      ],
      "B"
    ),
    explanation:
      "Karya cipta/perangkat lunak yang dibuat dalam hubungan dinas menggunakan sumber daya negara merupakan aset/kekayaan intelektual instansi (UU Hak Cipta & tata kelola BMN/SPBE); mereplikasikannya antar-pemda dilakukan secara resmi dan gratis melalui skema berbagi pakai aplikasi SPBE, bukan dijual pribadi.",
  },
  {
    code: "TWK-102",
    subtest: "TWK",
    topic: "Integritas ASN",
    prompt:
      "Dalam penyaluran bantuan sosial tunai daerah, hasil pemadanan data menunjukkan 400 nama penerima masih tercantum padahal telah meninggal dunia atau pindah domisili ke luar provinsi. Oknum petugas lapangan mengusulkan agar dana tetap dicairkan dulu lalu 'dialihkan diam-diam' ke warga lain tanpa pembaruan SK penerima agar realisasi anggaran terlihat 100 persen. Sikap berintegritas yang wajib diambil adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Menyetujui pengalihan diam-diam tersebut karena tujuannya tetap membantu warga miskin.",
        },
        {
          key: "B",
          text: "Menghentikan pencairan pada data tidak valid, melakukan pemutakhiran dan verifikasi ulang DTKS/SK penerima secara transparan sesuai prosedur, sehingga penyaluran tepat sasaran dan dapat dipertanggungjawabkan secara hukum.",
        },
        {
          key: "C",
          text: "Tetap mencairkan dana ke rekening lama agar tidak memperlambat laporan triwulan.",
        },
        {
          key: "D",
          text: "Menghapus seluruh program bantuan sosial di wilayah tersebut untuk menghindari risiko audit.",
        },
        {
          key: "E",
          text: "Membiarkan oknum lapangan mengatur pembagiannya asalkan ada tanda tangan warga penerima pengganti di kertas kosong.",
        },
      ],
      "B"
    ),
    explanation:
      "Niat baik tidak membenarkan manipulasi pertanggungjawaban keuangan negara. Pemutakhiran data dan revisi SK penerima secara resmi menjamin bantuan tepat sasaran sekaligus bebas dari temuan fiktif/penyelewengan.",
  },
  {
    code: "TWK-103",
    subtest: "TWK",
    topic: "Integritas ASN",
    prompt:
      "Mengapa konflik kepentingan (conflict of interest) tetap wajib dideklarasikan dan dimitigasi oleh seorang ASN meskipun yang bersangkutan merasa sangat yakin mampu mengambil keputusan secara objektif dan tidak menerima imbalan apa pun?",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Karena integritas publik tidak hanya menuntut kebenaran niat pribadi, tetapi juga keterjagaan persepsi keadilan (appearance of impartiality) serta perlindungan institusi dari bias tak sadar dan gugatan publik.",
        },
        {
          key: "B",
          text: "Karena aturan konflik kepentingan hanya berlaku bagi pejabat yang pernah terbukti korupsi sebelumnya.",
        },
        {
          key: "C",
          text: "Karena seluruh ASN dianggap tidak pernah mampu berpikir objektif dalam kondisi apa pun.",
        },
        {
          key: "D",
          text: "Karena deklarasi konflik kepentingan otomatis membuat pejabat tersebut dibebaskan dari seluruh tugas kantor.",
        },
        {
          key: "E",
          text: "Karena konflik kepentingan baru terjadi apabila sudah ada transfer uang ke rekening pribadi.",
        },
      ],
      "A"
    ),
    explanation:
      "Tata kelola publik mengenal tiga jenis konflik kepentingan: aktual, potensial, dan tampak (perceived). Deklarasi dan recusal melindungi objektivitas keputusan dari bias kognitif sekaligus menjaga kepercayaan masyarakat pada kenetralan institusi.",
  },
  {
    code: "TWK-104",
    subtest: "TWK",
    topic: "Nasionalisme",
    prompt:
      "Indonesia memiliki tiga Alur Laut Kepulauan Indonesia (ALKI) yang menjadi jalur pelayaran vital perdagangan dunia berdasarkan UNCLOS 1982. Implikasi strategis konsep negara kepulauan (Archipelagic State) terhadap penguatan nasionalisme maritim Indonesia di abad ke-21 adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Menutup seluruh jalur pelayaran internasional yang melintasi perairan Nusantara tanpa kecuali.",
        },
        {
          key: "B",
          text: "Menegakkan kedaulatan dan pengawasan keamanan maritim secara berdaulat sembari memanfaatkan posisi silang dunia melalui penguatan pelabuhan hub, industri perkapalan, dan ekonomi biru nasional.",
        },
        {
          key: "C",
          text: "Menyerahkan pengawasan keselamatan pelayaran ALKI sepenuhnya kepada armada asing agar hemat anggaran.",
        },
        {
          key: "D",
          text: "Memfokuskan seluruh pembangunan ekonomi hanya di daratan pedalaman karena laut sulit dijaga.",
        },
        {
          key: "E",
          text: "Menghapus zona ekonomi eksklusif agar kapal penangkap ikan negara lain bebas beroperasi.",
        },
      ],
      "B"
    ),
    explanation:
      "Pengakuan Indonesia sebagai negara kepulauan (UNCLOS 1982) memberi kedaulatan penuh atas perairan kepulauan disertai hak lintas damai/ALKI. Nasionalisme maritim modern memadukan penjagaan kedaulatan laut dengan optimalisasi nilai tambah ekonomi biru dan logistik maritim.",
  },
  {
    code: "TWK-105",
    subtest: "TWK",
    topic: "Nasionalisme",
    prompt:
      "Sejumlah motif tenun tradisional, pengetahuan obat herbal turun-temurun, dan kesenian lokal Indonesia rentan diklaim secara komersial oleh pihak asing tanpa pengakuan asal-usul maupun pembagian manfaat. Langkah kebijakan nasionalisme kebudayaan yang paling efektif secara hukum internasional adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Melarang masyarakat lokal mempromosikan tenun dan kesenian daerah ke luar negeri.",
        },
        {
          key: "B",
          text: "Menginventarisasi dan mencatatkan Kekayaan Intelektual Komunal (ekspresi budaya tradisional, pengetahuan tradisional, dan indikasi geografis) secara resmi serta memberdayakan komunitas adat pemiliknya secara ekonomi.",
        },
        {
          key: "C",
          text: "Cukup melakukan protes di media sosial setiap kali terjadi klaim oleh pihak luar.",
        },
        {
          key: "D",
          text: "Mengubah seluruh motif tradisional agar tidak lagi memiliki ciri khas daerah.",
        },
        {
          key: "E",
          text: "Menyerahkan hak paten seluruh motif tradisional kepada perusahaan asing agar cepat mendunia.",
        },
      ],
      "B"
    ),
    explanation:
      "Perlindungan hukum berbasis Kekayaan Intelektual Komunal (KIK) dan Indikasi Geografis (IG) memberi bukti kepemilikan defensif maupun komersial yang diakui secara hukum sekaligus menyejahterakan komunitas pewaris budaya.",
  },
  {
    code: "TWK-106",
    subtest: "TWK",
    topic: "Nasionalisme",
    prompt:
      "Di era model bahasa besar (AI generatif), sebagian besar data latih global didominasi bahasa Inggris sehingga nuansa budaya, sejarah, dan ratusan bahasa daerah Indonesia kurang terwakili atau kerap keliru direpresentasikan. Upaya peneliti dan pemerintah membangun korpus terbuka Bahasa Indonesia serta dokumentasi bahasa daerah untuk teknologi AI merupakan bentuk nasionalisme baru karena...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Menjaga kedaulatan kultural, akurasi narasi sejarah bangsa, dan kelestarian khazanah bahasa Nusantara di ekosistem kecerdasan buatan global.",
        },
        {
          key: "B",
          text: "Melarang warga Indonesia menggunakan teknologi kecerdasan buatan berbahasa Inggris.",
        },
        {
          key: "C",
          text: "Menggantikan Bahasa Indonesia sebagai bahasa negara dengan bahasa pemrograman.",
        },
        {
          key: "D",
          text: "Menutup akses ilmu pengetahuan internasional bagi pelajar Indonesia.",
        },
        {
          key: "E",
          text: "Mengurangi fungsi lembaga kebahasaan nasional di daerah.",
        },
      ],
      "A"
    ),
    explanation:
      "Kedaulatan bahasa dan budaya di era AI (sovereign AI/korpus lokal) mencegah kepunahan bahasa daerah serta memastikan representasi sejarah dan nilai keindonesiaan tetap akurat di ruang pengetahuan digital dunia.",
  },
  {
    code: "TWK-107",
    subtest: "TWK",
    topic: "Nasionalisme",
    prompt:
      "Program transisi menuju energi bersih (dekarbonisasi) menuntut penutupan bertahap pembangkit listrik berbahan bakar fosil, yang berpotensi berdampak pada pekerja tambang dan ekonomi daerah penghasil batu bara. Penerapan nasionalisme ekonomi berkeadilan (just energy transition) menuntut pemerintah untuk...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Menutup seluruh tambang secara mendadak tanpa menyiapkan skema perlindungan tenaga kerja daerah.",
        },
        {
          key: "B",
          text: "Merancang transisi bertahap disertai pelatihan ulang tenaga kerja (reskilling), diversifikasi ekonomi daerah terdampak, dan penguasaan teknologi energi terbarukan dalam negeri.",
        },
        {
          key: "C",
          text: "Menolak seluruh komitmen pengurangan emisi demi mempertahankan eksploitasi fosil tanpa batas.",
        },
        {
          key: "D",
          text: "Mengimpor 100 persen komponen panel surya dan tenaga ahli dari luar negeri tanpa alih teknologi.",
        },
        {
          key: "E",
          text: "Membebankan seluruh biaya transisi energi kepada masyarakat berpenghasilan rendah.",
        },
      ],
      "B"
    ),
    explanation:
      "Transisi energi berkeadilan (just transition) menyelaraskan keberlanjutan lingkungan dengan kemandirian industri energi hijau dalam negeri dan perlindungan sosial-ekonomi pekerja daerah terdampak.",
  },
  {
    code: "TWK-108",
    subtest: "TWK",
    topic: "Nasionalisme",
    prompt:
      "Dalam sejarah pergerakan nasional, lahirnya konsep 'Indonesia' sebagai identitas bersama yang inklusif—bukan berdasarkan satu etnis mayoritas—memiliki keunggulan strategis yang terus relevan hingga 2026, yaitu...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Menciptakan rasa kepemilikan setara (civic identity) di mana setiap suku, agama, dan daerah merasa menjadi pemilik sah republik yang sama.",
        },
        {
          key: "B",
          text: "Menghapus seluruh identitas budaya lokal agar warga hanya mengenal satu tradisi tunggal.",
        },
        {
          key: "C",
          text: "Membatasi partisipasi politik warga berdasarkan asal pulau kelahiran.",
        },
        {
          key: "D",
          text: "Menjadikan sejarah kerajaan tertentu sebagai satu-satunya tolok ukur kewarganegaraan.",
        },
        {
          key: "E",
          text: "Melemahkan peran bahasa daerah di lingkungan keluarga.",
        },
      ],
      "A"
    ),
    explanation:
      "Nasionalisme Indonesia adalah nasionalisme kewargaan (civic nationalism) yang inklusif: semua kelompok dari Aceh hingga Papua memiliki kedudukan setara sebagai pemilik sah NKRI tanpa subordinasi etnis.",
  },
  {
    code: "TWK-109",
    subtest: "TWK",
    topic: "Bela Negara",
    prompt:
      "Lebih dari 95 persen lalu lintas komunikasi internet, transaksi perbankan, dan pertukaran data internasional Indonesia melewati kabel serat optik bawah laut di perairan Nusantara. Kerusakan atau sabotase terhadap infrastruktur kritis bawah laut tersebut merupakan ancaman serius karena...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Dapat melumpuhkan layanan keuangan, sistem pemerintahan elektronik, konektivitas antarwilayah, serta stabilitas ekonomi dan pertahanan nasional.",
        },
        {
          key: "B",
          text: "Hanya mengganggu akses hiburan streaming warga di kota besar semata.",
        },
        {
          key: "C",
          text: "Tidak berdampak pada sistem pemerintahan karena seluruh data negara hanya memakai jaringan telepon kabel lama.",
        },
        {
          key: "D",
          text: "Kabel bawah laut sepenuhnya merupakan tanggung jawab negara pembuat perangkat tanpa kaitan dengan kedaulatan RI.",
        },
        {
          key: "E",
          text: "Kerusakan kabel bawah laut tidak pernah memengaruhi sistem transaksi perbankan nasional.",
        },
      ],
      "A"
    ),
    explanation:
      "Kabel komunikasi bawah laut merupakan Infrastruktur Informasi Vital (IIV). Pengamanan koridor kabel, redundansi jalur (termasuk satelit nasional), dan penegakan aturan zona larang jangkar adalah bagian strategis Bela Negara di domain maritim dan siber.",
  },
  {
    code: "TWK-110",
    subtest: "TWK",
    topic: "Bela Negara",
    prompt:
      "Maraknya praktik judi daring (online gambling) lintas negara dan pencucian uang digital yang menyasar masyarakat luas termasuk sebagian aparatur negara dipandang sebagai ancaman nyata terhadap ketahanan nasional. Dampak paling mendasar yang melemahkan ketahanan bangsa adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Menggerus produktivitas SDM dan daya beli rumah tangga, memicu aliran modal keluar negeri secara ilegal, serta membuka kerentanan korupsi dan penyalahgunaan wewenang aparatur yang terlilit utang.",
        },
        {
          key: "B",
          text: "Hanya berdampak pada berkurangnya waktu istirahat pengguna ponsel tanpa implikasi ekonomi maupun sosial.",
        },
        {
          key: "C",
          text: "Meningkatkan literasi transaksi keuangan digital masyarakat pedesaan.",
        },
        {
          key: "D",
          text: "Tidak berkaitan dengan integritas ASN selama dilakukan di luar jam kerja kantor.",
        },
        {
          key: "E",
          text: "Cukup diatasi dengan mengimbau operator seluler menaikkan tarif paket data.",
        },
      ],
      "A"
    ),
    explanation:
      "Judi daring lintas batas adalah ancaman nirmiliter di bidang ekonomi, sosial, dan integritas aparatur (utang memicu korupsi/pembocoran data). Menolak tegas, melaporkan situs/rekening ilegal, dan menjaga disiplin diri adalah wujud nyata Bela Negara.",
  },
  {
    code: "TWK-111",
    subtest: "TWK",
    topic: "Bela Negara",
    prompt:
      "Ketahanan pangan nasional menghadapi tantangan ganda: alih fungsi lahan sawah subur menjadi kawasan non-pertanian, penuaan demografi petani, dan gangguan iklim El Niño/La Niña. Kontribusi Bela Negara berbasis profesi bagi ASN perencana daerah untuk menjawab ancaman strategis ini adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Mengandalkan impor beras jangka panjang karena lebih cepat tersedia dibanding membenahi produksi lokal.",
        },
        {
          key: "B",
          text: "Menegakkan perlindungan Lahan Pertanian Pangan Berkelanjutan (LP2B) dalam tata ruang, mendorong diversifikasi pangan lokal, serta memfasilitasi modernisasi pertanian pintar untuk menarik petani muda.",
        },
        {
          key: "C",
          text: "Mengizinkan konversi seluruh sawah irigasi teknis menjadi pusat perbelanjaan demi kenaikan pajak bangunan.",
        },
        {
          key: "D",
          text: "Menghapus subsidi irigasi desa agar petani beralih profesi ke sektor jasa perkotaan.",
        },
        {
          key: "E",
          text: "Menyeragamkan konsumsi pangan seluruh provinsi hanya bergantung pada satu komoditas tunggal.",
        },
      ],
      "B"
    ),
    explanation:
      "Kedaulatan dan ketahanan pangan merupakan pilar pertahanan nirmiliter. Perlindungan LP2B, diversifikasi pangan lokal, dan regenerasi petani melalui teknologi menjaga ketangguhan bangsa menghadapi krisis pangan global.",
  },
  {
    code: "TWK-112",
    subtest: "TWK",
    topic: "Bela Negara",
    prompt:
      "Menjelang pemilihan umum, tim pemantau siber menemukan operasi pengaruh (influence operation) terkoordinasi menggunakan ribuan akun bot otomatis dan video deepfake untuk memicu kerusuhan antarwarga serta mendeligitimasi proses demokrasi. Langkah Bela Negara kolaboratif yang paling tepat untuk menjaga kedaulatan demokrasi adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Mematikan jaringan internet nasional selama satu bulan penuh sebelum pemungutan suara.",
        },
        {
          key: "B",
          text: "Memperkuat deteksi dini disinformasi lintas lembaga (BSSN, Komdigi, penyelenggara pemilu, media kredibel), mempercepat klarifikasi berbasis bukti terbuka, dan meningkatkan ketahanan literasi digital warga.",
        },
        {
          key: "C",
          text: "Membentuk pasukan akun bot tandingan milik instansi untuk menyerang balik di kolom komentar.",
        },
        {
          key: "D",
          text: "Membiarkan seluruh informasi beredar bebas tanpa verifikasi agar tidak dituduh membatasi internet.",
        },
        {
          key: "E",
          text: "Melarang jurnalis meliput tahapan penghitungan suara di tingkat daerah.",
        },
      ],
      "B"
    ),
    explanation:
      "Pertahanan ruang informasi demokratis menghadapi operasi pengaruh siber tidak dilakukan dengan pemadaman total atau bot manipulatif, melainkan sinergi deteksi dini, transparansi fakta, dan penguatan literasi kritis masyarakat.",
  },
  {
    code: "TWK-113",
    subtest: "TWK",
    topic: "Bela Negara",
    prompt:
      "Dalam kondisi bencana besar berskala lintas provinsi, mengapa sinergi antara TNI/Polri, BNPB/BPBD, kementerian teknis, pemerintah daerah, relawan masyarakat, dan dunia usaha menjadi bukti hidup efektivitas doktrin pertahanan semesta Indonesia?",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Karena ancaman nirmiliter berskala besar melampaui kapasitas satu sektor semata, sehingga mobilisasi terkoordinasi seluruh komponen bangsa mempercepat penyelamatan jiwa dan pemulihan kedaulatan layanan publik.",
        },
        {
          key: "B",
          text: "Karena instansi sipil dilarang terlibat dalam manajemen logistik pengungsian.",
        },
        {
          key: "C",
          text: "Karena dunia usaha mengambil alih komando tanggap darurat menggantikan pemerintah daerah.",
        },
        {
          key: "D",
          text: "Karena penanganan bencana hanya membutuhkan kekuatan persenjataan militer.",
        },
        {
          key: "E",
          text: "Karena relawan masyarakat bekerja terpisah tanpa perlu koordinasi dengan pos komando resmi.",
        },
      ],
      "A"
    ),
    explanation:
      "Pentahelix penanggulangan bencana merefleksikan semangat kesemestaan (Sishankamrata) pada spektrum ancaman nirmiliter: seluruh potensi bangsa bersatu di bawah komando terkoordinasi untuk melindungi keselamatan rakyat.",
  },
  {
    code: "TWK-114",
    subtest: "TWK",
    topic: "Bahasa Indonesia (Evaluasi & Refleksi Informasi)",
    prompt:
      'Bacalah dua kutipan studi berikut dengan saksama!\n\nKutipan 1: "Laporan tahunan Dinas Perhubungan Kota M mengklaim keberhasilan program perluasan jalur sepeda sepanjang 45 km karena jumlah pesepeda pada akhir pekan di kawasan taman kota meningkat 85 persen dibandingkan tahun sebelumnya."\nKutipan 2: "Survei mobilitas harian komuter kerja oleh lembaga riset independen pada tahun yang sama menemukan bahwa pangsa perjalanan berangkat kerja menggunakan sepeda di Kota M stagnan di angka 1,4 persen, terutama karena jalur sepeda terputus-putus di persimpangan utama, sering dipakai parkir liar, dan minim fasilitas parkir aman di stasiun transit."\n\nEvaluasi kritis paling tepat terhadap klaim keberhasilan pada Kutipan 1 adalah...',
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Klaim Kutipan 1 sepenuhnya bohong karena tidak ada warga Kota M yang bersepeda di akhir pekan.",
        },
        {
          key: "B",
          text: "Kutipan 1 menggunakan indikator rekreasi akhir pekan yang kurang relevan (misaligned metric) untuk mengukur keberhasilan transportasi komuter harian, padahal hambatan keselamatan dan konektivitas jalur kerja belum teratasi.",
        },
        {
          key: "C",
          text: "Kedua kutipan membuktikan bahwa jalur sepeda sebaiknya dibongkar seluruhnya untuk melebarkan jalan mobil.",
        },
        {
          key: "D",
          text: "Survei independen pada Kutipan 2 tidak sah karena tidak menghitung pesepeda rekreasi hari Minggu.",
        },
        {
          key: "E",
          text: "Stagnasi 1,4 persen disebabkan oleh harga sepeda yang terlalu mahal di Kota M.",
        },
      ],
      "B"
    ),
    explanation:
      "Kutipan 1 menonjolkan metrik rekreasi akhir pekan (+85%) untuk mengklaim keberhasilan kebijakan, sementara Kutipan 2 mengungkap tujuan mobilitas harian/komuter masih stagnan (1,4%) akibat jalur terputus, parkir liar, dan minim integrasi transit.",
  },
  {
    code: "TWK-115",
    subtest: "TWK",
    topic: "Bahasa Indonesia (Evaluasi & Refleksi Informasi)",
    prompt:
      'Bacalah argumen kebijakan berikut!\n\n"Hasil uji coba kelas digital di 10 sekolah unggulan ibu kota menunjukkan kenaikan rata-rata nilai matematika sebesar 18 poin setelah setiap siswa diberikan tablet dan akses platform belajar adaptif. Dengan bukti kuat ini, pemerintah cukup membagikan tablet ke seluruh sekolah di pelosok negeri agar kesenjangan mutu pendidikan nasional langsung teratasi dalam satu tahun."\n\nKelemahan paling mendasar dari inferensi rekomendasi kebijakan di atas adalah...',
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Menggeneralisasi sampel tidak representatif (selection bias) dari sekolah unggulan ibu kota ke seluruh pelosok tanpa memperhitungkan prasyarat infrastruktur listrik, internet, kesiapan guru, dan pemeliharaan perangkat.",
        },
        {
          key: "B",
          text: "Menyimpulkan bahwa nilai matematika siswa di sekolah unggulan ibu kota mengalami penurunan.",
        },
        {
          key: "C",
          text: "Menggunakan tablet untuk mata pelajaran matematika padahal tablet hanya cocok untuk mata pelajaran bahasa.",
        },
        {
          key: "D",
          text: "Mengabaikan fakta bahwa seluruh sekolah di pelosok negeri sudah memiliki akses serat optik berkecepatan tinggi.",
        },
        {
          key: "E",
          text: "Terlalu banyak melibatkan sekolah percontohan sehingga datanya sulit dianalisis.",
        },
      ],
      "A"
    ),
    explanation:
      "Sekolah unggulan ibu kota telah memiliki listrik stabil, internet cepat, guru terlatih, dan literasi digital tinggi. Menggeneralisasi hasil pilot dari kondisi ideal tersebut ke pelosok tanpa membenahi ekosistem pendukung merupakan bias sampel dan simplifikasi kebijakan.",
  },
  {
    code: "TWK-116",
    subtest: "TWK",
    topic: "Bahasa Indonesia (Evaluasi & Refleksi Informasi)",
    prompt:
      'Bacalah paragraf berikut dengan teliti!\n\n"Kenaikan upah minimum yang terukur memang meningkatkan daya beli pekerja formal di sektor manufaktur, tetapi dampak keseluruhannya terhadap penurunan kemiskinan nasional sering kali lebih kecil dari perkiraan. Hal itu terjadi karena lebih dari separuh angkatan kerja berada di sektor informal yang tidak tersentuh regulasi upah minimum. Bahkan, jika kenaikan upah formal melampaui pertumbuhan produktivitas usaha kecil, sebagian perusahaan padat karya berisiko mengurangi perekrutan pegawai tetap."\n\nPernyataan manakah yang PALING DIDUKUNG oleh isi paragraf di atas?',
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Kebijakan upah minimum harus dihapus sepenuhnya karena selalu meningkatkan angka kemiskinan.",
        },
        {
          key: "B",
          text: "Penurunan kemiskinan yang efektif tidak dapat bertumpu pada kebijakan upah minimum semata, melainkan perlu disertai peningkatan produktivitas usaha dan pemberdayaan pekerja sektor informal.",
        },
        {
          key: "C",
          text: "Sebagian besar angkatan kerja nasional saat ini bekerja di sektor manufaktur formal.",
        },
        {
          key: "D",
          text: "Kenaikan upah minimum tidak memberikan pengaruh apa pun terhadap daya beli pekerja formal.",
        },
        {
          key: "E",
          text: "Perusahaan padat karya selalu menaikkan jumlah perekrutan tetap ketika upah naik melampaui produktivitas.",
        },
      ],
      "B"
    ),
    explanation:
      "Teks menjelaskan keterbatasan jangkauan upah minimum (karena mayoritas pekerja informal) serta risiko jika tidak diimbangi produktivitas. Kesimpulan reflektif yang paling didukung teks adalah perlunya kebijakan pelengkap berupa produktivitas usaha dan pemberdayaan sektor informal.",
  },
  {
    code: "TWK-117",
    subtest: "TWK",
    topic: "Bahasa Indonesia (Evaluasi & Refleksi Informasi)",
    prompt:
      'Bacalah penggalan artikel berikut!\n\n"(1) Penggunaan energi surya atap oleh rumah tangga perkotaan tumbuh 42 persen sepanjang tahun lalu. (2) Pertumbuhan tersebut didorong oleh penurunan harga panel fotovoltaik global serta meningkatnya kesadaran warga terhadap tagihan listrik jangka panjang. (3) Akan tetapi, skema jual-beli kelebihan listrik ke jaringan utilitas nasional masih menghadapi kendala teknis penyeimbangan beban pada jam puncak sore hari. (4) Oleh sebab itu, harga bahan bakar minyak bersubsidi di stasiun pengisian umum perlu diawasi ketat agar tidak disalahgunakan. (5) Pengembangan sistem penyimpanan baterai skala komunal dan tarif dinamis dinilai menjadi kunci agar integrasi energi surya atap berjalan stabil."\n\nJika kalimat yang tidak padu dihilangkan, gagasan utama yang tersisa dari paragraf tersebut adalah...',
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Pengawasan distribusi bahan bakar minyak bersubsidi di stasiun pengisian umum perkotaan.",
        },
        {
          key: "B",
          text: "Pertumbuhan pesat energi surya atap rumah tangga beserta tantangan teknis integrasi jaringan dan solusi pengembangannya.",
        },
        {
          key: "C",
          text: "Penurunan harga panel surya global menyebabkan kegagalan seluruh jaringan listrik nasional.",
        },
        {
          key: "D",
          text: "Larangan pemasangan panel surya atap oleh rumah tangga perkotaan karena beban sore hari.",
        },
        {
          key: "E",
          text: "Perbandingan tarif listrik rumah tangga di berbagai negara Asia Tenggara.",
        },
      ],
      "B"
    ),
    explanation:
      "Kalimat (4) menyimpang karena membahas pengawasan BBM bersubsidi. Setelah kalimat (4) dihapus, kalimat (1), (2), (3), dan (5) membentuk gagasan utuh tentang pertumbuhan energi surya atap, kendala teknis penyeimbangan beban jaringan, serta solusi baterai komunal dan tarif dinamis.",
  },
  {
    code: "TWK-118",
    subtest: "TWK",
    topic: "Bahasa Indonesia (Kalimat Efektif)",
    prompt:
      "Manakah di antara kalimat berikut yang seluruhnya memenuhi kaidah keefektifan kalimat, kesejajaran (paralelisme), dan kebakuan bahasa untuk peraturan/naskah resmi?",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Tim audit bertugas memeriksa laporan keuangan, mengevaluasi kepatuhan prosedur, dan menyusun rekomendasi perbaikan tata kelola.",
        },
        {
          key: "B",
          text: "Tim audit bertugas memeriksa laporan keuangan, evaluasi kepatuhan prosedur, dan penyusunan rekomendasi perbaikan tata kelola.",
        },
        {
          key: "C",
          text: "Adapun tugas daripada tim audit ialah untuk memeriksa laporan keuangan serta mengevaluasi mengenai kepatuhan prosedur.",
        },
        {
          key: "D",
          text: "Dalam melaksanakan tugasnya, tim audit yang mana memeriksa laporan keuangan dan menyusun rekomendasi perbaikan.",
        },
        {
          key: "E",
          text: "Tim audit ditugaskan agar supaya dapat memeriksa laporan keuangan sekaligus juga mengevaluasi kepatuhan prosedur.",
        },
      ],
      "A"
    ),
    explanation:
      'Kalimat "Tim audit bertugas memeriksa laporan keuangan, mengevaluasi kepatuhan prosedur, dan menyusun rekomendasi perbaikan tata kelola." memiliki paralelisme verba aktif me- yang konsisten (memeriksa, mengevaluasi, menyusun), ringkas, dan bersubjek jelas. Kalimat lain melanggar paralelisme (memeriksa vs evaluasi/penyusunan) atau boros kata ("daripada", "mengenai", "yang mana", "agar supaya").',
  },
  {
    code: "TWK-119",
    subtest: "TWK",
    topic: "Bahasa Indonesia (Kalimat Efektif)",
    prompt:
      "Perhatikan penggunaan tanda baca dan penulisan unsur serapan/angka sesuai EYD V di bawah ini. Kalimat manakah yang penulisannya PALING TEPAT?",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Sebanyak 15 pegawai mengikuti lokakarya; dua belas orang berasal dari kantor pusat, sedangkan tiga orang berasal dari kantor wilayah.",
        },
        {
          key: "B",
          text: "15 pegawai mengikuti lokakarya, 12 orang berasal dari kantor pusat sedangkan 3 orang berasal dari kantor wilayah.",
        },
        {
          key: "C",
          text: "Sebanyak lima belas pegawai mengikuti lokakarya: 12 orang dari kantor pusat dan 3 orang dari kantor wilayah, demikian laporan panitia.",
        },
        {
          key: "D",
          text: "Sebanyak 15 orang pegawai mengikuti loka karya di mana dua belas orang berasal dari kantor pusat.",
        },
        {
          key: "E",
          text: "Dua puluh lima peserta hadir pada sesi pertama; sementara itu dua puluh dua peserta hadir di sesi ke-2.",
        },
      ],
      "A"
    ),
    explanation:
      'Sesuai EYD V: bilangan yang dapat dinyatakan dengan satu atau dua kata ditulis dengan huruf ("dua belas", "tiga"), kecuali dalam perincian berderet atau tidak berada di awal kalimat; tanda koma digunakan sebelum konjungsi pertentangan "sedangkan"; serta "lokakarya" ditulis serangkai. Kalimat "Sebanyak 15 pegawai mengikuti lokakarya; dua belas orang berasal dari kantor pusat, sedangkan tiga orang berasal dari kantor wilayah." tepat secara struktur, tanda titik koma, koma sebelum "sedangkan", dan tidak mengawali kalimat dengan angka.',
  },
  {
    code: "TWK-120",
    subtest: "TWK",
    topic: "Bahasa Indonesia (Kalimat Efektif)",
    prompt:
      "Perhatikan kalimat berikut:\n\"Meskipun tingkat kepuasan masyarakat terhadap layanan perizinan daring meningkat tajam, namun waktu verifikasi lapangan di beberapa kecamatan masih sering melampaui standar pelayanan minimal.\"\n\nPerbaikan paling tepat agar kalimat majemuk bertingkat tersebut menjadi efektif dan baku adalah...",
    options: makeBinaryOptions(
      [
        {
          key: "A",
          text: "Menghapus kata 'namun' sehingga kalimat cukup menggunakan satu konjungsi subordinatif 'Meskipun...,' tanpa konjungsi ganda.",
        },
        {
          key: "B",
          text: "Mengganti kata 'namun' menjadi 'tetapi' sambil tetap mempertahankan kata 'Meskipun' di awal kalimat.",
        },
        {
          key: "C",
          text: "Menambahkan kata 'akan tetapi' tepat setelah kata 'namun' untuk mempertegas pertentangan.",
        },
        {
          key: "D",
          text: "Menghilangkan tanda koma sebelum kata 'namun' tanpa menghapus kata apa pun.",
        },
        {
          key: "E",
          text: "Mengubah kata 'Meskipun' menjadi 'Walaupun' dan tetap mempertahankan kata 'namun'.",
        },
      ],
      "A"
    ),
    explanation:
      "Dalam kalimat majemuk bertingkat, konjungsi konsesif 'Meskipun/Walaupun' di awal anak kalimat tidak boleh dipasangkan lagi dengan konjungsi pertentangan 'namun/tetapi' di induk kalimat (konjungsi ganda). Cukup hapus 'namun' dan pertahankan tanda koma pemisah anak kalimat.",
  },
];
